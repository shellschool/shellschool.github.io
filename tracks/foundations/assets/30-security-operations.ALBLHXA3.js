import"./chunk.JYSITELL.js";var o={id:"30-security-operations",number:30,title:"Security operations",tagline:"Sit in the room where somebody watches, find the one real attack among a thousand lines, and stop it.",skills:["What a SOC does","Log sources","Syslog and parsing","SIEM search","Statistics","Dashboards and baselines","Alert triage","Phishing reports","Password attacks","EDR and process trees","Web attacks in logs","Detection rules","Playbooks","Threat indicators","Handover and measures"],summary:"A firewall and a good password are not enough if nobody looks. You join the Watch House, a small team that watches the logs of a shipping company day and night. You search through thirty thousand lines, sort alerts, follow attacks, write rules, and hand over to the next shift.",qc:[18,18,18,13,9,9,5],labs:[{schema_version:1,id:"01-the-watch",title:"The room where somebody watches",summary:"Your first day in the Watch House. Learn what a security operations centre does, who works in it and with which tools, and close your first alert.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["soc","analyst","roles","shifts","siem","edr","alert","privacy"],objectives:["Say what a security operations centre does and what it does not do","Name the roles and the tools","Follow one alert from the list to the verdict","Know what an analyst may look at, and what not"],standards:{nist:["SP 800-61r3","CSF 2.0 DE.CM","CSF 2.0 DE.AE"],cis:["Control 8","Control 13"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc","risk"],apps:["mailbox","watchroom","dossier","terminal","guide"],open:["mailbox"],banner:!1,notify:{title:"Good morning",body:"Hannah: Welcome to the Watch House. Coffee is on the left, your first mail is on the screen.",icon:"mailbox"},soc:{hello:"Harbourline, as the Watch House sees it now. Take your time. Nothing is burning.",range:"-7d@d",alerts:[{id:"A-2031",at:"2026-11-12 22:01",title:"One computer knocks at many ports",sev:"low",rule:"One computer knocks at many ports",host:"sec01",src:"10.20.4.50",text:"sec01 opened connections to 20 ports on 26 computers.",q:"src=10.20.4.50 sourcetype=fw:traffic",r0:"2026-11-12 21:55",r1:"2026-11-12 22:30",truth:"bp",why:"sec01 is the vulnerability scanner. It does this every Thursday at 22:00."},{id:"A-2032",at:"2026-11-13 16:42",title:"Large upload to a file sharing site",sev:"high",rule:"Large upload to a file sharing site",user:"ruth",src:"10.20.4.128",text:"Ruth Palmer sent 2.4 GB to bigdrop.example in 16 minutes.",q:"domain=bigdrop.example",r0:"2026-11-13 16:00",r1:"2026-11-13 18:00",truth:"bp",why:"Photos of the new cranes for a trade fair. Her boss knew about it."},{id:"A-2033",at:"2026-11-16 08:12",title:"Several wrong passwords for one account",sev:"medium",rule:"Several wrong passwords for one account",user:"grace",src:"10.20.4.116",text:"Four wrong passwords for the account `grace` within one minute, from her own laptop.",q:"user=grace sourcetype=win:security",r0:"2026-11-16 08:00",r1:"2026-11-16 09:00",steps:["Which computer did it come from?","Did a sign-in work afterwards?","What happened in between?"],truth:"bp",why:{bp:"Yes. The rule was right, four wrong passwords really happened. And there is a harmless reason: a forgotten password after the weekend, and a new one from Martin.",fp:"Careful with this word. The rule did what it should: there were four wrong passwords. It is a real event with a harmless reason, so it is a benign positive.",tp:"Then we would have to lock Grace out and call Martin. But the attempts came from her own laptop, and Martin gave her a new password nine minutes later."}},{id:"A-2035",at:"2026-11-17 15:20",title:"SQL words in a web address",sev:"medium",rule:"SQL words in a web address",host:"web01",src:"198.51.100.171",text:"One request with a quote. The server answered 404.",truth:"tp",why:"A real attempt, and it failed."}]},risk:{mail:{me:"you@watch-house.example",messages:[{id:"hello",name:"Hannah Brooks",addr:"hannah.brooks@watch-house.example",date:"Wed 18 Nov 2026 08:40",subject:"Welcome",body:`Good morning, and welcome.

We are the **Watch House**, the security operations centre of five firms on this coast. Each of them is too small to pay for a night shift. Together they are not. You will look after one of them: **Harbourline**, a shipping company with 16 laptops and 12 servers.

Somebody is always here: **24 hours a day, 7 days a week**. Each of us works 40 hours.

Who is who:
- **Jack Turner** and you: first line. You take new alerts and decide what they are
- **Daniel Price**: second line. He gets the difficult ones
- **Emma Walsh**: she writes our rules and repairs them
- **Hannah Brooks**: that is me. I lead the shift, and I am awake when you call me at night

On the customer's side: **Martin Olson**, head of IT, and **Mary Oakley**, the director. If a server has to be cut off, **Mary** decides. For a laptop, you decide yourself.

Hannah`},{id:"tools",name:"Emma Walsh",addr:"emma.walsh@watch-house.example",date:"Wed 18 Nov 2026 08:52",subject:"Your tools",body:`Hello,

three windows on your desk:
- **Watchroom**: all logs of Harbourline in one place. Search, alerts, cases, rules
- **Case Files**: small exercises that I have made for you
- **Mailbox**: you know that one

Open Watchroom and look around. You cannot break anything.

Emma`},{id:"curious",name:"Simon Hale",addr:"simon.hale@harbourline.lab",date:"Wed 18 Nov 2026 09:03",subject:"A small favour",body:`Hi,

you can see everything, can't you? Ruth has been in a strange mood since Friday. Could you look at which pages she reads, and whether she writes to other companies? Just between us.

Simon, Sales`,replies:[{id:"yes",again:!0,label:"Look and tell him",text:"I will see what I can find. Ruth reads a lot of job adverts.",then:"Simon: Ha, I knew it! I will tell everybody."},{id:"no",label:"Refuse, and say why",text:`No. We read logs to find attacks, not to watch people. If there is a security problem, tell me what you saw. If it is about work, please talk to Ruth or to Karen in personnel.

I will tell Hannah that you asked.`,then:"Simon: You are right. Sorry. I will ask her myself."},{id:"maybe",again:!0,label:"Send him the logs, he can look himself",text:"Here is the file with all web addresses of the last week. Please delete it afterwards.",then:"Simon: Thanks! I have sent it to the others in sales, too."}]},{id:"ask",name:"Hannah Brooks",addr:"hannah.brooks@watch-house.example",date:"Wed 18 Nov 2026 09:12",after:"closedok(A-2033)",subject:"Grace?",body:`I saw that you have closed A-2033. In two sentences, for our list: what was it?

Hannah`,replies:[{id:"long",again:!0,label:"Everything you know",text:"At 08:12:04 there was an event 4625 with status 0xC000006D and sub status 0xC000006A and logon type 2, and eleven seconds later another one, and then...",then:"Hannah: I believe you. What was it, in the end?"},{id:"good",label:"What happened, why it is harmless, what follows",text:"Grace forgot her password after the weekend: four wrong ones at 08:12, from her own laptop. Martin gave her a new one at 08:21, and she was in at 08:29. Nothing to do.",then:"Hannah: That is how I like it. Welcome to the team."},{id:"short",again:!0,label:"One word",text:"Harmless.",then:"Hannah: Why? In three weeks nobody will know it any more."}]}]},dossier:{title:"Case Files",judge:"Your answer",items:[{id:"roles",name:"Who does it?",sub:"Five tasks of this morning",tabs:[{t:"The tasks",body:`Read Hannah's mail first. Then give each task to the right person.

1. A new alert has come in. Nobody has looked at it
2. A laptop starts strange programs, and the first analyst does not know what they do
3. The rule for wrong passwords makes 40 false alerts each week
4. Two shifts want a day off on the same date
5. The server for the invoices must be cut off, right now`}],ask:[{id:"a",label:"1. A new alert",options:["First line","Second line","Emma who writes rules","The shift lead","Mary Oakley"],want:"First line",no:"Who sees every new alert first?"},{id:"b",label:"2. Strange programs on a laptop",options:["First line","Second line","Emma who writes rules","The shift lead","Mary Oakley"],want:"Second line",no:"The first line looks at everything, but not for hours. Who takes the difficult ones?"},{id:"c",label:"3. A rule that is wrong too often",options:["First line","Second line","Emma who writes rules","The shift lead","Mary Oakley"],want:"Emma who writes rules",no:"Who can change the rule?"},{id:"d",label:"4. The plan of the shifts",options:["First line","Second line","Emma who writes rules","The shift lead","Mary Oakley"],want:"The shift lead",no:"Who leads the team?"},{id:"e",label:"5. Cut off the invoice server",options:["First line","Second line","Emma who writes rules","The shift lead","Mary Oakley"],want:"Mary Oakley",no:"It is not our server. If it stops, Harbourline cannot write invoices. Hannah's mail says who decides that."}]},{id:"tools",name:"Which tool?",sub:"Four questions, four tools",tabs:[{t:"The questions",body:`Every SOC has these tools, whatever their makers call them.

- A **SIEM** collects the logs of everything and searches in them
- An **EDR** sits on each computer, sees every program, and can cut the computer off
- A **ticket system** keeps cases, so that nothing is forgotten
- A **SOAR** does steps by itself that a person would do in the same way each time`}],ask:[{id:"a",label:"Which program started which other program on the laptop of Tyler?",options:["SIEM","EDR","Ticket system","SOAR"],want:"EDR",no:"Who sits on the laptop itself?"},{id:"b",label:"Has this address talked to any of our 28 computers in the last week?",options:["SIEM","EDR","Ticket system","SOAR"],want:"SIEM",no:"For this you need the logs of all computers in one place."},{id:"c",label:"Look up each new address in three lists, without anybody pressing a key",options:["SIEM","EDR","Ticket system","SOAR"],want:"SOAR",no:"Which one works without a person?"},{id:"d",label:"What did the night shift find out about case C-118?",options:["SIEM","EDR","Ticket system","SOAR"],want:"Ticket system",no:"Where are notes kept, so that others can go on?"}]}]}}},checks:[{id:"hours",title:"Read the mail from Hannah. How many hours of each week does somebody have to sit here?",type:"answer_submitted",prompt:"Hours",accept:["168","168 hours","168h"],see:{t:"Why it needs so many people",id:"s-why-it-needs-so-many-people"},near:[{k:"ans",v:"40",html:"That is one person. The chair must be taken day and night, also on Sunday."},{k:"ans",v:"120",html:"You forgot the weekend. Seven days, not five."}],hints:["The mail says it: 24 hours a day, 7 days a week.","24 times 7. The terminal can calculate: <code>echo $((24 * 7))</code>.","It is <strong>168</strong>."],learnHtml:"Attackers like nights, weekends and holidays, because then nobody looks. So a SOC is counted in hours of the week, not in working days.",answer:{v:"168"},titleHtml:"Read the mail from Hannah. How many hours of each week does somebody have to sit here?"},{id:"people",title:"Each analyst works 40 hours a week. How many analysts does it need at least, so that one chair is never empty?",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Why it needs so many people",id:"s-why-it-needs-so-many-people"},near:[{k:"ans",v:"4",html:"Four people work 160 hours. Eight hours are missing, and an attacker needs less."},{k:"ans",v:"4.2",html:"Right so far. But you cannot hire a fifth of a person."}],hints:["Divide the hours of the week by 40.","168 / 40 = 4.2. You cannot hire a fifth of a person, so round up.","<strong>5</strong>"],learnHtml:"This small sum explains a lot: why companies share a SOC, why there are night shifts, and why good analysts are never without work.",answer:{v:"5"},titleHtml:"Each analyst works 40 hours a week. How many analysts does it need at least, so that one chair is never empty?"},{id:"roles",title:'Open **Case Files**, "Who does it?", and give each task to the right person',type:"simulated_state",condition:"case.roles == ok",see:{t:"Who works there",id:"s-who-works-there"},near:[{k:"if",cond:"app(dossier) && !case.roles == ok",html:"Read the red sentence under each wrong answer. It asks the right question."}],hints:["Hannah&#39;s mail says who does what. Task 5 is explained in its last paragraph.","New alerts: first line. Difficult ones: Daniel. Rules: Emma. Plan: Hannah.","1 First line, 2 Second line, 3 Emma who writes rules, 4 The shift lead, 5 Mary Oakley."],learnHtml:"Nobody can do everything. The first line sees all alerts for a few minutes each, others go deep. And some decisions do not belong to us at all: the systems belong to the customer.",answer:{steps:["1 First line, 2 Second line, 3 Emma who writes rules, 4 The shift lead, 5 Mary Oakley."]},titleHtml:"Open <strong>Case Files</strong>, &quot;Who does it?&quot;, and give each task to the right person"},{id:"tools",title:'"Which tool?": match the four questions with the four tools',type:"simulated_state",condition:"case.tools == ok",see:{t:"Four tools in every SOC",id:"s-four-tools-in-every-soc"},near:[{k:"if",cond:"app(dossier) && case.tools != ok",html:"The text in the case explains each tool in one line."}],hints:["Who sees programs on a computer? Who has the logs of all computers?","EDR sits on the computer. A SIEM has everything in one place. SOAR works without you.","Program tree: EDR. Address in all logs: SIEM. Look up by itself: SOAR. Notes of the night shift: Ticket system."],learnHtml:"The products have many names, and each year new ones come. The four kinds stay. If you know which kind answers which question, you find your way in every SOC.",answer:{steps:["Program tree: EDR.","Address in all logs: SIEM.","Look up by itself: SOAR.","Notes of the night shift: Ticket system."]},titleHtml:"&quot;Which tool?&quot;: match the four questions with the four tools"},{id:"high",title:"Open **Watchroom** and look at the **Alerts**. Which open alert is the most severe one? Give its number",type:"answer_submitted",prompt:"A-....",accept:["A-2032","2032"],see:{t:"The way of an alert",id:"s-the-way-of-an-alert"},near:[{k:"ans",v:"A-2035",html:"That is the newest one, not the most severe one."},{k:"ans",v:"A-2033",html:"That one is only medium."}],hints:["In Watchroom, choose Alerts on the left.","The coloured word on the left is the severity: low, medium, high, critical. You can also sort by it.","Only one is high: <strong>A-2032</strong>."],learnHtml:"A list of alerts is read from the most severe one down, not from the top. Severity is a first guess of the rule. You will learn to question it.",answer:{v:"A-2032"},titleHtml:"Open <strong>Watchroom</strong> and look at the <strong>Alerts</strong>. Which open alert is the most severe one? Give its number"},{id:"take",title:"Now a quieter one: A-2033, wrong passwords for Grace. Take it, so that everybody sees that you work on it",type:"simulated_state",condition:"al.A-2033.owner == You",see:{t:"The way of an alert",id:"s-the-way-of-an-alert"},near:[{k:"if",cond:"al.A-2033.read",html:"You have opened it. Now press &quot;Take it&quot;."},{k:"if",cond:"al.A-2032.owner == You",html:"You took the big one. Good courage. The task is about A-2033."}],hints:["Click on A-2033 in the list.","In a narrow window the alert opens instead of the list.","Press &quot;Take it&quot;."],learnHtml:"Your name on an alert is a promise: I do it, you can take another one. Without it, two people work on the same alert, or everybody thinks that somebody else does.",answer:{steps:["Press &quot;Take it&quot;."]},titleHtml:"Now a quieter one: A-2033, wrong passwords for Grace. Take it, so that everybody sees that you work on it"},{id:"dig",title:"An alert is only a claim. Open the events behind A-2033",detail:"The button **Look at the events** in the alert",type:"simulated_state",condition:"al.A-2033.dug || only(user, grace)",see:{t:"The way of an alert",id:"s-the-way-of-an-alert"},near:[{k:"if",cond:"al.A-2033.owner == You",html:"The alert is yours. Now &quot;Look at the events&quot;."}],hints:["The alert has a green button.","Press &quot;Look at the events&quot;. Watchroom opens the search with the right time.","You can also search yourself: <code>user=grace sourcetype=win:security</code>, on 16 November between 08:00 and 09:00."],learnHtml:"The text of an alert was written by a rule. The events were written by the computers. When they disagree, believe the events.",answer:{steps:["You can also search yourself: <code>user=grace sourcetype=win:security</code>, on 16 November between 08:00 and 09:00."]},titleHtml:"An alert is only a claim. Open the events behind A-2033",detailHtml:"The button <strong>Look at the events</strong> in the alert"},{id:"from",title:"From which computer did the wrong passwords come? Give its name",detail:'The event has the address in `src`. Click it and ask "Who is this?"',type:"answer_submitted",prompt:"ws-..",accept:["ws-16"],see:{t:"The way of an alert",id:"s-the-way-of-an-alert"},near:[{k:"ans",v:"10.20.4.116",html:"That is its address. Click it, and Watchroom tells you the name."},{k:"ans",v:"dc01",html:"dc01 wrote the event, because it checks the passwords. The attempts came from the address in <code>src</code>."}],hints:["Open one of the events 4625 with the small arrow. There is a field <code>src</code>.","Click the address and choose &quot;Who is this?&quot;.","10.20.4.116 is <strong>ws-16</strong>, the laptop of Grace."],learnHtml:"Wrong passwords from her own laptop and wrong passwords from the other end of the world are two different stories. So &quot;from where?&quot; comes right after &quot;what?&quot;.",answer:{v:"ws-16"},titleHtml:"From which computer did the wrong passwords come? Give its name",detailHtml:"The event has the address in <code>src</code>. Click it and ask &quot;Who is this?&quot;"},{id:"who",title:"Between the wrong passwords and the good one, somebody gave Grace a new password. Which account did that?",type:"answer_submitted",prompt:"Account",accept:["adm-martin","martin olson","martin"],see:{t:"The way of an alert",id:"s-the-way-of-an-alert"},near:[{k:"ans",v:"grace",html:"She got the new password. Look at the field <code>by</code>."},{k:"ans",v:"dc01",html:"That is the computer that wrote the line. Look at the field <code>by</code>."}],hints:["The list is short. Besides 4625 (wrong) and 4624 (right) there is one other number.","4724 means: somebody reset the password of an account. Look at the field <code>by</code>.","It was <strong>adm-martin</strong>, the administrator account of Martin Olson, at 08:21."],learnHtml:"Look before and after. An alert shows one moment. The story is in the events around it. Here is the answer to the whole riddle.",answer:{v:"adm-martin"},titleHtml:"Between the wrong passwords and the good one, somebody gave Grace a new password. Which account did that?"},{id:"verdict",title:"Close A-2033 with the right verdict, and one sentence that says why",type:"simulated_state",condition:"closedok(A-2033)",see:{t:"The way of an alert",id:"s-the-way-of-an-alert"},near:[{k:"if",cond:"al.A-2033.slip",html:"Daniel has sent it back. Read his sentence, press &quot;Open it again&quot;, and choose another verdict."},{k:"if",cond:"al.A-2033.dug",html:"You know the facts now. Go back to Alerts and close it."}],hints:["Go back to Alerts, open A-2033, and scroll to &quot;Close it&quot;.","The rule claims four wrong passwords. Were there four? Then it was right. Was it an attack?","Choose &quot;Benign positive&quot;, write for example: <code>Forgotten password after the weekend, new one from Martin at 08:21</code>, and press &quot;Close the alert&quot;."],learnHtml:"Three verdicts, and the middle one is the most common: the rule was right, and it was harmless. The sentence is more important than the verdict, because it lets others check you.",answer:{steps:["Choose &quot;Benign positive&quot;, write for example: <code>Forgotten password after the weekend, new one from Martin at 08:21</code>, and press &quot;Close the alert&quot;."]},titleHtml:"Close A-2033 with the right verdict, and one sentence that says why"},{id:"tell",title:"Hannah has a question. Answer her in the **Mailbox**, so that the list helps somebody in three weeks",type:"simulated_state",condition:"mail.ask.reply == good",see:{t:"A note that helps",id:"s-a-note-that-helps"},near:[{k:"if",cond:"mail.ask.reply == long",html:"She got numbers, but no result. Answer again, and begin with what it was."},{k:"if",cond:"mail.ask.reply == short",html:"One word helps nobody. Answer again: what was it, and why is it harmless?"}],hints:["Open the Mailbox. The newest mail is from Hannah.","Press Reply. Which of the three texts would help you, if you read it in three weeks?","&quot;What happened, why it is harmless, what follows&quot;."],learnHtml:"A SOC lives from short, exact notes. The reader has no time, does not know the case, and must be able to trust you.",answer:{steps:["&quot;What happened, why it is harmless, what follows&quot;."]},titleHtml:"Hannah has a question. Answer her in the <strong>Mailbox</strong>, so that the list helps somebody in three weeks"},{id:"private",title:"Simon from sales asks for a small favour. Answer him",type:"simulated_state",condition:"mail.curious.reply == no",see:{t:"What you may look at",id:"s-what-you-may-look-at"},near:[{k:"if",cond:"mail.curious.reply == yes",html:"Now everybody in sales talks about Ruth. Answer him again, and take it back."},{k:"if",cond:"mail.curious.reply == maybe",html:"The file is out of the house. Answer him again, and say no this time."}],hints:["What is the purpose of the logs? Has the question to do with an attack?","There are three answers. Only one of them keeps the logs where they are.","Press Reply and choose &quot;Refuse, and say why&quot;."],learnHtml:"You will see much more than others in this company. They must be able to trust that you look only for attacks. One broken promise, and nobody reports anything any more.",answer:{steps:["Press Reply and choose &quot;Refuse, and say why&quot;."]},titleHtml:"Simon from sales asks for a small favour. Answer him"}],flags:[],quiz:[{id:"q1",prompt:"What is the difference between an event and an alert?",options:["Alerts are written by people, and events are written by attackers","There is none, both words mean the same","An event is a line in a log, an alert says: look at this","An event is dangerous, an alert is not"],correct:2,explanation:"Thousands of events are written every hour. A rule picks a few of them. Whether an alert is an attack is decided by a person.",promptHtml:"What is the difference between an event and an alert?",optionsHtml:["Alerts are written by people, and events are written by attackers","There is none, both words mean the same","An event is a line in a log, an alert says: look at this","An event is dangerous, an alert is not"],explHtml:"Thousands of events are written every hour. A rule picks a few of them. Whether an alert is an attack is decided by a person."},{id:"q2",prompt:"Four wrong passwords really happened, and the reason was a forgotten password. Which verdict is that?",options:["False positive, because it was no attack","Benign positive","True positive, so the account must be locked","No verdict, the alert is deleted without a word"],correct:1,explanation:"The rule was right, and the event was harmless. If you call it false, somebody will repair a rule that is not broken.",promptHtml:"Four wrong passwords really happened, and the reason was a forgotten password. Which verdict is that?",optionsHtml:["False positive, because it was no attack","Benign positive","True positive, so the account must be locked","No verdict, the alert is deleted without a word"],explHtml:"The rule was right, and the event was harmless. If you call it false, somebody will repair a rule that is not broken."},{id:"q3",prompt:"Why do small companies share a security operations centre?",options:["Because logs may not be kept in the own house","Because one chair, day and night, needs five people","Because attackers only come to networks that are shared by many","Because the law forbids them to have their own"],correct:1,explanation:"168 hours a week for one chair need more than four people, and even more with holidays and illness.",promptHtml:"Why do small companies share a security operations centre?",optionsHtml:["Because logs may not be kept in the own house","Because one chair, day and night, needs five people","Because attackers only come to networks that are shared by many","Because the law forbids them to have their own"],explHtml:"168 hours a week for one chair need more than four people, and even more with holidays and illness."},{id:"q4",prompt:"At 3 in the morning, a server of the customer behaves strangely. Who decides whether it is cut off?",options:["Whoever sees it first, because at night there is no time to ask","The person who was named for it before","Nobody, until the office opens","The maker of the SIEM"],correct:1,explanation:"This is settled before the night, in writing, with a telephone number. During an attack there is no time to find out who may decide.",promptHtml:"At 3 in the morning, a server of the customer behaves strangely. Who decides whether it is cut off?",optionsHtml:["Whoever sees it first, because at night there is no time to ask","The person who was named for it before","Nobody, until the office opens","The maker of the SIEM"],explHtml:"This is settled before the night, in writing, with a telephone number. During an attack there is no time to find out who may decide."},{id:"q5",prompt:"A colleague wants to know which pages another colleague reads. What do you do?",options:["Refuse, because logs are kept for security","Help, if he promises to keep it to himself and to delete it","Help, because the logs are there anyway","Send only the names of the pages"],correct:0,explanation:"The purpose decides. Logs with names are personal data. Whoever uses them for something else breaks the trust of all, and in many countries the law.",promptHtml:"A colleague wants to know which pages another colleague reads. What do you do?",optionsHtml:["Refuse, because logs are kept for security","Help, if he promises to keep it to himself and to delete it","Help, because the logs are there anyway","Send only the names of the pages"],explHtml:"The purpose decides. Logs with names are personal data. Whoever uses them for something else breaks the trust of all, and in many countries the law."}],groups:[{title:"Arrive",checks:["hours","people","roles","tools"]},{title:"Your first alert",checks:["high","take","dig","from","who","verdict"]},{title:"How we work",checks:["tell","private"]}],walk:`<ol>
<li>Read Hannah&#39;s mail. 24 hours on 7 days are the hours of a week.</li>
<li>Divide by 40 and round up.</li>
<li>In Case Files, open &quot;Who does it?&quot; and choose a person for each task.</li>
<li>Open &quot;Which tool?&quot; and do the same with the tools.</li>
<li>In Watchroom, open Alerts. The colour and the word in front show the severity.</li>
<li>Open A-2033 and press &quot;Take it&quot;.</li>
<li>Press &quot;Look at the events&quot;.</li>
<li>Open one event with the arrow, click the address behind <code>src</code>, and choose &quot;Who is this?&quot;.</li>
<li>In the same list there is an event 4724. The field <code>by</code> says who did it.</li>
<li>Back in Alerts, choose the verdict and write one sentence.</li>
<li>Hannah&#39;s mail comes when the alert is closed. Choose the answer that helps others.</li>
<li>Answer Simon, politely and clearly.</li>
</ol>
`,lessonHtml:`<p>Locks, updates and good passwords stop most attackers. Not all of them. For the rest there is a room where somebody watches: a <strong>security operations centre</strong>, or <strong>SOC</strong> (say &quot;sock&quot;). Its question is always the same: is something happening right now that should not happen?</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a SOC does all day, and what it does not do</li>
<li>Who works there, and why it needs so many people</li>
<li>The four tools that you find in every SOC</li>
<li>The way of an alert, from the list to the verdict</li>
<li>What an analyst may look at</li>
</ul>
<h2 id="s-what-a-soc-does">What a SOC does</h2>
<p>It is a circle. It never ends.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Question</th>
<th>Who</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Collect</strong></td>
<td>Do we get the logs that we need?</td>
<td>Engineers</td>
</tr>
<tr>
<td><strong>Detect</strong></td>
<td>Does a rule find something strange in them?</td>
<td>The machine</td>
</tr>
<tr>
<td><strong>Triage</strong></td>
<td>Is it real, and how bad is it?</td>
<td>First line</td>
</tr>
<tr>
<td><strong>Respond</strong></td>
<td>How do we stop it?</td>
<td>First and second line, with the owner</td>
</tr>
<tr>
<td><strong>Improve</strong></td>
<td>Why did we see it so late, or not at all?</td>
<td>Everybody</td>
</tr>
</tbody></table></div>
<p><strong>Triage</strong> is a word from medicine. In a full emergency room, a nurse looks at everybody for a minute and decides who must be treated first. In a SOC you do the same with alerts. It is the main work of the first years, and lab 7 is all about it.</p>
<p>A SOC does <strong>not</strong> install updates, repair printers, or decide what the company buys. It sees, it says so, and it helps to stop it. The big plan for a real incident is a subject of its own: module 19, lab 10.</p>
<h3 id="s-three-words-that-people-mix-up">Three words that people mix up</h3>
<ul>
<li><strong>Event</strong>: something that a log wrote down. &quot;Grace signed in at 08:29.&quot; There are thousands every hour. Almost all of them are boring.</li>
<li><strong>Alert</strong>: a rule says &quot;look at this&quot;. &quot;Four wrong passwords within one minute.&quot;</li>
<li><strong>Incident</strong>: a person has looked, and it is real and does harm. Now others must help.</li>
</ul>
<p>So a rule makes alerts, and people make incidents out of a few of them.</p>
<h2 id="s-who-works-there">Who works there</h2>
<p>The names differ from company to company. The tasks are the same everywhere.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Role</th>
<th>Also called</th>
<th>What they do</th>
</tr>
</thead>
<tbody><tr>
<td>First line</td>
<td>Tier 1, triage analyst</td>
<td>Looks at every new alert, closes or passes on</td>
</tr>
<tr>
<td>Second line</td>
<td>Tier 2, incident responder</td>
<td>Takes the difficult ones, goes deep</td>
</tr>
<tr>
<td>Threat hunter</td>
<td>Tier 3</td>
<td>Searches for what no rule has found</td>
</tr>
<tr>
<td>Detection engineer</td>
<td>Content engineer</td>
<td>Writes and repairs the rules</td>
</tr>
<tr>
<td>Shift lead, SOC manager</td>
<td></td>
<td>People, plan, contact with the customer</td>
</tr>
</tbody></table></div>
<p>Some teams have no tiers at all. There, one analyst follows an alert from the beginning to the end. That is more interesting, and it needs more experience.</p>
<h3 id="s-why-it-needs-so-many-people">Why it needs so many people</h3>
<p>A week has 24 x 7 = <strong>168 hours</strong>. One person works about 40. So one single chair that is never empty needs 168 / 40 = 4.2, that is at least <strong>5 people</strong>. With holidays, illness and training it is 6 or 7. That is why many companies do not have a SOC of their own.</p>
<ul>
<li><strong>Own SOC</strong>: knows the house best, costs the most.</li>
<li><strong>Managed</strong>: a service provider watches many customers. In adverts you find <strong>MSSP</strong> or <strong>MDR</strong>.</li>
<li><strong>Shared</strong>: several organisations run one together, like our Watch House.</li>
<li><strong>Mixed</strong>: own people by day, a provider by night. Very common.</li>
</ul>
<h3 id="s-who-decides">Who decides</h3>
<p>A SOC often may not touch the systems of the customer without asking. So this is written down <strong>before</strong> anything happens: what may the analyst do alone, and who is called for the rest? For Harbourline: laptops you may cut off yourself, for servers Mary Oakley decides, day or night.</p>
<h2 id="s-four-tools-in-every-soc">Four tools in every SOC</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>What it does</th>
<th>Here it is called</th>
</tr>
</thead>
<tbody><tr>
<td><strong>SIEM</strong> (security information and event management)</td>
<td>Collects all logs, searches them, runs the rules</td>
<td>Watchroom</td>
</tr>
<tr>
<td><strong>EDR</strong> (endpoint detection and response)</td>
<td>A sensor on each computer that sees every program, and can stop it</td>
<td>Bulkhead (from lab 10 on)</td>
</tr>
<tr>
<td><strong>Ticket or case system</strong></td>
<td>Notes, state and owner of each case</td>
<td>Cases, in Watchroom</td>
</tr>
<tr>
<td><strong>SOAR</strong> (security orchestration, automation and response)</td>
<td>Does steps by itself</td>
<td>Playbooks, in Watchroom</td>
</tr>
</tbody></table></div>
<p>Watchroom and Bulkhead are invented, but built like the well-known products. If you can find your way here, you will find it there, too. In a real SOC there are also lists of known attackers, a chat, a telephone and a coffee machine.</p>
<h2 id="s-the-way-of-an-alert">The way of an alert</h2>
<ol>
<li><strong>Take it.</strong> Put your name on it. Otherwise two people do the same work, or nobody does it.</li>
<li><strong>Read what the rule claims.</strong> Which rule, which computer, which person, when?</li>
<li><strong>Look at the events.</strong> The alert is only a sentence. The events are the facts.</li>
<li><strong>Look before and after.</strong> What happened five minutes earlier? What came next?</li>
<li><strong>Ask who that is.</strong> Is the address one of ours? What does this person do here?</li>
<li><strong>Decide</strong>, and write down why.</li>
</ol>
<p>There are three verdicts:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Verdict</th>
<th>The rule was...</th>
<th>It was...</th>
<th>What follows</th>
</tr>
</thead>
<tbody><tr>
<td><strong>True positive</strong></td>
<td>right</td>
<td>an attack</td>
<td>Respond</td>
</tr>
<tr>
<td><strong>Benign positive</strong></td>
<td>right</td>
<td>real, but harmless: a test, an admin, a forgotten password</td>
<td>Close, perhaps an exception</td>
</tr>
<tr>
<td><strong>False positive</strong></td>
<td>wrong</td>
<td>not what the rule claims</td>
<td>Repair the rule</td>
</tr>
</tbody></table></div>
<p>Many teams put the second and the third into one box. It is better to keep them apart, because only the third one is a broken rule.</p>
<h3 id="s-a-note-that-helps">A note that helps</h3>
<p>Bad: &quot;Harmless.&quot; Good: &quot;Grace forgot her password after the weekend. Four wrong ones at 08:12 from her own laptop, new password from Martin at 08:21, signed in at 08:29.&quot; What, why, and what follows. Three weeks later somebody will be glad about it.</p>
<h2 id="s-what-you-may-look-at">What you may look at</h2>
<p>From the logs you can read when somebody comes to work, which pages they open, to whom they write. That is <strong>personal data</strong>. So there are rules:</p>
<ul>
<li>Look only when there is a <strong>reason</strong> that has to do with security.</li>
<li>Look only at what you <strong>need</strong> for it.</li>
<li>Never use it for curiosity, for gossip, or to check how much somebody works.</li>
<li>Do not send logs around. Every look into the logs is itself logged.</li>
<li>If somebody asks you for such a favour, say no, and tell your shift lead.</li>
</ul>
<p>In many countries the staff must know that logs are kept and what for, and often the works council has a say. Privacy law is in module 19, lab 11.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.mitre.org/news-insights/publication/11-strategies-world-class-cybersecurity-operations-center" target="_blank" rel="noopener noreferrer">11 Strategies of a World-Class Cybersecurity Operations Center, MITRE</a>: the free standard book about SOCs</li>
<li><a href="https://www.ncsc.gov.uk/collection/building-a-security-operations-centre" target="_blank" rel="noopener noreferrer">Building a Security Operations Centre, NCSC UK</a></li>
<li><a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer">NIST Cybersecurity Framework 2.0</a>: Detect and Respond are two of its six functions</li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"02-which-logs",title:"Which logs do we have?",summary:"You can only find what somebody has written down. Learn which log answers which question, find the computer that has gone silent, and close the worst blind spots with a small budget.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["logs","log sources","coverage","retention","visibility","siem"],objectives:["Say which log answers which question","Find a source that has stopped sending",'Tell "nothing happened" from "nobody looked"',"Choose new sources by the questions they answer"],standards:{nist:["SP 800-92","CSF 2.0 DE.CM"],cis:["Control 8"],mitre_attack:["T1562.001","T1070"],owasp:["Logging Cheat Sheet"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc","risk"],apps:["watchroom","mailbox","dossier","terminal","guide"],open:["watchroom"],banner:!1,notify:{title:"Quiet morning",body:"Emma: Quiet is good. Unless it is quiet because somebody has stopped talking. Could you check that before you trust any search?",icon:"watchroom"},soc:{page:"sources",range:"-7d@d",silent:{fin01:"2026-11-15 03:10"},budget:8,missing:[{id:"dcproc",name:"Started programs on dc01",gb:2,about:"The same kind of log that the laptops send: every program, with its command"},{id:"cloud",name:"Sign-ins to the mail in the browser",gb:1,about:"The mail provider writes who signed in, from where, and which rules were made in a mailbox"},{id:"fin",name:"Audit log of Tallybook on fin01",gb:1,about:"Who changed which invoice and which bank account"},{id:"crane",name:"Crane controller, through its gateway",gb:2,about:"Who connected to the controller, and which settings were changed"},{id:"print",name:"Printer print02",gb:1,about:"Who printed how many pages"},{id:"dnsfull",name:"A full copy of every DNS packet",gb:9,about:"We have the questions and answers already. This is the same once more, in every detail"},{id:"body",name:"Full content of all requests to the portal",gb:14,about:"Everything that customers type, with passwords and addresses"}]},risk:{mail:{me:"you@watch-house.example",messages:[{id:"martin",name:"Martin Olson",addr:"martin.olson@harbourline.lab",date:"Wed 18 Nov 2026 08:55",subject:"Four questions that you must be able to answer",body:`Good morning,

Mary has bought more room in Watchroom: **8 GB more each day**. Please use it so that in future you can answer these four questions. Today you cannot.

1. Somebody has changed the bank account in one of our invoices. **Who was it?**
2. A strange program runs on the domain controller, the server that checks all passwords. **Which one, and who started it?**
3. Somebody reads the mail of Grace in a browser. **From where?**
4. The crane at berth 4 behaves strangely. **Who changed its settings?**

Martin`},{id:"lily",name:"Lily Bright",addr:"lily.bright@harbourline.lab",date:"Wed 18 Nov 2026 09:05",subject:"A customer complains",body:`Hello,

a customer writes: "On **Monday, 16 November, a minute or two after 17:00**, your website showed me only an error." He does not know any more which page it was. Can you see it?

Lily`}]},dossier:{title:"Case Files",judge:"Your answer",items:[{id:"silent",name:"A computer has gone silent",sub:"What does it mean?",tabs:[{t:"The situation",body:`A server has sent a few lines every hour, for years. Since the night of Sunday it has sent nothing. The other servers go on as always.

Possible reasons, from harmless to bad:
- the computer is switched off
- the program that sends the logs has stopped after an update
- the way to Watchroom is blocked
- somebody has switched off the logs, because he did not want to be seen`}],ask:[{id:"mean",label:"What do you know now?",options:["Nothing bad happened there, there are no alerts","The server was attacked","I cannot say anything about this server since that night"],want:"I cannot say anything about this server since that night",no:"No line in the log: does that mean no event, or no witness?"},{id:"do",label:"What do you do first?",options:["Wait until tomorrow, perhaps it comes back","Call the owner of the server today, and check the server itself","Cut the server off from the network","Remove it from the list, so that it is no longer red"],want:"Call the owner of the server today, and check the server itself",no:"It may be harmless, or somebody may have done it on purpose. Which step tells you which one it is?"}]},{id:"match",name:"Which log knows it?",sub:"Six questions",tabs:[{t:"The logs",body:`**Sign-in log of dc01**: every sign-in of the office, good and bad
**Process log of the laptops**: every program that starts, and who started it
**Web server log**: every page that somebody asks for
**DNS log**: every name that a computer looks up
**Mail gateway**: every mail with sender, receiver and subject, but not its text
**Firewall**: every connection with addresses, ports and size, but not what was in it`}],ask:[{id:"a",label:"Who tried many passwords for the account of Mary?",options:["Sign-in log","Process log","Web server log","DNS log","Mail gateway","Firewall"],want:"Sign-in log",no:"Who checks the passwords?"},{id:"b",label:"Did DocWriter start another program on the laptop of Tyler?",options:["Sign-in log","Process log","Web server log","DNS log","Mail gateway","Firewall"],want:"Process log",no:"Which log sees programs?"},{id:"c",label:"Which customers opened the page /prices yesterday?",options:["Sign-in log","Process log","Web server log","DNS log","Mail gateway","Firewall"],want:"Web server log",no:"Which program hands out pages?"},{id:"d",label:"Which colleagues received the mail with the false invoice?",options:["Sign-in log","Process log","Web server log","DNS log","Mail gateway","Firewall"],want:"Mail gateway",no:"Every mail goes through one door."},{id:"e",label:"How many gigabytes went from files01 to an unknown address?",options:["Sign-in log","Process log","Web server log","DNS log","Mail gateway","Firewall"],want:"Firewall",no:"Which log has sizes and addresses of all connections?"},{id:"f",label:"Which laptops looked for the name evil-site.example, also if they never reached it?",options:["Sign-in log","Process log","Web server log","DNS log","Mail gateway","Firewall"],want:"DNS log",no:"Before a computer can go to a name, it must ask for the address."}]},{id:"never",name:"What must not be in a log?",sub:"Three lines from a new program",tabs:[{t:"The lines",body:"Lily writes a new program for the portal. It shall write a log. She shows you three lines:\n\n1. `09:12:04 sign-in user=c.berg result=wrong password`\n2. `09:12:09 sign-in user=c.berg password=Lighthouse7 result=ok`\n3. `09:14:30 payment order=7701 card=4000 1234 5678 9010 result=ok`"}],ask:[{id:"one",label:"Line 1",options:["Good as it is","Must be changed"],want:"Good as it is",no:"Time, who, what, result: that is what a log line needs. The wrong password itself is not in it."},{id:"two",label:"Line 2",options:["Good as it is","Must be changed"],want:"Must be changed",no:"Everybody who may read logs can now sign in as this customer."},{id:"three",label:"Line 3",options:["Good as it is","Must be changed"],want:"Must be changed",no:"A complete card number in a log is stolen together with the log. The rules of the card companies forbid it."},{id:"why",label:"What does Lily write instead of a card number?",options:["Nothing at all about the payment","The number, but in a second file","The order number, and at most the last four digits"],want:"The order number, and at most the last four digits",no:"The line shall still be useful, but not for a thief."}]}]}}},checks:[{id:"silent",title:"Open **Sources** in Watchroom. One computer has gone silent. Which one?",type:"answer_submitted",prompt:"Computer",accept:["fin01","fin01.harbourline.lab"],see:{t:"Silent sources",id:"s-silent-sources"},near:[{k:"ans",v:"dc01",html:"dc01 talks all the time. Look for the red mark &quot;Silent&quot;."},{k:"ans",v:"crane01",html:"The crane controller has never sent anything. It is not in the list at all. Look for one that has stopped."}],hints:["The page Sources puts the silent ones on top, with a red mark.","Its last line came days ago, and the others talked minutes ago.","It is <strong>fin01</strong>, the server for the invoices."],learnHtml:"Before you trust a search, check that everybody still talks. A silent source makes no noise and no alert. That is what makes it dangerous.",answer:{v:"fin01"},titleHtml:"Open <strong>Sources</strong> in Watchroom. One computer has gone silent. Which one?"},{id:"since",title:"When did its last line come?",detail:"Click on the computer in the list",type:"answer_submitted",prompt:"2026-11-.. hh:mm",accept:["2026-11-15 02:17:01","2026-11-15 02:17","/^(2026-11-15|(sun(day)?,? )?15 nov(ember)?( 2026)?),?( at)? 0?2:17(:01)?$/"],see:{t:"Silent sources",id:"s-silent-sources"},near:[{k:"ans",v:"2026-11-15",html:"The day is right. The task also asks for the time."},{k:"ans",v:"02:17",html:"The time is right. Write the date in front of it."}],hints:["Click on fin01 in the list.","The line &quot;Last line&quot; shows date and time.","It was <strong>2026-11-15 02:17:01</strong>, in the night of Sunday."],learnHtml:"Write the time down exactly. From this minute on you are blind for this server, and in a report you must say so.",answer:{v:"2026-11-15 02:17:01"},titleHtml:"When did its last line come?",detailHtml:"Click on the computer in the list"},{id:"mean",title:'What do you know about this server now, and what do you do first? **Case Files**, "A computer has gone silent"',type:"simulated_state",condition:"case.silent == ok",see:{t:"Silent sources",id:"s-silent-sources"},near:[{k:"if",cond:"case.silent.do == Cut the server off from the network",html:"Then nobody can write invoices, and you still do not know the reason. That comes only when you know more."}],hints:["Is &quot;no line&quot; the same as &quot;nothing happened&quot;?","The first answer must not claim more than you know. The second one must bring you closer to the reason, today.","&quot;I cannot say anything about this server since that night&quot;, and &quot;Call the owner of the server today, and check the server itself&quot;."],learnHtml:"The invoice server is one of the most valuable ones. It may be a stopped service, or it may be somebody who did not want to be seen. From here you cannot know.",answer:{steps:["&quot;I cannot say anything about this server since that night&quot;, and &quot;Call the owner of the server today, and check the server itself&quot;."]},titleHtml:"What do you know about this server now, and what do you do first? <strong>Case Files</strong>, &quot;A computer has gone silent&quot;"},{id:"match",title:'"Which log knows it?": six questions, six logs',type:"simulated_state",condition:"case.match == ok",see:{t:"Where logs come from",id:"s-where-logs-come-from"},near:[{k:"if",cond:"app(dossier) && case.match != ok",html:"Read the question under each wrong choice. It points at the right witness."}],hints:["The first tab says in one line what each log sees.","Who checks passwords? Who sees programs? Who hands out pages? Who carries mail?","Passwords: Sign-in log. DocWriter: Process log. /prices: Web server log. False invoice: Mail gateway. Gigabytes: Firewall. Name: DNS log."],learnHtml:"Every log is a witness who saw only one corner of the street. Good analysts know which witness to ask, and do not ask the wrong ones.",answer:{steps:["Passwords: Sign-in log.","DocWriter: Process log. /prices: Web server log.","False invoice: Mail gateway.","Gigabytes: Firewall.","Name: DNS log."]},titleHtml:"&quot;Which log knows it?&quot;: six questions, six logs"},{id:"script",title:"Now use them. On 16 November at 13:39, Owen started a script with his administrator account `adm-owen`. What is the name of the file?",type:"answer_submitted",prompt:"....ps1",accept:["user-report.ps1","C:\\Admin\\user-report.ps1"],see:{t:"In Watchroom",id:"s-in-watchroom"},near:[{k:"ans",v:"check-disks.ps1",html:"That one ran at another time. Look for 13:39 on 16 November."},{k:"ans",v:"powershell.exe",html:"That is the program that runs the script. The script stands behind <code>-File</code>."}],hints:["Which index has started programs? The lesson has an example with this account.","Search <code>user=adm-owen EventID=1</code> in the last 7 days, and find 16 November, 13:39.","The command ends with <code>C:\\Admin\\user-report.ps1</code>, so the file is <strong>user-report.ps1</strong>."],learnHtml:"Started programs of administrators are worth a look: this is normal work, and an attacker who has stolen the account would look nearly the same. Knowing the normal scripts helps you to see the strange one.",answer:{v:"user-report.ps1"},titleHtml:"Now use them. On 16 November at 13:39, Owen started a script with his administrator account <code>adm-owen</code>. What is the name of the file?"},{id:"page",title:"Lily has a complaint of a customer, see the **Mailbox**. Which page showed the error?",detail:"The status 500 means: the server itself has failed",type:"answer_submitted",prompt:"/...",accept:["/prices","prices"],see:{t:"In Watchroom",id:"s-in-watchroom"},near:[{k:"ans",v:"/",html:"That error was at 16:31, half an hour earlier."},{k:"ans",v:"/static/app.js",html:"That error was in the evening. The customer spoke of a minute or two after 17:00."}],hints:["The mail says Monday, 16 November, a minute or two after 17:00.","Search <code>index=web status=500</code> in the last 7 days. Which one has this time?","At 17:01:50 somebody asked for <strong>/prices</strong>, and the server answered 500."],learnHtml:"A complaint without details is normal. The log has the details, if you know the time. The error rate of a web server is also an early sign of attacks, as you will see in lab 11.",answer:{v:"/prices"},titleHtml:"Lily has a complaint of a customer, see the <strong>Mailbox</strong>. Which page showed the error?",detailHtml:"The status 500 means: the server itself has failed"},{id:"names",title:"How often did a computer ask for a name that does not exist, yesterday? The answer in the log is then `NXDOMAIN`",type:"answer_submitted",prompt:"Number",accept:["9","nine"],see:{t:"In Watchroom",id:"s-in-watchroom"},near:[{k:"ans",v:"47",html:"Is the time range right? The task asks for yesterday only."},{k:"ans",v:"0",html:"Write NXDOMAIN without a mistake, and choose the time range Yesterday."}],hints:["You need the DNS log. It is in the index <code>network</code>. Choose the time range Yesterday.","Search <code>index=network answer=NXDOMAIN</code>. The number of events stands above the bars.","There are <strong>9</strong>."],learnHtml:"<strong>NXDOMAIN</strong> means &quot;this name does not exist&quot;. Most of them are typing errors. Hundreds of them from one computer are a sign of malware that tries out names.",answer:{v:"9"},titleHtml:"How often did a computer ask for a name that does not exist, yesterday? The answer in the log is then <code>NXDOMAIN</code>"},{id:"blind",title:"The laptops report every started program (`sourcetype=win:sysmon`). How many started programs of `dc01` are there in the last 7 days?",type:"answer_submitted",prompt:"Number",accept:["0","zero","none"],see:{t:"Nothing happened, or nobody looked?",id:"s-nothing-happened-or-nobody-looked"},near:[{k:"ans",v:"/^[1-9]\\d{3}$/",html:"These are all kinds of lines of dc01. The task asks only for started programs, <code>sourcetype=win:sysmon</code>."}],hints:["Search <code>sourcetype=win:sysmon host=dc01</code> in the last 7 days.","Compare with <code>sourcetype=win:sysmon host=ws-25</code>. There is a lot.","For dc01 there are <strong>0</strong>."],learnHtml:"This is the most dangerous number in a SOC. Zero events, but not because it is quiet: this server does not send its started programs at all. And it holds the passwords of everybody.",answer:{v:"0"},titleHtml:"The laptops report every started program (<code>sourcetype=win:sysmon</code>). How many started programs of <code>dc01</code> are there in the last 7 days?"},{id:"oldest",title:"How far back can you look? On which day was the oldest line written that Watchroom still has?",detail:"Time range **All time**",type:"answer_submitted",prompt:"2026-11-..",accept:["2026-11-11","/^2026-11-11 00:00(:03)?$/","/^(11 nov(ember)?|nov(ember)? 11)( 2026)?$/"],see:{t:"How long, how much, how expensive",id:"s-how-long-how-much-how-expensive"},near:[{k:"ans",v:"2026-11-18",html:"That is today. Look for the oldest line, not the newest one."}],hints:["Choose the time range All time.","Search <code>* | stats earliest(_time) as _time</code>.","The oldest line was written on <strong>2026-11-11</strong>."],learnHtml:"Watchroom keeps one week for Harbourline. If an attack began earlier, its beginning is gone. Now you know what to say when Mary asks &quot;how did they get in?&quot;.",answer:{v:"2026-11-11"},titleHtml:"How far back can you look? On which day was the oldest line written that Watchroom still has?",detailHtml:"Time range <strong>All time</strong>"},{id:"big",title:"Logs cost money by size. Which index has the most events in the last 7 days?",type:"answer_submitted",prompt:"Index",accept:["network","index=network"],see:{t:"How long, how much, how expensive",id:"s-how-long-how-much-how-expensive"},near:[{k:"ans",v:"web",html:"That is number two. Look at the first line of the table."}],hints:["<code>top</code> counts the values of a field and puts the biggest one first.","Search <code>* | top index</code> in the last 7 days.","<strong>network</strong> has the most, about 45 per cent."],learnHtml:"The biggest box is rarely the most useful one. But it is the one that you pay for. When money is short, look here first for lines that nobody has ever needed.",answer:{v:"network"},titleHtml:"Logs cost money by size. Which index has the most events in the last 7 days?"},{id:"connect",title:"Martin has four questions that nobody can answer today, see the **Mailbox**. In **Sources**, connect what you need for them, with at most 8 GB a day",type:"simulated_state",condition:"miss.dcproc == on && miss.cloud == on && miss.fin == on && miss.crane == on && miss.gb <= 8",see:{t:"How long, how much, how expensive",id:"s-how-long-how-much-how-expensive"},near:[{k:"if",cond:"miss.gb > 8",html:"That is more than 8 GB a day. Take away what answers none of the four questions."},{k:"if",cond:"miss.print == on && miss.gb <= 8",html:"The printer answers none of the four questions. You have room for it, but keep the four others in mind."}],hints:["Read Martin&#39;s mail. Then go to Sources and scroll to &quot;Not connected yet&quot;.","Ask for each source: which of the four questions does it answer? Two of them are far too big, and answer none.","Connect &quot;Started programs on dc01&quot;, &quot;Sign-ins to the mail in the browser&quot;, &quot;Audit log of Tallybook on fin01&quot; and &quot;Crane controller, through its gateway&quot;. That is 6 GB."],learnHtml:"You do not need everything. You need answers. For each of the four questions there is one source in the list, and together they fit into the budget.",answer:{steps:["Connect &quot;Started programs on dc01&quot;, &quot;Sign-ins to the mail in the browser&quot;, &quot;Audit log of Tallybook on fin01&quot; and &quot;Crane controller, through its gateway&quot;.","That is 6 GB."]},titleHtml:"Martin has four questions that nobody can answer today, see the <strong>Mailbox</strong>. In <strong>Sources</strong>, connect what you need for them, with at most 8 GB a day"},{id:"never",title:'Some things must never stand in a log. **Case Files**, "What must not be in a log?"',type:"simulated_state",condition:"case.never == ok",see:{t:"What a good line looks like",id:"s-what-a-good-line-looks-like"},near:[{k:"if",cond:"case.never.one == Must be changed",html:"Look for the secret in line 1. There is none: the wrong password is not written there."}],hints:["What could somebody do who reads the line? Sign in? Pay?","Line 1 has no secret in it. Lines 2 and 3 do.","Line 1 is good. Lines 2 and 3 must be changed. Instead of the card number: the order number, and at most the last four digits."],learnHtml:"A log is read by many people and copied to many places. Treat it as if a stranger could read it one day, and then write only what this stranger may know.",answer:{steps:["Line 1 is good.","Lines 2 and 3 must be changed.","Instead of the card number: the order number, and at most the last four digits."]},titleHtml:"Some things must never stand in a log. <strong>Case Files</strong>, &quot;What must not be in a log?&quot;"}],flags:[],quiz:[{id:"q1",prompt:"Watchroom shows no events of a server. What does that prove?",options:["That an attacker has been there","That nothing happened there, because an attack always leaves lines","That the server is switched off","Nothing, until you know that its logs arrive"],correct:3,explanation:"No news is only good news from a source that talks. So look at the sources first, and then trust an empty search.",promptHtml:"Watchroom shows no events of a server. What does that prove?",optionsHtml:["That an attacker has been there","That nothing happened there, because an attack always leaves lines","That the server is switched off","Nothing, until you know that its logs arrive"],explHtml:"No news is only good news from a source that talks. So look at the sources first, and then trust an empty search."},{id:"q2",prompt:"Which log tells you how much data left the house, but not what it was?",options:["The process log of the laptops","The sign-in log","The firewall","The mail gateway"],correct:2,explanation:"A firewall sees addresses, ports, times and sizes. The content is usually encrypted, and it would be far too much to keep.",promptHtml:"Which log tells you how much data left the house, but not what it was?",optionsHtml:["The process log of the laptops","The sign-in log","The firewall","The mail gateway"],explHtml:"A firewall sees addresses, ports, times and sizes. The content is usually encrypted, and it would be far too much to keep."},{id:"q3",prompt:"An attacker was in the network for six weeks. Your logs go back seven days. What is the problem?",options:["The logs are too big","You must first delete the old alerts","None, because the last week is always the most important one","You cannot see how he came in"],correct:3,explanation:"Find the beginning, or he comes back the same way. That is why many rules ask for at least 90 days, or a whole year.",promptHtml:"An attacker was in the network for six weeks. Your logs go back seven days. What is the problem?",optionsHtml:["The logs are too big","You must first delete the old alerts","None, because the last week is always the most important one","You cannot see how he came in"],explHtml:"Find the beginning, or he comes back the same way. That is why many rules ask for at least 90 days, or a whole year."},{id:"q4",prompt:"How do you choose which new log to connect?",options:["Those that the SIEM can read without any parser","All of them, more is always better","The biggest one first","By the question that it answers"],correct:3,explanation:"Every gigabyte costs money and attention. Start with the questions that you must be able to answer on a bad day.",promptHtml:"How do you choose which new log to connect?",optionsHtml:["Those that the SIEM can read without any parser","All of them, more is always better","The biggest one first","By the question that it answers"],explHtml:"Every gigabyte costs money and attention. Start with the questions that you must be able to answer on a bad day."},{id:"q5",prompt:"Why does the log of the Windows domain controller matter so much?",options:["It is the smallest log of all","It has the content of all mails that were sent in the office","Attackers cannot delete it","Almost every sign-in of the office is checked there"],correct:3,explanation:"Whoever tries passwords or uses a stolen one leaves traces there, no matter which computer they sit at.",promptHtml:"Why does the log of the Windows domain controller matter so much?",optionsHtml:["It is the smallest log of all","It has the content of all mails that were sent in the office","Attackers cannot delete it","Almost every sign-in of the office is checked there"],explHtml:"Whoever tries passwords or uses a stolen one leaves traces there, no matter which computer they sit at."}],groups:[{title:"Who has stopped talking?",checks:["silent","since","mean"]},{title:"Which log knows it?",checks:["match","script","page","names"]},{title:"How well do we see?",checks:["blind","oldest","big","connect","never"]}],walk:`<ol>
<li>Open Watchroom, page Sources. The silent ones stand on top.</li>
<li>Click on the computer. The detail shows the last line.</li>
<li>In Case Files, open &quot;A computer has gone silent&quot;.</li>
<li>Open &quot;Which log knows it?&quot;. The text says what each log contains.</li>
<li>Search for <code>user=adm-owen EventID=1</code> in the last 7 days, and look for the time.</li>
<li>Read Lily&#39;s mail. Search for <code>index=web status=500</code> and look for the time.</li>
<li>Time range Yesterday, search <code>index=network answer=NXDOMAIN</code>.</li>
<li>Search <code>sourcetype=win:sysmon host=dc01</code>, last 7 days.</li>
<li>Time range All time, search <code>* | stats earliest(_time) as _time</code>.</li>
<li>Search <code>* | top index</code>, last 7 days.</li>
<li>Read Martin&#39;s mail. At the end of the page Sources you find what is not connected yet.</li>
<li>In Case Files, open &quot;What must not be in a log?&quot;.</li>
</ol>
`,lessonHtml:`<p>A SOC sees nothing with its own eyes. It reads what computers have written down. So before you search for attackers, ask three dull questions: which logs do we get, do they still arrive, and how far back do they go? Many attacks were not missed by a bad analyst. The line was never written, or never sent.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which log answers which question</li>
<li>How to notice that a source has gone silent</li>
<li>Why &quot;0 results&quot; can mean two very different things</li>
<li>How long to keep logs, what they cost, and what must not be in them</li>
</ul>
<h2 id="s-where-logs-come-from">Where logs come from</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Log</th>
<th>It knows</th>
<th>It does not know</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Sign-ins of Windows</strong> (domain controller)</td>
<td>Who signed in, from where, good or bad</td>
<td>What the person did afterwards</td>
</tr>
<tr>
<td><strong>Process log</strong> of laptops and servers</td>
<td>Every started program, its command, and who started it</td>
<td>What happened inside the program</td>
</tr>
<tr>
<td><strong>Linux sign-ins</strong> (<code>auth.log</code>)</td>
<td>ssh, sudo</td>
<td>The commands in the session</td>
</tr>
<tr>
<td><strong>VPN and cloud sign-ins</strong></td>
<td>Who came from outside, from which country, with which second factor</td>
<td></td>
</tr>
<tr>
<td><strong>Web server</strong></td>
<td>Every request with address, page, status, size</td>
<td>What the customer typed in a form</td>
</tr>
<tr>
<td><strong>Web proxy</strong></td>
<td>Which sites the staff opens, how much they send</td>
<td>The content, if it is encrypted</td>
</tr>
<tr>
<td><strong>DNS</strong></td>
<td>Every name that a computer looks up</td>
<td>Whether it really went there</td>
</tr>
<tr>
<td><strong>Mail gateway</strong></td>
<td>Sender, receiver, subject, attachment names</td>
<td>Who read it, who clicked</td>
</tr>
<tr>
<td><strong>Firewall</strong></td>
<td>Addresses, ports, sizes, allowed or blocked</td>
<td>What was in it</td>
</tr>
<tr>
<td><strong>EDR</strong></td>
<td>Strange behaviour on a computer</td>
<td>Devices without a sensor: printers, cranes, cameras</td>
</tr>
</tbody></table></div>
<p>No log knows everything. A good analyst walks from one to the next: the mail gateway says who got the mail, the proxy says who clicked, the process log says what started, the firewall says how much left.</p>
<h3 id="s-in-watchroom">In Watchroom</h3>
<p>Logs lie in <strong>indexes</strong>, big boxes by subject. Each line also has a <strong>source type</strong>, which says what kind of log it is, and a <strong>host</strong>, the computer that wrote it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Index</th>
<th>What is in it</th>
</tr>
</thead>
<tbody><tr>
<td><code>windows</code></td>
<td><code>win:security</code> (sign-ins and accounts), <code>win:sysmon</code> (started programs)</td>
</tr>
<tr>
<td><code>linux</code></td>
<td><code>linux:auth</code>, <code>linux:syslog</code></td>
</tr>
<tr>
<td><code>web</code></td>
<td><code>nginx:access</code>, the customer portal</td>
</tr>
<tr>
<td><code>network</code></td>
<td><code>fw:traffic</code>, <code>dns:query</code>, <code>proxy:web</code></td>
</tr>
<tr>
<td><code>mail</code>, <code>vpn</code>, <code>app</code></td>
<td>mail gateway, sign-ins from home, own programs</td>
</tr>
</tbody></table></div>
<p>You choose with <code>index=web</code> or <code>sourcetype=win:sysmon</code>. More about searching comes in lab 4. For this lab, a few examples are enough:</p>
<pre><code>index=web status=500                            errors of the web server
user=adm-owen EventID=1                         programs started by adm-owen
index=network answer=NXDOMAIN                   names that do not exist
* | stats earliest(_time) as _time              the oldest line
* | top index                                   which box is the fullest
</code></pre>
<p>Two numbers appear again and again. In the process log, <strong>EventID 1</strong> means &quot;a program was started&quot;. In a web log, a <strong>status</strong> of 500 or more means that the server itself has failed.</p>
<h2 id="s-silent-sources">Silent sources</h2>
<p>A source that stops is easy to miss, because nothing appears. No line, no alert, no colour. So the SIEM must watch its own sources: when did each one last talk, and how often does it normally talk?</p>
<p>Reasons, from harmless to bad:</p>
<ul>
<li>the computer is switched off or was replaced</li>
<li>the sending program has stopped, often after an update</li>
<li>the disk is full, or the network is blocked</li>
<li>the <strong>attacker has switched it off</strong>. This is a known technique. In the ATT&amp;CK list it is called <em>Impair Defenses</em></li>
</ul>
<p>You cannot see from here which one it is. So call the owner <strong>on the same day</strong>, look at the computer itself, and write down for which hours you are blind.</p>
<h3 id="s-nothing-happened-or-nobody-looked">Nothing happened, or nobody looked?</h3>
<p>A search that finds 0 events has two possible meanings. &quot;There was nothing&quot;, or &quot;there is no such log&quot;. Before you write &quot;nothing found&quot; into a report, search for something in the same log that must be there, for example any line of that computer on that day. If this finds nothing either, you are blind there.</p>
<blockquote>
<p>The domain controller of Harbourline sends its sign-ins, but not its started programs. A search for programs on dc01 gives 0, today and also on the day of an attack.</p>
</blockquote>
<h2 id="s-how-long-how-much-how-expensive">How long, how much, how expensive</h2>
<p><strong>How long?</strong> The security firm Mandiant counts every year how many days attackers were inside before anybody noticed. In its report of 2026, the middle value was 14 days, and some groups stayed for more than a year. A SIEM that keeps seven days cannot show how such an attack began.</p>
<ul>
<li>CIS Control 8 asks for at least <strong>90 days</strong>.</li>
<li>The rules for card payments (PCI DSS) ask for <strong>12 months</strong>, of which the last 3 must be ready at once.</li>
<li>Logs with names are personal data. So also set an <strong>end</strong>: what is no longer needed is deleted.</li>
</ul>
<p>Many teams keep new logs in fast storage, and older ones in slow, cheap storage.</p>
<p><strong>How much?</strong> A SIEM is often paid by the gigabyte. The firewall and the web logs fill it, and the most useful logs are often small ones. So choose <strong>by question</strong>, not by size:</p>
<ol>
<li>Which systems would hurt us most? (money, customers, crane, passwords)</li>
<li>Which question must we be able to answer about them on a bad day?</li>
<li>Which log answers it, and what does it cost?</li>
</ol>
<p>Take the cheap answers to the important questions first. Say clearly what stays blind.</p>
<h2 id="s-what-a-good-line-looks-like">What a good line looks like</h2>
<p>Time with zone, who, from where, what, on which object, result:</p>
<pre><code>2026-11-18T09:12:04Z portal sign-in user=c.berg src=198.51.100.23 result=failure reason=&quot;wrong password&quot;
</code></pre>
<p>What must <strong>never</strong> stand in a log: passwords, session cookies and keys, full card numbers, and more personal data than needed. Logs are copied to many places and read by many people. Whatever stands in them is easier to steal than from the database.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/92/final" target="_blank" rel="noopener noreferrer">NIST SP 800-92, Guide to Computer Security Log Management</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">Logging Cheat Sheet, OWASP</a>: what to write, and what not</li>
<li><a href="https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-monitoring/best-practices-event-logging-threat-detection" target="_blank" rel="noopener noreferrer">Best practices for event logging and threat detection, Australian Cyber Security Centre and partners</a></li>
<li><a href="https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026" target="_blank" rel="noopener noreferrer">M-Trends 2026, Mandiant</a>: how long attackers stay, with numbers</li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"03-collecting",title:"The way of a log line",summary:"A new server must be connected. Send its log lines to Watchroom with syslog, teach Watchroom to read a program that writes in its own way, and repair a source whose clock is five hours wrong.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["syslog","rsyslog","agents","parsing","regular expressions","normalisation","time zones","logger"],objectives:["Read the priority number of a syslog line","Send the logs of a Linux server to a SIEM","Turn a plain line into fields","Find and repair a wrong time zone"],standards:{rfc:["RFC 5424","RFC 3164","RFC 5425"],nist:["SP 800-92"],cis:["Control 8.2","Control 8.4","Control 8.9"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc"],world:{admin:!0,host:"quay01",ip:"10.20.4.22"},apps:["terminal","watchroom","files","guide"],open:["terminal"],banner:`quay01: a new server for the berth plan. Not yet connected to Watchroom.
The password for sudo is: shellschool`,notify:{title:"A new server",body:"Owen: quay01 is running since this morning. Could you connect its logs? Watchroom listens on siem01, port 514.",icon:"terminal"},soc:{page:"sources",range:"-24h",stories:["depot","spray"],zones:["depot-east"],parse:"shipsync:app"}},checks:[{id:"file",title:"You sit at the new server `quay01`. Somebody has tried wrong passwords with ssh already. In which file on this computer are these lines?",detail:"Look in `/var/log`",type:"answer_submitted",prompt:"/var/log/...",accept:["/var/log/auth.log","auth.log"],see:{t:"Files on the computer",id:"s-files-on-the-computer"},near:[{k:"ans",v:"/var/log/syslog",html:"That one has almost everything else. Sign-ins have a file of their own."},{k:"ans",v:"/var/log",html:"That is the folder. Which file in it?"}],hints:["All logs are in <code>/var/log</code>. One of the files is for sign-ins.","<code>grep -l</code> prints only the names of the files in which something was found.","<code>grep -l &#39;Failed password&#39; /var/log/*.log</code> prints <strong>/var/log/auth.log</strong>."],learnHtml:"Hardly one hour in the network, and somebody is already knocking. The lines are here, on this computer. As long as they are only here, an attacker who gets in can delete them.",answer:{v:"/var/log/auth.log"},titleHtml:"You sit at the new server <code>quay01</code>. Somebody has tried wrong passwords with ssh already. In which file on this computer are these lines?",detailHtml:"Look in <code>/var/log</code>"},{id:"own",title:"Write your own line into the log: facility `auth`, severity `notice`, and the text shall contain `Watch House`",type:"simulated_state",condition:"has(/var/log/auth.log, /Watch House/i)",see:{t:"Files on the computer",id:"s-files-on-the-computer"},near:[{k:"cmd",re:"^logger (?!.*-p)",fl:"",html:"Good, but without <code>-p</code> it is <code>user.notice</code> and lands in <code>/var/log/syslog</code>. Add <code>-p auth.notice</code>."},{k:"prog",name:"logger"}],hints:["The command is <code>logger</code>. The option <code>-p</code> takes facility and severity with a dot between them.","The text comes last, in quotation marks.","<code>logger -p auth.notice &quot;Watch House: test from quay01&quot;</code>"],learnHtml:"With a line of your own you can test the whole way, without waiting for an attacker. Good analysts use <code>logger</code> every time that something is connected.",answer:{cmds:['logger -p auth.notice "Watch House: test from quay01"']},titleHtml:"Write your own line into the log: facility <code>auth</code>, severity <code>notice</code>, and the text shall contain <code>Watch House</code>"},{id:"pri",title:"On the wire, facility and severity become one number, the PRI. Which number has `auth.notice`?",type:"answer_submitted",prompt:"Number",accept:["37","<37>"],see:{t:"The PRI number",id:"s-the-pri-number"},near:[{k:"ans",v:"45",html:"You added 8 once too often. 4 times 8 is 32."},{k:"ans",v:"20",html:"You multiplied 4 by 5. It is 4 times <strong>8</strong>, plus 5."},{k:"ans",v:"85",html:"That is authpriv.notice, facility 10. Here it is auth, facility 4."}],hints:["Look up the number of <code>auth</code> and the number of <code>notice</code> in the lesson.","auth is 4, notice is 5. Facility times 8, plus severity.","4 x 8 + 5 = <strong>37</strong>"],learnHtml:"Two small tables become one number. You will see it at the beginning of lines from firewalls and switches, and now you can read it.",answer:{v:"37"},titleHtml:"On the wire, facility and severity become one number, the PRI. Which number has <code>auth.notice</code>?"},{id:"back",title:"And the other way round: a line begins with `<165>`. Which facility and severity is that?",type:"answer_submitted",prompt:"facility.severity",accept:["local4.notice","local4 notice","local4, notice","20.5","/^(facility )?20[ ,]+(severity )?5$/"],see:{t:"The PRI number",id:"s-the-pri-number"},near:[{k:"ans",v:"local5.notice",html:"Count once more: 16 is local0, 17 is local1, 18 is local2, 19 is local3, 20 is ..."},{k:"ans",v:"local4.warning",html:"The severity is the rest of the division: 165 - 160 = 5."}],hints:["165 divided by 8: how often does it fit, and what is left?","20 times 8 is 160, and 5 is left. Facility 16 is local0, so 20 is...","Facility 20 is local4, severity 5 is notice: <strong>local4.notice</strong>"],learnHtml:"Backwards you divide by 8 and look at the rest. The areas local0 to local7 belong to nobody. Many firewalls use local4 or local7, because it can be chosen freely.",answer:{v:"local4.notice"},titleHtml:"And the other way round: a line begins with <code>&lt;165&gt;</code>. Which facility and severity is that?"},{id:"conf",title:"Write a file in `/etc/rsyslog.d/` that sends all messages to `siem01.harbourline.lab`, port 514, with **TCP**",type:"simulated_state",condition:"fwd(tcp)",see:{t:"Sending",id:"s-sending"},near:[{k:"if",cond:"fwd(udp)",html:"One <code>@</code> is UDP. A lost line would be lost for good. Write two."},{k:"cmd",re:"sudo echo .*>",fl:"",html:"The arrow belongs to your own shell, and that has no rights here. Use <code>echo &#39;...&#39; | sudo tee file</code>."},{k:"cmd",re:"echo \\*\\.\\*",fl:"",html:"Without quotation marks, the shell replaces the stars. Put the line in single quotes."},{k:"prog",name:"tee"}],hints:["The file must end with <code>.conf</code>. Two signs <code>@@</code> mean TCP.","The line is <code>*.* @@siem01.harbourline.lab:514</code>. You need the rights of root, and <code>tee</code> helps with that.","<code>echo &#39;*.* @@siem01.harbourline.lab:514&#39; | sudo tee /etc/rsyslog.d/60-watchroom.conf</code>"],learnHtml:"One line, and everything that happens on this server exists twice from now on. The second copy is out of reach for whoever breaks in here.",answer:{cmds:["echo '*.* @@siem01.harbourline.lab:514' | sudo tee /etc/rsyslog.d/60-watchroom.conf"]},titleHtml:"Write a file in <code>/etc/rsyslog.d/</code> that sends all messages to <code>siem01.harbourline.lab</code>, port 514, with <strong>TCP</strong>"},{id:"start",title:"Check the settings, then restart `rsyslog`, so that it reads the new file",type:"simulated_state",condition:"kv(fwd.quay01, tcp)",see:{t:"Sending",id:"s-sending"},near:[{k:"cmd",re:"systemctl reload",fl:"",html:"rsyslog reads new rules only at a restart."},{k:"cmd",re:"restart rsyslogd",fl:"",html:"The service is called <code>rsyslog</code>, without a d."},{k:"if",cond:"tried(/rsyslogd/) && !fwd.quay01",html:"The settings are checked. Now restart the service."}],hints:["<code>rsyslogd -N1</code> checks. <code>systemctl restart</code> restarts.","Both need <code>sudo</code>. The service is called <code>rsyslog</code>, the program <code>rsyslogd</code>.","<code>sudo rsyslogd -N1</code>, then <code>sudo systemctl restart rsyslog</code>"],learnHtml:"A program reads its settings when it starts. Check first: with a mistake in the file, rsyslog would start and send nothing, and nobody would tell you.",answer:{cmds:["sudo rsyslogd -N1","sudo systemctl restart rsyslog"]},titleHtml:"Check the settings, then restart <code>rsyslog</code>, so that it reads the new file"},{id:"arrive",title:"Send one more line with `logger`, and make sure that it arrives in Watchroom",type:"simulated_state",condition:"arrivesLike(quay01, /Watch House|test|hello/i)",see:{t:"Sending",id:"s-sending"},near:[{k:"if",cond:"arrived.quay01",html:"Something has arrived already, but not your test. Put the words &quot;Watch House&quot; into the text."},{k:"if",cond:"!fwd.quay01",html:"rsyslog does not send yet. Have you restarted it?"}],hints:["The same command as before, with any text that has &quot;Watch House&quot; in it.","<code>logger -p auth.notice &quot;Watch House: second test&quot;</code>"],learnHtml:"Never believe that something is connected because a file looks right. Send something, and look whether it arrives.",answer:{cmds:['logger -p auth.notice "Watch House: second test"']},titleHtml:"Send one more line with <code>logger</code>, and make sure that it arrives in Watchroom"},{id:"see",title:"Look at it with your own eyes: search in **Watchroom** for all lines of this server",type:"simulated_state",condition:"only(host, quay01)",see:{t:"Sending",id:"s-sending"},near:[{k:"if",cond:"arrived.quay01 && search.n > 0",html:"Search only for this computer: <code>host=quay01</code>."}],hints:["Open Watchroom, page Search.","Every line has a field <code>host</code> with the name of the computer.","Search for <code>host=quay01</code>, time range Last 24 hours."],learnHtml:"From now on, everything on this server can be searched, also when the server is gone. Look at the fields: Watchroom has recognised the program, the facility and the severity by itself.",answer:{steps:["Search for <code>host=quay01</code>, time range Last 24 hours."]},titleHtml:"Look at it with your own eyes: search in <strong>Watchroom</strong> for all lines of this server"},{id:"parse",title:"ShipSync writes lines that Watchroom cannot read. Open **Sources**, **Parser...**, and turn them into the fields `level`, `depot` and `job`. Every line must fit",type:"simulated_state",condition:"field(shipsync:app, level, depot, job) && parser.share == 100",see:{t:"From a line to fields",id:"s-from-a-line-to-fields"},near:[{k:"if",cond:"parser.try > 0 && parser.try < 100",html:"Some lines do not fit yet. The table shows one of them: what is different in it?"},{k:"if",cond:"parser.try == 0",html:"Nothing fits. Did you write the bars as <code>\\|</code>? Without the backslash a bar means &quot;or&quot;."},{k:"if",cond:"field(shipsync:app, level) && !field(shipsync:app, job)",html:"The levels are there. The task also wants <code>depot</code> and <code>job</code>, with exactly these names."}],hints:["Open Sources, press &quot;Parser...&quot;. Below the pattern you see at once which lines fit and which fields come out.","The line is: date, bar, level, bar, depot, bar, <code>job</code>, number, text. A real bar is written <code>\\|</code>.","<code>\\|(?&lt;level&gt;\\w+)\\|(?&lt;depot&gt;\\w+)\\|job (?&lt;job&gt;\\d+) (?&lt;message&gt;.*)</code> and then &quot;Save the parser&quot;."],learnHtml:"Now you teach the machine to read. Look for what is the same in every line: three bars, then the word job and a number. Everything between them gets a name.",answer:{steps:["<code>\\|(?&lt;level&gt;\\w+)\\|(?&lt;depot&gt;\\w+)\\|job (?&lt;job&gt;\\d+) (?&lt;message&gt;.*)</code> and then &quot;Save the parser&quot;."]},titleHtml:"ShipSync writes lines that Watchroom cannot read. Open <strong>Sources</strong>, <strong>Parser...</strong>, and turn them into the fields <code>level</code>, <code>depot</code> and <code>job</code>. Every line must fit"},{id:"use",title:"Now the question that was impossible before: which depot had the most warnings (`WRN`) in the last 7 days?",type:"answer_submitted",prompt:"Depot",accept:["east"],see:{t:"From a line to fields",id:"s-from-a-line-to-fields"},near:[{k:"ans",v:"north",html:"Is the time range &quot;Last 7 days&quot;, and did you search only for <code>level=WRN</code>?"},{k:"ans",v:"south",html:"That one has the fewest. Look at the first line of the table."}],hints:["The new fields work like all others: <code>sourcetype=shipsync:app level=WRN</code>.","Add <code>| top depot</code>, and choose the last 7 days.","The depot <strong>east</strong> has the most, 193."],learnHtml:"The lines were there all the time. But only now can you ask a question about them. This is why somebody in every SOC loves parsers.",answer:{v:"east"},titleHtml:"Now the question that was impossible before: which depot had the most warnings (<code>WRN</code>) in the last 7 days?"},{id:"late",title:"In **Sources**, look at `depot-east`, the door system in Boston. By how many hours is its last line behind?",type:"answer_submitted",prompt:"Hours",accept:["5","five","5 h","5 hours"],see:{t:"Time",id:"s-time"},near:[{k:"ans",v:"0",html:"Look at the time of the last line, and then at the clock of Watchroom."},{k:"if",cond:'src.open == "depot-east linux:auth"',html:"Compare the time of the last line with the time now, 09-something."}],hints:["Page Sources, computer <code>depot-east</code>.","The column &quot;Last line&quot;, or the detail. Compare with the clock at the bottom left.","It is behind by <strong>5</strong> hours."],learnHtml:"New lines come every few minutes, but the last one is always hours old. That is not a silent source. That is a clock that means something else.",answer:{v:"5"},titleHtml:"In <strong>Sources</strong>, look at <code>depot-east</code>, the door system in Boston. By how many hours is its last line behind?"},{id:"zone",title:"The lines come at once, but their time is wrong: the system writes the time of Boston and does not say so. Tell Watchroom",type:"simulated_state",condition:"zone.depot-east == -5",see:{t:"Time",id:"s-time"},near:[{k:"if",cond:"zone.depot-east == 1",html:"Now it is even further away. Boston is in the west, so it is UTC <strong>minus</strong>."},{k:"if",cond:"zone.depot-east == -8",html:"That is Los Angeles. Now the lines come from the future."}],hints:["Click on <code>depot-east</code>. In the detail you can choose a time zone.","Boston lies in the west, so its clocks are behind: UTC minus something.","Choose &quot;UTC-5 (Boston, New York, winter)&quot;."],learnHtml:"Nothing is broken in Boston. The door system writes the time that its people see on the wall. It only does not say so. Watchroom must know it, and corrects all lines at once.",answer:{steps:["Choose &quot;UTC-5 (Boston, New York, winter)&quot;."]},titleHtml:"The lines come at once, but their time is wrong: the system writes the time of Boston and does not say so. Tell Watchroom"},{id:"door",title:"Judy Marsh is in England, but on 17 November her badge was tried at the door in Boston, and denied. When was that, in UTC?",type:"answer_submitted",prompt:"hh:mm",accept:["22:47","22:47:10","2026-11-17 22:47:10","2026-11-17 22:47"],see:{t:"Time",id:"s-time"},near:[{k:"ans",v:"17:47",html:"That is the time on the wall in Boston. The task asks for UTC."},{k:"ans",v:"12:47",html:"You went in the wrong direction. Boston is behind UTC, so add the five hours."}],hints:["Search for <code>host=depot-east user=judy</code>, in the last 24 hours.","Watchroom shows the corrected time on the left. The line itself still says 17:47:10.","It was at <strong>22:47</strong>, that is 17:47 in Boston plus five hours."],learnHtml:"At 22:44 UTC, somebody signed in from another country with Judy&#39;s password. Three minutes later, somebody tried her badge at a door in Boston. With the wrong clock, five hours lay between the two, and nobody would have seen that they belong together.",answer:{v:"22:47"},titleHtml:"Judy Marsh is in England, but on 17 November her badge was tried at the door in Boston, and denied. When was that, in UTC?"}],flags:[],quiz:[{id:"q1",prompt:"Why do you send logs with TCP and not with UDP, if you can choose?",options:["With UDP, a lost line is lost, and nobody notices","UDP cannot carry text","TCP needs no port","TCP is always encrypted, so that nobody can read the lines"],correct:0,explanation:"UDP sends and forgets. TCP notices when nobody listens. Neither of them hides the content: for that you need TLS, normally on port 6514.",promptHtml:"Why do you send logs with TCP and not with UDP, if you can choose?",optionsHtml:["With UDP, a lost line is lost, and nobody notices","UDP cannot carry text","TCP needs no port","TCP is always encrypted, so that nobody can read the lines"],explHtml:"UDP sends and forgets. TCP notices when nobody listens. Neither of them hides the content: for that you need TLS, normally on port 6514."},{id:"q2",prompt:"Which severity is the worst one in syslog?",options:["10, critical","7, debug","5, notice","0, emergency"],correct:3,explanation:"The scale goes from 0 (emergency) to 7 (debug). The smaller the number, the worse it is.",promptHtml:"Which severity is the worst one in syslog?",optionsHtml:["10, critical","7, debug","5, notice","0, emergency"],explHtml:"The scale goes from 0 (emergency) to 7 (debug). The smaller the number, the worse it is."},{id:"q3",prompt:"What does an agent on a computer do better than plain syslog?",options:["It stops every attack by itself","It needs no updates","It reads any file, and has a buffer","It makes the logs smaller by leaving out every second line"],correct:2,explanation:"An agent is a small program of the SIEM. It costs care on every computer, but it reads Windows event logs and files, sends encrypted, and has a buffer.",promptHtml:"What does an agent on a computer do better than plain syslog?",optionsHtml:["It stops every attack by itself","It needs no updates","It reads any file, and has a buffer","It makes the logs smaller by leaving out every second line"],explHtml:"An agent is a small program of the SIEM. It costs care on every computer, but it reads Windows event logs and files, sends encrypted, and has a buffer."},{id:"q4",prompt:"One product writes `src`, one `client_ip`, one `IpAddress`. What does normalising mean?",options:["Giving the same name to the same thing","Deleting the lines that are different","Sorting the lines by size","Asking the makers of all products to use one language"],correct:0,explanation:"Only then can one search find an address in all logs. Many SIEMs have a fixed list of such names, for example ECS or CIM.",promptHtml:"One product writes <code>src</code>, one <code>client_ip</code>, one <code>IpAddress</code>. What does normalising mean?",optionsHtml:["Giving the same name to the same thing","Deleting the lines that are different","Sorting the lines by size","Asking the makers of all products to use one language"],explHtml:"Only then can one search find an address in all logs. Many SIEMs have a fixed list of such names, for example ECS or CIM."},{id:"q5",prompt:"A log says `03/04/2026 10:15:00`. What is wrong with it?",options:["It has too few digits","Nothing","A log may contain a time, but it may never contain a full date","It has no zone, and day or month is unclear"],correct:3,explanation:"Use the order year, month, day, and say the zone: 2026-04-03T10:15:00Z. The Z stands for UTC.",promptHtml:"A log says <code>03/04/2026 10:15:00</code>. What is wrong with it?",optionsHtml:["It has too few digits","Nothing","A log may contain a time, but it may never contain a full date","It has no zone, and day or month is unclear"],explHtml:"Use the order year, month, day, and say the zone: 2026-04-03T10:15:00Z. The Z stands for UTC."}],groups:[{title:"On the server",checks:["file","own","pri","back"]},{title:"To Watchroom",checks:["conf","start","arrive","see"]},{title:"Make it readable",checks:["parse","use"]},{title:"The wrong clock",checks:["late","zone","door"]}],walk:`<ol>
<li><code>grep -l &#39;Failed password&#39; /var/log/*.log</code> shows the names of the files.</li>
<li>Use <code>logger -p auth.notice &quot;...&quot;</code>.</li>
<li>Multiply the facility by 8 and add the severity.</li>
<li>Divide by 8. The rest is the severity.</li>
<li>Write the line with <code>echo ... | sudo tee /etc/rsyslog.d/60-watchroom.conf</code>.</li>
<li><code>sudo rsyslogd -N1</code>, then <code>sudo systemctl restart rsyslog</code>.</li>
<li>Use <code>logger</code> once more.</li>
<li>In Watchroom, page Search: <code>host=quay01</code>.</li>
<li>Sources, &quot;Parser...&quot;. Write a pattern with groups. The table below shows at once what fits.</li>
<li>Search <code>sourcetype=shipsync:app level=WRN | top depot</code>, last 7 days.</li>
<li>Click on <code>depot-east</code> in Sources.</li>
<li>In the detail, choose the time zone.</li>
<li>Search <code>host=depot-east user=judy</code>. The column on the left shows UTC now.</li>
</ol>
`,lessonHtml:`<p>A line in a SIEM has travelled. A program wrote it, something carried it, something cut it into fields, and something decided which time it belongs to. At each of these four places it can get lost or become wrong. In this lab you follow the way from one end to the other.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What syslog is, and what the number at the beginning means</li>
<li>How to connect a Linux server to a SIEM</li>
<li>When you need an agent</li>
<li>How a plain line becomes fields</li>
<li>Why time is the most common mistake of all</li>
</ul>
<h2 id="s-syslog">Syslog</h2>
<p><strong>Syslog</strong> is the old and simple way in which Unix computers, firewalls, switches and printers pass on messages. A message has:</p>
<ul>
<li>a <strong>facility</strong>: from which area does it come?</li>
<li>a <strong>severity</strong>: how bad is it?</li>
<li>a time, the name of the computer, the name of the program, and the text</li>
</ul>
<div class="md-t"><table>
<thead>
<tr>
<th>Number</th>
<th>Facility</th>
<th></th>
<th>Number</th>
<th>Severity</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>kern</td>
<td></td>
<td>0</td>
<td>emerg, unusable</td>
</tr>
<tr>
<td>1</td>
<td>user</td>
<td></td>
<td>1</td>
<td>alert</td>
</tr>
<tr>
<td>2</td>
<td>mail</td>
<td></td>
<td>2</td>
<td>crit</td>
</tr>
<tr>
<td>3</td>
<td>daemon</td>
<td></td>
<td>3</td>
<td>err</td>
</tr>
<tr>
<td>4</td>
<td>auth</td>
<td></td>
<td>4</td>
<td>warning</td>
</tr>
<tr>
<td>9</td>
<td>cron</td>
<td></td>
<td>5</td>
<td>notice</td>
</tr>
<tr>
<td>10</td>
<td>authpriv</td>
<td></td>
<td>6</td>
<td>info</td>
</tr>
<tr>
<td>16 to 23</td>
<td>local0 to local7, free for you</td>
<td></td>
<td>7</td>
<td>debug</td>
</tr>
</tbody></table></div>
<h3 id="s-the-pri-number">The PRI number</h3>
<p>On the wire, both become one number in angle brackets, the <strong>PRI</strong>:</p>
<pre><code>PRI = facility x 8 + severity          authpriv.notice  =  10 x 8 + 5  =  &lt;85&gt;
</code></pre>
<p>Backwards: divide by 8. The whole number is the facility, the rest is the severity. <code>&lt;85&gt;</code>: 85 / 8 = 10, rest 5.</p>
<pre><code>&lt;85&gt;Nov 18 09:12:04 quay01 sudo: ops : TTY=pts/0 ; PWD=/home/ops ; USER=root ; COMMAND=/usr/bin/apt update
&lt;85&gt;1 2026-11-18T09:12:04.003Z quay01 sudo - - - ops : TTY=pts/0 ; PWD=/home/ops ; USER=root ; COMMAND=/usr/bin/apt update
</code></pre>
<p>The first line is the old form (RFC 3164): no year, no time zone. The second one is the new form (RFC 5424). You will meet the old one for many more years.</p>
<h3 id="s-files-on-the-computer">Files on the computer</h3>
<p>On Ubuntu and Debian, the service <strong>rsyslog</strong> receives the messages and writes them into files: <code>/var/log/auth.log</code> for sign-ins, <code>/var/log/syslog</code> for almost everything else. With <strong>logger</strong> you write a line of your own. It is the best test there is:</p>
<pre><code>logger -p auth.notice &quot;Watch House: test from quay01&quot;
tail -1 /var/log/auth.log
</code></pre>
<h2 id="s-sending">Sending</h2>
<p>rsyslog can also pass everything on. One line in a file in <code>/etc/rsyslog.d/</code> is enough:</p>
<pre><code>*.*    @@siem01.harbourline.lab:514
</code></pre>
<ul>
<li><code>*.*</code> means: every facility, every severity. <code>auth,authpriv.*</code> would send only sign-ins.</li>
<li><strong>One</strong> <code>@</code> means UDP, <strong>two</strong> <code>@@</code> mean TCP.</li>
<li>The usual port is 514. With encryption (TLS) it is 6514.</li>
</ul>
<p>You need the rights of root for this file. A normal <code>sudo echo ... &gt; file</code> does not work, because the arrow belongs to your shell, not to sudo. Use <code>tee</code>:</p>
<pre><code>echo &#39;*.* @@siem01.harbourline.lab:514&#39; | sudo tee /etc/rsyslog.d/60-watchroom.conf
sudo rsyslogd -N1                      check the settings
sudo systemctl restart rsyslog         read them
</code></pre>
<p><strong>UDP or TCP?</strong> With UDP a line is sent and forgotten. If the network is busy, it is gone, and nobody notices. TCP notices. Neither of them is encrypted: on the way, everybody could read or change the lines. In a real network use TLS.</p>
<h3 id="s-agents">Agents</h3>
<p>Syslog is not enough for everything. Windows does not speak it, and many programs write only into a file. For these there are <strong>agents</strong>: small programs that you install on each computer. They read files and event logs, keep lines when the network is down, encrypt, and can be managed from one place. The price: one more program on every computer that needs updates and rights.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>For what</th>
</tr>
</thead>
<tbody><tr>
<td>Syslog</td>
<td>Linux, firewalls, switches, printers</td>
</tr>
<tr>
<td>Agent</td>
<td>Windows, Linux with many files, laptops outside of the office</td>
</tr>
<tr>
<td>Asking an interface (API)</td>
<td>Cloud services: the SIEM fetches the lines every few minutes</td>
</tr>
</tbody></table></div>
<p>A <strong>collector</strong> often stands in between: all send to it, and it sorts, filters and passes on. An attacker who takes over a computer can delete the files there. The copy in the SIEM stays.</p>
<h2 id="s-from-a-line-to-fields">From a line to fields</h2>
<pre><code>18/11/2026 09:10:16|WRN|south|job 9630 slow answer after 5s
</code></pre>
<p>You can read this. For the SIEM it is only text. It cannot count warnings per depot, because it does not know what a depot is. A <strong>parser</strong> cuts the line into <strong>fields</strong>. Usually it is a regular expression with <strong>named groups</strong>: <code>(?&lt;name&gt;pattern)</code> means &quot;what fits here gets this name&quot;.</p>
<pre><code>user (?&lt;user&gt;\\w+) from (?&lt;src&gt;[\\d.]+)
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Piece</th>
<th>Fits</th>
</tr>
</thead>
<tbody><tr>
<td><code>\\w+</code></td>
<td>one word: letters, digits, underscore</td>
</tr>
<tr>
<td><code>\\d+</code></td>
<td>digits</td>
</tr>
<tr>
<td><code>[^|]+</code></td>
<td>everything up to the next bar</td>
</tr>
<tr>
<td><code>|</code></td>
<td>a real bar. Without the backslash it means &quot;or&quot;</td>
</tr>
<tr>
<td><code>.*</code></td>
<td>the rest</td>
</tr>
</tbody></table></div>
<p>Regular expressions have their own labs in module 27. The rule for parsers: <strong>every</strong> line must fit, also the ugly ones. Lines that do not fit vanish from all searches that use the fields, and no error tells you so. Watchroom shows how many fit.</p>
<h3 id="s-the-same-thing-the-same-name">The same thing, the same name</h3>
<p>One product writes <code>src</code>, one <code>client_ip</code>, one <code>IpAddress</code>. <strong>Normalising</strong> means giving the same name to the same thing. Then one search finds an address in all logs. In Watchroom: <code>user</code>, <code>src</code> (where from), <code>dest</code> (where to), <code>action</code> (success, failure, allowed, blocked). Other SIEMs have other lists, for example the Elastic Common Schema, with <code>source.ip</code> and <code>user.name</code>.</p>
<h2 id="s-time">Time</h2>
<p>An attack is a story, and a story needs an order. With wrong times, the effect comes before the cause.</p>
<ul>
<li><strong>Zone missing.</strong> A computer in Boston writes <code>17:47</code> and means its own time. The SIEM believes that it is UTC and puts the line five hours too early.</li>
<li><strong>Order of day and month.</strong> <code>03/04/2026</code>: March or April?</li>
<li><strong>Clock wrong.</strong> Without a time server (NTP) every clock drifts away.</li>
<li><strong>Summer time.</strong> Twice a year, local time jumps by one hour. UTC never does.</li>
</ul>
<p>The rule: write <strong>UTC</strong>, with the zone, year first: <code>2026-11-18T09:12:04Z</code>. If a device cannot do that, tell the SIEM in which zone it lives.</p>
<p>Boston in winter is UTC-5. So 17:47 there is 22:47 UTC. You can check it: <code>date -u -d &#39;2026-11-17 17:47 -0500&#39;</code>.</p>
<p>How do you notice it? In the list of sources, the last line of such a device is always the same number of hours old, although new lines come all the time. If its zone lies in the east, its lines come from the future.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc5424" target="_blank" rel="noopener noreferrer">RFC 5424, The Syslog Protocol</a></li>
<li><a href="https://www.rsyslog.com/doc/" target="_blank" rel="noopener noreferrer">rsyslog documentation</a></li>
<li><a href="https://www.elastic.co/guide/en/ecs/current/index.html" target="_blank" rel="noopener noreferrer">Elastic Common Schema</a>: one well-known list of field names</li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"04-search",title:"Ask the logs a question",summary:"Thirty thousand lines, and you need nine of them. Learn the search language of a SIEM step by step - time, words, fields, stars, AND, OR and NOT.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["siem","search","query language","fields","wildcards","boolean","time range"],objectives:["Choose the right time range before anything else","Search with fields instead of words","Combine conditions with AND, OR, NOT and brackets","Save a search and use it in the terminal"],standards:{nist:["SP 800-92","CSF 2.0 DE.AE"],cis:["Control 8.11"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc"],apps:["watchroom","terminal","files","guide"],open:["watchroom"],banner:"The same search works here:  wsearch 'index=vpn'      Help:  man wsearch",notify:{title:"Search",body:"Daniel: Everybody types something into that box. Few people ask it a question. Let me show you the difference.",icon:"watchroom"},soc:{page:"search",range:"-24h"}},checks:[{id:"first",title:"Search for all events of the VPN: `index=vpn`, in the last 24 hours",type:"simulated_state",condition:"only(index, vpn)",see:{t:"Fields",id:"s-fields"},near:[{k:"if",cond:"search.err",html:"Read the red sentence. It says what Watchroom did not understand."},{k:"if",cond:"search.n > 0",html:"Did you write <code>index=vpn</code> with an equals sign, and without spaces?"}],hints:["Type into the large field at the top.","<code>index=vpn</code>, and press Enter. The time range is already right."],learnHtml:"One box, one day. You see bars for the time, a list of fields on the left, and the lines. That is the view in which an analyst spends half of the day.",answer:{steps:["<code>index=vpn</code>, and press Enter.","The time range is already right."]},titleHtml:"Search for all events of the VPN: <code>index=vpn</code>, in the last 24 hours"},{id:"yday",title:"Now the same for **Yesterday**. How many events are there?",type:"answer_submitted",prompt:"Number",accept:["23"],see:{t:"Time first",id:"s-time-first"},near:[{k:"ans",v:"16",html:"Is the range &quot;Yesterday&quot;? &quot;Last 24 hours&quot; is something else."}],hints:["Beside the search field is a list with time ranges.","Choose Yesterday. The search runs again by itself.","There are <strong>23</strong> events."],learnHtml:"&quot;Yesterday&quot; is a fixed piece of time, from midnight to midnight. If you tell a colleague a number, always say for which time it counts.",answer:{v:"23"},titleHtml:"Now the same for <strong>Yesterday</strong>. How many events are there?"},{id:"fail",title:"How many of them are failed sign-ins? Use the field `action`",type:"answer_submitted",prompt:"Number",accept:["19"],see:{t:"Fields",id:"s-fields"},near:[{k:"ans",v:"4",html:"These are the successful ones. Look for <code>action=failure</code>."},{k:"ans",v:"0",html:"Look at the values of <code>action</code> on the left. It is <code>failure</code>, not <code>failed</code>."}],hints:["The field is called <code>action</code>. Click on it on the left to see its values.","<code>index=vpn action=failure</code>, Yesterday.","There are <strong>19</strong>."],learnHtml:"You go from the big box to the small one, one condition at a time. Watch the number: 23 becomes less. If it becomes 0, the last condition was wrong.",answer:{v:"19"},titleHtml:"How many of them are failed sign-ins? Use the field <code>action</code>"},{id:"star",title:"In the index `linux`, the word `fail` finds nothing yesterday. Change the word so that it also finds `failed` and `failure`. How many events are there now?",type:"answer_submitted",prompt:"Number",accept:["54"],see:{t:"Words and phrases",id:"s-words-and-phrases"},near:[{k:"ans",v:"0",html:"That is the search without the star."},{k:"ans",v:"102",html:"Did you leave out <code>index=linux</code>? Then mail, VPN and Windows are counted as well."}],hints:["A certain sign stands for any letters.","Put a star behind the word: <code>index=linux fail*</code>, Yesterday.","There are <strong>54</strong>."],learnHtml:"A computer does what you say, not what you mean. <code>fail</code> is a word, and in no line does it stand alone. This is one of the most common reasons for wrong reports that say &quot;nothing found&quot;.",answer:{v:"54"},titleHtml:"In the index <code>linux</code>, the word <code>fail</code> finds nothing yesterday. Change the word so that it also finds <code>failed</code> and <code>failure</code>. How many events are there now?"},{id:"or",title:"How many times did Ruth or Simon sign in to the VPN successfully in the last 7 days?",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Several conditions",id:"s-several-conditions"},near:[{k:"ans",v:"2",html:"Is the range &quot;Last 7 days&quot;?"},{k:"ans",v:"0",html:"<code>user=ruth user=simon</code> would mean both at once, and no event has two users. Use OR."}],hints:["You need three things: the index, the action, and one of two users.","<code>index=vpn action=success (user=ruth OR user=simon)</code>, Last 7 days. OR in capital letters.","There are <strong>5</strong>."],learnHtml:"Two people, one condition. Without the brackets, different SIEMs understand different things. With them, all agree.",answer:{v:"5"},titleHtml:"How many times did Ruth or Simon sign in to the VPN successfully in the last 7 days?"},{id:"side",title:"Search `index=web` for yesterday. From how many different addresses did requests come? The list of fields on the left knows it",type:"answer_submitted",prompt:"Number",accept:["58"],see:{t:"Fields",id:"s-fields"},near:[{k:"ans",v:"991",html:"That is the number of events. Look at the number beside <code>src</code>."},{k:"ans",v:"17",html:"That is <code>uri_path</code>, the number of different pages."}],hints:["Search <code>index=web</code>, Yesterday.","The number to the right of each field says how many different values it has.","Beside <code>src</code> stands <strong>58</strong>."],learnHtml:"You did not have to read a single line for this. The list on the left counts for you. A field with few values is good for sorting, one with many values is good for finding.",answer:{v:"58"},titleHtml:"Search <code>index=web</code> for yesterday. From how many different addresses did requests come? The list of fields on the left knows it"},{id:"not",title:'Yesterday the portal answered 37 times "not found", status 404. How many are left without the pages that end in `.php`?',type:"answer_submitted",prompt:"Number",accept:["27"],see:{t:"Several conditions",id:"s-several-conditions"},near:[{k:"ans",v:"10",html:"These are the .php pages. The task asks for the others."},{k:"ans",v:"37",html:"That is all of them. NOT must be written in capital letters."}],hints:["Begin with <code>index=web status=404</code>, Yesterday. Then exclude something.","The field with the page is <code>uri_path</code>. A star stands for anything in front of <code>.php</code>.","<code>index=web status=404 NOT uri_path=*.php</code> finds <strong>27</strong>."],learnHtml:"Attackers ask for hundreds of <code>.php</code> pages that do not exist here. Without them you see the rest: customers who really ran into an error.",answer:{v:"27"},titleHtml:"Yesterday the portal answered 37 times &quot;not found&quot;, status 404. How many are left without the pages that end in <code>.php</code>?"},{id:"num",title:"In the last 7 days, somebody sent more than 300,000,000 bytes in one single request through the web proxy (`sourcetype=proxy:web`). Which user?",type:"answer_submitted",prompt:"User",accept:["ruth","ruth palmer"],see:{t:"Numbers and networks",id:"s-numbers-and-networks"},near:[{k:"ans",v:"svc-backup",html:"The backup goes through the firewall, not through the web proxy. Add <code>sourcetype=proxy:web</code>."}],hints:["Fields with numbers can be compared with <code>&gt;</code> and <code>&lt;</code>.","<code>sourcetype=proxy:web bytes_out&gt;300000000</code>, Last 7 days. Write the number without commas.","All six events belong to <strong>ruth</strong>."],learnHtml:"Three hundred million bytes, 300 megabytes, in one request: that is no normal web page. Sizes are one of the best signs for data that leaves the house.",answer:{v:"ruth"},titleHtml:"In the last 7 days, somebody sent more than 300,000,000 bytes in one single request through the web proxy (<code>sourcetype=proxy:web</code>). Which user?"},{id:"net",title:"Two people typed a wrong Windows password yesterday, from an address of the office network (`EventID=4625`, `src=10.20.4.0/24`). Simon was one. Who was the other?",type:"answer_submitted",prompt:"User",accept:["peter","peter lowe"],see:{t:"Numbers and networks",id:"s-numbers-and-networks"},near:[{k:"ans",v:"grace",html:"That was on Monday. The task asks for yesterday, Tuesday 17 November."}],hints:["<code>EventID=4625</code> is a failed Windows sign-in.","<code>EventID=4625 src=10.20.4.0/24</code>, Yesterday. Then look at the field <code>user</code> on the left.","Simon and <strong>peter</strong>, two each."],learnHtml:"A wrong password from an inside address is a typing error, or an attacker who is already in the house. So &quot;from inside?&quot; is one of the first questions, and the network answers it.",answer:{v:"peter"},titleHtml:"Two people typed a wrong Windows password yesterday, from an address of the office network (<code>EventID=4625</code>, <code>src=10.20.4.0/24</code>). Simon was one. Who was the other?"},{id:"window",title:"On 12 November, between 22:00 and 22:05, one address opened far more connections through the firewall than all others. Which one?",detail:"Time range **Choose a time...**, then `sourcetype=fw:traffic`",type:"answer_submitted",prompt:"Address",accept:["10.20.4.50"],see:{t:"Time first",id:"s-time-first"},near:[{k:"ans",v:"198.51.100.23",html:"That one knocked on other days. Which address has almost all of the events here?"}],hints:["In the list of time ranges, the last entry is &quot;Choose a time...&quot;.","From <code>2026-11-12 22:00</code> to <code>2026-11-12 22:05</code>, search <code>sourcetype=fw:traffic</code>, and click on the field <code>src</code>.","All 137 come from <strong>10.20.4.50</strong>. That is sec01, the scanner of Harbourline."],learnHtml:"When you know the minute, take the minute. Five minutes of firewall are easy to read. And here the bars and the list on the left show it at first sight.",answer:{v:"10.20.4.50"},titleHtml:"On 12 November, between 22:00 and 22:05, one address opened far more connections through the firewall than all others. Which one?",detailHtml:"Time range <strong>Choose a time...</strong>, then <code>sourcetype=fw:traffic</code>"},{id:"miss",title:"Mails yesterday: `attachment!=papers.pdf` finds 11, and `NOT attachment=papers.pdf` finds many more. How many?",type:"answer_submitted",prompt:"Number",accept:["69"],see:{t:"NOT and != are not the same",id:"s-not-and-are-not-the-same"},near:[{k:"ans",v:"11",html:"That is the one with <code>!=</code>."},{k:"ans",v:"58",html:"These are the mails without any attachment. Add the ones with another attachment."}],hints:["Try both, Yesterday, and look at the number of events.","<code>index=mail NOT attachment=papers.pdf</code>","There are <strong>69</strong>."],learnHtml:"A mail without an attachment has no field <code>attachment</code>. <code>!=</code> leaves it out, NOT keeps it. More than one attack has been overlooked because of this small difference.",answer:{v:"69"},titleHtml:"Mails yesterday: <code>attachment!=papers.pdf</code> finds 11, and <code>NOT attachment=papers.pdf</code> finds many more. How many?"},{id:"save",title:"You will need the failed VPN sign-ins every morning. Save this search under a name that others understand",type:"simulated_state",condition:"savedLike(/index=vpn/) && savedLike(/action=failure/)",see:{t:"Keep it",id:"s-keep-it"},near:[{k:"if",cond:"saved.n > 0",html:"Something is saved, but it is another search. It needs <code>index=vpn</code> and <code>action=failure</code>."}],hints:["Search first: <code>index=vpn action=failure</code>.","Above the bars on the right there is &quot;Save as...&quot;.","Choose &quot;Saved search&quot;, give it the name <code>Failed VPN sign-ins</code>, and press Save."],learnHtml:"In a team, a good saved search is a gift. Somebody else finds it at three in the morning and does not have to think.",answer:{steps:["Choose &quot;Saved search&quot;, give it the name <code>Failed VPN sign-ins</code>, and press Save."]},titleHtml:"You will need the failed VPN sign-ins every morning. Save this search under a name that others understand"},{id:"term",title:"In the terminal: write the raw lines of yesterday's failed VPN sign-ins into the file `~/vpn.txt`",type:"simulated_state",condition:"has(/home/learner/vpn.txt, /2026-11-17T.*action=failure/) && !has(/home/learner/vpn.txt, /action=success/)",see:{t:"Keep it",id:"s-keep-it"},near:[{k:"if",cond:"exists(/home/learner/vpn.txt)",html:"The file is there. Look into it with <code>cat ~/vpn.txt</code>: only failures, and only from yesterday?"},{k:"cmd",re:`^wsearch [^'"]*index`,fl:"",html:"Put the search into single quotes."},{k:"prog",name:"wsearch"}],hints:["<code>wsearch</code> shows the last 24 hours if you say nothing. Yesterday goes from <code>-1d@d</code> to <code>@d</code>.","The search stands in single quotes, and <code>&gt;</code> sends the output into a file.","<code>wsearch -e -1d@d -l @d &#39;index=vpn action=failure&#39; &gt; ~/vpn.txt</code>"],learnHtml:"Sometimes you want to go on with <code>grep</code>, <code>sort</code> or a script of your own. Then you take the lines with you. The option <code>-e</code> is the beginning, <code>-l</code> the end.",answer:{cmds:["wsearch -e -1d@d -l @d 'index=vpn action=failure' > ~/vpn.txt"]},titleHtml:"In the terminal: write the raw lines of yesterday&#39;s failed VPN sign-ins into the file <code>~/vpn.txt</code>"}],flags:[],quiz:[{id:"q1",prompt:"What do you choose first, before you type a search?",options:["The severity","The name of the attacker","The time range","The colour of the chart"],correct:2,explanation:"Too short a range and you miss it, too long and you wait and drown. Most empty results are only the wrong time.",promptHtml:"What do you choose first, before you type a search?",optionsHtml:["The severity","The name of the attacker","The time range","The colour of the chart"],explHtml:"Too short a range and you miss it, too long and you wait and drown. Most empty results are only the wrong time."},{id:"q2",prompt:"Why is `user=grace` better than only `grace`?",options:["It finds more","The word alone also finds mails to her","Words without a field are not allowed in a search language","It is shorter"],correct:1,explanation:"A word is searched in the whole line. A field says what the word means there.",promptHtml:"Why is <code>user=grace</code> better than only <code>grace</code>?",optionsHtml:["It finds more","The word alone also finds mails to her","Words without a field are not allowed in a search language","It is shorter"],explHtml:"A word is searched in the whole line. A field says what the word means there."},{id:"q3",prompt:"What does `index=vpn action=failure (country=RO OR country=BR)` find?",options:["All failed sign-ins, and everything from Brazil","Failed sign-ins that came from one of the two countries","Only sign-ins of people who came from both countries on that day","Nothing, OR is not allowed in brackets"],correct:1,explanation:"What stands side by side must all be true. In the brackets, one of the two is enough.",promptHtml:"What does <code>index=vpn action=failure (country=RO OR country=BR)</code> find?",optionsHtml:["All failed sign-ins, and everything from Brazil","Failed sign-ins that came from one of the two countries","Only sign-ins of people who came from both countries on that day","Nothing, OR is not allowed in brackets"],explHtml:"What stands side by side must all be true. In the brackets, one of the two is enough."},{id:"q4",prompt:"`NOT attachment=papers.pdf` finds more than `attachment!=papers.pdf`. Why?",options:["NOT also finds mails without any","`!=` needs quotation marks","`!=` is broken","NOT ignores the time range and searches everything"],correct:0,explanation:"`!=` says: there is an attachment, and it is another one. NOT says only: it is not this one.",promptHtml:"<code>NOT attachment=papers.pdf</code> finds more than <code>attachment!=papers.pdf</code>. Why?",optionsHtml:["NOT also finds mails without any","<code>!=</code> needs quotation marks","<code>!=</code> is broken","NOT ignores the time range and searches everything"],explHtml:"<code>!=</code> says: there is an attachment, and it is another one. NOT says only: it is not this one."},{id:"q5",prompt:"A search finds nothing. What do you do first?",options:['Write "no attack" into the report, and close the alert',"Search again with more words","Restart the SIEM","Search for a line that must be there"],correct:3,explanation:"If even the normal lines are missing, the time, the spelling or the source is wrong.",promptHtml:"A search finds nothing. What do you do first?",optionsHtml:["Write &quot;no attack&quot; into the report, and close the alert","Search again with more words","Restart the SIEM","Search for a line that must be there"],explHtml:"If even the normal lines are missing, the time, the spelling or the source is wrong."}],groups:[{title:"Time and boxes",checks:["first","yday","fail"]},{title:"Words and conditions",checks:["star","or","side","not","num"]},{title:"Exactly",checks:["net","window","miss"]},{title:"Keep it",checks:["save","term"]}],walk:`<ol>
<li>Type <code>index=vpn</code> and press Enter.</li>
<li>Choose Yesterday. The number of events stands above the bars.</li>
<li>Add <code>action=failure</code>.</li>
<li>Search <code>index=linux fail</code>, then put a star behind the word.</li>
<li>Choose Last 7 days. Use brackets around the two users.</li>
<li>Search <code>index=web</code> for yesterday. On the left, the number beside <code>src</code> is the number of different values.</li>
<li>Add <code>status=404 NOT uri_path=*.php</code>.</li>
<li>Use <code>&gt;</code>. Then look at the field <code>user</code> on the left.</li>
<li>Search <code>EventID=4625 src=10.20.4.0/24</code>, Yesterday.</li>
<li>Choose &quot;Choose a time...&quot;, set both times, and look at the field <code>src</code>.</li>
<li>Compare the two searches in the index <code>mail</code>.</li>
<li>Search again for the failures, then &quot;Save as...&quot;, &quot;Saved search&quot;.</li>
<li>Use <code>wsearch</code> with <code>-e</code> and <code>-l</code>, and send the output into the file with <code>&gt;</code>.</li>
</ol>
`,lessonHtml:`<p>A SIEM is a very large box of lines with a search field on top. You can type a word and hope. Or you can ask a question. Between the two lie about ten small rules, and this lab has them all.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why the time range comes first</li>
<li>Words, phrases, fields and stars</li>
<li>AND, OR, NOT, and why brackets matter</li>
<li>Numbers, networks and exact times</li>
<li>How to look at the fields instead of reading lines</li>
</ul>
<h2 id="s-the-language">The language</h2>
<p>Every maker of a SIEM has its own language. The one in Watchroom works like the best known of them, <strong>SPL</strong>. The ideas are the same everywhere:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Watchroom, SPL</th>
<th>KQL (Microsoft)</th>
<th>Elasticsearch, in the search bar</th>
</tr>
</thead>
<tbody><tr>
<td>Field has a value</td>
<td><code>user=grace</code></td>
<td><code>where user =~ &quot;grace&quot;</code></td>
<td><code>user : &quot;grace&quot;</code></td>
</tr>
<tr>
<td>Both</td>
<td><code>a=1 b=2</code></td>
<td><code>where a == 1 and b == 2</code></td>
<td><code>a : 1 and b : 2</code></td>
</tr>
<tr>
<td>One of two</td>
<td><code>a=1 OR a=2</code></td>
<td><code>where a in (1, 2)</code></td>
<td><code>a : (1 or 2)</code></td>
</tr>
<tr>
<td>Begins with</td>
<td><code>uri=/admin*</code></td>
<td><code>where uri startswith &quot;/admin&quot;</code></td>
<td><code>uri : /admin*</code></td>
</tr>
<tr>
<td>Next step</td>
<td><code>| stats count by user</code></td>
<td><code>| summarize count() by user</code></td>
<td>in a chart, or with ES|QL</td>
</tr>
</tbody></table></div>
<p>If you know one, you learn the next one in a day.</p>
<h2 id="s-time-first">Time first</h2>
<p>Beside the search field you choose the <strong>time range</strong>. Do it first. A short range is fast and easy to read. And most searches that &quot;find nothing&quot; have the wrong time.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Range</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>Last 24 hours</td>
<td>From this minute yesterday until now. It moves with the clock</td>
</tr>
<tr>
<td>Today</td>
<td>From midnight until now</td>
</tr>
<tr>
<td>Yesterday</td>
<td>From midnight to midnight. The number stays the same, however often you ask</td>
</tr>
<tr>
<td>Choose a time...</td>
<td>From and to, for example <code>2026-11-12 22:00</code></td>
</tr>
</tbody></table></div>
<p>Distances can be typed as well: <code>-4h</code> is four hours ago, <code>-7d</code> seven days ago, <code>@d</code> midnight today, <code>-1d@d</code> midnight yesterday. All times are <strong>UTC</strong>.</p>
<p>Above the events you see <strong>bars</strong>: how many events in each piece of time. Click on a bar, and you look into this piece only. That is the fastest way into a story.</p>
<h2 id="s-words-and-phrases">Words and phrases</h2>
<pre><code>failed                       lines with the word failed, in small or capital letters
&quot;unknown user&quot;               exactly these two words, side by side
failed oracle                both words, anywhere in the line
</code></pre>
<p>Only <strong>whole words</strong> count. <code>fail</code> does not find <code>failed</code>. For that you need the <strong>star</strong>, which stands for any letters:</p>
<pre><code>fail*                        fail, failed, failure, failing
</code></pre>
<p>Put the star at the end of a word if you can. A star at the beginning (<code>*ed</code>) works, but a real SIEM must then read every single line, and that takes long.</p>
<h2 id="s-fields">Fields</h2>
<p>A word is searched in the whole line. <code>grace</code> finds her sign-ins, and also every mail to her, and every page with her name. A <strong>field</strong> says what the word means:</p>
<pre><code>user=grace                   she did it
index=vpn action=failure     failed sign-ins of the VPN
status=404                   the page was not found
</code></pre>
<ul>
<li>The <strong>name</strong> of a field must be written exactly: <code>user</code>, not <code>User</code>.</li>
<li>The <strong>value</strong> does not care about capital letters.</li>
<li>A value with a space needs quotation marks: <code>reason=&quot;bad password&quot;</code>.</li>
<li><code>attachment=*</code> means: this field exists, with any value.</li>
</ul>
<p>Begin every search with an <strong>index</strong> or a <strong>sourcetype</strong>. Then the SIEM looks into one box instead of all.</p>
<h3 id="s-which-fields-are-there">Which fields are there?</h3>
<p>On the left of the events, Watchroom shows the fields that it has found, and how many <strong>different values</strong> each one has. Click on a field, and you see the most common values with their share. Often this is the answer already, without reading one single line. A click on a value adds it to your search.</p>
<p>Click on the small arrow in front of an event to see all of its fields.</p>
<h2 id="s-several-conditions">Several conditions</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>It means</th>
</tr>
</thead>
<tbody><tr>
<td><code>a=1 b=2</code></td>
<td>Both. The word AND may be left out</td>
</tr>
<tr>
<td><code>a=1 OR a=2</code></td>
<td>One of them is enough</td>
</tr>
<tr>
<td><code>a IN (1, 2, 3)</code></td>
<td>The same, shorter</td>
</tr>
<tr>
<td><code>NOT a=1</code></td>
<td>Everything else</td>
</tr>
<tr>
<td><code>a!=1</code></td>
<td>The field exists, and it has another value</td>
</tr>
</tbody></table></div>
<p>AND, OR and NOT must be written in <strong>CAPITAL LETTERS</strong>. In small letters they are normal words, and Watchroom will search for the word &quot;or&quot;.</p>
<p><strong>Always use brackets with OR.</strong> Languages differ in what they join first. With brackets you never have to know:</p>
<pre><code>index=vpn action=success (user=ruth OR user=simon)
</code></pre>
<h3 id="s-not-and-are-not-the-same">NOT and != are not the same</h3>
<p>Many mails have no attachment. So:</p>
<pre><code>attachment!=papers.pdf       mails that have another attachment
NOT attachment=papers.pdf    these, and also all mails without any attachment
</code></pre>
<p>If you want to leave something out, <code>NOT</code> is usually what you mean.</p>
<h2 id="s-numbers-and-networks">Numbers and networks</h2>
<pre><code>bytes_out&gt;300000000          more than 300 million bytes
status&gt;=500                  all errors of the server
src=10.20.4.0/24             every address of the office
NOT src=10.20.4.0/24         everybody else
</code></pre>
<p><code>10.20.4.0/24</code> means the 256 addresses from 10.20.4.0 to 10.20.4.255. If this is new for you, see module 8, lab 6.</p>
<h2 id="s-a-good-way-to-search">A good way to search</h2>
<ol>
<li><strong>Which log</strong> knows the answer? Take its index.</li>
<li><strong>When?</strong> Set the time range.</li>
<li>Look at a few events, and at the fields on the left.</li>
<li>Add <strong>one</strong> condition after the other, and watch the number of events fall.</li>
<li>Nothing left? Take the last one away again. Then you know which one was wrong.</li>
</ol>
<h2 id="s-keep-it">Keep it</h2>
<p>A search that you need again gets a <strong>name</strong>: &quot;Save as...&quot;, &quot;Saved search&quot;. Good names say what the search answers, not how it works: &quot;Failed VPN sign-ins&quot;, not &quot;test2&quot;.</p>
<p>And there is a command for the terminal. It is the same search, but you can go on with all tools of Linux:</p>
<pre><code>wsearch &#39;index=vpn action=failure&#39;                        the last 24 hours
wsearch -e -1d@d -l @d &#39;index=vpn action=failure&#39;         -e earliest, -l latest: yesterday
wsearch -e -7d@d -o csv &#39;... | stats count by user&#39; &gt; a.csv
</code></pre>
<p>Put the search into <strong>single quotes</strong>. Otherwise the shell takes the bar and the star for itself.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://help.splunk.com/en/splunk-enterprise/search/spl-search-reference" target="_blank" rel="noopener noreferrer">Search Reference, Splunk</a>: the language that this one resembles</li>
<li><a href="https://learn.microsoft.com/en-us/kusto/query/" target="_blank" rel="noopener noreferrer">Kusto Query Language overview, Microsoft</a></li>
<li><a href="https://www.elastic.co/docs/reference/query-languages/kql" target="_blank" rel="noopener noreferrer">Kibana Query Language, Elastic</a></li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"05-statistics",title:"Count, add, compare",summary:"Nobody reads a thousand lines. Turn them into one small table - who, how often, how much, since when - and see at a glance what does not fit.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["siem","statistics","aggregation","stats","timechart","eval","enrichment"],objectives:["Count and add up by a field","Calculate new fields and filter the result","Draw a count over time","Enrich a table with a list of your own"],standards:{nist:["SP 800-92","CSF 2.0 DE.AE"],cis:["Control 8.11"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc"],apps:["watchroom","terminal","files","guide"],open:["watchroom"],banner:"The same search works here:  wsearch 'index=vpn | stats count by user'",notify:{title:"Numbers, please",body:"Daniel: Hannah never asks me for lines. She asks: who, how often, how much, since when? All of that is one word after a pipe.",icon:"watchroom"},soc:{page:"search",range:"-24h"}},checks:[{id:"count",title:"Make a table: the failed VPN sign-ins of yesterday, one row for each `country`",type:"simulated_state",condition:"found(US, 7) && found(BR, 3) && found(RO, 7)",see:{t:"stats",id:"s-stats"},near:[{k:"if",cond:"search.err",html:"Read the red sentence. Is there a pipe before <code>stats</code>?"},{k:"if",cond:"cols(country, count)",html:"The table is right. Is the time range &quot;Yesterday&quot;, and is <code>action=failure</code> in the filter?"}],hints:["First the events: <code>index=vpn action=failure</code>, Yesterday.","Then a pipe, <code>stats count</code>, and <code>by</code> with the field.","<code>index=vpn action=failure | stats count by country</code>"],learnHtml:"Nineteen lines are easy to read. Nineteen thousand are not, but the table would look the same: one row for each country. That is the whole idea.",answer:{steps:["<code>index=vpn action=failure | stats count by country</code>"]},titleHtml:"Make a table: the failed VPN sign-ins of yesterday, one row for each <code>country</code>"},{id:"sort",title:"Last 7 days: which address (`src`) had the most failed VPN sign-ins? Let the table begin with the largest number",type:"answer_submitted",prompt:"Address",accept:["203.0.113.77"],see:{t:"Order",id:"s-order"},near:[{k:"ans",v:"198.51.100.23",html:"That is number two with 18. Is the range &quot;Last 7 days&quot;?"},{k:"ans",v:"203.0.113.142",html:"That one has 18. Sort with a minus: <code>sort -count</code>."}],hints:["The same as before, but <code>by src</code>, and for the last 7 days.","Add <code>| sort -count</code>. The minus means: largest first.","The first row is <strong>203.0.113.77</strong>, with 33."],learnHtml:"Without an order you must search the largest number with your eyes. With twenty rows that works. With two thousand it does not.",answer:{v:"203.0.113.77"},titleHtml:"Last 7 days: which address (<code>src</code>) had the most failed VPN sign-ins? Let the table begin with the largest number"},{id:"dc",title:"How many **different** user names did this address try?",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"stats",id:"s-stats"},near:[{k:"ans",v:"33",html:"That is the number of attempts. The task asks for different names, <code>dc(user)</code>."}],hints:["&quot;Different&quot; is <code>dc</code>, distinct count.","Put <code>src=203.0.113.77</code> into the filter, and then <code>| stats dc(user)</code>.","<code>index=vpn action=failure src=203.0.113.77 | stats dc(user)</code> gives <strong>5</strong>: admin, guest, test, user and vpn."],learnHtml:"Many attempts for one name, or one attempt for many names? The number of different names tells you what the stranger is trying.",answer:{v:"5"},titleHtml:"How many <strong>different</strong> user names did this address try?"},{id:"sum",title:"Yesterday: who downloaded the most bytes through the web proxy (`sourcetype=proxy:web`, field `bytes_in`)?",type:"answer_submitted",prompt:"User",accept:["karen","karen doyle"],see:{t:"stats",id:"s-stats"},near:[{k:"ans",v:"ruth",html:"Ruth sent a lot on Friday. Here it is <code>bytes_in</code>, and yesterday."},{k:"ans",v:"jason",html:"Number two. Is it <code>sum(bytes_in)</code>, and not <code>count</code>?"}],hints:["<code>sum</code> adds up a field. Give the result a short name with <code>as</code>.","<code>sourcetype=proxy:web | stats sum(bytes_in) as bytes by user | sort -bytes</code>, Yesterday.","The first row is <strong>karen</strong>, with about 2.3 million bytes. That is nothing special."],learnHtml:"Counting is not always right. One request can have 500 bytes or 500 million. For data that comes in or goes out, add up the sizes.",answer:{v:"karen"},titleHtml:"Yesterday: who downloaded the most bytes through the web proxy (<code>sourcetype=proxy:web</code>, field <code>bytes_in</code>)?"},{id:"gb",title:"The nightly backup: how many gigabytes did `files01` (10.20.4.17) send to `backup01` (10.20.4.60) yesterday, 17 November? One digit after the point",detail:"`sourcetype=fw:traffic dest=10.20.4.60`, field `bytes_out`",type:"answer_submitted",prompt:"GB",accept:["21.4","21.4 gb","21,4"],see:{t:"Calculate and filter again",id:"s-calculate-and-filter-again"},near:[{k:"ans",v:"22",html:"That is last night, 18 November. The task asks for yesterday, 17 November."},{k:"ans",v:"35",html:"That is all four servers together. Only <code>src=10.20.4.17</code>."}],hints:["Find the event first: <code>sourcetype=fw:traffic src=10.20.4.17 dest=10.20.4.60</code>, Yesterday.","Divide <code>bytes_out</code> by <code>1e9</code>, and use <code>round(..., 1)</code> for one digit.","<code>... | eval gb=round(bytes_out/1e9,1) | table _time gb</code> shows <strong>21.4</strong>."],learnHtml:"Nobody can read 21392857142 at a glance. Machines write bytes, people think in gigabytes. <code>eval</code> translates.",answer:{v:"21.4"},titleHtml:"The nightly backup: how many gigabytes did <code>files01</code> (10.20.4.17) send to <code>backup01</code> (10.20.4.60) yesterday, 17 November? One digit after the point",detailHtml:"<code>sourcetype=fw:traffic dest=10.20.4.60</code>, field <code>bytes_out</code>"},{id:"where",title:"Last 7 days: a table of the people with **more than 4** wrong Windows passwords (`EventID=4625`), and nobody else",type:"simulated_state",condition:"count(3) && found(nancy, 8) && found(grace, 7) && found(mary, 5)",see:{t:"Calculate and filter again",id:"s-calculate-and-filter-again"},near:[{k:"if",cond:"cols(user, count) && !count(3)",html:"The table is there. Now only rows with more than 4: <code>| where count&gt;4</code>. And is the range &quot;Last 7 days&quot;?"}],hints:["Count first: <code>EventID=4625 | stats count by user</code>, last 7 days.","Then a second filter for the table: <code>| where count&gt;4</code>.","<code>EventID=4625 | stats count by user | where count&gt;4</code> leaves three rows."],learnHtml:"A rule in a SIEM is often exactly this: count something, and tell me only about the ones above a limit. You have just written your first detection.",answer:{steps:["<code>EventID=4625 | stats count by user | where count&gt;4</code> leaves three rows."]},titleHtml:"Last 7 days: a table of the people with <strong>more than 4</strong> wrong Windows passwords (<code>EventID=4625</code>), and nobody else"},{id:"top",title:"Which web page do the people of Harbourline open most often? Give the `domain` with the most requests of yesterday",type:"answer_submitted",prompt:"Domain",accept:["mail.harbourline.lab"],see:{t:"Order",id:"s-order"},near:[{k:"ans",v:"intranet.harbourline.lab",html:"Very close, that is number two."}],hints:["One word after the pipe does counting and sorting together.","<code>sourcetype=proxy:web | top domain</code>, Yesterday.","The first row is <strong>mail.harbourline.lab</strong>, about 21 per cent."],learnHtml:"<code>top</code> is the fastest question that exists: what is normal here? Ask it in every new environment, for every field that matters.",answer:{v:"mail.harbourline.lab"},titleHtml:"Which web page do the people of Harbourline open most often? Give the <code>domain</code> with the most requests of yesterday"},{id:"rare",title:"The interesting things are often at the other end. Which `domain` was opened least often in the last 7 days?",type:"answer_submitted",prompt:"Domain",accept:["bigdrop.example"],see:{t:"Order",id:"s-order"},near:[{k:"ans",v:"tidebrowser.example",html:"Was opened 91 times. Is the range &quot;Last 7 days&quot;? The upload was on Friday."}],hints:["The opposite of <code>top</code>.","<code>sourcetype=proxy:web | rare domain</code>, last 7 days.","The first row is <strong>bigdrop.example</strong>, only 6 requests. You know them already: Ruth&#39;s upload."],learnHtml:"Sixteen people open the same thirteen pages all week. Once, somebody opened another one. It may be harmless. But if something strange happened this week, it is much more likely to be here than at the top.",answer:{v:"bigdrop.example"},titleHtml:"The interesting things are often at the other end. Which <code>domain</code> was opened least often in the last 7 days?"},{id:"hour",title:"In which hour of yesterday was the customer portal (`index=web`) busiest?",type:"answer_submitted",prompt:"hh:00",accept:["14:00","14","14:00:00","2026-11-17 14:00:00","14:00-15:00","2 pm"],see:{t:"Over time",id:"s-over-time"},near:[{k:"ans",v:"13:00",html:"Very close, 78. Sort the table: <code>| sort -count</code>."},{k:"ans",v:"16:00",html:"79, not 82. Sort the table: <code>| sort -count</code>."}],hints:["<code>timechart</code> with <code>span=1h</code>.","<code>index=web | timechart span=1h count</code>, Yesterday. Look at the chart, or add <code>| sort -count</code>.","The largest number, 82, belongs to <strong>14:00</strong>."],learnHtml:"Now you know when customers come. A peak at 14:00 is normal. The same peak at three in the morning would be a reason to look.",answer:{v:"14:00"},titleHtml:"In which hour of yesterday was the customer portal (<code>index=web</code>) busiest?"},{id:"chart",title:"Draw it over the whole week: the connections that the firewall blocked, one column for each day, split by `dest_port`",type:"simulated_state",condition:"cols(_time, 23, 3389)",see:{t:"Over time",id:"s-over-time"},near:[{k:"if",cond:"cols(_time, count)",html:"You have the days. Now split them: <code>count by dest_port</code>."}],hints:["You need the blocked connections: <code>index=network action=blocked</code>.","One column for each day is <code>span=1d</code>, and <code>by dest_port</code> splits them.","<code>index=network action=blocked | timechart span=1d count by dest_port</code>, last 7 days. Then click on &quot;Chart&quot;."],learnHtml:"Seven days, ten ports, one picture. All days look nearly the same: this is the constant noise of the internet, and it belongs to nobody in particular.",answer:{steps:["<code>index=network action=blocked | timechart span=1d count by dest_port</code>, last 7 days.","Then click on &quot;Chart&quot;."]},titleHtml:"Draw it over the whole week: the connections that the firewall blocked, one column for each day, split by <code>dest_port</code>"},{id:"last",title:"When did Judy sign in to the VPN for the last time? (successful, last 7 days)",type:"answer_submitted",prompt:"2026-11-.. hh:mm",accept:["2026-11-17 08:21:56","2026-11-17 08:21","/^(17 nov(ember)?|nov(ember)? 17)( 2026)?,? 0?8:21/"],see:{t:"stats",id:"s-stats"},near:[{k:"ans",v:"2026-11-17",html:"And at what time?"}],hints:["<code>latest</code> takes the value of the newest event.","<code>index=vpn action=success user=judy | stats latest(_time) as _time</code>, last 7 days.","<strong>2026-11-17 08:21:56</strong>"],learnHtml:"&quot;When was it seen for the last time?&quot; is asked in every case. Remember the trick with the name <code>_time</code>, otherwise you get a long number of seconds.",answer:{v:"2026-11-17 08:21:56"},titleHtml:"When did Judy sign in to the VPN for the last time? (successful, last 7 days)"},{id:"rex",title:"The portal has no field for the booking number. It stands in `uri`, for example `/track?ref=HL-7575`. Cut it out with `rex`: which booking was looked up most often in the last 7 days?",type:"answer_submitted",prompt:"HL-....",accept:["HL-7575","7575"],see:{t:"Get more out of a line",id:"s-get-more-out-of-a-line"},near:[{k:"ans",v:"HL-7286",html:"That one has 5. Is the range &quot;Last 7 days&quot;?"},{k:"if",cond:"search.err",html:"The pattern stands in quotation marks, and the group has a name: <code>(?&lt;ref&gt;HL-\\d+)</code>."}],hints:["The lesson has the line. <code>(?&lt;ref&gt;...)</code> is the name, <code>HL-\\d+</code> the pattern.","First the filter <code>uri_path=/track</code>, then <code>rex</code>, then <code>top</code>.","<code>uri_path=/track | rex field=uri &quot;ref=(?&lt;ref&gt;HL-\\d+)&quot; | top ref</code>, last 7 days: <strong>HL-7575</strong>, 8 times."],learnHtml:"The programmers of the portal did not think of you. That is normal. With a named group you get your field all the same, and only for this search.",answer:{v:"HL-7575"},titleHtml:"The portal has no field for the booking number. It stands in <code>uri</code>, for example <code>/track?ref=HL-7575</code>. Cut it out with <code>rex</code>: which booking was looked up most often in the last 7 days?"},{id:"lookup",title:"Hannah does not know all the names. In which **job** were the most wrong Windows passwords of the last 7 days? Use the list `users`",type:"answer_submitted",prompt:"Job",accept:["customs papers","customs"],see:{t:"Put more into a line",id:"s-put-more-into-a-line"},near:[{k:"ans",v:"nancy",html:"That is the person. Which job does she have? The list knows it."},{k:"ans",v:"accounts",html:"Seven, number two. The first one has eight."}],hints:["The list <code>users</code> has a column <code>user</code>, just like the events. So one word is enough to connect them.","<code>EventID=4625 | lookup users user OUTPUT job | top job</code>, last 7 days.","The first row is <strong>Customs papers</strong>, with 8."],learnHtml:"The log says <code>nancy</code>. The list says that she does customs papers. Now the number means something: is there a program in that office that uses an old password?",answer:{v:"customs papers"},titleHtml:"Hannah does not know all the names. In which <strong>job</strong> were the most wrong Windows passwords of the last 7 days? Use the list <code>users</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does `stats dc(user) by src` tell you?",options:["How many events each user has","The first user of each address","How many users each address has tried","How many addresses each of the users has tried"],correct:2,explanation:"dc means distinct count. One address with 20 different names is a very different story from one address with 20 attempts for one name.",promptHtml:"What does <code>stats dc(user) by src</code> tell you?",optionsHtml:["How many events each user has","The first user of each address","How many users each address has tried","How many addresses each of the users has tried"],explHtml:"dc means distinct count. One address with 20 different names is a very different story from one address with 20 attempts for one name."},{id:"q2",prompt:"What is the difference between `where` and the filter before the first pipe?",options:["`where` is only for texts","`where` can also choose rows of the finished table","There is none","`where` makes the search faster, because it reads fewer events"],correct:1,explanation:"A condition such as count>4 is only possible after counting. Everything that can stand before the first pipe should stand there, that is faster.",promptHtml:"What is the difference between <code>where</code> and the filter before the first pipe?",optionsHtml:["<code>where</code> is only for texts","<code>where</code> can also choose rows of the finished table","There is none","<code>where</code> makes the search faster, because it reads fewer events"],explHtml:"A condition such as count&gt;4 is only possible after counting. Everything that can stand before the first pipe should stand there, that is faster."},{id:"q3",prompt:"Why look at the rarest values, and not only at the most common ones?",options:["Rare values take less space","Rare values are always attacks","An attack is usually something rare","The SIEM can show only the rare values correctly"],correct:2,explanation:"Most rare things are harmless, too. But an attacker does something here that nobody else does, and then it stands at the end of the list.",promptHtml:"Why look at the rarest values, and not only at the most common ones?",optionsHtml:["Rare values take less space","Rare values are always attacks","An attack is usually something rare","The SIEM can show only the rare values correctly"],explHtml:"Most rare things are harmless, too. But an attacker does something here that nobody else does, and then it stands at the end of the list."},{id:"q4",prompt:"The search is `index=web | stats count by user`, and the table is empty. Why?",options:["The web log has no field `user`","Nobody has opened the web page in this time range","stats needs a second pipe","The time range is too long"],correct:0,explanation:"Look at one event first. A `by` field that does not exist makes the events disappear, without an error.",promptHtml:"The search is <code>index=web | stats count by user</code>, and the table is empty. Why?",optionsHtml:["The web log has no field <code>user</code>","Nobody has opened the web page in this time range","stats needs a second pipe","The time range is too long"],explHtml:"Look at one event first. A <code>by</code> field that does not exist makes the events disappear, without an error."},{id:"q5",prompt:"What does `timechart span=1h count` give you?",options:["A table that changes every hour","The number of hours that have passed since the first event","The events of the last hour","One row per hour, also for the hours with 0"],correct:3,explanation:"The zeros matter. A gap in a line that is normally steady can be the most important thing on the screen.",promptHtml:"What does <code>timechart span=1h count</code> give you?",optionsHtml:["A table that changes every hour","The number of hours that have passed since the first event","The events of the last hour","One row per hour, also for the hours with 0"],explHtml:"The zeros matter. A gap in a line that is normally steady can be the most important thing on the screen."}],groups:[{title:"How often?",checks:["count","sort","dc"]},{title:"How much?",checks:["sum","gb","where"]},{title:"The most and the least",checks:["top","rare"]},{title:"When?",checks:["hour","chart","last"]},{title:"More than the log knows",checks:["rex","lookup"]}],walk:`<ol>
<li>Yesterday: <code>index=vpn action=failure | stats count by country</code>.</li>
<li>Last 7 days, <code>by src</code>, then <code>| sort -count</code>.</li>
<li><code>stats dc(user)</code>, only for this address.</li>
<li><code>stats sum(bytes_in) as bytes by user</code>, sorted.</li>
<li>Search the one event, and divide by a billion with <code>eval</code>.</li>
<li>Count by user, then <code>| where count&gt;4</code>.</li>
<li><code>| top domain</code>.</li>
<li><code>| rare domain</code>, last 7 days.</li>
<li><code>| timechart span=1h count</code>, Yesterday, then Chart. Or sort it.</li>
<li><code>action=blocked</code>, <code>span=1d</code>, <code>count by dest_port</code>, last 7 days.</li>
<li><code>stats latest(_time) as _time</code>.</li>
<li><code>rex</code> with the example above, then <code>top</code>.</li>
<li><code>lookup users user OUTPUT job</code>, then <code>top job</code>.</li>
</ol>
`,lessonHtml:`<p>A line tells you what happened once. A table tells you what is normal, and what is not. The step from lines to a table is one sign: the <strong>pipe</strong> <code>|</code>. You know it from the Linux terminal. What comes out on the left goes in on the right.</p>
<pre><code>index=vpn action=failure | stats count by country | sort -count
</code></pre>
<p>Read it aloud: take the failed VPN sign-ins, count them for each country, and sort by the number, largest first.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li><code>stats</code>: counting, adding, different values, first and last</li>
<li><code>sort</code>, <code>head</code>, <code>top</code> and <code>rare</code></li>
<li><code>eval</code> and <code>where</code>: calculate, and filter the result</li>
<li><code>timechart</code>: numbers over time</li>
<li><code>rex</code> and <code>lookup</code>: get more out of a line, and put more in</li>
</ul>
<h2 id="s-stats">stats</h2>
<p><code>stats</code> makes a table from events. First what to calculate, then <code>by</code> and the fields that make the rows.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>stats count</code></td>
<td>One number</td>
</tr>
<tr>
<td><code>stats count by user</code></td>
<td>One row for each user</td>
</tr>
<tr>
<td><code>stats count by src, user</code></td>
<td>One row for each pair</td>
</tr>
<tr>
<td><code>stats dc(user) by src</code></td>
<td>How many <strong>different</strong> users for each address (<strong>distinct count</strong>)</td>
</tr>
<tr>
<td><code>stats values(user) by src</code></td>
<td>Which ones</td>
</tr>
<tr>
<td><code>stats sum(bytes_out) by user</code></td>
<td>Added up</td>
</tr>
<tr>
<td><code>stats avg(bytes), max(bytes)</code></td>
<td>Average, largest value</td>
</tr>
<tr>
<td><code>stats earliest(_time) as _time</code></td>
<td>The first one. <code>latest</code> gives the last one</td>
</tr>
</tbody></table></div>
<ul>
<li>With <code>as</code> you give the result a name: <code>stats sum(bytes_in) as bytes by user</code>.</li>
<li>Watchroom keeps time as a number of seconds. If you call the result <code>_time</code>, it is shown as a date.</li>
<li>An event without the <code>by</code> field is <strong>not counted</strong>, and there is no warning. If the table is empty, look at one event: does the field exist?</li>
</ul>
<blockquote>
<p><code>count</code> and <code>dc</code> together tell the story of an attack. 500 attempts for 1 name: somebody guesses the password of one person. 24 attempts for 24 names: somebody tries one password with everybody. You will meet the second one in lab 9.</p>
</blockquote>
<h2 id="s-order">Order</h2>
<pre><code>| sort -count                largest first
| sort user                  A to Z
| head 5                     only the first five rows
| dedup user                 only the newest event of each user
</code></pre>
<p>And two shortcuts:</p>
<ul>
<li><code>top user</code>: count, sort, the first ten, with their share in per cent. <code>top limit=3 user</code> gives three.</li>
<li><code>rare domain</code>: the same from the other end.</li>
</ul>
<p><strong>Do not forget the other end.</strong> The top of a list is normal work. An attack is something that hardly anybody does, so it is often at the bottom: one computer that asks for a strange name, one page that was opened twice, one program that exists on one laptop only.</p>
<h2 id="s-calculate-and-filter-again">Calculate and filter again</h2>
<p><code>eval</code> makes a new field:</p>
<pre><code>| eval gb=round(bytes_out/1e9, 1)                       1e9 is a one with nine zeros
| eval where_from=if(country=&quot;GB&quot;, &quot;home&quot;, &quot;abroad&quot;)
</code></pre>
<p><code>where</code> keeps only the rows for which something is true. It works on the table that you have just made:</p>
<pre><code>index=windows EventID=4625 | stats count by user | where count&gt;4
</code></pre>
<p>Before the first pipe, there is no <code>count</code> yet. That is why this condition stands at the end. But everything that <strong>can</strong> stand before the first pipe should stand there: a real SIEM then has to read much less.</p>
<p>In <code>eval</code> and <code>where</code>, texts need quotation marks: <code>where country=&quot;GB&quot;</code>. Without them, GB would be the name of a field.</p>
<h2 id="s-over-time">Over time</h2>
<pre><code>index=web | timechart span=1h count                     one row per hour
index=network action=blocked | timechart span=1d count by dest_port
</code></pre>
<p><code>span</code> is the width of a step: <code>10m</code>, <code>1h</code>, <code>1d</code>. Every step gets a row, also the empty ones. With <code>by</code>, every value gets a column of its own.</p>
<p>Then click on <strong>Chart</strong>. The eye finds in one second what a table hides: a peak in the night, a line that breaks off, a step that comes every five minutes to the second.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Kind of chart</th>
</tr>
</thead>
<tbody><tr>
<td>How does it change?</td>
<td>Columns or lines over time</td>
</tr>
<tr>
<td>Who has the most?</td>
<td>Bars, sorted</td>
</tr>
<tr>
<td>How much is it now?</td>
<td>One big number</td>
</tr>
</tbody></table></div>
<h2 id="s-get-more-out-of-a-line">Get more out of a line</h2>
<p>Sometimes the thing that you need is in the middle of a text. <code>rex</code> cuts it out with a regular expression, as in lab 3, but only for this one search:</p>
<pre><code>uri_path=/track | rex field=uri &quot;ref=(?&lt;ref&gt;HL-\\d+)&quot; | top ref
</code></pre>
<p><code>field=uri</code> says where to look. Without it, <code>rex</code> looks in the whole line.</p>
<h2 id="s-put-more-into-a-line">Put more into a line</h2>
<p>The log knows an address or a short name. You want to know who that is. <code>lookup</code> asks a list:</p>
<pre><code>| lookup users user OUTPUT name, job                    list, column that must be equal, columns to add
| lookup assets ip AS src OUTPUT name, owner            in the list it is called ip, in the event src
</code></pre>
<p>Watchroom has two lists. <code>users</code>: user, name, job, computer, kind. <code>assets</code>: ip, name, role, owner, value, os. This is called <strong>enrichment</strong>. It turns &quot;10.20.4.116&quot; into &quot;the laptop of Grace Holt, accounts&quot;. An alert with this information is understood in seconds, not in minutes.</p>
<h2 id="s-step-by-step">Step by step</h2>
<p>A long search is never written in one piece. Write the filter, look. Add one pipe, look. If the table is suddenly empty, the last step was wrong.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://help.splunk.com/en/splunk-enterprise/search/spl-search-reference" target="_blank" rel="noopener noreferrer">stats command, Splunk Search Reference</a></li>
<li><a href="https://learn.microsoft.com/en-us/kusto/query/summarize-operator" target="_blank" rel="noopener noreferrer">summarize operator, Kusto Query Language</a>: the same idea in another language</li>
<li><a href="https://www.elastic.co/docs/reference/query-languages/esql/commands/stats-by" target="_blank" rel="noopener noreferrer">ES|QL, STATS command, Elastic</a></li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"06-normal",title:"What does normal look like?",summary:"You can only see what is strange if you know what is normal. Learn the rhythm of a company from its logs, explain every oddity, and build a dashboard for the morning.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["baseline","dashboard","anomaly","threshold","visualisation","monitoring"],objectives:["Describe the daily and weekly rhythm of a network","Notice what is missing and not only what is new","Set a limit with average and deviation","Build a dashboard that answers questions"],standards:{nist:["SP 800-94","CSF 2.0 DE.CM","CSF 2.0 DE.AE-02"],cis:["Control 8.11","Control 13"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc"],apps:["watchroom","terminal","guide"],open:["watchroom"],banner:"The same search works here:  wsearch 'index=web | top src'",notify:{title:"Know your network",body:"Hannah: Before I let anybody hunt attackers, they spend a day with normal. Please learn how Harbourline breathes.",icon:"watchroom"},soc:{page:"boards",range:"-7d@d",boards:[{id:"morning",title:"Harbourline, every morning",about:"Jack's dashboard. Click a bar to see the events behind it.",panels:[{title:"Events per hour, last 24 hours",q:"* | timechart span=1h count by index",viz:"column",wide:!0},{title:"Errors of the portal, yesterday (status 500)",q:"index=web status=500",r0:"-1d@d",r1:"@d",viz:"number"},{title:"Wrong Windows passwords, last 7 days",q:"EventID=4625 | stats count by user | sort -count",r0:"-7d@d",viz:"bar"},{title:"Blocked at the firewall, by port",q:"index=network action=blocked | top dest_port",r0:"-7d@d",viz:"bar"},{title:"Requests to the portal, each day",q:"index=web | timechart span=1d count",r0:"-7d@d",viz:"column"}]}]}},checks:[{id:"board",title:"Open **Dashboards**. How many errors with status 500 did the portal have yesterday?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Dashboards",id:"s-dashboards"},near:[{k:"ans",v:"17",html:"That is about the whole week. The panel shows yesterday."}],hints:["The page Dashboards is already open. One panel shows one big number.","The panel is called &quot;Errors of the portal, yesterday&quot;.","It shows <strong>2</strong>."],learnHtml:"Jack looks at this page every morning at six. Two errors on a day with a thousand requests are normal. Now you know the number that would not be normal.",answer:{v:"2"},titleHtml:"Open <strong>Dashboards</strong>. How many errors with status 500 did the portal have yesterday?"},{id:"monitor",title:"One single address makes a third of all requests to the portal (`index=web`, last 7 days). Is that an attack? What does its program call itself?",detail:"Field `useragent`",type:"answer_submitted",prompt:"Name",accept:["harbour-monitor/1.0","harbour-monitor"],see:{t:"People and machines",id:"s-people-and-machines"},near:[{k:"ans",v:"10.20.4.5",html:"That is its address. Open one of its events and read <code>useragent</code>."}],hints:["<code>index=web | top src</code>, last 7 days. Then look at the events of the first address.","Open one event with the small arrow, and read the field <code>useragent</code>.","It is <strong>harbour-monitor/1.0</strong>, a program that checks whether the portal still answers."],learnHtml:"A third of all requests from one address looks like an attack. It comes from inside, asks for only one page, and even says its name. Write it down once, and nobody has to look again.",answer:{v:"harbour-monitor/1.0"},titleHtml:"One single address makes a third of all requests to the portal (<code>index=web</code>, last 7 days). Is that an attack? What does its program call itself?",detailHtml:"Field <code>useragent</code>"},{id:"beat",title:"Machines have a rhythm, people do not. Every how many minutes does this program come?",type:"answer_submitted",prompt:"Minutes",accept:["5","five","5 minutes"],see:{t:"People and machines",id:"s-people-and-machines"},near:[{k:"ans",v:"300",html:"That is seconds. The task asks for minutes."}],hints:["Look at the events of 10.20.4.5 and compare the times.","10:00:07, 10:05:07, 10:10:07...","Every <strong>5</strong> minutes."],learnHtml:"To the second, day and night. No person does that. Remember this pattern: you will meet it again in lab 10, and there it is not a friend.",answer:{v:"5"},titleHtml:"Machines have a rhythm, people do not. Every how many minutes does this program come?"},{id:"sunday",title:"Leave this program out. How many requests came from customers on Sunday, 15 November?",type:"answer_submitted",prompt:"Number",accept:["335"],see:{t:"The baseline",id:"s-the-baseline"},near:[{k:"ans",v:"623",html:"That is with the monitor. Leave out <code>src=10.20.4.5</code>."},{k:"ans",v:"342",html:"That is Saturday, the 14th."}],hints:["Leave the monitor out: <code>NOT src=10.20.4.5</code>.","<code>index=web NOT src=10.20.4.5 | timechart span=1d count</code>, last 7 days.","On 15 November there were <strong>335</strong>."],learnHtml:"On Sunday there are half as many customers as on a working day. If you did not know that, you would think on every Sunday that the portal is broken.",answer:{v:"335"},titleHtml:"Leave this program out. How many requests came from customers on Sunday, 15 November?"},{id:"early",title:"Two people sign in before six in the morning (`EventID=4624`). What is their job?",detail:'`eval hour=strftime(_time,"%H")` gives the hour of an event',type:"answer_submitted",prompt:"Job",accept:["dispatch"],see:{t:"People and machines",id:"s-people-and-machines"},near:[{k:"ans",v:"brian",html:"The person is right. What is his job? <code>lookup users user OUTPUT job</code> knows it."},{k:"ans",v:"alan",html:"The person is right. What is his job? <code>lookup users user OUTPUT job</code> knows it."},{k:"ans",v:"service account",html:"That is svc-sync, a program. Leave out <code>svc-*</code>."}],hints:["First leave out the machines: <code>EventID=4624 NOT user=svc-*</code>. Then calculate the hour of each event.","<code>| eval hour=tonumber(strftime(_time,&quot;%H&quot;)) | where hour&lt;6 | top user</code>","brian and alan. The list says: <strong>Dispatch</strong>."],learnHtml:"Sign-ins at 05:50 look strange, until you know who it is. Ships do not wait for office hours. But the same time for somebody from accounts would be a reason to look.",answer:{v:"dispatch"},titleHtml:"Two people sign in before six in the morning (<code>EventID=4624</code>). What is their job?",detailHtml:"<code>eval hour=strftime(_time,&quot;%H&quot;)</code> gives the hour of an event"},{id:"gap",title:"Every night, four servers send their backup to `10.20.4.60`. In one night nothing came. Which date?",type:"answer_submitted",prompt:"2026-11-..",accept:["2026-11-15","/^((sun(day)?,? )?15 nov(ember)?|nov(ember)? 15)( 2026)?$/"],see:{t:"Missing",id:"s-missing"},near:[{k:"ans",v:"2026-11-12",html:"That day has too many. Look for the day with none."},{k:"if",cond:"cols(_time, count)",html:"Look down the column. One day has 0."}],hints:["Count per day, with a command that also shows the zeros.","<code>sourcetype=fw:traffic dest=10.20.4.60 | timechart span=1d count</code>, last 7 days.","On <strong>2026-11-15</strong> there is a 0."],learnHtml:"Nobody has noticed it for three days, because nothing was there to notice. If criminals had come that week, this would have been the first sign.",answer:{v:"2026-11-15"},titleHtml:"Every night, four servers send their backup to <code>10.20.4.60</code>. In one night nothing came. Which date?"},{id:"more",title:"On 12 November there were 24 connections to `10.20.4.60`, not 4. Which computer made the other 20? Give its name",type:"answer_submitted",prompt:"Computer",accept:["sec01","10.20.4.50"],see:{t:"The baseline",id:"s-the-baseline"},near:[{k:"ans",v:"files01",html:"That one sent its normal backup. Look for the address with 20 connections."}],hints:["In the table, click on the time of 12 November, &quot;Look at the events of this time&quot;. Or count <code>by src</code> for that day.","10.20.4.50 makes 20 connections, each to another port. Click on the address, &quot;Who is this?&quot;.","It is <strong>sec01</strong>, the vulnerability scanner. It comes every Thursday at 22:00."],learnHtml:"Too much is as interesting as too little. Here too, the explanation is boring. But you only know that because you looked.",answer:{v:"sec01"},titleHtml:"On 12 November there were 24 connections to <code>10.20.4.60</code>, not 4. Which computer made the other 20? Give its name"},{id:"power",title:"On how many laptops was `powershell.exe` started in the last 7 days?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Rare",id:"s-rare"},near:[{k:"ans",v:"19",html:"That is how often it was started. On how many laptops?"},{k:"ans",v:"0",html:"<code>Image</code> contains the whole path. Put a star in front: <code>Image=*powershell.exe</code>."}],hints:["Started programs have <code>EventID=1</code>, and the field <code>Image</code> has the full path.","<code>EventID=1 Image=*powershell.exe | stats count by host</code>, last 7 days.","ws-25 and ws-27: <strong>2</strong> laptops, those of Owen and Martin."],learnHtml:"Only the two administrators use PowerShell here. That is a valuable sentence. If it starts on a third laptop tomorrow, you will not need an alert to be interested.",answer:{v:"2"},titleHtml:"On how many laptops was <code>powershell.exe</code> started in the last 7 days?"},{id:"abroad",title:"From which country or countries do successful VPN sign-ins come (last 7 days)?",type:"answer_submitted",prompt:"Code",accept:["GB","great britain","uk","united kingdom"],see:{t:"The baseline",id:"s-the-baseline"},near:[{k:"ans",v:"US",html:"From there come only failures. Add <code>action=success</code>."},{k:"ans",v:"RO",html:"From there come only failures. Add <code>action=success</code>."}],hints:["<code>index=vpn action=success | top country</code>, last 7 days.","There is only one row.","All of them come from <strong>GB</strong>."],learnHtml:"Harbourline has nobody abroad at the moment. So a sign-in that works from anywhere else is worth an alert at once. In Rules there is one for it already.",answer:{v:"GB"},titleHtml:"From which country or countries do successful VPN sign-ins come (last 7 days)?"},{id:"avg",title:"How many failed VPN sign-ins are there on an average day? Use the seven full days from 11 to 17 November",type:"answer_submitted",prompt:"Number",accept:["13","13.0"],see:{t:"A limit made of numbers",id:"s-a-limit-made-of-numbers"},near:[{k:"ans",v:"91",html:"That is the sum of all seven days. Divide it, or use <code>avg(count)</code>."},{k:"ans",v:"11.875",html:"Today is in it, and today is not over yet. End with 2026-11-18, midnight."}],hints:["&quot;Choose a time...&quot;, from 2026-11-11 to 2026-11-18. Then every day is complete.","<code>index=vpn action=failure | timechart span=1d count</code> gives seven rows. The next pipe calculates their average.","<code>... | timechart span=1d count | stats avg(count)</code> gives <strong>13</strong>."],learnHtml:"Now you have a number instead of a feeling. With the deviation, 3.2, the limit would be about 23 per day. Look at 17 November: 19. High, but inside.",answer:{v:"13"},titleHtml:"How many failed VPN sign-ins are there on an average day? Use the seven full days from 11 to 17 November"},{id:"p1",title:"Now make a dashboard of your own. First panel: something over time, as columns or lines",detail:"Search, then **Save as...**, **Panel on a dashboard**, and give the new dashboard a name",type:"simulated_state",condition:"panelLike(/timechart/) && viz(column) || panelLike(/timechart/) && viz(line)",see:{t:"Dashboards",id:"s-dashboards"},near:[{k:"if",cond:"panel(1)",html:"There is a panel, but nothing over time yet. Use a search with <code>timechart</code>, and show it as columns or lines."}],hints:["You need a search with <code>timechart</code>, for example the customers without the monitor.","<code>index=web NOT src=10.20.4.5 | timechart span=1d count</code>, then &quot;Save as...&quot;, &quot;Panel on a dashboard&quot;.","Title: <code>How many customers come each day?</code> New dashboard: <code>My morning</code>. Shown as: Columns over time. Add."],learnHtml:"Choose something that you want to know every morning. The title should be a question. &quot;How many customers come?&quot; is better than &quot;web count&quot;.",answer:{steps:["Title: <code>How many customers come each day?</code> New dashboard: <code>My morning</code>.","Shown as: Columns over time.","Add."]},titleHtml:"Now make a dashboard of your own. First panel: something over time, as columns or lines",detailHtml:"Search, then <strong>Save as...</strong>, <strong>Panel on a dashboard</strong>, and give the new dashboard a name"},{id:"p2",title:"Second panel: a comparison, as bars",type:"simulated_state",condition:"panel(2) && viz(bar)",see:{t:"Dashboards",id:"s-dashboards"},near:[{k:"if",cond:"viz(bar) && !panel(2)",html:"The bars are on another dashboard. Put them on your own one, beside the first panel."}],hints:["A search with <code>top</code>, <code>rare</code>, or <code>stats count by ... | sort -count</code>.","For example <code>EventID=4625 | stats count by user | sort -count</code>. Put it on the same dashboard.","Title: <code>Who types wrong passwords?</code> Dashboard: yours. Shown as: Bars, one for each value."],learnHtml:"Bars compare: who has more than the others? Sort them, and the eye does the rest.",answer:{steps:["Title: <code>Who types wrong passwords?</code> Dashboard: yours.","Shown as: Bars, one for each value."]},titleHtml:"Second panel: a comparison, as bars"},{id:"p3",title:"Third panel: one big number that somebody looks at first every morning",type:"simulated_state",condition:"panel(3) && viz(number)",see:{t:"Dashboards",id:"s-dashboards"},near:[{k:"if",cond:"viz(number) && !panel(3)",html:"Put all three panels on the same dashboard."}],hints:["A search without a table is enough. The number of its events is shown.","For example <code>index=vpn action=success NOT country=GB</code> for the last 7 days: today it is 0, and it should stay so.","Title: <code>Sign-ins from abroad</code>. Dashboard: yours. Shown as: One big number."],learnHtml:"One number for the door: whoever comes in sees it at once. Choose one that is small on a good day.",answer:{steps:["Title: <code>Sign-ins from abroad</code>.","Dashboard: yours.","Shown as: One big number."]},titleHtml:"Third panel: one big number that somebody looks at first every morning"}],flags:[],quiz:[{id:"q1",prompt:"What is a baseline?",options:["The first rule that was switched on","The lowest severity that an alert can have","A description of what is normal","The oldest event in the SIEM"],correct:2,explanation:"Without it, everything looks strange or nothing does. A baseline is about one network. What is normal in one company can be an alarm in the next.",promptHtml:"What is a baseline?",optionsHtml:["The first rule that was switched on","The lowest severity that an alert can have","A description of what is normal","The oldest event in the SIEM"],explHtml:"Without it, everything looks strange or nothing does. A baseline is about one network. What is normal in one company can be an alarm in the next."},{id:"q2",prompt:"A computer asks for the same strange name every five minutes, day and night. What does the rhythm tell you?",options:["A program does it","A person is very busy","The clock is wrong","It must be malware"],correct:0,explanation:"Regular means machine. It can be a monitor, an updater, or malware that calls home. Which one it is, the name and the program will tell you.",promptHtml:"A computer asks for the same strange name every five minutes, day and night. What does the rhythm tell you?",optionsHtml:["A program does it","A person is very busy","The clock is wrong","It must be malware"],explHtml:"Regular means machine. It can be a monitor, an updater, or malware that calls home. Which one it is, the name and the program will tell you."},{id:"q3",prompt:"Why is the night without a backup easy to miss?",options:["It was on a weekend, when no logs are kept","The firewall blocks backups","Because nothing appears on the screen","Backups are not written into logs"],correct:2,explanation:"Most rules look for something that happens. For something that does not happen you need a rule of its own: tell me if there is nothing.",promptHtml:"Why is the night without a backup easy to miss?",optionsHtml:["It was on a weekend, when no logs are kept","The firewall blocks backups","Because nothing appears on the screen","Backups are not written into logs"],explHtml:"Most rules look for something that happens. For something that does not happen you need a rule of its own: tell me if there is nothing."},{id:"q4",prompt:"On average there are 13 failures per day, with a deviation of about 3. Today there are 60. What do you do?",options:["Nothing, because some days are always higher than others","Set the average to 60","Look at it, that is far too many","Lock all accounts"],correct:2,explanation:"A common limit is the average plus three times the deviation, here about 23. Above it, you look. It is a reason to look, not a proof.",promptHtml:"On average there are 13 failures per day, with a deviation of about 3. Today there are 60. What do you do?",optionsHtml:["Nothing, because some days are always higher than others","Set the average to 60","Look at it, that is far too many","Lock all accounts"],explHtml:"A common limit is the average plus three times the deviation, here about 23. Above it, you look. It is a reason to look, not a proof."},{id:"q5",prompt:"Which panel is worth its place on a dashboard?",options:["One that looks good","One that makes somebody do something when it changes","One that shows all events as a number with six digits","One that nobody understands without help"],correct:1,explanation:"Ask for each panel: if this is red, who does what? If there is no answer, take it away.",promptHtml:"Which panel is worth its place on a dashboard?",optionsHtml:["One that looks good","One that makes somebody do something when it changes","One that shows all events as a number with six digits","One that nobody understands without help"],explHtml:"Ask for each panel: if this is red, who does what? If there is no answer, take it away."}],groups:[{title:"Machines",checks:["board","monitor","beat"]},{title:"People",checks:["sunday","early"]},{title:"What does not fit",checks:["gap","more","power","abroad","avg"]},{title:"Your own page",checks:["p1","p2","p3"]}],walk:`<ol>
<li>The panel with the big number shows it.</li>
<li><code>index=web | top src</code>, then look at one event of this address.</li>
<li>Compare the times of its events.</li>
<li><code>index=web NOT src=10.20.4.5 | timechart span=1d count</code>.</li>
<li><code>EventID=4624 NOT user=svc-* | eval hour=tonumber(strftime(_time,&quot;%H&quot;)) | where hour&lt;6 | top user</code>. The list <code>users</code> knows the job.</li>
<li><code>sourcetype=fw:traffic dest=10.20.4.60 | timechart span=1d count</code>.</li>
<li>In the same table, click on 12 November and look at the events, or count <code>by src</code>.</li>
<li><code>EventID=1 Image=*powershell.exe | stats count by host</code>.</li>
<li><code>index=vpn action=success | top country</code>.</li>
<li>Choose the time from 2026-11-11 to 2026-11-18, count per day, then <code>stats avg(count)</code>.</li>
<li>Any search with <code>timechart</code>, then &quot;Save as...&quot;.</li>
<li>Any search with <code>top</code> or <code>stats count by</code>, shown as bars.</li>
<li>A search whose number should be small, for example errors or failures of yesterday, shown as one big number.</li>
</ol>
`,lessonHtml:`<p>In your own home you hear every strange sound at night. In a hotel you hear only sounds. The difference is not your ears. At home, you know what is normal. An analyst must be at home in a network. That takes a few days of looking without an alarm, and it is the best time that you can spend.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a baseline is, and how to find one</li>
<li>The rhythm of people and the rhythm of machines</li>
<li>Why &quot;nothing&quot; can be the most important event</li>
<li>How to set a limit with numbers</li>
<li>What belongs on a dashboard</li>
</ul>
<h2 id="s-the-baseline">The baseline</h2>
<p>A <strong>baseline</strong> is a description of normal. It is never the same in two companies. Four questions are enough to begin with, for every kind of log:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Search</th>
</tr>
</thead>
<tbody><tr>
<td><strong>How much</strong>, and when?</td>
<td><code>| timechart span=1h count</code></td>
</tr>
<tr>
<td><strong>Who</strong> has the most?</td>
<td><code>| top src</code></td>
</tr>
<tr>
<td>What is <strong>rare</strong>?</td>
<td><code>| rare Image</code></td>
</tr>
<tr>
<td>Since when do we <strong>know</strong> it?</td>
<td><code>| stats earliest(_time) as _time by domain</code></td>
</tr>
</tbody></table></div>
<p>Whatever stands out needs an explanation. Almost always it is a boring one. Write it down, because the next analyst will ask the same question: &quot;10.20.4.5 is the monitor. It asks for the start page every five minutes.&quot;</p>
<h3 id="s-people-and-machines">People and machines</h3>
<p><strong>People</strong> begin in the morning, eat at noon, go home, and are away at the weekend. They make typing errors. No two minutes are the same.</p>
<p><strong>Machines</strong> are regular: every 5 minutes, every night at 02:00, every Thursday at 22:00, also at Christmas. So a perfectly regular line means &quot;program&quot;. That is useful in both directions. A scan every Thursday at 22:00 is probably the company&#39;s own scanner. And a laptop that asks for the same unknown name every five minutes, also at three in the morning, has a program that nobody has started on purpose. Malware that calls home this way is called a <strong>beacon</strong>.</p>
<h3 id="s-rare">Rare</h3>
<p>Sort from the other end. A program that runs on 16 laptops is part of the house. A program that runs on one laptop is a question. In most offices, only administrators use PowerShell. If it starts one day on the laptop at the reception, you do not need any list of attackers to look at it.</p>
<h3 id="s-missing">Missing</h3>
<p>The hardest thing to see is what is <strong>not</strong> there. The night without a backup. The server that has stopped sending. The guard who did not sign the list. Two ways help:</p>
<ul>
<li><code>timechart</code> also shows the steps with 0. <code>stats</code> does not: a day without events has no row at all.</li>
<li>A rule that makes an alert when there is <strong>nothing</strong>: &quot;no backup from files01 by 04:00&quot;.</li>
</ul>
<blockquote>
<p>Criminals who encrypt a company try to destroy the backups first. A night without a backup is more than a technical detail.</p>
</blockquote>
<h2 id="s-a-limit-made-of-numbers">A limit made of numbers</h2>
<p>&quot;A lot&quot; is not a limit. Take the average of some normal days, and the <strong>standard deviation</strong>: how far do the days usually lie from the average?</p>
<pre><code>index=vpn action=failure | timechart span=1d count | stats avg(count) stdev(count)
</code></pre>
<p>A common rule of thumb: <strong>average plus three times the deviation</strong>. For Harbourline that is 13 + 3 x 3.2 = about 23 failed VPN sign-ins per day. Above that, somebody looks.</p>
<ul>
<li>Use only full days. Half of today would pull the average down.</li>
<li>Keep working days and weekends apart if they are very different.</li>
<li>A limit is a reason to <strong>look</strong>, not a proof.</li>
<li>Attackers can be slow on purpose, to stay below it. So a limit is never your only rule.</li>
</ul>
<p>Big SIEMs can learn such limits by themselves, for every person and every computer. This is often sold as <strong>UEBA</strong> (user and entity behaviour analytics). The idea is the same: compare somebody with himself, and with others who do the same job.</p>
<h2 id="s-dashboards">Dashboards</h2>
<p>A <strong>dashboard</strong> is a page with several searches that answers the same questions every day. Good ones are small.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Shown as</th>
<th>Good for</th>
<th>Bad for</th>
</tr>
</thead>
<tbody><tr>
<td>Columns or lines over time</td>
<td>How does it change? Is there a gap?</td>
<td>Many names at once</td>
</tr>
<tr>
<td>Bars</td>
<td>Who has more than the others?</td>
<td>Changes over time</td>
</tr>
<tr>
<td>Table</td>
<td>Exact values, names</td>
<td>A quick look from the door</td>
</tr>
<tr>
<td>One big number</td>
<td>Something that must be 0, or almost 0</td>
<td>&quot;5,215,884 events&quot;, which says nothing</td>
</tr>
</tbody></table></div>
<p>Three rules:</p>
<ol>
<li><strong>The title is the question.</strong> &quot;Who types wrong passwords?&quot; is better than &quot;4625 by user&quot;.</li>
<li><strong>Every panel has an owner and an action.</strong> If it turns red, who does what?</li>
<li><strong>Few panels.</strong> What nobody has looked at for a month goes away.</li>
</ol>
<p>In Watchroom: make a search that gives a table, then &quot;Save as...&quot;, &quot;Panel on a dashboard&quot;. For one big number, a search without a table is enough. A click on a bar opens the events behind it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/94/final" target="_blank" rel="noopener noreferrer">NIST SP 800-94, Guide to Intrusion Detection and Prevention Systems</a>: chapter 2 explains detection by anomaly</li>
<li><a href="https://www.ncsc.gov.uk/collection/building-a-security-operations-centre/detection" target="_blank" rel="noopener noreferrer">Detection, in: Building a Security Operations Centre, NCSC UK</a></li>
<li><a href="https://attack.mitre.org/techniques/T1490/" target="_blank" rel="noopener noreferrer">ATT&amp;CK technique T1490, Inhibit System Recovery</a>: why missing backups matter</li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"07-triage",title:"Eight alerts before coffee",summary:"Eight alerts have come in overnight. Most of them are planned work, one is a clumsy rule, and two belong to somebody who is in the network right now. Find him before he is finished.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["triage","true positive","false positive","severity","mfa fatigue","prioritisation","case"],objectives:["Decide in which order to work","Tell true from benign and false positives with facts","Correct the severity of an alert","Join several alerts into one case and hand it over"],standards:{nist:["SP 800-61r3","CSF 2.0 DE.AE","CSF 2.0 RS.MA"],mitre_attack:["T1621","T1078","T1190"],cis:["Control 17"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc"],apps:["watchroom","editor","terminal","guide"],open:["watchroom"],banner:"Planned work of Harbourline:  cat ~/changes.txt",notify:{title:"Wednesday, 09:14",body:"Jack: Eight alerts from the night. I had to help at another customer, so nobody has looked at them. Sorry. Planned work and travels are in ~/changes.txt.",icon:"watchroom"},files:[{path:"/home/learner/changes.txt",age:0,content:`HARBOURLINE: PLANNED WORK AND TRAVEL, week of 16 November 2026
Times in UTC. Kept by Martin Olson.

Tue 17 Nov  16:00-17:00  HL-219  Martin Olson    New print service. The account svc-print needs the group
                                                 Domain Admins during the installation. It is taken out
                                                 again before 17:00.
Tue 17 Nov  21:00-21:30  HL-222  Owen Clarke     Extra scan of the five servers, from sec01
Tue 17 Nov - Fri 20 Nov  travel  Paige Riley     Trade fair in Le Havre, France. Works in the evening
Thu 19 Nov  22:00-24:00  weekly  Owen Clarke     Normal scan, from sec01
Warehouse:  Peter Lowe works on site all week, 08:00-17:00. No travel.
`}],soc:{page:"alerts",range:"-24h",stories:["triage"],away:{paige:["2026-11-17 12:00","2026-11-21"]},whois:[{value:"203.0.113.66",text:`A hosting provider in Vietnam. Anybody can rent a server there for some hours.
Six other firms have reported password attacks from this network in the last month.`},{value:"192.0.2.250",text:"Hotel du Port, Le Havre, France. Guest wireless network."},{value:"198.51.100.171",text:"Has been knocking at every door of the internet for months. Hundreds of reports."}],alerts:[{id:"A-2101",at:"2026-11-18 07:55",title:"Several wrong passwords for one account",sev:"medium",rule:"Several wrong passwords for one account",user:"karen",src:"10.20.4.133",text:"Five wrong passwords for the account `karen` within one minute.",q:"user=karen sourcetype=win:security",r0:"2026-11-18 07:50",r1:"2026-11-18 08:05",truth:"bp",why:{bp:"Agreed. Five attempts from her own laptop, and 40 seconds later she was in.",fp:"The rule is right, there were five wrong passwords. Real, but harmless: benign positive.",tp:"From her own laptop, at the time when she always begins, and then she is in. Where is the attacker?"}},{id:"A-2102",at:"2026-11-17 21:01",title:"One computer knocks at many ports",sev:"low",rule:"One computer knocks at many ports",host:"sec01",src:"10.20.4.50",text:"sec01 opened connections to 18 ports on five servers. It normally does this on Thursday, not on Tuesday.",q:"src=10.20.4.50 sourcetype=fw:traffic",r0:"2026-11-17 20:55",r1:"2026-11-17 21:35",truth:"bp",why:{bp:"Agreed. An extra scan, announced as HL-222. Good that you looked at the day.",fp:"The rule is right: it was a scan. Ours, and planned. That is a benign positive.",tp:"Look into ~/changes.txt. Somebody has announced it."}},{id:"A-2103",at:"2026-11-17 19:20",title:"Sign-in from another country",sev:"high",rule:"Sign-in from another country",user:"paige",src:"192.0.2.250",text:"`paige` signed in to the VPN from France (FR). All her earlier sign-ins came from Great Britain.",q:"index=vpn user=paige",r0:"2026-11-11",r1:"2026-11-18 09:15",truth:"bp",why:{bp:"Agreed. She is at a trade fair in Le Havre, and the address belongs to a hotel there. Two sign-ins, each approved at the first attempt.",fp:"The rule is right, she really is in France. Real and expected: benign positive.",tp:"Does the list of travels say anything about her?"}},{id:"A-2104",at:"2026-11-18 03:12",title:"Sign-in from another country",sev:"high",rule:"Sign-in from another country",user:"peter",src:"203.0.113.66",text:"`peter` signed in to the VPN from Vietnam (VN). All his earlier sign-ins came from Great Britain or from his laptop in the warehouse.",q:"index=vpn user=peter",r0:"2026-11-18 02:50",r1:"2026-11-18 03:20",truth:"tp",why:{tp:"Agreed. This is an attack, and it worked.",bp:"Who expects this? Peter is on site in the warehouse all week. And look at what his telephone said before.",fp:"The rule is right: the sign-in came from Vietnam. The question is who that was."}},{id:"A-2105",at:"2026-11-17 16:05",title:"New member in the group Domain Admins",sev:"critical",rule:"New member in the group Domain Admins",host:"dc01",user:"svc-print",text:"`adm-martin` has put the account `svc-print` into the group Domain Admins. Its members may do everything on every Windows computer.",q:'group="Domain Admins"',r0:"2026-11-17 15:00",r1:"2026-11-17 18:00",truth:"bp",why:{bp:"Agreed. Announced as HL-219, and the account was taken out again at 16:58. I like that you have checked the end, too.",fp:"The rule is right. It was planned, so it is a benign positive.",tp:"Read ~/changes.txt, and look at what happened at 16:58."}},{id:"A-2106",at:"2026-11-18 05:14",title:"SQL words in a web address",sev:"medium",rule:"SQL words in a web address",host:"web01",src:"198.51.100.171",text:"Three requests to `/track` with SQL words in the booking number.",q:"index=web src=198.51.100.171",r0:"2026-11-18 05:10",r1:"2026-11-18 05:20",truth:"tp",why:{tp:"Agreed. A real attempt, and the server refused all three. Low is the right severity for a door that held.",bp:"Nobody of us has planned this. It is a real attack, only a failed one.",fp:"The rule is right: these are attempts to break into the database. They failed, but they are real."}},{id:"A-2107",at:"2026-11-18 08:36",title:"Tool for remote control: nc",sev:"high",rule:"Tool for remote control: nc",host:"ws-28",user:"ruth",text:"The rule looks for the letters `nc` in the command of every started program, because attackers like a tool with this name.",q:"host=ws-28 EventID=1",r0:"2026-11-18 08:30",r1:"2026-11-18 08:45",truth:"fp",why:{fp:"Agreed. No such tool was started. The letters stand in the name of a document. Emma must repair this rule: it should look at the name of the program, not at the whole line.",bp:"What the rule claims did not happen: no tool called nc was started. So the rule itself is wrong. That is a false positive.",tp:"Read the whole command. Which program was started? And where do the letters nc stand?"}},{id:"A-2108",at:"2026-11-18 03:42",title:"Large transfer to a VPN address",sev:"medium",rule:"Large transfer to a VPN address",host:"files01",src:"10.20.9.136",text:"files01 sent 1.9 GB to the VPN address 10.20.9.136 within half an hour.",q:"10.20.9.136",r0:"2026-11-18 03:00",r1:"2026-11-18 04:00",truth:"tp",why:{tp:"Agreed. That is the same visitor, with 1.9 GB of our files.",bp:"Who had this VPN address at that time? Look into the log of the VPN.",fp:"The transfer is real. Who had this VPN address at that time?"}}]}},checks:[{id:"first",title:"Eight alerts, one of you. Sort them by severity. Which one do you open first?",type:"answer_submitted",prompt:"A-....",accept:["A-2105","2105"],see:{t:"The order",id:"s-the-order"},near:[{k:"ans",v:"A-2104",html:"Not bad at all. But on the list it is only high. Take the one marked critical first."},{k:"ans",v:"A-2107",html:"That is the newest one, not the most severe one."}],hints:["On the page Alerts there is a menu for the order.","Choose &quot;Most severe first&quot;.","The only critical one is <strong>A-2105</strong>."],learnHtml:"Severity is only a guess of the rule, but it is a good first order. Later you may change it.",answer:{v:"A-2105"},titleHtml:"Eight alerts, one of you. Sort them by severity. Which one do you open first?"},{id:"group",title:"Is it as bad as it sounds? Check `~/changes.txt`, look at the events, and close A-2105",type:"simulated_state",condition:"closedok(A-2105)",see:{t:"Planned work",id:"s-planned-work"},near:[{k:"if",cond:"al.A-2105.slip",html:"Daniel has sent it back. Read why, press &quot;Open it again&quot;, and choose again."},{k:"if",cond:"al.A-2105.dug",html:"Two events: in at 16:05, out at 16:58. Compare with ~/changes.txt."}],hints:["<code>cat ~/changes.txt</code> in the terminal. Does something fit: person, account, time?","HL-219 fits exactly. Now &quot;Look at the events&quot;: what happened at 16:58?","Verdict: &quot;Benign positive&quot;. Reason, for example: <code>Planned as HL-219, account was taken out again at 16:58</code>."],learnHtml:"A new member in Domain Admins is as if somebody had copied the master key. It is right that this makes noise. Now find out whether it was agreed, and whether the key is back in its box.",answer:{steps:["Verdict: &quot;Benign positive&quot;.","Reason, for example: <code>Planned as HL-219, account was taken out again at 16:58</code>."]},titleHtml:"Is it as bad as it sounds? Check <code>~/changes.txt</code>, look at the events, and close A-2105"},{id:"push",title:'Two alerts say "Sign-in from another country". Look at the one of Peter, A-2104. How many times did he say **no** on his telephone before somebody got in?',type:"answer_submitted",prompt:"Number",accept:["14","fourteen"],see:{t:"One night, one telephone",id:"s-one-night-one-telephone"},near:[{k:"ans",v:"15",html:"Together with the last one, which was a yes. The task asks for no."},{k:"ans",v:"1",html:"That is the yes. How many times did he say no?"}],hints:["Open A-2104 and press &quot;Look at the events&quot;.","Look at the field <code>mfa</code>. Click on it on the left: how often is each value there?","<strong>14</strong> times &quot;denied by user&quot;, and then once &quot;approved&quot;."],learnHtml:"Same rule, same severity as the alert of Paige. Only the events show the difference. This is why you never close an alert after reading only its title.",answer:{v:"14"},titleHtml:"Two alerts say &quot;Sign-in from another country&quot;. Look at the one of Peter, A-2104. How many times did he say <strong>no</strong> on his telephone before somebody got in?"},{id:"who",title:"To whom does the address `203.0.113.66` belong? Watchroom knows it: click on the address",type:"simulated_state",condition:"seen(203.0.113.66)",see:{t:"Five questions",id:"s-five-questions"},near:[{k:"if",cond:"seen(192.0.2.250)",html:"That one is the hotel of Paige, in Le Havre. Now the address of Peter&#39;s visitor."}],hints:["Go back to the alert. The address is underlined.","A click on it shows what Watchroom and others know.","In the alert A-2104, click on <code>203.0.113.66</code>."],learnHtml:"A person travels, a server does not. If the address belongs to a hosting provider, nobody is sitting there in a hotel room.",answer:{steps:["In the alert A-2104, click on <code>203.0.113.66</code>."]},titleHtml:"To whom does the address <code>203.0.113.66</code> belong? Watchroom knows it: click on the address"},{id:"case",title:"This is real. Raise the severity of A-2104 to critical, and make a new case from it",type:"simulated_state",condition:"al.A-2104.sev == critical && incase(A-2104)",see:{t:"Severity is something else",id:"s-severity-is-something-else"},near:[{k:"if",cond:"al.A-2104.sev == critical",html:"The severity is right. Now &quot;Put into a case...&quot;."},{k:"if",cond:"incase(A-2104)",html:"The case is there. Now raise the severity of the alert itself to Critical."}],hints:["In the alert there is a menu for the severity, and a button for the case.","Choose Critical. Then &quot;Put into a case...&quot;, &quot;A new case&quot;, and give it a title.","For example <code>Stranger signed in as Peter after 14 requests</code>."],learnHtml:"The rule said high. You know more now: it worked, he is inside, and it is not Peter. Correct it, so that everybody sees at once what is important this morning.",answer:{steps:["For example <code>Stranger signed in as Peter after 14 requests</code>."]},titleHtml:"This is real. Raise the severity of A-2104 to critical, and make a new case from it"},{id:"stop",title:"It is quarter past nine, and he is still signed in. Lock the account `peter`",type:"simulated_state",condition:"off.peter",see:{t:"From alert to case",id:"s-from-alert-to-case"},near:[{k:"if",cond:"reset.peter",html:"A new password is good, too. But the task asks you to lock the account first."},{k:"if",cond:"blocked.203.0.113.66",html:"The address is blocked. But he can come back from another one, as long as the account works. Lock it."}],hints:["The button &quot;Respond...&quot; is in the alert and in the case.","Choose &quot;Lock an account, close its sessions&quot;.","Target: <code>peter</code>. Then &quot;Do it now&quot;."],learnHtml:"Six hours he has had already. Everything else can wait for two minutes. For an account you may decide alone, and it can be opened again in seconds if you were wrong.",answer:{steps:["Target: <code>peter</code>.","Then &quot;Do it now&quot;."]},titleHtml:"It is quarter past nine, and he is still signed in. Lock the account <code>peter</code>"},{id:"join",title:"Another alert of this night belongs to the same visitor. Put it into the same case",type:"simulated_state",condition:"incase(A-2104, A-2108)",see:{t:"From alert to case",id:"s-from-alert-to-case"},near:[{k:"if",cond:"incase(A-2108) && !incase(A-2104, A-2108)",html:"It is in a case, but in another one. &quot;Move to another case...&quot;."}],hints:["Which address did the VPN give to the visitor? Look at the field <code>assigned</code> in the last event.","10.20.9.136. One other alert has this address.","Open A-2108, &quot;Put into a case...&quot;, and choose the same case."],learnHtml:"The alert says only &quot;medium&quot;, and there is no name in it, only an address of the VPN. This is how the important half of a story gets lost.",answer:{steps:["Open A-2108, &quot;Put into a case...&quot;, and choose the same case."]},titleHtml:"Another alert of this night belongs to the same visitor. Put it into the same case"},{id:"hand",title:"Write a note into the case with what you know, and give the case to Daniel Price",detail:"At least: how he came in, and what he took",type:"simulated_state",condition:"casenoteLike(/14|push|telephone|phone|approv|denied|second factor|mfa/i) && casenoteLike(/1[.,][89]|GB|files01|gigabyte/i) && caseof(A-2104, owner, Daniel Price)",see:{t:"From alert to case",id:"s-from-alert-to-case"},near:[{k:"if",cond:"casenoteLike(/files01|GB/i)",html:"What he took is there. Say also how he came in: the requests on the telephone."},{k:"if",cond:"casenoteLike(/push|phone|denied|14/i)",html:"How he came in is there. Say also what he took, and from where."},{k:"if",cond:"caseof(A-2104, owner, Daniel Price)",html:"Daniel has it, but the note does not tell him enough. How did the visitor come in, and what did he take?"}],hints:["Page Cases, open your case. At the bottom you can write a note.","Say how the visitor came in (the telephone), what he took (1.9 GB from files01), and what you have done.","Note: <code>14 push requests denied, the 15th approved at 03:12, from 203.0.113.66 (VN). 1.9 GB from files01 until 03:41. Account locked.</code> Then choose Daniel Price as owner."],learnHtml:"Daniel has just come in and knows nothing. In two minutes he must know everything that you know, and also what you do not know.",answer:{steps:["Note: `14 push requests denied, the 15th approved at 03:12, from 203.0.113.66 (VN). 1.9 GB from files01 until 03:41.","Account locked.` Then choose Daniel Price as owner."]},titleHtml:"Write a note into the case with what you know, and give the case to Daniel Price",detailHtml:"At least: how he came in, and what he took"},{id:"paige",title:"Now the quiet ones. Close A-2103, Paige",type:"simulated_state",condition:"closedok(A-2103)",see:{t:"Five questions",id:"s-five-questions"},near:[{k:"if",cond:"al.A-2103.slip",html:"Read what Daniel says, open it again, and choose again."}],hints:["Look into ~/changes.txt and find Paige.","She is in Le Havre. Click on the address in the alert: what is it?","&quot;Benign positive&quot;, for example <code>Trade fair in Le Havre, address of a hotel there, approved at once</code>."],learnHtml:"The same rule as with Peter, another country, another story. Compare: one attempt each time, one approval, from a hotel, and the list knows about it.",answer:{steps:["&quot;Benign positive&quot;, for example <code>Trade fair in Le Havre, address of a hotel there, approved at once</code>."]},titleHtml:"Now the quiet ones. Close A-2103, Paige"},{id:"rest",title:"Close A-2101 (Karen) and A-2102 (sec01)",type:"simulated_state",condition:"closedok(A-2101, A-2102)",see:{t:"Three verdicts",id:"s-three-verdicts"},near:[{k:"if",cond:"al.A-2101.slip || al.A-2102.slip",html:"Is the sentence of the rule true? If yes, it cannot be a false positive."}],hints:["Karen: from which computer, and what happened 40 seconds later? sec01: is there a line in the list?","Both really happened, and both have a harmless reason.","Both are &quot;Benign positive&quot;. Karen: <code>Own laptop, signed in at 07:56</code>. sec01: <code>Extra scan, HL-222</code>."],learnHtml:"Two short ones. With some practice, each of them takes a minute. But look at the events every time, also if you think that you know them.",answer:{steps:["Both are &quot;Benign positive&quot;.","Karen: <code>Own laptop, signed in at 07:56</code>. sec01: <code>Extra scan, HL-222</code>."]},titleHtml:"Close A-2101 (Karen) and A-2102 (sec01)"},{id:"nc",title:"Close A-2107, the tool for remote control. Which verdict helps Emma, who writes the rules?",type:"simulated_state",condition:"closedok(A-2107)",see:{t:"Three verdicts",id:"s-three-verdicts"},near:[{k:"if",cond:"al.A-2107.slip",html:"Ask only this: did what the rule claims happen? No tool was started."}],hints:["Look at the event at 08:36. Which program was started, and with what?","DocWriter was started, with a document. Is the claim &quot;tool nc was started&quot; true?","&quot;False positive&quot;, for example <code>No tool, the letters nc are in the name of a document</code>."],learnHtml:"This is the only one of the eight where the rule is wrong. If you close it as benign, it will come back tomorrow, and every day after that.",answer:{steps:["&quot;False positive&quot;, for example <code>No tool, the letters nc are in the name of a document</code>."]},titleHtml:"Close A-2107, the tool for remote control. Which verdict helps Emma, who writes the rules?"},{id:"sql",title:"Close A-2106. Did the attack work? Correct the severity first, up or down",type:"simulated_state",condition:"closedok(A-2106) && al.A-2106.sev == low",see:{t:"Severity is something else",id:"s-severity-is-something-else"},near:[{k:"if",cond:"al.A-2106.sev == low && !closedok(A-2106)",html:"The severity is right. Now the verdict: was the attempt real?"},{k:"if",cond:"closedok(A-2106)",html:"The verdict is right. Set the severity to Low as well. In the alert you can still change it."}],hints:["&quot;Look at the events&quot;: which status have the three requests?","All 400: refused. Real, but without success. So the severity goes down.","Severity Low, then close it as &quot;True positive&quot;, for example <code>Three attempts, all refused with status 400</code>."],learnHtml:"The attack is real, and the door held. Look at the status of every request before you say that. In lab 11 you will see one where it did not hold.",answer:{steps:["Severity Low, then close it as &quot;True positive&quot;, for example <code>Three attempts, all refused with status 400</code>."]},titleHtml:"Close A-2106. Did the attack work? Correct the severity first, up or down"}],flags:[],quiz:[{id:"q1",prompt:"What decides the order in which you open the alerts?",options:["Severity, then the value of the system","The newest one first, because the attacker is still there","Their number","The easiest one first"],correct:0,explanation:"Severity is the first guess of a rule. If two are equal, take the one with the more important system, or the one where somebody may still be active.",promptHtml:"What decides the order in which you open the alerts?",optionsHtml:["Severity, then the value of the system","The newest one first, because the attacker is still there","Their number","The easiest one first"],explHtml:"Severity is the first guess of a rule. If two are equal, take the one with the more important system, or the one where somebody may still be active."},{id:"q2",prompt:"A telephone asks 14 times in the night whether a sign-in is allowed. What does the attacker already have?",options:["Nothing yet","The telephone","The password","Administrator rights"],correct:2,explanation:'The second factor is asked only after the right password. So the first "no" is already an alarm: the password is known. The attack is called MFA fatigue or push bombing.',promptHtml:"A telephone asks 14 times in the night whether a sign-in is allowed. What does the attacker already have?",optionsHtml:["Nothing yet","The telephone","The password","Administrator rights"],explHtml:"The second factor is asked only after the right password. So the first &quot;no&quot; is already an alarm: the password is known. The attack is called MFA fatigue or push bombing."},{id:"q3",prompt:'The rule looks for `nc`, and finds a document called "invoice nc 2026". What is that?',options:["A benign positive, because it was harmless","A true positive with low severity","A mistake of the user","A false positive, the rule must be repaired"],correct:3,explanation:"What the rule claims, a certain tool, never happened. The other harmless alerts of this morning really happened as claimed.",promptHtml:"The rule looks for <code>nc</code>, and finds a document called &quot;invoice nc 2026&quot;. What is that?",optionsHtml:["A benign positive, because it was harmless","A true positive with low severity","A mistake of the user","A false positive, the rule must be repaired"],explHtml:"What the rule claims, a certain tool, never happened. The other harmless alerts of this morning really happened as claimed."},{id:"q4",prompt:"An attack on the web server is real, but every request was refused. How do you close it?",options:["As a false positive, nothing happened","As a true positive with low severity","As critical, because it was an attack","It stays open for ever"],correct:1,explanation:"Verdict and severity are two different things. The attempt was real, and the damage was zero.",promptHtml:"An attack on the web server is real, but every request was refused. How do you close it?",optionsHtml:["As a false positive, nothing happened","As a true positive with low severity","As critical, because it was an attack","It stays open for ever"],explHtml:"Verdict and severity are two different things. The attempt was real, and the damage was zero."},{id:"q5",prompt:"The group Domain Admins got a new member, exactly as announced. Why did you also look at 16:58?",options:["Because all alerts need two events","Because the clock was wrong","To see whether Martin really works as long as he has said","Because the right must also be taken away again"],correct:3,explanation:"Rights that stay longer than planned are found by attackers, not by the list of changes. Check the end of the work, too.",promptHtml:"The group Domain Admins got a new member, exactly as announced. Why did you also look at 16:58?",optionsHtml:["Because all alerts need two events","Because the clock was wrong","To see whether Martin really works as long as he has said","Because the right must also be taken away again"],explHtml:"Rights that stay longer than planned are found by attackers, not by the list of changes. Check the end of the work, too."}],groups:[{title:"The loudest one",checks:["first","group"]},{title:"The quiet one",checks:["push","who","case","stop","join","hand"]},{title:"The rest",checks:["paige","rest","nc","sql"]}],walk:`<ol>
<li>On the page Alerts, choose &quot;Most severe first&quot;.</li>
<li><code>cat ~/changes.txt</code>, then &quot;Look at the events&quot;. There are two events. Close it as benign positive.</li>
<li>Open A-2104 and look at its events. Count the <code>denied by user</code>.</li>
<li>Click on the address, &quot;Who is this?&quot;.</li>
<li>In the alert, change the severity, then &quot;Put into a case...&quot;, &quot;A new case&quot;.</li>
<li>&quot;Respond...&quot;, &quot;Lock an account&quot;.</li>
<li>Which address did the visitor get from the VPN? (<code>assigned</code>) Search the other alerts for it.</li>
<li>Cases, open the case, write a note, and choose the owner.</li>
<li>to 12. For each: read the claim, look at the events, look into the list, decide, and write one sentence.</li>
</ol>
`,lessonHtml:`<p>A list of alerts is like a waiting room. Somebody has a cold, somebody has a broken arm, and somebody is quietly having a heart attack in the corner. <strong>Triage</strong> means: look at everybody briefly, find the heart attack, and only then begin with the rest.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>In which order to work</li>
<li>How to decide with facts: true, benign, false</li>
<li>The difference between verdict and severity</li>
<li>When several alerts are one story</li>
<li>What a trick with the telephone looks like in the logs</li>
</ul>
<h2 id="s-the-order">The order</h2>
<ol>
<li><strong>Severity</strong>, as the rule guessed it. Critical first.</li>
<li><strong>Value</strong>: a domain controller before the laptop at the reception.</li>
<li><strong>Still going on?</strong> Somebody who is inside now comes before somebody who failed yesterday.</li>
<li><strong>Several alerts about the same person, address or computer?</strong> That is rarely an accident.</li>
</ol>
<p>Give every alert a short first look, five minutes at most. In a second round, go deep where it is worth it.</p>
<h2 id="s-five-questions">Five questions</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Where you find it</th>
</tr>
</thead>
<tbody><tr>
<td><strong>What</strong> exactly does the rule claim?</td>
<td>In the text of the alert</td>
</tr>
<tr>
<td>Did that <strong>really happen</strong>?</td>
<td>&quot;Look at the events&quot;</td>
</tr>
<tr>
<td><strong>Who</strong> is that? The computer, the person, the address</td>
<td>Click on it: &quot;Who is this?&quot;</td>
</tr>
<tr>
<td>Is there a <strong>harmless reason</strong>?</td>
<td>Planned work, travels, the normal habit</td>
</tr>
<tr>
<td>What came <strong>before and after</strong>?</td>
<td>Search the same user or address, an hour wider</td>
</tr>
</tbody></table></div>
<h3 id="s-planned-work">Planned work</h3>
<p>Good companies keep a list of <strong>changes</strong>: who does what, and when. Many alerts explain themselves there. Two warnings:</p>
<ul>
<li>The list must fit <strong>exactly</strong>: the same person, computer, time. &quot;Martin does something on Tuesday&quot; is not enough.</li>
<li>Check the <strong>end</strong> too. A right that was given for one hour must be gone after one hour.</li>
</ul>
<p>Attackers like planned work, because everybody expects strange things then.</p>
<h2 id="s-three-verdicts">Three verdicts</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Verdict</th>
<th>Ask</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><strong>True positive</strong></td>
<td>It happened, and somebody wanted harm</td>
<td>A stranger signs in as Peter</td>
</tr>
<tr>
<td><strong>Benign positive</strong></td>
<td>It happened exactly as claimed, and it was expected</td>
<td>A planned scan</td>
</tr>
<tr>
<td><strong>False positive</strong></td>
<td>It did <strong>not</strong> happen as claimed</td>
<td>The rule looks for a tool, and finds a document with the same letters</td>
</tr>
</tbody></table></div>
<p>The test for the last two: <strong>is the sentence of the rule true?</strong> &quot;Somebody scans&quot; was true. &quot;Somebody started nc&quot; was not.</p>
<p>Why it matters: a false positive goes to the person who repairs the rules. A benign positive may need an <strong>exception</strong>, for example &quot;sec01, Thursday, 22:00&quot;. If you mix them up, a good rule gets broken, or a bad one stays.</p>
<h2 id="s-severity-is-something-else">Severity is something else</h2>
<p>The verdict says <strong>what</strong> it is. The severity says <strong>how bad</strong> it is.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Small damage</th>
<th>Great damage</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Has worked</strong></td>
<td>medium</td>
<td>critical</td>
</tr>
<tr>
<td><strong>Was stopped</strong></td>
<td>low</td>
<td>medium</td>
</tr>
</tbody></table></div>
<p>An attack on the web server that got only error 400 is true, and low. A sign-in that worked, from a stranger, into the file server, is true and critical, whatever number the rule has given it. <strong>You may correct the severity.</strong> That is a part of your work.</p>
<h2 id="s-one-night-one-telephone">One night, one telephone</h2>
<p>Many companies use an app as second factor: after the password, the telephone asks &quot;Is that you?&quot;, and you press yes. An attacker who has the password lets it ask. Again, and again, at three in the morning. After the fourteenth time, some people press yes, because they want to sleep, or by mistake. This is called <strong>MFA fatigue</strong> or <strong>push bombing</strong>. In September 2022 it was a part of the attack on Uber: a contractor finally pressed yes.</p>
<p>In the VPN log it looks like this:</p>
<pre><code>action=failure user=... mfa=&quot;denied by user&quot;        many times, a minute apart
action=success user=... mfa=&quot;approved&quot;              once is enough
</code></pre>
<p>The important thought: the telephone is asked only <strong>after the right password</strong>. So the very first &quot;denied by user&quot; that the owner did not cause himself already means: the password is known. Do not wait for the yes.</p>
<p>What helps: apps that show a number which must be typed (<strong>number matching</strong>), a limit for the questions, and hardware keys. And a rule: more than three times &quot;denied&quot; in ten minutes makes an alert.</p>
<h2 id="s-from-alert-to-case">From alert to case</h2>
<p>When it is real, make a <strong>case</strong>. All alerts that belong to the same story go into it, also the small ones. An alert that says &quot;medium&quot; may be the most important page of a critical story.</p>
<p>Then <strong>stop it</strong>, as far as you may:</p>
<ul>
<li><strong>Lock the account.</strong> This closes all of its sessions. A new password alone does not throw out somebody who is already signed in.</li>
<li>Then the rest: which files, which computers, which other accounts from the same address?</li>
</ul>
<p>And <strong>hand it over</strong>. The second line needs from you: what happened, when, how you know it, what you have done already, what is open. For example:</p>
<blockquote>
<p>18 Nov, 02:58 to 03:11: 14 requests to Peter&#39;s telephone from 203.0.113.66 (VN), denied. 03:12 approved. The visitor got 10.20.9.136 and took 1.9 GB from files01 until 03:41. Account locked at 09:20. Open: what was in the 1.9 GB? Who else was tried from there?</p>
</blockquote>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/techniques/T1621/" target="_blank" rel="noopener noreferrer">ATT&amp;CK T1621, Multi-Factor Authentication Request Generation</a></li>
<li><a href="https://www.cisa.gov/sites/default/files/publications/fact-sheet-implement-number-matching-in-mfa-applications-508c.pdf" target="_blank" rel="noopener noreferrer">Implementing Number Matching in MFA Applications, CISA</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">Incident Response Recommendations and Considerations, NIST SP 800-61r3</a></li>
<li><a href="https://www.uber.com/newsroom/security-update/" target="_blank" rel="noopener noreferrer">Uber security update, September 2022</a>: the telephone that would not stop, told by the company itself</li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"08-phishing-report",title:"Karen reports a mail",summary:"One person has reported a strange mail. Find out who else got it, who clicked, who typed a password, and what the stranger has done with it since. Then clean up, and call the right people.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["phishing","mail gateway","scoping","indicators","business email compromise","response"],objectives:["Take a reported mail apart without touching it","Find everybody who is affected: received, clicked, typed","Follow a stolen account","Contain and warn in the right order"],standards:{nist:["SP 800-61r3","SP 800-177r1"],mitre_attack:["T1566.002","T1078","T1534"],cis:["Control 9","Control 14","Control 17"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc","risk"],apps:["mailbox","watchroom","terminal","guide"],open:["mailbox"],banner:"The reported mail as a file:  ~/mail/sample.eml      Search:  wsearch 'index=mail'",notify:{title:"A report",body:"Karen Doyle from personnel has forwarded you a mail with one sentence: Is this really from us?",icon:"mailbox"},soc:{page:"search",range:"@d",stories:["phish"],whois:[{value:"mail.harbourline-support.example",text:"Registered yesterday, 17 November 2026. Not by Harbourline. The page copies a sign-in for a mailbox."},{value:"mail.harbourline-help.example",text:"Registered yesterday, 17 November 2026. Not by Harbourline."},{value:"203.0.113.201",text:"A rented server in Romania. It has been answering for five days."}],boards:[{id:"mail",title:"Mail today",panels:[{title:"Mails per hour",q:"index=mail | timechart span=1h count by action",r0:"@d",viz:"column"},{title:"Senders from outside",q:"index=mail direction=in action=delivered | top sender",r0:"@d",viz:"bar"}]}]},risk:{mail:{me:"you@watch-house.example",external:!0,export:!0,messages:[{id:"karen",name:"Karen Doyle",addr:"karen.doyle@harbourline.lab",date:"Wed 18 Nov 2026 07:49",subject:"Fwd: Is this really from us?",body:`Hello,

this came this morning. I have not clicked on anything. Is this really from our IT?

I have put the mail itself into your inbox, as Martin has shown us.

Karen, personnel`,replies:[{id:"thanks",label:"Thank her, and say what follows",text:"Thank you, Karen. This is a false mail, and your report was the first one. Because of you we could warn the others and lock two accounts. You do not have to do anything else.",then:"Karen: Oh good. I nearly did not write, I thought it was a silly question."},{id:"none",again:!0,label:"Only: Not from us, delete it",text:"Not from us. Delete it.",then:"Karen: All right. Next time I will just delete it myself, then."},{id:"harsh",again:!0,label:"Ask why it took her eight minutes",text:"The mail came at 07:41. Why do you write only at 07:49?",then:"Karen: I will think twice before I write to you again."}]},{id:"sample",name:"Harbourline Helpdesk",to:"karen.doyle@harbourline.lab",addr:"helpdesk@harbourline-support.example",ip:"203.0.113.201",host:"out.harbourline-support.example",date:"Wed 18 Nov 2026 07:41",subject:"Your mailbox is almost full",bad:!0,why:"Right. The domain harbourline-support.example does not belong to Harbourline.",body:`Dear colleague,

your mailbox has reached 98 per cent. From noon on you will not receive any new mails.

Please sign in once, and we will give you more room:

[https://mail.harbourline.lab/more-room](https://mail.harbourline-support.example/login)

Your Harbourline Helpdesk`},{id:"martin",name:"Martin Olson",addr:"martin.olson@harbourline.lab",date:"Wed 18 Nov 2026 09:20",after:"(off.simon || reset.simon) && (off.nancy || reset.nancy)",subject:"What now?",body:`Thank you, both accounts are closed. I have told Simon and Nancy myself. They are fine, a little pale.

I have ten minutes before Mary asks me. What must happen first now?

Martin`,replies:[{id:"all",again:!0,label:"A mail to all: never click on links",text:"Dear all, please never click on links in mails. Simon and Nancy have done it today.",then:"Martin: Hm. Mary asks what our partners have got from Simon's mailbox."},{id:"partners",label:"Call the five partners, before they pay to a false account",text:`Please call these five now, on the numbers in our own files: Keller Ropes, North Depot, Baltic Lines, Oak Freight, Crane Service. They got a mail from Simon's mailbox at 08:41: "New bank account of Harbourline". It is false.`,then:"Martin: Done. Baltic Lines had the payment ready for ten o'clock."},{id:"wait",again:!0,label:"First write the report",text:"First I write a complete report. You will have it on Friday.",then:"Martin: On Friday?! Baltic Lines pays today."}]}],sites:{"https://mail.harbourline-support.example/login":{title:"Sign in to your mailbox",text:"Your mailbox is almost full. Please sign in to get more room.",form:["User name","Password"],bad:!0,after:"This is what Simon and Nancy have done this morning. An analyst opens such a page only in a safe, separate computer, and never types anything real."}}}}},checks:[{id:"link",title:"Look at the mail that Karen has reported. The text of the link says `mail.harbourline.lab`. To which computer does it really lead?",detail:"Hover over it, look at the source, or read `~/mail/sample.eml`. Do not open it",type:"answer_submitted",prompt:"Name",accept:["mail.harbourline-support.example","harbourline-support.example","https://mail.harbourline-support.example/login"],see:{t:"Take it apart",id:"s-take-it-apart"},near:[{k:"ans",v:"mail.harbourline.lab",html:"That is the text of the link, only paint. Where does it really lead?"},{k:"if",cond:"link:https://mail.harbourline-support.example/login",html:"You have opened the page. Here it is harmless. In real life the attacker would know now that somebody is looking."}],hints:["Open the mail &quot;Your mailbox is almost full&quot; in the Mailbox. Do not click on the link.","Hover over the link and look at the bottom line, press &quot;View source&quot;, or type <code>grep href ~/mail/sample.eml</code>.","It leads to <strong>mail.harbourline-support.example</strong>."],learnHtml:"The mail is well made: the right name, a real problem, a little hurry. Only the address behind the link gives it away. You need this address, because all further searches begin with it.",answer:{v:"mail.harbourline-support.example"},titleHtml:"Look at the mail that Karen has reported. The text of the link says <code>mail.harbourline.lab</code>. To which computer does it really lead?",detailHtml:"Hover over it, look at the source, or read <code>~/mail/sample.eml</code>. Do not open it"},{id:"got",title:"Karen is never the only one. Into how many mailboxes was a mail from this sender **delivered** today?",detail:"Watchroom, `index=mail`",type:"answer_submitted",prompt:"Number",accept:["9","nine"],see:{t:"The four questions",id:"s-the-four-questions"},near:[{k:"ans",v:"11",html:"Two of them were stopped by the gateway. Look at the field <code>action</code>."},{k:"ans",v:"1",html:"Is the time range &quot;Today&quot;? And put a star in front of the domain."}],hints:["You need the log of the mail gateway, time range Today.","<code>index=mail sender=*harbourline-support.example</code>. Then look at the field <code>action</code>.","Eleven were sent, two held back, <strong>9</strong> delivered."],learnHtml:"One report, nine mailboxes. Eight people have said nothing. That is normal, and it is why you always ask this question.",answer:{v:"9"},titleHtml:"Karen is never the only one. Into how many mailboxes was a mail from this sender <strong>delivered</strong> today?",detailHtml:"Watchroom, <code>index=mail</code>"},{id:"twin",title:"The mails came from the address `203.0.113.201`. The same address sent more mails this morning, from another domain. Which one?",type:"answer_submitted",prompt:"Domain",accept:["harbourline-help.example","it-service@harbourline-help.example","mail.harbourline-help.example"],see:{t:"From one trace to the next",id:"s-from-one-trace-to-the-next"},near:[{k:"ans",v:"harbourline-support.example",html:"That is the one that you know already. Is there a second value in the field <code>sender</code>?"}],hints:["Search for the address itself instead of the domain.","<code>index=mail src=203.0.113.201</code>, and look at the field <code>sender</code>.","At 08:20, four mails came from <strong>harbourline-help.example</strong>."],learnHtml:"The attacker changes his clothes, but not his car. A new domain costs little and is quick to get, a server is more work. So the address tells you more than the name.",answer:{v:"harbourline-help.example"},titleHtml:"The mails came from the address <code>203.0.113.201</code>. The same address sent more mails this morning, from another domain. Which one?"},{id:"click",title:"Now the web proxy. How many people have opened one of the two pages?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"The four questions",id:"s-the-four-questions"},near:[{k:"ans",v:"3",html:"These are the ones of the first wave. Did you also search for the second domain?"},{k:"ans",v:"6",html:"That is the number of requests. The task asks for people."}],hints:["<code>sourcetype=proxy:web</code>, and the field <code>domain</code>. A star helps to find both pages.","<code>sourcetype=proxy:web domain=mail.harbourline-*.example</code>, Today. How many values has <code>user</code>?","Paige, Simon, Nancy and Jason: <strong>4</strong>."],learnHtml:"Now it becomes smaller and more serious. The proxy knows every page that somebody opened, with name and time.",answer:{v:"4"},titleHtml:"Now the web proxy. How many people have opened one of the two pages?"},{id:"typed",title:"Opening is not the worst. Two of them have also sent something **to** the page. Who?",type:"answer_submitted",prompt:"two names",accept:["simon, nancy","nancy, simon","simon and nancy","nancy and simon","simon nancy","nancy simon","/^(simon( hale)?|nancy( cole)?)[ ,;&+]+(and )?(simon( hale)?|nancy( cole)?)$/"],see:{t:"The four questions",id:"s-the-four-questions"},near:[{k:"ans",v:"paige, jason",html:"These two only opened it, with GET. Look for POST."},{k:"ans",v:"simon",html:"He is one of them. There is a second one."},{k:"ans",v:"nancy",html:"She is one of them. There is a second one."}],hints:["Sending a form has another method than opening a page.","Add <code>method=POST</code> to your search.","<strong>simon, nancy</strong>"],learnHtml:"Paige and Jason looked, and closed the page. Two others filled in the form. From this minute on, their passwords belong to somebody else.",answer:{v:"simon, nancy"},titleHtml:"Opening is not the worst. Two of them have also sent something <strong>to</strong> the page. Who?"},{id:"used",title:"The stranger has tried both passwords at the VPN. One telephone said no, one said yes. At what time did he get in?",type:"answer_submitted",prompt:"hh:mm",accept:["08:19","8:19","08:19:36","2026-11-18 08:19:36","2026-11-18 08:19"],see:{t:"The four questions",id:"s-the-four-questions"},near:[{k:"ans",v:"08:22",html:"That is Nancy. Her telephone said no. Well done, Nancy."},{k:"ans",v:"08:10",html:"That is when Simon typed his password. When was it used?"}],hints:["The address is the same one as before. Another log: the VPN.","<code>index=vpn src=203.0.113.201</code>, Today. There are two lines: one failure, one success.","He got in at <strong>08:19</strong>, as simon."],learnHtml:"Nine minutes after Simon had typed his password, somebody used it. Attackers do not wait, because they know that somebody like Karen may report it.",answer:{v:"08:19"},titleHtml:"The stranger has tried both passwords at the VPN. One telephone said no, one said yes. At what time did he get in?"},{id:"abuse",title:"What did he do with Simon's mailbox? How many mails about a **new bank account** went out to partners?",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"What they do with a mailbox",id:"s-what-they-do-with-a-mailbox"},near:[{k:"ans",v:"6",html:"Count only those with the bank account in the subject."}],hints:["Look at everything that Simon sent after 08:19.","<code>index=mail sender=simon.hale@harbourline.lab</code>, Today. Look at the subject.","<strong>5</strong> mails between 08:41 and 08:43: &quot;New bank account of Harbourline&quot;."],learnHtml:"This is what it was all about. Not Simon, not his mails, but five partners who trust him, and a bank account.",answer:{v:"5"},titleHtml:"What did he do with Simon&#39;s mailbox? How many mails about a <strong>new bank account</strong> went out to partners?"},{id:"case",title:"Make a case, so that nothing gets lost. Add at least these indicators: both domains and the address",type:"simulated_state",condition:"ioccase(203.0.113.201, harbourline-support.example, harbourline-help.example) || ioccase(203.0.113.201, mail.harbourline-support.example, mail.harbourline-help.example)",see:{t:"From one trace to the next",id:"s-from-one-trace-to-the-next"},near:[{k:"if",cond:"case.n > 0",html:"The case is there. Add the two domains and the address as indicators."}],hints:["Page Cases, &quot;New case...&quot;, a title and a severity.","Below &quot;Indicators and people&quot; there is a field. Add <code>harbourline-support.example</code>, <code>harbourline-help.example</code> and <code>203.0.113.201</code>, one after the other.","You may also paste the safe form, <code>harbourline-support[.]example</code>."],learnHtml:"You have collected several traces by now. In a case they are safe, others can use them, and Watchroom shows you to whom they belong.",answer:{steps:["You may also paste the safe form, <code>harbourline-support[.]example</code>."]},titleHtml:"Make a case, so that nothing gets lost. Add at least these indicators: both domains and the address"},{id:"stop",title:"Throw him out. Simon **and** Nancy: their passwords are known to him",detail:"Lock the accounts, or give them a new password and a new second factor",type:"simulated_state",condition:"(off.simon || reset.simon) && (off.nancy || reset.nancy)",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"off.simon || reset.simon",html:"Simon is safe. Nancy refused on her telephone, but he still has her password."},{k:"if",cond:"off.nancy || reset.nancy",html:"Nancy is safe. And Simon? He is the one who is being used right now."}],hints:["In a case or an alert there is the button &quot;Respond...&quot;.","Choose &quot;Lock an account, close its sessions&quot;, or &quot;New password and new second factor&quot;. Target: <code>simon</code>.","The same again for <code>nancy</code>."],learnHtml:"First the accounts. As long as he has them, he can come back from any address in the world, and send the next five mails.",answer:{steps:["The same again for <code>nancy</code>."]},titleHtml:"Throw him out. Simon <strong>and</strong> Nancy: their passwords are known to him",detailHtml:"Lock the accounts, or give them a new password and a new second factor"},{id:"block",title:"Close the door: block the address of the false pages, so that nobody else can type anything there",type:"simulated_state",condition:"blocked.203.0.113.201 || blocked.harbourline-support.example && blocked.harbourline-help.example || blocked.mail.harbourline-support.example && blocked.mail.harbourline-help.example",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"blocked.harbourline-support.example",html:"One of two. Block the second domain as well, or the address."}],hints:["&quot;Respond...&quot;, &quot;Block an address or a domain&quot;.","Both pages lie on the same server. So one address is enough: <code>203.0.113.201</code>.","Block <code>203.0.113.201</code>, or both domains."],learnHtml:"Seven others still have the mail in their mailbox, and not everybody reads warnings. If the page cannot be reached, nothing can be typed.",answer:{steps:["Block <code>203.0.113.201</code>, or both domains."]},titleHtml:"Close the door: block the address of the false pages, so that nobody else can type anything there"},{id:"purge",title:"The mails are still in the mailboxes. Take the mails of **both** senders out",type:"simulated_state",condition:"(purged.harbourline-support.example || purged.helpdesk@harbourline-support.example) && (purged.harbourline-help.example || purged.it-service@harbourline-help.example)",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"purged.harbourline-support.example",html:"The first wave is gone. Now the second domain."},{k:"if",cond:"purged.harbourline-help.example",html:"The second wave is gone. Now the first domain."}],hints:["&quot;Respond...&quot;, &quot;Take mails from a sender out of all mailboxes&quot;.","A whole domain works as target: <code>harbourline-support.example</code>.","Then again with <code>harbourline-help.example</code>."],learnHtml:"A mail that is no longer there cannot be opened on Friday evening. Do not forget the second wave.",answer:{steps:["Then again with <code>harbourline-help.example</code>."]},titleHtml:"The mails are still in the mailboxes. Take the mails of <strong>both</strong> senders out"},{id:"first",title:"Martin asks what must happen first now. Answer him in the **Mailbox**",type:"simulated_state",condition:"mail.martin.reply == partners",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"mail.martin.reply == all",html:"That tells everybody who clicked, and it does not help the partners. Answer again."},{k:"if",cond:"mail.martin.reply == wait",html:"On Friday the money is gone. Answer again."}],hints:["Martin&#39;s mail appears as soon as both accounts are closed.","Who can lose money in the next hour?","&quot;Call the five partners, before they pay to a false account&quot;."],learnHtml:"Inside the house it is quiet again. Outside, five people have a mail from a man they trust, and one of them is about to pay. Think of those who do not know it yet.",answer:{steps:["&quot;Call the five partners, before they pay to a false account&quot;."]},titleHtml:"Martin asks what must happen first now. Answer him in the <strong>Mailbox</strong>"},{id:"thanks",title:"And Karen? She is still waiting for an answer",type:"simulated_state",condition:"mail.karen.reply == thanks",see:{t:"The person who reported",id:"s-the-person-who-reported"},near:[{k:"if",cond:"mail.karen.reply == none",html:"Correct, but cold. Answer once more."},{k:"if",cond:"mail.karen.reply == harsh",html:"She was the only one of nine who wrote at all. Answer once more."}],hints:["Open Karen&#39;s mail and press Reply.","What would you like to read, if you were not sure whether you were bothering somebody?","&quot;Thank her, and say what follows&quot;."],learnHtml:"Without her mail you would have heard of it when the first partner missed his money. Two sentences now decide whether she writes again.",answer:{steps:["&quot;Thank her, and say what follows&quot;."]},titleHtml:"And Karen? She is still waiting for an answer"}],flags:[],quiz:[{id:"q1",prompt:"The false mail passed SPF, DKIM and DMARC. What does that prove?",options:["That the links in it were checked and are not dangerous","That the mail server is broken","That the mail is genuine","That it really came from the domain in the address"],correct:3,explanation:'The attacker has bought his own domain, and set it up well. The checks say "this is really harbourline-support.example". They do not say that this is Harbourline.',promptHtml:"The false mail passed SPF, DKIM and DMARC. What does that prove?",optionsHtml:["That the links in it were checked and are not dangerous","That the mail server is broken","That the mail is genuine","That it really came from the domain in the address"],explHtml:"The attacker has bought his own domain, and set it up well. The checks say &quot;this is really harbourline-support.example&quot;. They do not say that this is Harbourline."},{id:"q2",prompt:"Which log shows that somebody has not only opened the page, but also sent something?",options:["The web proxy, by the method POST","The firewall, by the colour","The mail gateway, by the subject","The DNS log, by the name"],correct:0,explanation:"GET fetches a page, POST sends a form. What was in it, the log does not say. So treat the password as known.",promptHtml:"Which log shows that somebody has not only opened the page, but also sent something?",optionsHtml:["The web proxy, by the method POST","The firewall, by the colour","The mail gateway, by the subject","The DNS log, by the name"],explHtml:"GET fetches a page, POST sends a form. What was in it, the log does not say. So treat the password as known."},{id:"q3",prompt:"Why do you search for the address of the sender, and not only for the domain?",options:["Domains are not written into logs","He uses several domains on one server","The address is always the same for all attackers in the world","Addresses are shorter"],correct:1,explanation:"From one trace to the next: this is called pivoting. Here it brought to light four more mails, and one more person who had clicked.",promptHtml:"Why do you search for the address of the sender, and not only for the domain?",optionsHtml:["Domains are not written into logs","He uses several domains on one server","The address is always the same for all attackers in the world","Addresses are shorter"],explHtml:"From one trace to the next: this is called pivoting. Here it brought to light four more mails, and one more person who had clicked."},{id:"q4",prompt:"Nancy refused the second factor. Why does she get a new password all the same?",options:["It is not needed","Because he still has her password","As a punishment for typing it","Because all users get a new one after every phishing mail"],correct:1,explanation:"The telephone stopped him once. The password is still his, and perhaps she uses the same one somewhere else.",promptHtml:"Nancy refused the second factor. Why does she get a new password all the same?",optionsHtml:["It is not needed","Because he still has her password","As a punishment for typing it","Because all users get a new one after every phishing mail"],explHtml:"The telephone stopped him once. The password is still his, and perhaps she uses the same one somewhere else."},{id:"q5",prompt:"What helps most so that the next report comes in two minutes instead of eight?",options:["Fewer mails","A list of the people who clicked, on the wall","A quick, friendly answer to everybody who reports","A longer password"],correct:2,explanation:"People report again if it was worth it. Whoever is laughed at or gets no answer deletes the next mail silently.",promptHtml:"What helps most so that the next report comes in two minutes instead of eight?",optionsHtml:["Fewer mails","A list of the people who clicked, on the wall","A quick, friendly answer to everybody who reports","A longer password"],explHtml:"People report again if it was worth it. Whoever is laughed at or gets no answer deletes the next mail silently."}],groups:[{title:"One mail",checks:["link","got","twin"]},{title:"Four people",checks:["click","typed","used","abuse"]},{title:"Stop it",checks:["case","stop","block","purge"]},{title:"People",checks:["first","thanks"]}],walk:`<ol>
<li>In the Mailbox, open &quot;Your mailbox is almost full&quot; and look at the target of the link. Or <code>grep href ~/mail/sample.eml</code>.</li>
<li><code>index=mail sender=*harbourline-support.example</code>, time range Today. Look at <code>action</code>.</li>
<li><code>index=mail src=203.0.113.201</code>, field <code>sender</code>.</li>
<li><code>sourcetype=proxy:web domain=mail.harbourline-*.example</code>, field <code>user</code>.</li>
<li>Add <code>method=POST</code>.</li>
<li><code>index=vpn src=203.0.113.201</code>.</li>
<li><code>index=mail sender=simon.hale@harbourline.lab</code>, after 08:19.</li>
<li>Cases, &quot;New case...&quot;. Under &quot;Indicators and people&quot; add one after the other.</li>
<li>In the case: &quot;Respond...&quot;, &quot;Lock an account&quot; or &quot;New password and new second factor&quot;.</li>
<li>&quot;Respond...&quot;, &quot;Block an address or a domain&quot;.</li>
<li>&quot;Respond...&quot;, &quot;Take mails from a sender out of all mailboxes&quot;. A domain is enough.</li>
<li>Martin&#39;s mail comes when the accounts are closed.</li>
<li>Answer Karen.</li>
</ol>
`,lessonHtml:`<p>Every working day, somebody forwards a mail to the SOC and asks: &quot;Is this real?&quot; It is the most common report of all, and one of the most valuable. For behind one report there are nearly always ten people who got the same mail and said nothing, and one who has typed a password.</p>
<p>How to recognise such a mail is in module 19, lab 5. Here you learn what a SOC does <strong>with the report</strong>.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to take a mail apart without touching it</li>
<li>The four questions: who got it, who clicked, who typed, what happened then</li>
<li>How to go from one trace to the next</li>
<li>What to stop first, and whom to call</li>
</ul>
<h2 id="s-take-it-apart">Take it apart</h2>
<p>Look, do not click. You need:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Trace</th>
<th>Where</th>
</tr>
</thead>
<tbody><tr>
<td>Sender, domain</td>
<td>In the details, or <code>From:</code> in the source</td>
</tr>
<tr>
<td>Address of the sending server</td>
<td><code>Received:</code> in the source</td>
</tr>
<tr>
<td>Real target of the link</td>
<td>Hover, or <code>href=&quot;...&quot;</code> in the source</td>
</tr>
<tr>
<td>Subject</td>
<td>To find the same mail in other mailboxes</td>
</tr>
<tr>
<td>Attachment</td>
<td>Its name and its hash, never by opening it</td>
</tr>
</tbody></table></div>
<p><strong>The text of a link is only paint.</strong> It may say <code>mail.harbourline.lab</code> and lead to <code>mail.harbourline-support.example</code>. The domain is read from the right: <code>harbourline-support.example</code> is what somebody has bought, everything in front of it is free.</p>
<p><strong>SPF, DKIM and DMARC say &quot;pass&quot;.</strong> That only proves that the mail really comes from <code>harbourline-support.example</code>. Anybody can buy a domain and set it up correctly. &quot;Real sender&quot; does not mean &quot;honest sender&quot;.</p>
<p>If you must open a page, do it in a <strong>sandbox</strong>: a separate computer that can be thrown away. And remember that the attacker can see your visit.</p>
<h3 id="s-writing-it-safely">Writing it safely</h3>
<p>In notes and chats, write such names so that nobody can click on them by mistake: <code>hxxps://mail.harbourline-support[.]example</code>. This is called <strong>defanging</strong>. Watchroom understands both forms.</p>
<h2 id="s-the-four-questions">The four questions</h2>
<pre><code>got it  &gt;  opened it  &gt;  typed something  &gt;  account used
</code></pre>
<p>Each step has its own log. Each time, the number becomes smaller, and the matter becomes more urgent.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Log</th>
<th>Search</th>
</tr>
</thead>
<tbody><tr>
<td>Who <strong>got</strong> it?</td>
<td>Mail gateway</td>
<td><code>index=mail sender=*evil.example action=delivered</code></td>
</tr>
<tr>
<td>Who <strong>opened</strong> the page?</td>
<td>Web proxy</td>
<td><code>sourcetype=proxy:web domain=mail.evil.example</code></td>
</tr>
<tr>
<td>Who <strong>typed</strong> something?</td>
<td>Web proxy</td>
<td><code>... method=POST</code></td>
</tr>
<tr>
<td>Was the account <strong>used</strong>?</td>
<td>VPN, sign-ins</td>
<td><code>index=vpn src=...</code> or <code>user=...</code></td>
</tr>
<tr>
<td>What did he <strong>do</strong> then?</td>
<td>Mail, files</td>
<td><code>sender=...</code>, time after the sign-in</td>
</tr>
</tbody></table></div>
<ul>
<li><strong>GET</strong> fetches a page. <strong>POST</strong> sends a form. The log does not say what was in it. So assume that it was the password.</li>
<li><code>delivered</code> means that it was in the mailbox. <code>quarantined</code> means that the gateway has held it back.</li>
</ul>
<h3 id="s-from-one-trace-to-the-next">From one trace to the next</h3>
<p>The attacker changes the subject and the domain in the second wave. His server often stays the same. So search for the <strong>address</strong> as well: <code>src=203.0.113.201</code>, in all logs. Every new trace that you find is searched again. This is called <strong>pivoting</strong>, and you stop when nothing new appears.</p>
<h2 id="s-what-they-do-with-a-mailbox">What they do with a mailbox</h2>
<p>A stolen mailbox of a real person is worth more than any false address. Three things are typical:</p>
<ul>
<li>A mail to <strong>customers and partners</strong>: &quot;We have a new bank account.&quot; This is <strong>business email compromise</strong>, and it costs companies more money than ransomware in many years.</li>
<li>A mail to <strong>colleagues</strong>, from the inside. They trust it.</li>
<li>A <strong>rule</strong> in the mailbox, which hides the answers.</li>
</ul>
<p>So always look at what left the mailbox after the sign-in.</p>
<h2 id="s-the-right-order">The right order</h2>
<ol>
<li><strong>The account.</strong> Lock it, or give a new password <strong>and</strong> a new second factor. Both close all sessions. Also for people whose telephone said no: the password is known.</li>
<li><strong>The door.</strong> Block the domain and the address, so that nobody else can type.</li>
<li><strong>The mails.</strong> Take them out of all mailboxes, both waves.</li>
<li><strong>The people outside.</strong> Partners who got a false bank account must hear it <strong>now</strong>, by telephone, on a number from your own files. Not by mail: the attacker may read along.</li>
<li><strong>The report</strong>, the lesson learned, a rule for the next time.</li>
</ol>
<p>Steps 1 to 4 belong together and are done within an hour. Money that has left the bank is hard to get back after a day.</p>
<h2 id="s-the-person-who-reported">The person who reported</h2>
<p>Answer <strong>always</strong>, quickly, and with a thank you. Say what it was, and what happened because of the report. Never ask why it took so long, and never name the people who clicked. A company in which people report within minutes has a better alarm system than any you can buy.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.ncsc.gov.uk/guidance/phishing" target="_blank" rel="noopener noreferrer">Phishing attacks: defending your organisation, NCSC UK</a></li>
<li><a href="https://attack.mitre.org/techniques/T1566/002/" target="_blank" rel="noopener noreferrer">ATT&amp;CK T1566.002, Spearphishing Link</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/177/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-177r1, Trustworthy Email</a>: what SPF, DKIM and DMARC can do, and what not</li>
<li><a href="https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-frauds-and-scams/business-email-compromise" target="_blank" rel="noopener noreferrer">Business Email Compromise, FBI</a></li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"09-password-attack",title:"The loud one and the quiet one",summary:"Six hundred wrong passwords in one hour, and nothing happened. Seventy-one wrong passwords in one evening, and somebody is inside. Learn to tell brute force from password spraying, and follow a stolen password through the house.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["brute force","password spraying","authentication logs","vpn","mfa","account lockout","thresholds"],objectives:["Recognise brute force and password spraying in the logs","Read the reasons of failed sign-ins","Find the one attempt that worked","Follow the stolen account and stop it"],standards:{mitre_attack:["T1110.001","T1110.003","T1078","T1021"],nist:["SP 800-63B-4","CSF 2.0 DE.AE"],cis:["Control 5","Control 6","Control 8.12"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc"],apps:["watchroom","terminal","guide"],open:["watchroom"],banner:"The same search works here:  wsearch 'index=vpn action=failure | stats count by src'",notify:{title:"Three alerts about passwords",body:"Jack: A computer in the internet has tried 640 passwords on web01. That must be the big one! The other two can wait, I think.",icon:"watchroom"},soc:{page:"alerts",range:"-24h",stories:["spray"],whois:[{value:"203.0.113.77",text:"A computer that tries passwords everywhere in the internet, day and night. Thousands of reports."},{value:"203.0.113.140",text:"A rented server in the Netherlands. First seen two days ago."},{value:"198.51.100.44",text:"A rented server in Romania. Nothing is known about it."},{value:"judy",text:"Tuesday, 17 November, 15:10, ticket HL-221: Judy has a new telephone. The second factor on the old one was removed. The new one is still to be set up."}],alerts:[{id:"A-2201",at:"2026-11-17 02:01",title:"Many wrong passwords from the internet",sev:"high",rule:"Many wrong passwords from the internet",host:"web01",src:"203.0.113.77",text:"640 wrong passwords for ssh on web01 within 43 minutes, for the names root, admin and test.",q:"host=web01 src=203.0.113.77 app=sshd",r0:"2026-11-17 01:55",r1:"2026-11-17 03:00",truth:"tp",why:{tp:"Agreed. A real attack, and not one success. Noise. The door should be closed for the internet all the same, I will tell Owen.",bp:"Nobody expected this, and it was no test. It is a real attack, only without success.",fp:"The rule is right, these were attempts."}},{id:"A-2202",at:"2026-11-17 22:44",title:"Sign-in from another country",sev:"high",rule:"Sign-in from another country",user:"judy",src:"203.0.113.140",text:"`judy` signed in to the VPN from the Netherlands (NL). All her earlier sign-ins came from Great Britain.",q:"index=vpn user=judy",r0:"2026-11-17 00:00",r1:"2026-11-18 00:00",truth:"tp",why:{tp:"Agreed. Somebody has found her password by trying one after the other, with everybody.",bp:"Judy worked from home until five, from her own address in Great Britain. Look at the other events from this address.",fp:"The sign-in is real. Who was it?"}},{id:"A-2203",at:"2026-11-17 23:18",title:"An administrator account was locked",sev:"medium",rule:"An administrator account was locked",host:"dc01",user:"adm-owen",src:"10.20.9.144",text:"`adm-owen` was locked after five wrong passwords. They came from the VPN address 10.20.9.144.",q:"user=adm-owen sourcetype=win:security",r0:"2026-11-17 23:00",r1:"2026-11-18 00:00",truth:"tp",why:{tp:"Agreed. This was not Owen, but the visitor with Judy's account.",bp:"Was it Owen himself? Look up who had this VPN address at that time.",fp:"The account was really locked. By whom?"}}]}},checks:[{id:"loud",title:"Begin with the loud one, A-2201. How many times was a wrong password tried on `web01` from `203.0.113.77`, on 17 November between 02:00 and 03:00?",type:"answer_submitted",prompt:"Number",accept:["640"],see:{t:"Three ways to guess",id:"s-three-ways-to-guess"},near:[{k:"ans",v:"654",html:"That is the whole day. The task asks for the hour from 02:00 to 03:00."}],hints:["&quot;Look at the events&quot; in the alert, or search yourself.","<code>host=web01 src=203.0.113.77 action=failure</code>, from 2026-11-17 02:00 to 03:00.","<strong>640</strong>"],learnHtml:"One every four seconds, for root, admin and test. This is a hammer. It makes the most noise of the night, and your colleague thinks that it must be the most important thing.",answer:{v:"640"},titleHtml:"Begin with the loud one, A-2201. How many times was a wrong password tried on <code>web01</code> from <code>203.0.113.77</code>, on 17 November between 02:00 and 03:00?"},{id:"worked",title:"The only question that counts: how many times did **this address** get in, anywhere, in the last 7 days?",type:"answer_submitted",prompt:"Number",accept:["0","zero","none"],see:{t:"The first success",id:"s-the-first-success"},near:[{k:"ans",v:"640",html:"These are the failures. Search for <code>action=success</code>."}],hints:["No index this time. You want to know about every door of the house.","<code>src=203.0.113.77 action=success</code>, last 7 days.","Not one event: <strong>0</strong>. A loud evening, and a closed door."],learnHtml:"Before you spend an hour on the hammer, ask whether the door is still closed. This one search tells you how much time the attack deserves.",answer:{v:"0"},titleHtml:"The only question that counts: how many times did <strong>this address</strong> get in, anywhere, in the last 7 days?"},{id:"quiet",title:"Now the VPN, the last 24 hours. Make a table with one row per address (`src`), the number of failures, and how many **different users** each one tried",type:"simulated_state",condition:"found(203.0.113.140, 24)",see:{t:"Which table shows what?",id:"s-which-table-shows-what"},near:[{k:"if",cond:"cols(src, count)",html:"You have the attempts. Add the number of different users: <code>dc(user) as users</code>."},{k:"if",cond:"cols(user, count)",html:"That is the view per user, and it shows nothing special. Turn it around: <code>by src</code>."}],hints:["You need <code>stats</code> with two numbers: <code>count</code> and <code>dc(user)</code>, and <code>by src</code>.","<code>index=vpn action=failure | stats count dc(user) as users by src | sort -users</code>, Last 24 hours.","The first row should say 203.0.113.140, 71, 24."],learnHtml:"Turn the table around. Nobody has more than three mistakes, so per user everything looks fine. Per address, one of them stands out at once.",answer:{steps:["The first row should say 203.0.113.140, 71, 24."]},titleHtml:"Now the VPN, the last 24 hours. Make a table with one row per address (<code>src</code>), the number of failures, and how many <strong>different users</strong> each one tried"},{id:"tries",title:"This address was patient. How many times did it try **each** user?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Three ways to guess",id:"s-three-ways-to-guess"},near:[{k:"ans",v:"24",html:"That is the number of users. How many attempts has each one?"},{k:"ans",v:"72",html:"That is all together. Divide it by 24 users."}],hints:["Now only this address: <code>index=vpn src=203.0.113.140</code>.","Count by user: <code>| stats count by user</code>.","Every user has <strong>3</strong>."],learnHtml:"Three keys for each door, that is all. Compare it with the hammer: 640 tries for three names there, 72 tries for 24 names here.",answer:{v:"3"},titleHtml:"This address was patient. How many times did it try <strong>each</strong> user?"},{id:"gap",title:'Why was there no alert "Several wrong passwords for one account"? That rule wants 4 within 10 minutes. How many minutes lie between two attempts for the same user?',type:"answer_submitted",prompt:"Minutes",accept:["30","thirty","30 minutes"],see:{t:"Three ways to guess",id:"s-three-ways-to-guess"},near:[{k:"ans",v:"19",html:"That is the time in seconds between two different users. The task asks about the same user."},{k:"ans",v:"60",html:"That is from the first to the last. Between them there is one more."}],hints:["Look at the times of one single user, for example mary.","<code>index=vpn src=203.0.113.140 user=mary</code>: 21:40, 22:10, 22:40.","<strong>30</strong> minutes."],learnHtml:"The rule counts four mistakes in ten minutes. He makes one in half an hour. Whoever knows the limits stays below them, and a limit is easy to guess.",answer:{v:"30"},titleHtml:"Why was there no alert &quot;Several wrong passwords for one account&quot;? That rule wants 4 within 10 minutes. How many minutes lie between two attempts for the same user?"},{id:"hit",title:"72 attempts, 71 failures. For which user did the password fit?",type:"answer_submitted",prompt:"User",accept:["judy","judy marsh"],see:{t:"The first success",id:"s-the-first-success"},near:[{k:"ans",v:"adm-owen",html:"That comes later, from inside. Who opened the front door?"}],hints:["The same address, but <code>action=success</code>.","<code>index=vpn src=203.0.113.140 action=success</code>","It was <strong>judy</strong>, at 22:44, in the third round."],learnHtml:"Here it is, the event of the evening. It looks like all the others in the row, only one word is different.",answer:{v:"judy"},titleHtml:"72 attempts, 71 failures. For which user did the password fit?"},{id:"mfa",title:"Every sign-in from outside needs a second factor. What does the log say about the second factor in this one?",detail:"Field `mfa`. Then click on the name of the user in the alert: Watchroom knows why",type:"answer_submitted",prompt:"...",accept:["not set up"],see:{t:'Second factor: "not set up"',id:"s-second-factor-not-set-up"},near:[{k:"ans",v:"not reached",html:"These are the failures: without the right password, nobody asks for a second factor."},{k:"ans",v:"approved",html:"That was in the morning, with the old telephone. Look at the event at 22:44."}],hints:["Open the event, and look at the field <code>mfa</code>.","In A-2202, click on <code>judy</code>: a new telephone, and the second factor is still to be set up.","The log says <strong>not set up</strong>."],learnHtml:"The company was sure that everybody has a second factor. On Tuesday afternoon, this was wrong for one person. Seven hours later, somebody tried the handle.",answer:{v:"not set up"},titleHtml:"Every sign-in from outside needs a second factor. What does the log say about the second factor in this one?",detailHtml:"Field <code>mfa</code>. Then click on the name of the user in the alert: Watchroom knows why"},{id:"later",title:"28 minutes later, Judy's account signed in to the VPN once more, from another address. Which one?",type:"answer_submitted",prompt:"Address",accept:["198.51.100.44"],see:{t:"Moving on",id:"s-moving-on"},near:[{k:"ans",v:"203.0.113.140",html:"That was at 22:44. There is a later one."},{k:"ans",v:"192.0.2.108",html:"That is her home, in the morning."}],hints:["All VPN events of Judy, on Tuesday evening.","<code>index=vpn user=judy</code>, Last 24 hours. The newest one is at 23:12.","It came from <strong>198.51.100.44</strong>, in Romania."],learnHtml:"The one who finds the password and the one who uses it are often two different people. Access is traded like any other goods.",answer:{v:"198.51.100.44"},titleHtml:"28 minutes later, Judy&#39;s account signed in to the VPN once more, from another address. Which one?"},{id:"inside",title:"The VPN gave this visitor an address of the house (`assigned`). Which administrator account did he attack from there?",type:"answer_submitted",prompt:"Account",accept:["adm-owen"],see:{t:"Moving on",id:"s-moving-on"},near:[{k:"ans",v:"ops",html:"Also true, three times on fin01. The task asks for the Windows administrator account."},{k:"ans",v:"judy",html:"That is the account he has already. Which one does he want?"}],hints:["In the event at 23:12, the field <code>assigned</code> says 10.20.9.144.","Search for <code>src=10.20.9.144</code>, without an index, and look at the field <code>user</code>.","He attacked <strong>adm-owen</strong>, the administrator account of Owen Clarke. And then he knocked at fin01 as well."],learnHtml:"From now on he has an address of the house, and the firewall treats him like a colleague. For you, this address is the thread that you follow.",answer:{v:"adm-owen"},titleHtml:"The VPN gave this visitor an address of the house (<code>assigned</code>). Which administrator account did he attack from there?"},{id:"code",title:'Look at the last failure of this account. Its `Status` is not the same as that of the others. Which code says "the account is locked"?',type:"answer_submitted",prompt:"0xC0000...",accept:["0xC0000234","c0000234"],see:{t:"Reading a failed sign-in",id:"s-reading-a-failed-sign-in"},near:[{k:"ans",v:"0xC000006D",html:"That stands in the first five: name or password wrong. Look at the last one."},{k:"ans",v:"4740",html:"That is the number of the event &quot;account locked&quot;. The task asks for the Status in the failure."}],hints:["Search <code>src=10.20.9.144 user=adm-owen EventID=4625</code>, and open the newest one.","The table in the lesson explains the codes. Compare the field <code>Status</code>.","<strong>0xC0000234</strong> means: the account is locked."],learnHtml:"Good news in a dull code: after five mistakes, the account was locked, and he had to stop. Locking is a clumsy defence, but here it has bought you a night.",answer:{v:"0xC0000234"},titleHtml:"Look at the last failure of this account. Its <code>Status</code> is not the same as that of the others. Which code says &quot;the account is locked&quot;?"},{id:"stop",title:"Lock Judy's account",type:"simulated_state",condition:"off.judy || reset.judy",see:{t:"What to do",id:"s-what-to-do"},near:[{k:"if",cond:"off.adm-owen",html:"That one is locked already, and Owen needs it this morning. Lock <code>judy</code>."}],hints:["&quot;Respond...&quot; in the alert A-2202.","&quot;Lock an account, close its sessions&quot;, target <code>judy</code>.","&quot;New password and new second factor&quot; is right as well."],learnHtml:"He has had ten hours. Locking closes the account and all of its sessions. Judy can work again as soon as she has a new password and a second factor that is really set up.",answer:{steps:["&quot;New password and new second factor&quot; is right as well."]},titleHtml:"Lock Judy&#39;s account"},{id:"case",title:"Close all three alerts with a reason, and put the two that belong together into one case",type:"simulated_state",condition:"closedok(A-2201, A-2202, A-2203) && incase(A-2202, A-2203)",see:{t:"The first success",id:"s-the-first-success"},near:[{k:"if",cond:"closedok(A-2201, A-2202, A-2203)",html:"All closed. Now put A-2202 and A-2203 into one case. That works with closed alerts, too."},{k:"if",cond:"al.A-2201.slip || al.A-2202.slip || al.A-2203.slip",html:"Daniel has sent one back. Look at the red text in it."}],hints:["What links A-2202 and A-2203? The address 10.20.9.144 belonged to Judy&#39;s session.","All three are true positives. Only the loud one had no success.","Close each with &quot;True positive&quot; and a sentence. Then put A-2202 into a new case, and A-2203 into the same one."],learnHtml:"Three alerts, two stories. The loud one stands alone. The other two are the first and the second chapter of the same visit.",answer:{steps:["Close each with &quot;True positive&quot; and a sentence.","Then put A-2202 into a new case, and A-2203 into the same one."]},titleHtml:"Close all three alerts with a reason, and put the two that belong together into one case"},{id:"find",title:"Write a search that would have found the quiet one: of the last 24 hours, only addresses with failures for **10 or more** different users. Save it",type:"simulated_state",condition:"count(1) && found(203.0.113.140, 24) && savedLike(/dc\\(\\s*user\\s*\\)/)",see:{t:"Which table shows what?",id:"s-which-table-shows-what"},near:[{k:"if",cond:"count(1) && found(203.0.113.140, 24)",html:"The search is right. Save it now."},{k:"if",cond:"saved.n > 0",html:"The saved search needs <code>dc(user)</code>, and the last result must have only one row."}],hints:["Take the table with <code>dc(user) as users</code> again. <code>where</code> keeps only some of its rows.","<code>index=vpn action=failure | stats count dc(user) as users by src | where users&gt;=10</code>, Last 24 hours. One row should be left.","Then &quot;Save as...&quot;, &quot;Saved search&quot;, with a name such as <code>One address, many users</code>."],learnHtml:"Next time, you do not want to find this by chance. A search with a limit is already half a rule. In lab 12 you will turn it into a real one.",answer:{steps:["Then &quot;Save as...&quot;, &quot;Saved search&quot;, with a name such as <code>One address, many users</code>."]},titleHtml:"Write a search that would have found the quiet one: of the last 24 hours, only addresses with failures for <strong>10 or more</strong> different users. Save it"}],flags:[],quiz:[{id:"q1",prompt:"One address, one name, 640 passwords in an hour. What is that?",options:["Password spraying","Brute force","A forgotten password","Phishing"],correct:1,explanation:"Many passwords for one or a few names. It is loud, and easy to see and to slow down with a limit.",promptHtml:"One address, one name, 640 passwords in an hour. What is that?",optionsHtml:["Password spraying","Brute force","A forgotten password","Phishing"],explHtml:"Many passwords for one or a few names. It is loud, and easy to see and to slow down with a limit."},{id:"q2",prompt:"Why does an attacker try only one password for each user, and then wait half an hour?",options:["The VPN allows only one attempt in each half hour","His computer is slow","So that no account is locked","He is polite"],correct:2,explanation:"With 24 names, one common password fits surprisingly often. And each single account shows only one or two mistakes, like every morning.",promptHtml:"Why does an attacker try only one password for each user, and then wait half an hour?",optionsHtml:["The VPN allows only one attempt in each half hour","His computer is slow","So that no account is locked","He is polite"],explHtml:"With 24 names, one common password fits surprisingly often. And each single account shows only one or two mistakes, like every morning."},{id:"q3",prompt:"Which table shows password spraying best?",options:["Failures per hour","Failures per user","Different users per address","Successes per country"],correct:2,explanation:"`stats dc(user) by src`. For each single user everything looks normal. Only the view from the address shows the pattern.",promptHtml:"Which table shows password spraying best?",optionsHtml:["Failures per hour","Failures per user","Different users per address","Successes per country"],explHtml:"<code>stats dc(user) by src</code>. For each single user everything looks normal. Only the view from the address shows the pattern."},{id:"q4",prompt:"After many failures you see one success from the same address. What does this mean?",options:["It was the user himself, who has finally remembered it","The log is wrong","Look at once: perhaps he is in","The attacker has given up"],correct:2,explanation:"Failures are noise. The first success after them is the event of the evening. Always ask for it.",promptHtml:"After many failures you see one success from the same address. What does this mean?",optionsHtml:["It was the user himself, who has finally remembered it","The log is wrong","Look at once: perhaps he is in","The attacker has given up"],explHtml:"Failures are noise. The first success after them is the event of the evening. Always ask for it."},{id:"q5",prompt:"What would have stopped this attack, although the password was right?",options:["A longer user name","Changing the password every month","A second factor that is really set up","A rule against 640 attempts"],correct:2,explanation:"The password alone would not have been enough. Accounts in between, with a new telephone or on their first day, are the gap that attackers look for.",promptHtml:"What would have stopped this attack, although the password was right?",optionsHtml:["A longer user name","Changing the password every month","A second factor that is really set up","A rule against 640 attempts"],explHtml:"The password alone would not have been enough. Accounts in between, with a new telephone or on their first day, are the gap that attackers look for."}],groups:[{title:"The loud one",checks:["loud","worked"]},{title:"The quiet one",checks:["quiet","tries","gap","hit","mfa"]},{title:"Inside",checks:["later","inside","code"]},{title:"Stop and learn",checks:["stop","case","find"]}],walk:`<ol>
<li>Open A-2201, &quot;Look at the events&quot;. Count the failures.</li>
<li><code>src=203.0.113.77 action=success</code>, last 7 days, without any index.</li>
<li><code>index=vpn action=failure | stats count dc(user) as users by src | sort -users</code>.</li>
<li><code>index=vpn src=203.0.113.140 | stats count by user</code>.</li>
<li>Look at the times of one user.</li>
<li>Add <code>action=success</code>.</li>
<li>The field <code>mfa</code> in this event. In the alert A-2202, click on <code>judy</code>.</li>
<li><code>index=vpn user=judy</code>, after 23:00.</li>
<li><code>src=10.20.9.144</code>, look at the fields <code>user</code> and <code>host</code>.</li>
<li>Open the last event 4625 of this account.</li>
<li>&quot;Respond...&quot;, &quot;Lock an account&quot;.</li>
<li>For each alert: verdict and one sentence. A-2202 and A-2203 are one story.</li>
<li>The table from step 3, with <code>| where users&gt;=10</code>. Then &quot;Save as...&quot;, &quot;Saved search&quot;.</li>
</ol>
`,lessonHtml:`<p>Somebody tries passwords at your door every day. Most of it is noise from machines that try the whole internet. You cannot look at everything. So you need to know which attack is only loud, and which one is dangerous.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The difference between brute force and password spraying</li>
<li>What the codes of a failed sign-in say</li>
<li>To ask for the first success after many failures</li>
<li>How a stolen password moves on inside</li>
<li>Why a limit per account is not enough</li>
</ul>
<h2 id="s-three-ways-to-guess">Three ways to guess</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Brute force</th>
<th>Password spraying</th>
<th>Stuffing</th>
</tr>
</thead>
<tbody><tr>
<td>Names</td>
<td>One or a few</td>
<td>Many</td>
<td>Many</td>
</tr>
<tr>
<td>Passwords</td>
<td>Very many for each name</td>
<td>One or two for all</td>
<td>One for each name, from stolen lists</td>
</tr>
<tr>
<td>Speed</td>
<td>Fast</td>
<td>Slow, with pauses</td>
<td>Often from many addresses</td>
</tr>
<tr>
<td>Looks like</td>
<td>A hammer on one door</td>
<td>One key, tried on every door</td>
<td>Somebody with a bunch of real keys</td>
</tr>
<tr>
<td>Stopped by</td>
<td>Limit per account, locking</td>
<td>Limit per <strong>address</strong>, a second factor</td>
<td>A second factor, new passwords</td>
</tr>
</tbody></table></div>
<p><strong>Password spraying</strong> works because in every company somebody has <code>Autumn2026!</code>. With 24 names, one try is enough surprisingly often. And because each account sees only one mistake every half hour, no account is locked and no simple alert appears.</p>
<h3 id="s-which-table-shows-what">Which table shows what?</h3>
<pre><code>index=vpn action=failure | stats count by user                     finds brute force
index=vpn action=failure | stats count dc(user) as users by src    finds spraying
</code></pre>
<p>Look at a picture of the same evening from both sides. By user: everybody has three mistakes, like on a Monday. By address: one address knows 24 names. <strong>Turn the table around</strong> when you find nothing.</p>
<p>If the attacker uses many addresses, look at a third side: how many different users failed in the last hour, all together? On a normal evening it is two. Suddenly it is thirty.</p>
<h2 id="s-reading-a-failed-sign-in">Reading a failed sign-in</h2>
<p>Windows writes event <strong>4625</strong> for a failure and <strong>4624</strong> for a success. In the failure there are two codes, <code>Status</code> and <code>SubStatus</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>0xC000006D</code></td>
<td>Name or password was wrong</td>
</tr>
<tr>
<td><code>0xC000006A</code></td>
<td>The name exists, the password is wrong</td>
</tr>
<tr>
<td><code>0xC0000064</code></td>
<td>There is no such name</td>
</tr>
<tr>
<td><code>0xC0000234</code></td>
<td>The account is locked</td>
</tr>
<tr>
<td><code>0xC0000072</code></td>
<td>The account is switched off</td>
</tr>
<tr>
<td><code>0xC0000071</code></td>
<td>The password has expired</td>
</tr>
</tbody></table></div>
<p>Many <code>0xC0000064</code> in a row: somebody is guessing names. Event <strong>4740</strong> says that an account was locked, and by which computer. More about Windows events is in module 4, lab 9.</p>
<p>On Linux, <code>sshd</code> writes <code>Failed password for root</code> when the name exists, and <code>Failed password for invalid user admin</code> when it does not.</p>
<h2 id="s-the-first-success">The first success</h2>
<p>Failures are noise. The question that counts is always the same:</p>
<blockquote>
<p>Did the same address, or the same user, get in <strong>afterwards</strong>?</p>
</blockquote>
<pre><code>src=203.0.113.140 action=success
</code></pre>
<p>640 failures and no success is a loud evening and a closed door. 71 failures and <strong>one</strong> success is an incident.</p>
<p>If you find a success, ask: with a second factor? From where does this person normally come? What did the account do next?</p>
<h3 id="s-second-factor-not-set-up">Second factor: &quot;not set up&quot;</h3>
<p>A company may say &quot;everybody has a second factor&quot;, and be wrong. There is always somebody in between: a new telephone, the first day, a service account, an old exception. Attackers find these gaps because they try everybody. So search for them yourself, before they do. In a VPN or cloud log, look for successful sign-ins <strong>without</strong> a second factor.</p>
<h2 id="s-moving-on">Moving on</h2>
<p>A stolen password is only the first step. What comes next is similar every time:</p>
<ol>
<li>Sign in once, from a new address, often hours later, or sold to somebody else</li>
<li>Look around: which servers, which groups?</li>
<li>Try to become administrator, with guessed passwords or with other tricks</li>
<li>Reach the server with the money or the data</li>
</ol>
<p>In the log you follow him by the address that he has <strong>now</strong>. At Harbourline, a laptop of the company keeps its office address also through the VPN. A device that the VPN does not know gets one from 10.20.9.x, and the log shows it in the field <code>assigned</code>. Many companies give every VPN user such an address. From there on, search for this address:</p>
<pre><code>index=vpn user=judy                       assigned=10.20.9.144
src=10.20.9.144                           everything that he does inside
</code></pre>
<p>And give yourself a limit in time: 10.20.9.144 may belong to somebody else tomorrow.</p>
<h2 id="s-what-to-do">What to do</h2>
<ul>
<li><strong>Account</strong>: lock it, end its sessions, new password, set up the second factor.</li>
<li><strong>All others</strong> that were tried with the same password: did it fit anywhere else? Not only at the VPN, also at the mail.</li>
<li><strong>Limits</strong>: per account <strong>and</strong> per address. Careful with locking: with it, an attacker can lock out the whole company on purpose.</li>
<li><strong>Common passwords</strong> forbidden: NIST recommends comparing new passwords with a list of known bad ones, instead of forcing a change every month.</li>
<li><strong>ssh from the internet</strong>: only with keys, or not reachable at all.</li>
<li><strong>A rule</strong>: &quot;10 or more different users from one address within an hour&quot;. You will write it in lab 12.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/techniques/T1110/003/" target="_blank" rel="noopener noreferrer">ATT&amp;CK T1110.003, Password Spraying</a></li>
<li><a href="https://pages.nist.gov/800-63-4/sp800-63b.html" target="_blank" rel="noopener noreferrer">NIST SP 800-63B, Authentication and Authenticator Management</a></li>
<li><a href="https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625" target="_blank" rel="noopener noreferrer">4625(F): An account failed to log on, Microsoft</a>: all codes</li>
<li><a href="https://www.ncsc.gov.uk/collection/passwords/updating-your-approach" target="_blank" rel="noopener noreferrer">Password guidance: simplifying your approach, NCSC UK</a></li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"10-suspicious-program",title:"Who started whom?",summary:"The word processor at the reception has started a hidden program. Read the family tree of the processes, find out what it does and where else it is, and clean two computers in the right order.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["edr","process tree","powershell","persistence","beacon","isolation","containment"],objectives:["Read a process tree","Decode a hidden command without running it","Find persistence, connections and other infected computers","Isolate, save evidence and clean in the right order"],standards:{mitre_attack:["T1204.002","T1059.001","T1027","T1053.005","T1071.001","T1087.002"],nist:["SP 800-61r3","SP 800-83r1"],cis:["Control 10","Control 13.7"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc"],apps:["bulkhead","watchroom","terminal","guide"],open:["bulkhead"],banner:"The hidden part of the command is in ~/command.txt",notify:{title:"Detection on ws-21",body:'Bulkhead has seen something strange at the reception, yesterday at 14:06. It was marked as "high", and nobody was at the desk.',icon:"bulkhead"},files:[{path:"/home/learner/command.txt",age:0,content:`aQB3AHIAIABoAHQAdABwADoALwAvAGMAZABuAC0AcwB5AG4AYwAuAGUAeABhAG0AcABsAGUALwB1AC4AdAB4AHQAIAAtAE8AdQB0AEYAaQBsAGUAIAAkAGUAbgB2ADoAVABFAE0AUABcAHQAaQBkAGUALQB1AHAAZABhAHQAZQAuAGUAeABlAA==
`}],soc:{page:"search",range:"-24h",stories:["host","merge"],whois:[{value:"cdn-sync.example",text:"Registered four days ago. The name sounds like a service for software updates. No known company uses it."},{value:"203.0.113.88",text:"A rented server. Two names point to it: cdn-sync.example and crane-servlce.example."}],edr:{live:[7640,6204],detections:[{id:"D-1",host:"ws-21",at:"2026-11-17 14:06",title:"Office program starts PowerShell with a hidden command",sev:"high",pid:7488,text:"docwriter.exe started powershell.exe. The window was hidden, and the command was encoded."},{id:"D-2",host:"ws-21",at:"2026-11-17 14:07",title:"Program without a signature looks around in the network",sev:"medium",pid:7640,text:"tide-update.exe started whoami, net and ipconfig within five seconds."}]}}},checks:[{id:"parent",title:'Open the detection of 14:06 in **Bulkhead**, "Office program starts PowerShell". Which program started `powershell.exe`?',type:"answer_submitted",prompt:"....exe",accept:["docwriter.exe","docwriter"],see:{t:"The process tree",id:"s-the-process-tree"},near:[{k:"ans",v:"mailbox.exe",html:"That is the grandfather. Who stands directly above powershell.exe?"},{k:"ans",v:"explorer.exe",html:"Not here. Click on the detection of 14:06 on ws-21."}],hints:["In Bulkhead, click on the detection &quot;Office program starts PowerShell with a hidden command&quot;. The process tree opens.","The line of <code>powershell.exe</code> is marked. Its parent stands above it, one step to the left.","It was <strong>docwriter.exe</strong>."],learnHtml:"The alert speaks of PowerShell, but the important word is the one above it. A word processor writes letters. It has no reason to start a shell, and even less to hide it.",answer:{v:"docwriter.exe"},titleHtml:"Open the detection of 14:06 in <strong>Bulkhead</strong>, &quot;Office program starts PowerShell&quot;. Which program started <code>powershell.exe</code>?"},{id:"doc",title:"One step further back: which document had Tyler opened?",type:"answer_submitted",prompt:"File name",accept:["Delivery_note_8841.docm","C:\\Users\\tyler\\Downloads\\Delivery_note_8841.docm"],see:{t:"The process tree",id:"s-the-process-tree"},near:[{k:"ans",v:"tide-update.exe",html:"That comes later. Which document did DocWriter open?"}],hints:["Click on <code>docwriter.exe</code> in the tree, and read the line &quot;Command&quot;.","Behind the program stands the file that it opened.","<strong>Delivery_note_8841.docm</strong>. The last letter means: with macros."],learnHtml:"It began with a click. This is not Tyler&#39;s fault: a delivery note at a reception is the most normal thing in the world. That is why it was chosen.",answer:{v:"Delivery_note_8841.docm"},titleHtml:"One step further back: which document had Tyler opened?"},{id:"decode",title:"The command is encoded so that nobody can read it. The encoded part is in `~/command.txt`. Decode it. From which **domain** does it fetch a file?",detail:"It is base64, and inside is text in UTF-16",type:"answer_submitted",prompt:"Domain",accept:["cdn-sync.example","http://cdn-sync.example/u.txt","http://cdn-sync.example"],see:{t:"Hidden commands",id:"s-hidden-commands"},near:[{k:"cmd",re:"^cat .*command",fl:"",html:"You see the costume. Decode it with <code>base64 -d</code>."},{k:"ans",v:"tide-update.exe",html:"That is the name under which it is stored. From which domain does it come?"}],hints:["<code>base64 -d ~/command.txt</code> decodes. The output looks strange, because every second byte is a zero.","<code>iconv</code> turns UTF-16 into normal text: <code>base64 -d ~/command.txt | iconv -f UTF-16LE -t UTF-8</code>.","It fetches a file from <strong>cdn-sync.example</strong>, and stores it as tide-update.exe in the folder for temporary files."],learnHtml:"Base64 looks like a secret, and is only a costume. You take it off without running anything. The result is one short line, and it tells you where the trail goes on.",answer:{v:"cdn-sync.example"},titleHtml:"The command is encoded so that nobody can read it. The encoded part is in <code>~/command.txt</code>. Decode it. From which <strong>domain</strong> does it fetch a file?",detailHtml:"It is base64, and inside is text in UTF-16"},{id:"unsigned",title:"In the tree there is exactly one program that nobody has signed. What is its name?",type:"answer_submitted",prompt:"....exe",accept:["tide-update.exe"],see:{t:"The process tree",id:"s-the-process-tree"},near:[{k:"ans",v:"powershell.exe",html:"That one belongs to Windows and is signed. Look for the red edge."}],hints:["In the tree, one line has a red edge.","Click on it. The details show &quot;not signed&quot;, and the folder.","It is <strong>tide-update.exe</strong>."],learnHtml:"The name wants to be boring: &quot;tide-update&quot; sounds like Tidebrowser. But the real updater lies in C:\\Program Files and is signed. This one lies in Temp, and nobody vouches for it.",answer:{v:"tide-update.exe"},titleHtml:"In the tree there is exactly one program that nobody has signed. What is its name?"},{id:"ask",title:"It has looked around on the computer and in the network. For the members of which **group** did it ask?",type:"answer_submitted",prompt:"Group",accept:["domain admins","domain admins /domain"],see:{t:"Tools that are already there",id:"s-tools-that-are-already-there"},near:[{k:"ans",v:"tyler",html:"That is the user in whose name it runs. Which group is in the command of net.exe?"}],hints:["Below <code>tide-update.exe</code> there are several small programs. One of them asks about groups.","Click on <code>net.exe</code> and read the command.","It asked for <strong>Domain Admins</strong>, the group that may do everything."],learnHtml:"Three questions within five seconds: who am I, who is the boss here, how does the network look? No person types that fast. It is preparing the next step.",answer:{v:"domain admins"},titleHtml:"It has looked around on the computer and in the network. For the members of which <strong>group</strong> did it ask?"},{id:"stay",title:"It wants to be there after a restart, too. Under which name has it made a scheduled task?",type:"answer_submitted",prompt:"Name",accept:["tide update"],see:{t:"Staying and calling home",id:"s-staying-and-calling-home"},near:[{k:"ans",v:"schtasks.exe",html:"That is the program that made it. How is the task called?"},{k:"ans",v:"TideUpdate",html:"Nearly. That is the folder. The name of the task is written with a space."}],hints:["<code>schtasks.exe</code> makes scheduled tasks. Click on it, or open the tab Autostart.","Behind <code>/tn</code> stands the name of the task.","The task is called <strong>Tide Update</strong> and runs every 30 minutes."],learnHtml:"If you only end the program now, it is back in half an hour. Look for this door before you begin to clean.",answer:{v:"tide update"},titleHtml:"It wants to be there after a restart, too. Under which name has it made a scheduled task?"},{id:"beacon",title:"In **Watchroom**, look at the connections of ws-21 (10.20.4.121) to this domain. Every how many minutes does the program call home?",type:"answer_submitted",prompt:"Minutes",accept:["5","five","5 minutes"],see:{t:"Staying and calling home",id:"s-staying-and-calling-home"},near:[{k:"ans",v:"30",html:"That is how often the scheduled task runs. How often does the program call its server?"},{k:"ans",v:"300",html:"That is seconds. The task asks for minutes."}],hints:["In Watchroom: <code>sourcetype=proxy:web src=10.20.4.121 domain=cdn-sync.example</code>.","Compare the times of three events that follow each other.","Every <strong>5</strong> minutes, to the second."],learnHtml:"230 small messages since yesterday, also at night, when nobody sits at the reception. Not people, but a heartbeat. In lab 6 the same rhythm was a friend.",answer:{v:"5"},titleHtml:"In <strong>Watchroom</strong>, look at the connections of ws-21 (10.20.4.121) to this domain. Every how many minutes does the program call home?"},{id:"iso",title:"Cut `ws-21` off from the network. Tyler can drink a coffee",type:"simulated_state",condition:"edr.ws-21.iso",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"edr.ws-21.respawn",html:"You have ended the program, and the task has brought it back. Now isolate the computer first."}],hints:["In Bulkhead, open the computer ws-21.","&quot;Isolate&quot; stands at the top.","Confirm it with &quot;Do it&quot;."],learnHtml:"One click, and the program calls into the void. It is still running, and all its traces are still there. This is why isolation comes first.",answer:{steps:["Confirm it with &quot;Do it&quot;."]},titleHtml:"Cut <code>ws-21</code> off from the network. Tyler can drink a coffee"},{id:"save",title:"Before you end or delete anything on `ws-21`: save the evidence, also what is only in memory",type:"simulated_state",condition:"edr.ws-21.took || edr.ws-21.late",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"edr.ws-21.quar && !edr.ws-21.took",html:"The program has been ended already, so its memory is gone. Save what is left, and remember the order for the next time."},{k:"if",cond:"edr.ws-21.iso",html:"Isolated. Now &quot;Collect evidence&quot;, and only then clean."}],hints:["The button is beside &quot;Isolate&quot;.","Press &quot;Collect evidence&quot;."],learnHtml:"What is in memory may be the only proof: passwords that it has read, commands that it has received. Memory is lost first, so it is saved first.",answer:{steps:["Press &quot;Collect evidence&quot;."]},titleHtml:"Before you end or delete anything on <code>ws-21</code>: save the evidence, also what is only in memory"},{id:"hunt",title:"Search **all** computers for this file, by its hash. Where else has it run?",type:"answer_submitted",prompt:"Computer",accept:["ws-34"],see:{t:"Where else?",id:"s-where-else"},near:[{k:"ans",v:"ws-21",html:"That is the one you know. Which one is the second?"},{k:"ans",v:"files01",html:"The file lies there, but a server without a sensor is not in this list. On which laptop did it run?"}],hints:["Click on tide-update.exe in the tree. At the bottom there is a button for the search.","Or open the page Hunt and paste the SHA-256.","It has also run on <strong>ws-34</strong>, the laptop of Alan Pierce in dispatch, since 16:12."],learnHtml:"The most important question after the first find. The answer is often unpleasant. Better you find it now than somebody else on Friday.",answer:{v:"ws-34"},titleHtml:"Search <strong>all</strong> computers for this file, by its hash. Where else has it run?"},{id:"way",title:"How did it get there? From which folder in the network was it started on that second computer?",type:"answer_submitted",prompt:"\\\\server\\folder",accept:["\\\\files01\\dispatch","\\\\files01\\dispatch\\","files01\\dispatch","\\\\files01\\dispatch\\tide-update.exe","dispatch","//files01/dispatch"],see:{t:"Where else?",id:"s-where-else"},near:[{k:"ans",v:"C:\\Users\\alan\\AppData\\Roaming\\TideUpdate",html:"There it put its copy afterwards. From where was it started the first time?"}],hints:["Click on ws-34, then on the program without a signature. Read the line &quot;File&quot;.","On ws-21 you can see at 15:31 how it was written there.","It was started from <strong>\\files01\\dispatch</strong>, the shared folder of dispatch."],learnHtml:"Nobody sent Alan a mail. He opened a file in a folder that he uses every day, because it was there. So one laptop became two.",answer:{v:"\\\\files01\\dispatch"},titleHtml:"How did it get there? From which folder in the network was it started on that second computer?"},{id:"clean",title:"Clean both computers: isolate the second one as well, lock the file away, and remove what would start it again",type:"simulated_state",condition:"edr.ws-34.iso && edrclean(ws-21, ws-34)",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"edrclean(ws-21, ws-34)",html:"Clean. But ws-34 was in the network all the time. Isolate it as well."},{k:"if",cond:"edrclean(ws-21) && !edrclean(ws-34)",html:"ws-21 is clean. On ws-34 the task is still there: tab Autostart."},{k:"if",cond:"edr.ws-34.iso && quar.tide-update.exe",html:"The file is locked away. Now delete the scheduled tasks, on both computers."}],hints:["First isolate ws-34. Then, on one of the two, click on tide-update.exe and &quot;Lock away the file&quot;. That works by hash, for all computers.","Then the tab Autostart, on both computers: delete the task.","Check: no program without a signature is running any more, and Autostart is empty on both."],learnHtml:"Now you know everything that you need: two computers, one file, two tasks. Remove them in one go, so that no part can bring back another one.",answer:{steps:["Check: no program without a signature is running any more, and Autostart is empty on both."]},titleHtml:"Clean both computers: isolate the second one as well, lock the file away, and remove what would start it again"},{id:"door",title:"Nobody else shall reach this server. Block the domain or its address in **Watchroom**",detail:"Page Cases or Alerts, **Respond...**. If there is no case yet, make one",type:"simulated_state",condition:"blocked.cdn-sync.example || blocked.203.0.113.88",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"case.n > 0",html:"Open the case and press &quot;Respond...&quot;."}],hints:["In Watchroom, page Cases: &quot;New case...&quot;, if there is none yet.","Open the case, &quot;Respond...&quot;, &quot;Block an address or a domain&quot;.","Target: <code>cdn-sync.example</code>, or <code>203.0.113.88</code>."],learnHtml:"Perhaps there is a third document on its way to a fourth person. If the server cannot be reached, the next click leads nowhere.",answer:{steps:["Target: <code>cdn-sync.example</code>, or <code>203.0.113.88</code>."]},titleHtml:"Nobody else shall reach this server. Block the domain or its address in <strong>Watchroom</strong>",detailHtml:"Page Cases or Alerts, <strong>Respond...</strong>. If there is no case yet, make one"}],flags:[],quiz:[{id:"q1",prompt:'Why is "docwriter.exe started powershell.exe" more interesting than "powershell.exe was started"?',options:["Because docwriter comes first in the alphabet","PowerShell is normal for an administrator, but a word processor has no reason to start it","DocWriter is not allowed in companies","PowerShell is always malware"],correct:1,explanation:"The program alone says little. The parent tells the story. This is why the process tree is the heart of every EDR.",promptHtml:"Why is &quot;docwriter.exe started powershell.exe&quot; more interesting than &quot;powershell.exe was started&quot;?",optionsHtml:["Because docwriter comes first in the alphabet","PowerShell is normal for an administrator, but a word processor has no reason to start it","DocWriter is not allowed in companies","PowerShell is always malware"],explHtml:"The program alone says little. The parent tells the story. This is why the process tree is the heart of every EDR."},{id:"q2",prompt:"Why do you isolate the computer before you end the program?",options:["It stops the harm and destroys nothing","Otherwise the hash changes","Isolated computers are faster and easier to clean","It looks more professional"],correct:0,explanation:"Isolation stops the harm, and destroys nothing. If you end the program first, its memory is gone, and an attacker who is watching knows that he was seen.",promptHtml:"Why do you isolate the computer before you end the program?",optionsHtml:["It stops the harm and destroys nothing","Otherwise the hash changes","Isolated computers are faster and easier to clean","It looks more professional"],explHtml:"Isolation stops the harm, and destroys nothing. If you end the program first, its memory is gone, and an attacker who is watching knows that he was seen."},{id:"q3",prompt:"You end the program, and two minutes later it runs again. Why?",options:["There is still an autostart","Windows starts every program twice for safety","The EDR is broken","The user has started it"],correct:0,explanation:"Whoever wants to stay prepares a way back. So first look for the persistence, then remove program, file and task together.",promptHtml:"You end the program, and two minutes later it runs again. Why?",optionsHtml:["There is still an autostart","Windows starts every program twice for safety","The EDR is broken","The user has started it"],explHtml:"Whoever wants to stay prepares a way back. So first look for the persistence, then remove program, file and task together."},{id:"q4",prompt:"What does a missing signature tell you?",options:["The user has no rights","The program is malware for sure, and must be deleted","The program is very old","Nobody known vouches for it"],correct:3,explanation:"Many harmless small tools are not signed, and some malware is. It is one sign among others: the folder, the parent, the name, the connections.",promptHtml:"What does a missing signature tell you?",optionsHtml:["The user has no rights","The program is malware for sure, and must be deleted","The program is very old","Nobody known vouches for it"],explHtml:"Many harmless small tools are not signed, and some malware is. It is one sign among others: the folder, the parent, the name, the connections."},{id:"q5",prompt:"Why do you search for the hash and not for the file name?",options:["Hashes are shorter","The hash shows who wrote the file and when it was","File names are secret","The hash finds the same file under any name"],correct:3,explanation:"A copy with another name has the same hash. The other way round, a tiny change makes a new hash, so also search for the domain and the behaviour.",promptHtml:"Why do you search for the hash and not for the file name?",optionsHtml:["Hashes are shorter","The hash shows who wrote the file and when it was","File names are secret","The hash finds the same file under any name"],explHtml:"A copy with another name has the same hash. The other way round, a tiny change makes a new hash, so also search for the domain and the behaviour."}],groups:[{title:"The tree",checks:["parent","doc","decode","unsigned"]},{title:"What does it want?",checks:["ask","stay","beacon"]},{title:"Act",checks:["iso","save","hunt","way","clean","door"]}],walk:`<ol>
<li>Bulkhead, page Detections. A click on the one of 14:06 opens the tree. The parent stands above the marked line.</li>
<li>Click on <code>docwriter.exe</code> in the tree and read its command.</li>
<li>Use the line with <code>base64</code> and <code>iconv</code> in the terminal.</li>
<li>In the tree it has a red edge. The details say &quot;not signed&quot;.</li>
<li>Click on <code>net.exe</code>.</li>
<li>Click on <code>schtasks.exe</code>, or open the tab Autostart.</li>
<li>Watchroom: <code>sourcetype=proxy:web src=10.20.4.121 domain=cdn-sync.example</code>.</li>
<li>Bulkhead, computer ws-21, &quot;Isolate&quot;.</li>
<li>&quot;Collect evidence&quot;.</li>
<li>Click on the program without a signature, &quot;Search all computers for this file&quot;.</li>
<li>Click on the second computer, and look at the path of the program.</li>
<li>Isolate it. Then &quot;Lock away the file&quot;, and delete the task on both computers in the tab Autostart.</li>
<li>Watchroom, Cases, &quot;New case...&quot;, then &quot;Respond...&quot;, &quot;Block an address or a domain&quot;.</li>
</ol>
`,lessonHtml:`<p>On a Windows computer, hundreds of programs run at any time, and most of their names mean nothing to you. You do not have to know them all. Ask another question: <strong>who started it?</strong> Programs have parents. A strange child of a normal parent is one of the best alarms there is.</p>
<p>The computer in this lab is simulated, and the &quot;malware&quot; is a name and some log lines. Nothing here can do any harm.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What an EDR sees, and how to read a process tree</li>
<li>How to decode a hidden command without running it</li>
<li>How a program stays on a computer, and how it calls home</li>
<li>To find the other computers</li>
<li>The right order: isolate, save, search, clean</li>
</ul>
<h2 id="s-the-sensor">The sensor</h2>
<p>An <strong>EDR</strong> (endpoint detection and response) is a sensor on every computer. A classic antivirus asks &quot;do I know this file?&quot;. An EDR writes down what programs <strong>do</strong>: who starts whom, which files they write, whom they call. It can also act: end a program, lock a file away, cut the computer off.</p>
<p>Here it is called Bulkhead. In a ship, a bulkhead is a wall that keeps the water in one room. The best known products are built the same way: detections, a list of computers, a process tree, and buttons to respond.</p>
<h2 id="s-the-process-tree">The process tree</h2>
<pre><code>mailbox.exe
  docwriter.exe                Delivery_note_8841.docm
    powershell.exe             -WindowStyle Hidden -EncodedCommand ...
      tide-update.exe          not signed
        schtasks.exe           /create /tn &quot;...&quot;
        whoami.exe
</code></pre>
<p>Read it from the top: a mail, a document from it, and the document starts a command program. Documents can contain small programs, <strong>macros</strong>. The ending <code>.docm</code> means &quot;document with macros&quot;.</p>
<p>What makes a line suspicious?</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Look at</th>
<th>Normal</th>
<th>Strange</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Parent</strong></td>
<td>explorer.exe: a person has clicked</td>
<td>A word processor, a mail program or a web server starts a shell</td>
</tr>
<tr>
<td><strong>Folder</strong></td>
<td><code>C:\\Program Files</code>, <code>C:\\Windows</code></td>
<td><code>Temp</code>, <code>AppData</code>, <code>Downloads</code>, a share</td>
</tr>
<tr>
<td><strong>Signature</strong></td>
<td>Signed by a known maker</td>
<td>None. Not a proof, only a sign</td>
</tr>
<tr>
<td><strong>Command</strong></td>
<td>Readable</td>
<td>Encoded, hidden window</td>
</tr>
<tr>
<td><strong>Name</strong></td>
<td></td>
<td>Nearly like a known one: <code>tide-update</code> for Tidebrowser</td>
</tr>
<tr>
<td><strong>Time</strong></td>
<td>While somebody works</td>
<td>At night, or seconds after a mail was opened</td>
</tr>
</tbody></table></div>
<p>No single line is a proof. Three of them together are.</p>
<h3 id="s-tools-that-are-already-there">Tools that are already there</h3>
<p>Look at the last lines of the tree: <code>whoami</code>, <code>net</code>, <code>ipconfig</code>, <code>schtasks</code> all belong to Windows. Attackers like them, because they need to bring nothing along, and an antivirus does not object. This is called <strong>living off the land</strong>. Administrators use the same tools. The parent makes the difference.</p>
<p><code>net group &quot;Domain Admins&quot; /domain</code> asks: who may do everything here? After a question like that, the next targets are chosen.</p>
<h2 id="s-hidden-commands">Hidden commands</h2>
<p>PowerShell accepts a command as <strong>base64</strong> (<code>-EncodedCommand</code>). That is no encryption, only another way to write it. The text inside is UTF-16, so every second byte is a zero. You can read it without running it:</p>
<pre><code>base64 -d ~/command.txt | iconv -f UTF-16LE -t UTF-8
</code></pre>
<p><code>iwr</code> is short for <code>Invoke-WebRequest</code>: fetch something from the web. Never paste such a command into a real PowerShell to &quot;see what it does&quot;.</p>
<h2 id="s-staying-and-calling-home">Staying and calling home</h2>
<p><strong>Persistence</strong> means: the program comes back after a restart. The usual places are a <strong>scheduled task</strong>, the keys <code>Run</code> in the registry, a service, the startup folder. Module 4, lab 10 shows them all. If you miss it, you clean the same computer again tomorrow.</p>
<p><strong>Beacon</strong>: the program calls its owner regularly, for example every five minutes, with a small message: &quot;I am still here. Is there any work?&quot; The server that it calls is named <strong>C2</strong>, command and control. In the log of the proxy you see the same domain, the same size, the same distance in time, also at three in the morning. You know this rhythm from lab 6. There it was the monitor. So ask each time whose rhythm it is.</p>
<h2 id="s-where-else">Where else?</h2>
<p>One computer is never the end of the search. Take every trace that you have, and search all computers for it:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Trace</th>
<th>Finds</th>
</tr>
</thead>
<tbody><tr>
<td>Hash of the file (<strong>SHA-256</strong>)</td>
<td>The same file under any name</td>
</tr>
<tr>
<td>Domain or address</td>
<td>Other files that belong to the same owner</td>
</tr>
<tr>
<td>Name of the task, path</td>
<td>Copies that were changed a little</td>
</tr>
</tbody></table></div>
<p>The hash is like a fingerprint of the content. One changed byte makes a new one. That is why you do not search for the hash alone.</p>
<h2 id="s-the-right-order">The right order</h2>
<ol>
<li><strong>Isolate.</strong> The computer can no longer call out, and nobody can command it. The EDR still reaches it. Nothing is destroyed, and you can undo it with one click.</li>
<li><strong>Save the evidence.</strong> Memory, running programs, connections, files. What is only in memory is gone when the program ends or the computer restarts.</li>
<li><strong>Search</strong> for the same traces on all others, and isolate these too.</li>
<li><strong>Clean</strong>: lock away the file, delete the persistence. Not before you know them all: whoever pulls out one weed at a time warns the others.</li>
<li><strong>Block</strong> the domain and the address for the whole house.</li>
<li><strong>Then ask</strong>: how did it come in? What did it see? Which passwords were used on this computer?</li>
</ol>
<p>Many teams do not clean such a computer at all, but set it up again from scratch. That is safer, because you never know whether you have found everything. The plan for a whole incident is in module 19, lab 10.</p>
<p>For a laptop you may decide about the isolation alone. For a server, call Mary Oakley first.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/techniques/T1059/001/" target="_blank" rel="noopener noreferrer">ATT&amp;CK T1059.001, PowerShell</a> and <a href="https://attack.mitre.org/techniques/T1053/005/" target="_blank" rel="noopener noreferrer">T1053.005, Scheduled Task</a></li>
<li><a href="https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon" target="_blank" rel="noopener noreferrer">Sysmon, Microsoft</a>: the free program that writes such process events</li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/83/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-83r1, Guide to Malware Incident Prevention and Handling</a></li>
<li><a href="https://www.cisa.gov/resources-tools/resources/identifying-and-mitigating-living-land-techniques" target="_blank" rel="noopener noreferrer">Identifying and Mitigating Living Off the Land Techniques, CISA and partners</a></li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"11-web-attack",title:"Footprints on the website",summary:"At a quarter to three at night, somebody walks along every door of the customer portal. Three hundred requests, four kinds of attack, and one of them worked. Find it in the log by status and size.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["web logs","access log","sql injection","path traversal","scanning","url encoding","exfiltration"],objectives:["Read the phases of a web attack in an access log","Judge by status and size whether an attack worked","Decode what stands in a web address","Follow the attacker to a second address"],standards:{mitre_attack:["T1595.003","T1190","T1083","T1110"],owasp:["A05:2025 Injection","A01:2025 Broken Access Control","A09:2025 Security Logging and Alerting Failures"],cwe:["CWE-89","CWE-22"],cis:["Control 8","Control 16"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc","risk"],apps:["watchroom","terminal","mailbox","files","guide"],open:["watchroom"],banner:"The log of the web server for 16 November:  ~/case/access.log",notify:{title:"One alert, two days old",body:'Jack: "SQL words in a web address", medium, from Monday night. We get those every week. Could you close it?',icon:"watchroom"},soc:{page:"alerts",range:"-7d@d",stories:["web"],export:[{path:"/home/learner/case/access.log",q:"index=web",r0:"2026-11-16",r1:"2026-11-17"}],whois:[{value:"203.0.113.180",text:"A rented server. It was used for only one night."},{value:"198.51.100.77",text:"A home connection. Probably the real owner does not know anything about it."}],alerts:[{id:"A-2301",at:"2026-11-16 03:08",title:"SQL words in a web address",sev:"medium",rule:"SQL words in a web address",host:"web01",src:"203.0.113.180",text:"Requests to `/track` with a quote and SQL words in the booking number. The rule has seen 9 of them.",q:"index=web src=203.0.113.180",r0:"2026-11-16 02:40",r1:"2026-11-16 03:40",truth:"tp",why:{tp:"Agreed. And this one is not like the ones of every week.",bp:"Nobody has planned a test. And look at the size of the last answers.",fp:"The rule is right. Look at the size of the last answers."}}]},risk:{mail:{me:"you@watch-house.example",messages:[{id:"lily",name:"Lily Bright",addr:"lily.bright@harbourline.lab",date:"Wed 18 Nov 2026 09:30",after:"blocked.203.0.113.180",subject:"What do I need to know?",body:`Hello,

Martin says that you have found something in our portal. I can repair it, but I need to know **exactly** what and where. And Mary wants to know **what was taken**, because of the 72 hours.

Lily, web and portal`,replies:[{id:"vague",again:!0,label:"Somebody has hacked the website",text:"Somebody has hacked the website on Monday night. Please make it safer.",then:"Lily: The website has forty pages. Which one? How?"},{id:"facts",label:"Page, parameter, time, what was taken, what is not known",text:"The page is /track, the parameter ref. It puts what the customer types directly into an SQL query. On 16 November, at 03:18:26 UTC, 203.0.113.180 read name, email and phone from the table customers, 286 KB in one answer. The same request came again at 06:10:44 from 198.51.100.77. The attempts on /download and /login did not work. Not known: whether other tables were read before Monday, our logs go back to 11 November.",then:"Lily: Perfect. I will use a prepared statement and switch /track off until then. Mary is already calling the lawyer."},{id:"all",again:!0,label:"Send her all 302 lines",text:"Here are all requests. Please have a look yourself.",then:"Lily: Which of these are important? I do not read such logs every day."}]}]}}},checks:[{id:"peak",title:"Look at the customers and strangers of `index=web` on **16 November**, without the monitor (10.20.4.5), hour by hour. In which hour of the night is there a peak?",type:"answer_submitted",prompt:"hh:00",accept:["02:00","2:00","02","2 am","02:00:00","2026-11-16 02:00:00"],see:{t:"1. Looking for doors",id:"s-1-looking-for-doors"},near:[{k:"ans",v:"14:00",html:"By day many customers come, that is normal. Look at the night."},{k:"ans",v:"03:00",html:"That is still him. Where does it begin?"}],hints:["&quot;Choose a time...&quot;, from 2026-11-16 to 2026-11-17.","<code>index=web NOT src=10.20.4.5 | timechart span=1h count</code>, then look at the chart.","The peak begins at <strong>02:00</strong>, with 221 requests."],learnHtml:"At night there are three or four requests per hour. Then suddenly more than two hundred. You do not need a rule for this, only the picture of a normal night, from lab 6.",answer:{v:"02:00"},titleHtml:"Look at the customers and strangers of <code>index=web</code> on <strong>16 November</strong>, without the monitor (10.20.4.5), hour by hour. In which hour of the night is there a peak?"},{id:"who",title:"Which address made it?",type:"answer_submitted",prompt:"Address",accept:["203.0.113.180"],see:{t:"A line of the access log",id:"s-a-line-of-the-access-log"},near:[{k:"ans",v:"10.20.4.5",html:"That is the monitor. Leave it out with <code>NOT src=10.20.4.5</code>."}],hints:["Click on the bar of this hour in the chart, and look at the events.","On the left, click on the field <code>src</code>.","<strong>203.0.113.180</strong>"],learnHtml:"One single address makes the whole peak. That is good for you: with this address you can follow him through all logs.",answer:{v:"203.0.113.180"},titleHtml:"Which address made it?"},{id:"tool",title:"The program even says its name. Which one is it?",type:"answer_submitted",prompt:"Name",accept:["dirsweep/1.4","dirsweep"],see:{t:"A line of the access log",id:"s-a-line-of-the-access-log"},near:[{k:"ans",v:"Tidebrowser",html:"That is the browser of the customers. Look only at this address."}],hints:["Every request has a field about the program of the visitor.","<code>src=203.0.113.180</code>, field <code>useragent</code>.","<strong>dirsweep/1.4</strong>, a program that tries a list of paths."],learnHtml:"He does not even hide. The name of the tool is a gift: you will need it at the end, when the address changes.",answer:{v:"dirsweep/1.4"},titleHtml:"The program even says its name. Which one is it?"},{id:"found",title:'First it tried 224 paths, one after the other. Almost all of them gave 404, not found. For one path the answer was different: "it exists, but you may not". Which path?',type:"answer_submitted",prompt:"/.../",accept:["/backup/","/backup","backup"],see:{t:"1. Looking for doors",id:"s-1-looking-for-doors"},near:[{k:"ans",v:"/track",html:"That one everybody may open. Which path was forbidden, status 403?"}],hints:["Only this address, and everything that is not 404.","<code>src=203.0.113.180 NOT status=404</code>, before 03:05, or shorter: <code>status=403</code>.","The path is <strong>/backup/</strong>."],learnHtml:"404 means &quot;there is nothing here&quot;. 403 means &quot;there is something, but not for you&quot;. For somebody who looks for doors, this difference is worth a lot. A page that must stay secret should answer 404.",answer:{v:"/backup/"},titleHtml:"First it tried 224 paths, one after the other. Almost all of them gave 404, not found. For one path the answer was different: &quot;it exists, but you may not&quot;. Which path?"},{id:"quote",title:"At 03:05 it stopped guessing paths, and put a single quote behind a booking number. Which status did the server answer?",type:"answer_submitted",prompt:"Status",accept:["500"],see:{t:"2. SQL injection",id:"s-2-sql-injection"},near:[{k:"ans",v:"200",html:"That is the next one, with two quotes. Look at the very first one, 03:05:02."},{k:"ans",v:"404",html:"That was before, when he was looking for paths. Look at <code>/track</code>."}],hints:["Look at the requests of this address after 03:05:00.","<code>%27</code> is the single quote. The first of them is <code>/track?ref=HL-7701%27</code>.","The server answered <strong>500</strong>: an error inside the server."],learnHtml:"One small sign, and the page falls over. For him that is the best news of the night: what he types reaches the database without a check.",answer:{v:"500"},titleHtml:"At 03:05 it stopped guessing paths, and put a single quote behind a booking number. Which status did the server answer?"},{id:"size",title:"A normal answer of `/track` has about 3,400 bytes. How many bytes had the largest answer to this address?",type:"answer_submitted",prompt:"Bytes",accept:["286412","286,412"],see:{t:"Did it work?",id:"s-did-it-work"},near:[{k:"ans",v:"9817",html:"That was the list of tables, a minute earlier. There is a larger one."},{k:"ans",v:"3391",html:"That is a normal answer. Sort by <code>bytes</code>, largest first."}],hints:["Only <code>/track</code> from this address, sorted by size.","<code>src=203.0.113.180 uri_path=/track | sort -bytes | table _time status bytes</code>","The largest answer had <strong>286412</strong> bytes, at 03:18:26."],learnHtml:"Status 200 alone proves nothing. But a page that is 84 times as large as usual has brought something that was not meant for him.",answer:{v:"286412"},titleHtml:"A normal answer of <code>/track</code> has about 3,400 bytes. How many bytes had the largest answer to this address?"},{id:"table",title:"Decode the address of this request. From which **table** of the database did it read?",type:"answer_submitted",prompt:"Table",accept:["customers"],see:{t:"Signs in a web address",id:"s-signs-in-a-web-address"},near:[{k:"ans",v:"information_schema.tables",html:"That was the step before: there he read the names of all tables."},{k:"ans",v:"tables",html:"That attempt gave an error, 500. Look at the largest answer."}],hints:["<code>eval</code> has a function for it: <code>urldecode(uri)</code>.","<code>src=203.0.113.180 bytes&gt;200000 | eval u=urldecode(uri) | table u</code>","<code>... UNION SELECT name,email,phone,4,5,6 FROM customers</code>: the table is <strong>customers</strong>."],learnHtml:"In the encoded form you see only per cent signs. Decoded, it is a clear sentence: give me name, email and phone of all customers.",answer:{v:"customers"},titleHtml:"Decode the address of this request. From which <strong>table</strong> of the database did it read?"},{id:"others",title:"It also tried `/download?file=../../etc/passwd` and 60 passwords at `/login`. How many of these requests worked (status below 400)?",type:"answer_submitted",prompt:"Number",accept:["0","none","zero"],see:{t:"Did it work?",id:"s-did-it-work"},near:[{k:"ans",v:"65",html:"That is the number of attempts. How many had a status below 400?"}],hints:["Both pages in one search, with brackets around the OR.","<code>src=203.0.113.180 (uri_path=/download OR uri_path=/login)</code>, then look at the field <code>status</code>.","Only 400, 401 and 404. Below 400: <strong>0</strong>."],learnHtml:"Say also what did <strong>not</strong> work. It saves others a lot of work, and it shows that you have looked at everything.",answer:{v:"0"},titleHtml:"It also tried <code>/download?file=../../etc/passwd</code> and 60 passwords at <code>/login</code>. How many of these requests worked (status below 400)?"},{id:"again",title:"Three hours later, the same tool came back from another address, and asked only once, for the right thing. Which address?",type:"answer_submitted",prompt:"Address",accept:["198.51.100.77"],see:{t:"The second address",id:"s-the-second-address"},near:[{k:"ans",v:"203.0.113.180",html:"That is the first one. Leave it out with NOT."}],hints:["What stayed the same? The tool.","<code>index=web useragent=dirsweep* NOT src=203.0.113.180</code>, last 7 days.","At 06:10:44 it came from <strong>198.51.100.77</strong>."],learnHtml:"He has not come back to search. He has come back to fetch, one single request. If you search only for the first address, you miss it.",answer:{v:"198.51.100.77"},titleHtml:"Three hours later, the same tool came back from another address, and asked only once, for the right thing. Which address?"},{id:"term",title:"For the file of the case: write all lines of this tool from `~/case/access.log` into `~/case/evidence.log`",detail:"In the terminal. There should be 302",type:"simulated_state",condition:"has(/home/learner/case/evidence.log, /198\\.51\\.100\\.77.*dirsweep/) && has(/home/learner/case/evidence.log, /^(203\\.0\\.113\\.180.*dirsweep.*\\n|198\\.51\\.100\\.77.*dirsweep.*\\n){302}$/)",see:{t:"What next?",id:"s-what-next"},near:[{k:"cmd",re:"grep 203\\.0\\.113\\.180",fl:"",html:"This misses the visit at 06:10. Search for the name of the tool instead."},{k:"cmd",re:"grep .*evidence\\.log.*evidence",fl:"",html:"Do not read and write the same file. Source: <code>access.log</code>, target: <code>evidence.log</code>."},{k:"prog",name:"grep"}],hints:["The tool stands in each of the lines. <code>grep</code> finds them.","<code>grep dirsweep ~/case/access.log &gt; ~/case/evidence.log</code>, then count with <code>wc -l</code>."],learnHtml:"Watchroom keeps seven days. In four days these lines are gone, and lawyers work slowly. So the evidence gets its own file, now.",answer:{cmds:["grep dirsweep ~/case/access.log > ~/case/evidence.log","wc -l ~/case/evidence.log"]},titleHtml:"For the file of the case: write all lines of this tool from <code>~/case/access.log</code> into <code>~/case/evidence.log</code>",detailHtml:"In the terminal. There should be 302"},{id:"sev",title:'"Medium, we get those every week." Correct the severity of A-2301, and make a case from it',type:"simulated_state",condition:"al.A-2301.sev == critical && incase(A-2301)",see:{t:"Did it work?",id:"s-did-it-work"},near:[{k:"if",cond:"al.A-2301.sev == high",html:"The data of all customers was read, by a stranger, twice. That is more than high."},{k:"if",cond:"al.A-2301.status == closed",html:"Not so fast. Open it again: this one is not like the ones of every week."}],hints:["Open A-2301 on the page Alerts, and change its severity.","The attack worked, and customer data is out: Critical.","Then &quot;Put into a case...&quot;, &quot;A new case&quot;."],learnHtml:"The rule cannot know whether it worked, so it always says medium. You know it. This is the value of a person in this chain.",answer:{steps:["Then &quot;Put into a case...&quot;, &quot;A new case&quot;."]},titleHtml:"&quot;Medium, we get those every week.&quot; Correct the severity of A-2301, and make a case from it"},{id:"block",title:"Block **both** addresses",type:"simulated_state",condition:"blocked.203.0.113.180 && blocked.198.51.100.77",see:{t:"What next?",id:"s-what-next"},near:[{k:"if",cond:"blocked.203.0.113.180",html:"One of two. The second visit came from 198.51.100.77."},{k:"if",cond:"blocked.198.51.100.77",html:"One of two. The first visit came from 203.0.113.180."}],hints:["&quot;Respond...&quot; in the alert or in the case.","&quot;Block an address or a domain&quot;, <code>203.0.113.180</code>.","The same again for <code>198.51.100.77</code>."],learnHtml:"It takes him five minutes to get a new address. But these five minutes are Lily&#39;s. A block buys time, nothing more.",answer:{steps:["The same again for <code>198.51.100.77</code>."]},titleHtml:"Block <strong>both</strong> addresses"},{id:"lily",title:"A block helps until he has the next address. The page itself must be repaired. Lily asks what she needs to know, in the **Mailbox**",type:"simulated_state",condition:"mail.lily.reply == facts",see:{t:"What next?",id:"s-what-next"},near:[{k:"if",cond:"mail.lily.reply == vague",html:"Would you know what to repair now? Answer again."},{k:"if",cond:"mail.lily.reply == all",html:"That moves the work, it does not do it. Answer again."}],hints:["The mail appears after the first block.","Which of the answers names page, parameter, time and what was taken?","&quot;Page, parameter, time, what was taken, what is not known&quot;."],learnHtml:"You are the only one who has seen everything. Lily must be able to start in the next minute, and Mary must be able to answer questions. Give both what they need, and say what you do not know.",answer:{steps:["&quot;Page, parameter, time, what was taken, what is not known&quot;."]},titleHtml:"A block helps until he has the next address. The page itself must be repaired. Lily asks what she needs to know, in the <strong>Mailbox</strong>"}],flags:[],quiz:[{id:"q1",prompt:"A request with `UNION SELECT` got status 200. Has the attack worked?",options:["Only if the tool says so","Not certain, compare the size","No, an attack always gives 500","Yes, because 200 always means that the attack was a success"],correct:1,explanation:'200 says that the server gave an answer. It may be the page "not found". An answer 80 times larger than normal is another matter.',promptHtml:"A request with <code>UNION SELECT</code> got status 200. Has the attack worked?",optionsHtml:["Only if the tool says so","Not certain, compare the size","No, an attack always gives 500","Yes, because 200 always means that the attack was a success"],explHtml:"200 says that the server gave an answer. It may be the page &quot;not found&quot;. An answer 80 times larger than normal is another matter."},{id:"q2",prompt:"Why does the status 500 after a single quote make an attacker happy?",options:["The server has crashed and will be off for some hours","500 means that he is signed in","The quote has reached the database query","The firewall is off"],correct:2,explanation:"A safe page would treat the quote as a part of the text, and say that there is no such booking. For you, a 500 after a quote in the log is a warning.",promptHtml:"Why does the status 500 after a single quote make an attacker happy?",optionsHtml:["The server has crashed and will be off for some hours","500 means that he is signed in","The quote has reached the database query","The firewall is off"],explHtml:"A safe page would treat the quote as a part of the text, and say that there is no such booking. For you, a 500 after a quote in the log is a warning."},{id:"q3",prompt:"224 requests with 404 from one address in twelve minutes. What is that?",options:["A broken link","The backup","A customer who types the address of the page badly","Somebody looks for hidden paths"],correct:3,explanation:"This is directory scanning. It does no harm yet, but it is often the first page of a story.",promptHtml:"224 requests with 404 from one address in twelve minutes. What is that?",optionsHtml:["A broken link","The backup","A customer who types the address of the page badly","Somebody looks for hidden paths"],explHtml:"This is directory scanning. It does no harm yet, but it is often the first page of a story."},{id:"q4",prompt:"Blocking the address is not enough. What removes the cause?",options:["A new name for the page","A second firewall","A longer log","Repairing the program, with prepared statements"],correct:3,explanation:"The next address is one click away for the attacker. As long as the page puts text into the query, everybody can do it again.",promptHtml:"Blocking the address is not enough. What removes the cause?",optionsHtml:["A new name for the page","A second firewall","A longer log","Repairing the program, with prepared statements"],explHtml:"The next address is one click away for the attacker. As long as the page puts text into the query, everybody can do it again."},{id:"q5",prompt:"The access log shows `GET /track?ref=...`. What does it normally **not** show?",options:["What was sent in the body of a POST request","The address of the visitor","The time","The size of the answer"],correct:0,explanation:"Passwords and long forms travel in the body, and that is good so. But an injection in a form is invisible here. You need the log of the application or of a web filter for that.",promptHtml:"The access log shows <code>GET /track?ref=...</code>. What does it normally <strong>not</strong> show?",optionsHtml:["What was sent in the body of a POST request","The address of the visitor","The time","The size of the answer"],explHtml:"Passwords and long forms travel in the body, and that is good so. But an injection in a form is invisible here. You need the log of the application or of a web filter for that."}],groups:[{title:"A visitor at night",checks:["peak","who","tool","found"]},{title:"The door",checks:["quote","size","table","others","again"]},{title:"After it",checks:["term","sev","block","lily"]}],walk:`<ol>
<li>&quot;Choose a time...&quot;: 2026-11-16 to 2026-11-17. <code>index=web NOT src=10.20.4.5 | timechart span=1h count</code>.</li>
<li>Look into this hour, field <code>src</code>.</li>
<li>Field <code>useragent</code>.</li>
<li><code>src=203.0.113.180 NOT status=404</code>, before 03:05.</li>
<li>The first request after 03:05.</li>
<li><code>src=203.0.113.180 uri_path=/track | sort -bytes</code>.</li>
<li><code>| eval u=urldecode(uri) | table _time u bytes</code>.</li>
<li><code>uri_path=/download OR uri_path=/login</code>, in brackets, field <code>status</code>.</li>
<li>Search for the user agent instead of the address.</li>
<li><code>grep dirsweep ~/case/access.log &gt; ~/case/evidence.log</code>, then <code>wc -l</code>.</li>
<li>Alert A-2301: severity, then &quot;Put into a case...&quot;.</li>
<li>&quot;Respond...&quot;, twice.</li>
<li>Lily&#39;s mail comes after that.</li>
</ol>
`,lessonHtml:`<p>A web server that can be reached from the internet is attacked every day. Most of it fails, and you may forget it. The art is to find the one request among thousands that did <strong>not</strong> fail. You need only four fields for that: address, page, status and size.</p>
<p>How such attacks work, and how to build pages that resist them, is the subject of modules 14 and 22. Here you look at them from the other side: what do they leave behind?</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To read an access log like a story in chapters</li>
<li>Four attacks and their footprints</li>
<li>To decide with status and size whether it worked</li>
<li>To find the attacker again under another address</li>
</ul>
<h2 id="s-a-line-of-the-access-log">A line of the access log</h2>
<pre><code>203.0.113.180 - - [16/Nov/2026:03:05:02 +0000] &quot;GET /track?ref=HL-7701%27 HTTP/1.1&quot; 500 178 &quot;-&quot; &quot;dirsweep/1.4&quot;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>In Watchroom</th>
<th>Here</th>
</tr>
</thead>
<tbody><tr>
<td>Who</td>
<td><code>src</code></td>
<td>203.0.113.180</td>
</tr>
<tr>
<td>When</td>
<td><code>_time</code></td>
<td>03:05:02 UTC</td>
</tr>
<tr>
<td>How, and which page</td>
<td><code>method</code>, <code>uri</code>, <code>uri_path</code></td>
<td>GET, <code>/track</code>, with a parameter <code>ref</code></td>
</tr>
<tr>
<td>What did the server say</td>
<td><code>status</code></td>
<td>500, error in the server</td>
</tr>
<tr>
<td>How much did it send</td>
<td><code>bytes</code></td>
<td>178</td>
</tr>
<tr>
<td>Program of the visitor</td>
<td><code>useragent</code></td>
<td>dirsweep/1.4</td>
</tr>
</tbody></table></div>
<p>The <strong>user agent</strong> is what the visitor says about himself. An attacker may write &quot;Firefox&quot; there. Many do not take the trouble, or forget it on the second day.</p>
<h3 id="s-signs-in-a-web-address">Signs in a web address</h3>
<p>Some characters may not stand in an address and are written with a per cent sign:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Written</th>
<th>Means</th>
<th></th>
<th>Written</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>%20</code> or <code>+</code></td>
<td>space</td>
<td></td>
<td><code>%2f</code></td>
<td><code>/</code></td>
</tr>
<tr>
<td><code>%27</code></td>
<td>single quote <code>&#39;</code></td>
<td></td>
<td><code>%2e</code></td>
<td><code>.</code></td>
</tr>
<tr>
<td><code>%3d</code></td>
<td><code>=</code></td>
<td></td>
<td><code>%2c</code></td>
<td><code>,</code></td>
</tr>
</tbody></table></div>
<p>In Watchroom: <code>| eval u=urldecode(uri)</code>. Attackers like to encode even letters that do not need it, so that simple rules do not see them.</p>
<h2 id="s-four-chapters">Four chapters</h2>
<h3 id="s-1-looking-for-doors">1. Looking for doors</h3>
<p>Hundreds of paths from a list: <code>/admin</code>, <code>/old.zip</code>, <code>/test.bak</code>. Footprint: <strong>one address, many different paths, almost all 404, very fast</strong>.</p>
<pre><code>index=web status=404 | stats count dc(uri_path) as paths by src | where paths&gt;50
</code></pre>
<p>Look at what was <strong>not</strong> 404. <code>200</code>: he has found something. <code>403</code>: it exists, but is forbidden. <code>301</code> or <code>302</code>: sent on to another page.</p>
<h3 id="s-2-sql-injection">2. SQL injection</h3>
<p>The page puts what the visitor types directly into a question to the database. Footprint in the address: a quote (<code>&#39;</code>, <code>%27</code>), and words such as <code>UNION SELECT</code>, <code>ORDER BY</code>, <code>OR 1=1</code>, and <code>--</code> at the end.</p>
<p>The way is nearly always the same:</p>
<ol>
<li>One quote: does the page break? <strong>500</strong> means yes.</li>
<li><code>ORDER BY 5</code>, <code>9</code>, <code>7</code>, <code>6</code>: how many columns does the question have? The status jumps between 200 and 500.</li>
<li><code>UNION SELECT ...</code>: attach a question of his own.</li>
<li>The names of the tables, then their content.</li>
</ol>
<h3 id="s-3-path-traversal">3. Path traversal</h3>
<p>The page hands out files, and the visitor climbs out of the folder: <code>file=../../../../etc/passwd</code>. Footprint: <code>../</code>, <code>%2e%2e%2f</code>, and names of files that do not belong to a website.</p>
<h3 id="s-4-guessing-passwords">4. Guessing passwords</h3>
<p>Many <strong>POST</strong> to <code>/login</code> from one address, with the same status and the same size. The one that is different is the success: often <code>302</code> or <code>303</code> instead of <code>401</code>.</p>
<h2 id="s-did-it-work">Did it work?</h2>
<p>This is the question that Hannah will ask. The number of attempts does not matter.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Look at</th>
<th>Sign that it failed</th>
<th>Sign that it worked</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Status</strong></td>
<td>400, 401, 403, 404</td>
<td>200, or 302 after a sign-in</td>
</tr>
<tr>
<td><strong>Size</strong></td>
<td>Always the same small number</td>
<td>Much larger than normal</td>
</tr>
<tr>
<td><strong>Time</strong></td>
<td>Goes on trying</td>
<td>Stops trying, or comes back for exactly this one page</td>
</tr>
</tbody></table></div>
<p>Status alone is not enough. A <code>200</code> can be a friendly page that says &quot;no such booking&quot;. So compare the <strong>size</strong> with normal answers of the same page:</p>
<pre><code>index=web uri_path=/track status=200 | stats avg(bytes) max(bytes)
</code></pre>
<p>3,400 bytes is a booking. 286,412 bytes is something else.</p>
<h3 id="s-the-second-address">The second address</h3>
<p>When somebody has found a hole, he comes back, or sells it. Then it is one single request, without noise, from an address that you have never seen. Search for what stayed the same: the tool, the odd text in the address, the size of the answer.</p>
<h2 id="s-what-next">What next?</h2>
<ul>
<li><strong>Block</strong> the addresses. That is a bandage, not a cure.</li>
<li><strong>Tell the person who can repair it</strong>, exactly: page, parameter, time, proof. &quot;The website was hacked&quot; does not help anybody.</li>
<li><strong>What was taken?</strong> Names, mail addresses and telephone numbers of customers are personal data. From now on, a clock is running: in the EU and the UK, the authority must hear of it within 72 hours. See module 19, lab 11.</li>
<li><strong>How long already?</strong> Your logs begin on 11 November. Say so.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://owasp.org/Top10/2025/A05_2025-Injection/" target="_blank" rel="noopener noreferrer">OWASP Top 10:2025, A05 Injection</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/89.html" target="_blank" rel="noopener noreferrer">CWE-89, SQL Injection</a> and <a href="https://cwe.mitre.org/data/definitions/22.html" target="_blank" rel="noopener noreferrer">CWE-22, Path Traversal</a></li>
<li><a href="https://attack.mitre.org/techniques/T1595/003/" target="_blank" rel="noopener noreferrer">ATT&amp;CK T1595.003, Wordlist Scanning</a> and <a href="https://attack.mitre.org/techniques/T1190/" target="_blank" rel="noopener noreferrer">T1190, Exploit Public-Facing Application</a></li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"12-detection-rules",title:"Write it down for the machine",summary:"You found the hidden program by hand. The next one must be found while you sleep. Write a detection rule in Sigma, test it against a week of real life, and tune it until only the attack is left.",track:"core",difficulty:"advanced",estimated_minutes:70,tags:["detection engineering","sigma","rules","tuning","correlation","threshold","false positives"],objectives:["Read and repair a Sigma rule","Write a rule with selection, filter and condition","Test it against old data and remove the noise","Count over time with a correlation"],standards:{mitre_attack:["T1059.001","T1204.002","T1110.003","T1036"],nist:["CSF 2.0 DE.AE","SP 800-94"],cis:["Control 8.11","Control 13"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc"],apps:["watchroom","editor","terminal","guide"],open:["watchroom"],banner:"Examples of rules:  ~/rules/",notify:{title:"From hunting to rules",body:"Emma: What you did by hand yesterday was good. But I cannot hire you 24 times. Write it down for the machine, please.",icon:"watchroom"},files:[{path:"/home/learner/rules/example-filter.yml",age:3,content:`title: Program started from the folder Downloads
id: 4f7a2c10-0001-4000-8000-000000000001
status: test
description: Somebody has started a program directly from Downloads.
author: Emma Walsh
date: 2026-10-02
logsource:
  category: process_creation
  product: windows
detection:
  selection:
    Image|contains: \\Downloads\\
    Image|endswith: .exe
  filter_admins:
    user|startswith: adm-
  condition: selection and not filter_admins
falsepositives:
  - setup programs of administrators
level: medium
tags:
  - attack.execution
  - attack.t1204.002
`},{path:"/home/learner/rules/example-count.yml",age:3,content:`title: Any failed ssh sign-in
name: ssh_failure
logsource:
  product: linux
  service: sshd
detection:
  selection:
    action: failure
  condition: selection
---
title: One address tries many names with ssh
correlation:
  type: value_count
  rules:
    - ssh_failure
  group-by:
    - src
  timespan: 1h
  condition:
    field: user
    gte: 5
falsepositives:
  - a broken script with a list of names
level: medium
`}],soc:{page:"rules",range:"-7d@d",stories:["host","merge","spray"],rules:[{id:"draft",title:"Program without a signature, started from Temp",sev:"high",on:!1,about:"Draft, does not work yet",text:`title: Program without a signature, started from Temp
logsource:
  category: process_creation
  product: windows
detection:
  selection:
    Image|contains: \\AppData\\Local\\Temp\\
    Signed: 'false'
  condition: selecton
falsepositives:
  - setup programs
level: high
`},{id:"nc",title:"Tool for remote control: nc",sev:"high",n30:611,fp30:100,about:"Looks for the letters nc in the command",text:`title: 'Tool for remote control: nc'
logsource:
  category: process_creation
  product: windows
detection:
  selection:
    CommandLine|contains: nc
  condition: selection
falsepositives:
  - many
level: high
`}]}},checks:[{id:"read",title:"Read first. Open the rule **An administrator account was locked**. For which event number does it look?",type:"answer_submitted",prompt:"EventID",accept:["4740"],see:{t:"detection",id:"s-detection"},near:[{k:"ans",v:"4625",html:"That is a wrong password, in another rule. Here it is about locking."}],hints:["Page Rules. Click on the title of the rule.","Look below <code>selection</code>.","<code>EventID: 4740</code>. That is &quot;a user account was locked out&quot;. The number is <strong>4740</strong>."],learnHtml:"Reading comes before writing. A rule is short: which log, what must stand there, and how bad is it. You can understand this one without knowing anything about Sigma.",answer:{v:"4740"},titleHtml:"Read first. Open the rule <strong>An administrator account was locked</strong>. For which event number does it look?"},{id:"fix",title:'**Program without a signature, started from Temp** is a draft with a mistake. Press "Test it", read the message, repair it, and switch it on',type:"simulated_state",condition:"rule(id=draft, story=host, hits=1, noise=0)",see:{t:"condition",id:"s-condition"},near:[{k:"if",cond:"rule.err",html:"Read the red message. Compare the name in the condition with the name of the part."},{k:"if",cond:"rule.tested == 1",html:"It works, and it finds exactly the one from yesterday. Now &quot;Save and switch on&quot;."}],hints:["Open the draft and press &quot;Test it&quot;.","The message says which name the condition uses, and which parts exist.","In the condition, write <code>selection</code> with an i. Then &quot;Test it&quot; again, and &quot;Save and switch on&quot;."],learnHtml:"The most common mistake of all: a name with a missing letter. A SIEM that does not check this would let the rule run for months, and it would never find anything.",answer:{steps:["In the condition, write <code>selection</code> with an i.","Then &quot;Test it&quot; again, and &quot;Save and switch on&quot;."]},titleHtml:"<strong>Program without a signature, started from Temp</strong> is a draft with a mistake. Press &quot;Test it&quot;, read the message, repair it, and switch it on"},{id:"first",title:"Now your own rule. It shall find **any shell that DocWriter starts**: the parent is `docwriter.exe`, the program `powershell.exe` or `cmd.exe`. Save it. How many events does it find in seven days?",type:"answer_submitted",prompt:"Number",accept:["16","sixteen"],see:{t:"detection",id:"s-detection"},near:[{k:"ans",v:"1",html:"Does your rule also look for <code>cmd.exe</code>? The task wants both shells."},{k:"ans",v:"19",html:"That is every PowerShell. The parent must be docwriter.exe."},{k:"if",cond:"rule.err",html:"The red message says what is wrong. Often it is the number of spaces at the beginning of a line."}],hints:["&quot;New rule&quot;. The frame is already there. You need <code>ParentImage|endswith</code> and <code>Image|endswith</code>.","Below <code>selection</code>: <code>ParentImage|endswith: \\docwriter.exe</code>, and below <code>Image|endswith:</code> a list with <code>- \\powershell.exe</code> and <code>- \\cmd.exe</code>, each two spaces further in.","&quot;Save and switch on&quot;. The number on the right, &quot;Events found&quot;, is <strong>16</strong>."],learnHtml:"You put a thought into words: a word processor starts a shell. Two fields, one of them with two possible values. No name of a file, no address, only behaviour.",answer:{v:"16"},titleHtml:"Now your own rule. It shall find <strong>any shell that DocWriter starts</strong>: the parent is <code>docwriter.exe</code>, the program <code>powershell.exe</code> or <code>cmd.exe</code>. Save it. How many events does it find in seven days?"},{id:"noise",title:"Only one of these is the attack. The others are the same harmless helper of DocWriter each time. Which file does it start?",type:"answer_submitted",prompt:"....cmd",accept:["merge.cmd","C:\\Program Files\\DocWriter\\addins\\merge.cmd"],see:{t:"Tuning",id:"s-tuning"},near:[{k:"ans",v:"cmd.exe",html:"That is the shell. Which file does it start, behind <code>/c</code>?"},{k:"ans",v:"docwriter.exe",html:"That is the parent. Which file stands at the end of the command?"}],hints:["Look at the list on the right. What is the same in almost all lines?","They come from ws-28 and ws-29, Ruth and Simon, with <code>cmd.exe /c</code> and a file.","The file is <strong>merge.cmd</strong>, a helper of DocWriter for form letters."],learnHtml:"Fifteen false alerts in a week, and one real one. If you leave it like this, somebody will switch the rule off on Friday, and with it the one real alert.",answer:{v:"merge.cmd"},titleHtml:"Only one of these is the attack. The others are the same harmless helper of DocWriter each time. Which file does it start?"},{id:"filter",title:"Take the helper out with a **filter**, so that only the attack is left",detail:"Filter as little as possible: this one file, not every cmd.exe",type:"simulated_state",condition:"rule(story=host, role=proc, hits=1, noise=0) && rulehas(filter) && ruletextLike(/docwriter[\\s\\S]*merge\\.cmd/i) && ruletextLike(/docwriter[\\s\\S]*cmd\\.exe/i)",see:{t:"Tuning",id:"s-tuning"},near:[{k:"if",cond:"rulehas(filter) && !rule(story=host, role=proc, hits=1, noise=0)",html:"The filter is there, but the rest does not fit yet. After the test, exactly one event must be left: PowerShell on ws-21."},{k:"if",cond:"rule(story=host, role=proc, hits=1, noise=0) && !ruletextLike(/docwriter[\\s\\S]*merge\\.cmd/i)",html:"Only the attack is left, but not because of the helper file. Keep cmd.exe in the selection, and filter <code>merge.cmd</code>."}],hints:["Add a second part beside <code>selection</code>, for example <code>filter:</code>, with the field <code>CommandLine|contains</code>.","<code>CommandLine|contains: \\addins\\merge.cmd</code>, and the condition becomes <code>selection and not filter</code>.","Press &quot;Test it&quot;: 1 event is left, on ws-21. Then save."],learnHtml:"Every filter is a hole in the net. This one is as small as it can be: one file in one folder in which normal users may not write.",answer:{steps:["Press &quot;Test it&quot;: 1 event is left, on ws-21.","Then save."]},titleHtml:"Take the helper out with a <strong>filter</strong>, so that only the attack is left",detailHtml:"Filter as little as possible: this one file, not every cmd.exe"},{id:"words",title:"Somebody will get this alert at three in the morning. Complete the rule: a level, `falsepositives`, and tags of ATT&CK",type:"simulated_state",condition:"rulehas(filter) && rulehas(fp) && rulehas(tags) && ruletextLike(/docwriter[\\s\\S]*attack\\.t1/i)",see:{t:"A good rule at three in the morning",id:"s-a-good-rule-at-three-in-the-morning"},near:[{k:"if",cond:"rulehas(fp) && !rulehas(tags)",html:"Only the tags are missing. They begin with <code>attack.</code>."}],hints:["The example in <code>~/rules/example-filter.yml</code> has all of them.","<code>falsepositives:</code> and <code>tags:</code> are lists. For PowerShell, the technique is <code>attack.t1059.001</code>.","Add <code>level: high</code>, below <code>falsepositives:</code> the line <code>  - form letters with another helper</code>, and below <code>tags:</code> the line <code>  - attack.t1059.001</code>. Save."],learnHtml:"The person who gets this alert does not know you, and has not read this lab. Three lines help: how bad is it, what could it be otherwise, and where can I read more?",answer:{steps:["Add <code>level: high</code>, below <code>falsepositives:</code> the line <code>  - form letters with another helper</code>, and below <code>tags:</code> the line <code>  - attack.t1059.001</code>.","Save."]},titleHtml:"Somebody will get this alert at three in the morning. Complete the rule: a level, <code>falsepositives</code>, and tags of ATT&amp;CK"},{id:"when",title:"If this rule had been there last week: at what time would it have made its alert on 17 November?",type:"answer_submitted",prompt:"hh:mm",accept:["14:06","14:06:29"],see:{t:"Test both sides",id:"s-test-both-sides"},near:[{k:"ans",v:"14:22",html:"That was the harmless helper of Ruth. Look at ws-21."}],hints:["The list on the right shows the time of each event.","Or search: <code>ParentImage=*docwriter.exe Image=*powershell.exe</code>.","<strong>14:06</strong>, on 17 November."],learnHtml:"Twelve seconds after the click on the document. A person was at the desk, and could have called Tyler before the program had looked around. That is what a rule is for.",answer:{v:"14:06"},titleHtml:"If this rule had been there last week: at what time would it have made its alert on 17 November?"},{id:"nc",title:"Repair the rule **Tool for remote control: nc**. It shall look at the name of the program, not for two letters somewhere in the command",type:"simulated_state",condition:"rule(id=nc, hits=0, noise=0) && ruletextLike(/Image\\|endswith:[\\s\\S]*\\\\nc(64)?\\.exe/i)",see:{t:"Tuning",id:"s-tuning"},near:[{k:"if",cond:"rule(id=nc, hits=0, noise=200)",html:"Look at the list on the right: what still fits, and why?"},{k:"if",cond:"ruletextLike(/Image\\|endswith:\\s*'?nc\\.exe/i)",html:"Nearly. Without the backslash, <code>sync.exe</code> fits as well."}],hints:["Not the field <code>CommandLine</code>, but the field <code>Image</code>. And not <code>contains</code>, but the end.","<code>Image|endswith: \\nc.exe</code>. The backslash makes sure that <code>sync.exe</code> does not fit.","Replace the line, press &quot;Test it&quot; (0 events: nobody has used it, good), and save."],learnHtml:"You know this rule from lab 7, where it took a document for a weapon. 147 false alerts a week. It asks the wrong question: two letters anywhere, instead of the name of a program.",answer:{steps:["Replace the line, press &quot;Test it&quot; (0 events: nobody has used it, good), and save."]},titleHtml:"Repair the rule <strong>Tool for remote control: nc</strong>. It shall look at the name of the program, not for two letters somewhere in the command"},{id:"corr",title:"Now something that no single event shows: one address with failed VPN sign-ins for **10 or more different users** within an hour. Write it as a correlation",detail:"`~/rules/example-count.yml` is nearly the same",type:"simulated_state",condition:"rulehas(value_count) && rule(story=spray, role=spray, hits=24, noise=0)",see:{t:"Counting over time",id:"s-counting-over-time"},near:[{k:"if",cond:"rulehas(event_count) && !rulehas(value_count)",html:"<code>event_count</code> counts all events. You want <strong>different</strong> users: <code>value_count</code>, with <code>field: user</code>."},{k:"if",cond:"rule.err",html:"The red message helps. The name below <code>rules:</code> must be the same as <code>name:</code> in the first part."},{k:"if",cond:"rulehas(value_count)",html:"It is saved. Does it find 71 events of 203.0.113.140, and nothing else? Check the logsource and the number."}],hints:["<code>cat ~/rules/example-count.yml</code> in the terminal, or open it in the editor. Copy it into a new rule.","Change three things: the logsource is <code>category: vpn</code> (instead of product and service), the name for example <code>vpn_failure</code> in <strong>both</strong> places, and <code>gte: 10</code>.","The selection stays <code>action: failure</code>, <code>group-by</code> is <code>src</code>, <code>field</code> is <code>user</code>. Test, then save."],learnHtml:"Now the rule that was missing in lab 9. No single line is suspicious. Only the count is: many different names, one address, one hour.",answer:{steps:["The selection stays <code>action: failure</code>, <code>group-by</code> is <code>src</code>, <code>field</code> is <code>user</code>.","Test, then save."]},titleHtml:"Now something that no single event shows: one address with failed VPN sign-ins for <strong>10 or more different users</strong> within an hour. Write it as a correlation",detailHtml:"<code>~/rules/example-count.yml</code> is nearly the same"},{id:"alerts",title:"How many **alerts** does this rule make in the seven days, from its 71 events?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Counting over time",id:"s-counting-over-time"},near:[{k:"ans",v:"71",html:"These are the events. The number of alerts stands beside it."},{k:"ans",v:"3",html:"Is your timespan 1h? With 10m there would be three."}],hints:["&quot;Test it&quot;, and look at the two numbers on the right.","The first one is the number of events, the second one the number of alerts.","<strong>2</strong>, one for each hour in which the limit was passed."],learnHtml:"71 events, and only two lines in the queue. That is the second reason for correlations: the analyst sees one story, not 71 single lines.",answer:{v:"2"},titleHtml:"How many <strong>alerts</strong> does this rule make in the seven days, from its 71 events?"},{id:"tune",title:"**Several wrong passwords for one account** makes one alert too many: Grace, on Monday. Raise its limit, but only so far that it still finds the attack on `adm-owen`",type:"simulated_state",condition:"rule(id=pw-many, story=spray, role=admin, hits=5, noise=0)",see:{t:"Test both sides",id:"s-test-both-sides"},near:[{k:"if",cond:"rule(id=pw-many, story=spray, role=admin, hits=5, noise=9) && !rule(id=pw-many, story=spray, role=admin, hits=5, noise=0)",html:"The attack is still found, and Grace too. A little higher."},{k:"if",cond:"rule.pw-many == on",html:"Saved. Does the test still show adm-owen? If not, the limit is too high."}],hints:["Open the rule, and find the number at the end, behind <code>gte:</code>.","Change it to 5, and press &quot;Test it&quot;. Which alerts are left?","<code>gte: 5</code> or <code>gte: 6</code>: only adm-owen is left. Save."],learnHtml:"Grace made four mistakes on a Monday, somebody else made six on an administrator account. The right limit lies between the two. One step further, and the attack is invisible.",answer:{steps:["<code>gte: 5</code> or <code>gte: 6</code>: only adm-owen is left.","Save."]},titleHtml:"<strong>Several wrong passwords for one account</strong> makes one alert too many: Grace, on Monday. Raise its limit, but only so far that it still finds the attack on <code>adm-owen</code>"}],flags:[],quiz:[{id:"q1",prompt:"Why do you write a rule in Sigma, and not directly in the language of your SIEM?",options:["Sigma is faster","The SIEM does not allow other languages","Sigma rules were tested by others and never make mistakes","One rule can be translated for every SIEM"],correct:3,explanation:"Sigma is only a format, a text with a fixed form. A program translates it into the search language of the product. That is why there are thousands of free rules.",promptHtml:"Why do you write a rule in Sigma, and not directly in the language of your SIEM?",optionsHtml:["Sigma is faster","The SIEM does not allow other languages","Sigma rules were tested by others and never make mistakes","One rule can be translated for every SIEM"],explHtml:"Sigma is only a format, a text with a fixed form. A program translates it into the search language of the product. That is why there are thousands of free rules."},{id:"q2",prompt:"A selection has three lines with different fields, and one field has a list of two values. What must be true?",options:["Everything","All lines, and for the list one of the values","Only the first line","One of the lines, and both values"],correct:1,explanation:"Fields below each other are joined with AND, values in a list with OR. With |all, every value of the list must fit.",promptHtml:"A selection has three lines with different fields, and one field has a list of two values. What must be true?",optionsHtml:["Everything","All lines, and for the list one of the values","Only the first line","One of the lines, and both values"],explHtml:"Fields below each other are joined with AND, values in a list with OR. With |all, every value of the list must fit."},{id:"q3",prompt:"Your rule finds 15 harmless events with cmd.exe. Which filter is best?",options:["Leave out cmd.exe altogether","Leave out the two laptops on which it happens","Leave out the user ruth","The one file that is harmless"],correct:3,explanation:"Every filter is a hole. If you leave out a laptop or a program, the attacker is invisible there. Make the hole as small as possible.",promptHtml:"Your rule finds 15 harmless events with cmd.exe. Which filter is best?",optionsHtml:["Leave out cmd.exe altogether","Leave out the two laptops on which it happens","Leave out the user ruth","The one file that is harmless"],explHtml:"Every filter is a hole. If you leave out a laptop or a program, the attacker is invisible there. Make the hole as small as possible."},{id:"q4",prompt:"You raise a limit from 4 to 20, and there are no false alerts any more. Why is that not a success yet?",options:["Because the rule becomes slower","Because false alerts are useful for the training of new people","Because 20 is an even number","Because it must still find the attack"],correct:3,explanation:"Silence is easy to get. After every change, test both: does the noise go away, and does the known attack stay?",promptHtml:"You raise a limit from 4 to 20, and there are no false alerts any more. Why is that not a success yet?",optionsHtml:["Because the rule becomes slower","Because false alerts are useful for the training of new people","Because 20 is an even number","Because it must still find the attack"],explHtml:"Silence is easy to get. After every change, test both: does the noise go away, and does the known attack stay?"},{id:"q5",prompt:"An attacker reads your rule and renames nc.exe to notes.exe. What follows?",options:['A rule about behaviour, such as "office starts a shell", is harder to avoid than one about a name',"All names must be forbidden","He must first delete the logs","Rules are useless"],correct:0,explanation:"Names, addresses and hashes are changed in a minute. What he must do to reach his goal is much harder to change.",promptHtml:"An attacker reads your rule and renames nc.exe to notes.exe. What follows?",optionsHtml:["A rule about behaviour, such as &quot;office starts a shell&quot;, is harder to avoid than one about a name","All names must be forbidden","He must first delete the logs","Rules are useless"],explHtml:"Names, addresses and hashes are changed in a minute. What he must do to reach his goal is much harder to change."}],groups:[{title:"Read and repair",checks:["read","fix"]},{title:"Your own rule",checks:["first","noise","filter","words","when"]},{title:"Better rules",checks:["nc","corr","alerts","tune"]}],walk:`<ol>
<li>Click on the rule in the list. Look under <code>selection</code>.</li>
<li>Open the draft, &quot;Test it&quot;. The message says which name does not exist.</li>
<li>&quot;New rule&quot;. Two fields: <code>ParentImage|endswith</code> and <code>Image|endswith</code> with a list. &quot;Save and switch on&quot;.</li>
<li>Look at the list on the right.</li>
<li>Add a part <code>filter</code> and change the condition.</li>
<li>Add <code>level</code>, <code>falsepositives</code> and <code>tags</code>.</li>
<li>The time stands beside the event.</li>
<li>Open the rule and change one line.</li>
<li>&quot;New rule&quot;. Copy the example, change logsource, names and number.</li>
<li>The second number on the right.</li>
<li>Open it, change <code>gte</code>, and test.</li>
</ol>
`,lessonHtml:`<p>You found the hidden program in lab 10, by looking. A rule looks too, but every five minutes, on all computers, also at Christmas. Writing good rules is a profession of its own: <strong>detection engineering</strong>. It has more in common with gardening than with magic. You plant a rule, watch what comes, and pull out weeds.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a Sigma rule consists of</li>
<li>Selection, filter and condition</li>
<li>How to test a rule against old data, and why both sides count</li>
<li>Rules that count over time</li>
<li>What makes a rule good at three in the morning</li>
</ul>
<h2 id="s-sigma">Sigma</h2>
<p><strong>Sigma</strong> is an open format for detection rules. A rule is a text in YAML. A program translates it into the language of your SIEM. So you can use rules that others have written, and yours survive the next change of product.</p>
<pre><code class="language-yaml">title: Program started from the folder Downloads
logsource:
  category: process_creation
  product: windows
detection:
  selection:
    Image|contains: \\Downloads\\
    Image|endswith: .exe
  filter_admins:
    user|startswith: adm-
  condition: selection and not filter_admins
falsepositives:
  - setup programs of administrators
level: medium
tags:
  - attack.execution
  - attack.t1204.002
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Question</th>
</tr>
</thead>
<tbody><tr>
<td><code>title</code></td>
<td>What has happened? Written for a tired person</td>
</tr>
<tr>
<td><code>logsource</code></td>
<td>In which logs? <code>category: process_creation</code> are the started programs, EventID 1</td>
</tr>
<tr>
<td><code>detection</code></td>
<td>What must stand there?</td>
</tr>
<tr>
<td><code>condition</code></td>
<td>How do the parts belong together?</td>
</tr>
<tr>
<td><code>falsepositives</code></td>
<td>Which harmless reasons do you know already?</td>
</tr>
<tr>
<td><code>level</code></td>
<td>informational, low, medium, high, critical</td>
</tr>
<tr>
<td><code>tags</code></td>
<td>Which technique of ATT&amp;CK is it? (module 24)</td>
</tr>
</tbody></table></div>
<p>In YAML, the <strong>spaces at the beginning</strong> of a line carry the meaning: two more for every step inwards, never a tab.</p>
<h3 id="s-detection">detection</h3>
<p>You choose the names of the parts yourself. Usually one is called <code>selection</code> and the harmless ones <code>filter</code>.</p>
<ul>
<li>Several <strong>fields</strong> below each other: <strong>all</strong> must fit (AND).</li>
<li>Several <strong>values</strong> in a list: <strong>one</strong> is enough (OR).</li>
</ul>
<pre><code class="language-yaml">  selection:
    ParentImage|endswith: \\winword.exe       and
    Image|endswith:
      - \\powershell.exe                      this or
      - \\cmd.exe                             that
</code></pre>
<p>After the name of the field you may put a <strong>modifier</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Modifier</th>
<th>Fits if</th>
</tr>
</thead>
<tbody><tr>
<td>none</td>
<td>The whole value is equal. <code>*</code> stands for anything</td>
</tr>
<tr>
<td><code>|contains</code></td>
<td>It stands somewhere in it</td>
</tr>
<tr>
<td><code>|startswith</code>, <code>|endswith</code></td>
<td>At the beginning, at the end</td>
</tr>
<tr>
<td><code>|re</code></td>
<td>A regular expression</td>
</tr>
<tr>
<td><code>|cidr</code></td>
<td>An address in this network</td>
</tr>
<tr>
<td><code>|gt</code>, <code>|gte</code>, <code>|lt</code>, <code>|lte</code></td>
<td>Larger, larger or equal, smaller...</td>
</tr>
<tr>
<td><code>|contains|all</code></td>
<td>All values of the list stand in it</td>
</tr>
</tbody></table></div>
<p>For programs, <code>|endswith: \\powershell.exe</code> with the backslash is best. It fits every folder, but not a program called <code>my-powershell.exe</code>.</p>
<h3 id="s-condition">condition</h3>
<pre><code class="language-yaml">  condition: selection
  condition: selection and not filter
  condition: selection and not 1 of filter_*       none of the parts that begin with filter_
  condition: 1 of selection_*
</code></pre>
<p>The names must be written exactly as above. A typing error here is the most common mistake.</p>
<h2 id="s-test-both-sides">Test both sides</h2>
<p>A rule can be wrong in two ways:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>The rule says alert</th>
<th>The rule says nothing</th>
</tr>
</thead>
<tbody><tr>
<td><strong>It is an attack</strong></td>
<td>Right</td>
<td><strong>Missed.</strong> Nobody notices</td>
</tr>
<tr>
<td><strong>It is harmless</strong></td>
<td><strong>False alert.</strong> Costs time</td>
<td>Right</td>
</tr>
</tbody></table></div>
<p>Everybody complains about false alerts. Nobody complains about missed attacks, because nobody knows about them. So test every rule <strong>twice</strong>: does it find the attack that you know? And what else does it find in a week of normal life?</p>
<p>&quot;Test it&quot; does exactly this in Watchroom: it lets the rule run over the last seven days.</p>
<h2 id="s-tuning">Tuning</h2>
<p>The first version nearly always finds too much. Then you have three ways:</p>
<ol>
<li><strong>More exact</strong>: another field, <code>endswith</code> instead of <code>contains</code>. Always try this first.</li>
<li><strong>A filter</strong> for the harmless thing that you know.</li>
<li><strong>A limit</strong> that is higher.</li>
</ol>
<p>A filter is a <strong>hole</strong>, and an attacker can climb through it. Make it as small as possible: this one file in this one folder, not &quot;all cmd.exe&quot;, not &quot;the laptop of Ruth&quot;. Write down why it is there. And after every change, test both sides again.</p>
<h2 id="s-counting-over-time">Counting over time</h2>
<p>A wrong password is nothing. Twenty different names from one address within an hour are an attack. No single event shows this, so the rule must count. In Sigma this is a second document, a <strong>correlation</strong>, separated by three dashes:</p>
<pre><code class="language-yaml">title: Any failed ssh sign-in
name: ssh_failure
logsource:
  product: linux
  service: sshd
detection:
  selection:
    action: failure
  condition: selection
---
title: One address tries many names with ssh
correlation:
  type: value_count              count different values of a field
  rules:
    - ssh_failure                the rule above, by its name
  group-by:
    - src                        separately for each address
  timespan: 1h
  condition:
    field: user
    gte: 5                       5 or more
level: medium
</code></pre>
<ul>
<li><code>type: event_count</code> counts events: &quot;4 wrong passwords for one user in 10 minutes&quot;.</li>
<li><code>type: value_count</code> counts <strong>different</strong> values: &quot;10 different users for one address&quot;.</li>
<li>For the VPN of Harbourline the logsource is <code>category: vpn</code>, for the mail gateway <code>category: email</code>. These two are names of Watchroom, not of the official list.</li>
</ul>
<h2 id="s-a-good-rule-at-three-in-the-morning">A good rule at three in the morning</h2>
<ul>
<li>The title says what happened, not how the rule works.</li>
<li>Somebody can <strong>do</strong> something with the alert. If the answer is always &quot;aha&quot;, switch it off.</li>
<li>It is about <strong>behaviour</strong>, not only about names. A file is renamed in a second. That a word processor starts a shell is hard to avoid.</li>
<li>It has an owner, a date and a history. Many teams keep their rules in Git, like a program, and test every change automatically.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://sigmahq.io/docs/basics/rules.html" target="_blank" rel="noopener noreferrer">Sigma, main page and documentation</a></li>
<li><a href="https://github.com/SigmaHQ/sigma" target="_blank" rel="noopener noreferrer">Sigma rules on GitHub</a>: thousands of rules to read and learn from</li>
<li><a href="https://github.com/SigmaHQ/sigma-specification/blob/main/specification/sigma-correlation-rules-specification.md" target="_blank" rel="noopener noreferrer">Correlation rules, Sigma specification</a></li>
<li><a href="https://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html" target="_blank" rel="noopener noreferrer">The Pyramid of Pain, David Bianco</a>: why names and addresses are weak signs</li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"13-playbooks",title:"Let the machine do the boring part",summary:"The same three questions for every alert, two hundred times a month. Build playbooks that look things up, block and isolate by themselves, and learn where a person must stay in between.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["soar","automation","playbook","runbook","enrichment","response","approval"],objectives:["Say what a playbook is and what belongs in it","Build an automatic playbook with conditions","Test it against old alerts for benefit and harm","Decide which steps need a person"],standards:{nist:["SP 800-61r3","CSF 2.0 RS.MA","CSF 2.0 RS.MI"],cis:["Control 17"],mitre_attack:["T1078","T1110"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc","risk"],apps:["watchroom","dossier","terminal","files","guide"],open:["watchroom"],banner:"The log of the playbooks:  ~/playbook.log",notify:{title:"Jack has had an idea",body:"Jack: I have built a playbook! Whoever signs in from another country is locked out at once, automatically. We will never have to get up again. Shall I switch it on?",icon:"watchroom"},files:[{path:"/home/learner/playbook.log",age:0,content:`2026-11-16T21:04:11Z playbook="Block password attackers" alert=A-1994 step=lookup result=ok
2026-11-16T21:04:12Z playbook="Block password attackers" alert=A-1994 step=block target=203.0.113.9 result=ok
2026-11-17T02:01:44Z playbook="Block password attackers" alert=A-2003 step=lookup result=ok
2026-11-17T02:01:45Z playbook="Block password attackers" alert=A-2003 step=block target=203.0.113.77 result=error http=401 reason="token expired"
2026-11-17T05:40:02Z playbook="Block password attackers" alert=A-2006 step=lookup result=ok
2026-11-17T05:40:03Z playbook="Block password attackers" alert=A-2006 step=block target=198.51.100.23 result=error http=401 reason="token expired"
2026-11-17T12:22:19Z playbook="Ask the user" alert=A-2011 step=ask target=nancy result=ok
2026-11-17T19:33:50Z playbook="Block password attackers" alert=A-2019 step=lookup result=ok
2026-11-17T19:33:51Z playbook="Block password attackers" alert=A-2019 step=block target=203.0.113.142 result=error http=401 reason="token expired"
2026-11-18T03:12:07Z playbook="Block password attackers" alert=A-2027 step=lookup result=ok
2026-11-18T03:12:08Z playbook="Block password attackers" alert=A-2027 step=block target=203.0.113.77 result=error http=401 reason="token expired"
`}],soc:{page:"books",playbooks:{list:[{id:"vpn",title:"Lock out sign-ins from abroad",rule:"Sign-in from another country",about:"Jack's idea.",steps:["src","disable"],on:!1}],alerts:[{id:"A-1702",rule:"Sign-in from another country",text:"mary, from Spain, Sunday 11:20",truth:"bp",flags:["external","abroad","success","person"],harm:{disable:"Mary Oakley is on holiday, and cannot sign the papers for a ship that is waiting."}},{id:"A-1748",rule:"Sign-in from another country",text:"simon, from Romania, 08:19, after a false mail",truth:"tp",need:["disable"],flags:["external","abroad","success","person"]},{id:"A-1811",rule:"Sign-in from another country",text:"martin, from Denmark, visit at a partner",truth:"bp",flags:["external","abroad","success","person"],harm:{disable:"Martin Olson cannot help anybody, and nobody else has his rights."}},{id:"A-1890",rule:"Sign-in from another country",text:"judy, from the Netherlands, 22:44",truth:"tp",need:["disable"],flags:["external","abroad","success","person","known"]},{id:"A-2022",rule:"Sign-in from another country",text:"paige, from France, trade fair",truth:"bp",flags:["external","abroad","success","person"],harm:{disable:"Paige stands in front of a customer, and cannot open a single price list."}},{id:"A-2026",rule:"Sign-in from another country",text:"peter, from Vietnam, 03:12, after 14 requests",truth:"tp",need:["disable"],flags:["external","abroad","success","person","high"]},{id:"A-1715",rule:"Many wrong passwords from the internet",text:"203.0.113.77, 640 attempts, ssh",truth:"tp",need:["block"],flags:["external","known"]},{id:"A-1722",rule:"Many wrong passwords from the internet",text:"198.51.100.23, 212 attempts, ssh",truth:"tp",need:["block"],flags:["external","known"]},{id:"A-1760",rule:"Many wrong passwords from the internet",text:"192.0.2.88, Keller Ropes: a script with an old password",truth:"bp",flags:["external"],harm:{block:"Keller Ropes is a partner. Their orders do not arrive any more, and nobody knows why."}},{id:"A-1801",rule:"Many wrong passwords from the internet",text:"203.0.113.142, 95 attempts, VPN",truth:"tp",need:["block"],flags:["external","known"]},{id:"A-1833",rule:"Many wrong passwords from the internet",text:"10.20.4.50, sec01: a test of the scanner",truth:"bp",flags:["scanner"],harm:{block:"The own scanner is blocked. Nobody notices for three weeks that no holes are found any more."}},{id:"A-1877",rule:"Many wrong passwords from the internet",text:"203.0.113.140, 71 attempts, 24 users, VPN",truth:"tp",need:["block"],flags:["external"]},{id:"A-1940",rule:"Many wrong passwords from the internet",text:"203.0.113.9, 130 attempts, ssh",truth:"tp",need:["block"],flags:["external","known"]},{id:"A-1730",rule:"One computer knocks at many ports",text:"sec01, Thursday 22:00",truth:"bp",flags:["scanner"]},{id:"A-1784",rule:"One computer knocks at many ports",text:"sec01, Thursday 22:00",truth:"bp",flags:["scanner"]},{id:"A-1852",rule:"One computer knocks at many ports",text:"ws-21, Tuesday 14:31, 200 ports on five servers",truth:"tp",need:["isolate"],flags:["laptop","high"],harm:{close:"ws-21 was looking for its next victim, and the alert was closed as harmless."}},{id:"A-1899",rule:"One computer knocks at many ports",text:"sec01, Thursday 22:00",truth:"bp",flags:["scanner"]},{id:"A-2002",rule:"One computer knocks at many ports",text:"sec01, Tuesday 21:00, extra scan",truth:"bp",flags:["scanner"]},{id:"A-1741",rule:"Hidden program on a computer",text:"ws-21, office program starts a shell",truth:"tp",need:["isolate"],flags:["laptop","high"]},{id:"A-1795",rule:"Hidden program on a computer",text:"ws-25, script of Owen Clarke",truth:"bp",flags:["laptop"],harm:{isolate:"Owen was in the middle of the repair of the mail server."}},{id:"A-1860",rule:"Hidden program on a computer",text:"ws-34, program without a signature from a share",truth:"tp",need:["isolate"],flags:["laptop","high"]},{id:"A-1921",rule:"Hidden program on a computer",text:"web01, a shell started by the web server",truth:"tp",need:["isolate"],flags:["high"],harm:{isolate:"The customer portal is gone, for 3,100 customers, and Mary hears of it from a customer."}},{id:"A-2009",rule:"Hidden program on a computer",text:"ws-31, macro in a mail",truth:"tp",need:["isolate"],flags:["laptop","high"]}]}},risk:{dossier:{title:"Case Files",judge:"Your decision",items:[{id:"alone",name:"May the machine do it alone?",sub:"Six actions",tabs:[{t:"Two questions",body:`Ask two questions about each action:

1. **What if it is wrong?** Who cannot work then, and does anybody notice?
2. **Can it be undone** in a minute?

Cheap and easy to undo: the machine may do it. Expensive or final: a person decides, with all facts already on the table.`}],ask:[{id:"a",label:"Look up who owns an address",options:["Alone","Ask a person first"],want:"Alone",no:"What could go wrong when somebody only reads?"},{id:"b",label:"Block an address that five partners have reported today",options:["Alone","Ask a person first"],want:"Alone",no:"Not ours, known as bad, and unblocked in a minute."},{id:"c",label:"Lock the account of the director at 3 in the morning",options:["Alone","Ask a person first"],want:"Ask a person first",no:"She may be travelling, with a ship waiting for her signature."},{id:"d",label:"Cut off the server with the customer portal",options:["Alone","Ask a person first"],want:"Ask a person first",no:"Who decides about servers at Harbourline? It was in Hannah's first mail."},{id:"e",label:"Close alerts about the scan of sec01 on Thursday at 22:00",options:["Alone","Ask a person first"],want:"Alone",no:"Always the same computer, the same day, the same hour."},{id:"f",label:"Set up a laptop again from scratch",options:["Alone","Ask a person first"],want:"Ask a person first",no:"Can this be undone? What about the evidence, and the photos on it?"}]},{id:"gap",name:"A playbook on paper",sub:"What is missing?",tabs:[{t:"Phishing, version 1",body:`**Playbook: somebody reports a strange mail**

1. Save the mail with its source. Do not click
2. Look up the domain and the address of the sender
3. Search the mail gateway: who else got it?
4. Search the web proxy: who opened the page, who sent something?
5. Lock the accounts of those who typed a password
6. Block domain and address
7. Take the mails out of all mailboxes
8. Close the case`}],ask:[{id:"miss",label:"Which step is missing before the end?",options:["Restart the mail server","Answer the person who reported it, and warn those who may be harmed outside","Print the mail","Delete the logs of the day"],want:"Answer the person who reported it, and warn those who may be harmed outside",no:"Think of lab 8: who was still waiting at the end?"},{id:"who",label:"Step 5 says: lock. What must also stand there, so that it works at night?",options:["Who may do it, and whom to call if it is the director","How long a password must be","The name of the person who clicked","Nothing, everybody knows that"],want:"Who may do it, and whom to call if it is the director",no:"It is three in the morning, and the playbook is all that you have. Which question comes first?"},{id:"when",label:"When is a playbook on paper good?",options:["When it has at least 40 pages","When a new colleague can follow it alone at 3 in the morning","When the auditor has signed it","When it never changes"],want:"When a new colleague can follow it alone at 3 in the morning",no:"Who will read it, and when?"}]}]}}},checks:[{id:"hours",title:'By hand, "who is this address, who is this user, was it here before?" takes 12 minutes. The Watch House has 200 such alerts a month. How many **hours** are that?',type:"answer_submitted",prompt:"Hours",accept:["40","forty"],see:{t:"Kinds of steps",id:"s-kinds-of-steps"},near:[{k:"ans",v:"2400",html:"That is minutes. Divide by 60."}],hints:["200 times 12 minutes. Then turn minutes into hours.","2400 minutes, divided by 60.","<strong>40</strong> hours"],learnHtml:"A whole working week, every month, for three questions that never change. This is the number that convinces a director. Nobody buys &quot;automation&quot;, but everybody understands &quot;one week back&quot;.",answer:{v:"40"},titleHtml:"By hand, &quot;who is this address, who is this user, was it here before?&quot; takes 12 minutes. The Watch House has 200 such alerts a month. How many <strong>hours</strong> are that?"},{id:"jack",title:"Open Jack's playbook **Lock out sign-ins from abroad** and test it with the old alerts. How often would it have done **harm**?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Test it",id:"s-test-it"},near:[{k:"ans",v:"6",html:"That is the number of alerts. How many times was somebody harmed?"},{k:"ans",v:"0",html:"Press &quot;Test with old alerts&quot; first."}],hints:["Page Playbooks. Click on &quot;Lock out sign-ins from abroad&quot;.","Press &quot;Test with old alerts&quot;. Four numbers appear.","Harm done: <strong>3</strong>. Mary, Martin and Paige are locked out."],learnHtml:"The idea is not stupid. It stops all three attackers. But ask Paige, Martin and Mary what they think of it. You can do that before it happens: with old alerts.",answer:{v:"3"},titleHtml:"Open Jack&#39;s playbook <strong>Lock out sign-ins from abroad</strong> and test it with the old alerts. How often would it have done <strong>harm</strong>?"},{id:"vpn",title:"Repair it: no harm any more, and all three attacks stopped",type:"simulated_state",condition:"kv(pb.vpn.harm, 0) && kv(pb.vpn.stopped, 3)",see:{t:"Conditions",id:"s-conditions"},near:[{k:"if",cond:"kv(pb.vpn.harm, 0) && kv(pb.vpn.stopped, 0)",html:"No harm, but no attack stopped either. The lock must still be there, after the question."},{k:"if",cond:"kv(pb.vpn.stopped, 1)",html:"The condition is too strict: only one attacker was on the list. Ask a person instead."},{k:"if",cond:"kv(pb.vpn.harm, 3)",html:"Still three. The question must come <strong>before</strong> the lock. Move it up with the arrow."}],hints:["No condition in the list tells Paige from Peter. Who could?","Add the step &quot;Ask a person, and wait&quot;. It must stand before the lock.","New steps are added at the end. So add &quot;Ask a person, and wait&quot;, and move it up with the arrow. Then test again."],learnHtml:"All six look the same to the machine: another country, the right password, the second factor accepted. The difference is known only to people. So the machine prepares, and a person decides.",answer:{steps:["New steps are added at the end.","So add &quot;Ask a person, and wait&quot;, and move it up with the arrow.","Then test again."]},titleHtml:"Repair it: no harm any more, and all three attacks stopped"},{id:"live",title:"Now switch it on",type:"simulated_state",condition:"kv(pb.vpn, on) && kv(pb.vpn.harm, 0) && kv(pb.vpn.stopped, 3)",see:{t:"Test it",id:"s-test-it"},near:[{k:"if",cond:"kv(pb.vpn, on)",html:"It is on, but the last test was not clean. Repair it and test again."}],hints:["The button is beside &quot;Test with old alerts&quot;.","Press &quot;Switch it on&quot;."],learnHtml:"Now it saves time and harms nobody: all facts on one page, one question, ten seconds. Watchroom refuses to switch on a playbook that was never tested. You should do the same.",answer:{steps:["Press &quot;Switch it on&quot;."]},titleHtml:"Now switch it on"},{id:"block",title:"Make a new playbook for **Many wrong passwords from the internet**. It shall block attackers **without asking anybody**, and never do harm. Test it: at least 4 attacks stopped",type:"simulated_state",condition:"book(Many wrong passwords from the internet, stopped=4, harm=0, asked=0)",see:{t:"Conditions",id:"s-conditions"},near:[{k:"if",cond:"book(Many wrong passwords from the internet, stopped=1, asked=1)",html:"It works, but it asks a person each time. Here the task wants it without a question."},{k:"if",cond:"book(Many wrong passwords from the internet, stopped=5)",html:"All stopped, but somebody was harmed. Look at the red sentences."}],hints:["&quot;New playbook...&quot;, choose the rule. First try only &quot;Block the address&quot;, and test. Whom does it hit?","&quot;The address is not one of ours&quot; saves the scanner, but not Keller Ropes. Which condition is true only for attackers?","Steps: &quot;Look up the address&quot;, &quot;Only go on if&quot; with &quot;the address is on the list of indicators&quot;, &quot;Block the address&quot;. Test."],learnHtml:"Here nobody needs to be asked, if the condition is right. Two of the seven are not attackers: a partner with an old password, and our own scanner. Blocking them would hurt.",answer:{steps:["Steps: &quot;Look up the address&quot;, &quot;Only go on if&quot; with &quot;the address is on the list of indicators&quot;, &quot;Block the address&quot;.","Test."]},titleHtml:"Make a new playbook for <strong>Many wrong passwords from the internet</strong>. It shall block attackers <strong>without asking anybody</strong>, and never do harm. Test it: at least 4 attacks stopped"},{id:"left",title:"One real attack was not blocked by it. It waits for a person now. Which alert?",type:"answer_submitted",prompt:"A-....",accept:["A-1877","1877"],see:{t:"Conditions",id:"s-conditions"},near:[{k:"ans",v:"A-1760",html:"That is Keller Ropes, a partner. Not an attack."},{k:"ans",v:"A-1833",html:"That is our own scanner. Not an attack."}],hints:["Look at the results of your test, line by line.","One line is a real attack, and the machine says: &quot;A person looks at it&quot;.","<strong>A-1877</strong>: 71 attempts with 24 users. You know it from lab 9. Its address was not on any list yet."],learnHtml:"Four are gone by themselves, and one needs your eyes. That is how it should be. The machine takes what is clear, and you have time for what is not.",answer:{v:"A-1877"},titleHtml:"One real attack was not blocked by it. It waits for a person now. Which alert?"},{id:"scan",title:"Another one, for **One computer knocks at many ports**: it shall close the alerts about our own scanner, and only these",type:"simulated_state",condition:"book(One computer knocks at many ports, harm=0, does=close, closed=4)",see:{t:"Before every action",id:"s-before-every-action"},near:[{k:"if",cond:"book(One computer knocks at many ports, does=close) && !book(One computer knocks at many ports, does=close, harm=0)",html:"A real attack was closed, and nobody looked at it. Put a condition before &quot;Close&quot;."},{k:"if",cond:"book(One computer knocks at many ports, does=close, harm=0) && !book(One computer knocks at many ports, does=close, harm=0, closed=4)",html:"No harm, but not all four alerts were closed. Which condition is true for our own scanner?"}],hints:["&quot;New playbook...&quot; for &quot;One computer knocks at many ports&quot;. Which condition describes our scanner?","&quot;Only go on if&quot;, &quot;the address is our own scanner&quot;, and then &quot;Close the alert as harmless&quot;.","Test it: four alerts closed, and the one of ws-21 is still open."],learnHtml:"Closing an alert is an action, too, and a dangerous one: nobody will ever look at it again. So the condition must be as narrow as possible.",answer:{steps:["Test it: four alerts closed, and the one of ws-21 is still open."]},titleHtml:"Another one, for <strong>One computer knocks at many ports</strong>: it shall close the alerts about our own scanner, and only these"},{id:"iso",title:"And one for **Hidden program on a computer**: isolate infected **laptops** at once, without asking. Servers and the scripts of the administrators must be left for a person",type:"simulated_state",condition:"book(Hidden program on a computer, stopped=3, harm=0, asked=0)",see:{t:"Before every action",id:"s-before-every-action"},near:[{k:"if",cond:"book(Hidden program on a computer, stopped=4)",html:"web01 was cut off, too, or somebody was asked. Add the condition &quot;the computer is a laptop, not a server&quot;."},{k:"if",cond:"book(Hidden program on a computer, stopped=3)",html:"Three stopped. Is the harm 0? Owen&#39;s laptop is also a laptop, but the severity there was not high."}],hints:["&quot;New playbook...&quot; for &quot;Hidden program on a computer&quot;. Three alerts are laptops with a clear finding. One is a script of Owen, one is web01.","You need two conditions, one after the other. What do the three have in common?","&quot;Only go on if&quot; the severity is high or critical, &quot;Only go on if&quot; the computer is a laptop, then &quot;Cut off the computer&quot;. Test."],learnHtml:"For a laptop, five minutes make the difference between one infected computer and ten. For a server, the cure can be worse than the illness. So the playbook must know which one it has.",answer:{steps:["&quot;Only go on if&quot; the severity is high or critical, &quot;Only go on if&quot; the computer is a laptop, then &quot;Cut off the computer&quot;.","Test."]},titleHtml:"And one for <strong>Hidden program on a computer</strong>: isolate infected <strong>laptops</strong> at once, without asking. Servers and the scripts of the administrators must be left for a person"},{id:"alone",title:'**Case Files**, "May the machine do it alone?"',type:"simulated_state",condition:"case.alone == ok",see:{t:"Before every action",id:"s-before-every-action"},near:[{k:"if",cond:"app(dossier) && case.alone != ok",html:"The red sentence under a wrong answer asks one of the two questions."}],hints:["Think of the person who is hit, not of the attacker.","Reading is always allowed. Known, small, and easy to undo: allowed. Director, server, final: ask.","a) Alone, b) Alone, c) Ask a person first, d) Ask a person first, e) Alone, f) Ask a person first."],learnHtml:"There is no list in any book that decides this for you. But two questions do: what if it is wrong, and can it be undone?",answer:{steps:["a) Alone, b) Alone, c) Ask a person first, d) Ask a person first, e) Alone, f) Ask a person first."]},titleHtml:"<strong>Case Files</strong>, &quot;May the machine do it alone?&quot;"},{id:"gap",title:'Not everything is done by a machine. **Case Files**, "A playbook on paper": what is missing?',type:"simulated_state",condition:"case.gap == ok",see:{t:"Playbooks",id:"s-playbooks"},near:[{k:"if",cond:"app(dossier) && case.gap != ok",html:"Read the red sentence under the wrong answer, and imagine yourself alone at night."}],hints:["Think back to lab 8. What did you do at the very end?","A step for people, a name for decisions, and a reader at three in the morning.","&quot;Answer the person who reported it, and warn those who may be harmed outside&quot;, &quot;Who may do it, and whom to call if it is the director&quot;, &quot;When a new colleague can follow it alone at 3 in the morning&quot;."],learnHtml:"Technically, this page is complete. But the people are missing: Karen, who has reported it, and the five partners who were about to pay to a false account.",answer:{steps:["&quot;Answer the person who reported it, and warn those who may be harmed outside&quot;, &quot;Who may do it, and whom to call if it is the director&quot;, &quot;When a new colleague can follow it alone at 3 in the morning&quot;."]},titleHtml:"Not everything is done by a machine. <strong>Case Files</strong>, &quot;A playbook on paper&quot;: what is missing?"},{id:"log",title:'The older playbook "Block password attackers" is switched on, but since yesterday it has blocked nobody. Read `~/playbook.log`. What is the reason?',type:"answer_submitted",prompt:"Reason",accept:["token expired","the token expired","401 token expired","/^(http )?401\\b.*/","/^.*token (has |is )?expired.*$/"],see:{t:"Watch the machine",id:"s-watch-the-machine"},near:[{k:"ans",v:"error",html:"That is the result. The reason stands behind it."}],hints:["<code>cat ~/playbook.log</code>. What do the lines with an error have in common?","<code>grep error ~/playbook.log</code>. The reason stands at the end.","The firewall no longer accepts the key of the playbook: <strong>token expired</strong>."],learnHtml:"The attackers were not blocked, and everybody believed that they were. This is worse than no automation at all, because without it somebody would have looked.",answer:{v:"token expired"},titleHtml:"The older playbook &quot;Block password attackers&quot; is switched on, but since yesterday it has blocked nobody. Read <code>~/playbook.log</code>. What is the reason?"},{id:"since",title:"For how many alerts has it failed silently?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Watch the machine",id:"s-watch-the-machine"},near:[{k:"ans",v:"11",html:"These are all lines. Count only those with <code>result=error</code>."}],hints:["Count the lines with an error.","<code>grep -c &#39;result=error&#39; ~/playbook.log</code>","<strong>4</strong>"],learnHtml:"Four attackers had a free night and a free day. One small rule, &quot;make an alert if a step fails&quot;, would have told you at 02:01.",answer:{v:"4"},titleHtml:"For how many alerts has it failed silently?"}],flags:[],quiz:[{id:"q1",prompt:"Which step should be automated first?",options:["Looking up facts for every alert","Setting up computers again","Locking the account of the director","Talking to the press"],correct:0,explanation:"It only reads, so it can do no harm. And it saves the most time, because it is needed for every single alert.",promptHtml:"Which step should be automated first?",optionsHtml:["Looking up facts for every alert","Setting up computers again","Locking the account of the director","Talking to the press"],explHtml:"It only reads, so it can do no harm. And it saves the most time, because it is needed for every single alert."},{id:"q2",prompt:'What does "ask a person, and wait" change in a playbook?',options:["It makes the playbook useless, because it must wait","The attacker is informed","The machine prepares, a person decides","Nothing at all"],correct:2,explanation:"This is the best of both: speed for the dull part, judgement for the dangerous one. It is often called human in the loop.",promptHtml:"What does &quot;ask a person, and wait&quot; change in a playbook?",optionsHtml:["It makes the playbook useless, because it must wait","The attacker is informed","The machine prepares, a person decides","Nothing at all"],explHtml:"This is the best of both: speed for the dull part, judgement for the dangerous one. It is often called human in the loop."},{id:"q3",prompt:"A playbook blocks every address that makes 50 mistakes. How could an attacker use that?",options:["He makes only 60 mistakes and then goes home","He cannot","He writes a mail to complain","He makes you block your own partner"],correct:3,explanation:"Whoever knows your automation can aim it at you. So keep a list of addresses that are never blocked, and limits for how much may be blocked per hour.",promptHtml:"A playbook blocks every address that makes 50 mistakes. How could an attacker use that?",optionsHtml:["He makes only 60 mistakes and then goes home","He cannot","He writes a mail to complain","He makes you block your own partner"],explHtml:"Whoever knows your automation can aim it at you. So keep a list of addresses that are never blocked, and limits for how much may be blocked per hour."},{id:"q4",prompt:"How do you test a playbook before it goes live?",options:["With old alerts whose truth is known, without really acting","It needs no test, it is only automation","At night, when nobody notices","By asking its author"],correct:0,explanation:"Then you see both numbers, benefit and harm, before anything can break. Many teams let it run for two weeks in a mode in which it only writes down what it would do.",promptHtml:"How do you test a playbook before it goes live?",optionsHtml:["With old alerts whose truth is known, without really acting","It needs no test, it is only automation","At night, when nobody notices","By asking its author"],explHtml:"Then you see both numbers, benefit and harm, before anything can break. Many teams let it run for two weeks in a mode in which it only writes down what it would do."},{id:"q5",prompt:"An automatic step has failed for a day, and nobody noticed. What was missing?",options:["More playbooks","A longer log","A faster computer for the playbooks","An alarm for the automation"],correct:3,explanation:"Automation is one more system that can break, silently. Watch it like any other source: when did it last succeed?",promptHtml:"An automatic step has failed for a day, and nobody noticed. What was missing?",optionsHtml:["More playbooks","A longer log","A faster computer for the playbooks","An alarm for the automation"],explHtml:"Automation is one more system that can break, silently. Watch it like any other source: when did it last succeed?"}],groups:[{title:"Jack's idea",checks:["hours","jack","vpn","live"]},{title:"Your own playbooks",checks:["block","left","scan","iso"]},{title:"Where a person stays",checks:["alone","gap","log","since"]}],walk:`<ol>
<li>Multiply, and divide by 60.</li>
<li>Open the playbook and press &quot;Test with old alerts&quot;.</li>
<li>Add &quot;Ask a person, and wait&quot; before the lock. Remove a step with the bin, move it with the arrow.</li>
<li>&quot;Switch it on&quot; is possible after a test.</li>
<li>&quot;New playbook...&quot;. Look up the address, then &quot;Only go on if&quot; with the right condition, then block.</li>
<li>In the results, look for the alert without &quot;The attack was stopped&quot;, and without a harmless reason.</li>
<li>A condition about our own scanner, then &quot;Close the alert as harmless&quot;.</li>
<li>Two conditions, one after the other, then isolate.</li>
<li>and 10. in Case Files.</li>
<li><code>cat ~/playbook.log</code>, or <code>grep error</code>.</li>
<li><code>grep -c</code> counts lines.</li>
</ol>
`,lessonHtml:`<p>Look back at your last alerts. Each time you asked: who is this address, who is this person, was that here before? You know the answers by now, and the questions never change. So let a machine ask them. The hard part is not to build it. The hard part is to know where to stop.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a playbook is, on paper and in the machine</li>
<li>The kinds of steps, and their risks</li>
<li>Conditions, and the person in between</li>
<li>To test automation before it can do harm</li>
<li>To watch the machine that watches</li>
</ul>
<h2 id="s-playbooks">Playbooks</h2>
<p>A <strong>playbook</strong> (also <strong>runbook</strong>) says what is done when a certain thing happens, step by step. It begins as a page of paper:</p>
<blockquote>
<p><strong>Somebody reports a strange mail.</strong> 1. Save the mail with its source. 2. Look up the domain. 3. Who else got it? ...</p>
</blockquote>
<p>A good one can be followed by a new colleague, alone, at three in the morning. It says <strong>who may decide</strong> what, whom to call, and when it is finished. Without it, everybody does it a little differently, and one day somebody forgets the partners outside.</p>
<p>What is clear on paper can be given to a machine. The tool for that is called <strong>SOAR</strong> (security orchestration, automation and response). In Watchroom it is the page <strong>Playbooks</strong>: a rule makes an alert, and the steps run by themselves.</p>
<h2 id="s-kinds-of-steps">Kinds of steps</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Examples</th>
<th>Risk if it is wrong</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Look up</strong> (enrichment)</td>
<td>Whose address? Who is the user? Seen before?</td>
<td>None. It only reads</td>
</tr>
<tr>
<td><strong>Write down</strong></td>
<td>Open a case, inform the analyst</td>
<td>Small: noise</td>
</tr>
<tr>
<td><strong>Decide</strong></td>
<td>Only go on if..., ask a person</td>
<td></td>
</tr>
<tr>
<td><strong>Act</strong></td>
<td>Block, lock an account, isolate, close an alert</td>
<td>Somebody cannot work. Or an attack is closed unseen</td>
</tr>
</tbody></table></div>
<p>Begin with <strong>looking up</strong>. It cannot break anything, and it saves the most time: 200 alerts with 12 minutes each are a whole working week in every month.</p>
<h3 id="s-before-every-action">Before every action</h3>
<ol>
<li><strong>What if it is wrong?</strong> Who is hit, and does anybody notice?</li>
<li><strong>Can it be undone</strong> in a minute?</li>
</ol>
<div class="md-t"><table>
<thead>
<tr>
<th>Cheap, easy to undo</th>
<th>Expensive or final</th>
</tr>
</thead>
<tbody><tr>
<td>Block a known bad address</td>
<td>Cut off a server</td>
</tr>
<tr>
<td>Isolate one laptop with a clear finding</td>
<td>Lock the account of a director at night</td>
</tr>
<tr>
<td>Hold back a mail</td>
<td>Set up a computer again</td>
</tr>
<tr>
<td><strong>The machine may do it</strong></td>
<td><strong>A person decides</strong></td>
</tr>
</tbody></table></div>
<h2 id="s-conditions">Conditions</h2>
<p>&quot;Lock everybody who signs in from abroad&quot; sounds safe, until the director is on holiday. Three tools make a playbook careful:</p>
<ul>
<li><strong>Only go on if</strong> something is true: the address is on the list of indicators, the computer is a laptop, the severity is high. Otherwise the playbook stops, and the alert waits for a person. That is not a failure. It is exactly right.</li>
<li><strong>Ask a person, and wait.</strong> The machine has collected everything. The person sees it on one page and presses yes or no. This is called <strong>human in the loop</strong>.</li>
<li><strong>Never touch</strong>: a list of addresses and accounts that no machine may block. Your own network, partners, the emergency account.</li>
</ul>
<p>The order matters: first look up, then the condition, then act.</p>
<blockquote>
<p>Somebody who knows your automation can aim it at you. If you block every address with 50 mistakes, he makes 50 mistakes that look as if your best customer had made them.</p>
</blockquote>
<h2 id="s-test-it">Test it</h2>
<p>Never let an untested machine lock accounts. Take <strong>old alerts</strong> whose truth you know, and let the playbook run over them without really acting. In Watchroom: &quot;Test with old alerts&quot;. You see four numbers:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Number</th>
<th>You want</th>
</tr>
</thead>
<tbody><tr>
<td>Attacks stopped</td>
<td>As many as possible</td>
</tr>
<tr>
<td><strong>Harm done</strong></td>
<td><strong>0</strong></td>
</tr>
<tr>
<td>Minutes saved</td>
<td>Nice to have</td>
</tr>
<tr>
<td>Questions to a person</td>
<td>Few, but not none</td>
</tr>
</tbody></table></div>
<p>If you must choose: an attack that waits for a person for ten minutes is better than a playbook that stops the company once a week. After that second kind, somebody will switch off all of your automation.</p>
<h2 id="s-watch-the-machine">Watch the machine</h2>
<p>A playbook signs in to the firewall, to the mail server, to the directory. For this it has keys, called <strong>tokens</strong>, and they expire. Then the step fails, and everybody believes that the attackers are being blocked.</p>
<ul>
<li>Log every step with its result.</li>
<li>Make an alert if a step fails, and if a playbook has not run for a long time.</li>
<li>Give each playbook its own account, with only the rights that it needs. Whoever steals the keys of your automation can lock out the whole company.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.cisa.gov/sites/default/files/2024-08/Federal_Government_Cybersecurity_Incident_and_Vulnerability_Response_Playbooks_508C.pdf" target="_blank" rel="noopener noreferrer">Incident Response Playbooks, CISA</a>: how an official one looks</li>
<li><a href="https://docs.oasis-open.org/cacao/security-playbooks/v2.0/security-playbooks-v2.0.html" target="_blank" rel="noopener noreferrer">CACAO Security Playbooks 2.0, OASIS</a>: an open format for playbooks</li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61r3, Incident Response Recommendations</a></li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"14-indicators",title:"What others have seen",summary:"Another harbour was attacked last week, and has sent a list of traces. Check whether the same attacker was here, throw out the entries that would only make noise, and give something back.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["threat intelligence","indicators of compromise","ioc","tlp","defang","retrospective search","pyramid of pain"],objectives:["Read a report and take the indicators out","Search the past for new indicators","Judge the quality of an indicator","Share your own findings safely"],standards:{nist:["SP 800-150","CSF 2.0 ID.RA-02"],mitre_attack:["T1071.001","T1583.001"],cis:["Control 13","Control 17"],iso:["ISO/IEC 27002:2022 5.7"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc","risk"],apps:["mailbox","watchroom","dossier","terminal","editor","guide"],open:["mailbox"],banner:"The report from North Harbour:  ~/report.txt",notify:{title:"News from a neighbour",body:"The harbours of the coast warn each other. This morning a report has come from North Harbour.",icon:"mailbox"},files:[{path:"/home/learner/report.txt",age:0,content:`TLP:AMBER
COAST EXCHANGE, warning 2026-41                          18 November 2026
From: North Harbour, security team

WHAT HAPPENED
On 13 November we found a program on two laptops that sends small messages
to a server in the internet, every five minutes. It came with a false update
of a weather program. After four days it began to copy contracts.

WHAT WE KNOW FOR SURE
  domain    status-metrics[.]example         the server of the program
  address   203.0.113[.]214                  the domain pointed to it from
                                              9 to 17 November
  hash      0b9ea25544a4879085bee968aa6d0a4626c128317806c248241a715aa32809d1
                                              metrics.exe

WHAT WE ARE NOT SURE ABOUT
  address   192.0.2[.]225                    one of the laptops was there on the
                                              same day. Perhaps it has nothing
                                              to do with it

BEHAVIOUR
  POST to /m on this domain, about 650 bytes, every five minutes
  The program starts itself again with a scheduled task called "Weather"

PLEASE TELL US if you find something of this in your network.
`}],soc:{page:"intel",range:"-7d@d",stories:["old","host"],iocs:[{value:"192.0.2.225",source:"Coast Exchange 2026-41, automatic",conf:"high",added:"2026-11-18",note:"Imported by a program from the report"},{value:"tide-billing.example",source:"Partner list, spring",conf:"medium",added:"2026-03-02",until:"2026-06-02",note:"False invoices"},{value:"10.20.4.17",source:"Free list from the internet",conf:"medium",added:"2026-11-17",note:"No reason given"},{value:"cdn-sync.example",source:"Our case C-305",conf:"high",added:"2026-11-17",until:"2027-02-17",note:"Calls home every five minutes, 412 bytes. Found on ws-21 and ws-34"}],whois:[{value:"192.0.2.225",text:"A large hosting provider. More than 400 websites share this one address. One of them is lunch-corner.example, where half of the harbour orders its lunch."},{value:"status-metrics.example",text:"Registered on 8 November 2026. Owner hidden."},{value:"203.0.113.214",text:"A rented server. Only one name points to it: status-metrics.example."}],alerts:[{id:"A-2401",at:"2026-11-18 09:02",title:"Known bad address: 192.0.2.225",sev:"high",rule:"Match with an indicator",src:"192.0.2.225",text:"Eleven laptops of Harbourline have been at an address from the list of indicators, 16 times since yesterday.",q:"answer=192.0.2.225 OR dest=192.0.2.225",r0:"2026-11-17",r1:"2026-11-18 09:15",truth:"fp",why:{fp:"Agreed. A shared address is no trace of an attacker. The indicator was bad, not the laptops.",bp:"The rule claims that a bad address was visited. It is not bad, it is a lunch menu. So the claim is wrong: false positive.",tp:"Eleven infected laptops, and all of them at the same harmless page? Look up who else lives at this address."}}]},risk:{mail:{me:"you@watch-house.example",messages:[{id:"news",name:"Coast Exchange",addr:"warnings@coast-exchange.example",date:"Wed 18 Nov 2026 08:58",subject:"Warning 2026-41, TLP:AMBER",body:`Dear colleagues,

North Harbour was attacked last week, and shares its traces with us. The report is in your home folder, \`report.txt\`.

As always: some of our members let a program import such reports. **Please look at them yourself.**

Coast Exchange, for 23 harbours and shipping firms`},{id:"press",name:"Rose Bennett",addr:"rose.bennett@coast-news.example",date:"Wed 18 Nov 2026 09:20",subject:"Question from the newspaper",body:`Hello,

I hear that a harbour on this coast was attacked. You certainly have a report about it. Could you send it to me? I would not name you.

Rose Bennett, Coast News`,replies:[{id:"send",again:!0,label:"Send her the report",text:"Here it is, but please do not say from whom you have it.",then:"Two hours later, North Harbour is on the front page. Nobody sends warnings to the exchange any more."},{id:"no",label:"Say that you cannot share it, and whom she can ask",text:"I cannot pass on anything about this. If you have questions, please contact the press office of the Coast Exchange.",then:"Rose Bennett: Understood. Thank you for the quick answer."},{id:"half",again:!0,label:"Send only the name of the harbour",text:"It is North Harbour. You did not hear that from me.",then:"Two hours later, North Harbour is on the front page. Nobody sends warnings to the exchange any more."}]}]},dossier:{title:"Case Files",judge:"Your answer",items:[{id:"pain",name:"How much does it hurt him?",sub:"Five kinds of traces",tabs:[{t:"The thought",body:`An attacker reads the same reports. As soon as his traces are known, he changes them. **How long does it take him?** The longer, the more valuable your knowledge is.

- **Hash**: one changed byte in the file
- **Address**: another rented server
- **Domain**: a new name, must be bought and set up
- **Tool**: write a new program, or learn another one
- **Behaviour**: do the whole attack in another way`}],ask:[{id:"a",label:"What does he change in a second?",options:["The hash","The domain","The tool","His behaviour"],want:"The hash",no:"What changes by itself when only one byte in the file is different?"},{id:"b",label:"What costs him the most?",options:["The hash","The domain","The tool","His behaviour"],want:"His behaviour",no:"What would he have to learn anew from the beginning?"},{id:"c",label:"A rule looks for a program that sends the same small message every five minutes, to any new domain. What does it look at?",options:["The hash","The domain","The tool","His behaviour"],want:"His behaviour",no:"There is no name, no address and no file in this rule. What is left?"}]}]}}},checks:[{id:"domain",title:"Read `~/report.txt`. The names are written so that nobody clicks on them by mistake. Write the domain in its normal form",type:"answer_submitted",prompt:"Domain",accept:["status-metrics.example"],see:{t:"Indicators",id:"s-indicators"},near:[{k:"ans",v:"status-metrics[.]example",html:"That is the safe form. Write a normal point instead of <code>[.]</code>."}],hints:["<code>cat ~/report.txt</code>, and find the line that begins with &quot;domain&quot;.","<code>[.]</code> stands for a normal point.","<strong>status-metrics.example</strong>"],learnHtml:"The brackets are a seat belt. In the report they protect you. In the search field they are in the way, because no log contains them.",answer:{v:"status-metrics.example"},titleHtml:"Read <code>~/report.txt</code>. The names are written so that nobody clicks on them by mistake. Write the domain in its normal form"},{id:"add",title:"Add the domain **and** the address `203.0.113.214` to the list of **Indicators**: with the source, the confidence that the report gives them, and an end date",type:"simulated_state",condition:"intel(status-metrics.example, conf, high) && intel(203.0.113.214, conf, high) && kv(ioc.hasend, true)",see:{t:"Good and bad indicators",id:"s-good-and-bad-indicators"},near:[{k:"if",cond:"intel(status-metrics.example) && !intel(203.0.113.214)",html:"One of two. The address is still missing."},{k:"if",cond:"intel(status-metrics.example, conf, medium)",html:"The report is sure about it. Click on it and set the confidence to High."},{k:"if",cond:"intel(status-metrics.example, conf, high) && intel(203.0.113.214, conf, high)",html:"Both are there. An end date is missing: remove one and add it again with &quot;Valid until&quot;."}],hints:["Page Indicators, &quot;New indicator...&quot;. You may paste the form with brackets.","Both stand below &quot;What we know for sure&quot;, so the confidence is High. Source: <code>Coast Exchange 2026-41</code>.","Valid until, for example, <code>2027-02-18</code>. Then the same again for <code>203.0.113.214</code>."],learnHtml:"Source, confidence, end: three small fields that nobody likes to fill in. In three months they decide whether anybody can still trust this list.",answer:{steps:["Valid until, for example, <code>2027-02-18</code>.","Then the same again for <code>203.0.113.214</code>."]},titleHtml:"Add the domain <strong>and</strong> the address <code>203.0.113.214</code> to the list of <strong>Indicators</strong>: with the source, the confidence that the report gives them, and an end date"},{id:"seen",title:"Watchroom looks back by itself. Was the domain contacted from Harbourline? On which day for the first time?",type:"answer_submitted",prompt:"2026-11-..",accept:["2026-11-12","2026-11-12 10:41","/^(12 nov(ember)?|nov(ember)? 12)( 2026)?$/"],see:{t:"Looking back",id:"s-looking-back"},near:[{k:"ans",v:"2026-11-18",html:"That is today, when you added it. When was it seen for the first time?"},{k:"ans",v:"2026-11-16",html:"That was the second laptop. There were earlier ones."}],hints:["Click on the domain in the list. On the right it says how often and when it was seen here.","The first event was in the morning.","On <strong>2026-11-12</strong>, at 10:41."],learnHtml:"Six days ago. On that day nobody in the world could have warned you. Now you know more, and the old logs suddenly speak.",answer:{v:"2026-11-12"},titleHtml:"Watchroom looks back by itself. Was the domain contacted from Harbourline? On which day for the first time?"},{id:"user",title:"Who has **sent** something to this domain?",type:"answer_submitted",prompt:"User",accept:["peter","peter lowe"],see:{t:"Looking back",id:"s-looking-back"},near:[{k:"ans",v:"brian",html:"His laptop only asked for the name. Who has a line with POST?"}],hints:["&quot;Look at these events&quot; in the detail. The proxy lines have a user.","<code>domain=status-metrics.example method=POST</code>","It was <strong>peter</strong>, with ws-36."],learnHtml:"Three messages of about 650 bytes, exactly five minutes apart, to <code>/m</code>: word for word what the report describes. So this is no accident.",answer:{v:"peter"},titleHtml:"Who has <strong>sent</strong> something to this domain?"},{id:"other",title:"A second laptop only asked the name server for it, and never connected. Which laptop?",type:"answer_submitted",prompt:"ws-..",accept:["ws-32"],see:{t:"Looking back",id:"s-looking-back"},near:[{k:"ans",v:"ws-36",html:"That is Peter&#39;s. Which laptop only asked?"},{k:"ans",v:"10.20.4.132",html:"Right. And what is its name? Click on the address."}],hints:["In the DNS log, the field with the name is called <code>query</code>.","<code>query=status-metrics.example | top src</code>: two addresses. Click on the second one.","10.20.4.132 is <strong>ws-32</strong>, the laptop of Brian Foster in dispatch."],learnHtml:"The name was asked for, but nobody connected. Perhaps the program was stopped, perhaps the network was gone. Perhaps it only begins later. This laptop must be looked at as well.",answer:{v:"ws-32"},titleHtml:"A second laptop only asked the name server for it, and never connected. Which laptop?"},{id:"noise",title:"A program has imported the report as well, and made an alert out of it: A-2401. Look up who lives at `192.0.2.225`, and close the alert",type:"simulated_state",condition:"seen(192.0.2.225) && closedok(A-2401)",see:{t:"Good and bad indicators",id:"s-good-and-bad-indicators"},near:[{k:"if",cond:"seen(192.0.2.225)",html:"You know now who lives there. Close the alert A-2401."},{k:"if",cond:"al.A-2401.slip",html:"The claim is &quot;known bad address&quot;. Is the address bad?"}],hints:["In Indicators, click on <code>192.0.2.225</code>, and then &quot;Who is this?&quot;.","400 websites share it, also the one with the lunch menu. So what does the alert claim, and is it true?","Alerts, A-2401: &quot;False positive&quot;, for example <code>Shared address, 400 websites, one is the lunch menu</code>."],learnHtml:"&quot;Eleven laptops are infected!&quot; The report had written &quot;perhaps it has nothing to do with it&quot;. The program that imported it cannot read, so it wrote &quot;high&quot;.",answer:{steps:["Alerts, A-2401: &quot;False positive&quot;, for example <code>Shared address, 400 websites, one is the lunch menu</code>."]},titleHtml:"A program has imported the report as well, and made an alert out of it: A-2401. Look up who lives at <code>192.0.2.225</code>, and close the alert"},{id:"tidy",title:"Now tidy the list. Three entries do more harm than good: one is shared by hundreds of websites, one is out of date, one is **our own** address. Remove them or switch them off",type:"simulated_state",condition:"intelgone(192.0.2.225) && intelgone(tide-billing.example) && intelgone(10.20.4.17) && intel(cdn-sync.example, conf, high)",see:{t:"Good and bad indicators",id:"s-good-and-bad-indicators"},near:[{k:"if",cond:"intelgone(cdn-sync.example)",html:"You have removed our own indicator, which is fresh and good. Add it again, with the source &quot;Our case C-305&quot; and High."},{k:"if",cond:"intelgone(192.0.2.225) && intelgone(tide-billing.example)",html:"One more: is there an address in the list that belongs to us?"}],hints:["Look at each entry: the date &quot;Valid until&quot;, the source, and &quot;Who is this?&quot;.","<code>192.0.2.225</code> is shared, <code>tide-billing.example</code> ended in June, <code>10.20.4.17</code> is our own file server.","Click on each of the three, and &quot;Remove&quot; or &quot;Switch it off&quot;."],learnHtml:"A list is like a garden. If you only plant and never pull anything out, after a year you see nothing but weeds. Our own indicator stays: it is fresh, and we know its story.",answer:{steps:["Click on each of the three, and &quot;Remove&quot; or &quot;Switch it off&quot;."]},titleHtml:"Now tidy the list. Three entries do more harm than good: one is shared by hundreds of websites, one is out of date, one is <strong>our own</strong> address. Remove them or switch them off"},{id:"block",title:"Block the domain of the attacker",type:"simulated_state",condition:"blocked.status-metrics.example || blocked.203.0.113.214",see:{t:"Looking back",id:"s-looking-back"},near:[{k:"if",cond:"blocked.192.0.2.225",html:"You have blocked the lunch of the whole company. The domain in the report is another one."}],hints:["In the detail of an indicator there is a button.","Click on <code>status-metrics.example</code>, and then &quot;Block it&quot;."],learnHtml:"The two laptops go to the second line, as in lab 10. What you can do in ten seconds: make sure that nobody else reaches this server.",answer:{steps:["Click on <code>status-metrics.example</code>, and then &quot;Block it&quot;."]},titleHtml:"Block the domain of the attacker"},{id:"pain",title:'**Case Files**, "How much does it hurt him?"',type:"simulated_state",condition:"case.pain == ok",see:{t:"How much does it hurt?",id:"s-how-much-does-it-hurt"},near:[{k:"if",cond:"app(dossier) && case.pain != ok",html:"Read the list in the text once more, from top to bottom: it is already in the right order."}],hints:["Imagine that you are the attacker, and your traces were published this morning. What do you change first?","One byte in a file: a second. A completely different way to work: months.","The hash, His behaviour, His behaviour."],learnHtml:"Next week he has a new domain. That is no reason to do nothing. It is a reason to think one level higher.",answer:{steps:["The hash, His behaviour, His behaviour."]},titleHtml:"<strong>Case Files</strong>, &quot;How much does it hurt him?&quot;"},{id:"rule",title:"Domains change. The behaviour does not. Write a search over the web proxy that finds **every** computer with at least 3 POST to a domain in the category `not yet rated`, whatever the domain is called",type:"simulated_state",condition:"found(status-metrics.example, 3) && found(cdn-sync.example)",see:{t:"How much does it hurt?",id:"s-how-much-does-it-hurt"},near:[{k:"if",cond:"found(cdn-sync.example) && !found(status-metrics.example, 3)",html:"Is the range &quot;Last 7 days&quot;? And should 3 be included: <code>&gt;=3</code>?"}],hints:["Web proxy, method POST, category <code>not yet rated</code>. Then count per computer and domain.","The value has spaces, so it needs quotation marks: <code>category=&quot;not yet rated&quot;</code>.","<code>sourcetype=proxy:web method=POST category=&quot;not yet rated&quot; | stats count by src, domain | where count&gt;=3</code>, last 7 days."],learnHtml:"This search knows no domain and no address. It would have found both programs, yours and the one of North Harbour, on the first day. And it will find the next one, too.",answer:{steps:["<code>sourcetype=proxy:web method=POST category=&quot;not yet rated&quot; | stats count by src, domain | where count&gt;=3</code>, last 7 days."]},titleHtml:"Domains change. The behaviour does not. Write a search over the web proxy that finds <strong>every</strong> computer with at least 3 POST to a domain in the category <code>not yet rated</code>, whatever the domain is called"},{id:"press",title:"The report is marked TLP:AMBER. A journalist writes to you. Answer her",type:"simulated_state",condition:"mail.press.reply == no",see:{t:"Who may read it: TLP",id:"s-who-may-read-it-tlp"},near:[{k:"if",cond:"mail.press.reply == send",html:"AMBER is not for the public. Answer again, and mend what can be mended."},{k:"if",cond:"mail.press.reply == half",html:"The name is the most sensitive part of all. Answer again."}],hints:["What does TLP:AMBER allow? Is a newspaper your organisation, or its customer?","Also &quot;only the name&quot; is a part of the report.","&quot;Say that you cannot share it, and whom she can ask&quot;."],learnHtml:"She is friendly, and it is her job to ask. But the report belongs to North Harbour, and its mark says who may see it. If this gets out, the next warning will not come to you.",answer:{steps:["&quot;Say that you cannot share it, and whom she can ask&quot;."]},titleHtml:"The report is marked TLP:AMBER. A journalist writes to you. Answer her"},{id:"share",title:"Now give something back. Write your own finding into `~/share.txt`, for the members of the exchange: a TLP mark, and the domain `cdn-sync.example` in the safe form",detail:"Editor or terminal. Say also what it does",type:"simulated_state",condition:"has(/home/learner/share.txt, /TLP:(AMBER|GREEN|AMBER\\+STRICT)/) && has(/home/learner/share.txt, /cdn-sync(\\[\\.\\]|\\(\\.\\)|\\[dot\\])example/i) && !has(/home/learner/share.txt, /cdn-sync\\.example/i) && !has(/home/learner/share.txt, /tyler|alan|reed|pierce/i)",see:{t:"Give something back",id:"s-give-something-back"},near:[{k:"if",cond:"has(/home/learner/share.txt, /cdn-sync\\.example/i)",html:"The domain must be written in the safe form: <code>cdn-sync[.]example</code>."},{k:"if",cond:"has(/home/learner/share.txt, /tyler|alan|reed|pierce/i)",html:"Leave out the names of the people. They help nobody outside."},{k:"if",cond:"exists(/home/learner/share.txt)",html:"The file is there. Does it have a mark such as <code>TLP:AMBER</code>, and the domain with <code>[.]</code>?"}],hints:["A TLP mark at the top, the domain with <code>[.]</code>, and one sentence about what it does. No names of your people.","In the terminal, <code>cat &gt; ~/share.txt</code> waits for your text and ends with Ctrl+D. Or use <code>printf</code>, or the editor.","<code>printf &#39;TLP:AMBER\\nHarbourline, 18 November 2026\\ndomain cdn-sync[.]example, confidence high\\nPOST to /status every five minutes, about 412 bytes\\n&#39; &gt; ~/share.txt</code>"],learnHtml:"You have received something this morning that helped you. Your own case from yesterday could help 22 others in the same way. Three lines are enough.",answer:{cmds:["printf 'TLP:AMBER\\nHarbourline, 18 November 2026\\ndomain cdn-sync[.]example, confidence high\\nPOST to /status every five minutes, about 412 bytes\\n' > ~/share.txt"]},titleHtml:"Now give something back. Write your own finding into <code>~/share.txt</code>, for the members of the exchange: a TLP mark, and the domain <code>cdn-sync.example</code> in the safe form",detailHtml:"Editor or terminal. Say also what it does"}],flags:[],quiz:[{id:"q1",prompt:"What is an indicator of compromise?",options:["A trace that was seen in an attack","A proof that one of your computers is infected","The severity of an alert","The name of an attacker"],correct:0,explanation:"It is a hint, not a proof. How good it is depends on what it is, how old it is, and who says so.",promptHtml:"What is an indicator of compromise?",optionsHtml:["A trace that was seen in an attack","A proof that one of your computers is infected","The severity of an alert","The name of an attacker"],explHtml:"It is a hint, not a proof. How good it is depends on what it is, how old it is, and who says so."},{id:"q2",prompt:"The report is from today. Why do you search the last weeks for its indicators?",options:["Because new events have no addresses","To make the search slower","Because old logs are more exact than the new ones","He was perhaps here before that day"],correct:3,explanation:"On 12 November, nobody could know that this domain was bad. Looking back with new knowledge is called a retrospective search.",promptHtml:"The report is from today. Why do you search the last weeks for its indicators?",optionsHtml:["Because new events have no addresses","To make the search slower","Because old logs are more exact than the new ones","He was perhaps here before that day"],explHtml:"On 12 November, nobody could know that this domain was bad. Looking back with new knowledge is called a retrospective search."},{id:"q3",prompt:"Why is an address that 400 websites share a bad indicator?",options:["It changes every minute","Such addresses do not exist in the real internet","It is too long for the list","It matches many harmless visits"],correct:3,explanation:"Sixteen matches about lunch, and nobody reads the seventeenth. If you must use it, use the name of the website instead.",promptHtml:"Why is an address that 400 websites share a bad indicator?",optionsHtml:["It changes every minute","Such addresses do not exist in the real internet","It is too long for the list","It matches many harmless visits"],explHtml:"Sixteen matches about lunch, and nobody reads the seventeenth. If you must use it, use the name of the website instead."},{id:"q4",prompt:"What does TLP:RED on a report mean?",options:["Everybody should read it at once","Share it inside your company only","Only the people who were there or were addressed may know it","It is about fire"],correct:2,explanation:"RED: only for the persons. AMBER+STRICT: only your organisation. AMBER: also your customers, if they need it. GREEN: the community. CLEAR: everybody.",promptHtml:"What does TLP:RED on a report mean?",optionsHtml:["Everybody should read it at once","Share it inside your company only","Only the people who were there or were addressed may know it","It is about fire"],explHtml:"RED: only for the persons. AMBER+STRICT: only your organisation. AMBER: also your customers, if they need it. GREEN: the community. CLEAR: everybody."},{id:"q5",prompt:"Why does every indicator get an end date?",options:["Because addresses later belong to others","Because attackers always stop after three months","So that the list looks fresh","Because the law says so"],correct:0,explanation:"A rented server belongs to a bakery next month. Old addresses are the most common reason for false matches.",promptHtml:"Why does every indicator get an end date?",optionsHtml:["Because addresses later belong to others","Because attackers always stop after three months","So that the list looks fresh","Because the law says so"],explHtml:"A rented server belongs to a bakery next month. Old addresses are the most common reason for false matches."}],groups:[{title:"The warning",checks:["domain","add"]},{title:"Was he here?",checks:["seen","user","other"]},{title:"A clean list",checks:["noise","tidy","block"]},{title:"Longer than a week",checks:["pain","rule"]},{title:"Together",checks:["press","share"]}],walk:`<ol>
<li><code>cat ~/report.txt</code>. Take the brackets out.</li>
<li>Indicators, &quot;New indicator...&quot;, twice. The report says &quot;for sure&quot;: high. As end, for example three months.</li>
<li>Click on the domain in the list. On the right you see first and last.</li>
<li>&quot;Look at these events&quot;, or <code>domain=status-metrics.example method=POST</code>.</li>
<li><code>query=status-metrics.example | top src</code>. Click on the address.</li>
<li>Click on the indicator, &quot;Who is this?&quot;. Then go to Alerts.</li>
<li>For each of the three: &quot;Remove&quot; or &quot;Switch it off&quot;.</li>
<li>&quot;Block it&quot;, in the detail of the indicator.</li>
<li>Case Files.</li>
<li><code>sourcetype=proxy:web method=POST category=&quot;not yet rated&quot; | stats count by src, domain | where count&gt;=3</code>.</li>
<li>Mailbox.</li>
<li>Write the file with the editor or with <code>cat &gt; ~/share.txt</code>.</li>
</ol>
`,lessonHtml:`<p>Attackers are lazy in one way: what worked in one harbour, they try in the next one. So the harbours warn each other. If your neighbour tells you which car the burglar drove, you look out of the window with other eyes. This is <strong>threat intelligence</strong> in daily work.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What indicators are, and what they are not</li>
<li>To look back with new knowledge</li>
<li>To tell a good indicator from noise</li>
<li>Who may read what: TLP</li>
<li>To give something back</li>
</ul>
<h2 id="s-indicators">Indicators</h2>
<p>An <strong>indicator of compromise</strong> (<strong>IOC</strong>) is a trace that was seen in an attack:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Example</th>
<th>Found in</th>
</tr>
</thead>
<tbody><tr>
<td>Domain</td>
<td><code>status-metrics[.]example</code></td>
<td>DNS, web proxy, mail</td>
</tr>
<tr>
<td>Address</td>
<td><code>203.0.113[.]214</code></td>
<td>Firewall, VPN, DNS answers</td>
</tr>
<tr>
<td>Hash of a file</td>
<td><code>0b9ea255...</code></td>
<td>EDR, process log</td>
</tr>
<tr>
<td>Mail address, subject</td>
<td><code>helpdesk@...</code></td>
<td>Mail gateway</td>
</tr>
<tr>
<td>Web address</td>
<td><code>hxxps://.../login</code></td>
<td>Web proxy</td>
</tr>
</tbody></table></div>
<p>In reports they are <strong>defanged</strong>: <code>[.]</code> instead of the point, <code>hxxp</code> instead of <code>http</code>. So nobody clicks by mistake, and no program makes a link out of it. To search for them you must write them normally again.</p>
<p>An indicator is a <strong>hint, not a proof</strong>. A match says: look here.</p>
<h3 id="s-where-they-come-from">Where they come from</h3>
<ul>
<li>Your <strong>own cases</strong>. The best ones: they are about you, and you know the story.</li>
<li><strong>Groups</strong> of firms of the same kind. In many countries they are called <strong>ISAC</strong>. Here: the Coast Exchange.</li>
<li>National teams, such as the NCSC in the UK or CISA in the US.</li>
<li>Makers of security products, and free lists in the internet. Here the quality is very different.</li>
</ul>
<h2 id="s-looking-back">Looking back</h2>
<p>On 12 November nobody knew that this domain was bad. No rule could have made an alert. On the 18th you know it, and your logs still have the 12th. So every new indicator is used in two directions:</p>
<ul>
<li><strong>Forward</strong>: from now on, every match makes an alert.</li>
<li><strong>Backward</strong>: search all old logs. This is a <strong>retrospective search</strong>, and here the length of your storage pays off.</li>
</ul>
<p>Watchroom does both by itself when you add an indicator.</p>
<p>Then tell apart what you see. <strong>Asked the name server</strong> means: something on this computer knew the name. <strong>Connected and sent</strong> means: it really talked to it. The second is worse. The first also needs an explanation.</p>
<h2 id="s-good-and-bad-indicators">Good and bad indicators</h2>
<p>More is not better. A list with a million entries makes a thousand alerts a day, and nobody reads them. Ask four questions:</p>
<ol>
<li><strong>Who else is there?</strong> One address can belong to hundreds of websites (shared hosting, big cloud services). A match means nothing.</li>
<li><strong>How old is it?</strong> A rented server belongs to somebody else next month. Every indicator needs an <strong>end date</strong>: addresses for some weeks, domains for some months, hashes for longer.</li>
<li><strong>Who says so, and how sure?</strong> Write down the <strong>source</strong> and the <strong>confidence</strong>. &quot;Not sure&quot; in a report must not become &quot;high&quot; in your list.</li>
<li><strong>Can it be true at all?</strong> Free lists contain private addresses, your own servers, and the search engine that everybody uses.</li>
</ol>
<p>Programs that import lists do not ask these questions. You do.</p>
<h3 id="s-how-much-does-it-hurt">How much does it hurt?</h3>
<p>David Bianco drew this in 2013 as the <strong>pyramid of pain</strong>. What does it cost the attacker if you know this about him?</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>He must</th>
<th>It costs him</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Behaviour</strong></td>
<td>Do everything in another way</td>
<td>Months</td>
</tr>
<tr>
<td><strong>Tools</strong></td>
<td>Write or learn a new one</td>
<td>Weeks</td>
</tr>
<tr>
<td><strong>Domains</strong></td>
<td>Buy a new name</td>
<td>An hour</td>
</tr>
<tr>
<td><strong>Addresses</strong></td>
<td>Rent another server</td>
<td>Minutes</td>
</tr>
<tr>
<td><strong>Hashes</strong></td>
<td>Change one byte</td>
<td>A second</td>
</tr>
</tbody></table></div>
<p>(The original has one more level between domains and tools: typical traces in the network and on the computer.)</p>
<p>So use the lower ones quickly and for a short time. And turn what you learn into rules about <strong>behaviour</strong>: &quot;a program sends the same small message every five minutes to a domain that nobody knows&quot;. This also finds his next domain.</p>
<h2 id="s-who-may-read-it-tlp">Who may read it: TLP</h2>
<p>Reports carry a mark, the <strong>Traffic Light Protocol</strong>, version 2.0:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mark</th>
<th>You may share it with</th>
</tr>
</thead>
<tbody><tr>
<td><strong>TLP:RED</strong></td>
<td>Nobody. Only for the persons addressed</td>
</tr>
<tr>
<td><strong>TLP:AMBER+STRICT</strong></td>
<td>Your organisation only, who needs to know</td>
</tr>
<tr>
<td><strong>TLP:AMBER</strong></td>
<td>Your organisation, and its customers who need it to protect themselves</td>
</tr>
<tr>
<td><strong>TLP:GREEN</strong></td>
<td>Your community, not the public</td>
</tr>
<tr>
<td><strong>TLP:CLEAR</strong></td>
<td>Everybody</td>
</tr>
</tbody></table></div>
<p>The one who writes sets the mark. If you want to share it further, ask him. A group in which somebody talks to the newspaper once has no more reports next week.</p>
<h2 id="s-give-something-back">Give something back</h2>
<p>Everybody takes, few give. A good message is short:</p>
<pre><code>TLP:AMBER
Harbourline, 18 November 2026
domain   cdn-sync[.]example    seen since 17 November, confidence high
What it does: started from a document, POST to /status every five minutes, about 412 bytes.
Scheduled task &quot;Tide Update&quot;.
</code></pre>
<p>No names of your people, no names of your computers, nothing that shows where you are weak. But the behaviour, because it helps longest.</p>
<p>For large amounts there are formats and programs: <strong>STIX</strong> (how to describe), <strong>TAXII</strong> (how to send), and platforms such as <strong>MISP</strong>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/150/final" target="_blank" rel="noopener noreferrer">NIST SP 800-150, Guide to Cyber Threat Information Sharing</a></li>
<li><a href="https://www.first.org/tlp/" target="_blank" rel="noopener noreferrer">Traffic Light Protocol 2.0, FIRST</a></li>
<li><a href="https://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html" target="_blank" rel="noopener noreferrer">The Pyramid of Pain, David Bianco</a></li>
<li><a href="https://www.misp-project.org/" target="_blank" rel="noopener noreferrer">MISP, open source platform for threat intelligence</a></li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"15-handover",title:"Five minutes to eight",summary:"Your shift ends, two cases are open, and the monthly report is due. Hand over so that nobody has to call you at night, and find out from a thousand tickets why the team has become so slow.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["handover","tickets","mttd","mttr","alert fatigue","metrics","reporting","median"],objectives:["Write a handover that needs no telephone call","Calculate MTTD and MTTR, and know their traps","Find the cause of alert fatigue","Choose numbers that lead to a decision"],standards:{nist:["SP 800-61r3","SP 800-55v1","CSF 2.0 RS.MA","CSF 2.0 ID.IM"],cis:["Control 17"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc","risk"],apps:["watchroom","mailbox","dossier","terminal","guide"],open:["watchroom"],banner:"The tickets as a table:  wsearch -e 0 'index=watch | stats count by rule'",notify:{title:"Wednesday, 19:45",body:"Hannah: Fifteen minutes to the end of your shift. Jack takes over at eight. And please look at the numbers for me: why do we need so long for everything lately?",icon:"watchroom"},soc:{page:"search",range:"0",clock:"2026-11-18 19:45",from:"2026-09-01",stories:["tickets"],hello:"The end of the day shift. Two open cases, one that is finished.",nextCase:330,rules:[{id:"nc",title:"Tool for remote control: nc",sev:"high",n30:412,fp30:100,about:"Since 20 October. Looks for the letters nc in the command",text:`title: 'Tool for remote control: nc'
logsource:
  category: process_creation
  product: windows
detection:
  selection:
    CommandLine|contains: nc
  condition: selection
falsepositives:
  - many
level: high
`}],cases:[{id:"C-321",title:"Customer data read through /track",sev:"critical",at:"2026-11-18 10:05",owner:"You",text:"Somebody has read the table of the customers through the page /track, on 16 November.",iocs:["203.0.113.180","198.51.100.77"],tasks:[{text:"Block both addresses",done:!0},{text:"Switch off the page /track",done:!0},{text:"Put the repaired page online",done:!1},{text:"Inform the authority",done:!1}],notes:[{at:"2026-11-18 10:05",who:"You",text:"Known since 10:05: name, email and phone of 3,100 customers were read. Mary informed at 10:05, so the **72 hours** begin then."},{at:"2026-11-18 11:20",who:"Lily Bright",text:"`/track` is switched off. Customers get a message."},{at:"2026-11-18 17:30",who:"Lily Bright",text:'The new version is ready. I put it online **at 21:00**, when nobody books. Somebody must test it then with a single quote in the booking number: it must say "no such booking", not error 500.'},{at:"2026-11-18 18:10",who:"Mary Oakley",text:"The lawyer writes to the authority tomorrow morning. I do that myself."}]},{id:"C-324",title:"Hidden program on ws-21 and ws-34",sev:"high",at:"2026-11-18 09:20",owner:"You",text:"tide-update.exe, from a document in a mail. Both laptops are isolated.",iocs:["cdn-sync.example","203.0.113.88","ws-21","ws-34"],tasks:[{text:"Isolate both laptops",done:!0},{text:"Save the evidence",done:!0},{text:"Set up both laptops again",done:!1}],notes:[{at:"2026-11-18 09:40",who:"You",text:"Evidence is saved. The domain is blocked at the firewall."},{at:"2026-11-18 16:00",who:"Owen Clarke",text:"I set up both laptops from scratch **tomorrow at 07:30**, before Tyler and Alan come. Until then they must stay isolated, please do not let them back in."}]},{id:"C-318",title:"Password of Judy was guessed",sev:"medium",at:"2026-11-18 09:15",owner:"You",text:"One password for everybody, and it fitted for Judy Marsh.",iocs:["judy","203.0.113.140"],tasks:[{text:"Lock the account",done:!0},{text:"New password and second factor",done:!0},{text:"Check whether the password fitted anywhere else",done:!0}],notes:[{at:"2026-11-18 15:30",who:"You",text:"Judy has a new password, and the second factor works, tested together with her."},{at:"2026-11-18 16:45",who:"Daniel Price",text:"Checked all other sign-ins: nothing. Nothing is open any more from my side."}]}],shift:{team:"Jack Turner comes at 20:00 and stays alone until 06:00.",open:["C-321","C-324"],must:{"C-321":[["next","test|quote|track|check|try","What exactly shall I do tonight? Lily has written something about 21:00."],["until","21|nine|9","At what time does this happen? I must be ready then."],["who","jack|lily|mary|you|martin","Which person? A name, please."]],"C-324":[["next","isolat|not.*(back|release|network)|owen|leave|stay|set up|scratch","The two laptops: may I let them back in, if somebody calls?"],["until","7[:.]?30|half past seven|tomorrow|19","Until when does this hold?"],["who","owen|jack|you|clarke","Who does it? A name, please."]]},watch:{re:"backup|02:00|2 am|sunday",ask:"Emma has said something about the backup. Is there anything that I should look at in the night?"}}},risk:{mail:{me:"you@watch-house.example",messages:[{id:"emma",name:"Emma Walsh",addr:"emma.walsh@watch-house.example",date:"Wed 18 Nov 2026 18:55",subject:"One thing for the night",body:`Hello,

in the night to Sunday the **backup at 02:00** did not come, and nobody noticed. Owen has repaired it. Somebody should look tonight, shortly after two, whether all four servers send something.

Please tell Jack.

Emma`}]},dossier:{title:"Case Files",judge:"Your choice",items:[{id:"mary",name:"The report for Mary",sub:"Which numbers belong in it?",tabs:[{t:"The question",body:`Mary pays for the Watch House. Once a month she gets **one page**. She does not want to be impressed. She wants to know whether she is safer, and what she must decide.

Two of these sentences help her. The others only look good, or make people do the wrong thing.`},{t:"The sentences",body:`1. "We have processed 5,215,884 events."
2. "Real attacks were noticed after 15 minutes, on average. In September it was 14."
3. "Jack has closed 212 alerts, Emma only 98."
4. "One bad rule costs us 16 hours a week. We need two days to repair it, and ask for your yes."
5. "There were 0 incidents."`}],ask:[{id:"a",label:"Sentence 1, five million events",options:["Into the report","Leave it out"],want:"Leave it out",no:"What would Mary do differently if it were six million?"},{id:"b",label:"Sentence 2, noticed after 15 minutes",options:["Into the report","Leave it out"],want:"Into the report",no:"It says how safe she is, and whether it gets better."},{id:"c",label:"Sentence 3, who has closed how many",options:["Into the report","Leave it out"],want:"Leave it out",no:"What will Emma do next month? Close quickly, without looking."},{id:"d",label:"Sentence 4, one bad rule",options:["Into the report","Leave it out"],want:"Into the report",no:"A problem, its price, and a decision that she can make. What more do you want?"},{id:"e",label:"Sentence 5, zero incidents",options:["Into the report","Leave it out"],want:"Leave it out",no:"Zero because nothing happened, or because nobody looked? It does not say so."}]}]}}},checks:[{id:"jump",title:"The index `watch` has every ticket since 1 September. Count them per week, over all the time. In which week does the number jump? Give the Monday",type:"answer_submitted",prompt:"2026-..-..",accept:["2026-10-19","/^(19 oct(ober)?|oct(ober)? 19)( 2026)?$/","2026-10-19 00:00:00"],see:{t:"Tickets",id:"s-tickets"},near:[{k:"ans",v:"2026-10-26",html:"That is the week with the most tickets. The jump was one week earlier."},{k:"ans",v:"2026-10-20",html:"Very close, that is the day of the new rule. The task asks for the Monday of this week."}],hints:["Count per week: <code>span=1w</code>. The time range must be All time.","<code>index=watch | timechart span=1w count</code>, and look at the chart. Weeks begin on Monday.","The jump comes in the week from <strong>2026-10-19</strong>."],learnHtml:"From about fifty tickets a week to about a hundred and fifty, from one week to the next. Attackers do not triple in one week. So something has changed on your own side.",answer:{v:"2026-10-19"},titleHtml:"The index <code>watch</code> has every ticket since 1 September. Count them per week, over all the time. In which week does the number jump? Give the Monday"},{id:"rule",title:"Which rule is behind it? Compare the rules since 20 October",type:"answer_submitted",prompt:"Rule",accept:["tool for remote control: nc","nc","tool for remote control"],see:{t:"Alert fatigue",id:"s-alert-fatigue"},near:[{k:"ans",v:"Mail reported by a user",html:"That was the first one before. Is the time range right, from 20 October?"}],hints:["Count the tickets per rule, from 2026-10-20 on.","<code>index=watch | top rule</code>, with &quot;Choose a time...&quot; from 2026-10-20.","412 of 644 come from <strong>Tool for remote control: nc</strong>."],learnHtml:"You have met it three times in this module. A rule that was meant well, and that somebody switched on without a test.",answer:{v:"tool for remote control: nc"},titleHtml:"Which rule is behind it? Compare the rules since 20 October"},{id:"hours",title:"All its alerts were false. How many **hours** of work have they cost, all together? Add up `minutes_to_respond`, and round to whole hours",type:"answer_submitted",prompt:"Hours",accept:["64","64.3","64 hours"],see:{t:"Tickets",id:"s-tickets"},near:[{k:"ans",v:"3858",html:"That is minutes. Divide by 60."},{k:"ans",v:"412",html:"That is the number of tickets."}],hints:["<code>sum</code> adds up. Then turn minutes into hours.","<code>index=watch rule=&quot;Tool*&quot; | stats sum(minutes_to_respond) as m | eval h=round(m/60)</code>, All time.","3858 minutes are about <strong>64</strong> hours."],learnHtml:"Ten minutes each: who would complain about that? But somebody has worked for more than a whole week and a half, and has not found anything. With this number, repairing the rule is no longer a question of taste.",answer:{v:"64"},titleHtml:"All its alerts were false. How many <strong>hours</strong> of work have they cost, all together? Add up <code>minutes_to_respond</code>, and round to whole hours"},{id:"trap",title:"The average time to respond is 26 minutes, before 20 October and after it. So everything is fine? Leave this rule out, and look at the average per week. How many minutes is it in the week from Monday, 9 November? Round it",type:"answer_submitted",prompt:"Minutes",accept:["78","78.4","78.43"],see:{t:"Three traps",id:"s-three-traps"},near:[{k:"ans",v:"26",html:"That is with the noisy rule. Leave it out: <code>NOT rule=&quot;Tool*&quot;</code>."},{k:"ans",v:"62",html:"That is the week before."}],hints:["Leave out the noisy rule, and draw the average per week.","<code>index=watch NOT rule=&quot;Tool*&quot; | timechart span=1w avg(minutes_to_respond)</code>. Look at the row of 9 November.","It is <strong>78</strong> minutes. In September it was 27."],learnHtml:"Here is the trap: the total average did not move at all. Four hundred quick, silly tickets have hidden that everything else takes three times as long. Hannah felt it. The number denied it.",answer:{v:"78"},titleHtml:"The average time to respond is 26 minutes, before 20 October and after it. So everything is fine? Leave this rule out, and look at the average per week. How many minutes is it in the week from Monday, 9 November? Round it"},{id:"worst",title:"One real attack with severity high had to wait longest of all. What is the number of its ticket?",type:"answer_submitted",prompt:"A-....",accept:["A-1911","1911"],see:{t:"Alert fatigue",id:"s-alert-fatigue"},near:[{k:"ans",v:"A-1917",html:"Number two, with 70 minutes. Sort with a minus: <code>sort -minutes_to_respond</code>."}],hints:["Only real attacks with severity high, sorted by the time to respond.","<code>index=watch verdict=&quot;true positive&quot; severity=high | sort -minutes_to_respond</code>, All time. The spaces need quotation marks.","<strong>A-1911</strong>, with 742 minutes."],learnHtml:"On 13 November at 02:14, one high alert of many, somewhere in the middle of the others. It was real. It waited for more than twelve hours.",answer:{v:"A-1911"},titleHtml:"One real attack with severity high had to wait longest of all. What is the number of its ticket?"},{id:"median",title:"Real attacks with severity high, from 1 to 17 November: the average response took 122 minutes. What is the **median**?",type:"answer_submitted",prompt:"Minutes",accept:["47","47 minutes"],see:{t:"Three traps",id:"s-three-traps"},near:[{k:"ans",v:"122",html:"That is the average, which the task gives you already."},{k:"ans",v:"12",html:"That is the median of all tickets, with the noise. Only real attacks with severity high."}],hints:["<code>median</code> works like <code>avg</code>.","&quot;Choose a time...&quot;, 2026-11-01 to 2026-11-18: <code>index=watch verdict=&quot;true positive&quot; severity=high | stats avg(minutes_to_respond) median(minutes_to_respond)</code>","The median is <strong>47</strong> minutes."],learnHtml:"No single case took 122 minutes. The average describes something that never happened. Give both numbers, and tell the story of the one that waited.",answer:{v:"47"},titleHtml:"Real attacks with severity high, from 1 to 17 November: the average response took 122 minutes. What is the <strong>median</strong>?"},{id:"mttd",title:"And the MTTD: how many minutes did it take on average until a **real** attack was noticed, in October? Use `minutes_to_detect`, and round it",type:"answer_submitted",prompt:"Minutes",accept:["15","15.4","15.44"],see:{t:"MTTD and MTTR",id:"s-mttd-and-mttr"},near:[{k:"ans",v:"6",html:"Did you leave out the false alerts? Add <code>verdict=&quot;true positive&quot;</code>."},{k:"ans",v:"5",html:"Did you leave out the false alerts? Add <code>verdict=&quot;true positive&quot;</code>."}],hints:["The field is <code>minutes_to_detect</code>, and the month goes from 2026-10-01 to 2026-11-01.","<code>index=watch verdict=&quot;true positive&quot; | stats avg(minutes_to_detect)</code>","15.44, so <strong>15</strong> minutes."],learnHtml:"For the time to detect, only real attacks count. How quickly a false alarm was &quot;detected&quot; interests nobody.",answer:{v:"15"},titleHtml:"And the MTTD: how many minutes did it take on average until a <strong>real</strong> attack was noticed, in October? Use <code>minutes_to_detect</code>, and round it"},{id:"off",title:"Do something about it: switch the rule off until Emma has repaired it",type:"simulated_state",condition:"kv(rule.nc, off)",see:{t:"Alert fatigue",id:"s-alert-fatigue"},near:[{k:"if",cond:"kv(rule.nc, on)",html:"It is on again. Take the tick away."}],hints:["Page Rules. Every rule has a box in front.","Take away the tick before &quot;Tool for remote control: nc&quot;."],learnHtml:"From this minute on, the team gets 14 alerts a day less, and every one of the others gets more attention. You have learned in lab 12 how Emma will repair it.",answer:{steps:["Take away the tick before &quot;Tool for remote control: nc&quot;."]},titleHtml:"Do something about it: switch the rule off until Emma has repaired it"},{id:"mary",title:'**Case Files**, "The report for Mary": which numbers belong in it?',type:"simulated_state",condition:"case.mary == ok",see:{t:"A report for people who decide",id:"s-a-report-for-people-who-decide"},near:[{k:"if",cond:"app(dossier) && case.mary != ok",html:"The second tab has the sentences. The red text under a wrong choice asks the right question."}],hints:["Ask for each sentence: what would she decide differently?","Two of the five go in: one says whether it gets better, one asks for a decision.","1 Leave it out, 2 Into the report, 3 Leave it out, 4 Into the report, 5 Leave it out."],learnHtml:"Imagine Mary, on a Monday morning, with this page and a coffee. After which sentence will she do something? These are the ones that belong in it.",answer:{steps:["1 Leave it out, 2 Into the report, 3 Leave it out, 4 Into the report, 5 Leave it out."]},titleHtml:"<strong>Case Files</strong>, &quot;The report for Mary&quot;: which numbers belong in it?"},{id:"clock",title:"Now the cases. Read **C-321**. Until when at the latest must the authority be informed?",type:"answer_submitted",prompt:"2026-11-.. hh:mm",accept:["2026-11-21 10:05","/^(sat(urday)?,? )?(21 nov(ember)?|nov(ember)? 21)( 2026)?,?( at)? 10:05$/","/^2026-11-21[t ,]+10:05/"],see:{t:"The handover",id:"s-the-handover"},near:[{k:"ans",v:"2026-11-19 03:05",html:"72 hours are three days, not 17 hours."},{k:"ans",v:"2026-11-20 10:05",html:"That is 48 hours."}],hints:["Page Cases, C-321. The first note says when Mary was informed.","The clock began on 18 November at 10:05. Add 72 hours, that is three days.","<strong>2026-11-21 10:05</strong>, a Saturday."],learnHtml:"Such a date must stand in the case, not in somebody&#39;s head. It ends on a Saturday morning, when no lawyer sits in an office.",answer:{v:"2026-11-21 10:05"},titleHtml:"Now the cases. Read <strong>C-321</strong>. Until when at the latest must the authority be informed?"},{id:"close",title:"One of the three cases needs nobody any more. Close it",type:"simulated_state",condition:"kv(case.C-318.status, closed) && !kv(case.C-321.status, closed) && !kv(case.C-324.status, closed)",see:{t:"The handover",id:"s-the-handover"},near:[{k:"if",cond:"kv(case.C-321.status, closed)",html:"The repaired page is not online yet, and the authority does not know anything. Open C-321 again."},{k:"if",cond:"kv(case.C-324.status, closed)",html:"Both laptops still have to be set up. Open C-324 again."}],hints:["Read the notes and the list &quot;To do&quot; of all three cases.","In one of them all points are ticked, and Daniel writes that nothing is open.","Open C-318, the case of Judy, and set its state to Closed."],learnHtml:"The fewer cases on the list, the clearer the important ones. Closing needs a look at every open point, not only a feeling.",answer:{steps:["Open C-318, the case of Judy, and set its state to Closed."]},titleHtml:"One of the three cases needs nobody any more. Close it"},{id:"hand",title:"Page **Shift**: write the handover for the two open cases, and what else Jack must watch tonight. Press **Hand over**, until he has no question left",detail:"What has to be watched stands in a mail from Emma",type:"simulated_state",condition:"kv(hand.ok, true)",see:{t:"The handover",id:"s-the-handover"},near:[{k:"if",cond:"hand.asked > 0",html:"Jack still has a question, it stands below the button. Answer it in the right field, and press &quot;Hand over&quot; again."}],hints:["Page Shift. Four fields for each case. The notes in the cases have everything: what happens at 21:00, and what at 07:30?","C-321: <code>/track is off, both addresses blocked</code> / <code>Test the new page with a single quote, it must say no such booking</code> / <code>Jack, with Lily</code> / <code>21:00</code>. C-324: <code>Both laptops isolated, evidence saved</code> / <code>Leave them isolated, Owen sets them up from scratch</code> / <code>Owen Clarke</code> / <code>tomorrow 07:30</code>.","For the last field, read Emma&#39;s mail: <code>Look shortly after 02:00 whether the backup of all four servers comes, on Sunday it did not</code>. Then press &quot;Hand over&quot;."],learnHtml:"Jack sits alone until six in the morning. What would you want to know in his place? Write it down as if your telephone were switched off, because it should be.",answer:{steps:["For the last field, read Emma&#39;s mail: <code>Look shortly after 02:00 whether the backup of all four servers comes, on Sunday it did not</code>.","Then press &quot;Hand over&quot;."]},titleHtml:"Page <strong>Shift</strong>: write the handover for the two open cases, and what else Jack must watch tonight. Press <strong>Hand over</strong>, until he has no question left",detailHtml:"What has to be watched stands in a mail from Emma"}],flags:[],quiz:[{id:"q1",prompt:"What does MTTR usually mean in a SOC?",options:["The number of alerts that were reported per month","The maximum time of a shift","The most tested rule","The mean time until a response"],correct:3,explanation:"The R is used for respond, resolve, repair or recover. So always write down from when to when you measure. MTTD is the time until it is detected.",promptHtml:"What does MTTR usually mean in a SOC?",optionsHtml:["The number of alerts that were reported per month","The maximum time of a shift","The most tested rule","The mean time until a response"],explHtml:"The R is used for respond, resolve, repair or recover. So always write down from when to when you measure. MTTD is the time until it is detected."},{id:"q2",prompt:"The average is 122 minutes, the median 47. What does this tell you?",options:["A few long cases pull it up","The team was fast","Half of all cases took 122 minutes","One of the two is wrong"],correct:0,explanation:"The median is the one in the middle. If the two are far apart, look at the extreme cases: here one ticket waited for more than twelve hours.",promptHtml:"The average is 122 minutes, the median 47. What does this tell you?",optionsHtml:["A few long cases pull it up","The team was fast","Half of all cases took 122 minutes","One of the two is wrong"],explHtml:"The median is the one in the middle. If the two are far apart, look at the extreme cases: here one ticket waited for more than twelve hours."},{id:"q3",prompt:"What is alert fatigue?",options:["Night shifts","So many alerts that people look less carefully","A rule that uses too much memory","An alert that comes so late that the attack is over already"],correct:1,explanation:"It is no weakness of character. After four hundred false alarms, everybody expects the next one to be false. The cure is better rules, not more discipline.",promptHtml:"What is alert fatigue?",optionsHtml:["Night shifts","So many alerts that people look less carefully","A rule that uses too much memory","An alert that comes so late that the attack is over already"],explHtml:"It is no weakness of character. After four hundred false alarms, everybody expects the next one to be false. The cure is better rules, not more discipline."},{id:"q4",prompt:"The boss wants to pay a bonus for the most closed alerts. What happens?",options:["Alerts are closed quickly and without a look","The SOC becomes better","Attackers give up","Nothing changes"],correct:0,explanation:"People do what is measured. Count things that you really want: attacks found early, rules repaired, questions that a handover left open.",promptHtml:"The boss wants to pay a bonus for the most closed alerts. What happens?",optionsHtml:["Alerts are closed quickly and without a look","The SOC becomes better","Attackers give up","Nothing changes"],explHtml:"People do what is measured. Count things that you really want: attacks found early, rules repaired, questions that a handover left open."},{id:"q5",prompt:"What makes a handover good?",options:["It is long and complete, with all logs of the shift","The next person can go on alone","It is written after the shift, at home","It is signed by both"],correct:1,explanation:"State, next step, who, until when. Four short lines per case are better than four pages.",promptHtml:"What makes a handover good?",optionsHtml:["It is long and complete, with all logs of the shift","The next person can go on alone","It is written after the shift, at home","It is signed by both"],explHtml:"State, next step, who, until when. Four short lines per case are better than four pages."}],groups:[{title:"Why so slow?",checks:["jump","rule","hours","trap","worst","median","mttd"]},{title:"Do something",checks:["off","mary"]},{title:"Hand over",checks:["clock","close","hand"]}],walk:`<ol>
<li><code>index=watch | timechart span=1w count</code>, time range All time. Look at the chart.</li>
<li><code>index=watch | top rule</code>, from 2026-10-20.</li>
<li><code>index=watch rule=&quot;Tool*&quot; | stats sum(minutes_to_respond) as m | eval h=round(m/60)</code>.</li>
<li><code>index=watch NOT rule=&quot;Tool*&quot; | timechart span=1w avg(minutes_to_respond)</code>.</li>
<li><code>verdict=&quot;true positive&quot; severity=high</code>, then <code>sort -minutes_to_respond</code>.</li>
<li>The same filter, 2026-11-01 to 2026-11-18, <code>stats median(minutes_to_respond)</code>.</li>
<li><code>verdict=&quot;true positive&quot;</code>, 2026-10-01 to 2026-11-01, <code>stats avg(minutes_to_detect)</code>.</li>
<li>Page Rules: take away the tick.</li>
<li>Case Files.</li>
<li>The notes in C-321 say when the clock began. Add 72 hours.</li>
<li>Read the notes of all three cases. In one, nothing is open.</li>
<li>Page Shift. Fill in the four fields for both cases. Emma&#39;s mail is in the Mailbox.</li>
</ol>
`,lessonHtml:`<p>A SOC never sleeps, but its people do. Every eight or twelve hours, one goes home and another one sits down, and everything that is only in the head of the first is gone. Many mistakes happen in exactly these five minutes, in hospitals, in aeroplanes, and in a SOC. And once a month somebody asks: are we getting better?</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>A handover in four lines</li>
<li>MTTD and MTTR, and why an average can lie</li>
<li>What alert fatigue is, and how to see it in numbers</li>
<li>Which numbers belong in a report</li>
</ul>
<h2 id="s-the-handover">The handover</h2>
<p>For every open case, four things:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Good</th>
<th>Bad</th>
</tr>
</thead>
<tbody><tr>
<td><strong>State</strong></td>
<td>&quot;Page /track is off, both addresses are blocked.&quot;</td>
<td>&quot;We are on it.&quot;</td>
</tr>
<tr>
<td><strong>Next step</strong></td>
<td>&quot;Test the new page with a single quote. It must say: no such booking.&quot;</td>
<td>&quot;Keep an eye on it.&quot;</td>
</tr>
<tr>
<td><strong>Who</strong></td>
<td>&quot;Jack, together with Lily&quot;</td>
<td>&quot;Somebody from IT&quot;</td>
</tr>
<tr>
<td><strong>Until when</strong></td>
<td>&quot;21:00, when Lily puts it online&quot;</td>
<td>&quot;Soon&quot;</td>
</tr>
</tbody></table></div>
<p>And one more line: <strong>what else should the next shift watch?</strong> Planned work, a source that was silent, a feeling.</p>
<p>The test is simple: can Jack go on <strong>without calling you</strong>? He was not there today. He knows nothing but what you have written.</p>
<ul>
<li>Close what is finished. A list with old cases hides the open ones.</li>
<li>Say what must <strong>not</strong> be done: &quot;Do not let the laptops back in, also if somebody asks.&quot;</li>
<li>Say what is not known.</li>
<li>Talk to each other for five minutes, too. Questions come while speaking.</li>
</ul>
<h2 id="s-tickets">Tickets</h2>
<p>Every alert that somebody touches becomes a <strong>ticket</strong>: who, when, what was it, how long did it take? At first this looks like paperwork. After three months it is the best source about your own work. In Watchroom, the tickets of the Watch House are in an index of their own, <code>watch</code>, and you search them like any other log:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>ticket</code>, <code>rule</code>, <code>severity</code>, <code>analyst</code></td>
<td></td>
</tr>
<tr>
<td><code>verdict</code></td>
<td>true positive, benign positive, false positive</td>
</tr>
<tr>
<td><code>minutes_to_detect</code></td>
<td>From the event to the alert</td>
</tr>
<tr>
<td><code>minutes_to_respond</code></td>
<td>From the alert to the first action or the decision</td>
</tr>
<tr>
<td><code>escalated</code></td>
<td>Passed on to the second line</td>
</tr>
</tbody></table></div>
<p>In Watchroom, <code>span=1w</code> begins on a Monday. In SPL, the weeks of <code>span=1w</code> run from Thursday to Thursday, unless you move the time to Monday first, for example with <code>eval _time=relative_time(_time, &quot;@w1&quot;)</code>.</p>
<h2 id="s-mttd-and-mttr">MTTD and MTTR</h2>
<ul>
<li><strong>MTTD</strong>, mean time to detect: how long until we notice it?</li>
<li><strong>MTTR</strong>, mean time to respond: how long until we do something?</li>
</ul>
<pre><code>beginning ----- MTTD ----- alert ----- MTTR ----- response
</code></pre>
<p>The R is also used for &quot;resolve&quot;, &quot;repair&quot; and &quot;recover&quot;. So a number without its definition is worth nothing: from when to when? For which severity? Only real attacks, or everything?</p>
<h3 id="s-three-traps">Three traps</h3>
<p><strong>1. The average hides the extremes.</strong> Nine cases: eight took less than 75 minutes, one took 742. The average is 122, but no single case took that long. The <strong>median</strong>, the one in the middle, is 47. Give both, and look at the one that took twelve hours.</p>
<p><strong>2. The mixture changes.</strong> If four hundred silly alerts come in and each is closed in ten minutes, the average time goes <strong>down</strong>, although the real cases wait longer. So compare like with like: the same kind of alerts, before and after.</p>
<p><strong>3. What is measured is what you get.</strong> If you reward the number of closed alerts, alerts are closed, unread. If you reward a short response time, everybody clicks &quot;Take it&quot; at once and lets it lie.</p>
<h2 id="s-alert-fatigue">Alert fatigue</h2>
<p>After the first false alarm you look carefully. After the four hundredth you click it away. This is called <strong>alert fatigue</strong>, and it happens to everybody. It has cost companies dearly: in 2013, attackers stole the data of 40 million payment cards from the American chain Target. The security system had seen the malware and raised an alert. Nobody acted on it in time.</p>
<p>You recognise it in the numbers: many alerts of one rule, nearly all false, closed faster and faster, and at the same time the real ones wait longer and longer.</p>
<p>What helps:</p>
<ol>
<li><strong>Repair or switch off</strong> the worst rule. Every week, one.</li>
<li>A rule of thumb: if more than half of its alerts are false, a rule belongs back on the workbench.</li>
<li>Join alerts of the same story into one.</li>
<li>Let a machine look up the dull things (lab 13).</li>
<li>Shorter shifts, breaks, and other work in between.</li>
</ol>
<p>Switching off is allowed. A rule that nobody believes protects nobody. But write down that it is off, why, and who repairs it until when.</p>
<h2 id="s-a-report-for-people-who-decide">A report for people who decide</h2>
<p>One page. Every number must answer: <strong>are we safer, and what must you decide?</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Good</th>
<th>Only looks good</th>
</tr>
</thead>
<tbody><tr>
<td>Time until a real attack was noticed, and last month&#39;s value</td>
<td>Number of events in the SIEM</td>
</tr>
<tr>
<td>What we could not see, and what it would cost to see it</td>
<td>Number of blocked packets</td>
</tr>
<tr>
<td>The rule that costs us 16 hours a week, and how to repair it</td>
<td>Alerts closed per person</td>
</tr>
<tr>
<td>What we have learned from the worst case</td>
<td>&quot;0 incidents&quot;</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/55/v1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-55, Measurement Guide for Information Security</a></li>
<li><a href="https://www.commerce.senate.gov/services/files/24d3c229-4f2f-405d-b8db-a3a67f183883" target="_blank" rel="noopener noreferrer">A &quot;Kill Chain&quot; Analysis of the 2013 Target Data Breach, US Senate</a>: with the alerts that nobody followed</li>
<li><a href="https://sre.google/sre-book/being-on-call/" target="_blank" rel="noopener noreferrer">Site Reliability Engineering, chapter &quot;Being On-Call&quot;, Google</a>: what makes shifts bearable</li>
</ul>
`,module:"30-security-operations"},{schema_version:1,id:"16-night-shift",title:"Case file: one night shift",summary:"Friday, five to ten in the evening. You are alone until six. Most of what comes in is nothing. One small line about a service account is the end of a story that began an hour earlier, and somebody is trying to delete the backups.",track:"core",difficulty:"advanced",estimated_minutes:80,tags:["case file","night shift","triage","edr","phishing","service account","ransomware","backup","handover","capstone"],objectives:["Run a whole shift alone","Follow a story backwards, from the last trace to the first","Contain an attack, and live with the side effects","Hand over and report"],standards:{mitre_attack:["T1566.001","T1059.001","T1053.005","T1555.004","T1078.002","T1490","T1071.001"],nist:["SP 800-61r3","CSF 2.0 DE.AE","CSF 2.0 RS.MI"],cis:["Control 5.5","Control 11","Control 17"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["soc","risk"],apps:["watchroom","bulkhead","mailbox","terminal","report","guide"],open:["watchroom"],banner:"What is planned tonight:  cat ~/tonight.txt",notify:{title:"Friday, 21:55",body:"Daniel: The house is yours. Nothing is open. Everything about tonight is in ~/tonight.txt. If you need somebody, call. Nobody is ever angry about a call too many.",icon:"watchroom"},files:[{path:"/home/learner/tonight.txt",age:0,content:`TONIGHT, Friday 20 November to Saturday 21 November 2026        times in UTC

Planned
  21:30 - 23:00  Berth 4: the last containers. Jason Webb is at the crane.
                 The crane has a controller of its own. The laptop ws-23 is
                 only for plans and lists.
  02:00 - 02:40  Backup of files01, web01, fin01 and db01 to backup01,
                 with the account svc-backup.
  Brian Foster (dispatch) works late.

Travel
  Ruth Palmer    Boston, USA, 19 to 23 November

Who decides
  Laptops        you
  Accounts       you. After that, tell Martin Olson
  Servers        Mary Oakley, by telephone, also at night

On call          Owen Clarke, for everything that must run
Next shift       Daniel Price, 06:00
`}],soc:{page:"alerts",range:"-4h",clock:"2026-11-20 21:55",stories:["night"],away:{ruth:["2026-11-19","2026-11-24"]},nextCase:340,hello:"Friday night. Nothing is open.",whois:[{value:"berth-plan.example",text:"Registered on Thursday, 19 November 2026. Owner hidden."},{value:"203.0.113.99",text:"A rented server. The names berth-plan.example and crane-servlce.example point to it."},{value:"crane-servlce.example",text:"Registered on Thursday, 19 November 2026. Looks like the partner crane-service.example, with an l instead of an i."},{value:"192.0.2.251",text:"Harbourside Inn, Boston, USA. Guest network."},{value:"198.51.100.171",text:"Has been knocking at every door of the internet for months. Hundreds of reports."},{value:"svc-backup",text:"Is used only on backup01 (10.20.4.60), every night at 02:00. No person signs in with it."}],shift:{end:"2026-11-21 06:00",team:"Daniel Price takes over at 06:00.",need:!0,open:[],must:{"*":[["next","ws-23|set up|scratch|backup|check|look|laptop|owen","What shall I do first when I sit down? One clear step, please."],["who","daniel|owen|martin|jason|price|clarke|olson","Who does it? A name, please."],["until","[0-9]","Until when? A time or a day, please."]]},watch:{re:"backup|svc-backup",ask:"What about the backup of this night? Did it run?"}},edr:{live:[6388],detections:[{id:"D-11",host:"ws-23",at:"2026-11-20 23:52",title:"Office program starts PowerShell with a hidden command",sev:"high",pid:6240,text:"Happened at 22:29. The laptop had no contact at the quay, and its sensor could report only now."}]},alerts:[{id:"A-2501",at:"2026-11-20 22:12",title:"Several wrong passwords for one account",sev:"medium",rule:"Several wrong passwords for one account",user:"brian",src:"10.20.4.132",text:"Four wrong passwords for the account `brian` within one minute.",q:"user=brian sourcetype=win:security",r0:"2026-11-20 22:00",r1:"2026-11-20 22:15",truth:"bp",why:{bp:"Yes. Own laptop, he works late, and he was in 50 seconds later.",fp:"The rule is right, the four attempts were real. Real and harmless is a benign positive.",tp:"His own laptop, he is on duty, and then he is in. Where is the attacker?"}},{id:"A-2502",at:"2026-11-20 23:33",title:"Service account signs in from a laptop",sev:"high",rule:"Service account signs in from a laptop",host:"backup01",user:"svc-backup",src:"10.20.4.123",text:"`svc-backup` has signed in from the address 10.20.4.123. This account belongs to a program, and is only used on `backup01`.",q:"user=svc-backup",r0:"2026-11-20 23:00",r1:"2026-11-20 23:45",steps:["Whose address is that?","What did the account do then?","What happened on this computer in the last hours?"],truth:"tp",why:{tp:"Yes. This was the end of the story, and you have found its beginning.",bp:"No person signs in with this account, and tonight nothing of the kind was planned.",fp:"The sign-in is real. Who sits at 10.20.4.123?"}},{id:"A-2503",at:"2026-11-20 23:40",title:"Mail reported by a user",sev:"medium",rule:"Mail reported by a user",user:"alan",text:"Alan Pierce has reported a mail: `Berth 4: changed plan for Saturday`, with an attachment. See the Mailbox.",q:'index=mail subject="Berth 4: changed plan*"',r0:"2026-11-20 22:00",r1:"2026-11-20 23:45",truth:"tp",why:{tp:"Yes. That was the door.",bp:"The sender is crane-servlce, with an l. Look at it once more.",fp:"Alan was right to report it."}},{id:"A-2504",at:"2026-11-20 23:52",title:"Office program starts PowerShell with a hidden command",sev:"high",rule:"Bulkhead: office program starts a shell",host:"ws-23",user:"jason",text:"Reported late: it happened at 22:29. More in **Bulkhead**.",q:"host=ws-23 sourcetype=win:sysmon",r0:"2026-11-20 22:25",r1:"2026-11-20 22:40",truth:"tp",why:{tp:"Yes. And the rule for it was written by you.",bp:"Which plan of a crane needs a hidden PowerShell?",fp:"The rule is right: DocWriter has started PowerShell."}},{id:"A-2505",at:"2026-11-21 00:52",title:"SQL words in a web address",sev:"medium",rule:"SQL words in a web address",host:"web01",src:"198.51.100.171",text:"Two requests to `/track` with SQL words.",q:"index=web src=198.51.100.171",r0:"2026-11-21 00:45",r1:"2026-11-21 01:00",truth:"tp",why:{tp:"Yes. A real attempt, refused twice.",bp:"Nobody has planned a test tonight.",fp:"These are real attempts. They only did not work."}},{id:"A-2506",at:"2026-11-21 01:16",after:"!edr.ws-23.iso",title:"Large upload to an unknown site",sev:"high",rule:"Large upload to an unknown site",host:"ws-23",user:"jason",src:"10.20.4.123",text:"ws-23 has sent more than one gigabyte to berth-plan.example. **It is still in the network.**",q:"domain=berth-plan.example bytes_out>1000000",r0:"2026-11-21 01:00",r1:"2026-11-21 01:20",truth:"tp",why:{tp:"Yes. This would not have happened if the laptop had been isolated earlier. It belongs into the report, too.",bp:"Nobody has planned this.",fp:"The upload is real."}},{id:"A-2507",at:"2026-11-21 02:45",after:"off.svc-backup || reset.svc-backup",title:"No backup tonight",sev:"high",rule:"Nothing from the backup by 02:45",host:"backup01",text:"By 02:45, not one of the four servers has sent its backup.",q:"rule=backup",r0:"2026-11-21 02:00",r1:"2026-11-21 02:45",truth:"bp",why:{bp:"Yes. We did this ourselves: the account of the backup is locked. Real, expected, and it still needs somebody to act: Owen.",fp:"The rule is right, there is really no backup. We know why.",tp:"It looks like an attack, but who locked svc-backup tonight?"}},{id:"A-2508",at:"2026-11-21 03:27",title:"Sign-in from another country",sev:"high",rule:"Sign-in from another country",user:"ruth",src:"192.0.2.251",text:"`ruth` signed in to the VPN from the United States (US).",q:"index=vpn user=ruth",r0:"2026-11-21 03:00",r1:"2026-11-21 04:00",truth:"bp",why:{bp:"Yes. She is in Boston, the address is a hotel, and there it is half past ten in the evening.",fp:"The rule is right, she is in the US. Real and expected.",tp:"What does ~/tonight.txt say about Ruth?"}}]},risk:{mail:{me:"you@watch-house.example",external:!0,messages:[{id:"alan",name:"Alan Pierce",addr:"alan.pierce@harbourline.lab",date:"Fri 20 Nov 2026 23:39",after:"alertseen(A-2503)",subject:"Fwd: Berth 4: changed plan for Saturday",body:`Hello Watch House,

I have seen this only now, at home. It is from "office@crane-servlce.example", with a file **Berth_plan_Sat.docm**.

We have no plan for Saturday at berth 4. And our crane firm is called crane-serv**i**ce.

I have not opened it. Jason and Nancy have got it, too.

Alan`},{id:"jason",name:"Jason Webb",addr:"jason.webb@harbourline.lab",date:"Fri 20 Nov 2026 23:58",after:"edr.ws-23.iso",subject:"My laptop has no network",body:`Hi,

my laptop says that you have cut it off. All right, the last container has been on the quay since eleven. The crane does not need it.

Yes, I have opened the plan at half past ten. It was empty, so I thought that somebody had made a mistake. Was that bad?

And something else, perhaps it is important: in summer Owen repaired the backup from my laptop. He had to type a password, and Windows asked whether it should remember it.

Jason`},{id:"owen",name:"Owen Clarke",addr:"owen.clarke@harbourline.lab",date:"Sat 21 Nov 2026 02:51",after:"alertseen(A-2507)",subject:"Backup??",body:`I am awake, my telephone has rung: no backup tonight. The account does not work.

What has happened, and what shall I do?

Owen`,replies:[{id:"open",again:!0,label:"Open the old account again, so that the backup runs",text:"I have locked it. I will open it again for you, then you can start the backup.",then:"Owen: But if somebody has the password... then he can come in again, too?"},{id:"new",label:"New password, run it by hand now, and check yesterday's copies",text:"Somebody has stolen the password of svc-backup from ws-23, and tried to delete the backups of files01 and db01 at 23:32. It did not work, sudo refused. The account is locked. Please give it a new password now, only on backup01, start the backup by hand, and check that last night's copies are complete. ws-23 stays isolated, you can set it up on Monday.",then:"Owen: Understood. The copies of last night are complete. The new backup is running, it will be done at 05:10."},{id:"wait",again:!0,label:"Wait until Monday",text:"We have an attack. No backup until Monday, please.",then:"Owen: On the one weekend on which somebody wants to destroy our data? Are you sure?"}]}]}}},report:{title:"One night shift",intro:"One page for Hannah, Martin and Mary. Every answer is in the logs, or you have decided it yourself.",fields:[{label:"How did it begin?",options:["A guessed password","A document in a mail","A hole in the web server","A stolen laptop"],accept:["A document in a mail"],wrong:"What stands at the top of the process tree on ws-23?"},{label:"Which computer was the first one?",placeholder:"ws-..",accept:["ws-23"],wrong:"Whose laptop has the address 10.20.4.123?"},{label:"At what time was the document opened? (UTC)",placeholder:"hh:mm",accept:["22:29","22:29:40","/^22:(29|30)(:\\d\\d)?$/"],wrong:"Look at docwriter.exe in the tree. The detection came more than an hour later."},{label:"Which account did the attacker use after that?",placeholder:"account",accept:["svc-backup"],wrong:"It belongs to a program, not to a person."},{label:"What did he try to do on backup01?",options:["Copy the backups","Delete the backups","Read mails","Restart the server"],accept:["Delete the backups"],wrong:"Look at the commands with sudo on backup01."},{label:"Did it work?",options:["Yes, all backups are gone","No, sudo refused the command","Nobody knows"],accept:["No, sudo refused the command"],wrong:"The line in the log says: command not allowed."},{label:"How many minutes lay between the opened document and your first alert about it (A-2502)?",placeholder:"minutes",accept:["63","64","/^6[2-5]( min(utes)?)?$/"],wrong:"From 22:29 to 23:33."},{label:"Which side effect did your work have?",options:["None","The backup of the night did not run at 02:00","The crane stopped","The website was off"],accept:["The backup of the night did not run at 02:00"],wrong:"Which alert came at 02:45, and why?"},{label:"What must change first?",options:["Jason must be punished","No passwords of service accounts on laptops","No more mails with attachments at all","A second crane"],accept:["No passwords of service accounts on laptops"],wrong:"How did the attacker get from one laptop to the server with all backups? Read Jason's mail."}],success:"Hannah reads it at seven, at home, with her first coffee. She writes only one line back: Good night. In both meanings."},checks:[{id:"quiet",title:"Your shift begins. Read `~/tonight.txt`. Then press **Wait for the next alert** on the page Alerts, and decide about the first one, A-2501",type:"simulated_state",condition:"closedok(A-2501)",see:{t:"The first ten minutes",id:"s-the-first-ten-minutes"},near:[{k:"if",cond:"al.A-2501.slip",html:"The sentence of the rule is true, and there is a harmless reason. That is a benign positive."},{k:"if",cond:"!alertseen(A-2501)",html:"Nothing has happened yet. Press &quot;Wait for the next alert&quot; on the page Alerts."}],hints:["<code>cat ~/tonight.txt</code> in the terminal. Then the page Alerts, &quot;Wait for the next alert&quot;.","Brian works late tonight. From which computer did the attempts come, and what happened 50 seconds later?","&quot;Benign positive&quot;, for example <code>Own laptop, he works late, signed in at 22:10</code>."],learnHtml:"Most of a night is this: small things with a small reason. Take them seriously all the same, because the habit of looking is what you need two hours later.",answer:{steps:["&quot;Benign positive&quot;, for example <code>Own laptop, he works late, signed in at 22:10</code>."]},titleHtml:"Your shift begins. Read <code>~/tonight.txt</code>. Then press <strong>Wait for the next alert</strong> on the page Alerts, and decide about the first one, A-2501"},{id:"whose",title:"Wait for the next one: `svc-backup`, an account of a program, has signed in from the address 10.20.4.123. Whose computer is that? Give its name",type:"answer_submitted",prompt:"ws-..",accept:["ws-23"],see:{t:"Backwards",id:"s-backwards"},near:[{k:"ans",v:"backup01",html:"There the sign-in arrived. Where did it come from?"},{k:"ans",v:"10.20.4.60",html:"That is backup01 itself, the right place for this account. The alert speaks of 10.20.4.123."}],hints:["&quot;Wait for the next alert&quot;, and open A-2502.","Click on the address 10.20.4.123.","It is <strong>ws-23</strong>, the laptop of Jason Webb, who works at the crane."],learnHtml:"One line, half past eleven at night. A program has no laptop. So somebody else is using its name. You have the end of a thread in your hand. Now pull.",answer:{v:"ws-23"},titleHtml:"Wait for the next one: <code>svc-backup</code>, an account of a program, has signed in from the address 10.20.4.123. Whose computer is that? Give its name"},{id:"wish",title:"What did this account try to delete on `backup01`? Give the first folder",type:"answer_submitted",prompt:"/...",accept:["/backups/files01","/backups/files01/"],see:{t:"Why the backups?",id:"s-why-the-backups"},near:[{k:"ans",v:"/backups/db01",html:"That was the second attempt. The first one was 47 seconds earlier."},{k:"ans",v:"/backups",html:"More exactly: which folder in it?"}],hints:["&quot;Look at the events&quot; in A-2502. There are lines of <code>sudo</code> on backup01.","The field <code>command</code> shows what was tried. The older line is at 23:32:15.","<code>rm -r</code> for <strong>/backups/files01</strong>, and a minute later for db01. Both times: command not allowed."],learnHtml:"Now you know that this is no accident and no small thing. Nobody deletes backups for fun. It is the last step before something much worse.",answer:{v:"/backups/files01"},titleHtml:"What did this account try to delete on <code>backup01</code>? Give the first folder"},{id:"tree",title:"Look at this laptop in **Bulkhead**. Which program without a signature is running there?",type:"answer_submitted",prompt:"....exe",accept:["berth-view.exe"],see:{t:"Backwards",id:"s-backwards"},near:[{k:"ans",v:"powershell.exe",html:"That one is signed and has ended already. Look for the mark &quot;not signed&quot;."}],hints:["Bulkhead, page Computers, ws-23.","In the list there is one program with the mark &quot;not signed&quot;. Click on it to see the tree.","<strong>berth-view.exe</strong>, started by PowerShell, started by DocWriter, started from a mail."],learnHtml:"The laptop has not reported anything yet, but its events are there. It stands at the quay, where the wireless network is weak. A sensor can be late. That does not mean that it saw nothing.",answer:{v:"berth-view.exe"},titleHtml:"Look at this laptop in <strong>Bulkhead</strong>. Which program without a signature is running there?"},{id:"key",title:"How did it get to the account of the backup? In the tree there is a Windows program that lists for which computers Windows has stored a password. Which one?",type:"answer_submitted",prompt:"....exe",accept:["cmdkey.exe","cmdkey","cmdkey.exe /list"],see:{t:"Service accounts",id:"s-service-accounts"},near:[{k:"ans",v:"net.exe",html:"That one looked at what backup01 offers. Which one asked for stored sign-ins?"},{k:"ans",v:"schtasks.exe",html:"That one makes sure that the program comes back. Which one asked for stored sign-ins?"}],hints:["Look at the small programs below berth-view.exe.","One of them is not in the tree of lab 10. Its command ends with <code>/list</code>.","<strong>cmdkey.exe</strong> lists the sign-ins that Windows has stored: for which computer, and for which account. It does not print the password, but a program that runs as Jason can get at it."],learnHtml:"In summer, somebody was in a hurry and let Windows remember a password. For four months it lay there and harmed nobody. Tonight it was the bridge from a laptop to the most important server.",answer:{v:"cmdkey.exe"},titleHtml:"How did it get to the account of the backup? In the tree there is a Windows program that lists for which computers Windows has stored a password. Which one?"},{id:"iso",title:"Cut the laptop off, and save the evidence before you do anything else on it",type:"simulated_state",condition:"edr.ws-23.iso && (edr.ws-23.took || edr.ws-23.late)",see:{t:"Every response has a price",id:"s-every-response-has-a-price"},near:[{k:"if",cond:"edr.ws-23.iso && !edr.ws-23.took",html:"He is cut off. Now save the evidence, as long as the program is still in memory."},{k:"if",cond:"edr.ws-23.took && !edr.ws-23.iso",html:"The evidence is safe. But the program can still call its server. Isolate."},{k:"if",cond:"edr.ws-23.respawn",html:"You have ended the program, and its task has started it again. Isolate the laptop first."}],hints:["In Bulkhead, ws-23, &quot;Isolate&quot;.","Then &quot;Collect evidence&quot;, before you end or lock away anything."],learnHtml:"Does the crane need this laptop? You have looked it up at ten o&#39;clock: no, it has a controller of its own. This is why one reads such lists before anything happens.",answer:{steps:["Then &quot;Collect evidence&quot;, before you end or lock away anything."]},titleHtml:"Cut the laptop off, and save the evidence before you do anything else on it"},{id:"lock",title:"The stolen account still works, on every server. Lock it, although you know what else depends on it",type:"simulated_state",condition:"off.svc-backup || reset.svc-backup",see:{t:"Every response has a price",id:"s-every-response-has-a-price"},near:[{k:"if",cond:"off.jason",html:"Jason&#39;s account is locked, that is careful. But the stolen one is svc-backup."}],hints:["&quot;Respond...&quot; in the alert A-2502 or in the case.","&quot;Lock an account, close its sessions&quot;, target <code>svc-backup</code>."],learnHtml:"The laptop is cut off, but the password is not. Whoever has it can come through the VPN, or from another laptop. So this account must go. In two and a half hours somebody will miss it. Remember that.",answer:{steps:["&quot;Lock an account, close its sessions&quot;, target <code>svc-backup</code>."]},titleHtml:"The stolen account still works, on every server. Lock it, although you know what else depends on it"},{id:"hunt",title:"Three people have got the mail with the document. Search all computers for the **program** (hash or name). On how many **other** laptops has it run?",type:"answer_submitted",prompt:"Number",accept:["0","none","zero"],see:{t:"Backwards",id:"s-backwards"},near:[{k:"ans",v:"1",html:"That is ws-23 itself. How many others?"},{k:"ans",v:"3",html:"Three people have got the mail. How many laptops have run the program?"}],hints:["In Bulkhead, click on berth-view.exe, &quot;Search all computers for this file&quot;.","Or the page Hunt, and <code>berth-view.exe</code>.","Only ws-23 is in the list. So on <strong>0</strong> others."],learnHtml:"A result of zero is a result, too, if you have really looked. Write it down: &quot;searched on all laptops, found only on ws-23&quot;.",answer:{v:"0"},titleHtml:"Three people have got the mail with the document. Search all computers for the <strong>program</strong> (hash or name). On how many <strong>other</strong> laptops has it run?"},{id:"door",title:"Block the server of the attacker, and take his mails out of the mailboxes",type:"simulated_state",condition:"(blocked.berth-plan.example || blocked.203.0.113.99) && (purged.crane-servlce.example || purged.office@crane-servlce.example)",see:{t:"Every response has a price",id:"s-every-response-has-a-price"},near:[{k:"if",cond:"purged.crane-service.example",html:"That is your real partner! The false one is written with an l: crane-ser<strong>vl</strong>ce."},{k:"if",cond:"blocked.berth-plan.example || blocked.203.0.113.99",html:"The server is blocked. Now the mails."},{k:"if",cond:"purged.crane-servlce.example",html:"The mails are gone. Now block the server."}],hints:["&quot;Respond...&quot;, &quot;Block an address or a domain&quot;: <code>berth-plan.example</code>.","&quot;Respond...&quot;, &quot;Take mails from a sender out of all mailboxes&quot;: <code>crane-servlce.example</code>. With an l."],learnHtml:"Alan was careful. Nancy will read her mails tomorrow at breakfast. She must not find this one.",answer:{steps:["&quot;Respond...&quot;, &quot;Take mails from a sender out of all mailboxes&quot;: <code>crane-servlce.example</code>.","With an l."]},titleHtml:"Block the server of the attacker, and take his mails out of the mailboxes"},{id:"case",title:"One story, one case: put A-2502, A-2503 and A-2504 into it, severity critical, and add the laptop, the account and the domain as indicators",type:"simulated_state",condition:"incase(A-2502, A-2503, A-2504) && caseof(A-2502, sev, critical) && ioccase(ws-23, svc-backup, berth-plan.example)",see:{t:"Backwards",id:"s-backwards"},near:[{k:"if",cond:"incase(A-2502, A-2503, A-2504) && !caseof(A-2502, sev, critical)",html:"All three are there. Now the severity of the case: Critical."},{k:"if",cond:"incase(A-2502, A-2503, A-2504) && caseof(A-2502, sev, critical)",html:"Now the three indicators: laptop, account, domain."},{k:"if",cond:"!alertseen(A-2504)",html:"The third alert has not come yet. Wait for the next alert."}],hints:["Make a case from A-2502, and put A-2503 and A-2504 into it. If one is not there yet: &quot;Wait for the next alert&quot;.","In the case: severity Critical. Somebody has tried to destroy the backups.","Under &quot;Indicators and people&quot;, add <code>ws-23</code>, <code>svc-backup</code> and <code>berth-plan.example</code>."],learnHtml:"Three alerts, three different logs, no common word in their titles. Only you know that they are one story. If you go home without writing it down, nobody knows it.",answer:{steps:["Under &quot;Indicators and people&quot;, add <code>ws-23</code>, <code>svc-backup</code> and <code>berth-plan.example</code>."]},titleHtml:"One story, one case: put A-2502, A-2503 and A-2504 into it, severity critical, and add the laptop, the account and the domain as indicators"},{id:"rest",title:"The night goes on. Wait for the others, and decide about A-2505 (the website) and A-2508 (Ruth)",type:"simulated_state",condition:"closedok(A-2505, A-2508)",see:{t:"The first ten minutes",id:"s-the-first-ten-minutes"},near:[{k:"if",cond:"al.A-2505.slip || al.A-2508.slip",html:"Read what Daniel says in the alert, open it again, and choose again."},{k:"if",cond:"closedok(A-2505)",html:"One of two. A-2508 comes at 03:27."}],hints:["A-2505 comes at 00:52, A-2508 at 03:27. &quot;Wait for the next alert&quot;.","A-2505: which status did the server answer? A-2508: what does ~/tonight.txt say about Ruth?","A-2505: &quot;True positive&quot;, <code>Two attempts, both refused with 400</code>. A-2508: &quot;Benign positive&quot;, <code>She is in Boston, address of a hotel</code>."],learnHtml:"It is hard to look carefully at small things after a big one. That is exactly when mistakes happen. Two alerts, two questions: did it work, and was it expected?",answer:{steps:["A-2505: &quot;True positive&quot;, <code>Two attempts, both refused with 400</code>.","A-2508: &quot;Benign positive&quot;, <code>She is in Boston, address of a hotel</code>."]},titleHtml:"The night goes on. Wait for the others, and decide about A-2505 (the website) and A-2508 (Ruth)"},{id:"owen",title:"At 02:45 there is an alert that you have caused yourself. Close it, and tell Owen in the **Mailbox** what he must do",type:"simulated_state",condition:"closedok(A-2507) && mail.owen.reply == new",see:{t:"Every response has a price",id:"s-every-response-has-a-price"},near:[{k:"if",cond:"mail.owen.reply == open",html:"The attacker still knows the old password. Answer again."},{k:"if",cond:"mail.owen.reply == wait",html:"Tonight is the night in which you need a backup. Answer again."},{k:"if",cond:"mail.owen.reply == new && !closedok(A-2507)",html:"Owen knows what to do. Now close the alert A-2507."},{k:"if",cond:"!off.svc-backup && !reset.svc-backup",html:"This alert comes only if svc-backup is locked."}],hints:["The alert A-2507 comes at 02:45, and shortly after that Owen&#39;s mail.","The alert: real, and expected, because of you. &quot;Benign positive&quot;, <code>svc-backup is locked by us since the attack</code>.","Owen: &quot;New password, run it by hand now, and check yesterday&#39;s copies&quot;."],learnHtml:"There it is, the price. Three hours ago you decided this, and it was right. Now it needs a second half: the backup must run all the same, tonight, and without the old password.",answer:{steps:["Owen: &quot;New password, run it by hand now, and check yesterday&#39;s copies&quot;."]},titleHtml:"At 02:45 there is an alert that you have caused yourself. Close it, and tell Owen in the <strong>Mailbox</strong> what he must do"},{id:"hand",title:"Six o'clock. Hand over to Daniel, page **Shift**",type:"simulated_state",condition:"kv(hand.ok, true)",see:{t:"Three readers",id:"s-three-readers"},near:[{k:"if",cond:"hand.asked > 0",html:"Daniel still has a question, below the button. Answer it in the right field."},{k:"if",cond:"case.n > 0",html:"Add your case on the page Shift first."}],hints:["Page Shift. Your case is offered there: &quot;Add C-340&quot;.","State: what is isolated, locked, blocked. Next step: what is still to do with ws-23? Who, and until when?","State: <code>ws-23 isolated, svc-backup locked, domain blocked, evidence saved</code>. Next: <code>Ask Owen whether the backup is complete, ws-23 stays isolated until he sets it up again</code>. Who: <code>Daniel, with Owen</code>. Until: <code>08:00</code>. To watch: <code>The backup runs by hand until 05:10</code>."],learnHtml:"Daniel has slept well and knows nothing. In four lines he must be able to go on. And you must be able to sleep.",answer:{steps:["State: <code>ws-23 isolated, svc-backup locked, domain blocked, evidence saved</code>.","Next: <code>Ask Owen whether the backup is complete, ws-23 stays isolated until he sets it up again</code>.","Who: <code>Daniel, with Owen</code>.","Until: <code>08:00</code>.","To watch: <code>The backup runs by hand until 05:10</code>."]},titleHtml:"Six o&#39;clock. Hand over to Daniel, page <strong>Shift</strong>"},{id:"rep",title:"Last thing before you sleep: the **Incident Report**",type:"simulated_state",condition:"report.ok",see:{t:"Three readers",id:"s-three-readers"},near:[{k:"if",cond:"app(report)",html:"Fields with a mistake are marked, and each says where to look."}],hints:["Everything is in your case, in Bulkhead and in the mails.","The document was opened at 22:29. Your first alert came at 23:33. Read Jason&#39;s mail for the last question.","A document in a mail, ws-23, 22:29, svc-backup, Delete the backups, No (sudo refused), 64, The backup did not run at 02:00, No passwords of service accounts on laptops."],learnHtml:"The night in nine lines. For Mary, the last one is the most important: what must change? Not a person, but a password on a laptop.",answer:{steps:["A document in a mail, ws-23, 22:29, svc-backup, Delete the backups, No (sudo refused), 64, The backup did not run at 02:00, No passwords of service accounts on laptops."]},titleHtml:"Last thing before you sleep: the <strong>Incident Report</strong>"}],flags:[],quiz:[{id:"q1",prompt:"Why was a sign-in of `svc-backup` from a laptop so suspicious, although the password was right?",options:["Laptops may not use the network of the company at night","Service accounts have no password","It is normally used from one place only","The alert was marked as high"],correct:2,explanation:"Service accounts are the easiest baseline of all: one computer, one time, one task. Everything else is worth an alert. For people, you could never be so strict.",promptHtml:"Why was a sign-in of <code>svc-backup</code> from a laptop so suspicious, although the password was right?",optionsHtml:["Laptops may not use the network of the company at night","Service accounts have no password","It is normally used from one place only","The alert was marked as high"],explHtml:"Service accounts are the easiest baseline of all: one computer, one time, one task. Everything else is worth an alert. For people, you could never be so strict."},{id:"q2",prompt:"Why do attackers go for the backups first?",options:["Backups are the most expensive files of every company","Without backups, the company must pay","Because backups are never watched","To save space"],correct:1,explanation:"Whoever can restore does not pay. So keep at least one copy that nobody can delete from the network, not even with the right password.",promptHtml:"Why do attackers go for the backups first?",optionsHtml:["Backups are the most expensive files of every company","Without backups, the company must pay","Because backups are never watched","To save space"],explHtml:"Whoever can restore does not pay. So keep at least one copy that nobody can delete from the network, not even with the right password."},{id:"q3",prompt:"You locked svc-backup, and the backup did not run. Was it wrong to lock it?",options:["Yes, because service accounts may never be locked by anybody","No, but somebody must take care of the side effect","Yes, the backup is more important","It makes no difference"],correct:1,explanation:"Every response has a price. Know it before, say it aloud, and make sure that the backup runs in another way in the same night.",promptHtml:"You locked svc-backup, and the backup did not run. Was it wrong to lock it?",optionsHtml:["Yes, because service accounts may never be locked by anybody","No, but somebody must take care of the side effect","Yes, the backup is more important","It makes no difference"],explHtml:"Every response has a price. Know it before, say it aloud, and make sure that the backup runs in another way in the same night."},{id:"q4",prompt:"What saved the backups tonight?",options:["The password was long","The account had only the rights that it needed","The firewall","The attacker was too slow"],correct:1,explanation:"svc-backup may write backups, but not delete them as root. Least privilege works also when everything else has failed.",promptHtml:"What saved the backups tonight?",optionsHtml:["The password was long","The account had only the rights that it needed","The firewall","The attacker was too slow"],explHtml:"svc-backup may write backups, but not delete them as root. Least privilege works also when everything else has failed."},{id:"q5",prompt:"The sensor of the laptop reported 83 minutes late. What do you learn from it?",options:["One source alone is not enough","All alerts are late","Laptops do not belong to a quay","Sensors are useless and should be removed again"],correct:0,explanation:"The laptop was silent, but the server was not. That is why you collect logs from many places, and why the story was found from its end.",promptHtml:"The sensor of the laptop reported 83 minutes late. What do you learn from it?",optionsHtml:["One source alone is not enough","All alerts are late","Laptops do not belong to a quay","Sensors are useless and should be removed again"],explHtml:"The laptop was silent, but the server was not. That is why you collect logs from many places, and why the story was found from its end."}],groups:[{title:"Quiet",checks:["quiet"]},{title:"Something is wrong",checks:["whose","wish","tree","key"]},{title:"Stop him",checks:["iso","lock","hunt","door","case"]},{title:"Until morning",checks:["rest","owen","hand","rep"]}],walk:`<ol>
<li>&quot;Wait for the next alert&quot;. A-2501 is like the one in lab 1.</li>
<li>Wait. In A-2502, click on the address.</li>
<li>&quot;Look at the events&quot;. On backup01, <code>sudo</code> has written what was tried.</li>
<li>Bulkhead, Computers, ws-23.</li>
<li>In the tree, below the program without a signature.</li>
<li>&quot;Isolate&quot;, then &quot;Collect evidence&quot;.</li>
<li>Watchroom, &quot;Respond...&quot;, &quot;Lock an account&quot;.</li>
<li>Bulkhead, Hunt, or the button in the details of the program.</li>
<li>&quot;Respond...&quot;, twice: block, and take the mails out.</li>
<li>&quot;Put into a case...&quot; for all three. Then severity and indicators in the case.</li>
<li>Wait for the others. Each time: look, decide, write one sentence.</li>
<li>The alert of 02:45 explains itself, if you remember step 7. Then Owen&#39;s mail.</li>
<li>Page Shift. Add your case, fill in the four lines, and write what else must be watched.</li>
<li>The report has nine questions. The times are in Bulkhead and in the alerts.</li>
</ol>
`,lessonHtml:`<p>It is Friday, 21:55. The others go home. The screen is quiet, the coffee is hot, and you are alone until six. This is the lab in which everything comes together. Nothing here is new, but this time nobody tells you which alert is the important one.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To run a shift alone, from the first alert to the handover</li>
<li>To follow a story backwards</li>
<li>To decide, although every decision has a price</li>
<li>To write down what happened, for three different readers</li>
</ul>
<h2 id="s-the-first-ten-minutes">The first ten minutes</h2>
<ol>
<li><strong>What is open?</strong> The handover of the last shift.</li>
<li><strong>What is planned?</strong> Work, travel, who is on duty. Here: <code>cat ~/tonight.txt</code>.</li>
<li><strong>Who decides, and who is awake?</strong> Names and numbers, before you need them.</li>
<li><strong>Do all sources talk?</strong> One look at the page Sources.</li>
</ol>
<p>Then the waiting begins. On the page Alerts there is a button <strong>Wait for the next alert</strong>: the clock jumps forward to the moment in which something happens. The search only knows what has happened until then, as in real life.</p>
<blockquote>
<p>Time matters tonight. The attacker does not wait for you. What you stop early does not happen later.</p>
</blockquote>
<h2 id="s-backwards">Backwards</h2>
<p>A story in the logs rarely begins with the first alert. Often you see the third or the fourth step, because the first ones were quiet, or because a sensor was late. So you go back:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You see</th>
<th>Ask</th>
<th>Look in</th>
</tr>
</thead>
<tbody><tr>
<td>A strange sign-in</td>
<td>From which computer?</td>
<td>The address, &quot;Who is this?&quot;</td>
</tr>
<tr>
<td>A strange computer</td>
<td>What runs there, and who started it?</td>
<td>Bulkhead, process tree</td>
</tr>
<tr>
<td>A strange program</td>
<td>Where did it come from?</td>
<td>The parent, the document, the mail</td>
</tr>
<tr>
<td>A mail</td>
<td>Who else got it?</td>
<td>Mail gateway</td>
</tr>
</tbody></table></div>
<p>And then forward again: what has this account, this program, this address done since?</p>
<h3 id="s-service-accounts">Service accounts</h3>
<p>An account such as <code>svc-backup</code> belongs to a program, not to a person. It works on one computer, at one time, for one task. So it is easy to watch: <strong>every</strong> sign-in from anywhere else is an alarm. Attackers love such accounts all the same. They have many rights, their passwords rarely change, and nobody notices when they work at night.</p>
<p>They often find the password where somebody has saved it for convenience. Windows can remember passwords for servers. <code>cmdkey /list</code> shows for which ones, and for which account, but not the password itself. A program that runs as this person can get at it all the same. The command is a normal command, and a present for whoever runs it on a foreign laptop.</p>
<h3 id="s-why-the-backups">Why the backups?</h3>
<p>Groups that encrypt companies prepare it for hours or days: get in, look around, find a strong account, copy data, <strong>destroy the backups</strong>, and only then encrypt. Whoever has no backup pays. So an attempt to delete backups is one of the loudest warnings that exist. It means: tonight or tomorrow. Two things protect you: accounts that may write backups but not delete them, and one copy that cannot be reached over the network at all.</p>
<h2 id="s-every-response-has-a-price">Every response has a price</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You do</th>
<th>It stops</th>
<th>It costs</th>
</tr>
</thead>
<tbody><tr>
<td>Isolate a laptop</td>
<td>The program, the connection of the attacker</td>
<td>Somebody cannot work. Tonight: is the crane affected?</td>
</tr>
<tr>
<td>Lock an account</td>
<td>The attacker, on all servers</td>
<td>Whatever else uses this account</td>
</tr>
<tr>
<td>Block a domain</td>
<td>New victims</td>
<td>Almost nothing</td>
</tr>
<tr>
<td>Cut off a server</td>
<td>Everything on it</td>
<td>Customers, and it is not your decision</td>
</tr>
</tbody></table></div>
<p>Before you press the button, ask: <strong>who else needs this?</strong> Then do it anyway if you must, and say aloud what will now be missing, and who takes care of it. A response without this sentence only moves the problem to the next morning.</p>
<h2 id="s-alone-but-not-on-your-own">Alone, but not on your own</h2>
<p>You may call somebody. A good rule: call when you must decide something that you may not decide, when you do not understand what you see for more than half an hour, or when it is bigger than one computer. Nobody is angry about a call too many. Everybody is angry about the call that did not come.</p>
<h2 id="s-three-readers">Three readers</h2>
<ul>
<li><strong>Daniel</strong>, the next shift: state, next step, who, until when.</li>
<li><strong>Owen</strong>, who must repair it: what is broken, what is safe to touch, what is not.</li>
<li><strong>Hannah, Martin and Mary</strong>: what happened, how we noticed, what we did, what must change.</li>
</ul>
<p>Write facts with times. No guilt: Jason has opened a plan at the crane where he always gets plans. The question is why a single click was enough to reach the backups.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/techniques/T1490/" target="_blank" rel="noopener noreferrer">ATT&amp;CK T1490, Inhibit System Recovery</a> and <a href="https://attack.mitre.org/techniques/T1555/004/" target="_blank" rel="noopener noreferrer">T1555.004, Windows Credential Manager</a></li>
<li><a href="https://www.cisa.gov/stopransomware/ransomware-guide" target="_blank" rel="noopener noreferrer">StopRansomware Guide, CISA and partners</a>: with a checklist for the first hours</li>
<li><a href="https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world" target="_blank" rel="noopener noreferrer">Offline backups in an online world, NCSC UK</a></li>
</ul>
`,module:"30-security-operations"}]};export{o as default};
