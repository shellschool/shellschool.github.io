import"./chunk.JYSITELL.js";var o={id:"19-security-concepts",number:19,title:"Security concepts",tagline:"Protect a whole company, spend its money, and live with what happens next.",skills:["Confidentiality","Integrity","Availability","Assets and risk","Threat actors","Attack surface","Phishing","Malware families","Least privilege","Zero trust","Controls","Risk register","Incident response","Privacy"],summary:"Security is not only technology. It is deciding what matters, who could want it, what may go wrong, and what to do on the day it does. You work in the security office of a small shipping company, and every decision has consequences.",qc:[18,18,18,14,9,9,5],labs:[{schema_version:1,id:"01-cia-triad",title:"Three ways to lose",summary:"Three things went wrong in one morning, and each of them hurts in a different way. Find out what was read, what was changed and what was missing, and repair it.",track:"core",difficulty:"beginner",estimated_minutes:40,tags:["cia triad","confidentiality","integrity","availability","hashes","permissions","services"],objectives:["Tell confidentiality, integrity and availability apart","Recognise the damage when one of them is lost","Protect each of them with a tool that you know","Explain why more of one can mean less of another"],standards:{nist:["SP 800-12r1","FIPS 199"],iso:["ISO/IEC 27000"],cwe:["CWE-732"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk"],world:{admin:!0},apps:["ops","terminal","mailbox","files","editor","guide"],open:["ops"],banner:!1,notify:{title:"Your first morning in the security office",body:"Mary: Good that you are here. Look at the board, please. Three red lamps, and it is not even half past nine. The sudo password of files01 is shellschool.",icon:"ops"},groups:{personnel:1601,yard:1602},users:{lily:{uid:1021,gecos:"Lily Bright",groups:["personnel"]},jason:{uid:1022,gecos:"Jason Webb",groups:["personnel"]},tyler:{uid:1023,gecos:"Tyler Marsh"},yard:{uid:1030,gecos:"Shared account of the yard",groups:["yard"]}},files:[{path:"/srv/office/crew/salaries.csv",owner:"lily",group:"personnel",mode:"664",age:1,content:`name,job,salary_gbp
Mary Oakley,Manager,71200
Paige Riley,Customer service,38400
Martin Olson,IT,52800
Lily Bright,Personnel,47100
Jason Webb,Personnel,39900
Tyler Marsh,Planning,41300
Owen Price,Warehouse,34600
Grace Holt,Accounts,45200
Henry Shaw,Crane driver,43800
Ruth Lane,Crane driver,43800
Dylan Fox,Trainee,24100
Amy Cole,Customs,46900
Frank Bell,Security guard,33700
Joan Pike,Accounts,40800
`},{path:"/srv/office/notices/today.txt",owner:"lily",age:0,content:`Coffee machine: repaired.
Crane 2: closed until the police and the insurance have been here.
Nobody was hurt. Henry was in the cabin and has a very pale face.
`},{path:"/srv/yard/loading-plan.csv",owner:"yard",group:"yard",mode:"664",age:0,content:`slot,container,ship,weight_kg,crane
A1,HLXU304400,Northern Lark,9800,1
A2,HLXU304417,Northern Lark,11500,1
A3,HLXU304434,Northern Lark,6400,1
A4,HLXU304451,Northern Lark,22200,1
B1,HLXU304468,Grey Heron,13900,2
B2,HLXU304485,Grey Heron,16000,2
B3,HLXU304502,Grey Heron,2410,2
B4,HLXU304519,Grey Heron,6100,2
C1,HLXU304536,Northern Lark,5500,1
C2,HLXU304553,Northern Lark,4300,1
C3,HLXU304570,Northern Lark,14000,1
C4,HLXU304587,Northern Lark,17800,1
D1,HLXU304604,Silver Tern,11200,2
D2,HLXU304621,Silver Tern,24200,2
D3,HLXU304638,Silver Tern,23300,2
D4,HLXU304655,Silver Tern,5300,2
`},{path:"/srv/yard/berths.csv",owner:"yard",group:"yard",mode:"664",age:2,content:`berth,ship,arrives,leaves
1,Northern Lark,06:20,14:20
2,Grey Heron,09:45,18:00
3,,,
4,Silver Tern,11:10,20:30
`},{path:"/srv/yard/cranes.csv",owner:"yard",group:"yard",mode:"664",age:90,content:`crane,limit_kg
1,30000
2,25000
3,40000
`},{path:"/srv/yard/SHA256SUMS",owner:"root",mode:"644",age:1,content:`4a3b95d3382902e00ab8b560e3d5313116438fe603e97fd9e2e4e3db78643d80  berths.csv
e0a858015abc2b2b9445c6eec335265ac1258edfe7692bb68817405ffa384b47  cranes.csv
e9843f17f0678de97fcd90e776621e7a145a3de862864cf0c8b3e5e600a3c12f  loading-plan.csv
`},{path:"/srv/yard/approved/loading-plan.csv",owner:"root",mode:"644",age:1,content:`slot,container,ship,weight_kg,crane
A1,HLXU304400,Northern Lark,9800,1
A2,HLXU304417,Northern Lark,11500,1
A3,HLXU304434,Northern Lark,6400,1
A4,HLXU304451,Northern Lark,22200,1
B1,HLXU304468,Grey Heron,13900,2
B2,HLXU304485,Grey Heron,16000,2
B3,HLXU304502,Grey Heron,24100,2
B4,HLXU304519,Grey Heron,6100,2
C1,HLXU304536,Northern Lark,5500,1
C2,HLXU304553,Northern Lark,4300,1
C3,HLXU304570,Northern Lark,14000,1
C4,HLXU304587,Northern Lark,17800,1
D1,HLXU304604,Silver Tern,11200,2
D2,HLXU304621,Silver Tern,24200,2
D3,HLXU304638,Silver Tern,23300,2
D4,HLXU304655,Silver Tern,5300,2
`},{path:"/srv/yard/approved/README",owner:"root",mode:"644",age:30,content:`The plan of each day, as Tyler approved it in the evening. Only root writes here.
The sums of the approved files are in ../SHA256SUMS
`},{path:"/var/log/samba/audit.log",owner:"root",group:"adm",mode:"640",age:0,content:`Nov 18 06:11:15 files01 smbd_audit[2211]: paige|10.20.4.52|office|openat|ok|r|forms/expenses.xlsx
Nov 18 06:16:24 files01 smbd_audit[2211]: paige|10.20.4.52|yard|openat|ok|r|berths.csv
Nov 18 06:18:29 files01 smbd_audit[2211]: lily|10.20.4.31|yard|openat|ok|r|berths.csv
Nov 18 06:20:18 files01 smbd_audit[2211]: tyler|10.20.4.66|yard|openat|ok|r|berths.csv
Nov 18 06:29:40 files01 smbd_audit[2211]: lily|10.20.4.31|office|openat|ok|r|notices/today.txt
Nov 18 06:40:10 files01 smbd_audit[2211]: tyler|10.20.4.66|yard|openat|ok|r|loading-plan.csv
Nov 18 06:45:14 files01 smbd_audit[2211]: tyler|10.20.4.66|office|openat|ok|r|notices/today.txt
Nov 18 06:58:18 files01 smbd_audit[2211]: owen|10.20.4.71|yard|openat|ok|r|berths.csv
Nov 18 06:59:52 files01 smbd_audit[2211]: paige|10.20.4.52|yard|openat|ok|r|berths.csv
Nov 18 07:12:10 files01 smbd_audit[2211]: lily|10.20.4.31|yard|openat|ok|r|berths.csv
Nov 18 07:12:40 files01 smbd_audit[2211]: lily|10.20.4.31|office|openat|ok|r|crew/salaries.csv
Nov 18 07:13:59 files01 smbd_audit[2211]: jason|10.20.4.34|office|openat|ok|r|notices/today.txt
Nov 18 07:16:52 files01 smbd_audit[2211]: jason|10.20.4.34|office|openat|ok|r|forms/holiday.pdf
Nov 18 07:27:28 files01 smbd_audit[2211]: paige|10.20.4.52|office|openat|ok|r|forms/expenses.xlsx
Nov 18 07:27:47 files01 smbd_audit[2211]: tyler|10.20.4.66|office|openat|ok|r|forms/holiday.pdf
Nov 18 07:36:00 files01 smbd_audit[2211]: owen|10.20.4.71|office|openat|ok|r|forms/holiday.pdf
Nov 18 07:39:12 files01 smbd_audit[2211]: owen|10.20.4.71|office|openat|ok|r|notices/today.txt
Nov 18 07:44:05 files01 smbd_audit[2211]: lily|10.20.4.31|office|openat|ok|r|notices/today.txt
Nov 18 07:58:02 files01 smbd_audit[2211]: jason|10.20.4.34|office|openat|ok|r|crew/salaries.csv
Nov 18 08:12:04 files01 smbd_audit[2211]: tyler|10.20.4.66|office|openat|ok|r|forms/holiday.pdf
Nov 18 08:12:26 files01 smbd_audit[2211]: owen|10.20.4.71|yard|openat|ok|r|berths.csv
Nov 18 08:21:15 files01 smbd_audit[2211]: tyler|10.20.4.66|office|openat|ok|r|crew/salaries.csv
Nov 18 08:21:42 files01 smbd_audit[2211]: tyler|10.20.4.66|office|openat|ok|r|notices/today.txt
Nov 18 08:23:17 files01 smbd_audit[2211]: jason|10.20.4.34|office|openat|ok|r|forms/expenses.xlsx
Nov 18 08:26:55 files01 smbd_audit[2211]: tyler|10.20.4.66|office|openat|ok|r|forms/holiday.pdf
Nov 18 08:31:52 files01 smbd_audit[2211]: yard|10.20.4.90|yard|openat|ok|r|loading-plan.csv
Nov 18 08:32:27 files01 smbd_audit[2211]: yard|10.20.4.90|yard|openat|ok|w|loading-plan.csv
Nov 18 08:35:12 files01 smbd_audit[2211]: owen|10.20.4.71|yard|openat|ok|r|berths.csv
Nov 18 08:40:28 files01 smbd_audit[2211]: paige|10.20.4.52|office|openat|ok|r|forms/holiday.pdf
Nov 18 08:41:30 files01 smbd_audit[2211]: tyler|10.20.4.66|office|openat|ok|r|forms/expenses.xlsx
Nov 18 08:44:09 files01 smbd_audit[2211]: lily|10.20.4.31|office|openat|ok|w|crew/salaries.csv
Nov 18 08:55:15 files01 smbd_audit[2211]: tyler|10.20.4.66|office|openat|ok|r|forms/expenses.xlsx
Nov 18 08:55:46 files01 smbd_audit[2211]: tyler|10.20.4.66|yard|openat|ok|r|berths.csv
`},{path:"/usr/lib/systemd/system/portal.service",owner:"root",age:100,content:`[Unit]
Description=Customer portal, bookings and tracking

[Service]
ExecStart=/opt/portal/portald
Restart=on-failure

[Install]
WantedBy=multi-user.target
`},{path:"/opt/portal/portald",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE9%",age:100}],services:[{unit:"portal",state:"inactive",since:"194m",enabled:!1,id:"portald",name:"portald",ports:[{port:8080}],hello:["Portal 5.1 is ready, 212 bookings loaded"]}],journal:[{at:"2026-11-18T05:58:40",id:"martin",unit:"portal",msg:"update at 06:00, portal stopped by hand, I start it again in ten minutes"},{at:"2026-11-18T06:00:06",id:"systemd",unit:"portal",pid:1,msg:"Stopping portal.service - Customer portal, bookings and tracking..."},{at:"2026-11-18T06:00:07",id:"systemd",unit:"portal",pid:1,msg:"Stopped portal.service - Customer portal, bookings and tracking."},{at:"2026-11-18T06:07:31",id:"martin",unit:"portal",msg:"update done. phone rings, back in a minute"}],risk:{mail:{external:!0,messages:[{id:"pull",name:"Mary Oakley",addr:"mary.oakley@harbourline.lab",date:"Wed 18 Nov 2026 09:20",after:"ops.red == 0",subject:"What if we pull the plug?",body:`All lamps are green, thank you!

One question. A friend of mine says that the safest server is one that is switched off. No network, no trouble. Should we take files01 off the network, and carry the lists around on paper?

Mary`,replies:[{id:"unplug",label:"Good idea, pull the plug",text:"Then nobody can steal anything any more. I will do it at noon."},{id:"balance",label:"It would be safe, and useless",text:"Confidentiality would be perfect, and availability would be zero. Nobody could load a ship. We need all three, in the right amount for each system."},{id:"cloud",label:"It does not matter",text:"Only confidentiality counts. Whether the staff can work is not a question of security."}]}]},ops:{title:"files01, yard and portal, live",tiles:[{id:"staff",title:"Salary list",cia:"C",when:"!canread(tyler, /srv/office/crew/salaries.csv) && !canread(paige, /srv/office/crew/salaries.csv)",good:"Only the personnel office can open the list of salaries.",bad:"The salaries of all people are being discussed at the coffee machine. Everybody on this server can open the list.",right:"Somebody read what he should not have read. Nothing is broken, nothing is missing, and it still hurts.",wrong:"Nothing was changed, and the list is still there. What happened to it?"},{id:"pay",title:"Pay day",when:"canread(jason, /srv/office/crew/salaries.csv) && canread(lily, /srv/office/crew/salaries.csv)",good:"Lily and Jason can prepare the salaries.",bad:"The personnel office cannot open its own list. No salaries this month.",cost:300},{id:"crane",title:"Crane 2",cia:"I",when:"same(/srv/yard/loading-plan.csv, /srv/yard/approved/loading-plan.csv)",good:"The loading plan is the approved one. The cranes may lift.",bad:"Crane 2 tried to lift a container that was ten times as heavy as its plan said. The rope broke. The yard is closed.",cost:2400,right:"The file could be opened, and nobody secret read it. But it did not tell the truth any more.",wrong:"The plan was there, and it is no secret. But was it still true?"},{id:"portal",title:"Customer portal",cia:"A",when:"active(portal)",good:"Customers can book and follow their containers.",bad:"Page not found, since six o'clock. The telephone of Paige does not stop.",cost:900,right:"Nothing was stolen and nothing was changed. It is only not there, and that is enough.",wrong:"Nobody read anything, and nothing was changed. What is missing here?"}]}}},checks:[{id:"red",title:"Look at **Operations**. How many problems are there now?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"The CIA triad",id:"s-the-cia-triad"},near:[{k:"ans",v:"4",html:"Pay day is still green. Count only the red ones."}],hints:["The window is open already. If not, choose <code>Operations</code> on the desktop.","The number at the top left counts the red lamps.","There are <strong>3</strong> problems: the salary list, crane 2 and the customer portal."],learnHtml:"The window <strong>Operations</strong> shows the company as it is at this moment. It follows what happens on the server. Every red lamp is a promise that is broken right now, and some of them cost money every hour.",answer:{v:"3"},titleHtml:"Look at <strong>Operations</strong>. How many problems are there now?"},{id:"goals",title:"For each of them, choose in **Operations** which goal was hit: confidentiality, integrity or availability",type:"simulated_state",condition:"goal.staff == C && goal.crane == I && goal.portal == A",see:{t:"The CIA triad",id:"s-the-cia-triad"},near:[{k:"if",cond:"goal.staff == I || goal.staff == A",html:"The salary list is complete and correct. But people know numbers that they should not know."},{k:"if",cond:"goal.crane == A || goal.crane == C",html:"The plan could be opened, and it is no secret. But the crane trusted a wrong number."},{k:"if",cond:"goal.portal == C || goal.portal == I",html:"Nobody stole or changed anything in the portal. It does not answer."}],hints:["Below each red lamp there are three buttons.","The salaries were read. The weight was changed. The portal is not there.","Salary list: <code>Confidentiality</code>. Crane 2: <code>Integrity</code>. Customer portal: <code>Availability</code>."],learnHtml:"Three incidents, and three different kinds of damage. Before you repair anything, name what was lost: was something <strong>read</strong>, was something <strong>changed</strong>, or was it <strong>not there</strong>? The name tells you which tool you need.",answer:{steps:["Salary list: <code>Confidentiality</code>.","Crane 2: <code>Integrity</code>.","Customer portal: <code>Availability</code>."]},titleHtml:"For each of them, choose in <strong>Operations</strong> which goal was hit: confidentiality, integrity or availability"},{id:"who",title:"The salary list: three people opened it today. Which of them does not belong to the personnel office?",detail:"Log: `/var/log/samba/audit.log`. Group: `getent group personnel`",type:"answer_submitted",prompt:"User name",accept:["tyler","tyler marsh"],see:{t:"Who read it?",id:"s-who-read-it"},near:[{k:"ans",v:"lily",html:"Lily belongs to the personnel office. Look at <code>getent group personnel</code>."},{k:"ans",v:"jason",html:"Jason belongs to the personnel office. Look at <code>getent group personnel</code>."},{k:"prog",name:"grep"}],hints:["<code>grep salaries /var/log/samba/audit.log</code>","<code>getent group personnel</code> shows the members: lily and jason.","The third name in the log is <strong>tyler</strong>. He works in planning."],learnHtml:"The file server writes down who opens which file. Look for the salary list in this log, and compare the names with the members of the group <code>personnel</code>. Your account belongs to the group <code>adm</code>, so you may read logs.",answer:{v:"tyler"},titleHtml:"The salary list: three people opened it today. Which of them does not belong to the personnel office?",detailHtml:"Log: <code>/var/log/samba/audit.log</code>. Group: <code>getent group personnel</code>"},{id:"count",title:"Of how many people does he know the salary now?",detail:"The first line of `/srv/office/crew/salaries.csv` is a heading",type:"answer_submitted",prompt:"Number",accept:["14","fourteen"],see:{t:"Who read it?",id:"s-who-read-it"},near:[{k:"ans",v:"15",html:"Almost. The first line is only the heading."}],hints:["<code>cat /srv/office/crew/salaries.csv</code> shows the file.","<code>tail -n +2 /srv/office/crew/salaries.csv | wc -l</code> starts at line 2 and counts.","It is <strong>14</strong> people. Everybody in the company."],learnHtml:"How large is the damage? In a real incident this is one of the first questions, because each person on the list may have to be told. Count the lines, but not the heading.",answer:{v:"14"},titleHtml:"Of how many people does he know the salary now?",detailHtml:"The first line of <code>/srv/office/crew/salaries.csv</code> is a heading"},{id:"close",title:"Close the file for everybody else, so that Lily and Jason can still work",type:"simulated_state",condition:"ops.staff == good && ops.pay == good && !canread(owen, /srv/office/crew/salaries.csv)",see:{t:"Who read it?",id:"s-who-read-it"},near:[{k:"if",cond:"ops.pay == bad",html:"Too much. Now the personnel office is locked out as well. The group needs the right to read: 640."},{k:"cmd",re:"^chmod",fl:"",html:"The file belongs to Lily. You need <code>sudo</code>."},{k:"prog",name:"chmod"}],hints:["Look at the rights first: <code>ls -l /srv/office/crew</code>. The last three characters are for everybody else.","The owner may read and write (6), the group may read (4), others may do nothing (0).","<code>sudo chmod 640 /srv/office/crew/salaries.csv</code>"],learnHtml:"Now close the door. But be careful with the pendulum: if you take the rights away from everybody, the personnel office cannot work, and the next lamp turns red. Tyler still knows the numbers. That part cannot be repaired.",answer:{cmds:["sudo chmod 640 /srv/office/crew/salaries.csv"]},titleHtml:"Close the file for everybody else, so that Lily and Jason can still work"},{id:"sums",title:"Now the crane. Which file in `/srv/yard` is not the approved one any more?",detail:"The approved check sums are in `/srv/yard/SHA256SUMS`",type:"answer_submitted",prompt:"File name",accept:["loading-plan.csv","/srv/yard/loading-plan.csv"],see:{t:"Is it still true?",id:"s-is-it-still-true"},near:[{k:"ans",v:"berths.csv",html:"This one is OK. Look for the word FAILED."},{k:"cmd",re:"sha256sum -c \\/srv",fl:"",html:"The list contains names without a folder. Go there first: <code>cd /srv/yard</code>."},{k:"prog",name:"sha256sum"}],hints:["Go to the folder: <code>cd /srv/yard</code>","<code>sha256sum -c SHA256SUMS</code> compares each file with its fingerprint.","The one with FAILED is <strong>loading-plan.csv</strong>."],learnHtml:"Every evening, Tyler approves the plan of the next day, and a fingerprint of each file is written down. So you do not have to read the files. The computer can tell you which one is not the approved one.",answer:{v:"loading-plan.csv"},titleHtml:"Now the crane. Which file in <code>/srv/yard</code> is not the approved one any more?",detailHtml:"The approved check sums are in <code>/srv/yard/SHA256SUMS</code>"},{id:"truth",title:"What is the true weight of the container, in kilograms?",detail:"Compare it with the file in `/srv/yard/approved`",type:"answer_submitted",prompt:"Kilograms",accept:["24100","24100 kg","24,100"],see:{t:"Is it still true?",id:"s-is-it-still-true"},near:[{k:"ans",v:"2410",html:"This is the number in the changed file. The approved one is in the line with <code>&gt;</code>."},{k:"prog",name:"diff"}],hints:["<code>diff</code> compares two files.","<code>diff /srv/yard/loading-plan.csv /srv/yard/approved/loading-plan.csv</code>","The line with <code>&gt;</code> is from the approved file. The weight is <strong>24100</strong> kg."],learnHtml:"A fingerprint says that something is different, but not what. For that you need a good copy. Here it is one single character that is missing, and it was enough to break a rope.",answer:{v:"24100"},titleHtml:"What is the true weight of the container, in kilograms?",detailHtml:"Compare it with the file in <code>/srv/yard/approved</code>"},{id:"repair",title:"Bring back the approved plan, and prove it with the check sums",type:"simulated_state",condition:"ops.crane == good && typed(/sha256sum .*(-c|--check)/) && printed(/loading-plan\\.csv: OK/)",see:{t:"Is it still true?",id:"s-is-it-still-true"},near:[{k:"if",cond:"ops.crane == good",html:"The plan is right again. Now prove it with <code>sha256sum -c SHA256SUMS</code>."},{k:"cmd",re:"^cp ",fl:"",html:"You may not write there. Put <code>sudo</code> in front."},{k:"prog",name:"cp"}],hints:["Copy the file from <code>approved</code> over the changed one. You need <code>sudo</code>, and the password is <code>shellschool</code>.","<code>sudo cp /srv/yard/approved/loading-plan.csv /srv/yard/loading-plan.csv</code>","Then <code>cd /srv/yard</code> and <code>sha256sum -c SHA256SUMS</code>."],learnHtml:"Integrity can be repaired, if there is a good copy that the attacker could not reach. Copy it back, and then do not only believe that it is right: check it.",answer:{cmds:["sudo cp /srv/yard/approved/loading-plan.csv /srv/yard/loading-plan.csv","cd /srv/yard","sha256sum -c SHA256SUMS"]},titleHtml:"Bring back the approved plan, and prove it with the check sums"},{id:"shared",title:"Under which account was the plan changed?",detail:"The log marks a change with `w`",type:"answer_submitted",prompt:"User name",accept:["yard"],see:{t:"Is it still true?",id:"s-is-it-still-true"},near:[{k:"ans",v:"tyler",html:"Tyler only opened the plan, with <code>r</code>. Look for the <code>w</code>."}],hints:["<code>grep loading-plan /var/log/samba/audit.log</code>","Look for the line with <code>w</code>, for writing.","The account is <strong>yard</strong>. Twelve people share it, so you will never know who it was."],learnHtml:"Who did it, and was it a mistake or a plan? The log knows the account. Look at it, and then ask yourself what you can do with this answer.",answer:{v:"yard"},titleHtml:"Under which account was the plan changed?",detailHtml:"The log marks a change with <code>w</code>"},{id:"why",title:"The portal: who stopped it?",detail:"`journalctl -u portal`",type:"answer_submitted",prompt:"Name",accept:["martin","martin olson"],see:{t:"Is it there?",id:"s-is-it-there"},near:[{k:"ans",v:"systemd",html:"systemd did the work, but somebody gave the order. Read the lines before it."},{k:"prog",name:"journalctl"}],hints:["<code>systemctl status portal</code> shows the state.","<code>journalctl -u portal</code> shows its history.","It was <strong>martin</strong>. He stopped it for an update, and then the telephone rang."],learnHtml:"Customers think of hackers when a site is down. You should look into the journal first. Everything that a service does is written there, also when a person stops it.",answer:{v:"martin"},titleHtml:"The portal: who stopped it?",detailHtml:"<code>journalctl -u portal</code>"},{id:"start",title:"Bring the portal back, now and after every restart of the server",type:"simulated_state",condition:"active(portal) && enabled(portal)",see:{t:"Is it there?",id:"s-is-it-there"},near:[{k:"if",cond:"active(portal)",html:"It runs. But after the next restart it would be missing again: <code>sudo systemctl enable portal</code>."},{k:"if",cond:"enabled(portal)",html:"It will start at the next boot. Start it now, too: <code>sudo systemctl start portal</code>."},{k:"prog",name:"systemctl"}],hints:["<code>systemctl start</code> starts it now, <code>systemctl enable</code> starts it at every boot.","Both together: <code>sudo systemctl enable --now portal</code>"],learnHtml:"No attacker, no evil plan, and still thousands of pounds are lost. Start the portal, and make sure that it also comes back by itself after the server was restarted.",answer:{cmds:["sudo systemctl enable --now portal"]},titleHtml:"Bring the portal back, now and after every restart of the server"},{id:"mary",title:"All lamps are green. Answer the question of Mary in the **Mailbox**",type:"simulated_state",condition:"mail.pull.reply == balance",see:{t:"More of one, less of another",id:"s-more-of-one-less-of-another"},near:[{k:"if",cond:"mail.pull.reply == unplug",html:"Then no ship can be loaded any more. The board would be red for ever. Use <code>Reset</code> to try again, or think about what this means."},{k:"if",cond:"mail.pull.reply == cloud",html:"Ask the driver of crane 2 if only confidentiality counts."}],hints:["Open the <code>Mailbox</code>. If there is no mail from Mary, one lamp in Operations is still red.","Open the mail, press <code>Reply</code> and choose one of the answers.","The answer that names two goals is the good one: <code>It would be safe, and useless</code>."],learnHtml:"A radical idea from the management: no network, no danger. It sounds like security, and it would destroy the company in a week. Think of all three goals, and then answer her.",answer:{steps:["The answer that names two goals is the good one: <code>It would be safe, and useless</code>."]},titleHtml:"All lamps are green. Answer the question of Mary in the <strong>Mailbox</strong>"}],flags:[],quiz:[{id:"q1",prompt:"A stranger copies the customer list. The original is still there, and nothing in it was changed. What was lost?",options:["Confidentiality","Availability","Integrity","Nothing, because the list is still there"],correct:0,explanation:"Data can be stolen and still be there. That is why theft of data is often noticed so late.",promptHtml:"A stranger copies the customer list. The original is still there, and nothing in it was changed. What was lost?",optionsHtml:["Confidentiality","Availability","Integrity","Nothing, because the list is still there"],explHtml:"Data can be stolen and still be there. That is why theft of data is often noticed so late."},{id:"q2",prompt:"A weight in a plan was changed. Which tool shows it best?",options:["A copy of the plan on paper for each crane driver, printed after the change","A second internet line","A check sum of the approved version, kept in another place","A longer password for the file server"],correct:2,explanation:"A hash changes with every single letter. But it must be kept where the attacker cannot write, or he changes it as well.",promptHtml:"A weight in a plan was changed. Which tool shows it best?",optionsHtml:["A copy of the plan on paper for each crane driver, printed after the change","A second internet line","A check sum of the approved version, kept in another place","A longer password for the file server"],explHtml:"A hash changes with every single letter. But it must be kept where the attacker cannot write, or he changes it as well."},{id:"q3",prompt:"The portal was down for three hours because a colleague forgot to start it. Is that a matter of security?",options:["No, because no data was stolen","Only if a customer complains","Yes, availability was lost","No, only attacks from outside count as a matter of security"],correct:2,explanation:"It does not matter who did it. Mistakes, storms and broken disks take away availability more often than attackers do.",promptHtml:"The portal was down for three hours because a colleague forgot to start it. Is that a matter of security?",optionsHtml:["No, because no data was stolen","Only if a customer complains","Yes, availability was lost","No, only attacks from outside count as a matter of security"],explHtml:"It does not matter who did it. Mistakes, storms and broken disks take away availability more often than attackers do."},{id:"q4",prompt:"The plan was changed with the account `yard`, which twelve people use. What is the problem?",options:["The name of the account is too short to be safe","The account has too few rights","Samba cannot write a log for it","The log cannot show which person it was"],correct:3,explanation:"With a shared account, nobody can prove who did something, and nobody can prove his innocence either. This is called a lack of accountability.",promptHtml:"The plan was changed with the account <code>yard</code>, which twelve people use. What is the problem?",optionsHtml:["The name of the account is too short to be safe","The account has too few rights","Samba cannot write a log for it","The log cannot show which person it was"],explHtml:"With a shared account, nobody can prove who did something, and nobody can prove his innocence either. This is called a lack of accountability."},{id:"q5",prompt:"You remove the right to read for a file that a stranger has opened already. What is true?",options:["The secret is safe again","His copy is deleted too, at the next sign-in","He forgets the rights, but the server keeps his copy in the log for him","It protects only the future"],correct:3,explanation:"Confidentiality cannot be repaired. Integrity and availability come back with a good copy, a secret does not.",promptHtml:"You remove the right to read for a file that a stranger has opened already. What is true?",optionsHtml:["The secret is safe again","His copy is deleted too, at the next sign-in","He forgets the rights, but the server keeps his copy in the log for him","It protects only the future"],explHtml:"Confidentiality cannot be repaired. Integrity and availability come back with a good copy, a secret does not."}],groups:[{title:"Three red lamps",checks:["red","goals"]},{title:"Somebody read it",checks:["who","count","close"]},{title:"Somebody changed it",checks:["sums","truth","repair","shared"]},{title:"Somebody is missing",checks:["why","start","mary"]}],walk:`<ol>
<li>Open <strong>Operations</strong> and count the red lamps: three.</li>
<li>Salary list: confidentiality. Crane 2: integrity. Customer portal: availability.</li>
<li><code>grep salaries /var/log/samba/audit.log</code>, then <code>getent group personnel</code>. Tyler is not in the group.</li>
<li><code>tail -n +2 /srv/office/crew/salaries.csv | wc -l</code> gives 14.</li>
<li><code>sudo chmod 640 /srv/office/crew/salaries.csv</code></li>
<li><code>cd /srv/yard</code>, then <code>sha256sum -c SHA256SUMS</code>: <code>loading-plan.csv</code> has FAILED.</li>
<li><code>diff loading-plan.csv approved/loading-plan.csv</code>: 24100 kilograms, and not 2410.</li>
<li><code>sudo cp approved/loading-plan.csv loading-plan.csv</code>, then check the sums again.</li>
<li><code>grep loading-plan /var/log/samba/audit.log</code>: the change was made with the account <code>yard</code>.</li>
<li><code>journalctl -u portal</code>: Martin stopped it for an update, and forgot to start it.</li>
<li><code>sudo systemctl enable --now portal</code></li>
<li>Open the mail of Mary, press <code>Reply</code> and choose the answer that keeps all three goals in mind.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The three goals of security: confidentiality, integrity, availability</li>
<li>How the damage looks when one of them is lost</li>
<li>Which tools protect which goal</li>
<li>Why the three pull in different directions</li>
</ul>
<h2 id="s-the-cia-triad">The CIA triad</h2>
<p>Security sounds like locks and hackers. It begins with a simpler question: <strong>what must stay true about our information?</strong> There are three answers, and almost everything in this module goes back to them.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Goal</th>
<th>The promise</th>
<th>Lost when</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Confidentiality</strong></td>
<td>Only those who may read it can read it</td>
<td>Somebody sees, copies or overhears it</td>
</tr>
<tr>
<td><strong>Integrity</strong></td>
<td>It is correct and complete, and only changed by those who may</td>
<td>Somebody or something changes it, on purpose or by mistake</td>
</tr>
<tr>
<td><strong>Availability</strong></td>
<td>It is there when it is needed</td>
<td>It is deleted, blocked, too slow or switched off</td>
</tr>
</tbody></table></div>
<p>The first letters give the name <strong>CIA triad</strong>. It has nothing to do with the American agency.</p>
<p>One incident can hit more than one goal. Somebody who encrypts all your files takes away availability. If he copied them first, confidentiality is gone as well.</p>
<h2 id="s-who-read-it">Who read it?</h2>
<p>You lose confidentiality in silence. The list is still there, every number is right, and nothing is broken. That is why many thefts are noticed only months later.</p>
<p>Two questions help:</p>
<ol>
<li><strong>Who could read it?</strong> Look at the rights. On Linux, <code>ls -l</code> shows them. In <code>-rw-rw-r--</code> the last three characters are for <em>everybody else</em>: here they may read.</li>
<li><strong>Who did read it?</strong> Look at the log, if there is one. The file server of Harbourline writes a line for each file that somebody opens:</li>
</ol>
<pre><code>Nov 18 08:21:15 files01 smbd_audit[2211]: tyler|10.20.4.66|office|openat|ok|r|crew/salaries.csv
</code></pre>
<p>The fields between the bars are: user, address of his computer, share, action, result, <code>r</code> for reading or <code>w</code> for writing, and the file.</p>
<pre><code>grep salaries /var/log/samba/audit.log     who opened this file?
getent group personnel                          who belongs to this group?
</code></pre>
<p>To close a file for everybody else and keep it for the owner and the group: <code>sudo chmod 640 file</code>. Owner 6 (read and write), group 4 (read), others 0 (nothing).</p>
<p><strong>What you cannot repair:</strong> somebody who has read a secret knows it. Closing the file protects only the future.</p>
<h2 id="s-is-it-still-true">Is it still true?</h2>
<p>Integrity means that you can rely on the data. A loading plan that is wrong is worse than no plan, because people act on it.</p>
<p>You learned in earlier modules what a <strong>hash</strong> is: a fingerprint of a file. Change one letter, and the fingerprint is another one. So you write down the fingerprint of the approved file, and compare later:</p>
<pre><code>cd /srv/yard
sha256sum -c SHA256SUMS
berths.csv: OK
cranes.csv: OK
loading-plan.csv: FAILED
</code></pre>
<p><code>diff old new</code> shows which lines are different. Lines with <code>&lt;</code> are from the first file, lines with <code>&gt;</code> from the second one.</p>
<p>Keep the fingerprints in a place where the file itself is not. Somebody who can change both changes both.</p>
<p>Integrity is also about people. Two more words belong to it:</p>
<ul>
<li><strong>Accountability</strong>: every action can be traced to one person. A shared account destroys that.</li>
<li><strong>Authenticity</strong> and <strong>non-repudiation</strong>: a message really comes from the person it names, and this person cannot deny it later. Digital signatures do this. They are a subject of the module on cryptography.</li>
</ul>
<h2 id="s-is-it-there">Is it there?</h2>
<p>Availability is lost through attacks, but much more often through mistakes, broken parts, full disks and power cuts. For the customer it makes no difference.</p>
<pre><code>systemctl status portal          does it run? since when?
journalctl -u portal             what happened to it?
sudo systemctl enable --now portal     start it now, and at every boot
</code></pre>
<p>Protection means: a second one of everything important, <strong>backups</strong> that were tested, monitoring that notices a failure before the customers do, and people who know what to do.</p>
<h2 id="s-which-goal-which-tool">Which goal, which tool</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Goal</th>
<th>Typical tools</th>
</tr>
</thead>
<tbody><tr>
<td>Confidentiality</td>
<td>Rights, encryption, sign-in, sorting data by how secret it is</td>
</tr>
<tr>
<td>Integrity</td>
<td>Hashes, signatures, rights to write, two people for one approval, logs</td>
</tr>
<tr>
<td>Availability</td>
<td>Backups, spare parts, updates that were planned, monitoring, a plan for emergencies</td>
</tr>
</tbody></table></div>
<p><strong>How serious is it?</strong> The American standard FIPS 199 rates each goal separately as low, moderate or high. That is useful, because the answers differ. For a public price list, confidentiality is low and integrity is high. For the control of a crane, integrity and availability come first. For a list of illnesses, confidentiality does.</p>
<h2 id="s-more-of-one-less-of-another">More of one, less of another</h2>
<p>The three goals pull in different directions.</p>
<ul>
<li>Take the rights away from everybody, and the list is perfectly secret. But nobody can pay the salaries.</li>
<li>Make ten copies, so that one is always there. Now there are ten places from which it can be stolen.</li>
<li>Ask for two signatures for every change, and errors become rare. But at night, nobody can repair anything.</li>
</ul>
<p>There is no setting that is right for all systems. Security work is finding the right amount <strong>for this system</strong>, and being able to say why.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/12/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-12 Rev. 1: An Introduction to Information Security</a></li>
<li><a href="https://csrc.nist.gov/pubs/fips/199/final" target="_blank" rel="noopener noreferrer">FIPS 199: Standards for Security Categorization</a></li>
<li><a href="https://www.iso.org/standard/27000" target="_blank" rel="noopener noreferrer">ISO/IEC 27000: overview of the standards for information security</a></li>
</ul>
`,module:"19-security-concepts"},{schema_version:1,id:"02-assets-and-risk",title:"What could go wrong?",summary:"You cannot protect what you do not know. Complete the inventory of the company, find the box that nobody wrote down, and build your first risks out of four parts.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["assets","inventory","shadow it","threat","vulnerability","risk","likelihood","impact"],objectives:["Say what an asset is and who owns it","Find something that is missing in the inventory","Tell threat, vulnerability and risk apart","Rate a risk by likelihood and impact"],standards:{nist:["SP 800-30r1"],iso:["ISO/IEC 27000","ISO/IEC 27005"],cis:["Control 1","Control 2"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk"],apps:["assets","register","terminal","files","editor","guide"],open:["assets"],banner:!1,notify:{title:"The list of everything",body:"Mary: After the bad morning I want to know what we own, and what could happen to it. There is an inventory. I hope that it is complete.",icon:"assets"},files:[{path:"/var/lib/dhcp/dhcpd.leases",owner:"root",mode:"644",age:0,content:`# The format of this file is documented in the dhcpd.leases(5) manual page.
# This lease file was written by isc-dhcp-4.4.3-P1

lease 10.20.4.52 {
  starts 3 2026/11/18 06:12:00;
  ends 3 2026/11/18 18:12:00;
  binding state active;
  hardware ethernet 00:1b:21:3a:4f:52;
  client-hostname "WS-PAIGE";
}
lease 10.20.4.31 {
  starts 3 2026/11/18 07:19:01;
  ends 3 2026/11/18 19:19:01;
  binding state active;
  hardware ethernet 00:1b:21:3a:4f:31;
  client-hostname "WS-LILY";
}
lease 10.20.4.34 {
  starts 3 2026/11/18 08:26:02;
  ends 3 2026/11/18 18:26:02;
  binding state active;
  hardware ethernet 00:1b:21:3a:4f:34;
  client-hostname "WS-JASON";
}
lease 10.20.4.41 {
  starts 3 2026/11/18 06:33:03;
  ends 3 2026/11/18 19:33:03;
  binding state active;
  hardware ethernet 00:1b:21:77:10:41;
  client-hostname "HALL-SCREEN";
}
lease 10.20.4.66 {
  starts 3 2026/11/18 07:40:04;
  ends 3 2026/11/18 18:40:04;
  binding state active;
  hardware ethernet 00:1b:21:3a:4f:66;
  client-hostname "WS-TYLER";
}
lease 10.20.4.77 {
  starts 3 2026/11/18 08:47:05;
  ends 3 2026/11/18 19:47:05;
  binding state active;
  hardware ethernet 02:42:9a:0c:33:77;
  client-hostname "OWEN-BOX";
}
lease 10.20.4.58 {
  starts 3 2026/11/18 06:54:06;
  ends 3 2026/11/18 18:54:06;
  binding state active;
  hardware ethernet 00:1b:21:3a:4f:58;
  client-hostname "WS-GRACE";
}
`},{path:"/home/learner/notes/walk-around.txt",age:0,content:`Walk through the building, Tuesday 17 November

Hall: the big screen, a printer, nothing else.
Personnel: two laptops, locked cupboard, good.
Warehouse: under the desk of Owen Price stands a small box with two disks.
  Owen: "That is mine. I copy the bookings there every evening, since 2024,
  because the portal was so slow. No password, it is only for me."
  He bought it himself. Martin has never heard of it.
Server room: door locked. The key hangs beside the door.
`}],risk:{sheet:{file:"/home/learner/inventory.csv",noun:"asset",columns:[{id:"name",label:"Name"},{id:"type",label:"Type",options:["Data","Software","Hardware","People","Place"]},{id:"owner",label:"Owner",edit:!0,options:["Mary Oakley","Paige Riley","Martin Olson","Lily Bright","Tyler Marsh","Owen Price"]},{id:"addr",label:"Address"},{id:"c",label:"Confidentiality",short:"C",type:"rate",edit:!0,add:!1},{id:"i",label:"Integrity",short:"I",type:"rate",edit:!0,add:!1},{id:"a",label:"Availability",short:"A",type:"rate",edit:!0,add:!1}],rows:[{id:"portal",name:"Customer portal",type:"Software",owner:"Paige Riley",addr:"10.20.4.20",c:"Medium",i:"High",a:"High",note:"Customers book here and follow their containers. Rated by Paige in September."},{id:"customers",name:"Customer database",type:"Data",owner:"Paige Riley",addr:"10.20.4.25",note:`**Paige:** 3,100 customers, with their contracts, prices and private telephone numbers.
**Paige:** If a competitor reads that, we lose half of them. And the law punishes us as well.
**Paige:** If the prices in it are wrong, we send wrong invoices for a week. That costs some thousand pounds, and a lot of apologies.
**Paige:** Without it for one day? We take a pencil. Annoying, not more.`,want:{c:"High",i:"Medium",a:"Low"},no:{c:"Read what Paige says about a competitor and the law.",i:"Wrong invoices cost thousands, but the company survives. That is the middle.",a:"For one day, a pencil is enough. How bad is that?"}},{id:"crane",name:"Crane control",type:"Software",addr:"10.20.4.30",note:`**Henry (driver):** I drive with it, every day.
**Martin (IT):** I install the updates. What it does with the cranes is not my business.
**Tyler (planning):** I decide when it runs and what it lifts. If something happens, Mary comes to me.
**Henry:** What is in it is no secret, you can see everything from the street. But a wrong weight can kill somebody. And when it stops, no ship is unloaded, and each hour costs 2,400 pounds.`,want:{owner:"Tyler Marsh",c:"Low",i:"High",a:"High"},no:{owner:"Who decides about it, and who has to answer for it? That is not the person who repairs it.",c:"Everybody can see it from the street.",i:"A wrong weight can kill somebody.",a:"When it stops, the whole harbour stops."}},{id:"staff",name:"Personnel files",type:"Data",owner:"Lily Bright",addr:"10.20.4.17",c:"High",i:"Medium",a:"Low",note:"Contracts, salaries, illnesses. Rated by Lily."},{id:"price",name:"Public price list",type:"Data",owner:"Paige Riley",addr:"10.20.4.20",note:`**Paige:** It is on our website, everybody may read it.
**Paige:** Once there was a zero missing in a price. We had to keep our word, and it cost us 8,000 pounds.
**Paige:** If the page is away for a day, people telephone. That is all.`,want:{c:"Low",i:"Medium",a:"Low"},no:{c:"It is on the website. Is it a secret?",i:"Remember the missing zero. It hurt, but nobody died and the company is still here.",a:"People telephone. How bad is that?"}},{id:"backup",name:"Backup server",type:"Hardware",owner:"Martin Olson",addr:"10.20.4.60",c:"High",i:"High",a:"Medium",note:"A copy of everything, so it is worth as much as everything together. It stands in the server room, beside the servers."},{id:"screen",name:"Screen in the hall",type:"Hardware",owner:"Tyler Marsh",addr:"10.20.4.41",c:"Low",i:"Low",a:"Low",note:"Shows the ships of today."},{id:"laptops",name:"Laptops of the office",type:"Hardware",owner:"Martin Olson",addr:"10.20.4.31 to 10.20.4.66",c:"Medium",i:"Medium",a:"Medium",note:"Nine laptops. Paige, Tyler, Lily, Jason, Grace and the others."},{id:"drivers",name:"Henry and Ruth, crane drivers",type:"People",owner:"Tyler Marsh",a:"High",i:"Low",c:"Low",note:"The only two people with a licence for the big crane. If both have the flu, the harbour stands still."}]},register:{appetite:9,chain:!0,start:"new",scale:{l:["Once in 20 years","Once in 5 years","Once in 2 years","Every year","Every month"],i:["A bad day","Some thousand pounds","A bad month","Threatens the company","People die, or the company ends"]},risks:[],compose:{intro:"A risk is a small story with four parts. Choose the parts that belong together. There are three good stories in these lists.",asset:[{id:"cust",t:"the copy of the customer database"},{id:"crane",t:"the crane control"},{id:"backup",t:"the backups"},{id:"screen",t:"the screen in the hall"}],threat:[{id:"thief",t:"a data thief"},{id:"fire",t:"a fire"},{id:"power",t:"a power cut"},{id:"kid",t:"a child with a football"}],weak:[{id:"nopass",t:"a storage box without a password"},{id:"same",t:"only one room for the servers and their copies"},{id:"noups",t:"a missing emergency battery"},{id:"old",t:"an old carpet"}],harm:[{id:"leak",t:"the contracts of 3,100 customers are for sale"},{id:"all",t:"everything is gone, and there is nothing to restore"},{id:"hang",t:"a container hangs in the air and nobody can lower it"},{id:"joke",t:"the visitors see a wrong ship"}],valid:[{id:"box",asset:"cust",threat:"thief",weak:"nopass",harm:"leak",say:"That is a complete risk, and it is in the register now as R1.",risk:{id:"r1",nr:"R1",title:"Customer data on the box of Owen",asset:"Copy of the customer database",threat:"Data thief",weak:"Storage box without a password",harm:"3,100 contracts are for sale",facts:`- The box answers everybody in the office network, also guests in the Wi-Fi.
- Two companies in the same street lost data in this way, both within the last twelve months.
- Paige: "If a competitor reads that, we lose half of the customers."`,want:{l:[4],i:[4]},no:{l:"It happened twice in this street within one year. So expect it every year.",i:"Half of the customers gone. That is more than a bad month, but nobody dies."},without:{threat:"The box is still open, but nobody is looking for it today. Tomorrow somebody may. You have no power over this part.",weak:"The thief still comes, but the door is closed. This is the part that you can repair.",asset:"The box is open, and it is empty. Data that you do not have cannot be stolen."}}},{id:"power",asset:"crane",threat:"power",weak:"noups",harm:"hang",say:"Right. Nobody attacks here, and it is a risk all the same. It is R2 now.",risk:{id:"r2",nr:"R2",title:"Crane without power",asset:"Crane control",threat:"Power cut",weak:"No emergency battery",harm:"A container hangs in the air",facts:`- Three power cuts in the last fourteen months, says the list of the yard.
- The brakes hold, but nobody can lower the load before the power is back.
- Each hour costs 2,400 pounds. The longest cut took three hours.`,want:{l:[4,5],i:[2]},no:{l:"Three times in fourteen months. That is more than once a year.",i:"Three hours, 2,400 pounds each. The brakes hold, nobody is hurt."},without:{threat:"No power cut, no problem. But you do not control the weather.",weak:"The light goes out, and the battery takes over. Henry lowers the load and drinks a coffee.",asset:"Without a crane, nothing hangs in the air. And no ship is unloaded either."}}},{id:"fire",asset:"backup",threat:"fire",weak:"same",harm:"all",say:"Right, that is the worst of the three. It is R3 now.",risk:{id:"r3",nr:"R3",title:"Fire takes servers and backups",asset:"Backups",threat:"Fire",weak:"One room for servers and copies",harm:"Nothing left to restore",facts:`- There has never been a fire in this building, which is 40 years old.
- The insurance says: in a building like this, about one serious fire in 20 years.
- Mary: "Without our data, we would close the doors after two weeks."`,want:{l:[1],i:[5]},no:{l:"The insurance gives a number. Which line of the scale is that?",i:"Mary says it: the doors would close for ever."},without:{threat:"No fire today. But who promises that?",weak:"The room burns, and the copies are in another town. A terrible week, but the company lives.",asset:"Without backups there is nothing to lose, and also nothing to restore."}}}]}}}},checks:[{id:"owner",title:"One asset in the **Asset Inventory** has no owner. Read the notes, and give it the right one",type:"simulated_state",condition:'asset.crane.owner == "Tyler Marsh"',see:{t:"Assets and owners",id:"s-assets-and-owners"},near:[{k:"if",cond:'asset.crane.owner == "Martin Olson"',html:"Martin repairs it. That makes him the custodian. Who decides what the crane lifts?"},{k:"if",cond:'asset.crane.owner == "Mary Oakley"',html:"Mary is at the top of everything. But the owner should know the thing well enough to decide about it."}],hints:["Look at the column <code>Owner</code>. One field says <code>not set</code>.","Open <code>Crane control</code> and read who decides when it runs.","Choose <strong>Tyler Marsh</strong> in the field <code>Owner</code>."],learnHtml:"In the inventory, every line is something that the company needs. One line has nobody who feels responsible for it. Three people talk about it in the notes. Look for the one who <strong>decides</strong> about it and has to <strong>answer</strong> for it.",answer:{steps:["Choose <strong>Tyler Marsh</strong> in the field <code>Owner</code>."]},titleHtml:"One asset in the <strong>Asset Inventory</strong> has no owner. Read the notes, and give it the right one"},{id:"missing",title:"The network knows devices that the inventory does not. Which address in `/var/lib/dhcp/dhcpd.leases` is missing in the inventory?",detail:"The inventory is also a file: `~/inventory.csv`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.77"],see:{t:"What nobody wrote down",id:"s-what-nobody-wrote-down"},near:[{k:"ans",v:"10.20.4.41",html:"This is the screen in the hall. It is in the inventory."},{k:"ans",v:"10.20.4.58",html:"This is a laptop. The inventory has the range 10.20.4.31 to 10.20.4.66."},{k:"prog",name:"grep"}],hints:["<code>grep &#39;^lease&#39; /var/lib/dhcp/dhcpd.leases</code> shows all addresses.","<code>cat ~/inventory.csv</code> shows what we know. The laptops are 10.20.4.31 to 10.20.4.66.","One address is in no line of the inventory: <strong>10.20.4.77</strong>."],learnHtml:"The inventory was written by people, and people forget. The DHCP server forgets nothing: every device that ever asked for an address is in its list. Compare the two.",answer:{v:"10.20.4.77"},titleHtml:"The network knows devices that the inventory does not. Which address in <code>/var/lib/dhcp/dhcpd.leases</code> is missing in the inventory?",detailHtml:"The inventory is also a file: <code>~/inventory.csv</code>"},{id:"what",title:"What is this device, and since which year does it stand there?",detail:"Read `~/notes/walk-around.txt`",type:"answer_submitted",prompt:"Year",accept:["2024"],see:{t:"What nobody wrote down",id:"s-what-nobody-wrote-down"},near:[{k:"prog",name:"cat"}],hints:["The notes are in the folder <code>notes</code> in your home.","<code>cat ~/notes/walk-around.txt</code>","Owen has copied all bookings to it since <strong>2024</strong>. Without a password."],learnHtml:"Its name in the network is <code>OWEN-BOX</code>. A name like this is a hint, not a proof. Somebody walked through the building yesterday, and wrote down what he saw.",answer:{v:"2024"},titleHtml:"What is this device, and since which year does it stand there?",detailHtml:"Read <code>~/notes/walk-around.txt</code>"},{id:"add",title:"Add it to the inventory: with its address, as hardware, and with Owen as the owner",type:"simulated_state",condition:"asset.added ~ /Hardware\\|Owen Price\\|\\s*10\\.20\\.4\\.77/",see:{t:"What nobody wrote down",id:"s-what-nobody-wrote-down"},near:[{k:"if",cond:"asset.added ~ /10\\.20\\.4\\.77/",html:"The address is right. Check the type and the owner. If something is wrong, open the entry, delete it and add it again."},{k:"if",cond:"asset.added ~ /Owen Price/",html:"The entry is there, but the address is not 10.20.4.77. Open it, delete it and add it again."}],hints:["In the Asset Inventory, press <code>Add asset</code>.","Name: what you like. Type: <code>Hardware</code>. Owner: <code>Owen Price</code>. Address: <code>10.20.4.77</code>.","Fill in all four fields and press <code>Save</code>."],learnHtml:"Owen did not want to do any harm. The portal was slow, and he helped himself. This is called shadow IT, and it is a sign that something was missing. For now, make it visible: put it into the inventory.",answer:{steps:["Fill in all four fields and press <code>Save</code>."]},titleHtml:"Add it to the inventory: with its address, as hardware, and with Owen as the owner"},{id:"customers",title:"Rate the **customer database**: confidentiality, integrity and availability",detail:"The scale is in the lesson, and Paige's words are in the notes",type:"simulated_state",condition:"asset.customers.c == High && asset.customers.i == Medium && asset.customers.a == Low",see:{t:"How much is it worth?",id:"s-how-much-is-it-worth"},near:[{k:"if",cond:"asset.customers.a == High || asset.customers.a == Medium",html:"For availability, look at the sentence with the pencil."},{k:"if",cond:"asset.customers.i == High",html:"Wrong invoices for a week are expensive. But the company survives that."}],hints:["Open <code>Customer database</code> and read what Paige says, sentence by sentence.","Half of the customers gone is a threat for the company. Some thousand pounds is the middle. A pencil for one day is a bad day.","Confidentiality <code>High</code>, integrity <code>Medium</code>, availability <code>Low</code>."],learnHtml:"The worth of data is the damage if you lose it. Paige knows this database best, so read her words in the notes. Low means a bad day, Medium means thousands of pounds, High threatens people or the company.",answer:{steps:["Confidentiality <code>High</code>, integrity <code>Medium</code>, availability <code>Low</code>."]},titleHtml:"Rate the <strong>customer database</strong>: confidentiality, integrity and availability",detailHtml:"The scale is in the lesson, and Paige&#39;s words are in the notes"},{id:"crane",title:"Rate the **crane control** in the same way",type:"simulated_state",condition:"asset.crane.c == Low && asset.crane.i == High && asset.crane.a == High",see:{t:"How much is it worth?",id:"s-how-much-is-it-worth"},near:[{k:"if",cond:"asset.crane.c == High || asset.crane.c == Medium",html:"You can see it from the street, says Henry. So it is no secret."}],hints:["Read what Henry says in the last lines of the notes.","No secret, but a wrong weight can kill, and each hour without it costs 2,400 pounds.","Confidentiality <code>Low</code>, integrity <code>High</code>, availability <code>High</code>."],learnHtml:"The same three questions, and the answers are the other way round. That is why you should never give an asset only one single number for &quot;important&quot;.",answer:{steps:["Confidentiality <code>Low</code>, integrity <code>High</code>, availability <code>High</code>."]},titleHtml:"Rate the <strong>crane control</strong> in the same way"},{id:"price",title:"And the **public price list**",type:"simulated_state",condition:"asset.price.c == Low && asset.price.i == Medium && asset.price.a == Low",see:{t:"How much is it worth?",id:"s-how-much-is-it-worth"},near:[{k:"if",cond:"asset.price.i == Low",html:"A missing zero cost 8,000 pounds. That is not only a bad day."}],hints:["Open <code>Public price list</code> and read the notes.","A mistake cost 8,000 pounds. That is more than a bad day, and it does not threaten the company.","Confidentiality <code>Low</code>, integrity <code>Medium</code>, availability <code>Low</code>."],learnHtml:"Public does not mean unimportant. This list is on the website, and everybody may read it. But remember what happened when one zero was missing.",answer:{steps:["Confidentiality <code>Low</code>, integrity <code>Medium</code>, availability <code>Low</code>."]},titleHtml:"And the <strong>public price list</strong>"},{id:"first",title:"Open the **Risk Register**. Describe the risk of the box under the desk",type:"simulated_state",condition:"made.box",see:{t:"Four words that people mix up",id:"s-four-words-that-people-mix-up"},near:[{k:"if",cond:"made.power || made.fire",html:"This is a good one, too. But where is the box of Owen?"}],hints:["Open the <code>Risk Register</code>. The tab <code>Describe a risk</code> has four lists.","Which asset is on the box? Who would like to have it? What is the weakness of the box?","The copy of the customer database, a data thief, a storage box without a password, the contracts are for sale. Then press <code>Check and save</code>."],learnHtml:"Now you build a risk. It is a short story: a <strong>threat</strong> uses a <strong>vulnerability</strong>, reaches an <strong>asset</strong> and does <strong>damage</strong>. If one part is missing, it is only a feeling and not a risk.",answer:{steps:["The copy of the customer database, a data thief, a storage box without a password, the contracts are for sale.","Then press <code>Check and save</code>."]},titleHtml:"Open the <strong>Risk Register</strong>. Describe the risk of the box under the desk"},{id:"others",title:"Two more stories are hidden in the lists. Nobody attacks in either of them. Find both",type:"simulated_state",condition:"made.power && made.fire",see:{t:"Four words that people mix up",id:"s-four-words-that-people-mix-up"},near:[{k:"if",cond:"made.power",html:"One is found. What happens if the server room burns, and where are the copies?"},{k:"if",cond:"made.fire",html:"One is found. What does a crane do when the light goes out?"}],hints:["One story is about electricity, the other one about heat.","The crane control, a power cut, a missing emergency battery, a container hangs in the air.","And: the backups, a fire, only one room for the servers and their copies, everything is gone."],learnHtml:"A threat does not have to be a person with a plan. In both of the other stories, nobody wants to harm you, and both of them can cost a lot. The rest of the parts in the lists does not matter for anybody.",answer:{steps:["And: the backups, a fire, only one room for the servers and their copies, everything is gone."]},titleHtml:"Two more stories are hidden in the lists. Nobody attacks in either of them. Find both"},{id:"chain",title:"Open risk R1 and take its parts away, one after the other. At the end, only the part that you can repair is taken away",type:"simulated_state",condition:"cut.r1 == weak",see:{t:"Take one part away",id:"s-take-one-part-away"},near:[{k:"if",cond:"cut.r1 == threat",html:"No thief, no problem. But do you decide about that? Bring the threat back, and try the vulnerability."},{k:"if",cond:"cut.r1 == asset",html:"This would work: delete the copy. But look for the part that needs a repair. Bring the asset back."},{k:"if",cond:"cut.r1 == threat+weak || cut.r1 == weak+asset || cut.r1 == threat+asset || cut.r1 == threat+weak+asset",html:"More than one part is taken away. Press on them again until only the vulnerability is crossed out."}],hints:["In the tab <code>Register</code>, open R1. The three parts are buttons.","You cannot remove all thieves of the world, and the company needs its customer data.","Press only on <code>Vulnerability</code>, so that it is crossed out. The other two must be present."],learnHtml:"Three parts must come together. In the register you can take each of them away and see what is left of the risk. Try all three. Then ask yourself which one is in your hands.",answer:{steps:["Press only on <code>Vulnerability</code>, so that it is crossed out.","The other two must be present."]},titleHtml:"Open risk R1 and take its parts away, one after the other. At the end, only the part that you can repair is taken away"},{id:"rate",title:"Rate all three risks: likelihood and impact, by the facts",type:"simulated_state",condition:"risk.r1.score == 16 && risk.r2.score >= 8 && risk.r2.score <= 10 && risk.r2.i == 2 && risk.r3.score == 5",see:{t:"Two numbers for each risk",id:"s-two-numbers-for-each-risk"},near:[{k:"if",cond:"risk.r3.score > 5",html:"A fire is terrible, but how often does the insurance expect one?"},{k:"if",cond:"risk.r1.score == 16 && risk.r3.score == 5",html:"Two are right. For R2, count the power cuts, and calculate what three hours cost."}],hints:["Open each risk and read <code>What we know</code>.","R1: twice in one year in this street, and half of the customers would leave. R3: once in 20 years, but it would be the end.","R1: likelihood 4, impact 4. R2: likelihood 4, impact 2. R3: likelihood 1, impact 5."],learnHtml:"Every risk has facts in it. Turn them into two numbers with the scale from the lesson. If a number does not fit the facts, the register tells you why. In real life nobody does that, so write down your reasons.",answer:{steps:["R1: likelihood 4, impact 4.","R2: likelihood 4, impact 2.","R3: likelihood 1, impact 5."]},titleHtml:"Rate all three risks: likelihood and impact, by the facts"},{id:"top",title:"Look at the **Matrix**. Which risk do you treat first?",type:"answer_submitted",prompt:"R1, R2 or R3",accept:["R1","1","risk r1"],see:{t:"Two numbers for each risk",id:"s-two-numbers-for-each-risk"},near:[{k:"ans",v:"R3",html:"It has the largest impact, but it is very rare: 1 times 5. Look for the largest score."},{k:"ans",v:"R2",html:"It happens often, but it is cheap: 4 times 2. Look for the largest score."}],hints:["Open the tab <code>Matrix</code>.","Each mark is one risk. The number in the field is its score.","<strong>R1</strong> has 16 points. R2 has 8 and R3 has 5. But do not forget R3: its impact is 5."],learnHtml:"The matrix shows all risks at once: likely ones at the top, expensive ones on the right. The top right corner is where nobody wants to be.",answer:{v:"R1"},titleHtml:"Look at the <strong>Matrix</strong>. Which risk do you treat first?"}],flags:[],quiz:[{id:"q1",prompt:'"The server room has only one key, and it hangs beside the door." What is this?',options:["A risk","A threat","An asset that was forgotten","A vulnerability"],correct:3,explanation:"It is a weakness. A threat would be a thief. The risk is the whole story: the thief takes the key and carries the server away.",promptHtml:"&quot;The server room has only one key, and it hangs beside the door.&quot; What is this?",optionsHtml:["A risk","A threat","An asset that was forgotten","A vulnerability"],explHtml:"It is a weakness. A threat would be a thief. The risk is the whole story: the thief takes the key and carries the server away."},{id:"q2",prompt:"Who is the owner of an asset?",options:["The person who uses it most","The person who decides about it and answers for it","The person who repairs it and installs the updates","The person who paid for it"],correct:1,explanation:"The owner decides who may use it and how much protection it needs. The person who repairs it is often called the custodian.",promptHtml:"Who is the owner of an asset?",optionsHtml:["The person who uses it most","The person who decides about it and answers for it","The person who repairs it and installs the updates","The person who paid for it"],explHtml:"The owner decides who may use it and how much protection it needs. The person who repairs it is often called the custodian."},{id:"q3",prompt:"Which of these threats is not a person who wants something?",options:["A former employee with an old key","A competitor who asks your staff too many questions","A storm","A thief who looks for customer data"],correct:2,explanation:"NIST names four kinds of threat sources: people who attack, people who make mistakes, technology that fails, and nature together with the supply of power and the like.",promptHtml:"Which of these threats is not a person who wants something?",optionsHtml:["A former employee with an old key","A competitor who asks your staff too many questions","A storm","A thief who looks for customer data"],explHtml:"NIST names four kinds of threat sources: people who attack, people who make mistakes, technology that fails, and nature together with the supply of power and the like."},{id:"q4",prompt:"A risk has likelihood 1 and impact 5, another one has likelihood 4 and impact 4. What does the matrix say?",options:["The first comes first, because the impact is 5","Both are equal","The second comes first: 16 against 5","Only risks with a likelihood of 5 count"],correct:2,explanation:"Score is likelihood times impact. But keep an eye on the first one: numbers do not show that it would end the company.",promptHtml:"A risk has likelihood 1 and impact 5, another one has likelihood 4 and impact 4. What does the matrix say?",optionsHtml:["The first comes first, because the impact is 5","Both are equal","The second comes first: 16 against 5","Only risks with a likelihood of 5 count"],explHtml:"Score is likelihood times impact. But keep an eye on the first one: numbers do not show that it would end the company."},{id:"q5",prompt:"Why is a device that is missing in the inventory a problem, even if it works well?",options:["It makes the network slower, because each device needs an address of its own","The network refuses it","The law forbids private devices","Nobody updates it, watches it or copies its data"],correct:3,explanation:"This is called shadow IT. It mostly comes from people who want to do their work well, so ask what they were missing before you forbid it.",promptHtml:"Why is a device that is missing in the inventory a problem, even if it works well?",optionsHtml:["It makes the network slower, because each device needs an address of its own","The network refuses it","The law forbids private devices","Nobody updates it, watches it or copies its data"],explHtml:"This is called shadow IT. It mostly comes from people who want to do their work well, so ask what they were missing before you forbid it."}],groups:[{title:"The list of everything",checks:["owner","missing","what","add"]},{title:"What is it worth?",checks:["customers","crane","price"]},{title:"Stories with four parts",checks:["first","others","chain"]},{title:"Numbers",checks:["rate","top"]}],walk:`<ol>
<li>In the <strong>Asset Inventory</strong>, open <code>Crane control</code>. Tyler decides about it and answers for it: he is the owner.</li>
<li><code>grep &#39;^lease&#39; /var/lib/dhcp/dhcpd.leases</code> and <code>cat ~/inventory.csv</code>: 10.20.4.77 is missing.</li>
<li><code>cat ~/notes/walk-around.txt</code>: a box under the desk of Owen, since 2024.</li>
<li><code>Add asset</code>: a name, type Hardware, owner Owen Price, address 10.20.4.77. Then <code>Save</code>.</li>
<li>Customer database: C High, I Medium, A Low.</li>
<li>Crane control: C Low, I High, A High.</li>
<li>Public price list: C Low, I Medium, A Low.</li>
<li><strong>Risk Register</strong>, tab <code>Describe a risk</code>: the copy of the customer database, a data thief, a storage box without a password, the contracts are for sale.</li>
<li>The crane control, a power cut, a missing emergency battery, a container hangs in the air. And: the backups, a fire, only one room, everything is gone.</li>
<li>Open R1 in the tab <code>Register</code> and take the parts away. Leave only the vulnerability taken away.</li>
<li>R1: 4 and 4. R2: 4 and 2. R3: 1 and 5.</li>
<li>The tab <code>Matrix</code> shows it: R1 has 16 points and comes first.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What an asset is, and why it needs an owner</li>
<li>How to find things that nobody wrote down</li>
<li>The difference between threat, vulnerability, impact and risk</li>
<li>How to rate a risk with two numbers</li>
</ul>
<h2 id="s-assets-and-owners">Assets and owners</h2>
<p>An <strong>asset</strong> is everything that has value for the company. Most people think of computers. The list is longer:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>Examples at Harbourline</th>
</tr>
</thead>
<tbody><tr>
<td>Data</td>
<td>Customer database, personnel files, price list</td>
</tr>
<tr>
<td>Software</td>
<td>Customer portal, crane control</td>
</tr>
<tr>
<td>Hardware</td>
<td>Servers, laptops, the screen in the hall</td>
</tr>
<tr>
<td>People</td>
<td>The two drivers with a licence for the big crane</td>
</tr>
<tr>
<td>Places</td>
<td>The server room, the yard</td>
</tr>
</tbody></table></div>
<p>An <strong>inventory</strong> is the list of all assets. It is boring and it comes first in almost every guide to security: the first two of the CIS Controls are &quot;Inventory and Control of Enterprise Assets&quot; and &quot;Inventory and Control of Software Assets&quot;. You cannot protect what you do not know.</p>
<p>Each asset needs an <strong>owner</strong>. The owner is the person who</p>
<ul>
<li>decides who may use it and how much protection it needs,</li>
<li>answers for it if something goes wrong.</li>
</ul>
<p>That is not the person who uses it most, and not the person who repairs it. The one who takes care of the technology is often called the <strong>custodian</strong>.</p>
<h2 id="s-what-nobody-wrote-down">What nobody wrote down</h2>
<p>Devices and programs that the company does not know about are called <strong>shadow IT</strong>. They nearly always begin with a good intention: something was too slow or forbidden, and somebody helped himself.</p>
<p>How do you find them? Compare two lists that were made in different ways. The inventory was written by people. But the network writes a list, too: every device that wants an address asks the DHCP server, and the server notes each <strong>lease</strong>:</p>
<pre><code>lease 10.20.4.52 {
  starts 3 2026/11/18 06:12:00;
  binding state active;
  hardware ethernet 00:1b:21:3a:4f:52;
  client-hostname &quot;WS-PAIGE&quot;;
}
</code></pre>
<p>Useful commands:</p>
<pre><code>grep &#39;^lease&#39; /var/lib/dhcp/dhcpd.leases       all addresses
grep client-hostname /var/lib/dhcp/dhcpd.leases     all names
cat ~/inventory.csv                             what we know
</code></pre>
<p>And walk through the building with open eyes. That finds more than any program.</p>
<h2 id="s-how-much-is-it-worth">How much is it worth?</h2>
<p>The worth of an asset is not its price. It is the damage if you lose it. Rate each of the three goals separately, because the answers differ. The scale of Harbourline:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Rating</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>Low</td>
<td>Annoying. A bad day, not more</td>
</tr>
<tr>
<td>Medium</td>
<td>Expensive. Thousands of pounds, or many angry customers</td>
</tr>
<tr>
<td>High</td>
<td>Threatens people or the whole company</td>
</tr>
</tbody></table></div>
<p>Do not guess. Ask the owner two questions: &quot;What happens if a stranger reads it, if it is wrong, if it is away for a day?&quot; And: &quot;Has it happened before?&quot;</p>
<h2 id="s-four-words-that-people-mix-up">Four words that people mix up</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Question</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Threat</strong></td>
<td>What or who could do harm?</td>
<td>A thief, a storm, a careless colleague</td>
</tr>
<tr>
<td><strong>Vulnerability</strong></td>
<td>Which weakness lets it happen?</td>
<td>A box without a password</td>
</tr>
<tr>
<td><strong>Impact</strong></td>
<td>What does it cost us?</td>
<td>Half of the customers leave</td>
</tr>
<tr>
<td><strong>Risk</strong></td>
<td>How likely is it, and how bad would it be?</td>
<td>The whole story together</td>
</tr>
</tbody></table></div>
<p>A sentence keeps them in order:</p>
<blockquote>
<p>Because of <strong>a storage box without a password</strong>, <strong>a data thief</strong> could reach <strong>the copy of the customer database</strong>. Then <strong>the contracts are for sale</strong>.</p>
</blockquote>
<p>NIST sorts threats by their source: <strong>adversarial</strong> (somebody wants to harm you), <strong>accidental</strong> (somebody makes a mistake), <strong>structural</strong> (technology fails) and <strong>environmental</strong> (nature, or the supply of power and water).</p>
<h2 id="s-take-one-part-away">Take one part away</h2>
<p>A risk needs a threat, a vulnerability and an asset at the same time. Take one of them away, and nothing happens. That shows you where you can work:</p>
<ul>
<li>The <strong>threat</strong>: thieves and storms exist, whether you like it or not. You rarely change that.</li>
<li>The <strong>vulnerability</strong>: this is where most of security work happens. Repair it, close it, cover it.</li>
<li>The <strong>asset</strong>: sometimes the best idea. Delete data that you do not need, and nobody can steal it.</li>
</ul>
<h2 id="s-two-numbers-for-each-risk">Two numbers for each risk</h2>
<p>Give each risk two numbers from 1 to 5, and multiply them.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Likelihood</strong></td>
<td>Once in 20 years</td>
<td>Once in 5 years</td>
<td>Once in 2 years</td>
<td>Every year</td>
<td>Every month</td>
</tr>
<tr>
<td><strong>Impact</strong></td>
<td>A bad day</td>
<td>Some thousand pounds</td>
<td>A bad month</td>
<td>Threatens the company</td>
<td>People die, or the company ends</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Score</th>
<th>Colour</th>
<th>What we do</th>
</tr>
</thead>
<tbody><tr>
<td>1 to 4</td>
<td>low</td>
<td>Live with it</td>
</tr>
<tr>
<td>5 to 9</td>
<td>medium</td>
<td>Plan something</td>
</tr>
<tr>
<td>10 to 16</td>
<td>high</td>
<td>Act soon</td>
</tr>
<tr>
<td>17 to 25</td>
<td>critical</td>
<td>Act now</td>
</tr>
</tbody></table></div>
<p>Two warnings:</p>
<ul>
<li>The numbers are only as good as the facts behind them. Write down <strong>why</strong> you chose them: past incidents, the experience of neighbours, numbers of insurers.</li>
<li>Multiplication hides something. A small daily annoyance and a rare catastrophe can have the same score. Look at every risk with an impact of 5 separately.</li>
</ul>
<p>Every company has its own scale. What matters is that all people in the company use the same one. In a later lab you decide what to <strong>do</strong> about each risk.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/30/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments</a></li>
<li><a href="https://www.cisecurity.org/controls" target="_blank" rel="noopener noreferrer">CIS Controls</a></li>
<li><a href="https://www.ncsc.gov.uk/collection/risk-management-collection" target="_blank" rel="noopener noreferrer">NCSC: Risk management guidance</a></li>
</ul>
`,module:"19-security-concepts"},{schema_version:1,id:"03-threat-actors",title:"Who would do this?",summary:"Seven companies, seven incidents, and seven different kinds of people behind them. Read what they left behind, find out what they wanted, and decide who could be interested in a small shipping company.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["threat actors","cybercrime","espionage","hacktivism","insider","motive","logs"],objectives:["Name the most common kinds of threat actors","Read motive and skill from the traces","Tell a targeted attack from an opportunistic one","Decide who matters for your own company"],standards:{nist:["SP 800-30r1"],mitre_attack:["T1486","T1078","T1491.002","T1052.001","T1498"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk"],apps:["dossier","terminal","files","editor","guide"],open:["dossier"],banner:!1,notify:{title:"Seven files on your desk",body:"Mary: The harbour association shares old cases with its members. Before we spend money on protection, I want to know against whom. Read them, please.",icon:"dossier"},files:[{path:"/home/learner/evidence/README",content:`Evidence for some of the cases, one folder for each.
All companies and persons are invented.

bakery/firewall.log    what the internet provider of the bakery saw in that night
shipyard/vpn.log       sign-ins of one account, the whole year
workshop/files.log     what the staff copied in October
sector.csv             60 incidents at shipping companies, last year
`,age:3},{path:"/home/learner/evidence/bakery/firewall.log",content:`# time action proto source -> target    (the bakery is 203.0.113.37)
2026-10-02T01:00:32Z DROP TCP 198.51.100.7:42750 -> 203.0.113.70:23
2026-10-02T01:03:22Z DROP TCP 192.0.2.200:48614 -> 203.0.113.217:80
2026-10-02T01:03:34Z DROP TCP 198.51.100.7:41123 -> 203.0.113.191:80
2026-10-02T01:09:37Z DROP TCP 192.0.2.200:52484 -> 203.0.113.177:443
2026-10-02T01:11:28Z DROP TCP 198.51.100.7:57978 -> 203.0.113.220:22
2026-10-02T01:13:18Z DROP TCP 192.0.2.200:57502 -> 203.0.113.118:22
2026-10-02T01:15:36Z DROP TCP 198.51.100.7:52123 -> 203.0.113.31:80
2026-10-02T01:17:59Z DROP TCP 198.51.100.14:56396 -> 203.0.113.237:22
2026-10-02T01:19:16Z DROP TCP 192.0.2.91:40852 -> 203.0.113.32:22
2026-10-02T01:20:16Z DROP TCP 192.0.2.91:57185 -> 203.0.113.186:80
2026-10-02T01:22:10Z DROP TCP 192.0.2.91:44787 -> 203.0.113.123:443
2026-10-02T01:30:10Z DROP TCP 192.0.2.91:43739 -> 203.0.113.54:80
2026-10-02T01:31:45Z DROP TCP 192.0.2.91:56017 -> 203.0.113.91:80
2026-10-02T01:32:39Z DROP TCP 192.0.2.200:41428 -> 203.0.113.93:23
2026-10-02T01:35:08Z DROP TCP 192.0.2.91:57047 -> 203.0.113.228:23
2026-10-02T01:41:11Z DROP TCP 192.0.2.91:44183 -> 203.0.113.204:80
2026-10-02T01:41:19Z DROP TCP 192.0.2.91:48952 -> 203.0.113.133:443
2026-10-02T01:42:36Z DROP TCP 198.51.100.14:55460 -> 203.0.113.127:22
2026-10-02T01:44:50Z DROP TCP 198.51.100.14:57359 -> 203.0.113.232:445
2026-10-02T01:46:25Z DROP TCP 192.0.2.200:46144 -> 203.0.113.65:22
2026-10-02T01:47:11Z DROP TCP 198.51.100.14:40619 -> 203.0.113.69:445
2026-10-02T01:48:04Z DROP TCP 192.0.2.200:54486 -> 203.0.113.189:22
2026-10-02T01:57:00Z DROP TCP 192.0.2.200:59528 -> 203.0.113.44:80
2026-10-02T02:02:03Z DROP TCP 198.51.100.7:51922 -> 203.0.113.43:23
2026-10-02T02:02:06Z DROP TCP 198.51.100.7:46070 -> 203.0.113.43:443
2026-10-02T02:06:38Z DROP TCP 198.51.100.14:40905 -> 203.0.113.44:443
2026-10-02T02:11:01Z DROP TCP 198.51.100.140:56164 -> 203.0.113.5:3389
2026-10-02T02:11:04Z DROP TCP 198.51.100.140:55010 -> 203.0.113.6:3389
2026-10-02T02:11:06Z DROP TCP 198.51.100.140:55720 -> 203.0.113.12:3389
2026-10-02T02:11:07Z DROP TCP 198.51.100.140:57045 -> 203.0.113.19:3389
2026-10-02T02:11:09Z DROP TCP 198.51.100.140:56386 -> 203.0.113.19:3389
2026-10-02T02:11:11Z DROP TCP 198.51.100.140:54034 -> 203.0.113.26:3389
2026-10-02T02:11:12Z DROP TCP 198.51.100.140:40093 -> 203.0.113.28:3389
2026-10-02T02:11:13Z DROP TCP 198.51.100.140:42999 -> 203.0.113.28:3389
2026-10-02T02:11:15Z DROP TCP 198.51.100.140:52340 -> 203.0.113.30:3389
2026-10-02T02:11:16Z DROP TCP 198.51.100.140:48615 -> 203.0.113.31:3389
2026-10-02T02:11:17Z ACCEPT TCP 198.51.100.140:55585 -> 203.0.113.37:3389
2026-10-02T02:11:19Z ACCEPT TCP 198.51.100.140:54720 -> 203.0.113.37:3389
2026-10-02T02:11:21Z ACCEPT TCP 198.51.100.140:49604 -> 203.0.113.37:3389
2026-10-02T02:11:22Z DROP TCP 198.51.100.140:55107 -> 203.0.113.38:3389
2026-10-02T02:11:24Z DROP TCP 198.51.100.140:49868 -> 203.0.113.38:3389
2026-10-02T02:11:27Z DROP TCP 198.51.100.140:41485 -> 203.0.113.41:3389
2026-10-02T02:11:28Z DROP TCP 198.51.100.140:50199 -> 203.0.113.50:3389
2026-10-02T02:11:30Z DROP TCP 198.51.100.140:43319 -> 203.0.113.52:3389
2026-10-02T02:11:32Z DROP TCP 198.51.100.140:42178 -> 203.0.113.52:3389
2026-10-02T02:11:35Z DROP TCP 198.51.100.140:54785 -> 203.0.113.54:3389
2026-10-02T02:11:36Z DROP TCP 198.51.100.140:45740 -> 203.0.113.60:3389
2026-10-02T02:11:38Z DROP TCP 198.51.100.140:49004 -> 203.0.113.60:3389
2026-10-02T02:11:39Z DROP TCP 198.51.100.140:44140 -> 203.0.113.67:3389
2026-10-02T02:11:41Z DROP TCP 198.51.100.140:49366 -> 203.0.113.69:3389
2026-10-02T02:11:42Z DROP TCP 198.51.100.140:46644 -> 203.0.113.75:3389
2026-10-02T02:11:44Z DROP TCP 198.51.100.140:42227 -> 203.0.113.77:3389
2026-10-02T02:11:46Z DROP TCP 198.51.100.140:45019 -> 203.0.113.77:3389
2026-10-02T02:11:48Z DROP TCP 198.51.100.140:49495 -> 203.0.113.80:3389
2026-10-02T02:11:49Z DROP TCP 198.51.100.140:58662 -> 203.0.113.84:3389
2026-10-02T02:11:52Z DROP TCP 198.51.100.140:59295 -> 203.0.113.84:3389
2026-10-02T02:11:54Z DROP TCP 198.51.100.140:46901 -> 203.0.113.89:3389
2026-10-02T02:11:57Z DROP TCP 198.51.100.140:50401 -> 203.0.113.100:3389
2026-10-02T02:11:58Z DROP TCP 198.51.100.140:49204 -> 203.0.113.101:3389
2026-10-02T02:11:59Z DROP TCP 198.51.100.140:42102 -> 203.0.113.102:3389
2026-10-02T02:12:00Z DROP TCP 198.51.100.140:49629 -> 203.0.113.102:3389
2026-10-02T02:12:02Z DROP TCP 198.51.100.140:56479 -> 203.0.113.105:3389
2026-10-02T02:12:03Z DROP TCP 198.51.100.140:50597 -> 203.0.113.105:3389
2026-10-02T02:12:05Z DROP TCP 198.51.100.140:58419 -> 203.0.113.106:3389
2026-10-02T02:12:08Z DROP TCP 198.51.100.140:50028 -> 203.0.113.106:3389
2026-10-02T02:12:11Z DROP TCP 198.51.100.140:57326 -> 203.0.113.107:3389
2026-10-02T02:12:13Z DROP TCP 198.51.100.140:56538 -> 203.0.113.107:3389
2026-10-02T02:12:15Z DROP TCP 198.51.100.140:55678 -> 203.0.113.109:3389
2026-10-02T02:12:16Z DROP TCP 198.51.100.140:47328 -> 203.0.113.109:3389
2026-10-02T02:12:17Z DROP TCP 198.51.100.140:55018 -> 203.0.113.113:3389
2026-10-02T02:12:20Z DROP TCP 198.51.100.140:59364 -> 203.0.113.117:3389
2026-10-02T02:12:22Z DROP TCP 198.51.100.140:55297 -> 203.0.113.129:3389
2026-10-02T02:12:24Z DROP TCP 198.51.100.140:50626 -> 203.0.113.131:3389
2026-10-02T02:12:26Z DROP TCP 198.51.100.140:52104 -> 203.0.113.131:3389
2026-10-02T02:12:28Z DROP TCP 198.51.100.140:50868 -> 203.0.113.134:3389
2026-10-02T02:12:29Z DROP TCP 198.51.100.140:57329 -> 203.0.113.139:3389
2026-10-02T02:12:31Z DROP TCP 198.51.100.140:53538 -> 203.0.113.139:3389
2026-10-02T02:12:32Z DROP TCP 198.51.100.140:51856 -> 203.0.113.140:3389
2026-10-02T02:12:33Z DROP TCP 198.51.100.140:50387 -> 203.0.113.140:3389
2026-10-02T02:12:35Z DROP TCP 198.51.100.140:55004 -> 203.0.113.146:3389
2026-10-02T02:12:38Z DROP TCP 198.51.100.140:52029 -> 203.0.113.147:3389
2026-10-02T02:12:39Z DROP TCP 198.51.100.140:49691 -> 203.0.113.147:3389
2026-10-02T02:12:41Z DROP TCP 198.51.100.140:42894 -> 203.0.113.148:3389
2026-10-02T02:12:43Z DROP TCP 198.51.100.140:41040 -> 203.0.113.149:3389
2026-10-02T02:12:44Z DROP TCP 198.51.100.140:55397 -> 203.0.113.150:3389
2026-10-02T02:12:47Z DROP TCP 198.51.100.140:58168 -> 203.0.113.153:3389
2026-10-02T02:12:48Z DROP TCP 198.51.100.140:59545 -> 203.0.113.153:3389
2026-10-02T02:12:49Z DROP TCP 198.51.100.140:41194 -> 203.0.113.159:3389
2026-10-02T02:12:52Z DROP TCP 198.51.100.140:54285 -> 203.0.113.159:3389
2026-10-02T02:12:55Z DROP TCP 198.51.100.140:44589 -> 203.0.113.164:3389
2026-10-02T02:12:57Z DROP TCP 198.51.100.140:48038 -> 203.0.113.169:3389
2026-10-02T02:13:00Z DROP TCP 198.51.100.140:57874 -> 203.0.113.169:3389
2026-10-02T02:13:02Z DROP TCP 198.51.100.140:46264 -> 203.0.113.174:3389
2026-10-02T02:13:03Z DROP TCP 198.51.100.140:49474 -> 203.0.113.187:3389
2026-10-02T02:13:06Z DROP TCP 198.51.100.140:54553 -> 203.0.113.188:3389
2026-10-02T02:13:07Z DROP TCP 198.51.100.140:54734 -> 203.0.113.194:3389
2026-10-02T02:13:10Z DROP TCP 198.51.100.140:53291 -> 203.0.113.198:3389
2026-10-02T02:13:11Z DROP TCP 198.51.100.140:51594 -> 203.0.113.201:3389
2026-10-02T02:13:14Z DROP TCP 198.51.100.140:43385 -> 203.0.113.201:3389
2026-10-02T02:13:15Z DROP TCP 198.51.100.140:48467 -> 203.0.113.206:3389
2026-10-02T02:13:16Z DROP TCP 198.51.100.140:51351 -> 203.0.113.206:3389
2026-10-02T02:13:19Z DROP TCP 198.51.100.140:47243 -> 203.0.113.210:3389
2026-10-02T02:13:21Z DROP TCP 198.51.100.140:49962 -> 203.0.113.213:3389
2026-10-02T02:13:22Z DROP TCP 198.51.100.140:59112 -> 203.0.113.213:3389
2026-10-02T02:13:23Z DROP TCP 198.51.100.140:46236 -> 203.0.113.214:3389
2026-10-02T02:13:24Z DROP TCP 198.51.100.140:56163 -> 203.0.113.219:3389
2026-10-02T02:13:25Z DROP TCP 198.51.100.140:52667 -> 203.0.113.219:3389
2026-10-02T02:13:27Z DROP TCP 198.51.100.140:56019 -> 203.0.113.220:3389
2026-10-02T02:13:29Z DROP TCP 198.51.100.140:54846 -> 203.0.113.220:3389
2026-10-02T02:13:32Z DROP TCP 198.51.100.140:53947 -> 203.0.113.227:3389
2026-10-02T02:13:35Z DROP TCP 198.51.100.140:47385 -> 203.0.113.228:3389
2026-10-02T02:13:37Z DROP TCP 198.51.100.140:58244 -> 203.0.113.230:3389
2026-10-02T02:13:38Z DROP TCP 198.51.100.140:43373 -> 203.0.113.230:3389
2026-10-02T02:13:40Z DROP TCP 198.51.100.140:44466 -> 203.0.113.233:3389
2026-10-02T02:13:43Z DROP TCP 198.51.100.140:47538 -> 203.0.113.234:3389
2026-10-02T02:13:44Z DROP TCP 198.51.100.140:54993 -> 203.0.113.234:3389
2026-10-02T02:13:47Z DROP TCP 198.51.100.140:59924 -> 203.0.113.242:3389
2026-10-02T02:13:48Z DROP TCP 198.51.100.140:49147 -> 203.0.113.246:3389
2026-10-02T02:14:52Z DROP TCP 192.0.2.91:44579 -> 203.0.113.142:22
2026-10-02T02:15:10Z DROP TCP 192.0.2.91:48327 -> 203.0.113.150:80
2026-10-02T02:19:28Z DROP TCP 198.51.100.14:52674 -> 203.0.113.172:22
2026-10-02T02:22:00Z DROP TCP 192.0.2.91:54402 -> 203.0.113.47:443
2026-10-02T02:24:45Z DROP TCP 192.0.2.91:51031 -> 203.0.113.72:23
2026-10-02T02:26:03Z DROP TCP 198.51.100.7:58130 -> 203.0.113.222:445
2026-10-02T02:26:40Z DROP TCP 198.51.100.7:59404 -> 203.0.113.244:23
2026-10-02T02:27:55Z DROP TCP 198.51.100.14:41125 -> 203.0.113.134:23
2026-10-02T02:29:44Z DROP TCP 192.0.2.91:57032 -> 203.0.113.125:443
2026-10-02T02:36:27Z DROP TCP 192.0.2.91:45117 -> 203.0.113.51:80
2026-10-02T02:39:34Z DROP TCP 192.0.2.91:40278 -> 203.0.113.203:443
2026-10-02T02:40:51Z DROP TCP 192.0.2.200:56888 -> 203.0.113.152:443
2026-10-02T02:49:25Z DROP TCP 198.51.100.14:59366 -> 203.0.113.43:22
2026-10-02T02:49:41Z DROP TCP 198.51.100.14:59366 -> 203.0.113.17:445
2026-10-02T02:53:29Z DROP TCP 198.51.100.7:57590 -> 203.0.113.19:445
2026-10-02T02:56:13Z DROP TCP 198.51.100.14:46117 -> 203.0.113.177:445
2026-10-02T03:02:52Z DROP TCP 192.0.2.200:48018 -> 203.0.113.117:443
2026-10-02T03:03:56Z DROP TCP 198.51.100.14:42250 -> 203.0.113.18:445
2026-10-02T03:05:26Z DROP TCP 198.51.100.7:51163 -> 203.0.113.128:80
2026-10-02T03:06:55Z DROP TCP 198.51.100.14:40712 -> 203.0.113.36:22
2026-10-02T03:11:44Z DROP TCP 198.51.100.7:50932 -> 203.0.113.125:443
2026-10-02T03:11:46Z DROP TCP 192.0.2.91:57433 -> 203.0.113.104:443
2026-10-02T03:12:47Z DROP TCP 198.51.100.7:57056 -> 203.0.113.102:80
2026-10-02T03:13:44Z DROP TCP 192.0.2.91:48160 -> 203.0.113.80:23
2026-10-02T03:14:50Z DROP TCP 192.0.2.91:45949 -> 203.0.113.84:80
2026-10-02T03:23:58Z DROP TCP 198.51.100.14:51372 -> 203.0.113.156:23
2026-10-02T03:23:58Z DROP TCP 198.51.100.7:44703 -> 203.0.113.159:443
2026-10-02T03:25:10Z DROP TCP 198.51.100.14:49778 -> 203.0.113.87:23
2026-10-02T03:26:32Z DROP TCP 192.0.2.200:44228 -> 203.0.113.218:443
2026-10-02T03:26:54Z DROP TCP 198.51.100.14:42346 -> 203.0.113.7:443
2026-10-02T03:29:12Z DROP TCP 198.51.100.14:44878 -> 203.0.113.13:443
2026-10-02T03:33:38Z DROP TCP 192.0.2.91:54757 -> 203.0.113.233:443
2026-10-02T03:35:18Z DROP TCP 198.51.100.14:59031 -> 203.0.113.66:445
2026-10-02T03:36:35Z DROP TCP 192.0.2.91:43083 -> 203.0.113.124:23
2026-10-02T03:36:57Z DROP TCP 198.51.100.14:50329 -> 203.0.113.5:23
2026-10-02T03:38:16Z DROP TCP 192.0.2.200:53939 -> 203.0.113.119:80
2026-10-02T03:38:56Z DROP TCP 198.51.100.7:50365 -> 203.0.113.227:80
2026-10-02T03:42:31Z DROP TCP 198.51.100.7:47767 -> 203.0.113.229:22
2026-10-02T03:43:06Z DROP TCP 198.51.100.7:43302 -> 203.0.113.68:443
2026-10-02T03:48:06Z DROP TCP 192.0.2.91:40211 -> 203.0.113.95:443
2026-10-02T03:48:38Z DROP TCP 198.51.100.7:51984 -> 203.0.113.35:445
2026-10-02T03:49:08Z DROP TCP 198.51.100.14:54410 -> 203.0.113.211:80
2026-10-02T03:51:25Z DROP TCP 198.51.100.14:43501 -> 203.0.113.139:445
2026-10-02T03:53:24Z DROP TCP 192.0.2.200:54489 -> 203.0.113.240:22
`,age:40},{path:"/home/learner/evidence/shipyard/vpn.log",content:`# sign-ins of the account t.mills, shipyard, 2026
2026-01-09 09:58 user=t.mills from=192.0.2.14 result=ok
2026-01-12 09:05 user=t.mills from=192.0.2.14 result=ok
2026-01-16 09:51 user=t.mills from=192.0.2.14 result=ok
2026-01-20 08:58 user=t.mills from=192.0.2.14 result=ok
2026-01-22 07:25 user=t.mills from=192.0.2.14 result=ok
2026-01-26 09:30 user=t.mills from=192.0.2.14 result=ok
2026-02-11 08:23 user=t.mills from=192.0.2.14 result=ok
2026-02-16 09:53 user=t.mills from=192.0.2.14 result=ok
2026-02-17 08:49 user=t.mills from=192.0.2.14 result=ok
2026-02-20 07:28 user=t.mills from=192.0.2.14 result=ok
2026-02-27 07:33 user=t.mills from=192.0.2.14 result=ok
2026-03-04 08:53 user=t.mills from=192.0.2.14 result=ok
2026-03-05 09:12 user=t.mills from=192.0.2.14 result=ok
2026-03-10 01:22 user=t.mills from=198.51.100.66 result=ok
2026-03-11 09:59 user=t.mills from=192.0.2.14 result=ok
2026-03-17 08:05 user=t.mills from=192.0.2.14 result=ok
2026-03-20 08:47 user=t.mills from=192.0.2.14 result=ok
2026-03-23 09:12 user=t.mills from=192.0.2.14 result=ok
2026-03-27 08:00 user=t.mills from=192.0.2.14 result=ok
2026-03-30 05:26 user=t.mills from=198.51.100.66 result=ok
2026-03-30 08:07 user=t.mills from=192.0.2.14 result=ok
2026-04-01 04:52 user=t.mills from=198.51.100.66 result=ok
2026-04-02 05:18 user=t.mills from=198.51.100.66 result=ok
2026-04-02 09:38 user=t.mills from=192.0.2.14 result=ok
2026-04-07 07:24 user=t.mills from=192.0.2.14 result=ok
2026-04-09 09:26 user=t.mills from=192.0.2.14 result=ok
2026-04-10 08:07 user=t.mills from=192.0.2.14 result=ok
2026-04-13 08:37 user=t.mills from=192.0.2.14 result=ok
2026-04-14 06:09 user=t.mills from=198.51.100.66 result=ok
2026-04-16 07:56 user=t.mills from=192.0.2.14 result=ok
2026-04-16 07:59 user=t.mills from=198.51.100.66 result=ok
2026-04-21 08:59 user=t.mills from=192.0.2.14 result=ok
2026-04-29 02:41 user=t.mills from=198.51.100.66 result=ok
2026-04-30 06:57 user=t.mills from=198.51.100.66 result=ok
2026-05-04 07:45 user=t.mills from=198.51.100.66 result=ok
2026-05-04 09:52 user=t.mills from=192.0.2.14 result=ok
2026-05-07 07:46 user=t.mills from=192.0.2.14 result=ok
2026-05-12 08:54 user=t.mills from=192.0.2.14 result=ok
2026-05-18 05:46 user=t.mills from=198.51.100.66 result=ok
2026-05-20 07:26 user=t.mills from=198.51.100.66 result=ok
2026-05-21 08:34 user=t.mills from=192.0.2.14 result=ok
2026-05-25 02:12 user=t.mills from=198.51.100.66 result=ok
2026-05-26 09:29 user=t.mills from=192.0.2.14 result=ok
2026-05-28 07:11 user=t.mills from=192.0.2.14 result=ok
2026-06-02 07:01 user=t.mills from=192.0.2.14 result=ok
2026-06-04 03:41 user=t.mills from=198.51.100.66 result=ok
2026-06-04 07:28 user=t.mills from=192.0.2.14 result=ok
2026-06-10 08:00 user=t.mills from=198.51.100.66 result=ok
2026-06-10 09:13 user=t.mills from=192.0.2.14 result=ok
2026-06-11 09:08 user=t.mills from=192.0.2.14 result=ok
2026-06-12 09:09 user=t.mills from=192.0.2.14 result=ok
2026-06-19 09:43 user=t.mills from=192.0.2.14 result=ok
2026-06-23 04:18 user=t.mills from=198.51.100.66 result=ok
2026-06-23 09:59 user=t.mills from=192.0.2.14 result=ok
2026-06-25 05:05 user=t.mills from=198.51.100.66 result=ok
2026-06-29 09:47 user=t.mills from=192.0.2.14 result=ok
2026-06-30 07:13 user=t.mills from=198.51.100.66 result=ok
2026-07-06 07:19 user=t.mills from=198.51.100.66 result=ok
2026-07-06 07:31 user=t.mills from=192.0.2.14 result=ok
2026-07-07 08:43 user=t.mills from=192.0.2.14 result=ok
2026-07-13 08:18 user=t.mills from=192.0.2.14 result=ok
2026-07-14 08:19 user=t.mills from=192.0.2.14 result=ok
2026-07-15 03:40 user=t.mills from=198.51.100.66 result=ok
2026-07-16 07:34 user=t.mills from=192.0.2.14 result=ok
2026-07-17 07:06 user=t.mills from=198.51.100.66 result=ok
2026-07-20 09:29 user=t.mills from=192.0.2.14 result=ok
2026-07-21 08:53 user=t.mills from=192.0.2.14 result=ok
2026-07-22 08:57 user=t.mills from=198.51.100.66 result=ok
2026-07-27 07:37 user=t.mills from=192.0.2.14 result=ok
2026-07-28 05:45 user=t.mills from=198.51.100.66 result=ok
2026-07-28 07:57 user=t.mills from=192.0.2.14 result=ok
2026-07-29 06:09 user=t.mills from=198.51.100.66 result=ok
2026-07-30 08:50 user=t.mills from=192.0.2.14 result=ok
2026-07-31 08:57 user=t.mills from=192.0.2.14 result=ok
2026-08-07 08:52 user=t.mills from=192.0.2.14 result=ok
2026-08-12 07:39 user=t.mills from=192.0.2.14 result=ok
2026-08-13 09:02 user=t.mills from=192.0.2.14 result=ok
2026-08-14 01:18 user=t.mills from=198.51.100.66 result=ok
2026-08-17 08:21 user=t.mills from=192.0.2.14 result=ok
2026-08-18 08:29 user=t.mills from=198.51.100.66 result=ok
2026-08-25 07:01 user=t.mills from=192.0.2.14 result=ok
2026-08-26 08:03 user=t.mills from=198.51.100.66 result=ok
2026-08-31 07:38 user=t.mills from=198.51.100.66 result=ok
2026-09-03 08:00 user=t.mills from=198.51.100.66 result=ok
2026-09-03 09:45 user=t.mills from=192.0.2.14 result=ok
2026-09-11 07:35 user=t.mills from=192.0.2.14 result=ok
2026-09-15 09:11 user=t.mills from=192.0.2.14 result=ok
2026-09-17 08:06 user=t.mills from=192.0.2.14 result=ok
2026-09-18 04:44 user=t.mills from=198.51.100.66 result=ok
2026-09-23 07:16 user=t.mills from=192.0.2.14 result=ok
2026-09-24 07:56 user=t.mills from=198.51.100.66 result=ok
2026-09-28 07:09 user=t.mills from=192.0.2.14 result=ok
2026-09-30 08:18 user=t.mills from=192.0.2.14 result=ok
2026-10-02 06:25 user=t.mills from=198.51.100.66 result=ok
2026-10-06 08:07 user=t.mills from=192.0.2.14 result=ok
2026-10-08 07:23 user=t.mills from=192.0.2.14 result=ok
2026-10-09 02:29 user=t.mills from=198.51.100.66 result=ok
2026-10-12 08:46 user=t.mills from=198.51.100.66 result=ok
2026-10-12 09:06 user=t.mills from=192.0.2.14 result=ok
2026-10-13 04:44 user=t.mills from=198.51.100.66 result=ok
2026-10-13 09:33 user=t.mills from=192.0.2.14 result=ok
2026-10-14 09:23 user=t.mills from=192.0.2.14 result=ok
2026-10-16 08:50 user=t.mills from=192.0.2.14 result=ok
2026-10-19 07:32 user=t.mills from=192.0.2.14 result=ok
2026-10-20 08:14 user=t.mills from=198.51.100.66 result=ok
2026-10-26 02:34 user=t.mills from=198.51.100.66 result=ok
2026-10-29 04:47 user=t.mills from=198.51.100.66 result=ok
2026-10-30 06:37 user=t.mills from=198.51.100.66 result=ok
2026-11-04 02:32 user=t.mills from=198.51.100.66 result=ok
2026-11-12 07:18 user=t.mills from=198.51.100.66 result=ok
`,age:10},{path:"/home/learner/evidence/workshop/files.log",content:`2026-10-01 10:16 user=mwells action=copy file=/design/mould/blade-275.dwg to=server
2026-10-01 14:49 user=mwells action=copy file=/design/blade/blade-138.dwg to=server
2026-10-02 08:21 user=jhunt action=copy file=/design/ring/hub-952.dwg to=server
2026-10-02 09:29 user=jhunt action=copy file=/design/hull/hull-878.dwg to=server
2026-10-02 10:47 user=creed action=copy file=/design/ring/casting-684.dwg to=server
2026-10-02 12:10 user=jhunt action=copy file=/design/mould/shaft-808.dwg to=server
2026-10-04 09:37 user=jhunt action=copy file=/design/hub/shaft-881.dwg to=server
2026-10-04 13:23 user=creed action=copy file=/design/pitch/shaft-316.dwg to=server
2026-10-04 15:59 user=mwells action=copy file=/design/ring/ring-817.dwg to=usb
2026-10-05 08:24 user=creed action=copy file=/design/hull/blade-675.dwg to=server
2026-10-05 09:28 user=mwells action=copy file=/design/shaft/hub-337.dwg to=server
2026-10-06 11:07 user=jhunt action=copy file=/design/pitch/blade-205.dwg to=server
2026-10-06 13:05 user=creed action=copy file=/design/pitch/ring-323.dwg to=server
2026-10-06 14:41 user=jhunt action=copy file=/design/casting/shaft-606.dwg to=server
2026-10-06 16:55 user=jhunt action=copy file=/design/shaft/casting-664.dwg to=usb
2026-10-07 09:20 user=creed action=copy file=/design/mould/casting-532.dwg to=server
2026-10-07 10:56 user=creed action=copy file=/design/blade/shaft-743.dwg to=server
2026-10-07 13:13 user=mwells action=copy file=/design/pitch/ring-288.dwg to=server
2026-10-07 16:24 user=creed action=copy file=/design/mould/casting-559.dwg to=server
2026-10-08 08:53 user=creed action=copy file=/design/shaft/hub-385.dwg to=server
2026-10-08 13:32 user=mwells action=copy file=/design/ring/mould-622.dwg to=server
2026-10-08 13:42 user=creed action=copy file=/design/hull/hub-845.dwg to=server
2026-10-08 14:34 user=jhunt action=copy file=/design/ring/mould-908.dwg to=server
2026-10-09 09:01 user=creed action=copy file=/design/hub/hub-223.dwg to=server
2026-10-09 09:14 user=mwells action=copy file=/design/blade/casting-497.dwg to=server
2026-10-09 13:03 user=creed action=copy file=/design/hull/mould-603.dwg to=server
2026-10-09 13:14 user=mwells action=copy file=/design/ring/hull-873.dwg to=usb
2026-10-10 12:59 user=mwells action=copy file=/design/ring/hub-478.dwg to=usb
2026-10-10 13:11 user=mwells action=copy file=/design/blade/hull-551.dwg to=server
2026-10-10 15:36 user=creed action=copy file=/design/ring/blade-438.dwg to=server
2026-10-11 09:45 user=mwells action=copy file=/design/pitch/hull-250.dwg to=server
2026-10-11 10:30 user=creed action=copy file=/design/hull/ring-461.dwg to=server
2026-10-11 12:11 user=jhunt action=copy file=/design/blade/shaft-452.dwg to=server
2026-10-11 15:39 user=mwells action=copy file=/design/hull/pitch-128.dwg to=server
2026-10-11 15:53 user=mwells action=copy file=/design/ring/mould-352.dwg to=server
2026-10-11 16:39 user=creed action=copy file=/design/casting/hub-441.dwg to=server
2026-10-12 11:57 user=mwells action=copy file=/design/shaft/blade-401.dwg to=server
2026-10-14 10:16 user=creed action=copy file=/design/shaft/mould-847.dwg to=server
2026-10-14 12:57 user=creed action=copy file=/design/ring/blade-572.dwg to=server
2026-10-14 16:00 user=creed action=copy file=/design/hull/casting-125.dwg to=server
2026-10-15 08:44 user=creed action=copy file=/design/ring/hull-390.dwg to=server
2026-10-15 10:29 user=jhunt action=copy file=/design/casting/blade-271.dwg to=server
2026-10-15 14:25 user=creed action=copy file=/design/ring/casting-204.dwg to=server
2026-10-15 14:55 user=jhunt action=copy file=/design/hub/hull-237.dwg to=usb
2026-10-16 09:00 user=creed action=copy file=/design/hull/ring-827.dwg to=server
2026-10-16 09:14 user=creed action=copy file=/design/mould/casting-150.dwg to=server
2026-10-16 09:42 user=creed action=copy file=/design/blade/blade-979.dwg to=server
2026-10-16 14:43 user=mwells action=copy file=/design/hub/casting-125.dwg to=usb
2026-10-17 14:57 user=creed action=copy file=/design/hull/casting-907.dwg to=server
2026-10-18 15:03 user=creed action=copy file=/design/hull/blade-138.dwg to=server
2026-10-19 13:23 user=jhunt action=copy file=/design/mould/hull-614.dwg to=server
2026-10-19 14:37 user=creed action=copy file=/design/hull/ring-790.dwg to=server
2026-10-20 18:00 user=creed action=copy file=/design/casting/blade-124.dwg to=usb
2026-10-20 18:09 user=creed action=copy file=/design/pitch/ring-116.dwg to=usb
2026-10-20 18:51 user=creed action=copy file=/design/blade/blade-142.dwg to=usb
2026-10-20 19:00 user=creed action=copy file=/design/mould/casting-891.dwg to=usb
2026-10-20 19:35 user=creed action=copy file=/design/pitch/blade-666.dwg to=usb
2026-10-20 19:35 user=creed action=copy file=/design/pitch/ring-248.dwg to=usb
2026-10-20 20:21 user=creed action=copy file=/design/pitch/pitch-188.dwg to=usb
2026-10-20 20:27 user=creed action=copy file=/design/blade/shaft-374.dwg to=usb
2026-10-20 20:36 user=creed action=copy file=/design/blade/casting-958.dwg to=usb
2026-10-20 20:44 user=creed action=copy file=/design/casting/ring-555.dwg to=usb
2026-10-20 20:49 user=creed action=copy file=/design/hub/hull-694.dwg to=usb
2026-10-20 20:51 user=creed action=copy file=/design/pitch/ring-749.dwg to=usb
2026-10-20 20:54 user=creed action=copy file=/design/mould/casting-805.dwg to=usb
2026-10-20 21:41 user=creed action=copy file=/design/ring/hub-250.dwg to=usb
2026-10-20 21:49 user=creed action=copy file=/design/pitch/ring-348.dwg to=usb
2026-10-21 19:18 user=creed action=copy file=/design/casting/casting-572.dwg to=usb
2026-10-21 19:50 user=creed action=copy file=/design/pitch/pitch-271.dwg to=usb
2026-10-21 20:22 user=creed action=copy file=/design/blade/blade-380.dwg to=usb
2026-10-21 20:36 user=creed action=copy file=/design/shaft/mould-210.dwg to=usb
2026-10-21 20:43 user=creed action=copy file=/design/shaft/ring-784.dwg to=usb
2026-10-21 20:47 user=creed action=copy file=/design/casting/hull-485.dwg to=usb
2026-10-21 20:47 user=creed action=copy file=/design/casting/ring-645.dwg to=usb
2026-10-21 21:05 user=creed action=copy file=/design/hub/casting-714.dwg to=usb
2026-10-21 21:59 user=creed action=copy file=/design/shaft/pitch-391.dwg to=usb
2026-10-22 11:27 user=creed action=copy file=/design/pitch/ring-888.dwg to=server
2026-10-22 13:29 user=creed action=copy file=/design/pitch/hull-229.dwg to=server
2026-10-22 15:36 user=mwells action=copy file=/design/mould/hub-947.dwg to=usb
2026-10-22 16:52 user=jhunt action=copy file=/design/shaft/blade-767.dwg to=usb
2026-10-22 18:01 user=creed action=copy file=/design/ring/mould-475.dwg to=usb
2026-10-22 18:06 user=creed action=copy file=/design/mould/mould-366.dwg to=usb
2026-10-22 18:18 user=creed action=copy file=/design/ring/casting-269.dwg to=usb
2026-10-22 18:44 user=creed action=copy file=/design/hub/shaft-206.dwg to=usb
2026-10-22 18:55 user=creed action=copy file=/design/ring/casting-252.dwg to=usb
2026-10-22 19:10 user=creed action=copy file=/design/hub/mould-430.dwg to=usb
2026-10-22 19:20 user=creed action=copy file=/design/shaft/mould-176.dwg to=usb
2026-10-22 19:44 user=creed action=copy file=/design/hub/pitch-190.dwg to=usb
2026-10-22 19:51 user=creed action=copy file=/design/hull/casting-812.dwg to=usb
2026-10-22 20:06 user=creed action=copy file=/design/casting/shaft-545.dwg to=usb
2026-10-22 20:47 user=creed action=copy file=/design/casting/mould-355.dwg to=usb
2026-10-22 20:58 user=creed action=copy file=/design/casting/shaft-242.dwg to=usb
2026-10-22 21:49 user=creed action=copy file=/design/shaft/hull-129.dwg to=usb
2026-10-22 21:51 user=creed action=copy file=/design/hub/blade-342.dwg to=usb
2026-10-23 08:18 user=creed action=copy file=/design/mould/blade-859.dwg to=server
2026-10-23 14:23 user=creed action=copy file=/design/pitch/mould-969.dwg to=server
2026-10-23 18:07 user=creed action=copy file=/design/casting/blade-619.dwg to=usb
2026-10-23 18:18 user=creed action=copy file=/design/hub/pitch-505.dwg to=usb
2026-10-23 18:20 user=creed action=copy file=/design/pitch/hub-967.dwg to=usb
2026-10-23 18:36 user=creed action=copy file=/design/pitch/hull-588.dwg to=usb
2026-10-23 18:39 user=creed action=copy file=/design/mould/hub-449.dwg to=usb
2026-10-23 18:39 user=creed action=copy file=/design/ring/shaft-146.dwg to=usb
2026-10-23 18:52 user=creed action=copy file=/design/ring/pitch-594.dwg to=usb
2026-10-23 19:07 user=creed action=copy file=/design/casting/shaft-267.dwg to=usb
2026-10-23 19:15 user=creed action=copy file=/design/ring/casting-640.dwg to=usb
2026-10-23 19:34 user=creed action=copy file=/design/mould/ring-232.dwg to=usb
2026-10-23 19:53 user=creed action=copy file=/design/hub/mould-114.dwg to=usb
2026-10-23 20:10 user=creed action=copy file=/design/shaft/ring-220.dwg to=usb
2026-10-23 20:29 user=creed action=copy file=/design/mould/hub-615.dwg to=usb
2026-10-23 20:29 user=creed action=copy file=/design/shaft/blade-675.dwg to=usb
2026-10-23 20:40 user=creed action=copy file=/design/shaft/hub-370.dwg to=usb
2026-10-23 20:53 user=creed action=copy file=/design/hub/pitch-694.dwg to=usb
2026-10-23 21:02 user=creed action=copy file=/design/ring/blade-792.dwg to=usb
2026-10-23 21:26 user=creed action=copy file=/design/hub/pitch-959.dwg to=usb
2026-10-23 21:55 user=creed action=copy file=/design/ring/hub-576.dwg to=usb
2026-10-24 09:15 user=mwells action=copy file=/design/ring/blade-216.dwg to=server
2026-10-26 10:10 user=mwells action=copy file=/design/pitch/shaft-936.dwg to=server
2026-10-26 11:08 user=mwells action=copy file=/design/blade/shaft-690.dwg to=server
2026-10-26 18:09 user=creed action=copy file=/design/mould/casting-108.dwg to=usb
2026-10-26 18:09 user=creed action=copy file=/design/shaft/ring-954.dwg to=usb
2026-10-26 18:14 user=creed action=copy file=/design/casting/ring-133.dwg to=usb
2026-10-26 18:46 user=creed action=copy file=/design/shaft/blade-509.dwg to=usb
2026-10-26 19:09 user=creed action=copy file=/design/ring/hull-437.dwg to=usb
2026-10-26 19:28 user=creed action=copy file=/design/hub/hub-909.dwg to=usb
2026-10-26 19:30 user=creed action=copy file=/design/hub/pitch-820.dwg to=usb
2026-10-26 19:48 user=creed action=copy file=/design/casting/casting-996.dwg to=usb
2026-10-26 20:02 user=creed action=copy file=/design/shaft/pitch-847.dwg to=usb
2026-10-26 20:24 user=creed action=copy file=/design/casting/hull-987.dwg to=usb
2026-10-26 20:28 user=creed action=copy file=/design/ring/mould-769.dwg to=usb
2026-10-26 20:39 user=creed action=copy file=/design/shaft/shaft-526.dwg to=usb
2026-10-26 21:33 user=creed action=copy file=/design/shaft/shaft-304.dwg to=usb
2026-10-26 21:46 user=creed action=copy file=/design/pitch/casting-747.dwg to=usb
2026-10-26 21:52 user=creed action=copy file=/design/hull/mould-370.dwg to=usb
2026-10-27 10:16 user=mwells action=copy file=/design/mould/casting-882.dwg to=server
2026-10-27 10:24 user=mwells action=copy file=/design/blade/ring-607.dwg to=server
2026-10-27 12:05 user=creed action=copy file=/design/shaft/hull-564.dwg to=server
2026-10-27 18:05 user=creed action=copy file=/design/casting/casting-797.dwg to=usb
2026-10-27 18:12 user=creed action=copy file=/design/shaft/ring-253.dwg to=usb
2026-10-27 18:17 user=creed action=copy file=/design/hull/ring-373.dwg to=usb
2026-10-27 18:29 user=creed action=copy file=/design/ring/mould-788.dwg to=usb
2026-10-27 18:38 user=creed action=copy file=/design/pitch/mould-937.dwg to=usb
2026-10-27 18:50 user=creed action=copy file=/design/hull/hull-988.dwg to=usb
2026-10-27 18:51 user=creed action=copy file=/design/mould/blade-916.dwg to=usb
2026-10-27 19:05 user=creed action=copy file=/design/shaft/hub-729.dwg to=usb
2026-10-27 19:08 user=creed action=copy file=/design/blade/pitch-433.dwg to=usb
2026-10-27 19:12 user=creed action=copy file=/design/shaft/blade-626.dwg to=usb
2026-10-27 19:15 user=creed action=copy file=/design/blade/casting-919.dwg to=usb
2026-10-27 19:16 user=creed action=copy file=/design/mould/casting-992.dwg to=usb
2026-10-27 19:26 user=creed action=copy file=/design/shaft/ring-465.dwg to=usb
2026-10-27 19:42 user=creed action=copy file=/design/hull/hub-536.dwg to=usb
2026-10-27 19:51 user=creed action=copy file=/design/ring/shaft-717.dwg to=usb
2026-10-27 19:52 user=creed action=copy file=/design/casting/hub-189.dwg to=usb
2026-10-27 20:06 user=creed action=copy file=/design/casting/shaft-957.dwg to=usb
2026-10-27 20:26 user=creed action=copy file=/design/hub/mould-235.dwg to=usb
2026-10-27 20:36 user=creed action=copy file=/design/shaft/ring-687.dwg to=usb
2026-10-27 20:50 user=creed action=copy file=/design/blade/pitch-778.dwg to=usb
2026-10-27 20:52 user=creed action=copy file=/design/casting/blade-700.dwg to=usb
2026-10-27 20:53 user=creed action=copy file=/design/casting/hub-946.dwg to=usb
2026-10-27 20:53 user=creed action=copy file=/design/hub/shaft-417.dwg to=usb
2026-10-27 21:08 user=creed action=copy file=/design/hull/hull-940.dwg to=usb
2026-10-27 21:19 user=creed action=copy file=/design/ring/blade-331.dwg to=usb
2026-10-27 21:25 user=creed action=copy file=/design/hull/ring-212.dwg to=usb
2026-10-27 21:29 user=creed action=copy file=/design/hub/shaft-636.dwg to=usb
2026-10-27 21:53 user=creed action=copy file=/design/hub/pitch-146.dwg to=usb
2026-10-27 21:57 user=creed action=copy file=/design/mould/mould-256.dwg to=usb
2026-10-28 18:14 user=creed action=copy file=/design/hub/hub-194.dwg to=usb
2026-10-28 18:22 user=creed action=copy file=/design/blade/blade-595.dwg to=usb
2026-10-28 18:22 user=creed action=copy file=/design/hull/hull-619.dwg to=usb
2026-10-28 18:41 user=creed action=copy file=/design/hub/hub-379.dwg to=usb
2026-10-28 18:43 user=creed action=copy file=/design/shaft/hub-870.dwg to=usb
2026-10-28 18:45 user=creed action=copy file=/design/hub/hub-138.dwg to=usb
2026-10-28 18:53 user=creed action=copy file=/design/shaft/pitch-848.dwg to=usb
2026-10-28 19:04 user=creed action=copy file=/design/shaft/blade-958.dwg to=usb
2026-10-28 19:19 user=creed action=copy file=/design/hub/hub-158.dwg to=usb
2026-10-28 19:23 user=creed action=copy file=/design/hub/hub-258.dwg to=usb
2026-10-28 19:26 user=creed action=copy file=/design/casting/shaft-531.dwg to=usb
2026-10-28 19:26 user=creed action=copy file=/design/ring/shaft-762.dwg to=usb
2026-10-28 19:27 user=creed action=copy file=/design/casting/pitch-253.dwg to=usb
2026-10-28 19:28 user=creed action=copy file=/design/pitch/ring-147.dwg to=usb
2026-10-28 19:30 user=creed action=copy file=/design/blade/casting-981.dwg to=usb
2026-10-28 19:31 user=creed action=copy file=/design/casting/pitch-600.dwg to=usb
2026-10-28 19:33 user=creed action=copy file=/design/blade/casting-565.dwg to=usb
2026-10-28 19:50 user=creed action=copy file=/design/shaft/hub-930.dwg to=usb
2026-10-28 20:10 user=creed action=copy file=/design/blade/mould-491.dwg to=usb
2026-10-28 20:31 user=creed action=copy file=/design/hub/hull-982.dwg to=usb
2026-10-28 20:51 user=creed action=copy file=/design/hub/hull-862.dwg to=usb
2026-10-28 20:54 user=creed action=copy file=/design/hub/shaft-915.dwg to=usb
2026-10-28 21:34 user=creed action=copy file=/design/blade/ring-966.dwg to=usb
2026-10-28 21:45 user=creed action=copy file=/design/pitch/shaft-735.dwg to=usb
2026-10-28 21:57 user=creed action=copy file=/design/ring/pitch-620.dwg to=usb
2026-10-29 09:07 user=jhunt action=copy file=/design/shaft/shaft-277.dwg to=server
2026-10-29 09:10 user=jhunt action=copy file=/design/ring/pitch-210.dwg to=usb
2026-10-29 18:06 user=creed action=copy file=/design/blade/shaft-669.dwg to=usb
2026-10-29 18:06 user=creed action=copy file=/design/pitch/hull-449.dwg to=usb
2026-10-29 18:11 user=creed action=copy file=/design/mould/hub-344.dwg to=usb
2026-10-29 18:12 user=creed action=copy file=/design/hub/hub-783.dwg to=usb
2026-10-29 18:12 user=creed action=copy file=/design/mould/hub-745.dwg to=usb
2026-10-29 18:18 user=creed action=copy file=/design/pitch/blade-917.dwg to=usb
2026-10-29 18:24 user=creed action=copy file=/design/blade/hub-565.dwg to=usb
2026-10-29 18:24 user=creed action=copy file=/design/hub/mould-779.dwg to=usb
2026-10-29 18:25 user=creed action=copy file=/design/casting/pitch-767.dwg to=usb
2026-10-29 18:29 user=creed action=copy file=/design/casting/hub-230.dwg to=usb
2026-10-29 18:32 user=creed action=copy file=/design/hub/hull-588.dwg to=usb
2026-10-29 18:40 user=creed action=copy file=/design/ring/pitch-931.dwg to=usb
2026-10-29 18:42 user=creed action=copy file=/design/hull/casting-101.dwg to=usb
2026-10-29 18:48 user=creed action=copy file=/design/blade/casting-757.dwg to=usb
2026-10-29 18:55 user=creed action=copy file=/design/hub/hull-707.dwg to=usb
2026-10-29 19:06 user=creed action=copy file=/design/pitch/blade-859.dwg to=usb
2026-10-29 19:07 user=creed action=copy file=/design/hull/shaft-406.dwg to=usb
2026-10-29 19:16 user=creed action=copy file=/design/shaft/pitch-415.dwg to=usb
2026-10-29 19:17 user=creed action=copy file=/design/pitch/pitch-656.dwg to=usb
2026-10-29 19:19 user=creed action=copy file=/design/casting/shaft-296.dwg to=usb
2026-10-29 19:19 user=creed action=copy file=/design/hull/mould-695.dwg to=usb
2026-10-29 19:22 user=creed action=copy file=/design/mould/hull-996.dwg to=usb
2026-10-29 19:27 user=creed action=copy file=/design/casting/mould-410.dwg to=usb
2026-10-29 19:28 user=creed action=copy file=/design/mould/blade-710.dwg to=usb
2026-10-29 19:31 user=creed action=copy file=/design/blade/hub-261.dwg to=usb
2026-10-29 19:36 user=creed action=copy file=/design/casting/mould-978.dwg to=usb
2026-10-29 19:48 user=creed action=copy file=/design/hub/casting-761.dwg to=usb
2026-10-29 19:50 user=creed action=copy file=/design/hub/casting-663.dwg to=usb
2026-10-29 19:54 user=creed action=copy file=/design/mould/hull-361.dwg to=usb
2026-10-29 19:55 user=creed action=copy file=/design/hub/mould-525.dwg to=usb
2026-10-29 20:01 user=creed action=copy file=/design/hub/pitch-323.dwg to=usb
2026-10-29 20:05 user=creed action=copy file=/design/shaft/hub-749.dwg to=usb
2026-10-29 20:39 user=creed action=copy file=/design/ring/hub-353.dwg to=usb
2026-10-29 20:40 user=creed action=copy file=/design/pitch/pitch-118.dwg to=usb
2026-10-29 20:41 user=creed action=copy file=/design/shaft/mould-116.dwg to=usb
2026-10-29 20:43 user=creed action=copy file=/design/casting/ring-348.dwg to=usb
2026-10-29 20:55 user=creed action=copy file=/design/pitch/hub-771.dwg to=usb
2026-10-29 20:59 user=creed action=copy file=/design/mould/pitch-197.dwg to=usb
2026-10-29 21:04 user=creed action=copy file=/design/casting/pitch-949.dwg to=usb
2026-10-29 21:20 user=creed action=copy file=/design/ring/blade-278.dwg to=usb
2026-10-29 21:23 user=creed action=copy file=/design/ring/hull-567.dwg to=usb
2026-10-29 21:36 user=creed action=copy file=/design/casting/blade-385.dwg to=usb
2026-10-29 21:38 user=creed action=copy file=/design/ring/casting-606.dwg to=usb
2026-10-29 21:42 user=creed action=copy file=/design/casting/hub-315.dwg to=usb
2026-10-29 21:42 user=creed action=copy file=/design/pitch/pitch-519.dwg to=usb
2026-10-29 21:55 user=creed action=copy file=/design/hub/hull-573.dwg to=usb
2026-10-29 21:56 user=creed action=copy file=/design/casting/ring-819.dwg to=usb
2026-10-30 10:30 user=creed action=copy file=/design/blade/pitch-621.dwg to=server
2026-10-30 16:21 user=jhunt action=copy file=/design/ring/shaft-681.dwg to=server
2026-10-30 16:34 user=creed action=copy file=/design/mould/ring-249.dwg to=server
`,age:12},{path:"/home/learner/evidence/sector.csv",content:`month,country,actor,what,cost_gbp
2025-01,Norway,criminals,stolen passwords,48300
2025-01,UK,criminals,ransomware,27000
2025-01,UK,criminals,false invoice,12300
2025-01,UK,criminals,stolen passwords,79900
2025-01,Ireland,criminals,ransomware,76300
2025-02,UK,criminals,stolen passwords,72500
2025-02,Netherlands,criminals,stolen passwords,32400
2025-02,Norway,criminals,false invoice,59800
2025-02,Norway,insider by mistake,wrong recipient,1100
2025-02,UK,insider by mistake,lost laptop,26900
2025-03,Netherlands,criminals,ransomware,16100
2025-03,Netherlands,insider on purpose,copied data,28400
2025-03,Netherlands,insider by mistake,open folder,36000
2025-03,Norway,criminals,false invoice,69400
2025-03,Norway,insider by mistake,deleted by accident,9700
2025-04,UK,criminals,false invoice,67800
2025-04,Ireland,state,espionage,65600
2025-04,Netherlands,criminals,stolen passwords,34100
2025-04,Ireland,state,espionage,87000
2025-04,Ireland,criminals,stolen passwords,29800
2025-05,Norway,criminals,false invoice,67400
2025-05,UK,insider on purpose,copied data,77200
2025-05,Ireland,criminals,ransomware,63000
2025-05,UK,insider by mistake,wrong recipient,47600
2025-05,Netherlands,insider by mistake,deleted by accident,37800
2025-06,Norway,criminals,false invoice,66600
2025-06,Netherlands,criminals,ransomware,10200
2025-06,UK,activists,website changed,78100
2025-06,Netherlands,criminals,false invoice,64200
2025-06,Norway,activists,website down,49800
2025-07,Netherlands,insider by mistake,lost laptop,80700
2025-07,Norway,criminals,ransomware,47200
2025-07,Ireland,criminals,stolen passwords,31600
2025-07,Netherlands,competitor,copied offers,42400
2025-07,Norway,insider by mistake,lost laptop,41700
2025-08,UK,criminals,stolen passwords,64600
2025-08,Norway,activists,website changed,63200
2025-08,UK,criminals,stolen passwords,66300
2025-08,UK,criminals,ransomware,72700
2025-08,UK,insider by mistake,wrong recipient,2700
2025-09,Ireland,criminals,ransomware,68100
2025-09,UK,insider by mistake,wrong recipient,4900
2025-09,UK,insider by mistake,lost laptop,89800
2025-09,UK,insider on purpose,copied data,74100
2025-09,Norway,insider by mistake,wrong recipient,12400
2025-10,Norway,criminals,stolen passwords,12400
2025-10,Ireland,criminals,ransomware,82200
2025-10,Norway,criminals,ransomware,34000
2025-10,Ireland,activists,website changed,64900
2025-10,UK,insider by mistake,lost laptop,15900
2025-11,Netherlands,insider on purpose,copied data,49900
2025-11,UK,criminals,false invoice,49500
2025-11,UK,insider by mistake,wrong recipient,43000
2025-11,Ireland,insider by mistake,deleted by accident,88400
2025-11,UK,state,espionage,84700
2025-12,Netherlands,activists,website down,29100
2025-12,Ireland,insider by mistake,deleted by accident,59100
2025-12,Ireland,criminals,false invoice,30500
2025-12,UK,insider by mistake,wrong recipient,49600
2025-12,Norway,activists,website changed,78100
`,age:20}],risk:{dossier:{items:[{id:"bakery",name:"The bakery that stood still",sub:"October. 40 people, 12 shops, no bread",tabs:[{t:"What happened",kind:"text",body:"At four in the morning no oven started. Every file on the server had the ending `.locked`. The backup disk was connected to the server, so it was locked as well.\n\nIn each folder there was a file called READ_ME.txt.\n\nThe bakery had a computer that could be reached from the internet with remote desktop. Its password was `Bakery2024`."},{t:"The note",kind:"log",body:`YOUR FILES ARE ENCRYPTED.
We also have copies of your contracts and of your staff files.

This is only business. You pay, and we give you the key.
Price:  9,000 pounds until Friday, 18,000 after that.
On our page you can test two files for free. Our support answers in 24 hours.

If you do not pay, we publish.`},{t:"Other victims",kind:"text",body:"In the same week the same note was found at a dentist, a school, a garage and a company that rents out tents. They have nothing in common, except one thing: all of them had an open remote desktop with a weak password."}],ask:[{id:"who",label:"Who was it?",options:["Criminals who want money","A state or people it pays","Activists","A beginner with tools of others","An insider, on purpose","An insider, by mistake","A competitor"],want:["Criminals who want money"],yes:"They have prices, deadlines and even a support desk. It is a business.",no:{any:"What does the note talk about, from the first line to the last?"}},{id:"why",label:"What did they want?",options:["Money","Secrets","Attention for an idea","Fun and fame","Revenge","An advantage in business","Nothing"],want:["Money"],no:"The note says it in the second sentence."},{id:"aim",label:"Why this victim?",options:["The door was open, anybody would do","It had to be exactly this one"],want:["The door was open, anybody would do"],yes:"A dentist, a school, tents. They took whoever was easy.",no:"Compare the other victims. What do they have in common?"}]},{id:"shipyard",name:"The very quiet guest",sub:"March to November. A shipyard with a new engine",tabs:[{t:"What happened",kind:"text",body:`A shipyard develops an engine that needs a third less fuel. In November somebody notices sign-ins of an engineer who was in hospital at that time.

The stranger had been inside for eight months. Nothing was broken, nothing was encrypted, nobody asked for money. He read the mails of the engine team, only of this team, and every two weeks he copied the newest drawings.`},{t:"The tools",kind:"text",body:`The programs were written for this shipyard: its server names stand in the code. They worked only on weekdays, between 01:00 and 09:00 our time. When a cleaning tool found one of them, a different one appeared two days later.

The first mail to the engineer was perfect. It answered a question that he had asked at a conference.`},{t:"The experts",kind:"text",body:`"Months of patience, a team of several people, their own tools, and no attempt to earn money with it. This costs far more than it could bring on a black market. Somebody wanted to know, not to sell."

They also say: "Who it was exactly, we can only suspect. Traces can be laid on purpose."`}],ask:[{id:"who",label:"Who was it?",options:["Criminals who want money","A state or people it pays","Activists","A beginner with tools of others","An insider, on purpose","An insider, by mistake","A competitor"],want:["A state or people it pays"],yes:"Patience, money, own tools and an interest in technology: this is the typical picture. Experts call such a group an APT, an advanced persistent threat.",no:{"Criminals who want money":"Eight months of work, and nobody asked for a single pound?","A competitor":"Possible in theory. But a team with its own tools for eight months costs more than most companies can pay, and look at the second page.",any:"Look at the time, the tools and the money that this needed."}},{id:"why",label:"What did they want?",options:["Money","Secrets","Attention for an idea","Fun and fame","Revenge","An advantage in business","Nothing"],want:["Secrets"],no:"What did he copy, every two weeks?"},{id:"aim",label:"Why this victim?",options:["The door was open, anybody would do","It had to be exactly this one"],want:["It had to be exactly this one"],yes:"Only the engine team, with tools made for this shipyard.",no:"His programs contain the names of the servers of this shipyard."}]},{id:"ferry",name:"The banner on the ferry",sub:"June. A ferry company and its website",tabs:[{t:"What happened",kind:"text",body:`On World Oceans Day the website of a ferry company shows a dead seagull instead of the timetable. At the same time so many requests arrive that the booking page breaks down.

After six hours everything is over. No data was copied. The timetable was changed back in ten minutes.`},{t:"The page",kind:"log",body:`YOUR SHIPS BURN THE DIRTIEST OIL OF THE COAST.

We do not want your money. We want you to stop.
Tell everybody. Today at noon: come to the harbour.

                                  the Grey Gull Collective`},{t:"Newspaper",kind:"text",body:`"A group that calls itself Grey Gull Collective has announced the action on its channel two days before. 'We asked for a talk for three years', writes a member. The company says that it takes the subject seriously. The police are investigating."`}],ask:[{id:"who",label:"Who was it?",options:["Criminals who want money","A state or people it pays","Activists","A beginner with tools of others","An insider, on purpose","An insider, by mistake","A competitor"],want:["Activists"],yes:"People who attack computers for a political or social goal are called hacktivists.",no:"They signed their work, and they invited the press."},{id:"why",label:"What did they want?",options:["Money","Secrets","Attention for an idea","Fun and fame","Revenge","An advantage in business","Nothing"],want:["Attention for an idea"],no:"They write what they do not want, and what they want."},{id:"aim",label:"Why this victim?",options:["The door was open, anybody would do","It had to be exactly this one"],want:["It had to be exactly this one"],yes:"The oil of these ships was the reason.",no:"Would the same page make sense on the website of a dentist?"}]},{id:"museum",name:"The proud visitor",sub:"August, school holidays. A small museum",tabs:[{t:"What happened",kind:"text",body:"The website of a museum shows a dancing skeleton and the words `0wned by sp00nkid`. The page was made with an old content system, and the hole in it had been known for two years.\n\nNothing else was touched, although the visitor had full rights for two days. The ticket sales were on the same server."},{t:"Log",kind:"log",body:`203.0.113.201 "GET /wp-login HTTP/1.1"        404 "EasyPwn 1.2 (free edition)"
203.0.113.201 "GET /joomla HTTP/1.1"          404 "EasyPwn 1.2 (free edition)"
203.0.113.201 "GET /iis/default.asp HTTP/1.1" 404 "EasyPwn 1.2 (free edition)"
203.0.113.201 "GET /gallery/admin HTTP/1.1"   200 "EasyPwn 1.2 (free edition)"
... 2,140 more lines of the same kind in nine minutes`},{t:"Chat",kind:"log",body:`sp00nkid   guys look!!! i hacked a MUSEUM
maxx0r     how
sp00nkid   dunno there is this tool you click start
sp00nkid   screenshot for the wall of fame plz
maxx0r     delete that, you used your home wifi??
sp00nkid   whats wrong with home wifi`}],ask:[{id:"who",label:"Who was it?",options:["Criminals who want money","A state or people it pays","Activists","A beginner with tools of others","An insider, on purpose","An insider, by mistake","A competitor"],want:["A beginner with tools of others"],yes:"Such people are often called script kiddies. They are not harmless: the tool works for them as well as for others, and many do not know what they break.",no:"Read the third line of the chat. How much does he understand?"},{id:"why",label:"What did they want?",options:["Money","Secrets","Attention for an idea","Fun and fame","Revenge","An advantage in business","Nothing"],want:["Fun and fame"],no:"He had full rights for two days, beside the ticket sales. And what did he ask for in the chat?"},{id:"aim",label:"Why this victim?",options:["The door was open, anybody would do","It had to be exactly this one"],want:["The door was open, anybody would do"],yes:"The tool knocked at doors that a museum does not even have.",no:"Look at the log. The tool tries things that do not fit this site at all."}]},{id:"workshop",name:"The last week of Craig Reed",sub:"October. A workshop for ship propellers",tabs:[{t:"What happened",kind:"text",body:`Craig Reed, designer, eleven years in the company, did not become head of the department. He gave notice on 19 October. His last day was 30 October.

In December a new company offers propellers that look very familiar. And on 2 November somebody had deleted the folder with all current offers, at 22:40, with the account of Craig Reed. Nobody had closed it.`},{t:"Colleagues",kind:"text",body:`"He said: they will see what they have lost."

"He was always in the office until late in the last week. I thought he was finishing his work."`},{t:"Personnel",kind:"table",head:["Day","Entry"],rows:[["12 October","The post goes to another person"],["19 October","Notice from Craig Reed"],["30 October","Last day. Key and laptop returned"],["11 November","Account closed (reminder from IT)"]]}],ask:[{id:"who",label:"Who was it?",options:["Criminals who want money","A state or people it pays","Activists","A beginner with tools of others","An insider, on purpose","An insider, by mistake","A competitor"],want:["An insider, on purpose"],yes:"He had a key, he knew what was valuable, and nobody was surprised to see him. That makes insiders so difficult.",no:{"A competitor":"He became one later. But what was he when he copied the drawings?",any:"Whose account was it, and how did he get in?"}},{id:"why",label:"What did they want?",options:["Money","Secrets","Attention for an idea","Fun and fame","Revenge","An advantage in business","Nothing"],want:["Revenge","An advantage in business"],yes:"Both are here: the drawings for his new company, and the deleted folder for his anger.",no:"Think of the 12th of October, and of December."},{id:"aim",label:"Why this victim?",options:["The door was open, anybody would do","It had to be exactly this one"],want:["It had to be exactly this one"],no:"It was his own company for eleven years."}]},{id:"office",name:"The wrong Peter",sub:"May. An office for tax advice",tabs:[{t:"What happened",kind:"text",body:`A file with the salaries of 260 people arrives in the mailbox of a stranger. He calls the office, is very friendly, and deletes it.

The file was sent by the office itself, from the account of an experienced colleague.`},{t:"The colleague",kind:"text",body:'"I typed `Peter`, and the mail program filled in the rest, as always. It was the wrong Peter. I noticed it in the same second, and there is no way to get it back.\n\nI reported it at once. I feel terrible."'},{t:"Statistics",kind:"text",body:"It was the ninth mail to a wrong address in this office this year. The other eight contained nothing important, so nobody wrote them down."}],ask:[{id:"who",label:"Who was it?",options:["Criminals who want money","A state or people it pays","Activists","A beginner with tools of others","An insider, on purpose","An insider, by mistake","A competitor"],want:["An insider, by mistake"],yes:"No attacker at all. Mistakes of honest people belong to the most frequent causes of incidents.",no:"Was there an attacker?"},{id:"why",label:"What did they want?",options:["Money","Secrets","Attention for an idea","Fun and fame","Revenge","An advantage in business","Nothing"],want:["Nothing"],no:"Did she want this to happen?"},{id:"aim",label:"Why this victim?",options:["The door was open, anybody would do","It had to be exactly this one"],want:["The door was open, anybody would do"],yes:"It can happen in every office, on every day.",no:"The mail program chose the address, not she."}]},{id:"tender",name:"The offer that was always one pound cheaper",sub:"All year. Two companies that rent out cranes",tabs:[{t:"What happened",kind:"text",body:`Five times in one year, company A lost an order to company B, always by a few pounds. In the end A wrote a wrong price into one offer, on purpose, and showed it to nobody. B was cheaper than the wrong price.

The offers were in a folder in the cloud. A shared link from 2022 still worked, for everybody who had it.`},{t:"Access list",kind:"table",head:["Day","Address","File"],rows:[["3 February","192.0.2.80","offer-harbour-east.pdf"],["20 April","192.0.2.80","offer-lock-gate.pdf"],["8 June","192.0.2.80","offer-wind-farm.pdf"],["2 September","192.0.2.80","offer-bridge.pdf"],["14 November","192.0.2.80","offer-test-price.pdf"]]},{t:"Address",kind:"text",body:`192.0.2.80 belongs to the office of company B, says the provider in court.

The link was sent to a salesman of A in 2022. He works for B since January.`}],ask:[{id:"who",label:"Who was it?",options:["Criminals who want money","A state or people it pays","Activists","A beginner with tools of others","An insider, on purpose","An insider, by mistake","A competitor"],want:["A competitor"],yes:"No hacking was needed. An old link was enough.",no:{"An insider, on purpose":"The salesman had left already. Who opened the offers, and for whom?",any:"To whom does the address belong?"}},{id:"why",label:"What did they want?",options:["Money","Secrets","Attention for an idea","Fun and fame","Revenge","An advantage in business","Nothing"],want:["An advantage in business"],no:"What did they do with the prices?"},{id:"aim",label:"Why this victim?",options:["The door was open, anybody would do","It had to be exactly this one"],want:["It had to be exactly this one"],no:"Would the offers of a bakery help them?"}]},{id:"us",name:"And who comes to Harbourline?",sub:"Our own company, next year",tabs:[{t:"What we are",kind:"text",body:`Harbourline has 14 people and four berths. We have customer data, contracts and cranes, and no secret inventions. Our customers are not political, and neither are we.

We have a website, a portal, an office network and mail. Three people left the company in the last two years.`},{t:"Our numbers",kind:"text",body:"The file `~/evidence/sector.csv` lists 60 incidents at companies like ours. Look there first: which kind of actor is in most lines?"}],ask:[{id:"who",label:"Whom should we expect first?",options:["Criminals who want money","A state or people it pays","Activists","A beginner with tools of others","An insider, on purpose","An insider, by mistake","A competitor"],want:["Criminals who want money"],yes:"Not because we are special, but because everybody is on their list.",no:"Count the actors in the file sector.csv."},{id:"next",label:"And who comes second?",options:["Criminals who want money","A state or people it pays","Activists","A beginner with tools of others","An insider, on purpose","An insider, by mistake","A competitor"],want:["An insider, by mistake"],yes:"Nobody likes to hear it, but it is us.",no:"Look at the second number in your list."},{id:"first",label:"What do we do first?",options:["Close easy doors: updates, strong sign-in, backups that are not connected","Buy a system against foreign secret services","Forbid all mail to the outside","Nothing, we are too small"],want:["Close easy doors: updates, strong sign-in, backups that are not connected"],yes:"Whoever takes the easy victims goes on to the next house.",no:"Think of the bakery. What would have saved it?"}]}]}}},checks:[{id:"bakery",title:"Open **Case Files** and solve the first case, the bakery: who, why, and why this victim",type:"simulated_state",condition:"case.bakery == ok",see:{t:"The people behind the threat",id:"s-the-people-behind-the-threat"},near:[{k:"if",cond:"case.bakery.aim ~ /exactly/",html:"A dentist, a school, tents. Was the bakery really chosen?"}],hints:["Read the pages <code>The note</code> and <code>Other victims</code>.","They have a price, a deadline and a support desk. And the other victims have nothing in common.","<code>Criminals who want money</code>, <code>Money</code>, and <code>The door was open, anybody would do</code>."],learnHtml:"Every case has some pages and three questions below them. Read all pages first. Then choose, and the file tells you whether the evidence supports it. Do not guess from the title: look at what they asked for, and at who else was hit.",answer:{steps:["<code>Criminals who want money</code>, <code>Money</code>, and <code>The door was open, anybody would do</code>."]},titleHtml:"Open <strong>Case Files</strong> and solve the first case, the bakery: who, why, and why this victim"},{id:"spread",title:"Was the bakery chosen? How many different addresses did `198.51.100.140` try in that night?",detail:"`~/evidence/bakery/firewall.log`. The address after the arrow is the target",type:"answer_submitted",prompt:"Number",accept:["64"],see:{t:"Traces in logs",id:"s-traces-in-logs"},near:[{k:"ans",v:"1",html:"Then the bakery would have been chosen. Look at the addresses behind the arrow."},{k:"cmd",re:"sort -u.*firewall.*wc|wc -l",fl:"",html:"If the number is larger than 64, you count tries and not addresses. Use <code>cut -d: -f1</code> and <code>sort -u</code>."}],hints:["Choose the lines of this source: <code>grep &#39;TCP 198.51.100.140:&#39; ~/evidence/bakery/firewall.log</code>","The target is field 6 for awk. Cut off the port, sort, and count each address only once.","<code>grep &#39;TCP 198.51.100.140:&#39; ~/evidence/bakery/firewall.log | awk &#39;{print $6}&#39; | cut -d: -f1 | sort -u | wc -l</code> gives <strong>64</strong>."],learnHtml:"Here is the proof. The internet provider of the bakery has kept the log of that night. The attacker came from <code>198.51.100.140</code>. If he only tried the bakery, he chose it. If he tried the whole street, he did not.",answer:{v:"64"},titleHtml:"Was the bakery chosen? How many different addresses did <code>198.51.100.140</code> try in that night?",detailHtml:"<code>~/evidence/bakery/firewall.log</code>. The address after the arrow is the target"},{id:"shipyard",title:"Solve the case of the shipyard",type:"simulated_state",condition:"case.shipyard == ok",see:{t:"What to look at",id:"s-what-to-look-at"},near:[],hints:["Read <code>The tools</code> and <code>The experts</code>.","No money was asked, the programs were written for this shipyard, and he copied drawings.","<code>A state or people it pays</code>, <code>Secrets</code>, and <code>It had to be exactly this one</code>."],learnHtml:"This is the opposite of the bakery in every respect. Nothing was broken, and nobody asked for anything. Think about what it costs to have several people work on one single victim for eight months, and who can afford that.",answer:{steps:["<code>A state or people it pays</code>, <code>Secrets</code>, and <code>It had to be exactly this one</code>."]},titleHtml:"Solve the case of the shipyard"},{id:"since",title:"The engineer always signs in from `192.0.2.14`. On which day did the stranger come for the first time?",detail:"`~/evidence/shipyard/vpn.log`",type:"answer_submitted",prompt:"2026-..-..",accept:["2026-03-10","10 march","10 march 2026","march 10"],see:{t:"Traces in logs",id:"s-traces-in-logs"},near:[{k:"ans",v:"2026-01-05",html:"On this day it was the engineer himself, from 192.0.2.14."},{k:"prog",name:"grep"}],hints:["<code>grep -v</code> shows the lines that do <strong>not</strong> contain something.","<code>grep -v 192.0.2.14 ~/evidence/shipyard/vpn.log | head -3</code>","The first sign-in from 198.51.100.66 was on <strong>2026-03-10</strong>."],learnHtml:"The account belonged to the engineer T. Mills. He always works from the same address. So every line with another one is the stranger. Finding the first day matters: everything that happened after it must be checked.",answer:{v:"2026-03-10"},titleHtml:"The engineer always signs in from <code>192.0.2.14</code>. On which day did the stranger come for the first time?",detailHtml:"<code>~/evidence/shipyard/vpn.log</code>"},{id:"ferry",title:"Solve the case of the ferry",type:"simulated_state",condition:"case.ferry == ok",see:{t:"The people behind the threat",id:"s-the-people-behind-the-threat"},near:[],hints:["Read the text on <code>The page</code>.","They do not want money, they want the ships to change.","<code>Activists</code>, <code>Attention for an idea</code>, and <code>It had to be exactly this one</code>."],learnHtml:"Whoever attacks for money wants to stay unknown. These people did the opposite: they announced it, signed it and called the newspaper. Such actions are often timed for a special day.",answer:{steps:["<code>Activists</code>, <code>Attention for an idea</code>, and <code>It had to be exactly this one</code>."]},titleHtml:"Solve the case of the ferry"},{id:"museum",title:"Solve the case of the museum",type:"simulated_state",condition:"case.museum == ok",see:{t:"The people behind the threat",id:"s-the-people-behind-the-threat"},near:[{k:"if",cond:"case.museum.who ~ /Criminals/",html:"For two days he had full rights beside the ticket sales, and he did not touch them."}],hints:["Read the <code>Chat</code>, and look at what the tool tries in the <code>Log</code>.","He wants a screenshot for the wall of fame. And the tool knocks at doors that do not exist.","<code>A beginner with tools of others</code>, <code>Fun and fame</code>, and <code>The door was open, anybody would do</code>."],learnHtml:"A tool does the work here, and the person in front of it hardly understands it. That does not make him harmless. For the museum it makes no difference who found the old hole first.",answer:{steps:["<code>A beginner with tools of others</code>, <code>Fun and fame</code>, and <code>The door was open, anybody would do</code>."]},titleHtml:"Solve the case of the museum"},{id:"workshop",title:"Solve the case of the workshop",type:"simulated_state",condition:"case.workshop == ok",see:{t:"The people behind the threat",id:"s-the-people-behind-the-threat"},near:[],hints:["Look at the page <code>Personnel</code>, and at what was deleted on 2 November.","He did it on purpose. And the reason is in the words of his colleagues.","<code>An insider, on purpose</code>, <code>Revenge</code> (or <code>An advantage in business</code>), and <code>It had to be exactly this one</code>."],learnHtml:"Nobody broke in here. This person had a key, a password and eleven years of knowledge. Read the dates carefully: between the last day of work and the day on which the account was closed there is a gap.",answer:{steps:["<code>An insider, on purpose</code>, <code>Revenge</code> (or <code>An advantage in business</code>), and <code>It had to be exactly this one</code>."]},titleHtml:"Solve the case of the workshop"},{id:"copied",title:"How many files did `creed` copy to a USB stick in October?",detail:"`~/evidence/workshop/files.log`",type:"answer_submitted",prompt:"Number",accept:["173"],see:{t:"Traces in logs",id:"s-traces-in-logs"},near:[{k:"ans",v:"182",html:"These are the copies to USB of all people. Choose only the lines of creed."},{k:"prog",name:"grep"}],hints:["Each line has <code>user=</code>, <code>action=</code>, <code>file=</code> and <code>to=</code>.","<code>grep user=creed ~/evidence/workshop/files.log</code> shows his lines. Now count only those with <code>to=usb</code>.","<code>grep user=creed ~/evidence/workshop/files.log | grep -c to=usb</code> gives <strong>173</strong>."],learnHtml:"Could somebody have noticed it earlier? Look at October. A designer copies files every day, but usually not to a USB stick, and not in the evening. An unusual amount is a signal that a program can watch for.",answer:{v:"173"},titleHtml:"How many files did <code>creed</code> copy to a USB stick in October?",detailHtml:"<code>~/evidence/workshop/files.log</code>"},{id:"quiet",title:"Solve the last two cases: the tax office and the cranes",type:"simulated_state",condition:"case.office == ok && case.tender == ok",see:{t:"Mistakes count too",id:"s-mistakes-count-too"},near:[{k:"if",cond:"case.office == ok",html:"One is done. Now the cranes: whose address opened the offers?"},{k:"if",cond:"case.tender == ok",html:"One is done. Now the tax office: what did the colleague want?"}],hints:["Tax office: was there an attacker at all?","Cranes: look at the page <code>Address</code>. Who used the prices?","Office: <code>An insider, by mistake</code>, <code>Nothing</code>, <code>The door was open, anybody would do</code>. Cranes: <code>A competitor</code>, <code>An advantage in business</code>, <code>It had to be exactly this one</code>."],learnHtml:"Two cases without any hacking. In one of them, somebody would give a lot to take back a single click. In the other one, somebody used a door that had been open for years, and knew exactly why.",answer:{steps:["Office: <code>An insider, by mistake</code>, <code>Nothing</code>, <code>The door was open, anybody would do</code>.","Cranes: <code>A competitor</code>, <code>An advantage in business</code>, <code>It had to be exactly this one</code>."]},titleHtml:"Solve the last two cases: the tax office and the cranes"},{id:"most",title:"Now for us. Which actor causes the most incidents in `~/evidence/sector.csv`? How many of the 60?",type:"answer_submitted",prompt:"Number",accept:["29"],see:{t:"Who comes to us?",id:"s-who-comes-to-us"},near:[{k:"ans",v:"17",html:"This is the second place: mistakes of the own staff. What is in the first line?"},{k:"prog",name:"cut"}],hints:["The columns are divided by commas: <code>cut -d, -f3</code>.","<code>tail -n +2 ~/evidence/sector.csv | cut -d, -f3 | sort | uniq -c | sort -rn</code>","Criminals are first, with <strong>29</strong> of 60. Mistakes of the own staff follow with 17."],learnHtml:"Fear is a bad adviser: newspapers write about spies, because spies are exciting. Numbers are better. This file has 60 incidents at companies like ours. The third column is the actor.",answer:{v:"29"},titleHtml:"Now for us. Which actor causes the most incidents in <code>~/evidence/sector.csv</code>? How many of the 60?"},{id:"us",title:"Complete the last file: whom does Harbourline have to expect, and what do we do first?",type:"simulated_state",condition:"case.us == ok",see:{t:"Who comes to us?",id:"s-who-comes-to-us"},near:[{k:"if",cond:"case.us.first ~ /too small/",html:"The bakery had 40 people. The program that found it did not ask for the size."}],hints:["Open the last case, <code>And who comes to Harbourline?</code>","The first and the second place are in your list from the last task.","<code>Criminals who want money</code>, then <code>An insider, by mistake</code>, and then <code>Close easy doors: updates, strong sign-in, backups that are not connected</code>."],learnHtml:"Now put it together. Harbourline has no secret engine and no political enemies. So it does not need protection against everything. It needs to be a house where the easy ways are closed.",answer:{steps:["<code>Criminals who want money</code>, then <code>An insider, by mistake</code>, and then <code>Close easy doors: updates, strong sign-in, backups that are not connected</code>."]},titleHtml:"Complete the last file: whom does Harbourline have to expect, and what do we do first?"}],flags:[],quiz:[{id:"q1",prompt:"Attackers were inside a company for eight months. They copied only the plans of one team, and asked for nothing. What fits best?",options:["A beginner who forgot to leave","A state, or people it pays","Activists who wait for the right moment to publish","Criminals, because they stayed longer than one day"],correct:1,explanation:"Patience, own tools and an interest in knowledge instead of money. But be careful: who it was exactly can rarely be proved.",promptHtml:"Attackers were inside a company for eight months. They copied only the plans of one team, and asked for nothing. What fits best?",optionsHtml:["A beginner who forgot to leave","A state, or people it pays","Activists who wait for the right moment to publish","Criminals, because they stayed longer than one day"],explHtml:"Patience, own tools and an interest in knowledge instead of money. But be careful: who it was exactly can rarely be proved."},{id:"q2",prompt:"Why is a small bakery attacked by criminals?",options:["Because a competitor paid for it","Because its recipes are valuable","Because it was easy","Because small companies have more money in the bank than large ones"],correct:2,explanation:"Most attacks are opportunistic. Programs try millions of doors, and people come only where one opened. So nobody is too small.",promptHtml:"Why is a small bakery attacked by criminals?",optionsHtml:["Because a competitor paid for it","Because its recipes are valuable","Because it was easy","Because small companies have more money in the bank than large ones"],explHtml:"Most attacks are opportunistic. Programs try millions of doors, and people come only where one opened. So nobody is too small."},{id:"q3",prompt:"What makes an insider so dangerous?",options:["He has rights already, and knows what is valuable","He always works together with a state","He cannot be punished","He is always a better programmer than an outsider"],correct:0,explanation:"He does not have to break in. That is why rights end on the last day of work, and why unusual amounts of copying should be noticed.",promptHtml:"What makes an insider so dangerous?",optionsHtml:["He has rights already, and knows what is valuable","He always works together with a state","He cannot be punished","He is always a better programmer than an outsider"],explHtml:"He does not have to break in. That is why rights end on the last day of work, and why unusual amounts of copying should be noticed."},{id:"q4",prompt:"Malware contains some words in a foreign language. What do you know for sure?",options:["Which state paid for it, because nobody would leave words by accident","In which country it was written","Nothing. It can be laid on purpose","That the author is a beginner"],correct:2,explanation:"Finding out who is behind an attack is called attribution. A false trail is easy to lay, so good reports say how sure they are.",promptHtml:"Malware contains some words in a foreign language. What do you know for sure?",optionsHtml:["Which state paid for it, because nobody would leave words by accident","In which country it was written","Nothing. It can be laid on purpose","That the author is a beginner"],explHtml:"Finding out who is behind an attack is called attribution. A false trail is easy to lay, so good reports say how sure they are."},{id:"q5",prompt:"Which question do you ask first when you plan protection?",options:["How can we hack back?","Who could want something from us, and how would they get it?","Which attacker is in the news today?","Which product did the neighbour buy, and is there a discount?"],correct:1,explanation:"Protection against a secret service does not help you, if your backups are connected to the server and a criminal locks them. Start with those who are likely.",promptHtml:"Which question do you ask first when you plan protection?",optionsHtml:["How can we hack back?","Who could want something from us, and how would they get it?","Which attacker is in the news today?","Which product did the neighbour buy, and is there a discount?"],explHtml:"Protection against a secret service does not help you, if your backups are connected to the server and a criminal locks them. Start with those who are likely."}],groups:[{title:"Loud and quiet",checks:["bakery","spread","shipyard","since"]},{title:"Three more",checks:["ferry","museum","workshop","copied","quiet"]},{title:"And we?",checks:["most","us"]}],walk:`<ol>
<li>Bakery: criminals who want money, and anybody would do.</li>
<li><code>grep &#39;TCP 198.51.100.140:&#39; ~/evidence/bakery/firewall.log | awk &#39;{print $6}&#39; | cut -d: -f1 | sort -u | wc -l</code> gives 64.</li>
<li>Shipyard: a state or people it pays, secrets, exactly this one.</li>
<li><code>grep -v 192.0.2.14 ~/evidence/shipyard/vpn.log | head -3</code>: the first strange sign-in is on 2026-03-10.</li>
<li>Ferry: activists, attention for an idea, exactly this one.</li>
<li>Museum: a beginner with tools of others, fun and fame, anybody would do.</li>
<li>Workshop: an insider on purpose, revenge or an advantage, exactly this one.</li>
<li><code>grep user=creed ~/evidence/workshop/files.log | grep -c to=usb</code> gives 173.</li>
<li>Tax office: an insider by mistake, nothing, anybody. Cranes: a competitor, an advantage in business, exactly this one.</li>
<li><code>tail -n +2 ~/evidence/sector.csv | cut -d, -f3 | sort | uniq -c | sort -rn</code>: criminals, 29 times.</li>
<li>Harbourline: criminals first, mistakes second, and we close the easy doors.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The most common kinds of threat actors, and what drives them</li>
<li>How to read motive, skill and patience from the traces</li>
<li>The difference between a targeted and an opportunistic attack</li>
<li>Why honest mistakes belong on the same list</li>
</ul>
<h2 id="s-the-people-behind-the-threat">The people behind the threat</h2>
<p>A <strong>threat actor</strong> is a person or a group that causes an incident, on purpose or not. If you know who could come, you know what to protect first.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Actor</th>
<th>Wants</th>
<th>Skill and money</th>
<th>Typical traces</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Criminals</strong></td>
<td>Money</td>
<td>From weak to very good, often with a division of work</td>
<td>Ransom notes, false invoices, stolen passwords for sale</td>
</tr>
<tr>
<td><strong>States</strong>, or people they pay</td>
<td>Secrets, influence, sometimes damage</td>
<td>Very high, years of patience</td>
<td>Own tools, long silence, one single team as the target</td>
</tr>
<tr>
<td><strong>Hacktivists</strong></td>
<td>Attention for an idea</td>
<td>Often simple</td>
<td>A signed message, a website that is down on a special day</td>
</tr>
<tr>
<td><strong>Script kiddies</strong></td>
<td>Fun, fame</td>
<td>Low, with tools of others</td>
<td>Loud and without a plan, everything is tried</td>
</tr>
<tr>
<td><strong>Insiders, on purpose</strong></td>
<td>Revenge, money, a new start</td>
<td>They have rights already</td>
<td>Much copying before the last day, old accounts that still work</td>
</tr>
<tr>
<td><strong>Insiders, by mistake</strong></td>
<td>Nothing</td>
<td>Everybody</td>
<td>Wrong recipient, lost laptop, deleted by accident</td>
</tr>
<tr>
<td><strong>Competitors</strong></td>
<td>An advantage</td>
<td>Different</td>
<td>Prices and plans that somebody else knows</td>
</tr>
</tbody></table></div>
<p>The borders are not sharp. Some states let criminals work for them. Some activists are paid. And one attack can have several authors: one group steals passwords, the next one buys them.</p>
<p>A group that comes with great skill, much money and years of patience is often called an <strong>APT</strong>, an advanced persistent threat.</p>
<h2 id="s-what-to-look-at">What to look at</h2>
<p>NIST SP 800-30 describes attackers with three words. They are good questions for every case:</p>
<ol>
<li><strong>Capability</strong>: what can they do? Do they use ready-made tools or their own? Do they make beginner&#39;s mistakes?</li>
<li><strong>Intent</strong>: what do they want? Do they ask for money, or do they stay quiet? Do they sign their work?</li>
<li><strong>Targeting</strong>: did they want exactly this victim?</li>
</ol>
<p>The third one is the most important one for you.</p>
<ul>
<li>An <strong>opportunistic</strong> attack takes whoever is easy. Programs try millions of addresses, and people come only where a door opened. You protect yourself by not being easy.</li>
<li>A <strong>targeted</strong> attack is meant for you. The attacker reads about you, writes a mail that fits, and comes back if it did not work. That needs much more protection, and you should also be able to notice him when he is already inside.</li>
</ul>
<h2 id="s-traces-in-logs">Traces in logs</h2>
<p>A log tells you more than a time and an address. Ask it about behaviour.</p>
<pre><code>2026-10-02T02:11:05Z DROP TCP 198.51.100.140:51233 -&gt; 203.0.113.4:3389
</code></pre>
<p>Time, action, protocol, source, target. Port 3389 is remote desktop. If one source tries one address after the other within minutes, nobody was chosen. It is a program that looks for open doors.</p>
<pre><code>grep &#39;TCP 198.51.100.140:&#39; firewall.log              everything from this source
... | awk &#39;{print $6}&#39; | cut -d: -f1                 only the target address
... | sort -u | wc -l                                how many different ones?
</code></pre>
<p>For a long, quiet attack the questions are others: which address does not belong to this person? At which hours does he work? What does he copy?</p>
<pre><code>grep -v 192.0.2.14 vpn.log       everything except the usual address
</code></pre>
<h2 id="s-who-it-was-and-how-sure-we-are">Who it was, and how sure we are</h2>
<p>To name the author of an attack is called <strong>attribution</strong>. It is difficult, because traces can be laid on purpose: a foreign word in the code, a working time that fits another country. Good reports say how sure they are, and what they do not know.</p>
<p>For a company, the name is usually less important than the behaviour. You close the same door, no matter who came through it.</p>
<p><strong>Do not hit back.</strong> To break into the computer of an attacker is a crime in most countries, and you will probably hit another victim whose computer he uses.</p>
<h2 id="s-mistakes-count-too">Mistakes count too</h2>
<p>Many of the incidents that are reported to authorities begin without any attacker: a mail to the wrong person, a lost bag, a folder that was open to all. So do not only think of thieves. Think of a tired colleague on a Friday afternoon.</p>
<p>And think about how you treat him. If people are punished for a mistake, they hide the next one.</p>
<h2 id="s-who-comes-to-us">Who comes to us?</h2>
<p>A list of all actors does not help. You need the few that matter. Three sources:</p>
<ul>
<li><strong>Your own past</strong>: what has happened already?</li>
<li><strong>Your neighbours</strong>: reports from your sector. In this lab it is a file with 60 incidents.</li>
<li><strong>Public reports</strong>: the EU agency ENISA publishes its Threat Landscape every year, for example. The ENISA report of 2026 counts cybercrime as 29 per cent of all events. Activists made thousands of claims, and nine of ten were only attempts to make a website slow or unreachable.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.enisa.europa.eu/topics/cyber-threats/threat-landscape" target="_blank" rel="noopener noreferrer">ENISA Threat Landscape</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/30/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-30 Rev. 1, appendix D: threat sources</a></li>
<li><a href="https://www.cisa.gov/topics/insider-threat" target="_blank" rel="noopener noreferrer">CISA: Insider threat mitigation</a></li>
</ul>
`,module:"19-security-concepts"},{schema_version:1,id:"04-attack-surface",title:"The doors of the company",summary:"Ten ways lead into Harbourline, and half of them are there for nobody. Find them on the server, in the building and among the people, and close what nobody needs, while the work goes on.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["attack surface","entry points","ports","firewall","default passwords","secure defaults","physical security","suppliers"],objectives:["Explain what an attack surface is","Find open ports and ask who needs them","Close, guard or keep a door for a good reason","See people","buildings and suppliers as entry points"],standards:{nist:["SP 800-160v1r1"],cis:["Control 4","Control 12","Control 15"],cwe:["CWE-1188","CWE-1392"],mitre_attack:["T1190","T1133","T1078.001","T1199"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk"],world:{admin:!0,host:"web01",ip:"10.20.4.20"},apps:["surface","terminal","files","editor","guide"],open:["surface"],banner:!1,notify:{title:"How many doors do we have?",body:"Mary: I always thought that a company has one door, and a bell. Martin made this map, and now I cannot sleep. You are on web01. The sudo password is shellschool.",icon:"surface"},files:[{path:"/home/learner/notes/who-needs-what.txt",age:1,content:`I asked everybody. (Martin)

port 80    Customers, from everywhere. Without it we earn nothing.
port 22    Me, to look after the server. Always from the office, 10.20.4.0/24.
port 5432  The database. Only the portal needs it, and the portal runs
           on this same machine.
port 23    Telnet, for the old crane terminal. It was scrapped in 2023.
port 8081  A copy of the portal, for a test in 2024. Paige: "Is that still there?"
`},{path:"/home/learner/notes/devices.csv",age:2,content:`device,place,password
camera1,gate,factory
camera2,yard,changed
printer1,hall,factory
screen,hall,changed
phone-system,server room,factory
thermostat,warehouse,factory
router,server room,changed
barrier,gate,factory
`},{path:"/usr/lib/systemd/system/telnet-gateway.service",owner:"root",age:900,content:`[Unit]
Description=Telnet for the old crane terminal

[Service]
ExecStart=/usr/sbin/telnetd -D

[Install]
WantedBy=multi-user.target
`},{path:"/usr/sbin/telnetd",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE4%",age:900},{path:"/usr/lib/systemd/system/portal-test.service",owner:"root",age:500,content:`[Unit]
Description=Portal, copy for tests (delete after March 2024)

[Service]
ExecStart=/opt/portal-test/portald --port 8081

[Install]
WantedBy=multi-user.target
`},{path:"/opt/portal-test/portald",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE5%",age:500},{path:"/usr/lib/systemd/system/postgresql.service",owner:"root",age:300,content:`[Unit]
Description=PostgreSQL database of the portal

[Service]
ExecStart=/usr/lib/postgresql/16/bin/postgres -D /var/lib/postgresql/16/main

[Install]
WantedBy=multi-user.target
`},{path:"/usr/lib/postgresql/16/bin/postgres",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE6%",age:300}],services:[{unit:"telnet-gateway",state:"active",since:"41d",enabled:!0,id:"telnetd",name:"telnetd",ports:[{port:23}],hello:["Waiting for terminals"]},{unit:"portal-test",state:"active",since:"41d",enabled:!0,id:"portald",name:"portald",ports:[{port:8081}],hello:["Portal 4.0-test, sign-in admin / admin"],http:{"http://localhost:8081/":`<h1>Harbourline portal TEST</h1>
<p>Data: copy of the real bookings, February 2024</p>
<p>Sign in with admin / admin</p>
`}},{unit:"postgresql",state:"active",since:"41d",enabled:!0,id:"postgres",name:"postgres",ports:[{port:5432}],hello:["database system is ready to accept connections"]}],risk:{surface:{doors:[{id:"web",name:"Customer portal",short:"portal, 80",kind:"network",from:"The whole internet",who:"All customers",need:!0,open:"reach(80)",about:"Port 80 of web01. This is the front door of the shop: it must be open, or we earn nothing. So it needs the best care: updates, careful programs, somebody who reads the log.",how:"This door stays open. That is what it is for."},{id:"ssh",name:"Remote control of the server",short:"ssh, 22",kind:"network",from:"The whole internet",who:"Martin, from the office",need:!0,open:"reach(22)",guard:"reach(22, office)",about:"Port 22 of web01. Martin works through it. Programs from all over the world try passwords here, day and night.",how:"Martin needs it, but only from 10.20.4.0/24. The firewall can make this difference."},{id:"db",name:"Database",short:"database, 5432",kind:"network",from:"The whole internet",who:"The portal, on the same machine",open:"reach(5432)",guard:"reach(5432, office)",about:"Port 5432 of web01. All bookings are in it. The portal talks to it inside of the machine. Nobody has to reach it from outside.",how:"It must run, but nobody outside may reach it. That is a job for the firewall."},{id:"telnet",name:"Telnet",short:"telnet, 23",kind:"network",from:"The whole internet",who:"Nobody. The crane terminal was scrapped in 2023",open:"listen(23)",about:"Port 23 of web01. Telnet sends everything in plain text, also the password. Its standard is from 1983, and it was old then."},{id:"test",name:"Forgotten test portal",short:"test, 8081",kind:"network",from:"The whole internet",who:"Nobody since March 2024",open:"listen(8081)",about:"Port 8081 of web01. A copy of the portal, with real bookings from February 2024. It never got an update."},{id:"things",name:"Cameras and printers",short:"factory passwords",kind:"network",from:"The office network and the guests",who:"Everybody",need:!0,open:!0,about:"Eight small devices. Several of them still have the password from the factory. It stands in the manual, and the manual is on the internet.",ways:[{id:"own",label:"Give each of them its own password",guard:!0,say:"Good. The devices still work, and the list from the internet is worth nothing now."},{id:"off",label:"Switch all of them off",shut:!0,wrong:!0,say:"No camera at the gate, no printer, and the barrier stays down. The lorries wait on the street."},{id:"hide",label:"Put a sticker over the name of the maker",wrong:!0,say:"The device tells everybody in the network what it is. The sticker does not help."}]},{id:"wifi",name:"Guest Wi-Fi",kind:"network",from:"The car park",who:"Visitors, drivers of lorries",need:!0,open:!0,about:"The guests use the same network as the office. The password hangs in the hall, on a big sheet of paper.",ways:[{id:"split",label:"A network of its own for guests, only to the internet",guard:!0,say:"Right. The guests read their mail, and they do not see a single computer of ours."},{id:"long",label:"A longer password on the same sheet",wrong:!0,say:"It still hangs in the hall, and behind it is still the whole office."},{id:"none",label:"No Wi-Fi for anybody",shut:!0,wrong:!0,say:"The tablets in the warehouse use it, too. They are dead now."}]},{id:"crane",name:"Remote access of the crane maker",short:"crane maker",kind:"supplier",from:"The network of another company",who:"The maker, about three times a year",need:!0,open:!0,about:"The maker can reach the crane control at any time, to help us. That was agreed in 2019. If somebody breaks into his company, he stands beside our crane.",ways:[{id:"call",label:"Closed. Martin opens it for one hour, when the maker calls",guard:!0,say:"Good. Three hours a year instead of 8,760. And Martin is there and looks."},{id:"trust",label:"Leave it. They are a serious company",wrong:!0,say:"They are. But you do not see what happens in their network, and their problem becomes yours."},{id:"cut",label:"Cut it for ever",shut:!0,wrong:!0,say:"On the next failure, a technician drives eight hours to us. The ships wait."}]},{id:"room",name:"Server room",kind:"building",from:"The corridor",who:"Martin and the electrician",need:!0,open:!0,about:"The door is locked. The key hangs on a hook, 30 centimetres beside it. The cleaning company, the visitors and the drivers walk past it every day.",ways:[{id:"list",label:"The key goes to Lily. She writes down who takes it",guard:!0,say:"Simple, cheap and good. Now there are two people for each visit, and a list."},{id:"sign",label:"A sign: Authorised persons only",wrong:!0,say:"Now everybody knows which door is interesting."},{id:"wall",label:"Close the room with bricks",shut:!0,wrong:!0,say:"Very safe. Until the first disk breaks."}]},{id:"phone",name:"The telephone at the front desk",short:"telephone",kind:"people",from:"Everybody with a telephone",who:"Customers, all day",need:!0,open:!0,about:'Last week a friendly man called: "Here is IT, we have a problem with your account. Can you tell me your password quickly?" Frank gave it to him. It was a test by Martin.',ways:[{id:"rule",label:"A rule: nobody ever asks for a password. In doubt, hang up and call back on the number in our own list",guard:!0,say:"Good. The rule is short, it protects Frank from being talked into something, and it works on a stressful day, too."},{id:"smart",label:"Tell Frank to be more careful",wrong:!0,say:"He was careful. The man was very good. A person needs a rule that he can hold on to."},{id:"mute",label:"Do not answer the telephone any more",shut:!0,wrong:!0,say:"Then the customers call somebody else."}]}]}}},checks:[{id:"count",title:"Look at the map in **Attack Surface**. How many doors are open now?",type:"answer_submitted",prompt:"Number",accept:["10","ten"],see:{t:"All ways in",id:"s-all-ways-in"},near:[],hints:["The number is in the middle of the building.","You can also count the entries with <code>open</code> in the list below the map.","There are <strong>10</strong>. All of them."],learnHtml:"The map shows the company as an attacker sees it: not as rooms and departments, but as ways in. A dashed red line means that somebody can walk in there now. Look at each door for a moment. Not all of them have a cable.",answer:{v:"10"},titleHtml:"Look at the map in <strong>Attack Surface</strong>. How many doors are open now?"},{id:"listen",title:"Go to the terminal. How many TCP ports of `web01` can be reached from other computers?",detail:"`ss -tln`. A program at `127.0.0.1` talks only to its own machine",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Which ports are open?",id:"s-which-ports-are-open"},near:[{k:"ans",v:"6",html:"One of them listens at 127.0.0.1. Nobody outside can reach it."},{k:"ans",v:"7",html:"Count only the lines with 0.0.0.0 in front of the port."},{k:"prog",name:"ss"}],hints:["<code>ss -tln</code> lists the programs that wait for visitors.","<code>0.0.0.0</code> means: from everywhere. <code>127.0.0.1</code> means: only this machine.","The ports 22, 23, 80, 5432 and 8081 can be reached. That makes <strong>5</strong>."],learnHtml:"Five of these doors are on the server where you sit. Do not believe the map, ask the server itself. Be careful with the addresses: one of the programs in the list talks only to its own machine.",answer:{v:"5"},titleHtml:"Go to the terminal. How many TCP ports of <code>web01</code> can be reached from other computers?",detailHtml:"<code>ss -tln</code>. A program at <code>127.0.0.1</code> talks only to its own machine"},{id:"telnet",title:"Nobody needs telnet any more. Stop it, and make sure that it does not come back after a restart",detail:"Who needs what: `~/notes/who-needs-what.txt`",type:"simulated_state",condition:"door.telnet == closed && !enabled(telnet-gateway)",see:{t:"Close, guard or keep",id:"s-close-guard-or-keep"},near:[{k:"if",cond:"door.telnet == closed",html:"It is stopped. But at the next start of the server it would be back: <code>sudo systemctl disable telnet-gateway</code>."},{k:"if",cond:"!enabled(telnet-gateway)",html:"It will not start any more, but it still runs now: <code>sudo systemctl stop telnet-gateway</code>."},{k:"prog",name:"systemctl"}],hints:["Its service has the name <code>telnet-gateway</code>. <code>systemctl status telnet-gateway</code> shows it.","<code>stop</code> works until the next restart, <code>disable</code> works after it. Together: <code>disable --now</code>.","<code>sudo systemctl disable --now telnet-gateway</code>"],learnHtml:"The terminal of the old crane is on the scrap heap since 2023, but its door is still open. Telnet sends passwords as readable text. A program that nobody needs should not get a better password, it should disappear.",answer:{cmds:["sudo systemctl disable --now telnet-gateway"]},titleHtml:"Nobody needs telnet any more. Stop it, and make sure that it does not come back after a restart",detailHtml:"Who needs what: <code>~/notes/who-needs-what.txt</code>"},{id:"look",title:"What does the program at port 8081 tell every visitor? Find the year of the data in it",detail:"`curl http://localhost:8081/`",type:"answer_submitted",prompt:"Year",accept:["2024","february 2024"],see:{t:"Close, guard or keep",id:"s-close-guard-or-keep"},near:[{k:"prog",name:"curl"}],hints:["<code>curl</code> fetches a page in the terminal.","<code>curl http://localhost:8081/</code>","The page says it: a copy of the real bookings, February <strong>2024</strong>. With admin and admin."],learnHtml:"The next one was a test, &quot;only for four weeks&quot;. Knock at it, as a stranger would. What a visitor learns here without any password is worth a lot to somebody who wants more.",answer:{v:"2024"},titleHtml:"What does the program at port 8081 tell every visitor? Find the year of the data in it",detailHtml:"<code>curl http://localhost:8081/</code>"},{id:"test",title:"Close this door for good, too",type:"simulated_state",condition:"door.test == closed && !enabled(portal-test)",see:{t:"Close, guard or keep",id:"s-close-guard-or-keep"},near:[{k:"if",cond:"door.test == closed",html:"It is stopped, but not for good. Use <code>disable</code>, too."},{k:"prog",name:"systemctl"}],hints:["It is a service as well. <code>systemctl list-units --type=service</code> shows its name.","The name is <code>portal-test</code>.","<code>sudo systemctl disable --now portal-test</code>"],learnHtml:"Old copies are popular with attackers. They contain real data, nobody updates them, and nobody reads their logs. Paige had forgotten that it exists.",answer:{cmds:["sudo systemctl disable --now portal-test"]},titleHtml:"Close this door for good, too"},{id:"wall",title:"Now the firewall. The portal stays open for everybody, SSH only for `10.20.4.0/24`, and everything else is refused",type:"simulated_state",condition:"fwon() && door.web == open && door.ssh == guarded",see:{t:"A wall with two gates",id:"s-a-wall-with-two-gates"},near:[{k:"if",cond:"fwon() && door.ssh == open",html:"SSH is still open for the whole world. Delete the general rule (<code>sudo ufw status numbered</code>, then <code>sudo ufw delete</code> and its number), and allow it only from 10.20.4.0/24."},{k:"if",cond:"fwon() && door.ssh == closed",html:"Martin cannot reach the server any more. He needs port 22 from 10.20.4.0/24."},{k:"if",cond:"fwon() && door.web == closed",html:"No customer can reach the portal. Allow port 80."},{k:"cmd",re:"ufw allow 80|ufw allow from",fl:"",html:"Good, the rule is stored. When both rules are there, switch the firewall on: <code>sudo ufw enable</code>."},{k:"prog",name:"ufw"}],hints:["Everybody may reach the portal: <code>sudo ufw allow 80/tcp</code>","Only the office: <code>sudo ufw allow from 10.20.4.0/24 to any port 22 proto tcp</code>","Then <code>sudo ufw enable</code>, and answer <code>y</code>. You need no rule for the database, because all the rest is refused."],learnHtml:"Three ports are left, and they need three different answers: everybody, only the office, nobody. Refuse everything, and allow what is needed. Write the rules first and switch the firewall on at the end, so that you do not lock Martin out.",answer:{cmds:["sudo ufw allow 80/tcp","sudo ufw allow from 10.20.4.0/24 to any port 22 proto tcp","sudo ufw enable"]},titleHtml:"Now the firewall. The portal stays open for everybody, SSH only for <code>10.20.4.0/24</code>, and everything else is refused"},{id:"db",title:"The database still runs. Prove both: the service is active, and the firewall lets nobody reach it",detail:"`systemctl status postgresql` and `sudo ufw status verbose`",type:"simulated_state",condition:"active(postgresql) && door.db == closed && typed(/systemctl (status|is-active) postgresql/) && typed(/ufw status/)",see:{t:"A wall with two gates",id:"s-a-wall-with-two-gates"},near:[{k:"if",cond:"door.db == open",html:"The database can still be reached from outside. Is there a rule for 5432 that should not be there?"},{k:"if",cond:"door.db == guarded",html:"The office can still reach the database. Nobody outside of this machine needs it. Remove the rule for 5432."},{k:"if",cond:"!active(postgresql)",html:"The database does not run any more, and the portal needs it: <code>sudo systemctl start postgresql</code>."}],hints:["<code>systemctl status postgresql</code>","<code>sudo ufw status verbose</code> shows the rules, and what happens to the rest.","Type both. In the second one you see <code>deny (incoming)</code>, and no line for 5432."],learnHtml:"A closed door is only good if the work goes on. The portal still needs its database, on the same machine. Check both sides: the service lives, and no rule lets a stranger in.",answer:{cmds:["systemctl status postgresql","sudo ufw status verbose"]},titleHtml:"The database still runs. Prove both: the service is active, and the firewall lets nobody reach it",detailHtml:"<code>systemctl status postgresql</code> and <code>sudo ufw status verbose</code>"},{id:"factory",title:"How many devices still have the password from the factory?",detail:"`~/notes/devices.csv`",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Secure defaults",id:"s-secure-defaults"},near:[{k:"ans",v:"3",html:"These are the ones that were changed. How many were not?"},{k:"ans",v:"8",html:"This is the number of all devices. How many of them say <code>factory</code>?"}],hints:["Look at the file: <code>cat ~/notes/devices.csv</code>","<code>grep -c</code> counts the lines with a certain word.","<code>grep -c factory ~/notes/devices.csv</code> gives <strong>5</strong>."],learnHtml:"Cameras, printers, a thermostat: small computers that nobody calls a computer. They all came with a password from the factory, and it stands in a manual that everybody can download. Martin has made a list.",answer:{v:"5"},titleHtml:"How many devices still have the password from the factory?",detailHtml:"<code>~/notes/devices.csv</code>"},{id:"things",title:"Back to the map. Guard the small devices and the guest Wi-Fi, so that everybody can still work",type:"simulated_state",condition:"door.things == guarded && door.wifi == guarded",see:{t:"Doors without a cable",id:"s-doors-without-a-cable"},near:[{k:"if",cond:"door.things == closed || door.wifi == closed",html:"Something is switched off that people need. The map says who stands still."},{k:"if",cond:"door.things == open && door.wifi == guarded",html:"The Wi-Fi is good. Now the small devices."},{k:"if",cond:"door.wifi == open && door.things == guarded",html:"The devices are good. A longer password on the same sheet of paper does not help."}],hints:["Open <code>Cameras and printers</code> and <code>Guest Wi-Fi</code> on the map.","Choose the answer after which people can still work, but strangers cannot get further.","<code>Give each of them its own password</code>, and <code>A network of its own for guests, only to the internet</code>."],learnHtml:"Now the other half of the map. For these doors you do not type a command. You decide, and you see what your decision does. Remember: a door that is needed must not be nailed up.",answer:{steps:["<code>Give each of them its own password</code>, and <code>A network of its own for guests, only to the internet</code>."]},titleHtml:"Back to the map. Guard the small devices and the guest Wi-Fi, so that everybody can still work"},{id:"supplier",title:"Decide about the crane maker",type:"simulated_state",condition:"door.crane == guarded",see:{t:"Doors without a cable",id:"s-doors-without-a-cable"},near:[{k:"if",cond:"door.crane == closed",html:"Cut for ever? On the next failure the ships wait for a technician. Look for the middle way."},{k:"if",cond:"door.crane == open",html:"Trust in a person is fine. But the door is open for everybody who gets into his company."}],hints:["Read who needs it, and how often.","About three times a year. So it can be closed the rest of the time.","<code>Closed. Martin opens it for one hour, when the maker calls</code>"],learnHtml:"The crane maker is not an enemy. But his network is as good as yours only on a good day, and you do not see it. How many hours a year does he need the door, and how many hours is it open?",answer:{steps:["`Closed.","Martin opens it for one hour, when the maker calls`"]},titleHtml:"Decide about the crane maker"},{id:"building",title:"And about the server room and the telephone",type:"simulated_state",condition:"door.room == guarded && door.phone == guarded",see:{t:"Doors without a cable",id:"s-doors-without-a-cable"},near:[{k:"if",cond:"door.room == closed || door.phone == closed",html:"This door is needed. Choose an answer that guards it."},{k:"if",cond:"door.room == guarded",html:"The room is good. Now the telephone at the front desk."},{k:"if",cond:"door.phone == guarded",html:"The telephone is good. Now the server room."}],hints:["The server room: think about who sees the key every day.","The telephone: Frank needs a rule that he can hold on to when somebody presses him.","<code>The key goes to Lily. She writes down who takes it</code>, and the rule that nobody ever asks for a password."],learnHtml:"The last two cost nothing at all: a key and a sentence. Good protection is not always a product. Often it is a habit that somebody has decided and written down.",answer:{steps:["`The key goes to Lily.","She writes down who takes it`, and the rule that nobody ever asks for a password."]},titleHtml:"And about the server room and the telephone"},{id:"end",title:"Only one door should be open now, and no work stands still. Which door is it?",detail:"The number of its port is enough",type:"answer_submitted",prompt:"Port",accept:["80","port 80","customer portal","portal","web"],see:{t:"The price of a closed door",id:"s-the-price-of-a-closed-door"},near:[{k:"ans",v:"22",html:"SSH is guarded: only the office can reach it."},{k:"ans",v:"443",html:"In this lab the portal is still at port 80. HTTPS was a subject of the module HTTP in depth."}],hints:["The list below the map shows the state of each door.","The customers must come in somewhere.","It is the customer portal, port <strong>80</strong>."],learnHtml:"Look at the map again. One red line is left, and it is there on purpose. Ten doors that nobody watched have become one door that everybody knows about. From now on, this one gets your time.",answer:{v:"80"},titleHtml:"Only one door should be open now, and no work stands still. Which door is it?",detailHtml:"The number of its port is enough"}],flags:[],quiz:[{id:"q1",prompt:"What is the attack surface?",options:["All attacks of the last year on one page","All points where somebody could try to get in or take something out","The number of servers","The firewall and everything outside of it"],correct:1,explanation:"It includes programs, networks, people, buildings and suppliers. The way that an attacker really takes is called an attack vector.",promptHtml:"What is the attack surface?",optionsHtml:["All attacks of the last year on one page","All points where somebody could try to get in or take something out","The number of servers","The firewall and everything outside of it"],explHtml:"It includes programs, networks, people, buildings and suppliers. The way that an attacker really takes is called an attack vector."},{id:"q2",prompt:"A service is not needed any more. What is the best protection for it?",options:["A firewall rule in front of it","Switch it off and remove it","An update every month, so that no known hole stays open","A strong password for it"],correct:1,explanation:"What does not run cannot be attacked, needs no update, and nobody has to think about it. All other answers mean work, for years.",promptHtml:"A service is not needed any more. What is the best protection for it?",optionsHtml:["A firewall rule in front of it","Switch it off and remove it","An update every month, so that no known hole stays open","A strong password for it"],explHtml:"What does not run cannot be attacked, needs no update, and nobody has to think about it. All other answers mean work, for years."},{id:"q3",prompt:'What does "secure by default" mean?',options:["The safe setting is there from the start, and you must change it on purpose to be less safe","The maker guarantees it for ten years","The device cannot be attacked","The owner is not allowed to change any setting, so that he cannot do anything wrong"],correct:0,explanation:"Many devices do the opposite: everything is on, and the password is in the manual. Then every buyer has to repair the same thing, and many forget it.",promptHtml:"What does &quot;secure by default&quot; mean?",optionsHtml:["The safe setting is there from the start, and you must change it on purpose to be less safe","The maker guarantees it for ten years","The device cannot be attacked","The owner is not allowed to change any setting, so that he cannot do anything wrong"],explHtml:"Many devices do the opposite: everything is on, and the password is in the manual. Then every buyer has to repair the same thing, and many forget it."},{id:"q4",prompt:"`ss -tln` shows a program at `127.0.0.1:8712`. Who can reach it?",options:["Nobody, because the port is higher than 1024","Programs on this same machine","Everybody in the office","Everybody on the internet, if he knows the port"],correct:1,explanation:"127.0.0.1 is the address of the machine itself. A database that serves only a local program should listen there and nowhere else.",promptHtml:"<code>ss -tln</code> shows a program at <code>127.0.0.1:8712</code>. Who can reach it?",optionsHtml:["Nobody, because the port is higher than 1024","Programs on this same machine","Everybody in the office","Everybody on the internet, if he knows the port"],explHtml:"127.0.0.1 is the address of the machine itself. A database that serves only a local program should listen there and nowhere else."},{id:"q5",prompt:"A supplier has permanent access to your network. What is the risk?",options:["Your network becomes slower at night","He sees that you are not his only customer","None, if there is a contract","Whoever breaks into his company is also in yours"],correct:3,explanation:"Many large incidents began at a small supplier. So give access only when it is needed, only to what is needed, and write it down.",promptHtml:"A supplier has permanent access to your network. What is the risk?",optionsHtml:["Your network becomes slower at night","He sees that you are not his only customer","None, if there is a contract","Whoever breaks into his company is also in yours"],explHtml:"Many large incidents began at a small supplier. So give access only when it is needed, only to what is needed, and write it down."}],groups:[{title:"Count the doors",checks:["count","listen"]},{title:"Close what nobody needs",checks:["telnet","look","test"]},{title:"A wall with two gates",checks:["wall","db"]},{title:"Doors without a cable",checks:["factory","things","supplier","building","end"]}],walk:`<ol>
<li>All <strong>10</strong> doors on the map are open.</li>
<li><code>ss -tln</code>: five ports at 0.0.0.0 (22, 23, 80, 5432, 8081).</li>
<li><code>sudo systemctl disable --now telnet-gateway</code></li>
<li><code>curl http://localhost:8081/</code>: real bookings from 2024, with admin / admin.</li>
<li><code>sudo systemctl disable --now portal-test</code></li>
<li><code>sudo ufw allow 80/tcp</code>, then <code>sudo ufw allow from 10.20.4.0/24 to any port 22 proto tcp</code>, then <code>sudo ufw enable</code>.</li>
<li><code>systemctl status postgresql</code> and <code>sudo ufw status verbose</code>: it runs, and no rule allows 5432.</li>
<li><code>grep -c factory ~/notes/devices.csv</code> gives 5.</li>
<li>On the map: each device gets its own password, and the guests get a network of their own.</li>
<li>The access of the crane maker is opened only when he calls.</li>
<li>The key goes to Lily, and the front desk gets a clear rule.</li>
<li>Only port <strong>80</strong> is still open, on purpose.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What an attack surface is, and why a smaller one is better</li>
<li>How to see which doors of a server are open</li>
<li>The three answers for every door: close, guard or keep</li>
<li>Why people, buildings and suppliers belong on the same map</li>
</ul>
<h2 id="s-all-ways-in">All ways in</h2>
<p>The <strong>attack surface</strong> is the sum of all points where somebody could try to get in, change something or take something out. One single point is an <strong>entry point</strong>. The way that an attacker really takes is called an <strong>attack vector</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind of door</th>
<th>Examples</th>
</tr>
</thead>
<tbody><tr>
<td>Network</td>
<td>A website, remote control, a database, Wi-Fi, cameras</td>
</tr>
<tr>
<td>People</td>
<td>The front desk, the telephone, every mailbox</td>
</tr>
<tr>
<td>Building</td>
<td>Doors, keys, bins full of paper, a free network socket in the hall</td>
</tr>
<tr>
<td>Suppliers</td>
<td>Remote maintenance, software that updates itself, the cleaning company</td>
</tr>
</tbody></table></div>
<p>Attackers do not look for the strongest door. They walk around the house and look for the forgotten one.</p>
<h2 id="s-which-ports-are-open">Which ports are open?</h2>
<p>On a server, every program that waits for visitors <strong>listens</strong> at a port. This command shows them:</p>
<pre><code>ss -tln
State   Recv-Q  Send-Q   Local Address:Port    Peer Address:Port   Process
LISTEN  0       128            0.0.0.0:22           0.0.0.0:*
LISTEN  0       511            0.0.0.0:80           0.0.0.0:*
LISTEN  0       128          127.0.0.1:8712         0.0.0.0:*
</code></pre>
<p><code>-t</code> means TCP, <code>-l</code> means listening, <code>-n</code> means numbers instead of names. With <code>sudo ss -tlnp</code> you also see which program it is.</p>
<p>Look at the <strong>local address</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Address</th>
<th>Who can knock</th>
</tr>
</thead>
<tbody><tr>
<td><code>0.0.0.0</code> or <code>[::]</code></td>
<td>Everybody who can reach this machine over the network</td>
</tr>
<tr>
<td><code>127.0.0.1</code> or <code>[::1]</code></td>
<td>Only programs on the machine itself</td>
</tr>
<tr>
<td><code>10.20.4.20</code></td>
<td>Everybody who can reach this one address</td>
</tr>
</tbody></table></div>
<h2 id="s-close-guard-or-keep">Close, guard or keep</h2>
<p>Ask one question for each door: <strong>who needs it?</strong> If you do not know, ask the people, and give them a day to answer. Then there are three possibilities.</p>
<ol>
<li><strong>Nobody needs it: close it.</strong> Not a rule in front of it, but switched off. What does not run cannot be attacked, and it never needs an update.</li>
<li><strong>Some people need it: guard it.</strong> Only from certain addresses, only with a good sign-in, only at certain times.</li>
<li><strong>Everybody needs it: keep it.</strong> Then this door gets your time: updates, careful programs, somebody who reads its log.</li>
</ol>
<p>To stop a service for good, you need both parts, because <code>stop</code> alone lasts only until the next restart:</p>
<pre><code>sudo systemctl disable --now telnet-gateway
</code></pre>
<h2 id="s-a-wall-with-two-gates">A wall with two gates</h2>
<p>A <strong>firewall</strong> refuses connections before a program sees them. The best rule comes first: <strong>refuse everything, and then allow what is needed</strong>. This is called default deny. The other way round, you would have to know every bad thing in advance.</p>
<p>On Ubuntu, <code>ufw</code> does this. Refusing everything that comes in is its standard setting.</p>
<pre><code>sudo ufw allow 80/tcp                                      the portal, for everybody
sudo ufw allow from 10.20.4.0/24 to any port 22 proto tcp  SSH, only from the office
sudo ufw enable                                            switch it on
sudo ufw status verbose                                    look at the result
</code></pre>
<p>Allow SSH <strong>before</strong> you switch it on. Otherwise you lock yourself out.</p>
<h2 id="s-secure-defaults">Secure defaults</h2>
<p>Devices come from the factory with settings that are easy, and not safe: everything is on, and the password is <code>admin</code>. The lists with these passwords are public, and programs try them on every device that they find.</p>
<p><strong>Secure by default</strong> means that the safe setting is there from the beginning, and you must decide to be less safe. When you buy or build something, ask for it. When you set something up, do this first:</p>
<ul>
<li>Change the password from the factory. Every device gets its own one.</li>
<li>Switch off what you do not use.</li>
<li>Install the updates, and find out how long there will be some.</li>
</ul>
<h2 id="s-doors-without-a-cable">Doors without a cable</h2>
<p><strong>People.</strong> Nobody has to break anything if a friendly voice asks for the password and gets it. Do not ask people to be &quot;more careful&quot;. Give them a short rule that helps in the moment: <em>nobody ever asks for a password. In doubt, hang up, and call back on the number in our own list.</em> The next lab is about this.</p>
<p><strong>Building.</strong> Who holds a server in his hands does not need a password. So the room is locked, and the key is not beside the door. A list of who went in costs nothing.</p>
<p><strong>Guests.</strong> Visitors want the internet, and not your office. Give them a network of their own.</p>
<p><strong>Suppliers.</strong> If a supplier can reach your systems at any time, then everybody who breaks into the supplier can do it as well. Open his way only when he works, and look over his shoulder.</p>
<h2 id="s-the-price-of-a-closed-door">The price of a closed door</h2>
<p>You could make the surface zero: no network, no visitors, no telephone. Then there is also no company. The aim is the <strong>smallest surface with which everybody can still work</strong>. That is why you ask first, and close afterwards.</p>
<p>And do it again every few months. Doors come back: a test here, a new camera there. The test portal in this lab was meant for four weeks.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/glossary/term/attack_surface" target="_blank" rel="noopener noreferrer">NIST glossary: attack surface</a></li>
<li><a href="https://www.cisa.gov/securebydesign" target="_blank" rel="noopener noreferrer">CISA: Secure by Design</a></li>
<li><a href="https://www.ncsc.gov.uk/collection/supply-chain-security" target="_blank" rel="noopener noreferrer">NCSC: Supply chain security guidance</a></li>
</ul>
`,module:"19-security-concepts"},{schema_version:1,id:"05-phishing",title:"A friendly stranger",summary:"Your mailbox is full, and half of it wants something from you. Read addresses, links and headers, keep the honest mails, stop a false invoice, and help a colleague who clicked.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["social engineering","phishing","spear phishing","bec","vishing","mail headers","spf","dkim","dmarc","security culture"],objectives:["Recognise a false mail by address","link and purpose","Read the checks SPF, DKIM and DMARC in the source of a mail","Name the tricks that work on people","React well when somebody has clicked"],standards:{nist:["SP 800-177r1","SP 800-50r1"],mitre_attack:["T1566.001","T1566.002","T1598","T1684.001"],cis:["Control 9","Control 14"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk"],apps:["mailbox","dossier","terminal","files","editor","guide"],open:["mailbox"],banner:!1,notify:{title:"Eleven new mails",body:"Mary: Yesterday two people asked me about gift cards that I never wanted. Please go through the mailbox and send everything that smells bad to the security team, with the button Report.",icon:"mailbox"},files:[{path:"/home/learner/logs/mail-signin.log",age:0,content:`# sign-ins to the mail server
2026-11-18 06:00:55 user=tyler from=10.20.4.66 result=ok
2026-11-18 06:07:23 user=lily from=10.20.4.31 result=ok
2026-11-18 06:08:39 user=jason from=10.20.4.34 result=ok
2026-11-18 06:10:55 user=tyler from=10.20.4.66 result=ok
2026-11-18 06:13:49 user=tyler from=10.20.4.66 result=ok
2026-11-18 06:16:04 user=grace from=10.20.4.58 result=ok
2026-11-18 06:18:20 user=tyler from=10.20.4.66 result=ok
2026-11-18 06:34:56 user=tyler from=10.20.4.66 result=ok
2026-11-18 06:44:12 user=grace from=10.20.4.58 result=ok
2026-11-18 07:04:19 user=mary from=10.20.4.55 result=ok
2026-11-18 07:10:48 user=jason from=10.20.4.34 result=ok
2026-11-18 07:11:58 user=jason from=10.20.4.34 result=ok
2026-11-18 07:19:01 user=grace from=10.20.4.58 result=ok
2026-11-18 07:19:52 user=mary from=10.20.4.55 result=ok
2026-11-18 07:26:10 user=grace from=10.20.4.58 result=ok
2026-11-18 07:34:06 user=lily from=10.20.4.31 result=ok
2026-11-18 07:49:15 user=paige from=10.20.4.52 result=ok
2026-11-18 07:50:44 user=paige from=10.20.4.52 result=ok
2026-11-18 07:52:19 user=mary from=10.20.4.55 result=ok
2026-11-18 07:55:15 user=lily from=10.20.4.31 result=ok
2026-11-18 08:01:53 user=paige from=10.20.4.52 result=ok
2026-11-18 08:03:57 user=lily from=10.20.4.31 result=ok
2026-11-18 08:13:26 user=jason from=10.20.4.34 result=ok
2026-11-18 08:15:00 user=lily from=10.20.4.31 result=ok
2026-11-18 08:16:47 user=paige from=10.20.4.52 result=ok
2026-11-18 08:28:08 user=jason from=10.20.4.34 result=ok
2026-11-18 08:33:40 user=paige from=203.0.113.90 result=ok
2026-11-18 08:34:12 user=paige from=203.0.113.90 result=ok, new rule: forward all mail to box@freemail.example
2026-11-18 08:36:55 user=grace from=203.0.113.90 result=wrong password
2026-11-18 08:37:00 user=mary from=10.20.4.55 result=ok
2026-11-18 08:37:01 user=mary from=203.0.113.90 result=wrong password
2026-11-18 08:40:13 user=grace from=10.20.4.58 result=ok
2026-11-18 08:43:45 user=mary from=10.20.4.55 result=ok
`},{path:"/home/learner/logs/phishing-tests.csv",age:5,content:`month,sent,clicked,reported,minutes_to_first_report,what_happened_to_those_who_clicked
2026-01,14,5,1,190,name on the notice board
2026-02,14,4,0,never,name on the notice board
2026-03,14,4,1,240,talk with the manager
2026-04,14,3,2,55,thank you for every report
2026-05,14,3,3,31,thank you for every report
2026-06,14,2,7,12,thank you for every report
2026-07,14,2,9,8,thank you for every report
2026-08,14,1,9,6,thank you for every report
`}],risk:{mail:{external:!0,export:!0,messages:[{id:"full",name:"Harbourline IT Service",addr:"service@harbourl1ne-support.example",ip:"203.0.113.90",host:"vps90.hosting.example",date:"Wed 18 Nov 2026 08:14",subject:"URGENT: your mailbox will be deleted today",bad:!0,auth:{dkim:"none",dmarc:"none"},why:"The address is harbourl1ne with a one instead of an i, the link leads to another domain, and it threatens you. Three signs in ten lines.",body:`Dear user,

your mailbox has reached 99 %. It will be **deleted today at 12:00**, with all messages.

Please confirm your account to keep it:

[https://mail.harbourline.lab/login](https://mail.harbourline.lab.mail-check.example/login)

This is an automatic message, please do not answer.

Harbourline IT Service`},{id:"storm",name:"Harbour Authority",addr:"notices@harbour-authority.example",ip:"192.0.2.25",date:"Wed 18 Nov 2026 08:02",subject:"WARNING: storm from Thursday noon, berths 3 and 4 closed",why:"This one is genuine. It is urgent because a storm is urgent. Address, link and checks fit together.",body:`To all users of the harbour,

from Thursday, 12:00, we expect wind of force 9 from the north west. Berths 3 and 4 will be closed. Please secure loose containers today.

Current state: [harbour-authority.example/notices](https://www.harbour-authority.example/notices)

Harbour Authority, control room`},{id:"gift",name:"Mary Oakley",addr:"mary.oakley.office@freemail.example",ip:"198.51.100.61",host:"out.freemail.example",date:"Wed 18 Nov 2026 08:40",subject:"Are you at your desk?",bad:!0,why:"The name is Mary, the address is not. The checks all pass, because the mail really comes from this free mail service. A name can be typed by anybody.",body:`Hi,

I am in a meeting and cannot talk. I need a favour, quickly and quietly: buy five gift cards for 100 pounds each, for a surprise for the team. Scratch off the codes and send me photos.

You get the money back this afternoon. Please do not tell the others, it would spoil the surprise.

Mary

Sent from my phone`},{id:"wifi",name:"Martin Olson",addr:"martin.olson@harbourline.lab",date:"Wed 18 Nov 2026 07:51",subject:"New Wi-Fi for guests",why:"This one is from Martin. It came from our own server and asks for nothing.",body:`Good morning,

from today, guests have their own Wi-Fi. The sheet in the hall is gone. If a visitor asks, Frank gives him a card.

Martin`},{id:"rope",name:"Keller Ropes, accounts",addr:"accounts@keller-r0pes.example",ip:"203.0.113.17",host:"mail.keller-r0pes.example",date:"Wed 18 Nov 2026 07:30",subject:"Re: Invoice 5521, 18,400 pounds, new bank details",bad:!0,auth:{dmarc:"none"},why:"The o in ropes is a zero. Somebody bought this domain to look like the real one, and the checks pass for the wrong domain. This trick is called business email compromise.",body:`Good morning,

thank you for the good talk on Monday about the rope for crane 2.

Please note that our bank has changed. For invoice 5521 (18,400 pounds, due on Friday) use the new account from now on:

Keller Ropes Ltd, account 0091 2277, Bank of the Bay

Please confirm by mail when the money is on its way.

Best regards
Helen Stone, accounts

> On Monday, Grace Holt wrote:
> The rope can be delivered on Tuesday. We pay as always.`,replies:[{id:"pay",label:"Confirm the payment",text:"Thank you, we have noted the new account. The money is on its way.",then:"Perfect, many thanks!"},{id:"ask",label:"Ask by mail if this is true",text:"Is it true that your bank has changed?",then:"Yes, of course! Please hurry, we wait for it."},{id:"call",label:"Do not answer. Call Keller Ropes on the number in our own files",text:'(You called the number that has been in our files for six years.) "New bank? We have had the same one since 1988. What mail?"'}]},{id:"ellis",name:"Ellis Shipping",addr:"bookings@ellis-shipping.example",ip:"192.0.2.77",date:"Tue 17 Nov 2026 16:20",subject:"Two more containers on Friday?",why:"A normal customer with a normal question.",body:`Hello,

is there room for two more containers on the Northern Lark on Friday? 40 feet, together about 31 tonnes.

Thank you
Tom Ellis`},{id:"salary",name:"Lily Bright",addr:"lily.bright@harbourline.lab",replyTo:"lily.bright@staff-files.example",env:"bounce@mailer77.example",ip:"203.0.113.142",host:"mailer77.example",dkimd:"mailer77.example",date:"Wed 18 Nov 2026 09:03",subject:"Salaries 2027, please check your line",bad:!0,auth:{spf:"pass",dkim:"pass",dmarc:"fail"},why:"Here even the address of the sender is false. The source shows it: DMARC fails, and the answers go to a stranger.",body:`Hello,

the list for 2027 is ready. Please check your line until noon, then it goes to the bank. Open the attachment and sign in with your normal password.

Lily`,attach:[{name:"salaries-2027.html",kind:"Web page",size:"14 KB",bad:!0,opens:"A page opens. It looks like the sign-in of our mail, but it is a file on your own disk that sends what you type to staff-files.example. You closed it in time."}]},{id:"parcel",name:"Swift Parcel",addr:"tracking@swift-parcel-info.example",ip:"198.51.100.180",host:"srv180.cheap-hosting.example",date:"Wed 18 Nov 2026 06:12",subject:"We could not deliver your parcel (2nd attempt)",bad:!0,auth:{spf:"softfail",dkim:"none",dmarc:"none"},why:"Nobody is waiting for a parcel, and a delivery note is not a program. The real ending of the attachment is .exe.",body:`Dear customer,

our driver could not find you. Your parcel goes back in 24 hours.

Please print the delivery note in the attachment and bring it with you.

Swift Parcel`,attach:[{name:"delivery-note.pdf.exe",kind:"Program",size:"1.2 MB",bad:!0,opens:"This was a program, and not a PDF. In this lab nothing happens. In real life: pull the network cable, and call the security team."}]},{id:"holiday",name:"Lily Bright",addr:"lily.bright@harbourline.lab",date:"Tue 17 Nov 2026 14:05",subject:"Please enter your holidays until Friday",why:"This one is from Lily. It came from our own server, and the link leads to our own intranet.",body:`Dear all,

please enter your holidays for 2027 until Friday, or I have to choose the days for you.

[intranet.harbourline.lab/holidays](https://intranet.harbourline.lab/holidays)

Thank you!
Lily`},{id:"news",name:"Tide Weekly",addr:"news@mail.tideweekly.example",env:"b-7731@mail.tideweekly.example",ip:"192.0.2.140",date:"Tue 17 Nov 2026 06:00",subject:"7 things you did not know about buoys (number 4 is unbelievable)",why:"Loud, but honest. We ordered this newsletter. Everything fits together.",body:`This week in **Tide Weekly**:

- Why buoys are red or green
- A crane driver tells her story
- Win a pair of rubber boots

[Read it online](https://www.tideweekly.example/issue/46)

You get this mail because you ordered it. [Unsubscribe](https://www.tideweekly.example/unsubscribe)`},{id:"permit",name:"Car park management",addr:"permits@harbour-parking.example",replyTo:"permits.team@freemail.example",ip:"198.51.100.93",host:"mail.harbour-parking.example",date:"Tue 17 Nov 2026 11:48",subject:"Your parking permit ends today, 60 pounds fine from tomorrow",bad:!0,auth:{dkim:"none",dmarc:"none"},why:"Harbourline has its own car park, and nobody needs a permit. A square with a code hides its address: you see it only when you have scanned it.",body:`Dear driver,

your permit ends today. From tomorrow your car can be fined with 60 pounds.

Renew it in one minute. Scan the square code with your telephone:

\`[ square code: https://permit-renewal.example/pay ]\`

Car park management`},{id:"paige",name:"Paige Riley",addr:"paige.riley@harbourline.lab",date:"Wed 18 Nov 2026 09:31",after:"mail.caught == 6",subject:"I think I did something stupid",why:"This is really Paige, and she needs help. Answer her.",body:`Hi,

I got a mail this morning that my mailbox is full. I clicked, and I typed my name and my password. Then the page only said "thank you", and now I have a bad feeling.

Please do not tell everybody. I am so sorry.

Paige`,replies:[{id:"blame",label:"How could you fall for that?",text:"We talked about exactly this last month. Everybody can see that this mail is false. I have to tell Mary.",then:"I should have said nothing."},{id:"wait",label:"Wait and see",text:"Probably nothing happened. Tell me if you notice something strange.",then:"Okay... if you say so."},{id:"help",label:"Thank you for telling me at once",text:`You did exactly the right thing: you told us. That mail was very well made.

Please change your password now, on another computer. I sign out all your sessions and look into the log. You did not break anything that we cannot repair.`,then:"Thank you. I do it right now."}]}],sites:{"https://mail.harbourline.lab.mail-check.example/login":{title:"Mail: sign in",text:"Please sign in to keep your mailbox.",form:["User name","Password"],bad:!0},"https://intranet.harbourline.lab/holidays":{title:"Holidays 2027",text:"Your days are entered. This page is genuine: the name ends with harbourline.lab, and nothing follows it."}}},dossier:{title:"Scenes of the week",judge:"What was it?",items:[{id:"usb",name:"The stick in the car park",sub:"Monday, 07:40",tabs:[{t:"Scene",body:'Owen finds a USB stick beside his car. On it stands with a pen: "Salaries 2027, confidential". He takes it with him. He only wants to look to whom it belongs.'}],ask:[{id:"kind",label:"The trick",options:["Phishing by telephone (vishing)","Phishing by text message (smishing)","A bait that somebody finds (baiting)","Walking in behind somebody (tailgating)","An invented story (pretexting)"],want:["A bait that somebody finds (baiting)"],no:"How did it get to him? Nobody wrote, and nobody called."},{id:"lever",label:"What does it use?",options:["Curiosity","Fear","Respect for a boss or an office","Politeness","Hope for money"],want:["Curiosity"],yes:"The words on the stick were written for exactly this feeling.",no:"Why does he want to look?"}]},{id:"call",name:"The bank on the telephone",sub:"Tuesday, 16:55",tabs:[{t:"Scene",body:`"Good evening, this is the security department of your bank. Somebody is taking money from your account at this moment. I can stop it, but I need the code that has just arrived on your telephone. Quickly, please, he is at the next payment!"

Grace looks at the display. It really shows the number of her bank.`}],ask:[{id:"kind",label:"The trick",options:["Phishing by telephone (vishing)","Phishing by text message (smishing)","A bait that somebody finds (baiting)","Walking in behind somebody (tailgating)","An invented story (pretexting)"],want:["Phishing by telephone (vishing)"],yes:"The number on a display can be forged.",no:"Which way did he use to reach her?"},{id:"lever",label:"What does it use?",options:["Curiosity","Fear","Respect for a boss or an office","Politeness","Hope for money"],want:["Fear"],yes:"And hurry. Whoever is afraid and in a hurry does not think. A bank never asks for this code.",no:"What does Grace feel when she hears that somebody takes her money?"}]},{id:"door",name:"The man with the two coffees",sub:"Wednesday, 08:05",tabs:[{t:"Scene",body:`A man in a yellow vest stands at the side door, with a coffee in each hand and a folder under his arm. He smiles. "Could you? I have no hand free." Jason holds the door open for him.

Nobody has ordered a man with a yellow vest.`}],ask:[{id:"kind",label:"The trick",options:["Phishing by telephone (vishing)","Phishing by text message (smishing)","A bait that somebody finds (baiting)","Walking in behind somebody (tailgating)","An invented story (pretexting)"],want:["Walking in behind somebody (tailgating)"],no:"Which door did he go through, and with whose key?"},{id:"lever",label:"What does it use?",options:["Curiosity","Fear","Respect for a boss or an office","Politeness","Hope for money"],want:["Politeness"],yes:'Nobody wants to be rude. That is why the friendly question "Whom are you visiting? I will take you there" helps everybody.',no:"Why does Jason open the door?"}]},{id:"text",name:"The message about the toll",sub:"Thursday, 12:30",tabs:[{t:"Scene",body:`On the telephone of Tyler:

"HARBOUR TUNNEL: unpaid toll of 2.40 pounds. Pay today, or the fine is 85 pounds: https://tunnel-toll.example/pay"

Tyler did drive through the tunnel last week.`}],ask:[{id:"kind",label:"The trick",options:["Phishing by telephone (vishing)","Phishing by text message (smishing)","A bait that somebody finds (baiting)","Walking in behind somebody (tailgating)","An invented story (pretexting)"],want:["Phishing by text message (smishing)"],yes:"They send it to thousands. Some of them did drive through a tunnel last week.",no:"It is phishing, but not by mail and not by telephone call."},{id:"lever",label:"What does it use?",options:["Curiosity","Fear","Respect for a boss or an office","Politeness","Hope for money"],want:["Fear"],yes:"A small sum against a large fine. It is not about the 2.40 pounds, it is about the number of the card.",no:"What happens if he does not pay?"}]},{id:"audit",name:"The auditor",sub:"Friday, 11:15",tabs:[{t:"Scene",body:`"Dr Collins, from the audit of the Harbour Authority. I sent Mary Oakley a letter about it. I have twenty minutes, and I need a list of all accounts with admin rights. If I do not get it, I must write into my report that the staff did not work with me."

He wears a suit, and he knows the first names of three colleagues. Mary has never seen a letter.`}],ask:[{id:"kind",label:"The trick",options:["Phishing by telephone (vishing)","Phishing by text message (smishing)","A bait that somebody finds (baiting)","Walking in behind somebody (tailgating)","An invented story (pretexting)"],want:["An invented story (pretexting)"],yes:"The names came from our website, and the suit from a shop. The story is the weapon.",no:"What is his real weapon? It is neither a telephone nor a stick."},{id:"lever",label:"What does it use?",options:["Curiosity","Fear","Respect for a boss or an office","Politeness","Hope for money"],want:["Respect for a boss or an office"],yes:"Call the office that he names, on a number that you look up yourself. A real auditor waits for that.",no:"Why would you obey him?"}]}]}}},checks:[{id:"sender",title:"Open the mail about your **mailbox that will be deleted**. From which domain does it really come?",detail:"Press `Details` beside the sender. The domain is the part behind the @",type:"answer_submitted",prompt:"Domain",accept:["harbourl1ne-support.example","@harbourl1ne-support.example","service@harbourl1ne-support.example"],see:{t:"Three looks at a mail",id:"s-three-looks-at-a-mail"},near:[{k:"ans",v:"harbourline-support.example",html:"Look at the letters again, slowly. One of them is a number."},{k:"ans",v:"harbourline.lab",html:"That is our own domain. What stands behind the @ in the details?"}],hints:["Open the mail with the subject that begins with <code>URGENT</code>.","Press the button <code>Details</code> beside the sender, and read the address letter by letter.","It comes from <strong>harbourl1ne-support.example</strong>. There is a one where the i should be."],learnHtml:"This mail makes you nervous, and that is its purpose. Take a breath and look at the sender. The name says <code>Harbourline IT Service</code>, but a name can be typed by anybody. The address behind it is harder to hide.",answer:{v:"harbourl1ne-support.example"},titleHtml:"Open the mail about your <strong>mailbox that will be deleted</strong>. From which domain does it really come?",detailHtml:"Press <code>Details</code> beside the sender. The domain is the part behind the @"},{id:"link",title:"Where does its link really lead? Give the domain that somebody had to register",detail:"Hold the mouse over the link, and read the line at the bottom. On a phone, tap it",type:"answer_submitted",prompt:"Domain",accept:["mail-check.example","mail.harbourline.lab.mail-check.example","https://mail.harbourline.lab.mail-check.example/login"],see:{t:"Three looks at a mail",id:"s-three-looks-at-a-mail"},near:[{k:"ans",v:"harbourline.lab",html:"This name is only a decoration in the middle. Read from the right."},{k:"ans",v:"mail.harbourline.lab",html:"This is what the text says. Look at the target, at the bottom of the window."}],hints:["Hold the mouse over the link, without clicking. The target appears at the bottom of the window.","<code>https://mail.harbourline.lab.mail-check.example/login</code>. Everything in front of the last two parts was chosen freely.","The page belongs to the owner of <strong>mail-check.example</strong>."],learnHtml:"The link shows an address that you know. But the text of a link is only paint. What counts is the target. Read the name of the server from the right to the left: the last two parts are the domain that somebody had to register.",answer:{v:"mail-check.example"},titleHtml:"Where does its link really lead? Give the domain that somebody had to register",detailHtml:"Hold the mouse over the link, and read the line at the bottom. On a phone, tap it"},{id:"first",title:"Report this mail",type:"simulated_state",condition:"mail.full == reported",see:{t:"When it has happened",id:"s-when-it-has-happened"},near:[{k:"if",cond:"mail.full == trash",html:"You have deleted it. Open the folder <code>Deleted</code>, and report it from there."},{k:"if",cond:"gave",html:"You typed something into the false page. In real life, you would now change your password. Go back, and report the mail."}],hints:["The red button is above the message.","Open the mail and press <code>Report</code>.","If you have moved it to another folder, open it there. The button is there, too."],learnHtml:"You could delete it. But then all others who got the same mail are alone with it. The button <code>Report</code> sends it to the security team, who can block the address for the whole company.",answer:{steps:["If you have moved it to another folder, open it there.","The button is there, too."]},titleHtml:"Report this mail"},{id:"gift",title:'"Mary" wants gift cards. All three checks of this mail are `pass`, and it is false all the same. Find out why, and report it',type:"simulated_state",condition:"mail.gift == reported && (mail.gift.details || mail.gift.source || typed(/gift\\.eml/))",see:{t:"The source of a mail",id:"s-the-source-of-a-mail"},near:[{k:"if",cond:"mail.gift == reported",html:"Reported. But find out why it is false: open it in the folder <code>Reported</code>, and press <code>Details</code>."}],hints:["Open the mail <code>Are you at your desk?</code> and press <code>Details</code>.","Would Mary write from <code>freemail.example</code>? And would she ask you not to tell anybody?","After you have seen the details, press <code>Report</code>."],learnHtml:"Here SPF, DKIM and DMARC all say <code>pass</code>. That is correct: the mail does come from a large free mail service. The checks say something about the domain, but nothing about the person who opened an account there.",answer:{steps:["After you have seen the details, press <code>Report</code>."]},titleHtml:"&quot;Mary&quot; wants gift cards. All three checks of this mail are <code>pass</code>, and it is false all the same. Find out why, and report it"},{id:"reply",title:"The mail about the **salaries 2027** shows the right address of Lily. To which address would your answer go?",detail:"`View source`, or `~/mail/salary.eml` in the terminal",type:"answer_submitted",prompt:"Address",accept:["lily.bright@staff-files.example"],see:{t:"The source of a mail",id:"s-the-source-of-a-mail"},near:[{k:"ans",v:"lily.bright@harbourline.lab",html:"This is the address that you see, in <code>From</code>. Look for the line <code>Reply-To</code>."},{k:"ans",v:"bounce@mailer77.example",html:"This is the address for errors, in <code>Return-Path</code>. Look for <code>Reply-To</code>."}],hints:["Open the mail and press <code>View source</code>. Or in the terminal: <code>less ~/mail/salary.eml</code>.","Look for the line that begins with <code>Reply-To</code>.",'The answer would go to <strong><a href="mailto:lily.bright@staff-files.example" target="_blank" rel="noopener noreferrer">lily.bright@staff-files.example</a></strong>.'],learnHtml:"This one is better than the others: the address is exactly the one of Lily. A sender can write any address there, like on a paper envelope. So you have to look at the notes that the servers made.",answer:{v:"lily.bright@staff-files.example"},titleHtml:"The mail about the <strong>salaries 2027</strong> shows the right address of Lily. To which address would your answer go?",detailHtml:"<code>View source</code>, or <code>~/mail/salary.eml</code> in the terminal"},{id:"check",title:"Which of the three checks in its source has the result `fail`?",type:"answer_submitted",prompt:"SPF, DKIM or DMARC",accept:["dmarc","dmarc=fail","dmarc fail"],see:{t:"The source of a mail",id:"s-the-source-of-a-mail"},near:[{k:"ans",v:"spf",html:"SPF says pass, for <code>mailer77.example</code>. Which one says fail?"},{k:"ans",v:"dkim",html:"DKIM says pass, for <code>mailer77.example</code>. Which one says fail?"}],hints:["The lines come after <code>Authentication-Results</code>.","<code>grep fail ~/mail/salary.eml</code>","It is <strong>DMARC</strong>: <code>dmarc=fail header.from=harbourline.lab</code>."],learnHtml:"Our own mail server has examined the mail and written down three results. Two of them are fine, but for the domain <code>mailer77.example</code>. Only one of them compares this with the sender that you see on the screen.",answer:{v:"dmarc"},titleHtml:"Which of the three checks in its source has the result <code>fail</code>?"},{id:"rope",title:"18,400 pounds, and a new bank. What do you do with the mail of **Keller Ropes**? Press `Reply` and choose",type:"simulated_state",condition:"mail.rope.reply == call",see:{t:"A second way",id:"s-a-second-way"},near:[{k:"if",cond:"mail.rope.reply == pay",html:"The money is gone. In real life, call the bank within minutes. Press <code>Reset</code> to try it again."},{k:"if",cond:"mail.rope.reply == ask",html:"He says yes, of course. You asked the thief. Press <code>Reset</code> to try it again, and use a way that he does not control."},{k:"if",cond:"mail.rope == reported",html:"Reported, good. But 18,400 pounds are due on Friday. Open it in the folder <code>Reported</code>, press <code>Reply</code> and choose."}],hints:["Compare the address with the name of the company: <code>keller-r0pes</code>.","Would it help to ask the writer of a false mail if it is false?","Press <code>Reply</code> and choose <code>Do not answer. Call Keller Ropes on the number in our own files</code>."],learnHtml:"The most expensive trick of all needs no malware. Somebody has read a real conversation, bought a domain that looks similar, and answered at the right moment. If the money goes out, it is gone. How do you find out the truth?",answer:{steps:["Press <code>Reply</code> and choose `Do not answer.","Call Keller Ropes on the number in our own files`."]},titleHtml:"18,400 pounds, and a new bank. What do you do with the mail of <strong>Keller Ropes</strong>? Press <code>Reply</code> and choose"},{id:"all",title:"Six of the mails are dangerous. Report the rest, and leave the honest ones alone",type:"simulated_state",condition:"mail.caught == 6",see:{t:"Three looks at a mail",id:"s-three-looks-at-a-mail"},near:[{k:"if",cond:"mail.false >= 1",html:"One of the mails that you reported was honest. It is back in the inbox, with the reason in the message. Look at address and link before you press the button."},{k:"if",cond:"mail.caught == 5",html:"One is still missing. Did you report Keller Ropes as well?"}],hints:["Dangerous are: mailbox, gift cards, bank details, and three more.","Is anybody waiting for a parcel? Do we need parking permits? And you know the one about the salaries already.","Report <code>We could not deliver your parcel</code>, <code>Your parking permit ends today</code>, <code>Salaries 2027</code>, and the mail of Keller Ropes."],learnHtml:"Now go through the rest. Be careful in both directions: if you report every mail that is loud or urgent, the security team drowns in work, and the storm warning lands in the bin. Look at the sender, the link, and what it wants.",answer:{steps:["Report <code>We could not deliver your parcel</code>, <code>Your parking permit ends today</code>, <code>Salaries 2027</code>, and the mail of Keller Ropes."]},titleHtml:"Six of the mails are dangerous. Report the rest, and leave the honest ones alone"},{id:"scenes",title:"Not everything comes by mail. Open **Scenes of the week**, and judge all five",type:"simulated_state",condition:"case.solved == 5",see:{t:"Attacks on people",id:"s-attacks-on-people"},near:[{k:"if",cond:"case.solved == 4",html:"Four are right. One still has a red note."}],hints:["Open the window <code>Scenes of the week</code> (the icon is a folder with a lens).","A stick on the ground is a bait. A call is vishing, a text message is smishing. Somebody who walks in behind you is tailgating, and a false story is pretexting.","Feelings: the stick uses curiosity, the bank and the toll use fear, the coffees use politeness, the auditor uses respect."],learnHtml:"Five short scenes from this week. In each of them, somebody wants something. Give the trick its name, and then find the feeling that it uses. If you know the feeling, you notice it the next time in yourself.",answer:{steps:["Feelings: the stick uses curiosity, the bank and the toll use fear, the coffees use politeness, the auditor uses respect."]},titleHtml:"Not everything comes by mail. Open <strong>Scenes of the week</strong>, and judge all five"},{id:"paige",title:"There is a new mail from Paige. Answer her in a way that helps her and the company",type:"simulated_state",condition:"mail.paige.reply == help",see:{t:"A culture in which people speak",id:"s-a-culture-in-which-people-speak"},near:[{k:"if",cond:"mail.paige.reply == blame",html:"&quot;I should have said nothing.&quot; She will remember that. Press <code>Reset</code> to try it again."},{k:"if",cond:"mail.paige.reply == wait",html:"The stranger has her password, and he does not wait. Press <code>Reset</code> to try it again."}],hints:["Open her mail and press <code>Reply</code>.","She needs two things: that nobody shouts at her, and that somebody tells her what to do now.","<code>Thank you for telling me at once</code>"],learnHtml:"Paige did two things today: she typed her password into a false page, and she told you after one hour. The first one can be repaired. The second one is worth more than any product you can buy. What she hears now decides if she tells you the next time.",answer:{steps:["<code>Thank you for telling me at once</code>"]},titleHtml:"There is a new mail from Paige. Answer her in a way that helps her and the company"},{id:"log",title:"She typed her password at 08:31. When did a stranger use it for the first time?",detail:"`~/logs/mail-signin.log`. Paige is always at `10.20.4.52`",type:"answer_submitted",prompt:"hh:mm",accept:["08:33","8:33","08:33:40"],see:{t:"When it has happened",id:"s-when-it-has-happened"},near:[{k:"ans",v:"08:34",html:"This is the second line of the stranger. When did he come in?"},{k:"prog",name:"grep"}],hints:["<code>grep paige ~/logs/mail-signin.log</code>","Take away her own address: <code>grep paige ~/logs/mail-signin.log | grep -v 10.20.4.52</code>","At <strong>08:33</strong>, two minutes later. And then he let all her mail be forwarded to himself."],learnHtml:"Now look into the log of the mail server. Paige always signs in from her own computer. Every other address is not her. Look also at what the stranger did in the first minute.",answer:{v:"08:33"},titleHtml:"She typed her password at 08:31. When did a stranger use it for the first time?",detailHtml:"<code>~/logs/mail-signin.log</code>. Paige is always at <code>10.20.4.52</code>"},{id:"culture",title:"Every month, Martin sends a harmless false mail to all. In which month did more people report it than click on it, for the first time?",detail:"`~/logs/phishing-tests.csv`. Look also at the last column",type:"answer_submitted",prompt:"2026-..",accept:["2026-06","june","june 2026","6"],see:{t:"A culture in which people speak",id:"s-a-culture-in-which-people-speak"},near:[{k:"ans",v:"2026-05",html:"Three clicked and three reported. That is equal, not more."},{k:"ans",v:"2026-04",html:"Three clicked and two reported. Go further down."}],hints:["<code>cat ~/logs/phishing-tests.csv</code>. Column 3 is clicked, column 4 is reported.","In May it was 3 against 3.","In <strong>2026-06</strong>, 7 people reported it and 2 clicked. The first warning came after 12 minutes."],learnHtml:"Eight months, fourteen people, and the same kind of test. Until March, those who clicked were put to shame. Since April, everybody who reports gets a thank you. Compare the two halves of the table, and also the column with the minutes.",answer:{v:"2026-06"},titleHtml:"Every month, Martin sends a harmless false mail to all. In which month did more people report it than click on it, for the first time?",detailHtml:"<code>~/logs/phishing-tests.csv</code>. Look also at the last column"}],flags:[],quiz:[{id:"q1",prompt:"A link shows `https://www.bank.example` and leads to `https://www.bank.example.login-now.example/`. Who owns the page?",options:["The owner of login-now.example","The bank and the other company together","Nobody, because the address is not valid","The bank, because its name comes first"],correct:0,explanation:"Read a name from the right. The last two parts decide here. Everything in front of them can be chosen freely by the owner.",promptHtml:"A link shows <code>https://www.bank.example</code> and leads to <code>https://www.bank.example.login-now.example/</code>. Who owns the page?",optionsHtml:["The owner of login-now.example","The bank and the other company together","Nobody, because the address is not valid","The bank, because its name comes first"],explHtml:"Read a name from the right. The last two parts decide here. Everything in front of them can be chosen freely by the owner."},{id:"q2",prompt:"SPF, DKIM and DMARC of a mail are all `pass`. What does that prove?",options:["The attachment was checked for malware","The person with this name has written it","The mail really comes from the domain in its address","The mail is honest"],correct:2,explanation:"The checks tell you about the domain, not about the intention. A swindler with his own domain passes all three of them.",promptHtml:"SPF, DKIM and DMARC of a mail are all <code>pass</code>. What does that prove?",optionsHtml:["The attachment was checked for malware","The person with this name has written it","The mail really comes from the domain in its address","The mail is honest"],explHtml:"The checks tell you about the domain, not about the intention. A swindler with his own domain passes all three of them."},{id:"q3",prompt:"A supplier writes that his bank account has changed. What is the right check?",options:["Look if the logo in the mail is the right one","Answer the mail and ask if it is true","Call the number at the end of the mail","Call him on a number that you already had"],correct:3,explanation:"Use a second way that the attacker does not control. The mail, its logo and the number in it all come from the same person.",promptHtml:"A supplier writes that his bank account has changed. What is the right check?",optionsHtml:["Look if the logo in the mail is the right one","Answer the mail and ask if it is true","Call the number at the end of the mail","Call him on a number that you already had"],explHtml:"Use a second way that the attacker does not control. The mail, its logo and the number in it all come from the same person."},{id:"q4",prompt:"A colleague reports that he has typed his password into a false page. What helps the company most in the long run?",options:["Thank him, and help him at once","His name on the notice board, so that the others learn from it","Take away his access to mail","A fine, so that all people are more careful from now on"],correct:0,explanation:"Everybody clicks one day. What counts is that you hear about it in minutes and not in months. People who are punished keep quiet.",promptHtml:"A colleague reports that he has typed his password into a false page. What helps the company most in the long run?",optionsHtml:["Thank him, and help him at once","His name on the notice board, so that the others learn from it","Take away his access to mail","A fine, so that all people are more careful from now on"],explHtml:"Everybody clicks one day. What counts is that you hear about it in minutes and not in months. People who are punished keep quiet."},{id:"q5",prompt:"Which sign do most tricks on people have in common?",options:["They come from abroad","Bad spelling","Pressure: hurry, fear or secrecy","They always contain an attachment"],correct:2,explanation:'Spelling is often perfect today. But hurry, fear and "tell nobody" have the same purpose as ever: you should not think, and not ask.',promptHtml:"Which sign do most tricks on people have in common?",optionsHtml:["They come from abroad","Bad spelling","Pressure: hurry, fear or secrecy","They always contain an attachment"],explHtml:"Spelling is often perfect today. But hurry, fear and &quot;tell nobody&quot; have the same purpose as ever: you should not think, and not ask."}],groups:[{title:"One mail under the lamp",checks:["sender","link","first"]},{title:"They know your names",checks:["gift","reply","check","rope","all"]},{title:"Not only by mail",checks:["scenes"]},{title:"When somebody clicked",checks:["paige","log","culture"]}],walk:`<ol>
<li>Open the mail, press <code>Details</code>: <code>harbourl1ne-support.example</code>, with a one.</li>
<li>The link shows our mail server, but leads to <code>mail-check.example</code>.</li>
<li>Press <code>Report</code>.</li>
<li>The gift cards come from <code>freemail.example</code>. Look at the details, and report it.</li>
<li><code>View source</code> of the salary mail: <code>Reply-To</code> is <code>lily.bright@staff-files.example</code>.</li>
<li>In the same place: <code>dmarc=fail</code>.</li>
<li>Keller Ropes: <code>Reply</code>, then <code>Do not answer. Call Keller Ropes on the number in our own files</code>.</li>
<li>Report the mails of Keller Ropes, about the salaries, the parcel and the parking permit.</li>
<li>Scenes: the stick is baiting (curiosity), the bank is vishing (fear), the coffees are tailgating (politeness), the toll is smishing (fear), the auditor is pretexting (respect).</li>
<li>Paige: <code>Thank you for telling me at once</code>.</li>
<li><code>grep paige ~/logs/mail-signin.log | grep -v 10.20.4.52</code>: at 08:33.</li>
<li><code>cat ~/logs/phishing-tests.csv</code>: in June, 7 reported and 2 clicked.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What social engineering is, and which feelings it uses</li>
<li>How to read the sender, the link and the source of a mail</li>
<li>Why a check that passes does not make a mail honest</li>
<li>What to do when somebody has clicked</li>
</ul>
<h2 id="s-attacks-on-people">Attacks on people</h2>
<p><strong>Social engineering</strong> means to trick people into doing something that they would not do otherwise. It is often easier than any attack on a computer. The idea is old: in 1925 a man named Victor Lustig sold the Eiffel Tower to a scrap dealer. He needed no tools, only a letter, a suit and a secret.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>How it reaches you</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Phishing</strong></td>
<td>A false mail to very many people</td>
</tr>
<tr>
<td><strong>Spear phishing</strong></td>
<td>A false mail that was written for exactly you</td>
</tr>
<tr>
<td><strong>Business email compromise</strong> (BEC)</td>
<td>A false or stolen mailbox of a boss or a supplier asks for money</td>
</tr>
<tr>
<td><strong>Vishing</strong></td>
<td>A telephone call</td>
</tr>
<tr>
<td><strong>Smishing</strong></td>
<td>A text message</td>
</tr>
<tr>
<td><strong>Baiting</strong></td>
<td>Something that you find, such as a USB stick</td>
</tr>
<tr>
<td><strong>Tailgating</strong></td>
<td>Somebody walks in behind you</td>
</tr>
<tr>
<td><strong>Pretexting</strong></td>
<td>An invented story: the auditor, the technician, the new colleague</td>
</tr>
</tbody></table></div>
<p>They all press the same buttons: <strong>fear</strong> (&quot;your account will be deleted&quot;), <strong>hurry</strong> (&quot;until noon&quot;), <strong>respect</strong> (&quot;I am from the audit&quot;), <strong>politeness</strong>, <strong>curiosity</strong>, <strong>hope for money</strong>. And often <strong>secrecy</strong>: &quot;please do not tell the others&quot;. This last one should ring every bell. Honest people do not mind if you ask a colleague.</p>
<h2 id="s-three-looks-at-a-mail">Three looks at a mail</h2>
<p><strong>1. Who sent it?</strong> The name can be typed by anybody. What counts is the address, and in the address the part behind the @. Read it slowly, letter by letter:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Looks like</th>
<th>Is</th>
</tr>
</thead>
<tbody><tr>
<td>harbourline</td>
<td>harbourl<strong>1</strong>ne, with a one</td>
</tr>
<tr>
<td>keller-ropes</td>
<td>keller-r<strong>0</strong>pes, with a zero</td>
</tr>
<tr>
<td>harbourline.lab</td>
<td>harbourline-support.example, a different domain</td>
</tr>
</tbody></table></div>
<p><strong>2. Where does the link lead?</strong> The text of a link can be anything, even another address. Hold the mouse over it, and the program shows the target at the bottom of the window. On a phone, press and hold the link.</p>
<p>Read the name of a server <strong>from the right</strong>:</p>
<pre><code>https://mail.harbourline.lab.mail-check.example/login
        ------------------- -------------------
        chosen freely       somebody registered this domain
</code></pre>
<p>Everything up to the first single slash belongs to the name. The last two parts decide here: this page belongs to the owner of <code>mail-check.example</code>. (Some countries use three parts, such as <code>name.co.uk</code>.)</p>
<p><strong>3. What does it want?</strong> Would this person ask for this, in this way? A password, a code, money, gift cards, an attachment that must be opened today: stop, and check it in another way.</p>
<p>Bad spelling was a good sign once. Today many false mails are written perfectly. And a mail that is loud and urgent can be honest: a storm warning, for example.</p>
<h2 id="s-attachments">Attachments</h2>
<p>Look at the <strong>last</strong> ending of a file name. <code>delivery-note.pdf.exe</code> is a program that wants to look like a document. Many computers hide the last ending, so switch it on. An attached web page (<code>.html</code>) is popular as well, because it can show a false sign-in without any website.</p>
<h2 id="s-the-source-of-a-mail">The source of a mail</h2>
<p>Every mail carries an envelope with notes from the servers. Mail programs hide it. Choose <code>View source</code> (other programs call it &quot;Show original&quot; or &quot;View message source&quot;). Here it is shortened:</p>
<pre><code>Return-Path: &lt;bounce@mailer77.example&gt;
Received: from mailer77.example (mailer77.example [203.0.113.142])
        by mx.harbourline.lab ...
Authentication-Results: mx.harbourline.lab;
        spf=pass smtp.mailfrom=mailer77.example;
        dkim=pass header.d=mailer77.example;
        dmarc=fail header.from=harbourline.lab
From: &quot;Lily Bright&quot; &lt;lily.bright@harbourline.lab&gt;
Reply-To: &lt;lily.bright@staff-files.example&gt;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Tells you</th>
</tr>
</thead>
<tbody><tr>
<td><code>Received</code></td>
<td>Which server handed the mail over. The top one was written by our own server, so you can trust it</td>
</tr>
<tr>
<td><code>From</code></td>
<td>What you see as the sender. The writer of the mail chooses it</td>
</tr>
<tr>
<td><code>Reply-To</code></td>
<td>Where your answer goes. It can be a different place</td>
</tr>
<tr>
<td><strong>SPF</strong></td>
<td>May this server send mails for the domain in the envelope (<code>mailfrom</code>)?</td>
</tr>
<tr>
<td><strong>DKIM</strong></td>
<td>Does the signature of the domain <code>header.d</code> fit?</td>
</tr>
<tr>
<td><strong>DMARC</strong></td>
<td>Do SPF or DKIM fit to the domain that you <strong>see</strong> in <code>From</code>?</td>
</tr>
</tbody></table></div>
<p>In this example, SPF and DKIM pass, but for <code>mailer77.example</code>. Only DMARC compares it with the sender that you see, and says no.</p>
<p>And the other way round: a swindler who owns <code>keller-r0pes.example</code> can set up all three correctly. <strong>Pass means: it comes from this domain. It does not mean: it is honest.</strong></p>
<h2 id="s-a-second-way">A second way</h2>
<p>For money, passwords and data there is one rule that beats all others: <strong>check it in a second way that the writer does not control.</strong> Call the supplier on the number that you have had for years, not on the one in the mail. Walk to Mary&#39;s office. If it is genuine, nobody will be angry.</p>
<p>Good companies make it a fixed rule: a new bank account is never accepted without a call, no matter who asks. Then nobody has to decide under pressure.</p>
<h2 id="s-when-it-has-happened">When it has happened</h2>
<p>Everybody clicks one day. Then every minute counts:</p>
<ol>
<li><strong>Tell the security team at once.</strong> Not in the evening.</li>
<li>Change the password, on another computer, everywhere where it was used.</li>
<li>The team ends all open sessions and looks into the log: who signed in, from where, and were there new rules that forward mail?</li>
<li>Warn the others who got the same mail.</li>
</ol>
<h2 id="s-a-culture-in-which-people-speak">A culture in which people speak</h2>
<p>Look at the numbers in this lab. When those who clicked stood on the notice board, the first warning came after hours, or never. When every report was answered with a thank you, it came within minutes.</p>
<p>A <strong>security culture</strong> is what people do when nobody is watching. You do not get it with fear. It grows when</p>
<ul>
<li>reporting is easy, one button, and somebody answers,</li>
<li>a mistake is a reason to help, and not to punish,</li>
<li>the bosses follow the same rules,</li>
<li>rules are so good that nobody wants to walk around them.</li>
</ul>
<p>False mails as a test can help to measure. Use them to see how fast warnings come, not to hunt people.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.ncsc.gov.uk/guidance/phishing" target="_blank" rel="noopener noreferrer">NCSC: Phishing attacks, defending your organisation</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/177/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-177 Rev. 1: Trustworthy Email</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/50/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-50 Rev. 1: Building a Cybersecurity and Privacy Learning Program</a></li>
<li><a href="https://en.wikipedia.org/wiki/Victor_Lustig" target="_blank" rel="noopener noreferrer">The man who sold the Eiffel Tower</a></li>
</ul>
`,module:"19-security-concepts"},{schema_version:1,id:"06-malware",title:"Malware, by what it does",summary:"Eight samples lie in quarantine, and nobody has given them a name. Read what they did in the test computer, sort them into families, and find the traces of three more in the logs of the company.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["malware","worm","virus","trojan","ransomware","rootkit","botnet","spyware","cryptominer","indicators","logs"],objectives:["Tell the malware families apart by their behaviour","Find the first infected computer in a firewall log","Recognise a program that calls home","Choose the right backup after ransomware"],standards:{nist:["SP 800-83r1"],mitre_attack:["T1486","T1496.001","T1071.001","T1056.001","T1014","T1210","T1204.002"],cis:["Control 10"]},lesson:"lesson.md",desktop:{machine:"win",kits:["risk"],term:"powershell",apps:["dossier","powershell","taskmgr","files","editor","guide"],open:["dossier"],banner:!1,notify:{title:"Eight things without a name",body:"Martin: These come from the quarantine of the harbour association. Somebody let them run in a test computer and wrote down what happened. There is nothing dangerous here, only the notes. Can you sort them?",icon:"dossier"},files:[{path:"C:\\Logs\\README.txt",content:`firewall.csv     connections that our firewall saw between 06:00 and 06:30\r
proxy.csv        web requests of the office, 08:00 to 08:30\r
fileserver.csv   what happened to files in the night\r
backups.csv      our backups\r
known-bad.txt    fingerprints of known malware, from the harbour association\r
`,age:1},{path:"C:\\Logs\\firewall.csv",content:`time,source,target,port,action\r
2026-11-18 06:00:02,10.20.4.41,10.20.4.20,80,allowed\r
2026-11-18 06:00:25,10.20.4.52,10.20.4.17,80,allowed\r
2026-11-18 06:00:32,10.20.4.31,10.20.4.60,443,allowed\r
2026-11-18 06:01:00,10.20.4.34,10.20.4.25,443,allowed\r
2026-11-18 06:01:05,10.20.4.52,10.20.4.17,443,allowed\r
2026-11-18 06:01:42,10.20.4.52,10.20.4.17,53,allowed\r
2026-11-18 06:01:52,10.20.4.112,10.20.4.17,443,allowed\r
2026-11-18 06:02:14,10.20.4.71,10.20.4.31,445,refused\r
2026-11-18 06:02:16,10.20.4.71,10.20.4.34,445,refused\r
2026-11-18 06:02:17,10.20.4.71,10.20.4.41,445,refused\r
2026-11-18 06:02:20,10.20.4.71,10.20.4.52,445,refused\r
2026-11-18 06:02:23,10.20.4.71,10.20.4.58,445,refused\r
2026-11-18 06:02:24,10.20.4.71,10.20.4.66,445,refused\r
2026-11-18 06:02:25,10.20.4.71,10.20.4.112,445,refused\r
2026-11-18 06:02:27,10.20.4.71,10.20.4.31,445,refused\r
2026-11-18 06:02:30,10.20.4.71,10.20.4.71,445,refused\r
2026-11-18 06:02:33,10.20.4.71,10.20.4.74,445,refused\r
2026-11-18 06:02:35,10.20.4.71,10.20.4.95,445,refused\r
2026-11-18 06:02:38,10.20.4.71,10.20.4.80,445,refused\r
2026-11-18 06:02:39,10.20.4.31,10.20.4.17,443,allowed\r
2026-11-18 06:02:40,10.20.4.71,10.20.4.56,445,allowed\r
2026-11-18 06:02:42,10.20.4.71,10.20.4.48,445,refused\r
2026-11-18 06:02:45,10.20.4.71,10.20.4.58,445,refused\r
2026-11-18 06:02:48,10.20.4.71,10.20.4.27,445,refused\r
2026-11-18 06:02:49,10.20.4.71,10.20.4.39,445,allowed\r
2026-11-18 06:02:50,10.20.4.71,10.20.4.77,445,refused\r
2026-11-18 06:02:52,10.20.4.71,10.20.4.118,445,refused\r
2026-11-18 06:02:53,10.20.4.71,10.20.4.108,445,refused\r
2026-11-18 06:02:56,10.20.4.71,10.20.4.84,445,refused\r
2026-11-18 06:02:57,10.20.4.71,10.20.4.66,445,refused\r
2026-11-18 06:03:00,10.20.4.71,10.20.4.33,445,refused\r
2026-11-18 06:03:02,10.20.4.112,10.20.4.53,993,allowed\r
2026-11-18 06:03:03,10.20.4.71,10.20.4.47,445,refused\r
2026-11-18 06:03:06,10.20.4.71,10.20.4.66,445,refused\r
2026-11-18 06:03:09,10.20.4.71,10.20.4.16,445,refused\r
2026-11-18 06:03:12,10.20.4.71,10.20.4.41,445,refused\r
2026-11-18 06:03:13,10.20.4.71,10.20.4.63,445,refused\r
2026-11-18 06:03:16,10.20.4.71,10.20.4.28,445,refused\r
2026-11-18 06:03:17,10.20.4.71,10.20.4.26,445,refused\r
2026-11-18 06:03:20,10.20.4.71,10.20.4.44,445,refused\r
2026-11-18 06:03:23,10.20.4.71,10.20.4.81,445,refused\r
2026-11-18 06:03:25,10.20.4.41,10.20.4.17,443,allowed\r
2026-11-18 06:03:26,10.20.4.71,10.20.4.50,445,refused\r
2026-11-18 06:03:29,10.20.4.71,10.20.4.18,445,allowed\r
2026-11-18 06:03:30,10.20.4.71,10.20.4.8,445,refused\r
2026-11-18 06:03:32,10.20.4.71,10.20.4.97,445,refused\r
2026-11-18 06:03:33,10.20.4.52,10.20.4.53,993,allowed\r
2026-11-18 06:03:33,10.20.4.71,10.20.4.58,445,refused\r
2026-11-18 06:03:36,10.20.4.71,10.20.4.13,445,refused\r
2026-11-18 06:03:38,10.20.4.71,10.20.4.115,445,refused\r
2026-11-18 06:03:39,10.20.4.71,10.20.4.60,993,allowed\r
2026-11-18 06:03:40,10.20.4.71,10.20.4.108,445,refused\r
2026-11-18 06:03:42,10.20.4.71,10.20.4.68,445,refused\r
2026-11-18 06:03:44,10.20.4.71,10.20.4.92,445,allowed\r
2026-11-18 06:03:47,10.20.4.71,10.20.4.26,445,refused\r
2026-11-18 06:03:49,10.20.4.71,10.20.4.59,445,refused\r
2026-11-18 06:03:50,10.20.4.71,10.20.4.24,445,refused\r
2026-11-18 06:03:52,10.20.4.71,10.20.4.17,445,refused\r
2026-11-18 06:03:53,10.20.4.71,10.20.4.48,445,refused\r
2026-11-18 06:03:55,10.20.4.71,10.20.4.59,445,refused\r
2026-11-18 06:03:57,10.20.4.71,10.20.4.34,445,refused\r
2026-11-18 06:04:00,10.20.4.71,10.20.4.55,445,refused\r
2026-11-18 06:04:02,10.20.4.71,10.20.4.79,445,refused\r
2026-11-18 06:04:03,10.20.4.71,10.20.4.64,445,refused\r
2026-11-18 06:04:05,10.20.4.66,10.20.4.60,993,allowed\r
2026-11-18 06:04:05,10.20.4.71,10.20.4.65,445,refused\r
2026-11-18 06:04:07,10.20.4.71,10.20.4.61,445,refused\r
2026-11-18 06:04:10,10.20.4.71,10.20.4.22,445,refused\r
2026-11-18 06:04:12,10.20.4.71,10.20.4.79,445,refused\r
2026-11-18 06:04:14,10.20.4.71,10.20.4.52,445,refused\r
2026-11-18 06:04:16,10.20.4.71,10.20.4.22,445,refused\r
2026-11-18 06:04:18,10.20.4.71,10.20.4.81,445,allowed\r
2026-11-18 06:04:19,10.20.4.71,10.20.4.25,445,refused\r
2026-11-18 06:04:20,10.20.4.71,10.20.4.74,445,refused\r
2026-11-18 06:04:22,10.20.4.71,10.20.4.49,445,allowed\r
2026-11-18 06:04:25,10.20.4.71,10.20.4.65,445,refused\r
2026-11-18 06:04:26,10.20.4.71,10.20.4.26,445,allowed\r
2026-11-18 06:04:27,10.20.4.71,10.20.4.80,445,refused\r
2026-11-18 06:04:30,10.20.4.71,10.20.4.102,445,refused\r
2026-11-18 06:04:31,10.20.4.71,10.20.4.62,445,refused\r
2026-11-18 06:04:32,10.20.4.71,10.20.4.48,445,refused\r
2026-11-18 06:04:35,10.20.4.71,10.20.4.33,445,refused\r
2026-11-18 06:04:38,10.20.4.71,10.20.4.6,445,refused\r
2026-11-18 06:04:39,10.20.4.71,10.20.4.93,445,refused\r
2026-11-18 06:04:41,10.20.4.71,10.20.4.63,445,refused\r
2026-11-18 06:04:42,10.20.4.41,10.20.4.60,443,allowed\r
2026-11-18 06:04:44,10.20.4.71,10.20.4.10,445,refused\r
2026-11-18 06:04:45,10.20.4.71,10.20.4.72,445,refused\r
2026-11-18 06:04:46,10.20.4.71,10.20.4.12,445,refused\r
2026-11-18 06:04:48,10.20.4.71,10.20.4.118,445,refused\r
2026-11-18 06:04:51,10.20.4.71,10.20.4.116,445,refused\r
2026-11-18 06:04:52,10.20.4.71,10.20.4.90,445,refused\r
2026-11-18 06:04:53,10.20.4.71,10.20.4.19,445,refused\r
2026-11-18 06:04:55,10.20.4.71,10.20.4.58,445,refused\r
2026-11-18 06:04:58,10.20.4.71,10.20.4.59,445,refused\r
2026-11-18 06:05:01,10.20.4.71,10.20.4.93,445,refused\r
2026-11-18 06:05:03,10.20.4.71,10.20.4.104,445,allowed\r
2026-11-18 06:05:05,10.20.4.71,10.20.4.38,445,allowed\r
2026-11-18 06:05:06,10.20.4.31,10.20.4.17,443,allowed\r
2026-11-18 06:05:07,10.20.4.58,10.20.4.60,443,allowed\r
2026-11-18 06:05:08,10.20.4.71,10.20.4.12,445,refused\r
2026-11-18 06:05:10,10.20.4.71,10.20.4.37,445,allowed\r
2026-11-18 06:05:12,10.20.4.71,10.20.4.57,445,refused\r
2026-11-18 06:05:15,10.20.4.71,10.20.4.6,445,refused\r
2026-11-18 06:05:18,10.20.4.71,10.20.4.106,445,refused\r
2026-11-18 06:05:21,10.20.4.71,10.20.4.70,445,refused\r
2026-11-18 06:05:27,10.20.4.52,10.20.4.17,443,allowed\r
2026-11-18 06:05:58,10.20.4.58,10.20.4.53,80,allowed\r
2026-11-18 06:06:21,10.20.4.31,10.20.4.60,993,allowed\r
2026-11-18 06:06:35,10.20.4.112,10.20.4.20,993,allowed\r
2026-11-18 06:07:00,10.20.4.52,10.20.4.53,443,allowed\r
2026-11-18 06:07:01,10.20.4.52,10.20.4.25,443,allowed\r
2026-11-18 06:07:08,10.20.4.52,10.20.4.17,53,allowed\r
2026-11-18 06:07:13,10.20.4.34,10.20.4.17,443,allowed\r
2026-11-18 06:07:18,10.20.4.66,10.20.4.60,993,allowed\r
2026-11-18 06:07:32,10.20.4.34,10.20.4.20,53,allowed\r
2026-11-18 06:07:56,10.20.4.58,10.20.4.53,80,allowed\r
2026-11-18 06:07:57,10.20.4.34,10.20.4.25,993,allowed\r
2026-11-18 06:08:16,10.20.4.31,10.20.4.25,993,allowed\r
2026-11-18 06:08:44,10.20.4.41,10.20.4.20,993,allowed\r
2026-11-18 06:09:22,10.20.4.58,10.20.4.53,53,allowed\r
2026-11-18 06:09:27,10.20.4.71,10.20.4.60,443,allowed\r
2026-11-18 06:09:28,10.20.4.71,10.20.4.17,993,allowed\r
2026-11-18 06:09:31,10.20.4.58,10.20.4.31,445,refused\r
2026-11-18 06:09:32,10.20.4.58,10.20.4.34,445,refused\r
2026-11-18 06:09:35,10.20.4.58,10.20.4.41,445,refused\r
2026-11-18 06:09:36,10.20.4.58,10.20.4.52,445,refused\r
2026-11-18 06:09:38,10.20.4.58,10.20.4.66,445,refused\r
2026-11-18 06:09:39,10.20.4.58,10.20.4.71,445,refused\r
2026-11-18 06:09:40,10.20.4.58,10.20.4.112,445,refused\r
2026-11-18 06:09:41,10.20.4.58,10.20.4.31,445,refused\r
2026-11-18 06:09:44,10.20.4.58,10.20.4.65,445,refused\r
2026-11-18 06:09:46,10.20.4.58,10.20.4.11,445,refused\r
2026-11-18 06:09:47,10.20.4.58,10.20.4.5,445,refused\r
2026-11-18 06:09:48,10.20.4.58,10.20.4.21,445,refused\r
2026-11-18 06:09:51,10.20.4.58,10.20.4.21,445,refused\r
2026-11-18 06:09:52,10.20.4.58,10.20.4.51,445,allowed\r
2026-11-18 06:09:53,10.20.4.58,10.20.4.60,53,allowed\r
2026-11-18 06:09:55,10.20.4.58,10.20.4.91,445,refused\r
2026-11-18 06:09:57,10.20.4.58,10.20.4.18,445,refused\r
2026-11-18 06:09:58,10.20.4.31,10.20.4.17,53,allowed\r
2026-11-18 06:09:59,10.20.4.58,10.20.4.98,445,allowed\r
2026-11-18 06:10:02,10.20.4.58,10.20.4.73,445,refused\r
2026-11-18 06:10:05,10.20.4.58,10.20.4.105,445,refused\r
2026-11-18 06:10:07,10.20.4.58,10.20.4.99,445,refused\r
2026-11-18 06:10:09,10.20.4.58,10.20.4.69,445,refused\r
2026-11-18 06:10:12,10.20.4.58,10.20.4.110,445,refused\r
2026-11-18 06:10:13,10.20.4.58,10.20.4.86,445,refused\r
2026-11-18 06:10:14,10.20.4.71,10.20.4.60,53,allowed\r
2026-11-18 06:10:16,10.20.4.58,10.20.4.84,445,refused\r
2026-11-18 06:10:18,10.20.4.58,10.20.4.49,445,refused\r
2026-11-18 06:10:19,10.20.4.58,10.20.4.21,445,refused\r
2026-11-18 06:10:21,10.20.4.58,10.20.4.19,445,refused\r
2026-11-18 06:10:22,10.20.4.58,10.20.4.3,445,refused\r
2026-11-18 06:10:23,10.20.4.58,10.20.4.9,445,refused\r
2026-11-18 06:10:24,10.20.4.58,10.20.4.71,445,refused\r
2026-11-18 06:10:25,10.20.4.58,10.20.4.78,445,refused\r
2026-11-18 06:10:27,10.20.4.58,10.20.4.30,445,refused\r
2026-11-18 06:10:30,10.20.4.58,10.20.4.74,445,refused\r
2026-11-18 06:10:31,10.20.4.58,10.20.4.39,445,refused\r
2026-11-18 06:10:34,10.20.4.58,10.20.4.94,445,refused\r
2026-11-18 06:10:37,10.20.4.58,10.20.4.23,445,refused\r
2026-11-18 06:10:40,10.20.4.58,10.20.4.16,445,allowed\r
2026-11-18 06:10:43,10.20.4.58,10.20.4.8,445,refused\r
2026-11-18 06:10:45,10.20.4.31,10.20.4.25,53,allowed\r
2026-11-18 06:10:46,10.20.4.58,10.20.4.98,445,allowed\r
2026-11-18 06:10:49,10.20.4.58,10.20.4.56,445,refused\r
2026-11-18 06:10:51,10.20.4.58,10.20.4.34,445,refused\r
2026-11-18 06:10:54,10.20.4.58,10.20.4.106,445,refused\r
2026-11-18 06:10:57,10.20.4.58,10.20.4.102,445,refused\r
2026-11-18 06:10:58,10.20.4.58,10.20.4.77,445,refused\r
2026-11-18 06:11:01,10.20.4.58,10.20.4.103,445,refused\r
2026-11-18 06:11:03,10.20.4.66,10.20.4.20,80,allowed\r
2026-11-18 06:11:04,10.20.4.58,10.20.4.92,445,refused\r
2026-11-18 06:11:05,10.20.4.58,10.20.4.68,445,refused\r
2026-11-18 06:11:06,10.20.4.58,10.20.4.84,445,refused\r
2026-11-18 06:11:07,10.20.4.58,10.20.4.90,445,refused\r
2026-11-18 06:11:08,10.20.4.58,10.20.4.99,445,refused\r
2026-11-18 06:11:10,10.20.4.58,10.20.4.90,445,refused\r
2026-11-18 06:11:11,10.20.4.52,10.20.4.20,443,allowed\r
2026-11-18 06:11:11,10.20.4.58,10.20.4.108,445,refused\r
2026-11-18 06:11:12,10.20.4.58,10.20.4.5,445,refused\r
2026-11-18 06:11:13,10.20.4.58,10.20.4.64,445,refused\r
2026-11-18 06:11:14,10.20.4.58,10.20.4.35,445,refused\r
2026-11-18 06:11:16,10.20.4.58,10.20.4.80,445,refused\r
2026-11-18 06:11:16,10.20.4.112,10.20.4.20,53,allowed\r
2026-11-18 06:11:18,10.20.4.58,10.20.4.18,445,refused\r
2026-11-18 06:11:20,10.20.4.112,10.20.4.60,993,allowed\r
2026-11-18 06:11:21,10.20.4.58,10.20.4.33,445,refused\r
2026-11-18 06:11:23,10.20.4.58,10.20.4.78,445,refused\r
2026-11-18 06:11:25,10.20.4.58,10.20.4.82,445,refused\r
2026-11-18 06:11:26,10.20.4.58,10.20.4.34,445,refused\r
2026-11-18 06:11:27,10.20.4.58,10.20.4.6,445,refused\r
2026-11-18 06:11:28,10.20.4.58,10.20.4.15,445,refused\r
2026-11-18 06:11:29,10.20.4.58,10.20.4.105,445,refused\r
2026-11-18 06:11:30,10.20.4.58,10.20.4.17,445,refused\r
2026-11-18 06:11:32,10.20.4.58,10.20.4.62,445,refused\r
2026-11-18 06:11:35,10.20.4.58,10.20.4.69,445,refused\r
2026-11-18 06:11:37,10.20.4.58,10.20.4.103,445,refused\r
2026-11-18 06:11:39,10.20.4.58,10.20.4.84,445,refused\r
2026-11-18 06:11:41,10.20.4.58,10.20.4.119,445,refused\r
2026-11-18 06:12:03,10.20.4.66,10.20.4.25,993,allowed\r
2026-11-18 06:12:12,10.20.4.31,10.20.4.20,443,allowed\r
2026-11-18 06:12:13,10.20.4.31,10.20.4.25,53,allowed\r
2026-11-18 06:12:22,10.20.4.66,10.20.4.20,443,allowed\r
2026-11-18 06:12:30,10.20.4.41,10.20.4.60,53,allowed\r
2026-11-18 06:12:36,10.20.4.112,10.20.4.20,80,allowed\r
2026-11-18 06:13:24,10.20.4.31,10.20.4.17,80,allowed\r
2026-11-18 06:13:32,10.20.4.52,10.20.4.60,443,allowed\r
2026-11-18 06:13:51,10.20.4.66,10.20.4.53,80,allowed\r
2026-11-18 06:14:02,10.20.4.31,10.20.4.60,443,allowed\r
2026-11-18 06:14:15,10.20.4.58,10.20.4.20,80,allowed\r
2026-11-18 06:14:22,10.20.4.58,10.20.4.25,53,allowed\r
2026-11-18 06:14:25,10.20.4.31,10.20.4.17,443,allowed\r
2026-11-18 06:14:46,10.20.4.112,10.20.4.53,443,allowed\r
2026-11-18 06:14:53,10.20.4.58,10.20.4.53,80,allowed\r
2026-11-18 06:14:57,10.20.4.31,10.20.4.20,443,allowed\r
2026-11-18 06:15:05,10.20.4.34,10.20.4.31,445,refused\r
2026-11-18 06:15:06,10.20.4.41,10.20.4.53,53,allowed\r
2026-11-18 06:15:07,10.20.4.34,10.20.4.41,445,refused\r
2026-11-18 06:15:09,10.20.4.34,10.20.4.52,445,refused\r
2026-11-18 06:15:12,10.20.4.34,10.20.4.58,445,refused\r
2026-11-18 06:15:13,10.20.4.34,10.20.4.66,445,refused\r
2026-11-18 06:15:14,10.20.4.34,10.20.4.71,445,refused\r
2026-11-18 06:15:17,10.20.4.34,10.20.4.112,445,refused\r
2026-11-18 06:15:17,10.20.4.66,10.20.4.25,443,allowed\r
2026-11-18 06:15:18,10.20.4.34,10.20.4.31,445,refused\r
2026-11-18 06:15:19,10.20.4.34,10.20.4.13,445,refused\r
2026-11-18 06:15:20,10.20.4.34,10.20.4.18,445,refused\r
2026-11-18 06:15:23,10.20.4.34,10.20.4.8,445,refused\r
2026-11-18 06:15:25,10.20.4.34,10.20.4.64,445,refused\r
2026-11-18 06:15:28,10.20.4.34,10.20.4.44,445,refused\r
2026-11-18 06:15:30,10.20.4.34,10.20.4.113,445,refused\r
2026-11-18 06:15:31,10.20.4.34,10.20.4.104,445,refused\r
2026-11-18 06:15:32,10.20.4.34,10.20.4.7,445,refused\r
2026-11-18 06:15:35,10.20.4.34,10.20.4.80,445,allowed\r
2026-11-18 06:15:38,10.20.4.34,10.20.4.106,445,refused\r
2026-11-18 06:15:41,10.20.4.34,10.20.4.102,445,refused\r
2026-11-18 06:15:42,10.20.4.34,10.20.4.13,445,allowed\r
2026-11-18 06:15:43,10.20.4.34,10.20.4.87,445,refused\r
2026-11-18 06:15:44,10.20.4.34,10.20.4.45,445,allowed\r
2026-11-18 06:15:45,10.20.4.34,10.20.4.106,445,refused\r
2026-11-18 06:15:46,10.20.4.34,10.20.4.25,445,refused\r
2026-11-18 06:15:48,10.20.4.34,10.20.4.112,445,refused\r
2026-11-18 06:15:50,10.20.4.71,10.20.4.17,443,allowed\r
2026-11-18 06:15:51,10.20.4.34,10.20.4.60,445,refused\r
2026-11-18 06:15:51,10.20.4.58,10.20.4.60,443,allowed\r
2026-11-18 06:15:52,10.20.4.34,10.20.4.80,445,refused\r
2026-11-18 06:15:53,10.20.4.34,10.20.4.104,445,refused\r
2026-11-18 06:15:54,10.20.4.34,10.20.4.95,445,allowed\r
2026-11-18 06:15:56,10.20.4.34,10.20.4.82,445,refused\r
2026-11-18 06:15:57,10.20.4.34,10.20.4.37,445,refused\r
2026-11-18 06:15:58,10.20.4.34,10.20.4.85,445,refused\r
2026-11-18 06:16:00,10.20.4.34,10.20.4.82,445,refused\r
2026-11-18 06:16:02,10.20.4.34,10.20.4.3,445,refused\r
2026-11-18 06:16:04,10.20.4.34,10.20.4.14,445,allowed\r
2026-11-18 06:16:05,10.20.4.34,10.20.4.45,445,refused\r
2026-11-18 06:16:07,10.20.4.34,10.20.4.111,445,refused\r
2026-11-18 06:16:08,10.20.4.34,10.20.4.98,445,refused\r
2026-11-18 06:16:10,10.20.4.34,10.20.4.99,445,refused\r
2026-11-18 06:16:11,10.20.4.31,10.20.4.25,443,allowed\r
2026-11-18 06:16:11,10.20.4.34,10.20.4.102,445,allowed\r
2026-11-18 06:16:12,10.20.4.34,10.20.4.115,445,refused\r
2026-11-18 06:16:14,10.20.4.34,10.20.4.59,445,refused\r
2026-11-18 06:16:17,10.20.4.34,10.20.4.18,445,refused\r
2026-11-18 06:16:18,10.20.4.34,10.20.4.35,445,refused\r
2026-11-18 06:16:21,10.20.4.34,10.20.4.53,445,refused\r
2026-11-18 06:16:22,10.20.4.34,10.20.4.71,445,refused\r
2026-11-18 06:16:24,10.20.4.52,10.20.4.20,443,allowed\r
2026-11-18 06:16:25,10.20.4.34,10.20.4.34,445,refused\r
2026-11-18 06:16:28,10.20.4.34,10.20.4.39,445,refused\r
2026-11-18 06:16:30,10.20.4.34,10.20.4.36,445,refused\r
2026-11-18 06:16:30,10.20.4.71,10.20.4.25,53,allowed\r
2026-11-18 06:16:33,10.20.4.34,10.20.4.115,445,refused\r
2026-11-18 06:16:36,10.20.4.34,10.20.4.66,445,refused\r
2026-11-18 06:16:37,10.20.4.34,10.20.4.81,445,refused\r
2026-11-18 06:16:39,10.20.4.34,10.20.4.106,445,refused\r
2026-11-18 06:16:40,10.20.4.34,10.20.4.34,445,refused\r
2026-11-18 06:16:41,10.20.4.34,10.20.4.43,445,refused\r
2026-11-18 06:16:43,10.20.4.31,10.20.4.53,443,allowed\r
2026-11-18 06:16:43,10.20.4.34,10.20.4.75,445,refused\r
2026-11-18 06:16:44,10.20.4.34,10.20.4.37,445,refused\r
2026-11-18 06:16:47,10.20.4.34,10.20.4.40,445,allowed\r
2026-11-18 06:16:48,10.20.4.34,10.20.4.49,445,refused\r
2026-11-18 06:16:51,10.20.4.34,10.20.4.23,445,refused\r
2026-11-18 06:17:06,10.20.4.112,10.20.4.20,993,allowed\r
2026-11-18 06:17:07,10.20.4.31,10.20.4.20,443,allowed\r
2026-11-18 06:17:41,10.20.4.34,10.20.4.60,993,allowed\r
2026-11-18 06:17:52,10.20.4.52,10.20.4.20,80,allowed\r
2026-11-18 06:17:54,10.20.4.66,10.20.4.60,80,allowed\r
2026-11-18 06:18:02,10.20.4.71,10.20.4.17,53,allowed\r
2026-11-18 06:18:08,10.20.4.112,10.20.4.17,53,allowed\r
2026-11-18 06:18:36,10.20.4.52,10.20.4.25,443,allowed\r
2026-11-18 06:19:19,10.20.4.58,10.20.4.60,80,allowed\r
2026-11-18 06:19:22,10.20.4.34,10.20.4.25,443,allowed\r
2026-11-18 06:19:53,10.20.4.31,10.20.4.25,443,allowed\r
2026-11-18 06:20:00,10.20.4.34,10.20.4.53,80,allowed\r
2026-11-18 06:20:03,10.20.4.34,10.20.4.20,443,allowed\r
2026-11-18 06:20:03,10.20.4.52,10.20.4.25,53,allowed\r
2026-11-18 06:20:11,10.20.4.71,10.20.4.60,53,allowed\r
2026-11-18 06:20:13,10.20.4.58,10.20.4.60,443,allowed\r
2026-11-18 06:20:43,10.20.4.34,10.20.4.17,53,allowed\r
2026-11-18 06:20:59,10.20.4.31,10.20.4.25,80,allowed\r
2026-11-18 06:21:08,10.20.4.31,10.20.4.25,53,allowed\r
2026-11-18 06:21:34,10.20.4.58,10.20.4.25,443,allowed\r
2026-11-18 06:21:42,10.20.4.31,10.20.4.25,80,allowed\r
2026-11-18 06:21:46,10.20.4.71,10.20.4.17,443,allowed\r
2026-11-18 06:21:47,10.20.4.66,10.20.4.53,53,allowed\r
2026-11-18 06:21:50,10.20.4.66,10.20.4.31,445,refused\r
2026-11-18 06:21:52,10.20.4.66,10.20.4.34,445,refused\r
2026-11-18 06:21:55,10.20.4.66,10.20.4.41,445,refused\r
2026-11-18 06:21:57,10.20.4.66,10.20.4.52,445,refused\r
2026-11-18 06:22:00,10.20.4.66,10.20.4.58,445,refused\r
2026-11-18 06:22:00,10.20.4.112,10.20.4.17,993,allowed\r
2026-11-18 06:22:03,10.20.4.66,10.20.4.71,445,refused\r
2026-11-18 06:22:05,10.20.4.66,10.20.4.112,445,refused\r
2026-11-18 06:22:08,10.20.4.66,10.20.4.31,445,refused\r
2026-11-18 06:22:10,10.20.4.66,10.20.4.58,445,refused\r
2026-11-18 06:22:12,10.20.4.66,10.20.4.9,445,refused\r
2026-11-18 06:22:13,10.20.4.66,10.20.4.53,443,allowed\r
2026-11-18 06:22:15,10.20.4.31,10.20.4.25,80,allowed\r
2026-11-18 06:22:15,10.20.4.66,10.20.4.66,445,refused\r
2026-11-18 06:22:18,10.20.4.66,10.20.4.36,445,allowed\r
2026-11-18 06:22:20,10.20.4.66,10.20.4.40,445,refused\r
2026-11-18 06:22:23,10.20.4.58,10.20.4.20,993,allowed\r
2026-11-18 06:22:23,10.20.4.66,10.20.4.14,445,refused\r
2026-11-18 06:22:24,10.20.4.66,10.20.4.84,445,allowed\r
2026-11-18 06:22:27,10.20.4.66,10.20.4.9,445,refused\r
2026-11-18 06:22:30,10.20.4.66,10.20.4.106,445,allowed\r
2026-11-18 06:22:31,10.20.4.66,10.20.4.9,445,refused\r
2026-11-18 06:22:33,10.20.4.66,10.20.4.9,445,refused\r
2026-11-18 06:22:34,10.20.4.66,10.20.4.13,445,refused\r
2026-11-18 06:22:35,10.20.4.66,10.20.4.47,445,refused\r
2026-11-18 06:22:37,10.20.4.66,10.20.4.93,445,refused\r
2026-11-18 06:22:40,10.20.4.66,10.20.4.53,445,refused\r
2026-11-18 06:22:41,10.20.4.52,10.20.4.20,53,allowed\r
2026-11-18 06:22:43,10.20.4.66,10.20.4.108,445,refused\r
2026-11-18 06:22:45,10.20.4.66,10.20.4.16,445,refused\r
2026-11-18 06:22:48,10.20.4.66,10.20.4.59,445,refused\r
2026-11-18 06:22:49,10.20.4.66,10.20.4.41,445,refused\r
2026-11-18 06:22:50,10.20.4.66,10.20.4.119,445,refused\r
2026-11-18 06:22:52,10.20.4.66,10.20.4.71,445,refused\r
2026-11-18 06:22:54,10.20.4.66,10.20.4.102,445,refused\r
2026-11-18 06:22:57,10.20.4.66,10.20.4.112,445,refused\r
2026-11-18 06:22:59,10.20.4.66,10.20.4.15,445,refused\r
2026-11-18 06:23:02,10.20.4.34,10.20.4.60,443,allowed\r
2026-11-18 06:23:02,10.20.4.66,10.20.4.19,445,refused\r
2026-11-18 06:23:04,10.20.4.66,10.20.4.53,445,refused\r
2026-11-18 06:23:07,10.20.4.66,10.20.4.10,445,refused\r
2026-11-18 06:23:08,10.20.4.66,10.20.4.24,445,refused\r
2026-11-18 06:23:09,10.20.4.66,10.20.4.111,445,refused\r
2026-11-18 06:23:11,10.20.4.66,10.20.4.78,445,refused\r
2026-11-18 06:23:14,10.20.4.66,10.20.4.117,445,refused\r
2026-11-18 06:23:16,10.20.4.66,10.20.4.75,445,refused\r
2026-11-18 06:23:41,10.20.4.112,10.20.4.60,443,allowed\r
2026-11-18 06:24:44,10.20.4.31,10.20.4.25,993,allowed\r
2026-11-18 06:25:09,10.20.4.52,10.20.4.17,53,allowed\r
2026-11-18 06:26:11,10.20.4.52,10.20.4.17,443,allowed\r
2026-11-18 06:26:20,10.20.4.66,10.20.4.60,80,allowed\r
2026-11-18 06:26:26,10.20.4.31,10.20.4.17,443,allowed\r
2026-11-18 06:26:59,10.20.4.71,10.20.4.60,443,allowed\r
2026-11-18 06:27:19,10.20.4.112,10.20.4.25,443,allowed\r
2026-11-18 06:27:59,10.20.4.31,10.20.4.60,80,allowed\r
2026-11-18 06:28:18,10.20.4.58,10.20.4.60,993,allowed\r
2026-11-18 06:28:23,10.20.4.58,10.20.4.53,80,allowed\r
2026-11-18 06:28:31,10.20.4.71,10.20.4.25,443,allowed\r
2026-11-18 06:28:41,10.20.4.58,10.20.4.20,993,allowed\r
2026-11-18 06:28:52,10.20.4.41,10.20.4.53,443,allowed\r
2026-11-18 06:29:04,10.20.4.41,10.20.4.20,443,allowed\r
2026-11-18 06:29:10,10.20.4.31,10.20.4.17,443,allowed\r
2026-11-18 06:29:14,10.20.4.52,10.20.4.60,53,allowed\r
`,age:0},{path:"C:\\Logs\\proxy.csv",content:`time,source,host,bytes\r
2026-11-18 08:00:02,10.20.4.34,www.harbour-authority.example,19278\r
2026-11-18 08:00:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:00:22,10.20.4.41,www.harbour-authority.example,37217\r
2026-11-18 08:00:29,10.20.4.31,www.weather.example,20579\r
2026-11-18 08:01:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:01:30,10.20.4.58,updates.docwriter.example,82668\r
2026-11-18 08:02:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:02:47,10.20.4.34,www.harbour-authority.example,92996\r
2026-11-18 08:03:07,10.20.4.34,shop.boots.example,213091\r
2026-11-18 08:03:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:03:42,10.20.4.112,www.harbour-authority.example,228744\r
2026-11-18 08:03:44,10.20.4.41,maps.example,1719\r
2026-11-18 08:03:58,10.20.4.71,shop.boots.example,128405\r
2026-11-18 08:04:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:04:14,10.20.4.34,updates.docwriter.example,163659\r
2026-11-18 08:04:28,10.20.4.58,maps.example,119098\r
2026-11-18 08:04:47,10.20.4.112,maps.example,97534\r
2026-11-18 08:04:55,10.20.4.31,updates.docwriter.example,15426\r
2026-11-18 08:05:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:05:41,10.20.4.52,www.tideweekly.example,138035\r
2026-11-18 08:05:53,10.20.4.31,www.harbour-authority.example,179481\r
2026-11-18 08:06:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:06:33,10.20.4.41,www.harbour-authority.example,47573\r
2026-11-18 08:06:33,10.20.4.58,www.harbour-authority.example,121051\r
2026-11-18 08:06:38,10.20.4.112,maps.example,66332\r
2026-11-18 08:07:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:08:04,10.20.4.71,shop.boots.example,96342\r
2026-11-18 08:08:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:08:13,10.20.4.58,updates.docwriter.example,186614\r
2026-11-18 08:08:20,10.20.4.31,www.tideweekly.example,190543\r
2026-11-18 08:08:28,10.20.4.34,updates.docwriter.example,233899\r
2026-11-18 08:08:30,10.20.4.66,shop.boots.example,151698\r
2026-11-18 08:08:34,10.20.4.71,www.harbour-authority.example,46904\r
2026-11-18 08:09:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:09:19,10.20.4.41,www.harbour-authority.example,202659\r
2026-11-18 08:09:26,10.20.4.58,www.tideweekly.example,58747\r
2026-11-18 08:10:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:11:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:11:16,10.20.4.71,www.weather.example,4450\r
2026-11-18 08:11:20,10.20.4.52,maps.example,49447\r
2026-11-18 08:11:24,10.20.4.31,shop.boots.example,83108\r
2026-11-18 08:11:51,10.20.4.34,www.weather.example,144079\r
2026-11-18 08:11:54,10.20.4.66,maps.example,47207\r
2026-11-18 08:12:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:12:22,10.20.4.52,www.harbour-authority.example,109810\r
2026-11-18 08:12:40,10.20.4.34,maps.example,101629\r
2026-11-18 08:12:41,10.20.4.52,shop.boots.example,182260\r
2026-11-18 08:13:06,10.20.4.66,www.tideweekly.example,138033\r
2026-11-18 08:13:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:13:34,10.20.4.31,updates.docwriter.example,207027\r
2026-11-18 08:13:53,10.20.4.66,maps.example,30019\r
2026-11-18 08:14:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:14:30,10.20.4.58,maps.example,57287\r
2026-11-18 08:14:44,10.20.4.31,www.weather.example,144777\r
2026-11-18 08:15:01,10.20.4.31,www.tideweekly.example,72748\r
2026-11-18 08:15:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:15:28,10.20.4.31,maps.example,32403\r
2026-11-18 08:15:28,10.20.4.52,www.harbour-authority.example,83511\r
2026-11-18 08:16:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:16:22,10.20.4.31,www.harbour-authority.example,219708\r
2026-11-18 08:16:24,10.20.4.52,updates.docwriter.example,172393\r
2026-11-18 08:16:34,10.20.4.66,www.tideweekly.example,55644\r
2026-11-18 08:17:05,10.20.4.31,updates.docwriter.example,228713\r
2026-11-18 08:17:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:17:21,10.20.4.112,maps.example,56474\r
2026-11-18 08:17:26,10.20.4.66,www.harbour-authority.example,230382\r
2026-11-18 08:18:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:18:16,10.20.4.31,www.harbour-authority.example,39744\r
2026-11-18 08:19:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:19:23,10.20.4.66,www.weather.example,30613\r
2026-11-18 08:19:49,10.20.4.71,www.harbour-authority.example,87473\r
2026-11-18 08:19:52,10.20.4.71,www.harbour-authority.example,221947\r
2026-11-18 08:20:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:21:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:21:37,10.20.4.41,www.harbour-authority.example,62057\r
2026-11-18 08:22:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:22:38,10.20.4.58,www.tideweekly.example,59874\r
2026-11-18 08:23:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:23:09,10.20.4.58,www.tideweekly.example,212254\r
2026-11-18 08:23:55,10.20.4.34,shop.boots.example,191336\r
2026-11-18 08:24:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:24:23,10.20.4.52,www.weather.example,167679\r
2026-11-18 08:24:27,10.20.4.112,www.weather.example,196132\r
2026-11-18 08:24:38,10.20.4.112,www.tideweekly.example,64501\r
2026-11-18 08:24:39,10.20.4.52,www.tideweekly.example,158971\r
2026-11-18 08:25:02,10.20.4.66,www.weather.example,234016\r
2026-11-18 08:25:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:25:26,10.20.4.71,www.tideweekly.example,117895\r
2026-11-18 08:26:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:27:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:27:40,10.20.4.34,www.tideweekly.example,123200\r
2026-11-18 08:27:40,10.20.4.52,shop.boots.example,158794\r
2026-11-18 08:28:01,10.20.4.34,updates.docwriter.example,141412\r
2026-11-18 08:28:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:28:21,10.20.4.58,maps.example,115253\r
2026-11-18 08:28:45,10.20.4.41,maps.example,38118\r
2026-11-18 08:28:54,10.20.4.34,www.tideweekly.example,73011\r
2026-11-18 08:29:00,10.20.4.58,www.harbour-authority.example,143233\r
2026-11-18 08:29:07,10.20.4.66,status.tidesync.example,312\r
2026-11-18 08:29:09,10.20.4.34,www.tideweekly.example,235564\r
2026-11-18 08:29:25,10.20.4.112,updates.docwriter.example,210342\r
2026-11-18 08:29:26,10.20.4.66,www.harbour-authority.example,56950\r
2026-11-18 08:29:40,10.20.4.58,www.tideweekly.example,160366\r
2026-11-18 08:29:42,10.20.4.66,www.harbour-authority.example,100784\r
2026-11-18 08:29:52,10.20.4.58,maps.example,32974\r
`,age:0},{path:"C:\\Logs\\fileserver.csv",content:`time,user,action,file\r
2026-11-17 16:41:02,tyler,changed,plans/berths.xlsx\r
2026-11-17 17:03:44,grace,created,invoices/5521.pdf\r
2026-11-17 17:20:15,paige,changed,contracts/ellis.docx\r
2026-11-17 18:02:30,owen,changed,plans/yard.pdf\r
2026-11-18 02:14:07,owen,renamed,contracts/ellis.docx.locked\r
2026-11-18 02:14:08,owen,renamed,contracts/keller-ropes.docx.locked\r
2026-11-18 02:14:09,owen,renamed,offers/2027-north.xlsx.locked\r
2026-11-18 02:14:10,owen,renamed,offers/2027-south.xlsx.locked\r
2026-11-18 02:14:11,owen,renamed,photos/crane-2.jpg.locked\r
2026-11-18 02:14:12,owen,renamed,plans/berths.xlsx.locked\r
2026-11-18 02:14:12,owen,renamed,plans/yard.pdf.locked\r
2026-11-18 02:14:13,owen,renamed,staff/holidays.xlsx.locked\r
2026-11-18 02:14:13,owen,renamed,invoices/5519.pdf.locked\r
2026-11-18 02:14:13,owen,renamed,invoices/5520.pdf.locked\r
2026-11-18 02:14:14,owen,renamed,invoices/5521.pdf.locked\r
2026-11-18 02:14:14,owen,renamed,letters/authority.docx.locked\r
2026-11-18 02:14:14,owen,renamed,contracts/ellis-1.docx.locked\r
2026-11-18 02:14:15,owen,renamed,contracts/keller-ropes-1.docx.locked\r
2026-11-18 02:14:15,owen,renamed,offers/2027-north-1.xlsx.locked\r
2026-11-18 02:14:16,owen,renamed,offers/2027-south-1.xlsx.locked\r
2026-11-18 02:14:17,owen,renamed,photos/crane-2-1.jpg.locked\r
2026-11-18 02:14:18,owen,renamed,plans/berths-1.xlsx.locked\r
2026-11-18 02:14:19,owen,renamed,plans/yard-1.pdf.locked\r
2026-11-18 02:14:20,owen,renamed,staff/holidays-1.xlsx.locked\r
2026-11-18 02:14:21,owen,renamed,invoices/5519-1.pdf.locked\r
2026-11-18 02:14:22,owen,renamed,invoices/5520-1.pdf.locked\r
2026-11-18 02:14:22,owen,renamed,invoices/5521-1.pdf.locked\r
2026-11-18 02:14:23,owen,renamed,letters/authority-1.docx.locked\r
2026-11-18 02:14:24,owen,renamed,contracts/ellis-2.docx.locked\r
2026-11-18 02:14:24,owen,renamed,contracts/keller-ropes-2.docx.locked\r
2026-11-18 02:14:24,owen,renamed,offers/2027-north-2.xlsx.locked\r
2026-11-18 02:14:25,owen,renamed,offers/2027-south-2.xlsx.locked\r
2026-11-18 02:14:26,owen,renamed,photos/crane-2-2.jpg.locked\r
2026-11-18 02:14:27,owen,renamed,plans/berths-2.xlsx.locked\r
2026-11-18 02:14:27,owen,renamed,plans/yard-2.pdf.locked\r
2026-11-18 02:14:28,owen,renamed,staff/holidays-2.xlsx.locked\r
2026-11-18 02:14:29,owen,renamed,invoices/5519-2.pdf.locked\r
2026-11-18 02:14:30,owen,renamed,invoices/5520-2.pdf.locked\r
2026-11-18 02:14:31,owen,renamed,invoices/5521-2.pdf.locked\r
2026-11-18 02:14:31,owen,renamed,letters/authority-2.docx.locked\r
2026-11-18 02:14:32,owen,renamed,contracts/ellis-3.docx.locked\r
2026-11-18 02:14:33,owen,renamed,contracts/keller-ropes-3.docx.locked\r
2026-11-18 02:14:34,owen,renamed,offers/2027-north-3.xlsx.locked\r
2026-11-18 02:14:35,owen,renamed,offers/2027-south-3.xlsx.locked\r
2026-11-18 02:14:36,owen,renamed,photos/crane-2-3.jpg.locked\r
2026-11-18 02:14:36,owen,renamed,plans/berths-3.xlsx.locked\r
2026-11-18 02:14:37,owen,renamed,plans/yard-3.pdf.locked\r
2026-11-18 02:14:37,owen,renamed,staff/holidays-3.xlsx.locked\r
2026-11-18 02:14:38,owen,renamed,invoices/5519-3.pdf.locked\r
2026-11-18 02:14:38,owen,renamed,invoices/5520-3.pdf.locked\r
2026-11-18 02:14:39,owen,renamed,invoices/5521-3.pdf.locked\r
2026-11-18 02:14:40,owen,renamed,letters/authority-3.docx.locked\r
2026-11-18 02:14:41,owen,renamed,contracts/ellis-4.docx.locked\r
2026-11-18 02:14:42,owen,renamed,contracts/keller-ropes-4.docx.locked\r
2026-11-18 02:14:43,owen,renamed,offers/2027-north-4.xlsx.locked\r
2026-11-18 02:14:44,owen,renamed,offers/2027-south-4.xlsx.locked\r
2026-11-18 02:14:45,owen,renamed,photos/crane-2-4.jpg.locked\r
2026-11-18 02:14:45,owen,renamed,plans/berths-4.xlsx.locked\r
2026-11-18 02:14:46,owen,renamed,plans/yard-4.pdf.locked\r
2026-11-18 02:14:47,owen,renamed,staff/holidays-4.xlsx.locked\r
2026-11-18 02:14:48,owen,renamed,invoices/5519-4.pdf.locked\r
2026-11-18 02:14:48,owen,renamed,invoices/5520-4.pdf.locked\r
2026-11-18 02:14:49,owen,renamed,invoices/5521-4.pdf.locked\r
2026-11-18 02:14:50,owen,renamed,letters/authority-4.docx.locked\r
2026-11-18 02:14:50,owen,renamed,contracts/ellis-5.docx.locked\r
2026-11-18 02:14:51,owen,renamed,contracts/keller-ropes-5.docx.locked\r
2026-11-18 02:14:52,owen,renamed,offers/2027-north-5.xlsx.locked\r
2026-11-18 02:14:53,owen,renamed,offers/2027-south-5.xlsx.locked\r
2026-11-18 02:14:54,owen,renamed,photos/crane-2-5.jpg.locked\r
2026-11-18 02:14:55,owen,renamed,plans/berths-5.xlsx.locked\r
2026-11-18 02:14:55,owen,renamed,plans/yard-5.pdf.locked\r
2026-11-18 02:14:55,owen,renamed,staff/holidays-5.xlsx.locked\r
2026-11-18 02:14:56,owen,renamed,invoices/5519-5.pdf.locked\r
2026-11-18 02:14:57,owen,renamed,invoices/5520-5.pdf.locked\r
2026-11-18 02:14:58,owen,renamed,invoices/5521-5.pdf.locked\r
2026-11-18 02:14:58,owen,renamed,letters/authority-5.docx.locked\r
2026-11-18 02:14:58,owen,renamed,contracts/ellis-6.docx.locked\r
2026-11-18 02:14:58,owen,renamed,contracts/keller-ropes-6.docx.locked\r
2026-11-18 02:14:59,owen,renamed,offers/2027-north-6.xlsx.locked\r
2026-11-18 02:14:59,owen,renamed,offers/2027-south-6.xlsx.locked\r
2026-11-18 02:15:00,owen,renamed,photos/crane-2-6.jpg.locked\r
2026-11-18 02:15:01,owen,renamed,plans/berths-6.xlsx.locked\r
2026-11-18 02:15:02,owen,renamed,plans/yard-6.pdf.locked\r
2026-11-18 02:15:03,owen,renamed,staff/holidays-6.xlsx.locked\r
2026-11-18 02:15:04,owen,renamed,invoices/5519-6.pdf.locked\r
2026-11-18 02:15:04,owen,renamed,invoices/5520-6.pdf.locked\r
2026-11-18 02:15:05,owen,renamed,invoices/5521-6.pdf.locked\r
2026-11-18 02:15:05,owen,renamed,letters/authority-6.docx.locked\r
2026-11-18 02:15:06,owen,renamed,contracts/ellis-7.docx.locked\r
2026-11-18 02:15:07,owen,renamed,contracts/keller-ropes-7.docx.locked\r
2026-11-18 02:15:08,owen,renamed,offers/2027-north-7.xlsx.locked\r
2026-11-18 02:15:08,owen,renamed,offers/2027-south-7.xlsx.locked\r
2026-11-18 02:15:09,owen,renamed,photos/crane-2-7.jpg.locked\r
2026-11-18 02:15:09,owen,renamed,plans/berths-7.xlsx.locked\r
2026-11-18 02:15:10,owen,renamed,plans/yard-7.pdf.locked\r
2026-11-18 02:15:10,owen,renamed,staff/holidays-7.xlsx.locked\r
2026-11-18 02:15:11,owen,renamed,invoices/5519-7.pdf.locked\r
2026-11-18 02:15:12,owen,renamed,invoices/5520-7.pdf.locked\r
2026-11-18 02:15:13,owen,renamed,invoices/5521-7.pdf.locked\r
2026-11-18 02:15:13,owen,renamed,letters/authority-7.docx.locked\r
2026-11-18 02:15:16,owen,created,HOW_TO_GET_BACK.txt\r
`,age:0},{path:"C:\\Logs\\backups.csv",content:`finished,server,result\r
2026-11-15 03:00,backup01,ok\r
2026-11-16 03:00,backup01,ok\r
2026-11-17 03:00,backup01,ok\r
2026-11-18 03:00,backup01,ok\r
`,age:0},{path:"C:\\Logs\\known-bad.txt",content:`# SHA256, name. Harbour association, 16 November 2026\r
B70A14EE1E15D7AA94BD810EC06F4CB77A346E8F33AEF6BFEAE3D7C4442D7A93  Worm.Harmony\r
EC31682FDE561917952FF78A7A8ADEFFD0FEBC372DD26871916C46C630381B45  Miner.Tide\r
844ECC08164E2EAB27634A9ADEE1AFA6599E589570E719784E080CE747FC0E45  Locker.Gull\r
2A2731F8B637AFEEE934E4B28F97C5A871A83EB62BDDFC8E23059FB9A087758F  Trojan.HarbourLights\r
844B69C4D54CC264BC2DADB6BB70F53BC123BEAFC0F58D81ED8CD4A07C24A5A7  Bot.Camera400\r
7985B0C8B858E77F57C6D403B315ADE04D2485D6EC2D09694256EADD20DB6F27  Thief.ScreenHelper\r
`,age:2},{path:"C:\\Quarantine\\berth-plan.pdf",content:`harmless lab sample berth-plan, made for Shell School. There is no program in this file.\r
`,age:1},{path:"C:\\Quarantine\\driver-update.bin",content:`harmless lab sample driver-update, made for Shell School. There is no program in this file.\r
`,age:1},{path:"C:\\Quarantine\\harbour-lights.scr",content:`harmless lab sample harbour-lights, made for Shell School. There is no program in this file.\r
`,age:1},{path:"C:\\Quarantine\\invoice-0091.docm",content:`harmless lab sample invoice-0091, made for Shell School. There is no program in this file.\r
`,age:1},{path:"C:\\Quarantine\\tide-table.xlsx",content:`harmless lab sample tide-table, made for Shell School. There is no program in this file.\r
`,age:1},{path:"C:\\Users\\mary\\AppData\\Local\\Temp\\tidesaver.exe",exe:61,strings:["pool.coins.example:3333","SHELLSCHOOL lab sample, harmless"],age:3,owner:"mary"}],procs:[{pid:7312,ppid:4688,name:"tidesaver.exe",path:"C:\\Users\\mary\\AppData\\Local\\Temp\\tidesaver.exe",cmd:"C:\\Users\\mary\\AppData\\Local\\Temp\\tidesaver.exe -o pool.coins.example:3333",rss:188e3,cpu:83,tcpu:9120.4,since:"3h"}],net:{conns:[{laddr:"10.20.4.112",lport:50870,raddr:"203.0.113.33",rport:3333,state:"Established",pid:7312}]},risk:{dossier:{title:"Quarantine",judge:"Your verdict",empty:"Choose a sample. You only read what it did. Nothing runs here.",items:[{id:"s1",name:"Sample 1",sub:"harmony.bin, 212 KB",tabs:[{t:"What it did",body:`The sample was started once, on one computer. Then nobody touched anything any more.

- After 4 seconds it asked every address of the network for port 445.
- One computer had not installed an update for file sharing. The sample used this hole and started itself there.
- After 9 minutes it ran on 31 of 40 computers. Nobody had clicked on anything.`},{t:"Network",kind:"log",body:`+00:04  test01  -> 10.9.0.1:445    refused
+00:04  test01  -> 10.9.0.2:445    refused
+00:05  test01  -> 10.9.0.3:445    connected, 212 KB sent
+00:11  test03  -> 10.9.0.1:445    refused
+00:11  test03  -> 10.9.0.2:445    refused
+00:12  test03  -> 10.9.0.4:445    connected, 212 KB sent`}],ask:[{id:"fam",label:"Family",options:["Virus","Worm","Trojan horse, with a back door","Ransomware","Spyware, key logger","Rootkit","Bot of a botnet","Cryptominer"],want:["Worm"],yes:"A worm is a program of its own, and it spreads by itself.",no:{Virus:"Close. But a virus needs another program to live in, and somebody who starts it.",any:"The special thing here is how it travels."}},{id:"how",label:"How does it get to the next computer?",options:["By itself, over the network","In other programs that people pass on","A person installs it, because it looks useful","It does not travel. Somebody with full rights put it there"],want:["By itself, over the network"],no:"Did anybody click on something on test03?"}]},{id:"s2",name:"Sample 2",sub:"calc-old.exe, 131 KB",tabs:[{t:"What it did",body:"The program calculates correctly. But after it had been closed, all other programs in the same folder were 3 KB larger.\n\nOn the next day somebody started `paint-old.exe` from this folder. After that, the programs in the folder of `paint-old.exe` were larger, too.\n\nWhen nobody starts a program, nothing happens."},{t:"Files",kind:"table",head:["Program","Before","After"],rows:[["calc-old.exe","131 KB","131 KB"],["paint-old.exe","402 KB","405 KB"],["chess.exe","88 KB","91 KB"],["readme.txt","2 KB","2 KB"]]}],ask:[{id:"fam",label:"Family",options:["Virus","Worm","Trojan horse, with a back door","Ransomware","Spyware, key logger","Rootkit","Bot of a botnet","Cryptominer"],want:["Virus"],yes:"Exactly like in nature: a virus needs a host, here another program.",no:{Worm:"A worm runs alone. This one hides inside of other programs, and needs somebody who starts them.",any:"What happened to the other programs?"}},{id:"how",label:"How does it get to the next computer?",options:["By itself, over the network","In other programs that people pass on","A person installs it, because it looks useful","It does not travel. Somebody with full rights put it there"],want:["In other programs that people pass on"],no:"It sits inside of chess.exe now. What happens if somebody gives the game to a friend?"}]},{id:"s3",name:"Sample 3",sub:"FreePdfTools-Setup.exe, 9.4 MB",tabs:[{t:"What it did",body:`The program does what its website promises: it joins PDF files, quickly and for free. Three of the testers wanted to keep it.

What the website does not say: it also installs a second program that starts with the computer. Through it, somebody from outside can look at files, take pictures of the screen and start commands.`},{t:"Processes",kind:"tree",rows:[[0,"explorer.exe","the desktop"],[1,"FreePdfTools-Setup.exe","started by the user"],[2,"pdftools.exe","the promised program"],[2,"sysassist.exe","no window, no name, starts with Windows",!0],[3,"cmd.exe","commands from 203.0.113.61",!0]]}],ask:[{id:"fam",label:"Family",options:["Virus","Worm","Trojan horse, with a back door","Ransomware","Spyware, key logger","Rootkit","Bot of a botnet","Cryptominer"],want:["Trojan horse, with a back door"],yes:"A gift with soldiers inside. The part that lets somebody control the computer from outside is also called a RAT, a remote access trojan.",no:"What did the user believe, when he installed it?"},{id:"how",label:"How does it get to the next computer?",options:["By itself, over the network","In other programs that people pass on","A person installs it, because it looks useful","It does not travel. Somebody with full rights put it there"],want:["A person installs it, because it looks useful"],no:"Who started the setup?"}]},{id:"s4",name:"Sample 4",sub:"scan_0091.js, 6 KB",tabs:[{t:"What it did",body:`- 00:00 Deletes the shadow copies, the automatic safety copies of Windows.
- 00:02 Copies 1.1 GB of documents to an address outside.
- 04:10 Opens one document after the other, writes something unreadable, and adds \`.locked\` to the name.
- 06:30 Changes the picture of the desktop: a price, a deadline and an address.`},{t:"Files",kind:"table",head:["Before","After"],rows:[["contract-ellis.docx","contract-ellis.docx.locked"],["budget-2027.xlsx","budget-2027.xlsx.locked"],["family.jpg","family.jpg.locked"],["","HOW_TO_GET_BACK.txt"]]}],ask:[{id:"fam",label:"Family",options:["Virus","Worm","Trojan horse, with a back door","Ransomware","Spyware, key logger","Rootkit","Bot of a botnet","Cryptominer"],want:["Ransomware"],yes:"It takes files as hostages. And look at 00:02: today they often steal a copy first, so that a backup alone does not save you from the blackmail.",no:"What does it want at the end?"},{id:"goal",label:"Which goals of security are hit?",options:["Only availability","Only confidentiality","Confidentiality and availability"],want:["Confidentiality and availability"],no:"Look at the lines 00:02 and 04:10."}]},{id:"s5",name:"Sample 5",sub:"screenhelper.exe, 340 KB",tabs:[{t:"What it did",body:`Nothing that the user could notice. No window, no slow computer.

The sample writes down which keys are pressed, and in which window. Every 30 minutes it sends a small file away. It also takes the passwords that are stored in the browser.`},{t:"Its diary",kind:"log",body:`[Mail - Tidebrowser]
Dear Tom, see you on Fri[BACK][BACK][BACK]Thursday

[Bank of the Bay - Tidebrowser]
grace.holt[TAB]*********[ENTER]

(the test user, with a password from the test)`}],ask:[{id:"fam",label:"Family",options:["Virus","Worm","Trojan horse, with a back door","Ransomware","Spyware, key logger","Rootkit","Bot of a botnet","Cryptominer"],want:["Spyware, key logger"],yes:"Its value is what you type. Programs that collect stored passwords in one go are also called infostealers.",no:"What does it take, and what does it leave as it was?"},{id:"goal",label:"Which goals of security are hit?",options:["Only availability","Only confidentiality","Confidentiality and availability"],want:["Only confidentiality"],no:"Does the computer still work? Was anything changed for the user?"}]},{id:"s6",name:"Sample 6",sub:"netfilter2.sys, 58 KB",tabs:[{t:"What it did",body:`The Task Manager shows 61 processes. A look from outside, at the memory of the same test computer, shows 63.

The folder \`C:\\ProgramData\\nf2\` is empty, says the computer. If you connect its disk to another computer, there are four files in it.

The sample was loaded as a driver. For that, somebody needed full rights.`},{t:"Compare",kind:"table",head:["Question","The computer says","The disk says"],rows:[["Processes","61","63"],["Files in nf2","0","4"],["Open ports","none","one, 4433"]]}],ask:[{id:"fam",label:"Family",options:["Virus","Worm","Trojan horse, with a back door","Ransomware","Spyware, key logger","Rootkit","Bot of a botnet","Cryptominer"],want:["Rootkit"],yes:"It hides others. You cannot trust the answers of such a computer any more, so look at it from outside, and set it up again.",no:"Why do the two columns say different things?"},{id:"how",label:"How does it get to the next computer?",options:["By itself, over the network","In other programs that people pass on","A person installs it, because it looks useful","It does not travel. Somebody with full rights put it there"],want:["It does not travel. Somebody with full rights put it there"],no:"What does one need to load a driver?"}]},{id:"s7",name:"Sample 7",sub:"camera firmware, changed",tabs:[{t:"What it did",body:`The sample was found in 400 cameras for doors. They all had the password from the factory.

The cameras still show a picture. But every 60 seconds they ask an address: "Is there something to do?" Mostly the answer is no.`},{t:"Orders",kind:"log",body:`12:00:00  GET http://203.0.113.61/task    -> none
12:01:00  GET http://203.0.113.61/task    -> none
12:02:00  GET http://203.0.113.61/task    -> flood 192.0.2.80:80 for 600 s
12:02:01  400 cameras send requests to 192.0.2.80
12:12:01  stop`}],ask:[{id:"fam",label:"Family",options:["Virus","Worm","Trojan horse, with a back door","Ransomware","Spyware, key logger","Rootkit","Bot of a botnet","Cryptominer"],want:["Bot of a botnet"],yes:"One camera is nothing. Hundreds of thousands together can press a large website to the ground. This is called a DDoS attack.",no:"Who decides what the camera does?"},{id:"aim",label:"Who is hurt most?",options:["Somebody else, whom the cameras attack together","The owner of the camera","The maker of the camera"],want:["Somebody else, whom the cameras attack together"],yes:"That is why many owners never notice it.",no:"The camera still shows a picture. Who has 192.0.2.80?"}]},{id:"s8",name:"Sample 8",sub:'"browser speed-up", 2.2 MB',tabs:[{t:"What it did",body:"The fan runs at full speed, and the electricity bill of the test room is 40 per cent higher.\n\nNo file was read, nothing was changed. The sample calculates all night, and sends the results to `pool.coins.example`. When somebody moves the mouse, it becomes slower, so that nobody notices it."},{t:"Processor",kind:"table",head:["Time","User at the desk","Processor"],rows:[["15:00","yes","24 %"],["19:30","no","97 %"],["23:00","no","98 %"],["07:58","yes","31 %"]]}],ask:[{id:"fam",label:"Family",options:["Virus","Worm","Trojan horse, with a back door","Ransomware","Spyware, key logger","Rootkit","Bot of a botnet","Cryptominer"],want:["Cryptominer"],yes:"It earns money with your electricity. It looks harmless. But whoever could install a miner could also have installed something else.",no:"What does it use, if it does not take any data?"},{id:"aim",label:"Who is hurt most?",options:["Somebody else, whom the cameras attack together","The owner of the computer, who pays for electricity and wear","Nobody"],want:["The owner of the computer, who pays for electricity and wear"],no:"Who pays the bill?"}]}]}}},checks:[{id:"travel",title:"Open **Quarantine**. Samples 1 and 2 both spread, but not in the same way. Judge both",type:"simulated_state",condition:"case.s1 == ok && case.s2 == ok",see:{t:"Families",id:"s-families"},near:[{k:"if",cond:"case.s1.fam == Virus",html:"A virus lives inside of another program. Sample 1 is a program of its own."},{k:"if",cond:"case.s2.fam == Worm",html:"A worm travels alone. Sample 2 only does something when somebody starts an infected program."}],hints:["Sample 1: did anybody click on something on the other 31 computers?","Sample 2: why are <code>paint-old.exe</code> and <code>chess.exe</code> larger than before?","Sample 1: <code>Worm</code>, by itself over the network. Sample 2: <code>Virus</code>, in other programs that people pass on."],learnHtml:"Two of the oldest families, and people mix them up all the time. Both spread. But one of them needs a program to live in and a person who starts it, and the other one needs nobody. Read all pages of both samples before you decide.",answer:{steps:["Sample 1: <code>Worm</code>, by itself over the network.","Sample 2: <code>Virus</code>, in other programs that people pass on."]},titleHtml:"Open <strong>Quarantine</strong>. Samples 1 and 2 both spread, but not in the same way. Judge both"},{id:"gifts",title:"Judge samples 3 and 4",type:"simulated_state",condition:"case.s3 == ok && case.s4 == ok",see:{t:"Families",id:"s-families"},near:[{k:"if",cond:'case.s4.goal == "Only availability"',html:"Look at the line 00:02. The documents are in other hands, too."}],hints:["Sample 3: look at the tree of processes. Which one has no name and no window?","Sample 4: what does it do at 00:02, before it locks anything?","Sample 3: <code>Trojan horse, with a back door</code>, a person installs it. Sample 4: <code>Ransomware</code>, <code>Confidentiality and availability</code>."],learnHtml:"Sample 3 does exactly what it promises, and a bit more. Sample 4 does not hide at all. It wants you to notice it, because you should pay. Look at the order in which it works.",answer:{steps:["Sample 3: <code>Trojan horse, with a back door</code>, a person installs it.","Sample 4: <code>Ransomware</code>, <code>Confidentiality and availability</code>."]},titleHtml:"Judge samples 3 and 4"},{id:"quiet",title:"Two that want to stay unseen: judge samples 5 and 6",type:"simulated_state",condition:"case.s5 == ok && case.s6 == ok",see:{t:"Families",id:"s-families"},near:[{k:"if",cond:"case.s5.goal ~ /availability/",html:"Everything still works. What was lost is only that nobody else knows it."}],hints:["Sample 5: what is in its diary?","Sample 6: the computer says 61 and the disk says 63. Somebody hides something.","Sample 5: <code>Spyware, key logger</code>, <code>Only confidentiality</code>. Sample 6: <code>Rootkit</code>, somebody with full rights put it there."],learnHtml:"The best spies are never seen. One of these two watches you, the other one changes the answers of the computer itself. Think about what each of them takes, and what one needs to install it.",answer:{steps:["Sample 5: <code>Spyware, key logger</code>, <code>Only confidentiality</code>.","Sample 6: <code>Rootkit</code>, somebody with full rights put it there."]},titleHtml:"Two that want to stay unseen: judge samples 5 and 6"},{id:"power",title:"And two that want your machine, not your data: samples 7 and 8",type:"simulated_state",condition:"case.s7 == ok && case.s8 == ok",see:{t:"Families",id:"s-families"},near:[{k:"if",cond:"case.s7.fam == Worm",html:"The page does not say that it spreads by itself. What does it wait for?"}],hints:["Sample 7 asks every minute: is there something to do?","Sample 8 calculates all night, and slows down when somebody moves the mouse.","Sample 7: <code>Bot of a botnet</code>, it hurts somebody else. Sample 8: <code>Cryptominer</code>, it hurts the owner."],learnHtml:"These two do not want your data. They want your machine: its place in the network, or its electricity. Owners often shrug their shoulders. But somebody else is in the house, and next month he can bring other tools.",answer:{steps:["Sample 7: <code>Bot of a botnet</code>, it hurts somebody else.","Sample 8: <code>Cryptominer</code>, it hurts the owner."]},titleHtml:"And two that want your machine, not your data: samples 7 and 8"},{id:"miner",title:"Your own computer `WS-12` is loud today. Which process uses most of the processor?",detail:"Task Manager, or `Get-Process | Sort-Object CPU -Descending`",type:"answer_submitted",prompt:"Name",accept:["tidesaver","tidesaver.exe"],see:{t:"Looking at the processor",id:"s-looking-at-the-processor"},near:[{k:"ans",v:"system idle process",html:"This one only counts the time in which nothing happens. Look at the next."},{k:"prog",name:"Get-Process"}],hints:["Open the Task Manager and sort by processor. Or use PowerShell.","<code>Get-Process | Sort-Object CPU -Descending | Select-Object -First 5</code>","It is <strong>tidesaver</strong>, with more than 9,000 seconds of processor time."],learnHtml:"Now a real case, on the computer in front of you. The fan is loud although nobody works on it. Find the process that eats the processor. You know the way from Windows 101.",answer:{v:"tidesaver"},titleHtml:"Your own computer <code>WS-12</code> is loud today. Which process uses most of the processor?",detailHtml:"Task Manager, or <code>Get-Process | Sort-Object CPU -Descending</code>"},{id:"stop",title:"Look where its file lies, and then stop it",type:"simulated_state",condition:"noproc(tidesaver.exe)",see:{t:"Looking at the processor",id:"s-looking-at-the-processor"},near:[{k:"prog",name:"Stop-Process"}],hints:["<code>Get-Process tidesaver | Select-Object Name, Id, Path</code>","In the Task Manager: choose it, and press <code>End task</code>. In PowerShell: <code>Stop-Process</code>.","<code>Stop-Process -Name tidesaver</code>"],learnHtml:"Before you stop it, look where it lives. Programs that somebody installed properly are in <code>C:\\Program Files</code>. This one is in a folder for temporary files. Then stop it.",answer:{cmds:["Get-Process tidesaver | Select-Object Name, Id, Path","Stop-Process -Name tidesaver"]},titleHtml:"Look where its file lies, and then stop it"},{id:"zero",title:"A worm was in our network this morning. Which computer began to knock at port 445 of all others?",detail:"`Import-Csv C:\\Logs\\firewall.csv`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.71"],see:{t:"Traces in logs",id:"s-traces-in-logs"},near:[{k:"ans",v:"10.20.4.58",html:"This one follows at 06:09. Who was earlier?"},{k:"prog",name:"Import-Csv"}],hints:["<code>Import-Csv C:\\Logs\\firewall.csv | Select-Object -First 5</code> shows what is in the table.","Keep only port 445: <code>Import-Csv C:\\Logs\\firewall.csv | Where-Object port -eq 445 | Select-Object -First 5</code>","The first source is <strong>10.20.4.71</strong>. This is the computer in the warehouse."],learnHtml:"At six in the morning, a computer began to knock at port 445 of all others, one after the other. Office computers have no reason to do that. Find the first one: that is where the worm came in, and there you begin to look for the way.",answer:{v:"10.20.4.71"},titleHtml:"A worm was in our network this morning. Which computer began to knock at port 445 of all others?",detailHtml:"<code>Import-Csv C:\\Logs\\firewall.csv</code>"},{id:"spread",title:"How many of our computers knock at port 445 of others at the end? Count the different sources",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Traces in logs",id:"s-traces-in-logs"},near:[{k:"ans",v:"3",html:"Almost. Did you count patient zero, too?"},{k:"ans",v:"8",html:"These are all sources in the log. Filter for port 445 first."}],hints:["<code>Group-Object</code> puts equal values together.","<code>Import-Csv C:\\Logs\\firewall.csv | Where-Object port -eq 445 | Group-Object source</code>","There are <strong>4</strong> sources: .71, .58, .34 and .66."],learnHtml:"A worm grows: whoever is infected begins to knock as well. So the number of different sources tells you how far it came in half an hour. Every one of them has to be cut off.",answer:{v:"4"},titleHtml:"How many of our computers knock at port 445 of others at the end? Count the different sources"},{id:"home",title:"Something in the office calls home, once every minute. Which host does it ask?",detail:"`C:\\Logs\\proxy.csv`",type:"answer_submitted",prompt:"Host",accept:["status.tidesync.example"],see:{t:"Traces in logs",id:"s-traces-in-logs"},near:[{k:"ans",v:"10.20.4.66",html:"This is the computer that asks. Which host does it ask?"},{k:"prog",name:"Group-Object"}],hints:["The table is <code>C:\\Logs\\proxy.csv</code>, and the column is <code>host</code>.","<code>Import-Csv C:\\Logs\\proxy.csv | Group-Object host | Sort-Object Count -Descending</code>","<strong>status.tidesync.example</strong>, 30 times, always 312 bytes, always from 10.20.4.66."],learnHtml:"People click irregularly: ten pages in one minute, then a coffee. A program that waits for orders asks like a clock. In half an hour that makes about thirty requests. Look for a host with this number.",answer:{v:"status.tidesync.example"},titleHtml:"Something in the office calls home, once every minute. Which host does it ask?",detailHtml:"<code>C:\\Logs\\proxy.csv</code>"},{id:"hash",title:"One file in `C:\\Quarantine` is on the list of known malware. Which one?",detail:"Compare `Get-FileHash C:\\Quarantine\\*` with `C:\\Logs\\known-bad.txt`",type:"answer_submitted",prompt:"File name",accept:["harbour-lights.scr","C:\\Quarantine\\harbour-lights.scr"],see:{t:"Traces in logs",id:"s-traces-in-logs"},near:[{k:"cmd",re:"known-bad",fl:"",html:"Now compare it with the output of <code>Get-FileHash C:\\Quarantine\\*</code>."},{k:"prog",name:"Get-FileHash"}],hints:["<code>Get-FileHash C:\\Quarantine\\*</code> shows five fingerprints.","<code>Get-Content C:\\Logs\\known-bad.txt</code> shows the list.","The same long number stands behind <strong>harbour-lights.scr</strong>. A screen saver, by the way, is a program."],learnHtml:"A file name can lie, a fingerprint cannot. The harbour association sends a list with fingerprints of known malware. Calculate the ones of your files, and compare. The first six characters are enough to find a candidate.",answer:{v:"harbour-lights.scr"},titleHtml:"One file in <code>C:\\Quarantine</code> is on the list of known malware. Which one?",detailHtml:"Compare <code>Get-FileHash C:\\Quarantine\\*</code> with <code>C:\\Logs\\known-bad.txt</code>"},{id:"first",title:"In the night, files on the server got the ending `.locked`. When did it begin?",detail:"`C:\\Logs\\fileserver.csv`",type:"answer_submitted",prompt:"hh:mm",accept:["02:14","2:14","02:14:07"],see:{t:"After ransomware: which backup?",id:"s-after-ransomware-which-backup"},near:[{k:"ans",v:"16:41",html:"At this time Tyler worked on a normal file. Look for the ending <code>.locked</code>."},{k:"prog",name:"Where-Object"}],hints:["Keep only the files with the new ending: <code>Where-Object file -like *.locked</code>","<code>Import-Csv C:\\Logs\\fileserver.csv | Where-Object file -like *.locked | Select-Object -First 1</code>","It began at <strong>02:14</strong>, with the account of Owen."],learnHtml:"Before you bring anything back, you need the exact minute at which it began. Everything before it is clean, everything after it is suspicious. The file server has written down each rename.",answer:{v:"02:14"},titleHtml:"In the night, files on the server got the ending <code>.locked</code>. When did it begin?",detailHtml:"<code>C:\\Logs\\fileserver.csv</code>"},{id:"backup",title:"Which backup do you bring back? Its day is enough",detail:"`C:\\Logs\\backups.csv`. All of them say `ok`",type:"answer_submitted",prompt:"2026-11-..",accept:["2026-11-17","2026-11-17 03:00","17 november","17","november 17"],see:{t:"After ransomware: which backup?",id:"s-after-ransomware-which-backup"},near:[{k:"ans",v:"2026-11-18",html:"It ran at 03:00, and the locking began at 02:14. What is in this backup?"},{k:"ans",v:"2026-11-16",html:"This one is clean, too. But you would lose one more day than necessary."}],hints:["<code>Import-Csv C:\\Logs\\backups.csv</code>","The locking began on 18 November at 02:14. When did the last backup run?","The one of 18 November ran at 03:00 and holds locked files. Take the one before: <strong>2026-11-17</strong>."],learnHtml:"All four backups say <code>ok</code>. That only means that the copying worked. The backup does not know if a file is healthy or locked, it copies what it finds. Compare the times.",answer:{v:"2026-11-17"},titleHtml:"Which backup do you bring back? Its day is enough",detailHtml:"<code>C:\\Logs\\backups.csv</code>. All of them say <code>ok</code>"}],flags:[],quiz:[{id:"q1",prompt:"What is the difference between a worm and a virus?",options:["A worm is always older","A virus needs the internet, and a worm needs only a cable between two computers","A worm attacks only servers","A virus lives in other programs, a worm travels alone"],correct:3,explanation:"A virus needs a host and somebody who starts it. A worm looks for the next computer by itself, and so it can go around the world in hours.",promptHtml:"What is the difference between a worm and a virus?",optionsHtml:["A worm is always older","A virus needs the internet, and a worm needs only a cable between two computers","A worm attacks only servers","A virus lives in other programs, a worm travels alone"],explHtml:"A virus needs a host and somebody who starts it. A worm looks for the next computer by itself, and so it can go around the world in hours."},{id:"q2",prompt:"A computer asks the same unknown address every 60 seconds, day and night. What could that be?",options:["Malware that asks for orders","A printer without paper","A backup that runs once a night","A person who reads the news"],correct:0,explanation:"This is called beaconing. Honest programs do it as well, for example to look for updates. So check the address and the program before you raise the alarm.",promptHtml:"A computer asks the same unknown address every 60 seconds, day and night. What could that be?",optionsHtml:["Malware that asks for orders","A printer without paper","A backup that runs once a night","A person who reads the news"],explHtml:"This is called beaconing. Honest programs do it as well, for example to look for updates. So check the address and the program before you raise the alarm."},{id:"q3",prompt:"Why do you not trust the Task Manager on a computer with a rootkit?",options:["It works only when nobody else is signed in","It shows only the last hour","It needs too much memory itself","The rootkit can change what it shows"],correct:3,explanation:"The rootkit sits below all programs and changes their answers. So look from outside, and set the computer up again from a clean source.",promptHtml:"Why do you not trust the Task Manager on a computer with a rootkit?",optionsHtml:["It works only when nobody else is signed in","It shows only the last hour","It needs too much memory itself","The rootkit can change what it shows"],explHtml:"The rootkit sits below all programs and changes their answers. So look from outside, and set the computer up again from a clean source."},{id:"q4",prompt:"Ransomware has locked the files. You have a good backup. What is still a problem?",options:["The attackers may have a copy, and publish it","The files get a new date, so nobody can use them","Nothing, the attack has failed completely","Backups can be read only once"],correct:0,explanation:"Blackmail with two reasons is common today: pay for the key, and pay so that nothing is published. A backup helps against the first one only.",promptHtml:"Ransomware has locked the files. You have a good backup. What is still a problem?",optionsHtml:["The attackers may have a copy, and publish it","The files get a new date, so nobody can use them","Nothing, the attack has failed completely","Backups can be read only once"],explHtml:"Blackmail with two reasons is common today: pay for the key, and pay so that nothing is published. A backup helps against the first one only."},{id:"q5",prompt:"Where do names such as worm or trojan come from?",options:["From what the malware does","From the company that found it","From the first letter of its file, in the order of the alphabet","From the country in which it was found"],correct:0,explanation:"They describe behaviour. Real malware often belongs to several families: a trojan opens the door, a worm spreads it, and ransomware collects the money.",promptHtml:"Where do names such as worm or trojan come from?",optionsHtml:["From what the malware does","From the company that found it","From the first letter of its file, in the order of the alphabet","From the country in which it was found"],explHtml:"They describe behaviour. Real malware often belongs to several families: a trojan opens the door, a worm spreads it, and ransomware collects the money."}],groups:[{title:"Eight samples",checks:["travel","gifts","quiet","power"]},{title:"On your own desk",checks:["miner","stop"]},{title:"In the logs",checks:["zero","spread","home","hash"]},{title:"The way back",checks:["first","backup"]}],walk:`<ol>
<li>Sample 1 is a worm, by itself over the network. Sample 2 is a virus, in other programs that people pass on.</li>
<li>Sample 3 is a trojan horse, a person installs it. Sample 4 is ransomware: confidentiality and availability.</li>
<li>Sample 5 is a key logger: only confidentiality. Sample 6 is a rootkit: somebody with full rights put it there.</li>
<li>Sample 7 is a bot and hurts somebody else. Sample 8 is a cryptominer and hurts the owner.</li>
<li><code>Get-Process | Sort-Object CPU -Descending | Select-Object -First 5</code>: <code>tidesaver</code>.</li>
<li><code>Get-Process tidesaver | Select-Object Path</code>, then <code>Stop-Process -Name tidesaver</code>.</li>
<li><code>Import-Csv C:\\Logs\\firewall.csv | Where-Object port -eq 445 | Select-Object -First 5</code>: 10.20.4.71 began.</li>
<li>The same with <code>Group-Object source</code>: four computers.</li>
<li><code>Import-Csv C:\\Logs\\proxy.csv | Group-Object host | Sort-Object Count -Descending</code>: <code>status.tidesync.example</code>, 30 times.</li>
<li><code>Get-FileHash C:\\Quarantine\\*</code> and <code>Get-Content C:\\Logs\\known-bad.txt</code>: <code>harbour-lights.scr</code>.</li>
<li><code>Import-Csv C:\\Logs\\fileserver.csv | Where-Object file -like *.locked | Select-Object -First 1</code>: 02:14.</li>
<li>The backup of 18 November ran at 03:00, after that. The good one is from 2026-11-17.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The families of malware, and how to tell them apart</li>
<li>How malware arrives, stays and calls home</li>
<li>To find traces in the logs of a firewall, a proxy and a file server</li>
<li>What to do first, and which backup to use</li>
</ul>
<p>This lab contains no malware, only descriptions of behaviour and logs. Never try real samples. People who study them for a living use separate computers without any connection.</p>
<h2 id="s-families">Families</h2>
<p><strong>Malware</strong> means malicious software: every program that was made to harm somebody. The families have their names from what they do. They answer different questions, so one sample can belong to several.</p>
<p><strong>How does it spread?</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Family</th>
<th>Behaviour</th>
<th>Signs</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Virus</strong></td>
<td>Lives in other programs or documents. It needs somebody who starts them</td>
<td>Programs grow, documents want to run macros</td>
</tr>
<tr>
<td><strong>Worm</strong></td>
<td>Is a program of its own and looks for the next computer by itself, often through a hole that has an update already</td>
<td>One computer knocks at all others, at the same port</td>
</tr>
<tr>
<td><strong>Trojan horse</strong></td>
<td>Looks useful, and people install it themselves</td>
<td>A second, nameless program beside the one you wanted</td>
</tr>
</tbody></table></div>
<p><strong>What does it want?</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Family</th>
<th>Behaviour</th>
<th>Signs</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Ransomware</strong></td>
<td>Encrypts files and demands money. Often it copies them first</td>
<td>Hundreds of renamed files in minutes, a note with a price</td>
</tr>
<tr>
<td><strong>Wiper</strong></td>
<td>Destroys data, without any way back</td>
<td>Looks like ransomware, but nobody can help you</td>
</tr>
<tr>
<td><strong>Spyware</strong></td>
<td>Watches. A <strong>key logger</strong> records what you type, an <strong>infostealer</strong> takes stored passwords</td>
<td>Nearly none. Small, regular uploads</td>
</tr>
<tr>
<td><strong>Bot</strong></td>
<td>Waits for orders. Many bots together are a <strong>botnet</strong>, for spam or for <strong>DDoS</strong> attacks</td>
<td>Asks an address at regular times</td>
</tr>
<tr>
<td><strong>Cryptominer</strong></td>
<td>Calculates digital coins with your electricity</td>
<td>A loud fan, a busy processor at night</td>
</tr>
<tr>
<td><strong>Adware</strong></td>
<td>Shows advertisements and changes your browser</td>
<td>Windows that you did not open</td>
</tr>
</tbody></table></div>
<p><strong>How does it stay?</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Family</th>
<th>Behaviour</th>
<th>Signs</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Back door</strong>, <strong>RAT</strong></td>
<td>Lets somebody in again, or control the computer from outside</td>
<td>An open port, commands that nobody typed</td>
</tr>
<tr>
<td><strong>Rootkit</strong></td>
<td>Hides itself and others, deep in the system</td>
<td>The computer says something else than its disk</td>
</tr>
<tr>
<td><strong>Logic bomb</strong></td>
<td>Waits for a date or an event</td>
<td>Nothing at all, until it happens</td>
</tr>
</tbody></table></div>
<p>Some attacks need no file of their own. They use tools that are on every computer already, such as PowerShell. This is called <strong>fileless</strong> malware or <strong>living off the land</strong>. A search for bad files finds nothing there, so you have to watch behaviour.</p>
<h2 id="s-a-typical-chain">A typical chain</h2>
<ol>
<li><strong>Arrival</strong>: a mail with a document, a false update, an open remote desktop.</li>
<li>A small program, the <strong>dropper</strong> or <strong>downloader</strong>, brings the rest.</li>
<li>It makes itself at home: autostart, scheduled task, service.</li>
<li>It <strong>calls home</strong>. The computer of the attacker is called a <strong>command and control</strong> server, or C2.</li>
<li>It looks around, takes more rights and spreads.</li>
<li>The goal: copy, encrypt, calculate, attack others.</li>
</ol>
<p>At every step you can notice it. And at every step you can stop it.</p>
<h2 id="s-looking-at-the-processor">Looking at the processor</h2>
<p>Your own computer first. A program that works while nobody uses it is suspicious. And the place of its file tells you a lot: programs that you installed are in <code>C:\\Program Files</code>. A program in a folder for temporary files has mostly come in by the side door.</p>
<pre><code>Get-Process | Sort-Object CPU -Descending | Select-Object -First 5
Get-Process tidesaver | Select-Object Name, Id, Path
Stop-Process -Name tidesaver
</code></pre>
<p><code>CPU</code> is the time in seconds that a process has used since its start.</p>
<p>Stopping is not repairing. After it come the questions: how did it get here, does it start again, and what else came with it?</p>
<h2 id="s-traces-in-logs">Traces in logs</h2>
<p>The logs in this lab are tables with commas. <code>Import-Csv</code> makes objects out of them, and then you filter and count as always.</p>
<p><strong>Who began?</strong> A worm shows itself when one source knocks at one port of many targets. The first one in time is the computer where it came in, the <strong>patient zero</strong>.</p>
<pre><code>$fw = Import-Csv C:\\Logs\\firewall.csv
$fw | Where-Object port -eq 445 | Select-Object -First 5
$fw | Where-Object port -eq 445 | Group-Object source
</code></pre>
<p>Port 445 is file sharing in Windows. Office computers need it for the server, but not between each other.</p>
<p><strong>Who calls home?</strong> People are irregular. Programs are not. A request of the same size, to the same host, every 60 seconds, is called a <strong>beacon</strong>.</p>
<pre><code>$px = Import-Csv C:\\Logs\\proxy.csv
$px | Group-Object host | Sort-Object Count -Descending
$px | Where-Object host -like status* | Select-Object -First 5
</code></pre>
<p><strong>Is this file known?</strong> A fingerprint (hash) identifies a file. Lists with fingerprints of malware are exchanged between companies. Such a trace is called an <strong>indicator of compromise</strong>, IOC.</p>
<pre><code>Get-FileHash C:\\Quarantine\\*
Select-String -Path C:\\Logs\\known-bad.txt -Pattern (Get-FileHash C:\\Quarantine\\berth-plan.pdf).Hash
</code></pre>
<p>If it is not on the list, that proves nothing. Change one byte, and the fingerprint is new.</p>
<h2 id="s-after-ransomware-which-backup">After ransomware: which backup?</h2>
<p>A backup copies what is there, also locked files. So first find the moment at which it began, and then take the last backup <strong>before</strong> it. That it says <code>ok</code> only means that the copying worked.</p>
<p>Three more rules: at least one copy must be where the malware cannot reach it (not connected, or not changeable). Try the way back before you need it. And do not bring anything back before you know how it came in.</p>
<h2 id="s-first-steps-when-you-find-malware">First steps when you find malware</h2>
<ul>
<li>Cut the computer off from the network, by cable and Wi-Fi. Do not switch it off in a hurry: the memory holds traces.</li>
<li>Tell the security team, and write down the time and what you saw.</li>
<li>Look for the same traces on other computers.</li>
<li>Change passwords from a clean computer.</li>
<li>Set the computer up again. After a serious infection, cleaning is not enough.</li>
</ul>
<p>How to do this in the right order is the subject of a later lab.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/83/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling</a></li>
<li><a href="https://www.cisa.gov/stopransomware/ransomware-guide" target="_blank" rel="noopener noreferrer">CISA: StopRansomware guide</a></li>
<li><a href="https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks" target="_blank" rel="noopener noreferrer">NCSC: Mitigating malware and ransomware attacks</a></li>
</ul>
`,module:"19-security-concepts"},{schema_version:1,id:"07-principles",title:"Trust nobody, politely",summary:"One stolen password should not open the whole company. Take away what nobody uses, separate what must not be in one hand, and write a policy that checks instead of trusts.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["least privilege","separation of duties","need to know","defence in depth","zero trust","default deny","sudo"],objectives:["Give every person only the rights that the work needs","Find rights that together are dangerous","Explain why the office network is no proof","Build protection in layers"],standards:{nist:["SP 800-207","SP 800-53r5 AC-5, AC-6","SP 800-160v1r1"],cis:["Control 5","Control 6"],cwe:["CWE-250","CWE-269"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk"],world:{admin:!0},apps:["access","gate","dossier","terminal","files","editor","guide"],open:["access"],banner:!1,notify:{title:"Who may do what?",body:"Mary: Everybody got the rights that he asked for, for eleven years. Nobody ever gave one back. Can you look at it, without stopping the work? The sudo password is shellschool.",icon:"access"},users:{owen:{uid:1024,gecos:"Owen Price"}},files:[{path:"/etc/sudoers.d/yard",owner:"root",group:"root",mode:"440",age:700,content:`# Owen must be able to restart the label printer (Martin, in a hurry)
owen ALL=(ALL) NOPASSWD: ALL
`},{path:"/usr/lib/systemd/system/label-printer.service",owner:"root",age:700,content:`[Unit]
Description=Label printer in the warehouse

[Service]
ExecStart=/opt/labels/labeld

[Install]
WantedBy=multi-user.target
`},{path:"/opt/labels/labeld",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE7%",age:700}],services:[{unit:"label-printer",state:"active",since:"9d",enabled:!0,id:"labeld",name:"labeld",hello:["Waiting for labels"]}],risk:{access:{people:[{id:"tyler",name:"Tyler Marsh",job:"Planning",about:`Makes the plan for ships and cranes. Looks up which bookings there are for a day.

"I was in customer service once, and in accounts for a summer. Why?"`},{id:"paige",name:"Paige Riley",job:"Customer service",about:"Talks to customers, changes their data and their bookings. She also enters new suppliers into the list."},{id:"grace",name:"Grace Holt",job:"Accounts",about:`Pays the bills. For that she looks up the bank account of a supplier in the list.

"I can also change the list. That is practical when somebody has a new account."`},{id:"lily",name:"Lily Bright",job:"Personnel",about:"Looks after contracts, salaries and holidays."},{id:"owen",name:"Owen Price",job:"Warehouse",about:"Looks up what arrives today, and marks it as arrived."},{id:"martin",name:"Martin Olson",job:"IT",about:`Looks after the servers and the crane control. Reads the log archive when he looks for a fault.

"Of course I may delete logs. I may do everything."`}],systems:[{id:"cust",name:"Customer database",holds:"3,100 customers",harm:{read:"He copies all customers and their prices.",write:"He copies all customers, and changes their bank accounts and addresses."}},{id:"book",name:"Bookings",holds:"Which container on which ship",harm:{read:"He sees which container holds expensive things.",write:"He lets containers disappear on paper."}},{id:"supp",name:"Supplier list",holds:"Suppliers and their bank accounts",harm:{read:"He sees the suppliers.",write:"He writes his own bank account beside the name of a supplier."}},{id:"pay",name:"Payments",holds:"Bank transfers",harm:{read:"He sees all payments.",write:"He sends money."}},{id:"staff",name:"Personnel files",holds:"Contracts, illnesses, salaries",harm:{read:"He reads illnesses and salaries of all colleagues.",write:"He changes contracts and salaries."}},{id:"crane",name:"Crane control",holds:"Plans and movements",harm:{read:"He sees the plans.",write:"He changes weights in the plan.",admin:"He controls the cranes."}},{id:"serv",name:"Servers",holds:"Everything below everything",harm:{read:"He looks around on the servers.",write:"He puts his own programs on the servers.",admin:"Everything belongs to him."}},{id:"logs",name:"Log archive",holds:"Who did what, and when",harm:{read:"He sees what we can see.",write:"He deletes his own traces.",admin:"He deletes his own traces."}}],have:{tyler:{cust:"write",book:"write",supp:"read",pay:"read",staff:"read",crane:"write",serv:"read"},paige:{cust:"write",book:"write",supp:"write"},grace:{supp:"write",pay:"write",cust:"read"},lily:{staff:"write",pay:"read"},owen:{book:"write",crane:"read"},martin:{serv:"admin",crane:"admin",logs:"admin"}},need:{tyler:{book:"read",crane:"write"},paige:{cust:"write",book:"write",supp:"write"},grace:{supp:"read",pay:"write"},lily:{staff:"write"},owen:{book:"write"},martin:{serv:"admin",crane:"admin",logs:"read"}},used:{tyler:{cust:"never",book:"today, only read",supp:"never",pay:"3 years ago",staff:"never",crane:"today",serv:"never"},grace:{cust:"never",supp:"today, only read",pay:"today"},lily:{staff:"today",pay:"2 years ago"},owen:{book:"today",crane:"never"},martin:{serv:"today",crane:"yesterday",logs:"last week, only read"},paige:{cust:"today",book:"today",supp:"last week"}},conflict:[{a:["supp","write"],b:["pay","write"],why:"Conflict: whoever can write a bank account into the supplier list and also pay can invent a supplier and send money to himself. Nobody else has to say yes."},{a:["serv","admin"],b:["logs","write"],why:"Conflict: whoever can do everything on the servers and also change the logs leaves no traces, neither when he makes a mistake nor when somebody steals his account."}]},gate:{intro:"This door stands in front of all systems of Harbourline. For each request it has to decide: yes or no. On the left you write the policy, on the right you see what it would have done yesterday.",rules:[{id:"net",label:"Requests from the office network",value:"trust",options:[["trust","are trusted"],["ignore","are checked like all others"]],about:"The old idea: inside is good, outside is bad."},{id:"device",label:"Which devices may come in?",value:"any",options:[["any","Every device"],["managed","Only healthy devices of the company"]]},{id:"mfa",label:"A second proof beside the password",value:"never",options:[["never","Never"],["outside","Only from outside"],["always","Always"]],about:"For example a code or a key. More about this in the module on authentication."},{id:"role",label:"Does the job need this system?",value:"off",options:[["off","Do not ask"],["on","Only for people whose job needs it"]]},{id:"default",label:"If no rule speaks about a request",value:"allow",options:[["allow","Let it in"],["deny","Refuse it"]]}],requests:[{id:"r1",who:"Paige Riley",what:"opens the bookings",net:"office",device:"managed",second:!0,may:!0,want:"allow",oops:"Paige cannot work."},{id:"r2",who:"Martin Olson",what:"looks after a server, from home",net:"home",from:"at home",device:"managed",second:!0,may:!0,want:"allow",oops:"Martin cannot help at night any more."},{id:"r3",who:'"Grace Holt"',what:"opens the payments, at 03:12",net:"internet",from:"internet, another country",device:"other",dev:"unknown device",second:!1,may:!0,want:"deny",oops:"It was not Grace. Somebody had bought her password."},{id:"r4",who:"A laptop that nobody knows",what:"reads the customer database",net:"office",device:"other",dev:"unknown device in the meeting room",second:!1,known:!1,want:"deny",oops:"Somebody had plugged his own laptop into the wall."},{id:"r5",who:"Tyler Marsh",what:"opens the personnel files",net:"office",device:"managed",second:!0,may:!1,want:"deny",oops:"Tyler was only curious. But it is none of his business."},{id:"r6",who:"A program on the laptop of Owen",what:"copies the customer database",net:"office",device:"managed",second:!1,may:!1,want:"deny",oops:"Malware on a computer that was inside."},{id:"r7",who:"Owen Price",what:"marks a container as arrived",net:"office",device:"managed",second:!0,may:!0,want:"allow",oops:"The warehouse stands still."},{id:"r8",who:"Lily Bright",what:"writes a contract, on the train",net:"train",from:"on the train",device:"managed",second:!0,may:!0,want:"allow",oops:"Lily cannot work on the train."},{id:"r9",who:'"Jason Webb"',what:"opens the personnel files",net:"internet",from:"internet, a cafe",device:"managed",second:!1,may:!0,want:"deny",oops:"A thief had the laptop of Jason, and the note with the password that stuck on it."},{id:"r10",who:"Dylan Fox",what:"opens the archive of the new cameras",net:"office",device:"managed",second:!0,may:null,want:"deny",oops:"Nobody had thought about rights for this system yet. So everybody could see it."}]},dossier:{title:"Five pictures",judge:"Which principle is it?",items:[{id:"castle",name:"The castle",sub:"Wales, about 1300",tabs:[{t:"Picture",body:"A ditch with water. Behind it a wall, and behind it a second, higher wall. A gate with four doors, one behind the other. If the first door burns, the second one stands."}],ask:[{id:"p",label:"Principle",options:["Defence in depth","Least privilege","Separation of duties","Zero trust","Secure defaults"],want:["Defence in depth"],yes:"Every layer counts with the failure of the one before it.",no:"Count the walls."}]},{id:"hotel",name:"The hotel card",sub:"Third floor",tabs:[{t:"Picture",body:"Your card opens your room, the lift and the pool. Not the other rooms, not the kitchen, and tomorrow at eleven it opens nothing any more."}],ask:[{id:"p",label:"Principle",options:["Defence in depth","Least privilege","Separation of duties","Zero trust","Secure defaults"],want:["Least privilege"],yes:"Only what you need, and only as long as you need it.",no:"How many doors does this card open, and for how long?"}]},{id:"cheque",name:"The two signatures",sub:"At the bank",tabs:[{t:"Picture",body:"The club has 40,000 pounds. A payment over 500 pounds needs the signature of the treasurer, and that of the president."}],ask:[{id:"p",label:"Principle",options:["Defence in depth","Least privilege","Separation of duties","Zero trust","Secure defaults"],want:["Separation of duties"],yes:"One alone cannot do it. For a theft, two must agree.",no:"What can the treasurer do alone?"}]},{id:"airport",name:"The airport",sub:"Gate 14",tabs:[{t:"Picture",body:"You showed your passport at the desk, and again at the border. At the gate somebody looks at it once more. The pilot, who works here for 20 years, also goes through the check."}],ask:[{id:"p",label:"Principle",options:["Defence in depth","Least privilege","Separation of duties","Zero trust","Secure defaults"],want:["Zero trust"],yes:"Being inside is no proof. Everybody is checked at every door, also the pilot.",no:"Why does nobody say: you are inside already, so you are fine?"}]},{id:"fridge",name:"The door of the saw",sub:"In the workshop",tabs:[{t:"Picture",body:"The big saw stands still when nobody touches it. It runs only while somebody holds two buttons. If the power fails and comes back, it stays off until somebody switches it on again."}],ask:[{id:"p",label:"Principle",options:["Defence in depth","Least privilege","Separation of duties","Zero trust","Secure defaults"],want:["Secure defaults"],yes:"Without a decision, the machine is in its safe state.",no:"In which state is the saw when nobody does anything?"}]}]}}},checks:[{id:"stolen",title:"Open **Access Review** and choose Tyler. If somebody steals his password, how many of the 8 systems can he reach?",type:"answer_submitted",prompt:"Number",accept:["7","seven"],see:{t:"Least privilege",id:"s-least-privilege"},near:[{k:"ans",v:"8",html:"Almost. One system says <code>No access</code>."}],hints:["In the Access Review, choose Tyler Marsh.","Press <code>What if the password of Tyler is stolen?</code>","He reaches <strong>7</strong> of 8 systems. Only the log archive is closed for him."],learnHtml:"Every right of an employee is also a right of the person who steals his account. So look at the list with the eyes of a thief. Tyler has changed his department twice, and nobody ever took anything away.",answer:{v:"7"},titleHtml:"Open <strong>Access Review</strong> and choose Tyler. If somebody steals his password, how many of the 8 systems can he reach?"},{id:"tyler",title:"Read what Tyler does for a living, and take away all the rest",detail:"Look at `Last used`. The working day must still work for him",type:"simulated_state",condition:"right.tyler.cust == none && right.tyler.book == read && right.tyler.supp == none && right.tyler.pay == none && right.tyler.staff == none && right.tyler.crane == write && right.tyler.serv == none",see:{t:"Least privilege",id:"s-least-privilege"},near:[{k:"if",cond:"right.tyler.book == write",html:"He only looks up bookings. <code>Read</code> is enough."},{k:"if",cond:"right.tyler.crane == none || right.tyler.crane == read",html:"He makes the plan for the cranes. For that he must be able to change it."},{k:"if",cond:"right.tyler.book == none",html:"Without the bookings he cannot plan. Reading is enough."}],hints:["Bookings: does he change them, or does he only read them?","He needs two systems. In one of them he only reads, and in the other one he makes changes.","Bookings <code>Read</code>, Crane control <code>Change</code>, and everywhere else <code>No access</code>."],learnHtml:"Read what he does: he looks up bookings, and he makes the plan for the cranes. The line <code>Last used</code> helps you. Take away all the rest. If you take away too much, he cannot work, and the button for the working day will tell you.",answer:{steps:["Bookings <code>Read</code>, Crane control <code>Change</code>, and everywhere else <code>No access</code>."]},titleHtml:"Read what Tyler does for a living, and take away all the rest",detailHtml:"Look at <code>Last used</code>. The working day must still work for him"},{id:"duties",title:"Two people have a conflict of duties. Take one right from each of them, so that both conflicts are gone and both can still work",type:"simulated_state",condition:"right.conflicts == 0 && right.grace.pay == write && right.grace.supp == read && right.martin.serv == admin && right.martin.logs == read",see:{t:"Separation of duties",id:"s-separation-of-duties"},near:[{k:"if",cond:"right.grace.pay == none || right.grace.pay == read",html:"Grace pays the bills, that is her job. Take away the other half."},{k:"if",cond:"right.martin.serv != admin",html:"Martin looks after the servers. Take away his power over the logs instead."},{k:"if",cond:"right.martin.logs == none",html:"He reads the logs when he looks for a fault. Give him <code>Read</code>."},{k:"if",cond:"right.grace.supp == none",html:"She looks up the bank accounts there. Give her <code>Read</code>."}],hints:["Open Grace. She pays the bills. What does she only have to look up?","Open Martin. He looks after the servers. What does he only read in the log archive?","Grace: Supplier list <code>Read</code>. Martin: Log archive <code>Read</code>."],learnHtml:"Two people have the note <code>Conflict of duties</code>. Neither of them did anything wrong. But each of them holds two rights that together are dangerous. Read the red text, and decide which of the two rights the job really needs.",answer:{steps:["Grace: Supplier list <code>Read</code>.","Martin: Log archive <code>Read</code>."]},titleHtml:"Two people have a conflict of duties. Take one right from each of them, so that both conflicts are gone and both can still work"},{id:"rest",title:"Go through the others. At the end nobody has a right that he does not need. Then press **Try a normal working day**",type:"simulated_state",condition:"right.extra == 0 && right.day == ok",see:{t:"Least privilege",id:"s-least-privilege"},near:[{k:"if",cond:"right.day == trouble",html:"Somebody cannot work. Read who complains, and give this right back."},{k:"if",cond:"right.extra == 0",html:"Nobody has too much now. Press <code>Try a normal working day</code>, to be sure that nobody has too little."},{k:"if",cond:"right.extra == 1",html:"One right is still too much. Look for <code>Last used: never</code>, or a very long time ago."}],hints:["Grace, Lily and Owen each have one right that they never use.","Grace: Customer database. Lily: Payments. Owen: Crane control.","Set these three to <code>No access</code>, and press <code>Try a normal working day</code>."],learnHtml:"Now the others. For each right ask: is it used, and what for? A review is finished only when everybody can still work. If you do not check that, people begin to share accounts, and that is worse than before.",answer:{steps:["Set these three to <code>No access</code>, and press <code>Try a normal working day</code>."]},titleHtml:"Go through the others. At the end nobody has a right that he does not need. Then press <strong>Try a normal working day</strong>"},{id:"again",title:"Steal the password of Tyler once more. How many systems can the thief reach now?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"How they work together",id:"s-how-they-work-together"},near:[{k:"ans",v:"7",html:"That was before. Press the button once more."}],hints:["Choose Tyler, and press the red button again.","Read the first line below.","Only <strong>2</strong> of 8 systems: the bookings, which he can only read, and the crane plan."],learnHtml:"The same thief, the same password. What has changed is not the lock, but what is behind the door. This is the reason for all the work: you cannot prevent every theft, but you can decide in advance how much it is worth.",answer:{v:"2"},titleHtml:"Steal the password of Tyler once more. How many systems can the thief reach now?"},{id:"sudo",title:"On `files01`, Owen may do everything as root. Give him only what he needs: `/usr/bin/systemctl restart label-printer`",detail:"The rule is in `/etc/sudoers.d/yard`",type:"simulated_state",condition:"maysudo(owen, /usr/bin/systemctl restart label-printer) && !maysudo(owen, /usr/bin/cat /etc/shadow) && !maysudo(owen, /usr/bin/bash)",see:{t:"Least privilege",id:"s-least-privilege"},near:[{k:"if",cond:"!maysudo(owen, /usr/bin/systemctl restart label-printer)",html:"Now Owen cannot restart the printer. Write the whole path and the whole command: <code>/usr/bin/systemctl restart label-printer</code>."},{k:"if",cond:"maysudo(owen, /usr/bin/systemctl stop ssh)",html:"He may still do too much. Write the whole command into the rule, with <code>restart label-printer</code>."},{k:"prog",name:"visudo"}],hints:["<code>sudo cat /etc/sudoers.d/yard</code> shows the rule. The last word says which commands he may run.","<code>sudo visudo -f /etc/sudoers.d/yard</code> opens it. Save with Ctrl+O and Enter, leave with Ctrl+X.","The line must be <code>owen ALL=(root) NOPASSWD: /usr/bin/systemctl restart label-printer</code>"],learnHtml:"On the server it is the same story. Owen should restart the label printer, and in a hurry he got everything. Edit the file with <code>visudo</code>: it checks the rule before it saves it. A mistake in such a file can lock out everybody.",answer:{cmds:["echo 'owen ALL=(root) NOPASSWD: /usr/bin/systemctl restart label-printer' | sudo tee /etc/sudoers.d/yard"]},titleHtml:"On <code>files01</code>, Owen may do everything as root. Give him only what he needs: <code>/usr/bin/systemctl restart label-printer</code>",detailHtml:"The rule is in <code>/etc/sudoers.d/yard</code>"},{id:"let",title:"Open the **Policy Desk** and try the policy of today. How many requests were let in that should have been refused?",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"Zero trust",id:"s-zero-trust"},near:[{k:"ans",v:"4",html:"This is how many were decided well. How many were not?"}],hints:["Open the Policy Desk, and press <code>Try it with the requests of yesterday</code>.","Count the red ones in the list.","<strong>6</strong> were let in. All six, to be exact."],learnHtml:"Eleven years ago, the policy was simple: whoever is in the office is good. Let it decide about ten requests of yesterday. Four of them were honest work. The others were not. Look at how the door was opened for them.",answer:{v:"6"},titleHtml:"Open the <strong>Policy Desk</strong> and try the policy of today. How many requests were let in that should have been refused?"},{id:"trust",title:"Change only the first rule: the office network is no proof any more. Try it again, and see whom it stops",type:"simulated_state",condition:"gate.net == ignore && gate.runs >= 2 && gate.let > 0",see:{t:"Zero trust",id:"s-zero-trust"},near:[{k:"if",cond:"gate.net == ignore",html:"Good. Now press <code>Try it with the requests of yesterday</code> again."}],hints:["The first rule is about the office network.","Choose <code>are checked like all others</code>, and press the green button again.","The unknown laptop is refused now. The others still get in, because nobody asks anything else yet."],learnHtml:"Begin with the oldest mistake. An unknown laptop hung on a socket in the meeting room, and that was enough. Change only this rule and nothing else, so that you see what it does alone.",answer:{steps:["The unknown laptop is refused now.","The others still get in, because nobody asks anything else yet."]},titleHtml:"Change only the first rule: the office network is no proof any more. Try it again, and see whom it stops"},{id:"policy",title:"Now the other rules, until all ten requests are decided well",type:"simulated_state",condition:"gate.wrong == 0",see:{t:"How they work together",id:"s-how-they-work-together"},near:[{k:"if",cond:"gate.let == 1",html:"Only one is left. Read the red note, and look for the rule that would have stopped him."},{k:"if",cond:"gate.block > 0",html:"Somebody honest was refused. Read the red note."}],hints:["The thief at 03:12 had an unknown device. Tyler was curious. And for the cameras there is no rule at all.","Jason&#39;s laptop was stolen, with the password on it. Which question stops the thief?","<code>Only healthy devices of the company</code>, second proof <code>Always</code> (or <code>Only from outside</code>), <code>Only for people whose job needs it</code>, <code>Refuse it</code>. Then try it again."],learnHtml:"Now ask the right questions at the door: who are you, with which device, and does your job need this? Read the red notes. Each of them tells you which question is still missing. The honest four must always get in.",answer:{steps:["<code>Only healthy devices of the company</code>, second proof <code>Always</code> (or <code>Only from outside</code>), <code>Only for people whose job needs it</code>, <code>Refuse it</code>.","Then try it again."]},titleHtml:"Now the other rules, until all ten requests are decided well"},{id:"layer",title:"One layer fails: set the second proof to `Never`, and leave the rest. How many attackers get in now?",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"Defence in depth",id:"s-defence-in-depth"},near:[{k:"ans",v:"6",html:"That was with the old policy. Leave the other four rules as they are now."},{k:"ans",v:"0",html:"Did you set the second proof to <code>Never</code>, and press the button again?"}],hints:["Set <code>A second proof beside the password</code> to <code>Never</code>, and leave everything else.","Press the green button and count the red ones.","Only <strong>1</strong> gets in: the thief with the stolen laptop. Before, there were six."],learnHtml:"You have five layers now. Each of them can fail one day. So break one on purpose, here where it costs nothing: imagine that the second proof does not work any more. Before you press the button, guess how many get in.",answer:{v:"1"},titleHtml:"One layer fails: set the second proof to <code>Never</code>, and leave the rest. How many attackers get in now?"},{id:"back",title:"Put it back. All ten must be right again",type:"simulated_state",after:"layer",condition:"gate.wrong == 0 && gate.mfa != never",see:{t:"Defence in depth",id:"s-defence-in-depth"},near:[{k:"if",cond:"gate.mfa == always",html:"The rule is back. Press the green button, to see that all ten are right."}],hints:["Set the second proof back.","Do not forget to try it again.","<code>Always</code>, and then <code>Try it with the requests of yesterday</code>."],learnHtml:"One out of six, although a whole layer was gone. That is the value of different layers. Now repair it, because the thief with the laptop is still around.",answer:{steps:["<code>Always</code>, and then <code>Try it with the requests of yesterday</code>."]},titleHtml:"Put it back. All ten must be right again"},{id:"five",title:"Open **Five pictures**, and give each of them the name of its principle",type:"simulated_state",condition:"case.solved == 5",see:{t:"Separation of duties",id:"s-separation-of-duties"},near:[{k:"if",cond:"case.solved == 4",html:"One is still wrong. It has a red note."}],hints:["Open <code>Five pictures</code>. Two are about how many walls there are and how many people it needs.","The hotel card opens little, and not for long. The airport checks everybody, also the pilot. The saw is safe when nobody touches it.","Castle: <code>Defence in depth</code>. Hotel: <code>Least privilege</code>. Signatures: <code>Separation of duties</code>. Airport: <code>Zero trust</code>. Saw: <code>Secure defaults</code>."],learnHtml:"To finish, five pictures from outside of the computer world. If you find these ideas in a hotel or at the airport, you have understood them, and nobody can sell you an expensive box with the same name any more.",answer:{steps:["Castle: <code>Defence in depth</code>.","Hotel: <code>Least privilege</code>.","Signatures: <code>Separation of duties</code>.","Airport: <code>Zero trust</code>.","Saw: <code>Secure defaults</code>."]},titleHtml:"Open <strong>Five pictures</strong>, and give each of them the name of its principle"}],flags:[],quiz:[{id:"q1",prompt:"Somebody changes from accounts to planning, and keeps all old rights. After five changes he can open everything. What is this called?",options:["Privilege creep","Need to know, because he knows all departments and can help everywhere","Defence in depth","Separation of duties"],correct:0,explanation:"Rights are added on the first day, and nobody takes the old ones away. That is why companies look at all rights again regularly.",promptHtml:"Somebody changes from accounts to planning, and keeps all old rights. After five changes he can open everything. What is this called?",optionsHtml:["Privilege creep","Need to know, because he knows all departments and can help everywhere","Defence in depth","Separation of duties"],explHtml:"Rights are added on the first day, and nobody takes the old ones away. That is why companies look at all rights again regularly."},{id:"q2",prompt:"What is the main idea of zero trust?",options:["Nobody gets access to anything","Colleagues must not trust each other","All systems are moved to the cloud","The place in the network is no proof, so every request is checked"],correct:3,explanation:"NIST SP 800-207 says it like this: no implicit trust is granted to assets or user accounts based solely on their physical or network location.",promptHtml:"What is the main idea of zero trust?",optionsHtml:["Nobody gets access to anything","Colleagues must not trust each other","All systems are moved to the cloud","The place in the network is no proof, so every request is checked"],explHtml:"NIST SP 800-207 says it like this: no implicit trust is granted to assets or user accounts based solely on their physical or network location."},{id:"q3",prompt:"Grace may enter suppliers and pay bills. She is honest. Why separate it all the same?",options:["So that more people have work","It also protects her: a thief with her account cannot do it alone either","Because the law forbids it for accounts","Because she has too much to do"],correct:1,explanation:"Separation of duties does not mean suspicion. It protects against mistakes, against stolen accounts, and Grace against a false accusation.",promptHtml:"Grace may enter suppliers and pay bills. She is honest. Why separate it all the same?",optionsHtml:["So that more people have work","It also protects her: a thief with her account cannot do it alone either","Because the law forbids it for accounts","Because she has too much to do"],explHtml:"Separation of duties does not mean suspicion. It protects against mistakes, against stolen accounts, and Grace against a false accusation."},{id:"q4",prompt:'What does "default deny" mean?',options:["All old rights are deleted every night","Every password is refused at the first try","The administrator refuses every request once, and allows it when the person asks again","Everything that is not allowed is refused"],correct:3,explanation:"You write down what is allowed, and it is a short list. The other way round, you would have to think of everything bad in advance.",promptHtml:"What does &quot;default deny&quot; mean?",optionsHtml:["All old rights are deleted every night","Every password is refused at the first try","The administrator refuses every request once, and allows it when the person asks again","Everything that is not allowed is refused"],explHtml:"You write down what is allowed, and it is a short list. The other way round, you would have to think of everything bad in advance."},{id:"q5",prompt:"You have a very good firewall. Why do you still need rights on files and a second proof at the sign-in?",options:["Because the firewall does not work at night, when nobody is there to watch it","Because the law demands three products","Because firewalls are slow","Because every layer fails one day"],correct:3,explanation:"Defence in depth plans for failure. The question is not if a layer can fail, but what still stands when it does.",promptHtml:"You have a very good firewall. Why do you still need rights on files and a second proof at the sign-in?",optionsHtml:["Because the firewall does not work at night, when nobody is there to watch it","Because the law demands three products","Because firewalls are slow","Because every layer fails one day"],explHtml:"Defence in depth plans for failure. The question is not if a layer can fail, but what still stands when it does."}],groups:[{title:"Eleven years of rights",checks:["stolen","tyler","duties","rest","again"]},{title:"One command instead of all",checks:["sudo"]},{title:"The place is no proof",checks:["let","trust","policy"]},{title:"When one layer fails",checks:["layer","back","five"]}],walk:`<ol>
<li>Access Review, Tyler, <code>What if the password of Tyler is stolen?</code>: 7 of 8.</li>
<li>Tyler needs: Bookings <code>Read</code>, Crane control <code>Change</code>. Everything else: <code>No access</code>.</li>
<li>Grace: Supplier list <code>Read</code>. Martin: Log archive <code>Read</code>.</li>
<li>Grace: Customer database <code>No access</code>. Lily: Payments <code>No access</code>. Owen: Crane control <code>No access</code>. Then <code>Try a normal working day</code>.</li>
<li>Tyler again: 2 systems.</li>
<li><code>sudo visudo -f /etc/sudoers.d/yard</code>, and replace the last <code>ALL</code> with <code>/usr/bin/systemctl restart label-printer</code>.</li>
<li>Policy Desk, <code>Try it with the requests of yesterday</code>: 6 were let in by mistake.</li>
<li>Office network: <code>are checked like all others</code>. Try it again: the unknown laptop is refused.</li>
<li>Only healthy devices of the company, second proof always, only for people whose job needs it, refuse everything else.</li>
<li>Second proof <code>Never</code>: only the thief with the stolen laptop gets in. The other layers hold.</li>
<li>Set it back to <code>Always</code>, and try it again.</li>
<li>Castle: defence in depth. Hotel card: least privilege. Signatures: separation of duties. Airport: zero trust. Saw: secure defaults.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Least privilege, need to know, and how rights grow in secret</li>
<li>Separation of duties: what must not be in one hand</li>
<li>Zero trust: why the office network proves nothing</li>
<li>Defence in depth and secure defaults</li>
</ul>
<p>These principles are older than computers. Some of them are from castles and banks. Products change every year, and these ideas stay.</p>
<h2 id="s-least-privilege">Least privilege</h2>
<p><strong>Every person and every program gets only the rights that the work needs, and only as long as it needs them.</strong></p>
<p>Why? Not because people are bad, but because accounts are stolen and people make mistakes. The damage can never be larger than the rights. What a thief reaches with one stolen account is called the <strong>blast radius</strong>.</p>
<p>Close to it is <strong>need to know</strong>: even somebody with a high position reads only what his work requires.</p>
<p><strong>Rights grow in secret.</strong> A new job brings new rights, and nobody takes the old ones away. After ten years, the oldest colleague can open everything. This is called <strong>privilege creep</strong>. Against it helps an <strong>access review</strong>: once or twice a year, somebody who knows the work goes through the list and asks for each right: is it used? What for?</p>
<p>A good review has two halves:</p>
<ol>
<li>Take away what nobody used.</li>
<li>Check that everybody can still work. Otherwise people help themselves, share accounts, and it is worse than before.</li>
</ol>
<p>The same on Linux. This rule gives a person everything:</p>
<pre><code>owen ALL=(ALL) NOPASSWD: ALL
</code></pre>
<p>And this one gives him exactly one command:</p>
<pre><code>owen ALL=(root) NOPASSWD: /usr/bin/systemctl restart label-printer
</code></pre>
<p>Edit such files with <code>visudo</code>, because a mistake can lock out everybody: <code>sudo visudo -f /etc/sudoers.d/yard</code>.</p>
<p>For people who need full rights now and then, there is a good way in between: a normal account for the day, and full rights for one hour, on request, with a note in the log. This is called <strong>just in time</strong> access.</p>
<h2 id="s-separation-of-duties">Separation of duties</h2>
<p><strong>A dangerous action needs two people.</strong> Nobody should be able to do harm alone and hide it alone.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Must not be in one hand</th>
<th>Because</th>
</tr>
</thead>
<tbody><tr>
<td>Enter a supplier, and pay him</td>
<td>He could invent a supplier</td>
</tr>
<tr>
<td>Look after a server, and change its log</td>
<td>He could hide a mistake, or a thief could hide himself in his account</td>
</tr>
<tr>
<td>Write a program, and bring it to the customers without a second look</td>
<td>Nobody would notice a mistake or a back door</td>
</tr>
</tbody></table></div>
<p>It also protects honest people. If money is missing, nobody can suspect Grace alone, because she could not have done it alone.</p>
<p>In a small company this is difficult, because there are not enough people. Then use the second best way: somebody else looks at the list of payments every week.</p>
<h2 id="s-zero-trust">Zero trust</h2>
<p>The old picture was a castle: outside is evil, inside is good. Whoever was in the office network could reach everything. But today people work on the train, data is in the cloud, and attackers come in with a stolen password or an infected laptop. Then they are <strong>inside</strong>.</p>
<p><strong>Zero trust</strong> means: the place is no proof. Every request is checked, wherever it comes from. The American standard NIST SP 800-207 describes it. The questions at every door:</p>
<ul>
<li><strong>Who</strong> is it, and how sure are we? A password alone is weak, a second proof makes it strong.</li>
<li><strong>Which device</strong> is it? Does it belong to us, and does it have its updates?</li>
<li><strong>What</strong> does it want, and does the job need this?</li>
<li>Is something <strong>strange</strong> about it, such as the time or the place?</li>
</ul>
<p>It is not a product that you can buy, and it does not mean that colleagues do not trust each other. It means that a computer does not believe a claim without looking.</p>
<h2 id="s-secure-defaults">Secure defaults</h2>
<p><strong>If nobody decides anything, the safe thing happens.</strong> For a policy this means <strong>default deny</strong>: what no rule allows is refused.</p>
<p>The new camera system in this lab shows why. Nobody had thought about rights for it. With &quot;let it in&quot; as the standard, it was open for everybody on its first day. With &quot;refuse it&quot;, somebody would have called, and in five minutes there would have been a rule.</p>
<p>The same idea in case of a failure is called <strong>fail safe</strong> (or fail closed): if the check breaks down, the door stays closed. Be careful where people are concerned: a fire door must open.</p>
<h2 id="s-defence-in-depth">Defence in depth</h2>
<p><strong>Several different layers, one behind the other.</strong> Every layer fails one day: somebody forgets an update, a password is stolen, a rule has a mistake. Then the next one has to hold.</p>
<p>Good layers are <strong>different</strong>. Three firewalls from the same maker have the same hole. A second proof at the sign-in, small rights, a network in parts, a log that somebody reads, and a backup: they fail for different reasons.</p>
<p>You can test it: switch off one layer in your head, and ask what still stands. In this lab you do it on the Policy Desk.</p>
<h2 id="s-how-they-work-together">How they work together</h2>
<p>A thief has the password of Tyler.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Without</th>
<th>With</th>
</tr>
</thead>
<tbody><tr>
<td>The password is enough</td>
<td>He also needs the second proof and a device of the company (defence in depth, zero trust)</td>
</tr>
<tr>
<td>He reaches 7 of 8 systems</td>
<td>He reaches 2 (least privilege)</td>
</tr>
<tr>
<td>He writes his bank account into the supplier list and pays</td>
<td>He cannot do either, and nobody can do both (separation of duties)</td>
</tr>
<tr>
<td>He finds the new camera archive</td>
<td>Refused, because no rule allows it (secure defaults)</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/207/final" target="_blank" rel="noopener noreferrer">NIST SP 800-207: Zero Trust Architecture</a></li>
<li><a href="https://www.ncsc.gov.uk/collection/zero-trust-architecture" target="_blank" rel="noopener noreferrer">NCSC: Zero trust architecture design principles</a></li>
<li><a href="https://www.cs.virginia.edu/~evans/cs551/saltzer/" target="_blank" rel="noopener noreferrer">Saltzer and Schroeder, 1975: The Protection of Information in Computer Systems</a></li>
</ul>
`,module:"19-security-concepts"},{schema_version:1,id:"08-controls",title:"Spend it well",summary:"You have 11,000 pounds and a year full of trouble in front of you. Learn what kinds of controls there are, buy some, press start, and see what the year costs you.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["security controls","preventive","detective","corrective","administrative","physical","technical","budget","compensating control"],objectives:["Sort controls by what they do, and by what they are made of","Combine controls so that one covers the failure of another","Compare the cost of a control with the damage it prevents","Check whether a control really works"],standards:{nist:["SP 800-53r5"],iso:["ISO/IEC 27002:2022"],cis:["CIS Controls v8.1"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk"],apps:["board","dossier","terminal","files","editor","guide"],open:["board"],banner:!1,notify:{title:"The budget for next year",body:"Mary: 11,000 pounds, more is not possible. A salesman has already called me three times about a box that stops everything. You decide.",icon:"board"},files:[{path:"/home/learner/checks/README",content:`Do our controls do what is written on them? I looked at three.

updates.csv     how many days ago each computer got its last update
alarm.log       what the alarm system did in the last weeks
room-list.csv   who took the key of the server room
                                                      (Martin)
`,age:2},{path:"/home/learner/checks/updates.csv",content:`computer,days_since_last_update
web01,3
files01,6
backup01,41
ws-paige,2
ws-lily,5
ws-tyler,12
ws-grace,14
ws-owen,97
ws-jason,8
hall-screen,233
crane-pc,1460
`,age:1},{path:"/home/learner/checks/alarm.log",content:`2026-10-28 03:12:40 ALARM 214 wrong passwords for web01 in 10 minutes   mail to robert.hunt@harbourline.lab: sent
2026-10-28 03:12:41 mail server: robert.hunt@harbourline.lab: no such mailbox
2026-11-03 23:40:02 ALARM disk of files01 is 96 % full                  mail to robert.hunt@harbourline.lab: sent
2026-11-03 23:40:03 mail server: robert.hunt@harbourline.lab: no such mailbox
2026-11-11 02:55:19 ALARM new account with admin rights on files01       mail to robert.hunt@harbourline.lab: sent
2026-11-11 02:55:20 mail server: robert.hunt@harbourline.lab: no such mailbox
`,age:1},{path:"/home/learner/checks/room-list.csv",content:`date,name,taken,returned
2026-11-02,Martin Olson,09:10,09:55
2026-11-04,Martin Olson,14:02,14:40
2026-11-05,Electrician (Volt and Sons),10:30,11:15
2026-11-09,Martin Olson,08:20,08:35
2026-11-12,Cleaning (Brightside),18:05,
2026-11-16,Martin Olson,11:00,11:20
`,age:1}],risk:{board:{budget:11e3,classify:"Every control answers two questions. What does it do: does it stop an incident before it happens, does it notice it, or does it limit and repair the damage? And what is it made of: technology, rules for people, or something that you can touch?",controls:[{id:"mfa",name:"Second proof at sign-in",cost:2500,fn:"preventive",kind:"technical",about:"A stolen password alone does not open the door any more."},{id:"patch",name:"Program that installs all updates within 14 days",cost:2e3,fn:"preventive",kind:"technical",about:"It closes known holes on all computers, and reports those that it cannot reach."},{id:"call",name:"Rule: call back before you accept a new bank account",cost:200,fn:"preventive",kind:"administrative",about:"One page of paper, signed by Mary. It counts for everybody, also for her."},{id:"train",name:"Training and a clear rule for strange mails",cost:1500,fn:"preventive",kind:"administrative",about:"Two hours for each person, four times a year. With real examples, and without shame."},{id:"lock",name:"Lock and steel door for the server room",cost:800,fn:"preventive",kind:"physical",about:"Whoever wants to carry a server away needs more than a screwdriver."},{id:"ups",name:"Emergency battery for the cranes",cost:4e3,fn:"preventive",kind:"physical",about:"Two hours of power. Enough to lower every load, and to finish the ship."},{id:"logs",name:"Program that watches the logs and raises the alarm",cost:5e3,fn:"detective",kind:"technical",about:"It notices 200 wrong passwords, a new administrator, or a sign-in from two countries within one hour."},{id:"cam",name:"Camera at the gate",cost:2500,fn:"detective",kind:"physical",about:"It records who goes in and out. Nobody looks at the picture live."},{id:"backup",name:"Backups in another town, not connected, tested",cost:3500,fn:"corrective",kind:"technical",about:"Every night. Once every three months, Martin tries to bring everything back."},{id:"plan",name:"Emergency plan with one exercise a year",cost:1500,fn:"corrective",kind:"administrative",about:"Who calls whom, who decides, what comes first. On paper, because the computer may be off."},{id:"box",name:"WonderBox 9000 with artificial intelligence",cost:9e3,about:'"Stops 100 per cent of all attacks. Install it and sleep well." (from the brochure)'}],incidents:[{id:"invoice",name:"The false invoice",month:2,steps:["A mail with a new bank account arrives","Grace believes it","The money goes out"],stop:{train:1,call:2},loss:18400},{id:"password",name:"The stolen password",month:3,steps:["Somebody buys the password of Paige","He signs in at night","He reads mails for three weeks","Our contracts are for sale"],stop:{mfa:1},see:{logs:.3},loss:22e3},{id:"ransom",name:"Ransomware",month:5,steps:["A program finds an old hole","It comes in","It walks through the network","All files are locked"],stop:{patch:1},see:{logs:.5},fix:{backup:.15,plan:.7},loss:6e4},{id:"thief",name:"A thief in the server room",month:7,steps:["A man in a yellow vest walks in","He opens the server room","He carries two disks away"],stop:{lock:1},see:{cam:.8},loss:9e3},{id:"power",name:"The storm",month:9,steps:["Lightning strikes","The light goes out","A container hangs in the air for three hours"],stop:{ups:2},fix:{plan:.6},loss:7200},{id:"parcel",name:"The parcel that nobody ordered",month:10,steps:["A mail with an attachment arrives","Owen opens it","His computer must be set up again, and so must three others"],stop:{train:1,box:1},fix:{backup:.5},loss:8e3},{id:"oops",name:"One wrong click",month:11,steps:["Tyler wants to delete an old folder","It is the wrong one","The plans of the year are gone"],fix:{backup:.05},loss:12e3}]},dossier:{title:"The old crane computer",judge:"Your decision",items:[{id:"old",name:"The computer that must not be touched",sub:"crane-pc, last update four years ago",tabs:[{t:"The problem",body:`The computer of crane 1 is from 2014. Its system gets no updates any more. The maker of the crane says: if you change anything, the certificate of the crane is not valid any more.

A new control costs 85,000 pounds. Mary has planned it for the year after next.

The computer needs only one connection: it gets the plan of the day from files01.`}],ask:[{id:"what",label:"What do you do until then?",options:["Install the updates of another system","A network of its own for it, in which only files01 may talk to it","Nothing, it has always worked","Take it off the network and off the power"],want:["A network of its own for it, in which only files01 may talk to it"],yes:"If you cannot close the hole, you build a wall around it.",no:{"Nothing, it has always worked":"It has a known hole for each month of the last four years.",any:"The certificate must stay valid, and the crane must go on working."}},{id:"name",label:"What do we call such a control?",options:["A preventive control","A compensating control","A detective control","An insurance"],want:["A compensating control"],yes:"It replaces the control that is not possible here, and it must be as strong as the original one.",no:"It is preventive as well. But there is a special name for a control that stands in for another one."}]}]}}},checks:[{id:"fn",title:"Open **Control Board**, tab `Kinds of controls`. Choose for all ten: preventive, detective or corrective",type:"simulated_state",condition:"sorted.fn == 10",see:{t:"What a control is",id:"s-what-a-control-is"},near:[{k:"if",cond:"sorted.fn == 9",html:"One is still wrong. Look for a red note."},{k:"if",cond:"ctl.ups.fn == corrective",html:"The battery takes over in the same second, so the load never hangs in the air. It prevents the damage."},{k:"if",cond:"ctl.cam.fn == preventive",html:"It records. Nobody stands behind it and shouts. So does it stop anybody?"}],hints:["A lock stops somebody. A camera only sees him. A backup helps afterwards.","Two of the ten notice something, two of them repair something, and all the others prevent.","Detective: the program for the logs, and the camera. Corrective: the backups, and the emergency plan. All others: preventive."],learnHtml:"Before you buy tools, know what they are for. Ask one question for each: does it act <strong>before</strong> something happens, does it <strong>notice</strong> something, or does it <strong>repair</strong> something? Try it. If one is wrong, a note tells you what to think about.",answer:{steps:["Detective: the program for the logs, and the camera.","Corrective: the backups, and the emergency plan.","All others: preventive."]},titleHtml:"Open <strong>Control Board</strong>, tab <code>Kinds of controls</code>. Choose for all ten: preventive, detective or corrective"},{id:"kind",title:"And what are they made of: technical, administrative or physical?",type:"simulated_state",condition:"sorted.kind == 10",see:{t:"What a control is",id:"s-what-a-control-is"},near:[{k:"if",cond:"sorted.kind == 9",html:"One is still wrong. Look for a red note."}],hints:["Four are technical, three are administrative, three are physical.","The rule, the training and the plan are made of words. The lock, the battery and the camera are made of metal.","Technical: second proof, updates, log program, backups. Administrative: call back, training, plan. Physical: lock, battery, camera."],learnHtml:"Now the second question: what is it made of? A program is technical. A rule, a training or a plan is administrative, because it works through people. What you can touch and what stands in the building is physical.",answer:{steps:["Technical: second proof, updates, log program, backups.","Administrative: call back, training, plan.","Physical: lock, battery, camera."]},titleHtml:"And what are they made of: technical, administrative or physical?"},{id:"none",title:"Tab `Budget`. Buy nothing, and start the year. How large is the damage?",type:"answer_submitted",prompt:"Pounds",accept:["136600","136,600","£136,600","136.600"],see:{t:"Is it worth the money?",id:"s-is-it-worth-the-money"},near:[{k:"ans",v:"11000",html:"This is your budget. The damage is in the box below the last incident."},{k:"if",cond:"board.spent > 0",html:"You have bought something. Give it back, by clicking on it again, and start once more."}],hints:["Open the tab <code>Budget</code>, and leave everything as it is.","Press <code>Start the year</code>, and wait until December.","The damage is <strong>136,600</strong> pounds."],learnHtml:"Every control must be measured against something, so begin with zero. Buy nothing and let the year run. Seven things will happen, and you will see how far each of them gets when nobody stops it.",answer:{v:"136,600"},titleHtml:"Tab <code>Budget</code>. Buy nothing, and start the year. How large is the damage?"},{id:"box",title:"The salesman calls again. Buy only the WonderBox, and start the year. How large is the damage now?",type:"answer_submitted",prompt:"Pounds",accept:["128600","128,600","£128,600","128.600"],see:{t:"Is it worth the money?",id:"s-is-it-worth-the-money"},near:[{k:"ans",v:"137600",html:"This is damage and controls together. Look at the first number."},{k:"if",cond:"board.box == on && board.spent > 9000",html:"You have bought other things, too. This time, only the box."}],hints:["Choose only the WonderBox, and start the year.","See in how many of the seven incidents it plays a role at all.","The damage is <strong>128,600</strong> pounds. It stopped one mail. It cost more than it saved."],learnHtml:"&quot;Stops 100 per cent of all attacks&quot;, says the brochure. It costs nine of your eleven thousand pounds. You could argue with the salesman for a long time. Or you test it, for one year, in the simulation.",answer:{v:"128,600"},titleHtml:"The salesman calls again. Buy only the WonderBox, and start the year. How large is the damage now?"},{id:"cheap",title:"Give the box back. With 5,000 pounds at most, bring the damage below 40,000",type:"simulated_state",condition:"board.spent <= 5000 && board.ran > 0 && board.loss < 40000",see:{t:"Is it worth the money?",id:"s-is-it-worth-the-money"},near:[{k:"if",cond:"board.spent > 5000 && board.loss < 40000",html:"Good result, but it cost more than 5,000 pounds. Give something back, and start again."},{k:"if",cond:"board.loss > 1000000",html:"You have changed the controls. Press <code>Start the year</code>."}],hints:["Which three incidents are the most expensive ones? They make up 100,400 pounds.","Ransomware came through an old hole, the thief of contracts had only a password, and Grace believed a mail.","<code>Program that installs all updates</code>, <code>Second proof at sign-in</code>, and the rule to <code>call back</code>. Together 4,700 pounds. Then start the year."],learnHtml:"Now without the box. You do not need the whole budget to get rid of most of the damage. Look for controls that are cheap and stop something expensive. The best one of all costs 200 pounds.",answer:{steps:["<code>Program that installs all updates</code>, <code>Second proof at sign-in</code>, and the rule to <code>call back</code>.","Together 4,700 pounds.","Then start the year."]},titleHtml:"Give the box back. With 5,000 pounds at most, bring the damage below 40,000"},{id:"best",title:"Now use the whole budget. Bring the damage below 10,000",type:"simulated_state",condition:"board.ran > 0 && board.loss < 10000",see:{t:"Why you need a mix",id:"s-why-you-need-a-mix"},near:[{k:"if",cond:"board.loss > 1000000",html:"You have changed the controls. Press <code>Start the year</code>."},{k:"if",cond:"board.loss < 40000 && board.loss >= 10000",html:"Close. Read which incidents are still red, and look for one control that helps in more than one of them."}],hints:["Keep the three from the last task. What helps when the plans of the year are gone?","The battery is expensive, and the storm costs only 7,200 pounds. Leave it out.","Second proof, updates, call back, training, lock, and the backups. Together 10,500 pounds. Then start the year."],learnHtml:"Now all of the 11,000 pounds. Something is still expensive: Tyler will delete the wrong folder in November, and nobody can prevent that. Not everything can be stopped. For the rest you need something that repairs.",answer:{steps:["Second proof, updates, call back, training, lock, and the backups.","Together 10,500 pounds.","Then start the year."]},titleHtml:"Now use the whole budget. Bring the damage below 10,000"},{id:"layers",title:"Look at **The false invoice** in this year. Training stopped it. Which other control would have stopped it, if Grace had believed the mail?",detail:"Buy both, if you do not have them, and read the line below the incident",type:"answer_submitted",prompt:"Control",accept:["call back","callback","the rule to call back","/^(the )?(rule:? ?)?(to )?call(ing)? ?back.*$/"],see:{t:"Why you need a mix",id:"s-why-you-need-a-mix"},near:[{k:"ans",v:"training",html:"This is the first one. Which one stands behind it?"}],hints:["You need both the training and the second control in this year. Then open the tab <code>The year</code>.","Read the line under <code>The false invoice</code>: &quot;If that had failed: ...&quot;","It is the rule to <strong>call back</strong> before you accept a new bank account."],learnHtml:"Look below each incident, not only at the colour. There it says who stopped it, and who would have been next. A false mail can be so good that every training fails. Then something else must stand between the mail and the money.",answer:{v:"call back"},titleHtml:"Look at <strong>The false invoice</strong> in this year. Training stopped it. Which other control would have stopped it, if Grace had believed the mail?",detailHtml:"Buy both, if you do not have them, and read the line below the incident"},{id:"watch",title:"Give everything back and buy only the program that watches the logs. What does the stolen password cost now, instead of 22,000?",type:"answer_submitted",prompt:"Pounds",accept:["6600","6,600","£6,600","6.600"],see:{t:"Why you need a mix",id:"s-why-you-need-a-mix"},near:[{k:"ans",v:"22000",html:"This is without the program. Is it bought?"},{k:"if",cond:"board.spent > 5000",html:"Give all the others back, so that you see what this one does alone."}],hints:["Give all others back. The program costs 5,000 pounds.","Start the year, and look at <code>The stolen password</code> in March.","It costs <strong>6,600</strong> pounds instead of 22,000. Noticed early is half repaired."],learnHtml:"One question is still open: is it worth it to notice something that you cannot stop? Buy only the program that watches the logs. The password of Paige is stolen all the same. But this time, nobody has three weeks.",answer:{v:"6,600"},titleHtml:"Give everything back and buy only the program that watches the logs. What does the stolen password cost now, instead of 22,000?"},{id:"updates",title:"Does it work? The rule says: updates within 14 days. How many computers break it?",detail:"`~/checks/updates.csv`",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Does it really work?",id:"s-does-it-really-work"},near:[{k:"ans",v:"5",html:"Exactly 14 days are still allowed."},{k:"prog",name:"awk"}],hints:["<code>cat ~/checks/updates.csv</code>","<code>awk</code> can compare numbers: <code>awk -F, &#39;NR&gt;1 &amp;&amp; $2&gt;14&#39; ~/checks/updates.csv</code>","There are <strong>4</strong>: backup01, the computer of Owen, the screen in the hall, and the crane computer."],learnHtml:"Back to our real controls. The rule &quot;updates within 14 days&quot; exists since last year, and everybody believes in it. Martin has made a list. Fourteen days are fine, fifteen are not.",answer:{v:"4"},titleHtml:"Does it work? The rule says: updates within 14 days. How many computers break it?",detailHtml:"<code>~/checks/updates.csv</code>"},{id:"alarm",title:"The alarm rang three times, and nobody came. To whom did it write?",detail:"`~/checks/alarm.log`",type:"answer_submitted",prompt:"Name or address",accept:["robert.hunt@harbourline.lab","robert hunt","robert.hunt","hunt"],see:{t:"Does it really work?",id:"s-does-it-really-work"},near:[{k:"ans",v:"martin olson",html:"He would have come. But look at who really gets the mail."}],hints:["<code>cat ~/checks/alarm.log</code>","The mail server answers: no such mailbox.",'It writes to <strong><a href="mailto:robert.hunt@harbourline.lab" target="_blank" rel="noopener noreferrer">robert.hunt@harbourline.lab</a></strong>. Robert Hunt left the company, and nobody changed the address.'],learnHtml:"The alarm system works perfectly. It noticed an attack on passwords, a full disk, and a new administrator at three in the morning. It told somebody each time. Read the second line of each pair.",answer:{v:"robert.hunt@harbourline.lab"},titleHtml:"The alarm rang three times, and nobody came. To whom did it write?",detailHtml:"<code>~/checks/alarm.log</code>"},{id:"key",title:"Somebody still has the key of the server room. Since which day?",detail:"`~/checks/room-list.csv`",type:"answer_submitted",prompt:"2026-11-..",accept:["2026-11-12","12 november","12","november 12"],see:{t:"Does it really work?",id:"s-does-it-really-work"},near:[{k:"ans",v:"2026-11-16",html:"This line is complete. Look for one without a time at the end."},{k:"prog",name:"grep"}],hints:["<code>cat ~/checks/room-list.csv</code>. The last field says when the key came back.","<code>grep &#39;,$&#39; ~/checks/room-list.csv</code> shows lines that end with a comma.","The cleaning company has it since <strong>2026-11-12</strong>."],learnHtml:"The list for the key costs nothing, and it is a good control. But a list helps only if somebody reads it. One line is not complete.",answer:{v:"2026-11-12"},titleHtml:"Somebody still has the key of the server room. Since which day?",detailHtml:"<code>~/checks/room-list.csv</code>"},{id:"old",title:"Open **The old crane computer** and decide",type:"simulated_state",condition:"case.old == ok",see:{t:"If the right control is not possible",id:"s-if-the-right-control-is-not-possible"},near:[{k:"if",cond:"case.old.name ~ /preventive/",html:"That is not wrong. But for a control that replaces another one there is a special word."}],hints:["Open <code>The old crane computer</code>, and read the last sentence of the problem.","It needs exactly one connection. So nobody else has to reach it.","<code>A network of its own for it, in which only files01 may talk to it</code>. This is <code>A compensating control</code>."],learnHtml:"Last case. The best control for a known hole is an update, and here it is not allowed. To do nothing is not an answer, and to switch the crane off is not one either. Think about what the update was good for, and reach the same goal in another way.",answer:{steps:["<code>A network of its own for it, in which only files01 may talk to it</code>.","This is <code>A compensating control</code>."]},titleHtml:"Open <strong>The old crane computer</strong> and decide"}],flags:[],quiz:[{id:"q1",prompt:"A camera records the gate, but nobody looks at the picture live. What kind of control is it?",options:["Preventive and technical","It is not a control at all, because it does not stop anybody from walking in","Detective and physical","Corrective and administrative"],correct:2,explanation:"It helps you to see afterwards what happened. If people know that it is there, it can also deter them. That is a fourth kind: a deterrent control.",promptHtml:"A camera records the gate, but nobody looks at the picture live. What kind of control is it?",optionsHtml:["Preventive and technical","It is not a control at all, because it does not stop anybody from walking in","Detective and physical","Corrective and administrative"],explHtml:"It helps you to see afterwards what happened. If people know that it is there, it can also deter them. That is a fourth kind: a deterrent control."},{id:"q2",prompt:"A control costs 5,000 a year. It prevents damage of about 1,000 a year. What do you do?",options:["Buy it, and pay for it in small parts over several years so that nobody notices","Buy it, because security has no price","Buy two, because then it is worth it","Look for a cheaper one, or accept the risk"],correct:3,explanation:"Money that you spend here is missing somewhere else. An exception: a law demands it, or people could be hurt.",promptHtml:"A control costs 5,000 a year. It prevents damage of about 1,000 a year. What do you do?",optionsHtml:["Buy it, and pay for it in small parts over several years so that nobody notices","Buy it, because security has no price","Buy two, because then it is worth it","Look for a cheaper one, or accept the risk"],explHtml:"Money that you spend here is missing somewhere else. An exception: a law demands it, or people could be hurt."},{id:"q3",prompt:"You cannot install an update on an old machine, so you put it into a network of its own. What is this?",options:["A secure default","A corrective control","A detective control","A compensating control"],correct:3,explanation:"It stands in for the control that is not possible. Write down why, and until when.",promptHtml:"You cannot install an update on an old machine, so you put it into a network of its own. What is this?",optionsHtml:["A secure default","A corrective control","A detective control","A compensating control"],explHtml:"It stands in for the control that is not possible. Write down why, and until when."},{id:"q4",prompt:"Why do preventive controls alone not suffice?",options:["They work only on Windows","They are forbidden for personal data","Each one fails some day, and then nobody notices it","They are too expensive for small companies"],correct:2,explanation:"Without detection, an attacker who came through has months. Without a way to repair, every incident is a catastrophe.",promptHtml:"Why do preventive controls alone not suffice?",optionsHtml:["They work only on Windows","They are forbidden for personal data","Each one fails some day, and then nobody notices it","They are too expensive for small companies"],explHtml:"Without detection, an attacker who came through has months. Without a way to repair, every incident is a catastrophe."},{id:"q5",prompt:"The alarm system is on, and it sent three alarms in a month. Nobody did anything. What is missing?",options:["A person who gets the alarm and knows what to do","A second alarm system from another maker that watches the first one","A louder alarm","Nothing, the control works"],correct:0,explanation:"A detective control needs somebody who reacts. So check controls from one end to the other, and not only whether they are switched on.",promptHtml:"The alarm system is on, and it sent three alarms in a month. Nobody did anything. What is missing?",optionsHtml:["A person who gets the alarm and knows what to do","A second alarm system from another maker that watches the first one","A louder alarm","Nothing, the control works"],explHtml:"A detective control needs somebody who reacts. So check controls from one end to the other, and not only whether they are switched on."}],groups:[{title:"Sort the toolbox",checks:["fn","kind"]},{title:"One year, again and again",checks:["none","box","cheap","best","layers","watch"]},{title:"Trust, and check",checks:["updates","alarm","key","old"]}],walk:`<ol>
<li>Preventive: second proof, updates, call back, training, lock, battery. Detective: log program, camera. Corrective: backups, emergency plan.</li>
<li>Technical: second proof, updates, log program, backups. Administrative: call back, training, emergency plan. Physical: lock, battery, camera.</li>
<li><code>Budget</code>, <code>Start the year</code> without buying: 136,600 pounds.</li>
<li>Only the WonderBox: 128,600. It cost 9,000 and saved 8,000.</li>
<li>For example second proof, updates and call back: 4,700 pounds, and the damage is 36,200.</li>
<li>For example second proof, updates, call back, training, lock and backups: 10,500 pounds, and the damage is 7,800.</li>
<li>The false invoice: the rule to call back stands behind the training.</li>
<li>Only the program that watches the logs: the stolen password costs 6,600.</li>
<li><code>awk -F, &#39;NR&gt;1 &amp;&amp; $2&gt;14&#39; ~/checks/updates.csv</code>: four computers.</li>
<li><code>cat ~/checks/alarm.log</code>: Robert Hunt, whose mailbox does not exist any more.</li>
<li><code>cat ~/checks/room-list.csv</code>: the cleaning company has the key since 2026-11-12.</li>
<li>The old crane computer gets a network of its own: a compensating control.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The kinds of controls, sorted in two ways</li>
<li>Why you need a mix, and not only walls</li>
<li>To compare the price of a control with the damage it prevents</li>
<li>To check whether a control does what is written on it</li>
</ul>
<h2 id="s-what-a-control-is">What a control is</h2>
<p>A <strong>control</strong> (some say safeguard or measure) is everything that makes a risk smaller: a program, a rule, a lock, an exercise. You can sort controls in two ways.</p>
<p><strong>By what they do:</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>When it acts</th>
<th>Examples</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Preventive</strong></td>
<td>Before. It stops the incident</td>
<td>Second proof at sign-in, updates, a lock, a rule</td>
</tr>
<tr>
<td><strong>Detective</strong></td>
<td>During. It notices the incident</td>
<td>Watching the logs, a camera, an inventory that is compared</td>
</tr>
<tr>
<td><strong>Corrective</strong></td>
<td>After. It limits the damage and repairs it</td>
<td>Backups, an emergency plan, setting a computer up again</td>
</tr>
</tbody></table></div>
<p>Three more words that you will meet:</p>
<ul>
<li><strong>Deterrent</strong>: it makes somebody give up before he begins, such as a sign or a visible camera.</li>
<li><strong>Recovery</strong>: some lists separate it from corrective. It means bringing everything back.</li>
<li><strong>Compensating</strong>: it stands in for a control that is not possible.</li>
</ul>
<p><strong>By what they are made of:</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Examples</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Technical</strong></td>
<td>Encryption, firewall, backup program</td>
</tr>
<tr>
<td><strong>Administrative</strong></td>
<td>Rules, training, contracts, plans, checks of new staff</td>
</tr>
<tr>
<td><strong>Physical</strong></td>
<td>Doors, locks, cameras, an emergency battery</td>
</tr>
</tbody></table></div>
<p>The standard ISO/IEC 27002 from 2022 lists 93 controls. It uses the same three words preventive, detective and corrective, and it sorts the controls into four groups: organisational, people, physical and technological. The American list, NIST SP 800-53, has more than a thousand. The <strong>CIS Controls</strong> are shorter, and they say what to do first. Later modules look at these lists in detail.</p>
<p>One control can be more than one thing. A camera notices the thief, and it also deters him. Do not fight about words: the question is whether something is missing.</p>
<h2 id="s-why-you-need-a-mix">Why you need a mix</h2>
<p>Think of a house with ten locks and nothing else. When a thief comes in through a window, nobody notices it, and nobody knows what is missing.</p>
<ul>
<li>Only prevention: whoever comes through has all the time in the world.</li>
<li>Only detection: you watch very exactly how your data goes away.</li>
<li>Only correction: you repair the same damage every month.</li>
</ul>
<p>A good mix covers every important risk at least twice, with <strong>different</strong> controls. If the training fails because the mail was too good, the rule to call back still stops the money. This is defence in depth, seen from the side of the budget.</p>
<h2 id="s-is-it-worth-the-money">Is it worth the money?</h2>
<p>Compare three numbers:</p>
<ol>
<li>What does the damage cost, and how often do we expect it?</li>
<li>What does the control cost in a year, with the work that it makes?</li>
<li>How much smaller does the damage become?</li>
</ol>
<pre><code>Damage without the control:    22,000 a year
Damage with the control:        6,600 a year
It prevents:                   15,400 a year
It costs:                       5,000 a year      worth it
</code></pre>
<p>Some of the best controls cost nearly nothing. A rule on one page can save 18,400 pounds.</p>
<p>Be careful with a product that promises everything. Ask three questions: <strong>which of my risks</strong> does it make smaller? How would I notice that it does not work? And what does the work with it cost, not only the box?</p>
<p>Not everything can be calculated. Where people could be hurt, or where a law demands something, the price is not the first question.</p>
<h2 id="s-does-it-really-work">Does it really work?</h2>
<p>A control on paper protects nobody. Check it from one end to the other:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Control</th>
<th>The question</th>
</tr>
</thead>
<tbody><tr>
<td>Updates within 14 days</td>
<td>Which computers do <strong>not</strong> have them, and since when?</td>
</tr>
<tr>
<td>Alarm</td>
<td>Who gets it? Does this person still work here? What does he do then?</td>
</tr>
<tr>
<td>Backup</td>
<td>When did somebody last bring something back?</td>
</tr>
<tr>
<td>List for the key</td>
<td>Is every key back?</td>
</tr>
</tbody></table></div>
<p>You need only small tools for that:</p>
<pre><code>awk -F, &#39;NR&gt;1 &amp;&amp; $2&gt;14&#39; ~/checks/updates.csv      lines with a number larger than 14
grep &#39;,$&#39; ~/checks/room-list.csv                  lines that end with a comma
</code></pre>
<p>A control that everybody believes in, and that does not work, is worse than none. Without it, you would at least be careful.</p>
<h2 id="s-if-the-right-control-is-not-possible">If the right control is not possible</h2>
<p>Old machines are a classic. No updates any more, too expensive to replace, too important to switch off. Then you ask: what was the update good for? It should keep an attacker from using a hole. If you cannot close the hole, nobody may get near it: a network of its own, only one single connection, and an eye on it.</p>
<p>This is a <strong>compensating control</strong>. It should be about as strong as the one that it replaces. Write down why you need it, who agreed, and until when. Otherwise the emergency solution is still there in ten years.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.cisecurity.org/controls" target="_blank" rel="noopener noreferrer">CIS Critical Security Controls</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-53 Rev. 5: Security and Privacy Controls</a></li>
<li><a href="https://www.iso.org/standard/75652.html" target="_blank" rel="noopener noreferrer">ISO/IEC 27002:2022</a></li>
</ul>
`,module:"19-security-concepts"},{schema_version:1,id:"09-risk-register",title:"Decide, and write it down",summary:"Five risks, four ways to treat each of them, and somebody who has to answer for the decision. Then ask the hard question of every company - how long can we live without it?",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["risk register","risk treatment","residual risk","risk appetite","ale","business impact analysis","rto","rpo","backup"],objectives:["Reduce, share, avoid or accept a risk, with a reason","Work out what is left after the treatment","Estimate a yearly loss","Set RTO and RPO for a business process and check them against the backup"],standards:{nist:["SP 800-30r1","SP 800-39","SP 800-34r1"],iso:["ISO/IEC 27005","ISO 22301"],cis:["Control 11"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk"],apps:["register","assets","terminal","files","editor","guide"],open:["register"],banner:!1,notify:{title:"Meeting at eleven",body:"Mary: You know our risks now. At eleven I need decisions: what do we do about each of them, who is responsible, and what is left? No long words, please.",icon:"register"},files:[{path:"/home/learner/numbers/laptops.txt",age:5,content:`Stolen laptops, what the insurance association knows
----------------------------------------------------
One stolen laptop with customer data costs us about 24000 pounds:
letters to all customers, a lawyer, a new laptop.

In a company of our size, this happens once in 2 years.

Encryption for all laptops: 300 pounds a year.
`},{path:"/home/learner/numbers/backup.log",age:0,content:`2026-11-15 01:00:02 backup started: bookings crane-plan salaries
2026-11-15 01:41:17 backup finished: ok
2026-11-16 01:00:01 backup started: bookings crane-plan salaries
2026-11-16 01:42:05 backup finished: ok
2026-11-17 01:00:02 backup started: bookings crane-plan salaries
2026-11-17 01:41:48 backup finished: ok
2026-11-18 01:00:01 backup started: bookings crane-plan salaries
2026-11-18 01:43:20 backup finished: ok
`},{path:"/home/learner/numbers/restore-test.log",age:9,content:`Restore test, 9 November 2026, a quiet Monday (Martin)

10:05 start: the portal is gone, we act as if it were real
10:20 the backup disk is in the other building, I drive there
11:10 back again
11:15 copying begins
14:30 copying is finished
14:35 the portal does not start: nobody knows the password of the database
15:25 found it, in a mail from 2023
15:50 the portal works, customers can book again
`}],risk:{sheet:{title:"Business impact",noun:"process",key:"bia",add:!1,no:"Read once more what the owner says.",columns:[{id:"name",label:"Process"},{id:"owner",label:"Owner"},{id:"needs",label:"Needs"},{id:"rto",label:"Must be back after (RTO)",short:"RTO",type:"rate",options:["1 hour","4 hours","1 day","1 week"],edit:!0},{id:"rpo",label:"May lose the work of (RPO)",short:"RPO",type:"rate",options:["1 hour","4 hours","1 day","1 week"],edit:!0}],rows:[{id:"net",name:"Network and sign-in",owner:"Martin Olson",needs:"Power",rto:"1 hour",rpo:"1 day",note:"**Martin:** Without it, nobody can sign in to anything. Whatever you bring back, this comes first."},{id:"book",name:"Bookings",owner:"Paige Riley",needs:"Network and sign-in",note:`**Paige:** For half a day we write with a pencil. After four hours the first customers go to the competition.
**Paige:** And please do not lose what is in it! I can telephone after the bookings of one hour. More than that is impossible, nobody remembers.`,want:{rto:"4 hours",rpo:"1 hour"},no:{rto:"When do the first customers leave? It must be back before that.",rpo:"How much can Paige repair by telephone?"}},{id:"crane",name:"Crane plan",owner:"Tyler Marsh",needs:"Network and sign-in",note:`**Tyler:** If the plan is gone, the ships wait. After one hour the captains call me, and each hour costs 2,400 pounds.
**Tyler:** The plan itself I make once a day, in the evening. A copy from last night is as good as new.`,want:{rto:"1 hour",rpo:"1 day"},no:{rto:"The captains are not patient, and every hour has a price.",rpo:"How often does he change the plan? What is a copy from last night worth?"}},{id:"pay",name:"Salaries",owner:"Lily Bright",needs:"Network and sign-in",note:`**Lily:** I need it once a month. If it is away for a week, I pay everybody the same as last month and correct it later.
**Lily:** What I typed in one day I can type again. Not more, please.`,want:{rto:"1 week",rpo:"1 day"},no:{rto:"She has a plan for a whole week without it.",rpo:"How much is she ready to type again?"}}]},register:{appetite:8,scale:{l:["Once in 20 years","Once in 5 years","Once in 2 years","Every year","Every month"],i:["A bad day","Some thousand pounds","A bad month","Threatens the company","People die, or the company ends"]},owners:["Mary Oakley","Paige Riley","Martin Olson","Lily Bright","Tyler Marsh","The computer itself"],reviews:[["week","Next week"],["year","In one year"],["never","Never again"]],risks:[{id:"r1",nr:"R1",title:"Stolen laptop with customer data",asset:"Customer data on laptops",threat:"Thief in a train or a car park",weak:"The disk is not encrypted",harm:"Data of 3,100 customers in strange hands",facts:`- Two laptops were stolen from us in the last four years.
- Each time there was customer data on the disk. Mary: "If the newspaper writes about it, we are in serious danger."
- Paige needs the laptop when she visits customers.`,want:{l:[3],i:[4],treat:["reduce"],opt:["enc"],owner:["Paige Riley","Martin Olson","Mary Oakley"]},no:{l:"Two in four years. How often is that?",i:"Mary says how bad it would be.",treat:"Look at the choices below. Which of them makes the damage smaller, and lets Paige work?",opt:"What does the thief see on the disk after that?"},options:[{id:"enc",treat:"reduce",text:"Encrypt all disks. A thief gets a laptop, and no data",cost:300,l:3,i:1},{id:"note",treat:"reduce",text:"A sticker on each laptop: Please do not steal",cost:20},{id:"ins",treat:"share",text:"An insurance that pays for a new laptop",cost:400},{id:"no",treat:"avoid",text:"No laptops any more. Paige visits customers without data",l:1,i:1}]},{id:"r2",nr:"R2",title:"Data of the old photo contest",asset:"900 names, birthdays and photos",threat:"Data thief",weak:"A website from 2019 that nobody looks after",harm:"900 letters, a fine, and a bad newspaper article",facts:`- In 2019 there was a photo contest for children, on a small website of its own.
- The website is still online. It has not had an update for six years. Programs that look for old holes find it about every year.
- Paige: "The contest? Nobody has asked for these photos since then."`,want:{l:[4],i:[3],treat:["avoid"],opt:["del"],owner:["Paige Riley","Mary Oakley","Martin Olson"]},no:{l:"Programs that look for old holes find it about every year.",i:"Children, birthdays, a fine. The company survives, but the month is ruined.",treat:"Who still needs these data? Ask yourself why you should protect them at all."},options:[{id:"del",treat:"avoid",text:"Delete the website and the data",l:1,i:1},{id:"upd",treat:"reduce",text:"Update the website, and look after it every month",cost:1800,l:2,i:3},{id:"ins",treat:"share",text:"An insurance for data incidents",cost:1500,l:4,i:2}]},{id:"r3",nr:"R3",title:"A load falls on a ship",asset:"Crane 2, and the ship below it",threat:"Material that breaks",weak:"No rope holds for ever",harm:"A claim for damages of up to 2 million pounds",facts:`- The ropes are checked every month, and the drivers are trained every year. More is not possible, says the inspector.
- It still happens at a harbour of our size, about once in five years.
- A claim of 2 million pounds would be the end of Harbourline.
- Without cranes there is no harbour.`,want:{l:[2],i:[5],treat:["share"],opt:["ins"],owner:["Mary Oakley","Tyler Marsh"]},no:{l:"What do other harbours tell?",i:"2 million pounds. What happens to us then?",treat:"The checks are at their limit already, and we live from cranes. What is left, if the bill alone would kill us?"},options:[{id:"ins",treat:"share",text:"A liability insurance up to 5 million pounds",cost:6e3,l:2,i:2},{id:"more",treat:"reduce",text:"Check the ropes every week instead of every month",cost:9e3,l:2,i:5},{id:"stop",treat:"avoid",text:"Sell the cranes",l:1,i:5}]},{id:"r4",nr:"R4",title:"Somebody plays with the screen in the hall",asset:"Screen in the hall",threat:"A bored visitor",weak:"The keyboard is under the table",harm:"The visitors see a funny picture",facts:`- It has happened once in five years. It was a drawing of a cat.
- Martin switched it off and on again.
- A locked box for the keyboard costs 250 pounds.`,want:{l:[2],i:[1],treat:["accept"],owner:["Tyler Marsh","Martin Olson","Mary Oakley"],review:["year"]},no:{l:"Once in five years.",i:"It was a cat.",treat:"Compare the price of the box with the damage by a cat.",owner:"It needs a person who can decide, and who can be asked.",review:"Next week nothing will have changed. But never is wrong, too: one day important things may hang on this screen."},options:[{id:"lock",treat:"reduce",text:"A locked box for the keyboard",cost:250,l:1,i:1},{id:"off",treat:"avoid",text:"Take the screen away",l:1,i:1}]},{id:"r5",nr:"R5",title:"Ransomware locks the servers",asset:"All servers",threat:"Criminals",weak:"Old updates, and backups that are always connected",harm:"Weeks without bookings",facts:`- Every year it hits one of our neighbours.
- Mary: "After two weeks without bookings, we can close."
- The backups hang on the same network. They would be locked as well.`,want:{l:[4],i:[4,5],treat:["reduce"],opt:["both"]},no:{l:"One of our neighbours, every year.",i:"Read what Mary says about two weeks.",treat:"An insurance pays money, but it does not bring the bookings back. And you cannot avoid having servers. What makes the risk smaller?",opt:"Look at what is left. Is it within the limit of 8?"},options:[{id:"pat",treat:"reduce",text:"Updates within 14 days",cost:2e3,l:2,i:5},{id:"bak",treat:"reduce",text:"Backups that are not connected",cost:3500,l:4,i:3},{id:"both",treat:"reduce",text:"Updates and separate backups together",cost:5500,l:2,i:3},{id:"ins",treat:"share",text:"An insurance against ransomware",cost:4e3,l:4,i:4}]}]}}},checks:[{id:"rate",title:"Open **Risk Register**. Rate R1 and R2 by the facts, likelihood and impact",type:"simulated_state",condition:"risk.r1.score == 12 && risk.r2.score == 12",see:{t:"The register",id:"s-the-register"},near:[{k:"if",cond:"risk.r1.score == 12",html:"R1 is right. In R2, look for how often programs find the old website."},{k:"if",cond:"risk.r2.score == 12",html:"R2 is right. In R1, two laptops in four years means once in two years."}],hints:["Open a risk in the list. <code>What we know</code> has the facts.","R1: two in four years, and Mary sees the company in danger. R2: about every year, and it would ruin a month.","R1: likelihood 3, impact 4. R2: likelihood 4, impact 3."],learnHtml:"Before you decide what to do, you need to know how large each risk is. The scale is the one that you know. Read the facts of R1 and R2, and look for a word about how often, and a word about how bad.",answer:{steps:["R1: likelihood 3, impact 4.","R2: likelihood 4, impact 3."]},titleHtml:"Open <strong>Risk Register</strong>. Rate R1 and R2 by the facts, likelihood and impact"},{id:"ale",title:"One stolen laptop costs 24,000 pounds, and it happens once in 2 years. How large is the loss for each year, on average?",detail:"`~/numbers/laptops.txt`. The terminal can calculate: `echo $((90 / 3))`",type:"answer_submitted",prompt:"Pounds",accept:["12000","12,000","£12,000","12.000"],see:{t:"What does it cost in a year?",id:"s-what-does-it-cost-in-a-year"},near:[{k:"ans",v:"24000",html:"This is the damage of one single time. It does not happen every year."},{k:"ans",v:"48000",html:"You have multiplied by 2. It happens once in 2 years, not 2 times a year."}],hints:["Multiply the damage by how often it happens in one year. Once in 2 years is one half.","<code>echo $((24000 / 2))</code>","It is <strong>12000</strong> pounds a year. This number is called ALE. The encryption costs 300."],learnHtml:"Points help you to sort. For the question whether a control is worth its price, you need pounds. The trick is old and simple: spread the damage over the years between two incidents.",answer:{v:"12000"},titleHtml:"One stolen laptop costs 24,000 pounds, and it happens once in 2 years. How large is the loss for each year, on average?",detailHtml:"<code>~/numbers/laptops.txt</code>. The terminal can calculate: <code>echo $((90 / 3))</code>"},{id:"reduce",title:"Decide about R1, the laptops. Choose the treatment that makes the damage small and lets Paige work",type:"simulated_state",condition:"risk.r1.treat == reduce && risk.r1.opt == enc",see:{t:"Four ways to treat a risk",id:"s-four-ways-to-treat-a-risk"},near:[{k:"if",cond:"risk.r1.treat == share",html:"The insurance pays 900 pounds for a laptop. The damage is 24,000, because of the data."},{k:"if",cond:"risk.r1.treat == avoid",html:"This works, but then Paige visits customers with empty hands. There is a way that costs 300 pounds."},{k:"if",cond:"risk.r1.opt == note",html:"Look at what is left afterwards. Thieves cannot read, or they do not care."}],hints:["What does the thief really get, if the disk is encrypted?","Paige needs the laptop, so to avoid it is too much here.","<code>Reduce</code>, and then <code>Encrypt all disks</code>."],learnHtml:"Choose a treatment for R1, and below it a way to do it. The register calculates what is left. Be careful with the insurance: it pays for a new laptop, but the data of the customers is still on the way to a stranger.",answer:{steps:["<code>Reduce</code>, and then <code>Encrypt all disks</code>."]},titleHtml:"Decide about R1, the laptops. Choose the treatment that makes the damage small and lets Paige work"},{id:"avoid",title:"Decide about R2, the photo contest",type:"simulated_state",condition:"risk.r2.treat == avoid && risk.r2.opt == del",see:{t:"Four ways to treat a risk",id:"s-four-ways-to-treat-a-risk"},near:[{k:"if",cond:"risk.r2.treat == reduce",html:"1,800 pounds, every year, for something that nobody needs?"},{k:"if",cond:"risk.r2.treat == share",html:"Then the insurance pays, and the birthdays of 900 children are in the net all the same."}],hints:["Who needs these photos and birthdays today?","What does not exist cannot be stolen.","<code>Avoid</code>, and then <code>Delete the website and the data</code>."],learnHtml:"The photo contest is a classic: a good idea from years ago, and nobody switched it off. You could spend 1,800 pounds a year to look after it. Before that, ask one question.",answer:{steps:["<code>Avoid</code>, and then <code>Delete the website and the data</code>."]},titleHtml:"Decide about R2, the photo contest"},{id:"share",title:"Rate and decide about R3, the falling load",type:"simulated_state",condition:"risk.r3.score == 10 && risk.r3.treat == share && risk.r3.opt == ins",see:{t:"Four ways to treat a risk",id:"s-four-ways-to-treat-a-risk"},near:[{k:"if",cond:"risk.r3.treat == reduce",html:"Look at what is left: still 10 points. The inspector says that more checks do not help."},{k:"if",cond:"risk.r3.treat == avoid",html:"A harbour without cranes. Mary would like to talk to you."}],hints:["Rate it first: once in five years, and it would be the end.","More checks do not change the numbers any more. To sell the cranes means to close the harbour.","Likelihood 2, impact 5. Then <code>Share</code>, with <code>A liability insurance up to 5 million pounds</code>."],learnHtml:"Here, everything that is reasonable has been done. The ropes are checked, the drivers are trained. A rest remains, and it is very rare and very expensive. Harbours have solved this in the same way for more than 300 years.",answer:{steps:["Likelihood 2, impact 5.","Then <code>Share</code>, with <code>A liability insurance up to 5 million pounds</code>."]},titleHtml:"Rate and decide about R3, the falling load"},{id:"accept",title:"Rate R4 and accept it. Whoever accepts a risk also needs an owner, and a day to look at it again",type:"simulated_state",condition:'risk.r4.score == 2 && risk.r4.treat == accept && risk.r4.owner != "" && risk.r4.owner != "The computer itself" && risk.r4.review == year',see:{t:"Four ways to treat a risk",id:"s-four-ways-to-treat-a-risk"},near:[{k:"if",cond:'risk.r4.owner == "The computer itself"',html:"A computer cannot decide anything, and nobody can ask it why."},{k:"if",cond:"risk.r4.review == never",html:"Never is a long time. In one year, somebody should spend two minutes on it."},{k:"if",cond:"risk.r4.treat == reduce",html:"250 pounds against a drawing of a cat?"}],hints:["Once in five years somebody draws a cat. Likelihood 2, impact 1.","<code>Accept</code>. Then choose a person as the owner, for example Tyler, to whom the screen belongs.","Likelihood 2, impact 1, <code>Accept</code>, owner <code>Tyler Marsh</code>, and look at it again <code>In one year</code>."],learnHtml:"Not every risk deserves money. But to accept is a decision, and not a shrug: it needs a person with a name who carries it, and a day on which you look again. The world changes, and one day this screen may show something important.",answer:{steps:["Likelihood 2, impact 1, <code>Accept</code>, owner <code>Tyler Marsh</code>, and look at it again <code>In one year</code>."]},titleHtml:"Rate R4 and accept it. Whoever accepts a risk also needs an owner, and a day to look at it again"},{id:"big",title:"Rate R5, and find a treatment after which it is within our limit of 8",type:"simulated_state",condition:"risk.r5.l == 4 && risk.r5.i >= 4 && risk.r5.left > 0 && risk.r5.left <= 8",see:{t:"Four ways to treat a risk",id:"s-four-ways-to-treat-a-risk"},near:[{k:"if",cond:"risk.r5.opt == ins",html:"The insurance pays money. The bookings stay locked. Look at what is left."},{k:"if",cond:"risk.r5.opt == pat || risk.r5.opt == bak",html:"Good, but look at what is left. It is still above the limit of 8."}],hints:["Every year one of the neighbours. And after two weeks without bookings we can close.","Updates alone leave 10 points, separate backups alone leave 12.","Likelihood 4, impact 5 (or 4). <code>Reduce</code>, and <code>Updates and separate backups together</code>. This leaves 6."],learnHtml:"The largest one. Three possible controls stand in the list, and an insurance. After each choice, look at the line <code>What is left</code>. The limit of the company is 8 points. If it is still above, the treatment is not enough.",answer:{steps:["Likelihood 4, impact 5 (or 4).","<code>Reduce</code>, and <code>Updates and separate backups together</code>.","This leaves 6."]},titleHtml:"Rate R5, and find a treatment after which it is within our limit of 8"},{id:"left",title:"Look at the **Matrix** after the treatment. How many points has the largest risk now?",type:"answer_submitted",prompt:"Points",accept:["6","six"],see:{t:"Four ways to treat a risk",id:"s-four-ways-to-treat-a-risk"},near:[{k:"ans",v:"20",html:"That was before the treatment. Press <code>After treatment</code>."},{k:"ans",v:"16",html:"That was before the treatment. Press <code>After treatment</code>."},{k:"ans",v:"4",html:"This is R3. One of them has more."}],hints:["Open the tab <code>Matrix</code>, and press <code>After treatment</code>.","All five risks must have a treatment, or they are missing in this picture.","The largest one is R5, with <strong>6</strong> points."],learnHtml:"Now show Mary the result in one picture. The matrix can switch between before and after. Ideally, nothing is left in the top right corner. And nothing is at zero: some risk always remains.",answer:{v:"6"},titleHtml:"Look at the <strong>Matrix</strong> after the treatment. How many points has the largest risk now?"},{id:"bia",title:"Open **Business impact**. Read what the owners say, and choose RTO and RPO for the bookings, the crane plan and the salaries",type:"simulated_state",condition:'bia.book.rto == "4 hours" && bia.book.rpo == "1 hour" && bia.crane.rto == "1 hour" && bia.crane.rpo == "1 day" && bia.pay.rto == "1 week" && bia.pay.rpo == "1 day"',see:{t:"How long can we live without it?",id:"s-how-long-can-we-live-without-it"},near:[{k:"if",cond:'bia.crane.rpo == "1 hour"',html:"Tyler makes the plan once a day, in the evening. A copy from last night is as good as new."},{k:"if",cond:'bia.book.rto == "1 hour"',html:"For half a day a pencil is enough, and the first customers leave after four hours. One hour would be nice, but it is expensive."}],hints:["RTO is about waiting: customers who leave, captains who call.","RPO is about work that has to be done again: one hour of telephone calls, one day of typing.","Bookings: RTO <code>4 hours</code>, RPO <code>1 hour</code>. Crane plan: RTO <code>1 hour</code>, RPO <code>1 day</code>. Salaries: RTO <code>1 week</code>, RPO <code>1 day</code>."],learnHtml:"Now you ask in another way: not what could happen, but what it means if something stands still. Two numbers for each process. RTO: how long may it be away? RPO: how much work may be lost? The owners tell you, if you read closely.",answer:{steps:["Bookings: RTO <code>4 hours</code>, RPO <code>1 hour</code>.","Crane plan: RTO <code>1 hour</code>, RPO <code>1 day</code>.","Salaries: RTO <code>1 week</code>, RPO <code>1 day</code>."]},titleHtml:"Open <strong>Business impact</strong>. Read what the owners say, and choose RTO and RPO for the bookings, the crane plan and the salaries"},{id:"gap",title:"Paige can lose the bookings of 1 hour. How many hours can she lose with the backups that we have?",detail:"`~/numbers/backup.log`. Think of the worst moment",type:"answer_submitted",prompt:"Hours",accept:["24","24 hours","twenty-four"],see:{t:"Plan and reality",id:"s-plan-and-reality"},near:[{k:"ans",v:"1",html:"This is what Paige wants. How often does the backup run?"},{k:"ans",v:"41",html:"This is about how many minutes the backup takes. How long is it from one to the next?"}],hints:["<code>cat ~/numbers/backup.log</code>","There is one backup each night, at one o&#39;clock.","In the worst case, <strong>24</strong> hours of bookings are lost. Paige can accept 1."],learnHtml:"A wish on paper is not a copy on a disk. Look at when the backups really run. Then imagine the worst moment for a failure: just before the next one begins. Everything since the last one is gone.",answer:{v:"24"},titleHtml:"Paige can lose the bookings of 1 hour. How many hours can she lose with the backups that we have?",detailHtml:"<code>~/numbers/backup.log</code>. Think of the worst moment"},{id:"drill",title:"Martin has tried to bring the portal back. How many minutes did it take, from the start until customers could book again?",detail:"`~/numbers/restore-test.log`",type:"answer_submitted",prompt:"Minutes",accept:["345","345 minutes","5:45","5 h 45 min"],see:{t:"Plan and reality",id:"s-plan-and-reality"},near:[{k:"ans",v:"195",html:"This is only the copying. The customers waited from the first minute."},{k:"ans",v:"545",html:"One hour has 60 minutes. Calculate 15<em>60+50 minus 10</em>60+5."}],hints:["<code>cat ~/numbers/restore-test.log</code>","From 10:05 to 15:50. Count the hours, times 60, and add the minutes.","5 hours and 45 minutes are <strong>345</strong> minutes. The goal was 240."],learnHtml:"Martin did something that few companies do: he tried it. With a clock. The copying was only a part of it. The rest was a drive, a search and an old mail. You find such things only in a test, or on the worst day of the year.",answer:{v:"345"},titleHtml:"Martin has tried to bring the portal back. How many minutes did it take, from the start until customers could book again?",detailHtml:"<code>~/numbers/restore-test.log</code>"},{id:"order",title:"Everything is down. What do you bring back first?",detail:"Look at the column `Needs` in **Business impact**",type:"answer_submitted",prompt:"Process",accept:["network and sign-in","network","sign-in","the network","network and signin"],see:{t:"How long can we live without it?",id:"s-how-long-can-we-live-without-it"},near:[{k:"ans",v:"crane plan",html:"It has a short RTO. But can Tyler open it, if nobody can sign in?"},{k:"ans",v:"bookings",html:"They need something else first. Look at the column <code>Needs</code>."}],hints:["In Business impact, look at the column <code>Needs</code>.","The bookings, the crane plan and the salaries all need the same thing.","First the <strong>network and sign-in</strong>. Without them, nobody can use anything else."],learnHtml:"Three people stand in front of your desk, and each of them says that his system is the most important one. Do not listen to the loudest. Look at what the others need, before they can work at all.",answer:{v:"network and sign-in"},titleHtml:"Everything is down. What do you bring back first?",detailHtml:"Look at the column <code>Needs</code> in <strong>Business impact</strong>"}],flags:[],quiz:[{id:"q1",prompt:"You buy an insurance against damage by fire. What happens to the risk?",options:["It is gone, because the insurance is responsible now","It is reduced, because insured houses burn less often","Part of the damage in money is shared, the fire can still happen","It is avoided"],correct:2,explanation:"The insurance pays, but it does not bring back customers, data or trust. And you stay responsible towards the people whose data burned.",promptHtml:"You buy an insurance against damage by fire. What happens to the risk?",optionsHtml:["It is gone, because the insurance is responsible now","It is reduced, because insured houses burn less often","Part of the damage in money is shared, the fire can still happen","It is avoided"],explHtml:"The insurance pays, but it does not bring back customers, data or trust. And you stay responsible towards the people whose data burned."},{id:"q2",prompt:"What is residual risk?",options:["A risk from last year","The risk that nobody has found yet","The money that is left in the budget","What is left after the treatment"],correct:3,explanation:"It is never zero. Somebody with the right to decide must look at it and say: we can live with this.",promptHtml:"What is residual risk?",optionsHtml:["A risk from last year","The risk that nobody has found yet","The money that is left in the budget","What is left after the treatment"],explHtml:"It is never zero. Somebody with the right to decide must look at it and say: we can live with this."},{id:"q3",prompt:"The RPO of a system is 1 hour. What does it demand?",options:["A copy of the data at least every hour","The system must be back after one hour at the latest","A test of the backup that takes one hour","One hour of training for each person who works with the system"],correct:0,explanation:"RPO looks back: how much work may be lost? RTO looks forward: how long may it take until it works again?",promptHtml:"The RPO of a system is 1 hour. What does it demand?",optionsHtml:["A copy of the data at least every hour","The system must be back after one hour at the latest","A test of the backup that takes one hour","One hour of training for each person who works with the system"],explHtml:"RPO looks back: how much work may be lost? RTO looks forward: how long may it take until it works again?"},{id:"q4",prompt:"When is it right to accept a risk?",options:["When it can be hidden from the management","When it is small enough, and somebody with the right to decide says so","Always, if it has never happened before","When nobody has time for it"],correct:1,explanation:"To accept is a decision with a name and a date. To know about something and say nothing is no decision at all.",promptHtml:"When is it right to accept a risk?",optionsHtml:["When it can be hidden from the management","When it is small enough, and somebody with the right to decide says so","Always, if it has never happened before","When nobody has time for it"],explHtml:"To accept is a decision with a name and a date. To know about something and say nothing is no decision at all."},{id:"q5",prompt:"A restore test took 5 hours and 45 minutes, and the RTO is 4 hours. What do you do?",options:["Repeat the test until it is quick enough by chance","Find out where the time went, and shorten it","Stop testing, because it only makes people nervous","Write 6 hours into the plan, and nobody needs to know"],correct:1,explanation:"That is the purpose of the test. Here most of it was a drive, slow copying, and a password that nobody could find.",promptHtml:"A restore test took 5 hours and 45 minutes, and the RTO is 4 hours. What do you do?",optionsHtml:["Repeat the test until it is quick enough by chance","Find out where the time went, and shorten it","Stop testing, because it only makes people nervous","Write 6 hours into the plan, and nobody needs to know"],explHtml:"That is the purpose of the test. Here most of it was a drive, slow copying, and a password that nobody could find."}],groups:[{title:"Numbers first",checks:["rate","ale"]},{title:"Four ways",checks:["reduce","avoid","share","accept","big","left"]},{title:"How long can we live without it?",checks:["bia","gap","drill","order"]}],walk:`<ol>
<li>R1: likelihood 3, impact 4. R2: likelihood 4, impact 3.</li>
<li><code>echo $((24000 / 2))</code>: 12,000 pounds a year.</li>
<li>R1: <code>Reduce</code>, encrypt all disks.</li>
<li>R2: <code>Avoid</code>, delete the website and the data.</li>
<li>R3: likelihood 2, impact 5. <code>Share</code>, with a liability insurance.</li>
<li>R4: likelihood 2, impact 1. <code>Accept</code>, with an owner, and <code>In one year</code>.</li>
<li>R5: likelihood 4, impact 5. <code>Reduce</code>, updates and separate backups together: 6 points are left.</li>
<li><code>Matrix</code>, <code>After treatment</code>: the largest one has 6 points.</li>
<li>Bookings: RTO 4 hours, RPO 1 hour. Crane plan: 1 hour and 1 day. Salaries: 1 week and 1 day.</li>
<li>One backup each night: up to 24 hours are lost.</li>
<li>From 10:05 to 15:50: 345 minutes, and the goal is 240.</li>
<li>First the network and the sign-in, because everything else needs them.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The four ways to treat a risk, and when each of them is right</li>
<li>What is left afterwards, and who has to agree</li>
<li>To estimate a loss for each year</li>
<li>What RTO and RPO mean, and how to check them</li>
</ul>
<h2 id="s-the-register">The register</h2>
<p>A <strong>risk register</strong> is a list of all known risks. It is the memory of the company. Each line says:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Question</th>
</tr>
</thead>
<tbody><tr>
<td>Description</td>
<td>What could happen, to what, and why?</td>
</tr>
<tr>
<td>Likelihood, impact, score</td>
<td>How bad is it today?</td>
</tr>
<tr>
<td>Treatment</td>
<td>What do we do about it?</td>
</tr>
<tr>
<td>Residual risk</td>
<td>What is left afterwards?</td>
</tr>
<tr>
<td>Owner</td>
<td>Who decides, and who answers for it?</td>
</tr>
<tr>
<td>Date</td>
<td>When do we look at it again?</td>
</tr>
</tbody></table></div>
<p>You know the first half from the lab &quot;What could go wrong?&quot;. Now comes the second half.</p>
<p>Every company has a limit for how much risk it wants to carry. This is called the <strong>risk appetite</strong>. At Harbourline the limit is 8 points. Whatever is above it needs a treatment.</p>
<h2 id="s-four-ways-to-treat-a-risk">Four ways to treat a risk</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>Meaning</th>
<th>Good when</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Reduce</strong> (modify, mitigate)</td>
<td>A control makes it less likely or less bad</td>
<td>The usual way. There is a control that is cheaper than the damage</td>
</tr>
<tr>
<td><strong>Avoid</strong></td>
<td>You stop doing the thing that causes it</td>
<td>Nobody needs it any more, or it is not worth it</td>
</tr>
<tr>
<td><strong>Share</strong> (transfer)</td>
<td>Somebody else carries a part, by insurance or contract</td>
<td>It is rare, and the bill alone would kill you</td>
</tr>
<tr>
<td><strong>Accept</strong> (retain)</td>
<td>You live with it, on purpose</td>
<td>It is small, or every treatment costs more than the damage</td>
</tr>
</tbody></table></div>
<p>The words in brackets are used by different standards. ISO/IEC 27005 speaks of modification, retention, avoidance and sharing.</p>
<p>Three traps:</p>
<ul>
<li><strong>Share does not mean give away.</strong> The insurance pays money. The customer is still angry with you, and in front of the law you are still responsible.</li>
<li><strong>Accept does not mean forget.</strong> It needs a name, a reason and a date. If nobody decides, that is not accepting, that is hoping.</li>
<li><strong>People like to forget to avoid.</strong> The cheapest protection for old data is to delete it.</li>
</ul>
<p><strong>What is left</strong> after the treatment is the <strong>residual risk</strong>. It is never zero. The owner looks at it and says yes or no.</p>
<h2 id="s-what-does-it-cost-in-a-year">What does it cost in a year?</h2>
<p>Points are quick, but for the question of money you need money. An old and simple calculation helps:</p>
<pre><code>SLE   single loss expectancy        what does it cost, once?             24,000
ARO   annualised rate of occurrence how often in a year?                 0.5    (once in 2 years)
ALE   annualised loss expectancy    SLE x ARO                             12,000
</code></pre>
<p>So on average, stolen laptops cost 12,000 pounds a year. Encryption for 300 pounds a year is a very good deal. A guard for each laptop is not.</p>
<p>Be honest with such numbers. They are estimates, and for rare events they are nearly guesses. Write down where they come from.</p>
<h2 id="s-how-long-can-we-live-without-it">How long can we live without it?</h2>
<p>A <strong>business impact analysis</strong> (BIA) asks for each process of the company: what happens if it stands still? The answers do not come from the IT department, but from the people who do the work. The result is two numbers for each process.</p>
<pre><code>      last good copy            failure                  it works again
 ----------|-----------------------|---------------------------|---------&gt;
           &lt;------- RPO ----------&gt; &lt;---------- RTO ----------&gt;
             work that is lost           time without it
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Number</th>
<th>Name</th>
<th>Question</th>
<th>Decides about</th>
</tr>
</thead>
<tbody><tr>
<td><strong>RPO</strong></td>
<td>recovery point objective</td>
<td>How much work may be lost?</td>
<td>How <strong>often</strong> you make a copy</td>
</tr>
<tr>
<td><strong>RTO</strong></td>
<td>recovery time objective</td>
<td>How long may it take until it works again?</td>
<td>How <strong>fast</strong> you must be able to restore</td>
</tr>
</tbody></table></div>
<p>The two are independent. The crane plan must be back quickly, but a copy from last night is fine. For the bookings it is the other way round: they can wait for some hours, but nothing may get lost.</p>
<p>Some lists have a third number, the <strong>maximum tolerable downtime</strong> (MTD): after that, the company takes damage that cannot be repaired. The RTO must be smaller.</p>
<p><strong>What needs what?</strong> If the bookings need the network, then the network must be back first, even if nobody ever thinks of it. Write the dependencies down as well.</p>
<h2 id="s-plan-and-reality">Plan and reality</h2>
<p>A goal on paper restores nothing. So compare:</p>
<ol>
<li><strong>RPO against the times of the backup.</strong> One copy each night at one o&#39;clock means: if the server dies at half past twelve in the night, nearly 24 hours are gone.</li>
<li><strong>RTO against a real test.</strong> Bring something back, with a clock in your hand. The time does not run only while data is copied. It also runs while somebody drives, searches and telephones.</li>
</ol>
<p>If there is a gap, you have two possibilities: improve the technology, or tell the owner honestly that his wish is too expensive. Both are fine. To know about it and say nothing is not.</p>
<p>A good rule for backups is <strong>3-2-1</strong>: three copies, on two different kinds of storage, one of them in another place. Today people add: at least one copy that nobody can change or delete over the network.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/39/final" target="_blank" rel="noopener noreferrer">NIST SP 800-39: Managing Information Security Risk</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-34 Rev. 1: Contingency Planning Guide</a></li>
<li><a href="https://www.iso.org/standard/80585.html" target="_blank" rel="noopener noreferrer">ISO/IEC 27005:2022</a></li>
</ul>
`,module:"19-security-concepts"},{schema_version:1,id:"10-incident-response",title:"The clock is running",summary:"Five past eight, and the alarm rings. Every step costs minutes, and the attacker does not wait. Contain it, keep the evidence, talk to the right people, and bring the company back.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["incident response","containment","eradication","recovery","evidence","chain of custody","hashes","communication","lessons learned"],objectives:["Work through an incident in the right order","Save evidence before it disappears","Prove that evidence was not changed","Say what is known, and nothing else"],standards:{nist:["SP 800-61r3","SP 800-86"],cis:["Control 17"],mitre_attack:["T1486","T1204.002"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk"],apps:["incident","terminal","mailbox","files","editor","guide"],open:["incident"],banner:!1,notify:{title:"08:05, alarm",body:"The program that watches the logs: unusual behaviour on ws-owen. This time a person gets the mail, and it is you.",icon:"incident"},files:[{path:"/home/learner/incident/ws-owen.log",age:0,content:`2026-11-18 07:41:10 sign-in          user=owen
2026-11-18 07:44:32 program started  mailbox.exe
2026-11-18 07:52:05 file saved       C:\\Users\\owen\\Downloads\\invoice-7731.js
2026-11-18 07:58:19 program started  wscript.exe C:\\Users\\owen\\Downloads\\invoice-7731.js
2026-11-18 07:58:24 connection       203.0.113.50:443
2026-11-18 07:58:31 file created     C:\\Users\\owen\\AppData\\Roaming\\hostsvc.exe
2026-11-18 07:58:40 autostart added  HostSvc
2026-11-18 07:59:02 connection       203.0.113.50:443
2026-11-18 08:00:02 connection       203.0.113.50:443
2026-11-18 08:01:02 connection       203.0.113.50:443
2026-11-18 08:02:02 connection       203.0.113.50:443
2026-11-18 08:03:02 connection       203.0.113.50:443
2026-11-18 08:04:11 file share       \\\\files01\\office opened, 40 files read in 3 seconds
2026-11-18 08:05:00 ALARM            unusual number of files read by hostsvc.exe
`},{path:"/home/learner/handover/README",age:0,content:`Evidence of an older case, from the police. It lay in a cupboard for one year.
The fingerprints in SHA256SUMS were written on the first day.
`},{path:"/home/learner/handover/firewall.log",age:0,content:`2025-09-30 02:10:44 ACCEPT TCP 198.51.100.201:50522 -> 10.20.4.17:22
2025-09-30 02:36:50 ACCEPT TCP 10.20.4.17:44120 -> 198.51.100.201:443
2025-09-30 02:37:12 DROP   TCP 198.51.100.201:50611 -> 10.20.4.60:22
`},{path:"/home/learner/handover/mailbox.txt",age:0,content:`From: deploy@harbourline.lab
To: ops@harbourline.lab
Date: 30 Sep 2025 07:55

Did one of you sign in at two in the night? It was not me.
`},{path:"/home/learner/handover/signin.log",age:0,content:`2025-09-30 02:09:58 user=deploy from=198.51.100.201 result=wrong password
2025-09-30 02:10:44 user=deploy from=10.20.4.66 result=ok
2025-09-30 02:36:55 user=deploy from=198.51.100.201 result=signed out
`},{path:"/home/learner/handover/SHA256SUMS",age:0,content:`e0cb4f8f3acb183aa04f8b4099acc0f73af53a319b56d99736f7124b78b31c89  firewall.log
f240f99153e1864420dcf43d4e35ace56a8165ba8d7fe9b61be817c12ee7bf0f  mailbox.txt
b270b3d9f034e1fc6bfc0f6ffe36eebc41ca0f13fe0e5b92ff7be4f1543fd7c5  signin.log
`},{path:"/home/learner/handover/custody.txt",age:0,content:`Date        From              To                 Why
2025-10-02  Martin Olson      Police, D. Marsh   handed over, bag 0417 closed
2025-10-02  Police, D. Marsh  Cupboard 12        stored
2026-03-19  Cupboard 12       ?                  "only a quick look", bag open
2026-03-20  ?                 Cupboard 12        stored
2026-11-17  Cupboard 12       Harbourline        case closed, given back
`}],risk:{mail:{external:!0,messages:[{id:"press",name:"Paige Riley",addr:"paige.riley@harbourline.lab",date:"Wed 18 Nov 2026 11:30",after:"inc.over || inc.staff",subject:"What do I tell the customers?",body:`The telephone does not stop. A customer has heard that "something is wrong with your computers", and a journalist has called, too.

I have three drafts. Which one can I send?

Paige`,replies:[{id:"deny",label:"Everything is fine",text:"There is no problem at Harbourline. All rumours are false."},{id:"facts",label:"What we know, what we do, and when we write again",text:"This morning we found malware on two of our computers. We cut them off at once. Your bookings and the ships are running as planned. We are still examining whether data was read, and we will tell you as soon as we know. The next news comes today at 16:00. Questions: Paige Riley, telephone 5520."},{id:"guess",label:"It was a foreign secret service",text:"We were attacked by professional hackers of a foreign state. No customer data was stolen, we are quite sure. The guilty employee will be punished."}]}]},incident:{start:"2026-11-18 08:05",first:"ALARM: a program on ws-owen reads files on files01, faster than any person can.",hosts:[{id:"owen",name:"ws-owen",about:"Laptop, warehouse",state:"infected"},{id:"grace",name:"ws-grace",about:"Laptop, accounts"},{id:"files",name:"files01",about:"All documents"},{id:"web",name:"web01",about:"Customer portal"}],evidence:[{id:"mem",name:"Memory of ws-owen",lost:"The memory of ws-owen is gone. In it were the running program, its connections and its key."},{id:"disk",name:"Disk of ws-owen",lost:"The disk of ws-owen was overwritten. Nobody can find out any more how it began."}],phases:[{id:"look",title:"Find out"},{id:"stop",title:"Contain"},{id:"save",title:"Secure the evidence"},{id:"tell",title:"Talk"},{id:"clean",title:"Remove and recover"},{id:"learn",title:"Afterwards"}],actions:[{id:"confirm",phase:"look",label:"Look at the alarm more closely",mins:5,say:"It is real: a script from a mail, and a program that calls 203.0.113.50 every minute."},{id:"wait",phase:"look",label:"Wait and see",about:"Perhaps it was a false alarm",mins:30,again:!0,bad:!0,say:"Half an hour is gone. The attacker used it."},{id:"scope",phase:"look",label:"Search all computers for the same traces",about:"The address, the file hostsvc.exe, the autostart",mins:15,set:{grace:"infected"},say:"hostsvc.exe is also on ws-grace! It sleeps there, and waits. So there are two computers, not one."},{id:"isolate",phase:"stop",label:"Cut ws-owen off the network",about:"Cable and Wi-Fi. The computer stays on",mins:2,state:{owen:"infected"},set:{owen:"isolated"},say:"It runs, but it reaches nobody any more. Also not its master."},{id:"plug",phase:"stop",label:"Pull the power plug of ws-owen",mins:1,state:{owen:["infected","isolated"]},set:{owen:"off"},kills:["mem"],say:"It is dark. The attack stops here, and everything that was only in the memory is gone."},{id:"isograce",phase:"stop",label:"Cut ws-grace off the network",mins:2,needs:["scope"],not:"Why this one? Nobody knows yet that something is wrong with it.",set:{grace:"isolated"},say:"The second one is cut off, before it wakes up."},{id:"account",phase:"stop",label:"Lock the account of Owen, end his sessions",mins:3,say:"The stolen password opens nothing any more."},{id:"block",phase:"stop",label:"Block 203.0.113.50 in the firewall",mins:3,say:"No computer of ours reaches this address any more. The attacker has others, so this is only first aid."},{id:"mem",phase:"save",label:"Save the memory of ws-owen",about:"Only possible while it runs",mins:10,state:{owen:["infected","isolated"]},not:"The computer does not run any more. Its memory is gone.",saves:["mem"],files:[{path:"/home/learner/evidence/memory.img",content:`MEMORY ws-owen 2026-11-18 08:22
hostsvc.exe pid 6244
connection 203.0.113.50:443
key material found at 0x7ff61a2b
(shortened for this lab)
`}],say:"Saved to ~/evidence/memory.img."},{id:"image",phase:"save",label:"Copy the disk of ws-owen",about:"Bit by bit, to a new disk",mins:40,state:{owen:["infected","isolated","off"]},not:"There is nothing left on this disk to copy.",saves:["disk"],files:[{path:"/home/learner/evidence/disk.img",content:`DISK ws-owen 256 GB
C:/Users/owen/Downloads/invoice-7731.js
C:/Users/owen/AppData/Roaming/hostsvc.exe
(shortened for this lab)
`}],say:"Saved to ~/evidence/disk.img."},{id:"mary",phase:"tell",label:"Call Mary",about:"What we know, what we do, what we need",mins:5,say:"Mary: Thank you. I decide who talks to the outside. You decide about the computers."},{id:"staff",phase:"tell",label:"Tell the staff what to do",about:"By telephone and in person, because the mail may be read",mins:5,say:"Nobody opens invoice-7731. Whoever has opened it already calls us. Two people call."},{id:"lawyer",phase:"tell",label:"Ask the lawyer about duties to report",mins:10,say:"If personal data was read, a clock runs for this as well: 72 hours. More in the next lab."},{id:"post",phase:"tell",label:'Post: "We were hacked, it was the fault of Owen"',mins:5,bad:!0,say:"In ten minutes everybody knows it, also the attacker. Owen goes home. Nobody will ever report a mistake to you again."},{id:"wipe",phase:"clean",label:"Set ws-owen up again from a clean source",mins:60,state:{owen:["infected","isolated","off"]},set:{owen:"wiped"},kills:["mem","disk"],say:"Empty, clean, and with all updates."},{id:"wipegrace",phase:"clean",label:"Set ws-grace up again from a clean source",mins:60,needs:["isograce"],not:"Why this one? Nobody knows yet that something is wrong with it.",set:{grace:"wiped"},say:"Empty, clean, and with all updates."},{id:"pw",phase:"clean",label:"New passwords for Owen and Grace",about:"From a clean computer",mins:10,say:"And everywhere where they used the same one."},{id:"hole",phase:"clean",label:"Close the way in",about:"Scripts in attachments are blocked from now on",mins:15,needs:["confirm"],not:"First find out how it came in.",say:"The next invoice-7731.js does not even arrive."},{id:"restore",phase:"clean",label:"Restore files01 from the backup",mins:45,state:{files:"encrypted"},not:"files01 works. There is nothing to restore.",set:{files:"clean"},say:"The files are back, as they were last night."},{id:"back",phase:"clean",label:"Give both computers back, and watch them closely",mins:10,needs:["wipe","wipegrace","pw","hole"],not:"Not yet: both computers must be set up again, the passwords changed, and the way in closed.",set:{owen:"clean",grace:"clean"},say:"Owen and Grace can work again. For two weeks, somebody looks at their logs every day."},{id:"review",phase:"learn",label:"Meeting: what happened, what went well, what do we change?",about:"Without looking for somebody to blame",mins:60,needs:["back"],not:"Not yet. First everybody must be able to work again.",end:!0,say:"Three decisions, three names, three dates. The incident is closed."}],events:[{id:"lock",at:12,unless:["isolate","plug"],set:{files:"encrypted"},say:"files01: the program on ws-owen begins to lock files. 2,000 are gone already."},{id:"web",at:30,unless:["isolate","plug","account"],set:{web:"infected"},say:"Somebody signs in to web01 with the password of Owen."},{id:"rumour",at:100,unless:["mary","staff"],say:'A customer calls: "I have heard you were hacked?" Nobody knows what to say. Mary hears about it from him.'},{id:"second",at:150,unless:["isograce"],set:{files:"encrypted"},say:"It begins again! This time from ws-grace. Nobody had looked at it."}],review:[{when:"inc.ev.mem == saved && inc.ev.disk == saved",good:!0,text:"The evidence is complete. We know how it began, and the insurance pays."},{when:"inc.ev.mem == lost || inc.ev.disk == lost",text:"Evidence is missing. Nobody can say for sure whether customer data was read, so we have to write to everybody."},{when:"inc.host.files == ok && inc.host.web == ok",good:!0,text:"The servers were never touched. Two laptops, and nothing more."},{when:"inc.event.lock || inc.event.second",text:"files01 was locked. The work of a day is gone."},{when:"inc.event.rumour",text:"Mary heard about it from a customer."},{when:"inc.post",text:"The post about Owen is still in the net. It cannot be taken back."},{when:"inc.mary && inc.staff && !inc.post",good:!0,text:"Everybody knew what to do, and nobody was put to shame."}]}}},checks:[{id:"when",title:"Read `~/incident/ws-owen.log`. At what time did Owen start the file that began it all?",type:"answer_submitted",prompt:"hh:mm",accept:["07:58","7:58","07:58:19"],see:{t:"The phases",id:"s-the-phases"},near:[{k:"ans",v:"07:52",html:"At this time the file was only saved. When was it started?"},{k:"ans",v:"08:05",html:"This is the alarm. It began earlier."},{k:"prog",name:"cat"}],hints:["<code>cat ~/incident/ws-owen.log</code>","Look for the line in which a program is started with a file from the folder Downloads.","At <strong>07:58</strong>, wscript.exe ran the file invoice-7731.js. An invoice is not a script."],learnHtml:"An alarm is only a claim. First find out if it is real, and how it began. The log of the computer is short, and it reads like a story: a file arrives, and some minutes later somebody opens it.",answer:{v:"07:58"},titleHtml:"Read <code>~/incident/ws-owen.log</code>. At what time did Owen start the file that began it all?"},{id:"talk",title:"Which address does the new program call, once every minute?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.50","203.0.113.50:443"],see:{t:"The phases",id:"s-the-phases"},near:[{k:"prog",name:"grep"}],hints:["Look at the lines with <code>connection</code>.","<code>grep connection ~/incident/ws-owen.log</code>","It is <strong>203.0.113.50</strong>."],learnHtml:"You know this pattern: the same address, at the same second of every minute. The program asks its master for orders. This address is your most important trace, because every other infected computer calls it as well.",answer:{v:"203.0.113.50"},titleHtml:"Which address does the new program call, once every minute?"},{id:"panic",title:'Owen says: "Pull the plug, set it up again, done!" Try exactly this in the **Incident Desk**, and see what is lost',detail:"This is only a try. You start again afterwards",type:"simulated_state",condition:"inc.ev.mem == lost && inc.ev.disk == lost",see:{t:"Contain it, but gently",id:"s-contain-it-but-gently"},near:[{k:"if",cond:"inc.ev.mem == lost",html:"The memory is gone. Now the second half of his advice: <code>Set ws-owen up again from a clean source</code>."}],hints:["In the group <code>Contain</code>, press <code>Pull the power plug of ws-owen</code>.","Then <code>Set ws-owen up again from a clean source</code>, in the group <code>Remove and recover</code>.","Look at the right side: the memory and the disk are gone. Nobody can find out any more what was read."],learnHtml:"Owen is afraid and wants it to be over. His idea sounds good, and many people do it like this. In the Incident Desk every step costs minutes, and you see what it does. Follow his advice now, and watch the counter of the evidence.",answer:{steps:["Look at the right side: the memory and the disk are gone.","Nobody can find out any more what was read."]},titleHtml:"Owen says: &quot;Pull the plug, set it up again, done!&quot; Try exactly this in the <strong>Incident Desk</strong>, and see what is lost",detailHtml:"This is only a try. You start again afterwards"},{id:"contain",title:"Press `Start again`. This time, stop the program before it reaches `files01`, without losing the memory",type:"simulated_state",after:"panic",condition:"inc.isolate > 0 && inc.host.files == ok && inc.ev.mem != lost",see:{t:"Contain it, but gently",id:"s-contain-it-but-gently"},near:[{k:"if",cond:"inc.host.files == encrypted",html:"Too late, files01 is locked. Press <code>Start again</code>, and cut the computer off in the first minutes."},{k:"if",cond:"inc.plug > 0",html:"The plug stops it, but it also destroys the memory. Press <code>Start again</code>."}],hints:["Press <code>Start again</code> at the top right, and confirm.","Looking closely costs 5 minutes. Then you should act.","<code>Cut ws-owen off the network</code>. The computer stays on."],learnHtml:"Start again. The clock is back at 08:05. In twelve minutes the program will begin to lock the files on <code>files01</code>. You may look around a little, but not for long. Stop it so that it reaches nobody and still keeps its memory.",answer:{steps:["<code>Cut ws-owen off the network</code>.","The computer stays on."]},titleHtml:"Press <code>Start again</code>. This time, stop the program before it reaches <code>files01</code>, without losing the memory"},{id:"evidence",title:"Save the evidence: first what disappears first, then the rest",type:"simulated_state",after:"contain",condition:"inc.ev.mem == saved && inc.ev.disk == saved && earlier(mem, image)",see:{t:"Evidence",id:"s-evidence"},near:[{k:"if",cond:"inc.ev.mem == lost",html:"The memory is gone already. Press <code>Start again</code>."},{k:"if",cond:"inc.image > 0 && !inc.mem",html:"You began with the disk. It worked this time, but the memory should come first. Press <code>Start again</code> for the right order."},{k:"if",cond:"earlier(image, mem)",html:"Both are saved, but in the wrong order. Press <code>Start again</code>: what disappears first comes first."}],hints:["What disappears first?","First the memory, then the disk.","<code>Save the memory of ws-owen</code>, and then <code>Copy the disk of ws-owen</code>."],learnHtml:"The computer sits alone now, and it cannot hurt anybody. You have time for the evidence. The memory lives only as long as there is power, the disk is patient. If you begin with the disk, forty minutes pass, and in that time anything can happen.",answer:{steps:["<code>Save the memory of ws-owen</code>, and then <code>Copy the disk of ws-owen</code>."]},titleHtml:"Save the evidence: first what disappears first, then the rest"},{id:"hash",title:"Two files lie in `~/evidence` now. Write their fingerprints into `~/evidence/SHA256SUMS`",type:"simulated_state",condition:"has(/home/learner/evidence/SHA256SUMS, /[0-9a-f]{64}  \\S*memory\\.img/) && has(/home/learner/evidence/SHA256SUMS, /[0-9a-f]{64}  \\S*disk\\.img/)",see:{t:"Evidence",id:"s-evidence"},near:[{k:"cmd",re:"sha256sum (?!.*>)",fl:"",html:"You see them now, but they are not written down. Add <code>&gt; SHA256SUMS</code>."},{k:"prog",name:"sha256sum"}],hints:["The files are in <code>~/evidence</code>. If the folder is empty, first save memory and disk in the Incident Desk.","<code>sha256sum</code> prints the fingerprints, and <code>&gt;</code> writes them into a file.","<code>cd ~/evidence</code>, then <code>sha256sum memory.img disk.img &gt; SHA256SUMS</code>"],learnHtml:"Two files, and maybe a court will look at them in a year. How do you prove then that nobody has changed them? With a fingerprint that you write down today. Go to the terminal.",answer:{cmds:["cd ~/evidence","sha256sum memory.img disk.img > SHA256SUMS"]},titleHtml:"Two files lie in <code>~/evidence</code> now. Write their fingerprints into <code>~/evidence/SHA256SUMS</code>"},{id:"scope",title:"Is it only this one computer? Search for the traces everywhere, and act on what you find",type:"simulated_state",condition:"inc.scope > 0 && inc.isograce > 0",see:{t:"How far did it get?",id:"s-how-far-did-it-get"},near:[{k:"if",cond:"inc.scope > 0",html:"There it is: ws-grace. Cut it off, before it begins."},{k:"if",cond:"inc.event.second",html:"ws-grace has begun as well. Press <code>Start again</code>, and search earlier."}],hints:["In the group <code>Find out</code> there is a step that searches everywhere.","It finds a second computer. What do you do with it?","<code>Search all computers for the same traces</code>, and then <code>Cut ws-grace off the network</code>."],learnHtml:"One alarm does not mean one computer. Search for the traces that you know: the address, the file, the entry in the autostart. Hurry, because in the second half of the morning something may wake up of which nobody knows yet.",answer:{steps:["<code>Search all computers for the same traces</code>, and then <code>Cut ws-grace off the network</code>."]},titleHtml:"Is it only this one computer? Search for the traces everywhere, and act on what you find"},{id:"tell",title:"Two groups of people must know about it now. Tell them, and tell nobody else yet",type:"simulated_state",condition:"inc.mary > 0 && inc.staff > 0 && !inc.post",see:{t:"Talk",id:"s-talk"},near:[{k:"if",cond:"inc.post > 0",html:"The post is out, and it names a guilty person. This cannot be taken back. Press <code>Start again</code>."},{k:"if",cond:"inc.mary > 0",html:"Mary knows it. Now the staff."},{k:"if",cond:"inc.staff > 0",html:"The staff knows it. Now Mary, who decides about the rest."}],hints:["One person must be able to decide. And all the others must know what they should not open.","Mary and the staff. Not the internet.","<code>Call Mary</code>, and <code>Tell the staff what to do</code>."],learnHtml:"While you work, fourteen people sit in front of their computers and have the same mail in their mailbox. And Mary should not hear about it from a customer. The world outside can wait until there are facts.",answer:{steps:["<code>Call Mary</code>, and <code>Tell the staff what to do</code>."]},titleHtml:"Two groups of people must know about it now. Tell them, and tell nobody else yet"},{id:"clean",title:"Now remove it everywhere: both computers, the passwords, and the way in. Then give the computers back",type:"simulated_state",condition:"inc.back > 0",see:{t:"Come back",id:"s-come-back"},near:[{k:"if",cond:"inc.wipe > 0 && !inc.wipegrace",html:"ws-grace is still infected. It must be set up again, too."},{k:"if",cond:"inc.ev.disk == lost",html:"The computer was set up again before its disk was saved. Press <code>Start again</code>."},{k:"if",cond:"inc.wipegrace > 0 && !inc.hole",html:"The way in is still open. The next mail of this kind comes for sure."}],hints:["The disk must be saved before you set the computer up again.","For the way in, you must have looked at the alarm more closely.","<code>Set ws-owen up again</code>, <code>Set ws-grace up again</code>, <code>New passwords</code>, <code>Close the way in</code>, and then <code>Give both computers back</code>."],learnHtml:"Now remove it completely. Both computers get a new start from a clean source. A cleaned system is never quite sure. New passwords, because the old ones are in strange hands. And the door through which it came must be closed, or you meet again next week.",answer:{steps:["<code>Set ws-owen up again</code>, <code>Set ws-grace up again</code>, <code>New passwords</code>, <code>Close the way in</code>, and then <code>Give both computers back</code>."]},titleHtml:"Now remove it everywhere: both computers, the passwords, and the way in. Then give the computers back"},{id:"end",title:"Close the incident with a meeting. Evidence saved, servers untouched: if your run was different, start again",type:"simulated_state",condition:"inc.over && inc.ev.mem == saved && inc.ev.disk == saved && inc.host.files == ok && inc.host.web == ok && !inc.post",see:{t:"Come back",id:"s-come-back"},near:[{k:"if",cond:"inc.over && inc.ev.mem != saved",html:"The incident is closed, but the memory was never saved. Press <code>Start again</code>, and save it before you set the computer up again."},{k:"if",cond:"inc.over && inc.ev.disk != saved",html:"The incident is closed, but the disk was never saved. Press <code>Start again</code>."},{k:"if",cond:"inc.over && inc.host.files != ok",html:"The incident is closed, but files01 was hit. Press <code>Start again</code>, and be faster."}],hints:["The last step is in the group <code>Afterwards</code>.","If something went wrong on your way, <code>Start again</code> is not a shame. In reality this is called an exercise.","<code>Meeting: what happened, what went well, what do we change?</code> Then read <code>Looking back</code> on the right side."],learnHtml:"Everybody works again, and you would like to go home. One step is left, and most companies leave it out. Three questions: what happened, what went well, what do we change? Not among them: who was it.",answer:{steps:["<code>Meeting: what happened, what went well, what do we change?</code> Then read <code>Looking back</code> on the right side."]},titleHtml:"Close the incident with a meeting. Evidence saved, servers untouched: if your run was different, start again"},{id:"press",title:"Paige has a question in the **Mailbox**. Choose the text that she can send to the customers",type:"simulated_state",condition:"mail.press.reply == facts",see:{t:"Talk",id:"s-talk"},near:[{k:"if",cond:"mail.press.reply == deny",html:"Two people have already heard of it. Tomorrow it is in the newspaper, together with this mail. Press <code>Reset</code> to try it again."},{k:"if",cond:"mail.press.reply == guess",html:"Count the guesses: a state, professionals, no data stolen. And it blames a colleague. Press <code>Reset</code> to try it again."}],hints:["If you deny it and it comes out, nobody believes you any more.","Do you know that it was a state? Do you know that no data was stolen?","<code>What we know, what we do, and when we write again</code>"],learnHtml:"Paige has three drafts. One of them hides everything, one of them says far too much, and one is right. Imagine that you are the customer, and read each of them twice: today, and in a week, when everybody knows more.",answer:{steps:["<code>What we know, what we do, and when we write again</code>"]},titleHtml:"Paige has a question in the <strong>Mailbox</strong>. Choose the text that she can send to the customers"},{id:"custody",title:"An older case came back from the police. Which of the three files in `~/handover` is not the original any more?",detail:"Check the fingerprints. Then read `custody.txt`, to see when it could have happened",type:"answer_submitted",prompt:"File name",accept:["signin.log"],see:{t:"Evidence",id:"s-evidence"},near:[{k:"ans",v:"firewall.log",html:"This one is OK. Look for FAILED."},{k:"ans",v:"custody.txt",html:"This is the list of people. It says when it could have happened. Which piece of evidence was changed?"},{k:"cmd",re:"sha256sum -c .*handover",fl:"",html:"The names in the list have no folder. Go there first: <code>cd ~/handover</code>."}],hints:["Go to the folder: <code>cd ~/handover</code>","<code>sha256sum -c SHA256SUMS</code>","<strong>signin.log</strong> has FAILED. In March somebody had &quot;only a quick look&quot;, and nobody knows who. In front of a court, this file is worth nothing any more."],learnHtml:"One last thing, from last year. The police give evidence back that lay in a cupboard for a year. On the first day somebody had written down the fingerprints. Do they still fit? If not, the list of people tells you where the gap is.",answer:{v:"signin.log"},titleHtml:"An older case came back from the police. Which of the three files in <code>~/handover</code> is not the original any more?",detailHtml:"Check the fingerprints. Then read <code>custody.txt</code>, to see when it could have happened"}],flags:[],quiz:[{id:"q1",prompt:"Which evidence do you save first?",options:["The paper notes of the user, because paper can burn","The disk","The backup of last week","The memory"],correct:3,explanation:"Begin with what disappears first. This is called the order of volatility: memory and connections, then disks, then backups and paper.",promptHtml:"Which evidence do you save first?",optionsHtml:["The paper notes of the user, because paper can burn","The disk","The backup of last week","The memory"],explHtml:"Begin with what disappears first. This is called the order of volatility: memory and connections, then disks, then backups and paper."},{id:"q2",prompt:"You have found malware on one computer. Why do you search all others before you clean up?",options:["To have more evidence for the police","If you miss one, everything begins again","Because the law demands the same treatment for all computers","To find out who is guilty"],correct:1,explanation:"And there is a second reason: as soon as you clean the first one, the attacker knows that you have seen him.",promptHtml:"You have found malware on one computer. Why do you search all others before you clean up?",optionsHtml:["To have more evidence for the police","If you miss one, everything begins again","Because the law demands the same treatment for all computers","To find out who is guilty"],explHtml:"And there is a second reason: as soon as you clean the first one, the attacker knows that you have seen him."},{id:"q3",prompt:"What is a chain of custody?",options:["The order in which computers are switched off, from the least important to the most important","The way that malware takes through the network","A lock on the cupboard with the evidence","A list of everybody who had the evidence, when and why"],correct:3,explanation:"Together with the fingerprint it proves that the evidence is still what it was. One line with a question mark can ruin it.",promptHtml:"What is a chain of custody?",optionsHtml:["The order in which computers are switched off, from the least important to the most important","The way that malware takes through the network","A lock on the cupboard with the evidence","A list of everybody who had the evidence, when and why"],explHtml:"Together with the fingerprint it proves that the evidence is still what it was. One line with a question mark can ruin it."},{id:"q4",prompt:"What belongs in the first message to customers?",options:["The name of the employee who clicked","A promise that no data was stolen, even if you do not know it yet, so that nobody worries","Who was probably behind it","What you know, what you do, and when the next news comes"],correct:3,explanation:'Facts, and an honest "we do not know yet". A promise that turns out to be false costs more trust than the incident.',promptHtml:"What belongs in the first message to customers?",optionsHtml:["The name of the employee who clicked","A promise that no data was stolen, even if you do not know it yet, so that nobody worries","Who was probably behind it","What you know, what you do, and when the next news comes"],explHtml:"Facts, and an honest &quot;we do not know yet&quot;. A promise that turns out to be false costs more trust than the incident."},{id:"q5",prompt:"Why is there a meeting when everything works again?",options:["To decide who has to pay","To change what let it happen","Because the standard demands one hour of meeting for each day of the incident","To thank the attacker"],correct:1,explanation:"Ask what happened and why it was possible, and not who is guilty. Every decision gets a name and a date, or nothing changes.",promptHtml:"Why is there a meeting when everything works again?",optionsHtml:["To decide who has to pay","To change what let it happen","Because the standard demands one hour of meeting for each day of the incident","To thank the attacker"],explHtml:"Ask what happened and why it was possible, and not who is guilty. Every decision gets a name and a date, or nothing changes."}],groups:[{title:"08:05",checks:["when","talk","panic"]},{title:"Again, and better",checks:["contain","evidence","hash"]},{title:"Not alone",checks:["scope","tell"]},{title:"Back to work",checks:["clean","end","press","custody"]}],walk:`<ol>
<li><code>cat ~/incident/ws-owen.log</code>: the script was started at 07:58.</li>
<li>It calls 203.0.113.50 every minute.</li>
<li><code>Pull the power plug</code>, then <code>Set ws-owen up again</code>: memory and disk are lost.</li>
<li><code>Start again</code>, then <code>Cut ws-owen off the network</code> within the first minutes.</li>
<li><code>Save the memory of ws-owen</code>, then <code>Copy the disk of ws-owen</code>.</li>
<li><code>cd ~/evidence</code>, then <code>sha256sum memory.img disk.img &gt; SHA256SUMS</code></li>
<li><code>Search all computers for the same traces</code>, then <code>Cut ws-grace off the network</code>.</li>
<li><code>Call Mary</code>, and <code>Tell the staff what to do</code>.</li>
<li><code>Look at the alarm more closely</code>, <code>Close the way in</code>, set up both computers again, new passwords, then <code>Give both computers back</code>.</li>
<li><code>Meeting: what happened, what went well, what do we change?</code></li>
<li>Mailbox, Paige: <code>What we know, what we do, and when we write again</code>.</li>
<li><code>cd ~/handover</code>, then <code>sha256sum -c SHA256SUMS</code>: <code>signin.log</code> was changed, probably in March, when nobody knows who had it.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The phases of an incident, and why their order matters</li>
<li>To contain something without destroying the evidence</li>
<li>To prove that evidence was not changed</li>
<li>Whom to tell what, and when</li>
</ul>
<h2 id="s-the-phases">The phases</h2>
<p>An <strong>event</strong> is anything that happens in a system. An <strong>incident</strong> is an event that harms the goals of security, or is about to. When it comes, nobody has time to think about basics. That is why there is a fixed order:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Phase</th>
<th>Question</th>
<th>Examples</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Preparation</strong></td>
<td>Are we ready?</td>
<td>Plan on paper, telephone numbers, backups, practice</td>
</tr>
<tr>
<td><strong>Detection and analysis</strong></td>
<td>Is it real? How far did it get?</td>
<td>Look at the alarm, search all computers for the same traces</td>
</tr>
<tr>
<td><strong>Containment</strong></td>
<td>How do we stop it from spreading?</td>
<td>Cut off, lock accounts, block addresses</td>
</tr>
<tr>
<td><strong>Eradication</strong></td>
<td>How do we remove it completely?</td>
<td>Set up again, new passwords, close the way in</td>
</tr>
<tr>
<td><strong>Recovery</strong></td>
<td>How do we work again?</td>
<td>Give back, restore, watch closely</td>
</tr>
<tr>
<td><strong>Lessons learned</strong></td>
<td>What do we change?</td>
<td>A meeting without blame</td>
</tr>
</tbody></table></div>
<p>Different guides cut the phases in different places. In April 2025, NIST published Revision 3 of SP 800-61. It does not draw a circle of its own any more, but connects the work with the six functions of the Cybersecurity Framework: Govern, Identify, Protect, Detect, Respond, Recover. The steps for the people at the keyboard stay the same.</p>
<p>In reality you go back and forth. You contain one computer, search again, and find the next one.</p>
<h2 id="s-contain-it-but-gently">Contain it, but gently</h2>
<p>The attacker works while you work. So stop the spread early. But how?</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>Good</th>
<th>Bad</th>
</tr>
</thead>
<tbody><tr>
<td>Cut off the network, leave it on</td>
<td>It reaches nobody, and the memory stays</td>
<td>The program still runs on this one computer</td>
</tr>
<tr>
<td>Pull the plug</td>
<td>Everything stops at once</td>
<td>The memory is gone for ever</td>
</tr>
<tr>
<td>Watch and wait</td>
<td>You learn more about the attacker</td>
<td>He goes on. Only for experts, and with a decision from above</td>
</tr>
</tbody></table></div>
<p>Mostly the first one is right. If files are being locked at this second and you cannot cut the network, then pull the plug. Data that is still there is worth more than evidence.</p>
<h2 id="s-evidence">Evidence</h2>
<p>You need to know how it began, what was read, and whether it is over. Insurance companies, authorities and courts ask as well. So before you clean up, save what you will need.</p>
<p><strong>First what disappears first.</strong> This is called the <strong>order of volatility</strong>:</p>
<ol>
<li>Memory, running programs, open connections: gone when the power goes</li>
<li>The disk: gone when you set the computer up again</li>
<li>Logs on other computers: gone when they are overwritten, often after some weeks</li>
<li>Backups, paper</li>
</ol>
<p><strong>Prove that nothing was changed.</strong> Right after saving, calculate a fingerprint, and write it down somewhere else:</p>
<pre><code>cd ~/evidence
sha256sum memory.img disk.img &gt; SHA256SUMS
sha256sum -c SHA256SUMS
memory.img: OK
disk.img: OK
</code></pre>
<p>Then work only with copies, never with the original.</p>
<p><strong>Write down who had it.</strong> A <strong>chain of custody</strong> is a list: when, from whom, to whom, why. If there is a gap in it, nobody knows what happened in that time. A fingerprint that does not fit any more proves that something did.</p>
<p>And from the first minute, somebody writes a <strong>log of the incident</strong>: time, what was seen, what was done, by whom. In three days nobody will remember it.</p>
<h2 id="s-how-far-did-it-get">How far did it get?</h2>
<p>The alarm shows you one computer. Take its traces (an address, a file name, an entry in the autostart) and search for them <strong>everywhere</strong>. Only when you know all of them, clean up all of them, at the same time.</p>
<p>Otherwise two things happen. The one that you missed begins again next week. And the attacker sees that you have noticed him, and changes his tools.</p>
<h2 id="s-talk">Talk</h2>
<p>Technology is only one half. The other half is people who do not know what is going on.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Who</th>
<th>When</th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td>The management</td>
<td>At once</td>
<td>What we know, what we do, what we need from you</td>
</tr>
<tr>
<td>The staff</td>
<td>Early</td>
<td>What to do and what not to do, whom to call</td>
</tr>
<tr>
<td>Customers, partners</td>
<td>When there are facts, and before the newspaper</td>
<td>What happened, what it means for you, when we write again</td>
</tr>
<tr>
<td>Authorities</td>
<td>When the law demands it, within the time that it sets</td>
<td>See the next lab</td>
</tr>
<tr>
<td>The public</td>
<td>One voice, one person</td>
<td>Only facts</td>
</tr>
</tbody></table></div>
<p>Three rules for every text:</p>
<ol>
<li><strong>Only what you know.</strong> &quot;We are still examining it&quot; is a good sentence.</li>
<li><strong>No guilty person, no guess who it was.</strong></li>
<li><strong>Say when the next news comes</strong>, and keep it.</li>
</ol>
<p>Use a way that the attacker cannot read. If he is in the mail system, the telephone is better.</p>
<h2 id="s-come-back">Come back</h2>
<p>To recover means: everybody works again, on clean systems. A computer on which a stranger had full rights is not repaired, it is set up again. New passwords come from a clean computer. And if you do not close the way in, he comes back through the same door.</p>
<p>Afterwards watch closely for a while. Then sit down together: What happened, and when? What went well? What was missing? What do we change, who does it, until when? Do not ask who is guilty. The next time, you want people to call you again.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61 Rev. 3: Incident Response Recommendations</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer">NIST SP 800-86: Integrating Forensic Techniques into Incident Response</a></li>
<li><a href="https://www.ncsc.gov.uk/collection/incident-management" target="_blank" rel="noopener noreferrer">NCSC: Incident management</a></li>
</ul>
`,module:"19-security-concepts"},{schema_version:1,id:"11-privacy",title:"Data about people",summary:"Behind every line in a table is a person. Find out where Harbourline keeps data about people, sort it, throw away what is too old, answer a customer who wants to know everything, and watch the 72 hours after a breach.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["privacy","personal data","data classification","gdpr","retention","data minimisation","breach notification","data subject rights"],objectives:["Recognise personal data and sort data into classes","Apply the principles of the GDPR to daily work","Delete and reduce data with simple commands","Decide what has to be reported after a breach"],standards:{nist:["NIST Privacy Framework 1.0","SP 800-122"],iso:["ISO/IEC 27701"],cis:["Control 3"],cwe:["CWE-359"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk"],apps:["assets","terminal","mailbox","dossier","files","editor","guide"],open:["assets"],banner:!1,notify:{title:"Whose data is it?",body:"Mary: A customer asks what we know about him. I had to say that I do not know. This must not happen again. (This lab shows the main ideas. It is no legal advice: for a real case, ask a lawyer.)",icon:"assets"},files:[{path:"/home/learner/share/price-list.txt",content:`Container 20 feet   per day   14.00
Container 40 feet   per day   22.00
Crane, per lift               38.00
`,age:20},{path:"/home/learner/share/berths.csv",content:`berth,ship,arrives,leaves
1,Northern Lark,06:20,14:20
2,Grey Heron,09:45,18:00
4,Silver Tern,11:10,20:30
`,age:1},{path:"/home/learner/share/customers.csv",content:`name,company,email,phone
Tom Ellis,Ellis Shipping,tom.ellis@ellis-shipping.example,555 0101
Helen Stone,Keller Ropes,helen@keller-ropes.example,555 0102
Peter Marsh,Marsh Fish,peter@marsh-fish.example,555 0103
Ann Whitby,Whitby Toys,ann@whitby-toys.example,555 0104
George Hall,Hall Paper,george@hall-paper.example,555 0105
`,age:9},{path:"/home/learner/share/orders.csv",content:`container,customer,email,weight_kg,country
HLXU304400,Tom Ellis,tom.ellis@ellis-shipping.example,24100,Norway
HLXU304417,Ann Whitby,ann@whitby-toys.example,8200,Ireland
HLXU304434,George Hall,george@hall-paper.example,19900,Norway
HLXU304451,Tom Ellis,tom.ellis@ellis-shipping.example,15300,Denmark
HLXU304468,Peter Marsh,peter@marsh-fish.example,21700,Iceland
HLXU304485,Ann Whitby,ann@whitby-toys.example,6100,Norway
`,age:3},{path:"/home/learner/share/newsletter.csv",content:`email,agreed_on
tom.ellis@ellis-shipping.example,2024-02-11
ann@whitby-toys.example,2025-07-30
`,age:60},{path:"/home/learner/share/sick-notes.csv",mode:"644",content:`name,from,to,reason
Owen Price,2026-09-14,2026-09-18,back pain
Ruth Lane,2026-10-05,2026-10-09,flu
Dylan Fox,2026-10-26,2026-11-06,operation
`,age:12},{path:"/home/learner/share/invoices/2026-5519.txt",content:`Invoice 5519
To: Tom Ellis, Ellis Shipping
Amount: 1,240.00 pounds, paid on 2026-10-30
`,age:25},{path:"/home/learner/share/visitors/2026-04.csv",content:`date,name,company,phone
2026-04-14,Tom Ellis,Ellis Shipping,555 0101
2026-04-22,Rose Miller,Paint and Rust,555 0171
`,age:202},{path:"/home/learner/share/visitors/2026-05.csv",content:`date,name,company,phone
2026-05-06,Jack Turner,Lift Service,555 0172
`,age:171},{path:"/home/learner/share/visitors/2026-06.csv",content:`date,name,company,phone
2026-06-19,Emma Wood,Harbour Authority,555 0173
2026-06-23,Jack Turner,Lift Service,555 0172
`,age:141},{path:"/home/learner/share/visitors/2026-07.csv",content:`date,name,company,phone
2026-07-02,Paul Grant,Volt and Sons,555 0174
`,age:110},{path:"/home/learner/share/visitors/2026-09.csv",content:`date,name,company,phone
2026-09-29,Emma Wood,Harbour Authority,555 0173
`,age:49},{path:"/home/learner/share/visitors/2026-10.csv",content:`date,name,company,phone
2026-10-08,Tom Ellis,Ellis Shipping,555 0101
2026-10-20,Paul Grant,Volt and Sons,555 0174
`,age:18},{path:"/home/learner/share/visitors/2026-11.csv",content:`date,name,company,phone
2026-11-12,Jack Turner,Lift Service,555 0172
`,age:5},{path:"/home/learner/rules/retention.txt",content:`How long we keep things (Lily, with our lawyer)

visitor book      90 days, then delete the file
sick notes        as long as the contract of the person demands
invoices          as long as the tax law demands, several years
newsletter list   until the person says stop
`,age:30}],risk:{mail:{external:!0,messages:[{id:"ellis",name:"Tom Ellis",addr:"tom.ellis@ellis-shipping.example",ip:"192.0.2.77",date:"Tue 17 Nov 2026 15:10",subject:"What do you know about me? And please delete it",body:`Hello,

I read a lot about data these days. Please tell me what you have stored about me, and then delete all of it. Also the newsletter.

We remain good customers, of course. The Northern Lark on Friday as planned!

Tom Ellis`,replies:[{id:"all",label:"We have deleted everything",text:"Everything is deleted: your address, your orders, your invoices. We do not know you any more."},{id:"no",label:"We do not have to do that",text:"Your data belongs to us, you gave it to us yourself. Please do not ask again."},{id:"right",label:"Here is what we have, and what we delete",text:`Thank you for asking. In the attachment you find everything that we have stored about you.

We have taken you off the newsletter and deleted your old visits. We must keep your invoices, because the tax law demands it. We need your address and your orders, as long as you are our customer. If you do not agree, you can also complain to the data protection authority.`}]},{id:"laptop",name:"Martin Olson",addr:"martin.olson@harbourline.lab",date:"Tue 17 Nov 2026 08:45",subject:"The laptop of Jason, all times",body:`Hello,

here are the times, as you asked.

- Friday 13 November, about 18:30: Jason leaves his laptop on a train.
- Monday 16 November, 09:15: Jason looks for it at home, and thinks that it is in the office.
- Monday 16 November, 14:20: Jason tells me that it is really gone. On it is a list with the addresses and the bank accounts of all 14 colleagues. The disk was **not** encrypted.
- Tuesday 17 November, 08:30: the railway says that nobody has found it.

Martin`},{id:"notice",name:"Mary Oakley",addr:"mary.oakley@harbourline.lab",date:"Wed 18 Nov 2026 09:05",subject:"The form for the authority",body:`I have to send something to the data protection authority about the laptop. We do not know everything yet. Which text do I send?

Mary`,replies:[{id:"later",label:"Nothing yet. First we find out everything",text:"We wait until we know who has the laptop. Then we write a complete report, perhaps in December."},{id:"good",label:"What we know now, and the rest will follow",text:"On 13 November a laptop was lost on a train. We know it since 16 November, 14:20. On it are names, addresses and bank accounts of 14 employees, not encrypted. Possible result: misuse of the bank accounts. We have told all 14, locked the accounts of the laptop, and we encrypt all disks from this week on. We send more details as soon as we have them. Contact: Lily Bright, telephone 5531."},{id:"small",label:"A small thing, only for the record",text:"A laptop is missing. We do not think that this is important."}]}]},sheet:{title:"Data Map",noun:"entry",key:"data",add:!1,no:"Ask yourself: what happens to the people, or to us, if a stranger reads it?",columns:[{id:"name",label:"Data"},{id:"place",label:"Place"},{id:"about",label:"About whom"},{id:"cls",label:"Class",type:"rate",options:["Public","Internal","Confidential","Restricted"],edit:!0}],rows:[{id:"price",name:"Price list",place:"share/price-list.txt",about:"Nobody",note:"It is on our website, too.",want:{cls:"Public"},no:{cls:"Everybody can read it on our website already."}},{id:"berths",name:"Berths of today",place:"share/berths.csv",about:"Nobody",note:"Which ship lies where. It is no secret for people who work here. We do not print it in the newspaper either.",want:{cls:"Internal"},no:{cls:"No person is in it, and the damage would be small. But it was not made for the outside."}},{id:"cust",name:"Customers and orders",place:"share/customers.csv, orders.csv",about:"Customers",note:"Names, addresses, telephone numbers, and who sends what to where. A competitor would pay for it, and the customers trust us.",want:{cls:"Confidential"},no:{cls:"People and business secrets are in it. But it is not the most sensitive thing that we have."}},{id:"visit",name:"Visitor book",place:"share/visitors",about:"Visitors",note:"Who came, when, and the telephone number. Only the front desk and the security office need it.",want:{cls:"Confidential"},no:{cls:"These are names and telephone numbers of people. Who needs them?"}},{id:"sick",name:"Sick notes",place:"share/sick-notes.csv",about:"Employees",note:"Who was ill, when, and why. Only Lily may read it, and she must.",want:{cls:"Restricted"},no:{cls:"An illness is about the most private thing there is, and only one person may read it."}},{id:"bank",name:"Bank accounts for salaries",place:"Lily",about:"Employees",note:"Whoever has it can steal money from fourteen people. Two persons may see it.",want:{cls:"Restricted"},no:{cls:"Direct damage to fourteen people, and only two may see it. That is the highest class."}}]},dossier:{title:"Questions of the week",judge:"Your decision",items:[{id:"ads",name:"Advertising for visitors",sub:"Marketing asks",tabs:[{t:"Question",body:'"In the visitor book there are 300 telephone numbers. May we send an offer to all of them?"'}],ask:[{id:"p",label:"Which principle answers it?",options:["Purpose limitation: only for the reason for which it was collected","Data minimisation: only what is needed","Storage limitation: not longer than needed","Accuracy: it must be correct","Integrity and confidentiality: it must be protected"],want:["Purpose limitation: only for the reason for which it was collected"],yes:"They wrote down their number for the case of a fire, and not for advertising.",no:"Why did the visitors write down their number?"}]},{id:"form",name:"The new form",sub:"The front desk asks",tabs:[{t:"Question",body:'"The new form for visitors has a field for the birthday and one for the religion. Do we have to fill them in?"'}],ask:[{id:"p",label:"Which principle answers it?",options:["Purpose limitation: only for the reason for which it was collected","Data minimisation: only what is needed","Storage limitation: not longer than needed","Accuracy: it must be correct","Integrity and confidentiality: it must be protected"],want:["Data minimisation: only what is needed"],yes:"What you do not ask cannot be stolen. And the religion belongs to the specially protected data.",no:"Does the front desk need to know this, in order to let somebody in?"}]},{id:"old",name:"Applications from 2017",sub:"Personnel asks",tabs:[{t:"Question",body:'"In the cupboard there are 80 applications from 2017, with photos and certificates. Nobody of them works here. What do we do with them?"'}],ask:[{id:"p",label:"Which principle answers it?",options:["Purpose limitation: only for the reason for which it was collected","Data minimisation: only what is needed","Storage limitation: not longer than needed","Accuracy: it must be correct","Integrity and confidentiality: it must be protected"],want:["Storage limitation: not longer than needed"],yes:"The post was filled nine years ago.",no:"The reason was the search for a colleague. When did it end?"}]},{id:"lap",name:"Breach 1: a laptop, encrypted",sub:"Lost in a taxi",tabs:[{t:"What happened",body:"Paige's new laptop is gone. The whole disk is encrypted, with a strong password that is written down nowhere. A backup of all data exists."}],ask:[{id:"d",label:"What do we have to do?",options:["Only write it down in our own list","Tell the authority within 72 hours","Tell the authority within 72 hours, and also the people"],want:["Only write it down in our own list"],yes:"Nobody can read it, and nothing is lost. A risk for people is unlikely. But every breach goes into our own list, with the reason for this decision.",no:"Can anybody read the data?"}]},{id:"web",name:"Breach 2: the open list",sub:"Three days on the website",tabs:[{t:"What happened",body:`By mistake, a list with the names and business mail addresses of 60 customers lay on our website for three days. The log shows two downloads by strangers.

The addresses are mostly on the websites of the companies as well.`}],ask:[{id:"d",label:"What do we have to do?",options:["Only write it down in our own list","Tell the authority within 72 hours","Tell the authority within 72 hours, and also the people"],want:["Tell the authority within 72 hours"],yes:"There is a risk, such as false mails to these people. It is not a high one. Many companies would write to the customers all the same, and that is a good idea.",no:"Is there a risk for the people? And is it a high one?"}]},{id:"med",name:"Breach 3: the sick notes",sub:"A mail to everybody",tabs:[{t:"What happened",body:"The file with all sick notes was attached to the invitation for the summer party. It went to 14 colleagues and 40 guests."}],ask:[{id:"d",label:"What do we have to do?",options:["Only write it down in our own list","Tell the authority within 72 hours","Tell the authority within 72 hours, and also the people"],want:["Tell the authority within 72 hours, and also the people"],yes:"Illnesses in the hands of 54 people: a high risk for those named. They must hear it from us, without delay and in clear words.",no:"What does it mean for Dylan, if all guests know about his operation?"}]}]}}},checks:[{id:"count",title:"Where are people in our files? How many files below `~/share` contain mail addresses?",detail:"`grep -rl` prints only the names of files",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Classes of data",id:"s-classes-of-data"},near:[{k:"ans",v:"13",html:"This is the number of lines. How many files are it?"},{k:"prog",name:"grep"}],hints:["<code>grep -r</code> goes through all folders below, <code>-l</code> prints only the names of files, and <code>-E</code> allows patterns.","<code>grep -rlE &#39;[a-z.]+@[a-z.-]+&#39; ~/share</code>","There are <strong>3</strong> files: customers.csv, orders.csv and newsletter.csv."],learnHtml:"Before you can protect data about people, you must know where it is. A mail address is a good trace, because it nearly always belongs to a person. Let the computer search through all files, and print only the names of those in which it finds one.",answer:{v:"3"},titleHtml:"Where are people in our files? How many files below <code>~/share</code> contain mail addresses?",detailHtml:"<code>grep -rl</code> prints only the names of files"},{id:"classes",title:"Open the **Data Map**, and give each of the six entries its class",type:"simulated_state",condition:"data.price.cls == Public && data.berths.cls == Internal && data.cust.cls == Confidential && data.visit.cls == Confidential && data.sick.cls == Restricted && data.bank.cls == Restricted",see:{t:"Classes of data",id:"s-classes-of-data"},near:[{k:"if",cond:"data.cust.cls == Restricted",html:"Seven people work with it every day. That is not the class for a few named persons."},{k:"if",cond:"data.berths.cls == Public",html:"No secret, but it was not made for the outside either. There is a class in between."}],hints:["The price list is on the website. The berths are for all who work here.","Customers and visitors are people: only for those who need it. Illnesses and bank accounts are for very few.","Price list <code>Public</code>, berths <code>Internal</code>, customers and visitor book <code>Confidential</code>, sick notes and bank accounts <code>Restricted</code>."],learnHtml:"Now sort. Four classes, and for each of them a question: what happens if a stranger reads it, to us and to the people in it? Do not give everything the highest class. If everything is important, nobody pays attention any more.",answer:{steps:["Price list <code>Public</code>, berths <code>Internal</code>, customers and visitor book <code>Confidential</code>, sick notes and bank accounts <code>Restricted</code>."]},titleHtml:"Open the <strong>Data Map</strong>, and give each of the six entries its class"},{id:"special",title:"The GDPR protects some kinds of data more than others, for example health. In which file below `~/share` is such data?",type:"answer_submitted",prompt:"File name",accept:["sick-notes.csv","share/sick-notes.csv","~/share/sick-notes.csv","sick notes"],see:{t:"Personal data",id:"s-personal-data"},near:[{k:"ans",v:"customers.csv",html:"Names and telephone numbers are personal data, but no special category."}],hints:["Look at the names of the files: <code>ls ~/share</code>","Which of them tells something about the health of colleagues?","It is <strong>sick-notes.csv</strong>."],learnHtml:"Some data can hurt a person for a whole life: an illness, a religion, a political opinion. The GDPR calls them special categories, and it is forbidden to use them without a very good reason. Which file is it?",answer:{v:"sick-notes.csv"},titleHtml:"The GDPR protects some kinds of data more than others, for example health. In which file below <code>~/share</code> is such data?"},{id:"close",title:"Everybody on this server can read this file. Change that: only its owner",type:"simulated_state",condition:"mode(/home/learner/share/sick-notes.csv, 600)",see:{t:"Classes of data",id:"s-classes-of-data"},near:[{k:"if",cond:"mode(/home/learner/share/sick-notes.csv, 640)",html:"The group can still read it. Only the owner: 600."},{k:"prog",name:"chmod"}],hints:["<code>ls -l ~/share/sick-notes.csv</code>. The last three characters are for everybody.","Only the owner may read and write: 6 for him, 0 for the group, 0 for all others.","<code>chmod 600 ~/share/sick-notes.csv</code>"],learnHtml:"You have just given this file the highest class. But a class is only a word, if nobody acts on it. Look at the rights of the file, and compare them with the sentence &quot;only Lily may read it&quot;. In this lab, you are its owner.",answer:{cmds:["chmod 600 ~/share/sick-notes.csv"]},titleHtml:"Everybody on this server can read this file. Change that: only its owner"},{id:"principles",title:"Three colleagues have a question. Open **Questions of the week**, and find the principle that answers it (the first three entries)",type:"simulated_state",condition:"case.ads == ok && case.form == ok && case.old == ok",see:{t:"The GDPR in outline",id:"s-the-gdpr-in-outline"},near:[{k:"if",cond:"case.ads == ok && case.form == ok",html:"Two are right. For the applications: how long does one need them?"}],hints:["The visitors gave their number for one certain reason.","The form asks for more than it needs. The applications lie there nine years too long.","Advertising: <code>Purpose limitation</code>. Form: <code>Data minimisation</code>. Applications: <code>Storage limitation</code>."],learnHtml:"Three colleagues have an honest question. None of them wants to do harm. You do not need a lawyer for the answer, only the principles from the lesson. Ask each time: why did we get this data, do we need it, and for how long?",answer:{steps:["Advertising: <code>Purpose limitation</code>.","Form: <code>Data minimisation</code>.","Applications: <code>Storage limitation</code>."]},titleHtml:"Three colleagues have a question. Open <strong>Questions of the week</strong>, and find the principle that answers it (the first three entries)"},{id:"old",title:"The visitor book is kept for 90 days. Delete all files in `~/share/visitors` that are older, and only those",detail:"The rules: `~/rules/retention.txt`",type:"simulated_state",condition:"gone(/home/learner/share/visitors/2026-04.csv) && gone(/home/learner/share/visitors/2026-05.csv) && gone(/home/learner/share/visitors/2026-06.csv) && gone(/home/learner/share/visitors/2026-07.csv) && exists(/home/learner/share/visitors/2026-09.csv) && exists(/home/learner/share/visitors/2026-10.csv) && exists(/home/learner/share/visitors/2026-11.csv)",see:{t:"Keep less",id:"s-keep-less"},near:[{k:"if",cond:"gone(/home/learner/share/visitors/2026-11.csv)",html:"That was too much, the files of the last weeks are gone as well. Press <code>Reset</code> to bring them back."},{k:"cmd",re:"^find .*-mtime -90",fl:"",html:"A minus means younger than 90 days. You need the plus."},{k:"prog",name:"find"}],hints:["<code>find ~/share/visitors -name &#39;*.csv&#39; -mtime +90</code> shows files that are older than 90 days.","If the list is right, add <code>-delete</code> at the end.","<code>find ~/share/visitors -name &#39;*.csv&#39; -mtime +90 -delete</code>"],learnHtml:"The rule says 90 days, and there are visitors from April in the folder. Old data is a present for every thief, and it helps nobody. Let <code>find</code> do the work. But look first, and delete afterwards, because <code>-delete</code> does not ask.",answer:{cmds:["find ~/share/visitors -name '*.csv' -mtime +90","find ~/share/visitors -name '*.csv' -mtime +90 -delete"]},titleHtml:"The visitor book is kept for 90 days. Delete all files in <code>~/share/visitors</code> that are older, and only those",detailHtml:"The rules: <code>~/rules/retention.txt</code>"},{id:"less",title:"A university wants to count containers. It needs only container, weight and country. Make `~/stats.csv` from `~/share/orders.csv`, without any person in it",type:"simulated_state",condition:"has(/home/learner/stats.csv, /HLXU304400,24100,Norway/) && has(/home/learner/stats.csv, /HLXU304485,6100,Norway/) && !has(/home/learner/stats.csv, /Ellis|Whitby|Hall|Marsh|@/)",see:{t:"Keep less",id:"s-keep-less"},near:[{k:"if",cond:"has(/home/learner/stats.csv, /@/)",html:"The mail addresses are still in it. Leave out column 3."},{k:"if",cond:"has(/home/learner/stats.csv, /Ellis/)",html:"The names are still in it. Leave out column 2."},{k:"prog",name:"cut"}],hints:["<code>head -2 ~/share/orders.csv</code> shows the columns. The container is 1, the weight is 4, the country is 5.","<code>cut -d, -f1,4,5</code> keeps only these columns.","<code>cut -d, -f1,4,5 ~/share/orders.csv &gt; ~/stats.csv</code>"],learnHtml:"The university is a good partner, and its question is a good one. But for counting containers it needs no names. Give it exactly the columns that it needs. Then nobody can lose something there that it should never have had.",answer:{cmds:["cut -d, -f1,4,5 ~/share/orders.csv > ~/stats.csv"]},titleHtml:"A university wants to count containers. It needs only container, weight and country. Make <code>~/stats.csv</code> from <code>~/share/orders.csv</code>, without any person in it"},{id:"request",title:"Tom Ellis asks what we know about him. How many lines below `~/share` contain his name?",detail:"After you have deleted the old visits",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Classes of data",id:"s-classes-of-data"},near:[{k:"ans",v:"6",html:"The visit in April should be deleted by now. Do the task with the visitor book first."},{k:"ans",v:"4",html:"One is missing. Did you search in all folders, with <code>-r</code>?"},{k:"prog",name:"grep"}],hints:["Search in all folders, and do not care about capital letters: <code>grep -ri</code>.","<code>grep -ri &#39;tom ellis&#39; ~/share</code>","There are <strong>5</strong> lines: one in the customers, two orders, one invoice, one visit in October."],learnHtml:"Everybody may ask a company what it knows about him, and normally it has one month for the answer. A company that does not know where its data is has a problem now. You have cleaned up, so it takes you a minute. A search by name does not find everything: the newsletter list knows him only by his mail address. In a real request, search for the address, too.",answer:{v:"5"},titleHtml:"Tom Ellis asks what we know about him. How many lines below <code>~/share</code> contain his name?",detailHtml:"After you have deleted the old visits"},{id:"answer",title:"Now answer his mail in the **Mailbox**",type:"simulated_state",condition:"mail.ellis.reply == right",see:{t:"The GDPR in outline",id:"s-the-gdpr-in-outline"},near:[{k:"if",cond:"mail.ellis.reply == all",html:"Also the invoices? The tax office will ask for them. And what about his containers on Friday? Press <code>Reset</code> to try it again."},{k:"if",cond:"mail.ellis.reply == no",html:"His data does not belong to you. He has a right to this answer. Press <code>Reset</code> to try it again."}],hints:["Look at the rules in <code>~/rules/retention.txt</code>. What does it say about invoices?","The newsletter and the old visits can go. The invoices must stay, because a law demands it.","<code>Here is what we have, and what we delete</code>"],learnHtml:"He wants everything to be deleted. And he wants his containers on the ship on Friday. Both together do not work, and he probably does not know that. Go through the kinds of data: what must you keep, what do you need, and what can go?",answer:{steps:["<code>Here is what we have, and what we delete</code>"]},titleHtml:"Now answer his mail in the <strong>Mailbox</strong>"},{id:"clock",title:"Read the mail about the laptop of Jason. When do the 72 hours end?",detail:"They begin when the company becomes aware of it",type:"answer_submitted",prompt:"2026-11-.. hh:mm",accept:["2026-11-19 14:20","/^(thu(rsday)?,? )?(19 nov(ember)?|nov(ember)? 19)( 2026)?,? (at )?14:20$/","/^2026-11-19[t ,]+14:20/"],see:{t:"72 hours",id:"s-72-hours"},near:[{k:"ans",v:"2026-11-16 18:30",html:"This would be three days after the loss. But the clock begins when the company becomes aware of it."},{k:"ans",v:"2026-11-19 09:15",html:"On Monday morning Jason still thought that it was in the office. When was it clear?"},{k:"ans",v:"2026-11-20 08:30",html:"On Tuesday the railway only confirmed it. The company knew it before."}],hints:["It counts when Jason told Martin: Monday, 16 November, 14:20.","72 hours are exactly three days, so the end is at the same time of the day.","They end on <strong>2026-11-19 14:20</strong>, a Thursday."],learnHtml:"In Martin&#39;s mail there are four times. The laptop was lost on Friday. On Monday morning Jason had a bad feeling. But when did the <strong>company</strong> know that it is really gone? From this moment on the clock runs, day and night.",answer:{v:"2026-11-19 14:20"},titleHtml:"Read the mail about the laptop of Jason. When do the 72 hours end?",detailHtml:"They begin when the company becomes aware of it"},{id:"breaches",title:"Three breaches wait in **Questions of the week**. Decide for each: who has to know?",type:"simulated_state",condition:"case.lap == ok && case.web == ok && case.med == ok",see:{t:"72 hours",id:"s-72-hours"},near:[{k:"if",cond:"case.lap == ok && case.web == ok",html:"Two are right. Put yourself in the place of Dylan."},{k:"if",cond:"case.lap.d ~ /authority/",html:"The disk is encrypted, and there is a backup. What could happen to anybody?"}],hints:["The first laptop: can anybody read what is on it?","The list: false mails are possible, but the addresses are nearly public. The sick notes: 54 people know something very private.","Laptop: <code>Only write it down in our own list</code>. List: <code>Tell the authority within 72 hours</code>. Sick notes: <code>Tell the authority within 72 hours, and also the people</code>."],learnHtml:"Not every breach has to be reported, and not every one may stay a secret. The question is always the same: what can happen to the <strong>people</strong> in the data? Unlikely, possible, or high: that decides who must be told.",answer:{steps:["Laptop: <code>Only write it down in our own list</code>.","List: <code>Tell the authority within 72 hours</code>.","Sick notes: <code>Tell the authority within 72 hours, and also the people</code>."]},titleHtml:"Three breaches wait in <strong>Questions of the week</strong>. Decide for each: who has to know?"},{id:"notice",title:"Mary needs a text for the authority. Choose it in the **Mailbox**",type:"simulated_state",condition:"mail.notice.reply == good",see:{t:"72 hours",id:"s-72-hours"},near:[{k:"if",cond:"mail.notice.reply == later",html:"In December the 72 hours are long over. You may send the details later, but not the first message. Press <code>Reset</code> to try it again."},{k:"if",cond:"mail.notice.reply == small",html:"Names and bank accounts of fourteen people, not encrypted. The authority will ask why you thought that this is small. Press <code>Reset</code> to try it again."}],hints:["&quot;Later&quot; is wrong, because the clock runs. &quot;Small&quot; is wrong, because fourteen bank accounts are not small.","A good notice says what happened, which data, how many people, what could follow, what you have done, and whom to ask.","<code>What we know now, and the rest will follow</code>"],learnHtml:"The authority does not expect a novel, and also no perfect investigation. It wants to know in time what happened, whom it concerns, and what you do about it. Compare the three drafts with the list in the lesson.",answer:{steps:["<code>What we know now, and the rest will follow</code>"]},titleHtml:"Mary needs a text for the authority. Choose it in the <strong>Mailbox</strong>"}],flags:[],quiz:[{id:"q1",prompt:"Which of these is personal data?",options:["The number plate of a car","The height of a crane","The opening hours of a shop","The average weight of all containers"],correct:0,explanation:"Everything that leads to a person, directly or with a second list, is personal data. A number plate leads to its owner.",promptHtml:"Which of these is personal data?",optionsHtml:["The number plate of a car","The height of a crane","The opening hours of a shop","The average weight of all containers"],explHtml:"Everything that leads to a person, directly or with a second list, is personal data. A number plate leads to its owner."},{id:"q2",prompt:"When do the 72 hours of the GDPR begin?",options:["When the attack began","On the next working day","When the company becomes aware of the breach","When the investigation is finished and everything about the breach is known"],correct:2,explanation:"And weekends count as well. If you do not know everything yet, you send what you have, and the rest later.",promptHtml:"When do the 72 hours of the GDPR begin?",optionsHtml:["When the attack began","On the next working day","When the company becomes aware of the breach","When the investigation is finished and everything about the breach is known"],explHtml:"And weekends count as well. If you do not know everything yet, you send what you have, and the rest later."},{id:"q3",prompt:"What does pseudonymised mean?",options:["Everything is encrypted with a very long key that nobody knows, not even the owner","The data was deleted","Names are replaced by a code, and a separate list can bring them back","The data is public"],correct:2,explanation:"It lowers the risk, but it is still personal data. Only when nobody can find the person any more is it called anonymous.",promptHtml:"What does pseudonymised mean?",optionsHtml:["Everything is encrypted with a very long key that nobody knows, not even the owner","The data was deleted","Names are replaced by a code, and a separate list can bring them back","The data is public"],explHtml:"It lowers the risk, but it is still personal data. Only when nobody can find the person any more is it called anonymous."},{id:"q4",prompt:"A customer asks you to delete everything. You have invoices that the tax law orders you to keep. What do you do?",options:["Ask him for money first","Refuse everything, because one part must be kept","Delete all of it, because the customer is always right","Delete the rest, keep the invoices, and explain why"],correct:3,explanation:"The right to be forgotten has limits. A legal duty to keep something is one of them. But for all other data the wish counts.",promptHtml:"A customer asks you to delete everything. You have invoices that the tax law orders you to keep. What do you do?",optionsHtml:["Ask him for money first","Refuse everything, because one part must be kept","Delete all of it, because the customer is always right","Delete the rest, keep the invoices, and explain why"],explHtml:"The right to be forgotten has limits. A legal duty to keep something is one of them. But for all other data the wish counts."},{id:"q5",prompt:"Security and privacy: what is the difference?",options:["Security is a law, privacy is a wish","Privacy is only for private people, and security is only for companies with more than 250 employees","There is none, both words mean encryption","Security protects data from strangers, privacy also asks whether we may have it at all"],correct:3,explanation:"You can protect a list perfectly and still not be allowed to have it. Without security there is no privacy, but security alone is not enough.",promptHtml:"Security and privacy: what is the difference?",optionsHtml:["Security is a law, privacy is a wish","Privacy is only for private people, and security is only for companies with more than 250 employees","There is none, both words mean encryption","Security protects data from strangers, privacy also asks whether we may have it at all"],explHtml:"You can protect a list perfectly and still not be allowed to have it. Without security there is no privacy, but security alone is not enough."}],groups:[{title:"Where are the people?",checks:["count","classes","special","close"]},{title:"Keep less",checks:["principles","old","less"]},{title:"What do you know about me?",checks:["request","answer"]},{title:"The clock",checks:["clock","breaches","notice"]}],walk:`<ol>
<li><code>grep -rlE &#39;[a-z.]+@[a-z.-]+&#39; ~/share | wc -l</code>: three files.</li>
<li>Price list: Public. Berths: Internal. Customers and visitor book: Confidential. Sick notes and bank accounts: Restricted.</li>
<li>Health data is in <code>sick-notes.csv</code>.</li>
<li><code>chmod 600 ~/share/sick-notes.csv</code></li>
<li>Advertising: purpose limitation. Form: data minimisation. Applications: storage limitation.</li>
<li><code>find ~/share/visitors -name &#39;*.csv&#39; -mtime +90 -delete</code></li>
<li><code>cut -d, -f1,4,5 ~/share/orders.csv &gt; ~/stats.csv</code></li>
<li><code>grep -ri &#39;tom ellis&#39; ~/share | wc -l</code>: 5 lines.</li>
<li>Mailbox: <code>Here is what we have, and what we delete</code>.</li>
<li>Aware on Monday, 16 November, 14:20. The 72 hours end on 2026-11-19 at 14:20.</li>
<li>Encrypted laptop: only our own list. Open list: the authority. Sick notes: the authority and the people.</li>
<li>Mailbox, Mary: <code>What we know now, and the rest will follow</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What personal data is, and how to sort data into classes</li>
<li>The main ideas of the GDPR in plain words</li>
<li>To keep less, and for a shorter time</li>
<li>What has to happen in the 72 hours after a breach</li>
</ul>
<p>This lesson explains ideas for beginners. It is <strong>no legal advice</strong>. Laws differ between countries and they change. In a real case, ask somebody who does this for a living.</p>
<h2 id="s-personal-data">Personal data</h2>
<p><strong>Personal data</strong> is everything that belongs to a person who can be identified, directly or in a roundabout way. A name, a mail address, a photo, a number plate, a place, an IP address together with a time. It does not have to be secret.</p>
<p>Some kinds are protected more strictly, because they can hurt people very much: health, religion, political opinion, origin, sexual orientation, trade union membership, and genetic or biometric data. The GDPR calls them <strong>special categories</strong>.</p>
<p>Two words that people confuse:</p>
<ul>
<li><strong>Pseudonymised</strong>: names are replaced by codes, and a separate list can bring them back. It is still personal data.</li>
<li><strong>Anonymous</strong>: nobody can find the person any more. This is harder than it sounds. Birthday, sex and postcode together are often enough to find somebody.</li>
</ul>
<h2 id="s-classes-of-data">Classes of data</h2>
<p>You cannot protect everything with the same effort. So a company sorts its data into a few classes, and writes down for each of them what it demands.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Class</th>
<th>Meaning at Harbourline</th>
<th>What we do</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Public</strong></td>
<td>Everybody may read it</td>
<td>Only take care that it is correct</td>
</tr>
<tr>
<td><strong>Internal</strong></td>
<td>For all who work here</td>
<td>Not on the website, no open links</td>
</tr>
<tr>
<td><strong>Confidential</strong></td>
<td>For those who need it. People or business secrets are in it</td>
<td>Rights, encryption on laptops, no copies at home</td>
</tr>
<tr>
<td><strong>Restricted</strong></td>
<td>For a few named people. Great harm if it gets out</td>
<td>Like confidential, and in addition a list of who opened it</td>
</tr>
</tbody></table></div>
<p>Other companies have other names. Three or four classes are enough, with ten of them nobody can remember which is which. To find out where personal data is, ask people, and search:</p>
<pre><code>grep -rlE &#39;[a-z.]+@[a-z.-]+&#39; ~/share        names of files with mail addresses
grep -ril &#39;tom ellis&#39; ~/share               files about one person
grep -ri &#39;tom ellis&#39; ~/share | wc -l        how many lines
</code></pre>
<h2 id="s-the-gdpr-in-outline">The GDPR in outline</h2>
<p>The <strong>General Data Protection Regulation</strong> is a law of the European Union, and it counts since 25 May 2018. It counts for companies in the EU, and also for companies elsewhere who offer things to people in the EU. The United Kingdom has its own version, the UK GDPR, together with the Data Protection Act 2018.</p>
<p><strong>Principles</strong> (article 5):</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Principle</th>
<th>In plain words</th>
</tr>
</thead>
<tbody><tr>
<td>Lawfulness, fairness, transparency</td>
<td>You have a legal reason, and you say openly what you do</td>
</tr>
<tr>
<td>Purpose limitation</td>
<td>Only for the reason for which you collected it</td>
</tr>
<tr>
<td>Data minimisation</td>
<td>Only what you need</td>
</tr>
<tr>
<td>Accuracy</td>
<td>It must be correct</td>
</tr>
<tr>
<td>Storage limitation</td>
<td>Not longer than needed</td>
</tr>
<tr>
<td>Integrity and confidentiality</td>
<td>It must be protected</td>
</tr>
<tr>
<td>Accountability</td>
<td>You can show that you do all this</td>
</tr>
</tbody></table></div>
<p><strong>A legal reason</strong> is always necessary. There are six (article 6): consent, a contract, a legal duty, vital interests, a public task, or legitimate interests. &quot;We might need it one day&quot; is not among them.</p>
<p><strong>Rights of the people</strong>: to know what you have about them (access), to have it corrected, to have it deleted, to take it with them, to object. A company normally has one month for the answer. The right to deletion has limits: what a law orders you to keep, you keep.</p>
<p><strong>Two roles</strong>: the <strong>controller</strong> decides why and how data is used. The <strong>processor</strong> works with it on his behalf, such as a cloud provider.</p>
<p>The largest fines go up to 20 million euros, or 4 per cent of the yearly turnover worldwide, whichever is higher.</p>
<h2 id="s-keep-less">Keep less</h2>
<p>The cheapest protection is not to have the data.</p>
<ul>
<li><strong>Do not ask for it.</strong> A form for visitors needs no birthday.</li>
<li><strong>Delete it in time.</strong> Write down for each kind how long you need it, and let a program do the rest.</li>
<li><strong>Give away less.</strong> If somebody needs numbers, give him numbers and no names.</li>
</ul>
<pre><code>find ~/share/visitors -name &#39;*.csv&#39; -mtime +90            show files older than 90 days
find ~/share/visitors -name &#39;*.csv&#39; -mtime +90 -delete    delete them
cut -d, -f1,4,5 orders.csv &gt; ~/stats.csv                  keep only columns 1, 4 and 5
</code></pre>
<p>Always look first and delete afterwards. And remember that copies are also in backups and in mailboxes.</p>
<h2 id="s-72-hours">72 hours</h2>
<p>A <strong>personal data breach</strong> is more than theft. It is a breach of security after which personal data is lost, changed, or seen by somebody who should not see it. A mail to the wrong person is one.</p>
<p>Under the GDPR (articles 33 and 34) there are three steps:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Risk for the people</th>
<th>What to do</th>
</tr>
</thead>
<tbody><tr>
<td>Unlikely</td>
<td>Write it down in your own list, with the reason</td>
</tr>
<tr>
<td>A risk</td>
<td>Tell the data protection authority, without undue delay, and where possible <strong>within 72 hours</strong></td>
</tr>
<tr>
<td>A high risk</td>
<td>Tell the authority, <strong>and</strong> the people, without undue delay and in clear words</td>
</tr>
</tbody></table></div>
<p>The clock begins when the company <strong>becomes aware</strong> of the breach, not when the breach happened. Nights and weekends count. If it takes longer, you must explain why.</p>
<p>What the notice says: what happened, which data and about how many people, what could follow from it, what you have done, and whom one can ask. If something is missing, send what you know and the rest later.</p>
<p>72 hours are exactly three days: aware on Monday at 09:00 means Thursday at 09:00.</p>
<p>The EU has been talking since the end of 2025 about changing this (96 hours, and only for a high risk). While this lesson was written, in December 2026, it was only a proposal. Always look up what counts today.</p>
<h2 id="s-other-laws-in-one-line-each">Other laws in one line each</h2>
<ul>
<li><strong>USA</strong>: no single law for everything. Among others HIPAA for health data, and state laws such as the CCPA in California.</li>
<li><strong>Brazil</strong>: LGPD. <strong>India</strong>: Digital Personal Data Protection Act, 2023. Both have similar basic ideas.</li>
<li><strong>NIS2</strong> in the EU is about the security of important companies, with short times for reporting incidents.</li>
<li><strong>PCI DSS</strong> is not a law. It is a set of rules from the card companies for everybody who handles card data.</li>
</ul>
<p>A later module goes deeper into standards and compliance.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://gdpr-info.eu/art-33-gdpr/" target="_blank" rel="noopener noreferrer">The text of the GDPR, article 33</a></li>
<li><a href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/" target="_blank" rel="noopener noreferrer">ICO: UK GDPR guidance and resources</a></li>
<li><a href="https://www.nist.gov/privacy-framework" target="_blank" rel="noopener noreferrer">NIST Privacy Framework</a></li>
</ul>
`,module:"19-security-concepts"},{schema_version:1,id:"12-case-file",title:"Case file: the Friday payment",summary:"18,400 pounds went to a stranger, and nobody broke anything. Follow the traces back for two weeks, stop what can still be stopped, decide who must know about it, and make sure that it does not work a second time.",track:"core",difficulty:"intermediate",estimated_minutes:70,tags:["business email compromise","incident","logs","evidence","breach notification","controls","security culture","capstone"],objectives:["Rebuild an attack from several logs","Act in the right order while the clock is running","Decide about reporting a breach","Choose controls that would have stopped the same attack"],standards:{nist:["SP 800-61r3","SP 800-30r1"],mitre_attack:["T1566.002","T1078","T1114.003","T1530","T1657"],cis:["Control 6","Control 14","Control 17"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["risk"],apps:["mailbox","terminal","incident","dossier","board","report","files","guide"],open:["mailbox"],banner:!1,notify:{title:"Wednesday, 09:14",body:"Mary: Keller Ropes called at ten to nine. They are still waiting for their 18,400 pounds. Grace says that she paid it yesterday. Something is very wrong. The mails of both sides are in your mailbox, and the logs are in the folder case.",icon:"report"},files:[{path:"/home/learner/case/README",age:0,content:`signin.log         sign-ins to the mail server, November
mail-rules.txt     rules in the mailboxes of all colleagues
portal-audit.log   what was done in the customer portal
payment.txt        the payment, from the bank

Normal addresses: the office is 10.20.4.0/24. Paige at home: 192.0.2.52
`},{path:"/home/learner/case/signin.log",age:0,content:`2026-11-02 06:23:30 user=grace from=10.20.4.58 result=ok
2026-11-02 06:42:39 user=tyler from=10.20.4.66 result=ok
2026-11-02 07:32:43 user=owen from=10.20.4.71 result=ok
2026-11-02 09:03:36 user=martin from=10.20.4.21 result=ok
2026-11-02 10:42:33 user=paige from=10.20.4.52 result=ok
2026-11-02 11:09:24 user=grace from=10.20.4.58 result=ok
2026-11-02 13:23:10 user=mary from=10.20.4.55 result=ok
2026-11-02 15:14:35 user=tyler from=10.20.4.66 result=ok
2026-11-02 16:51:29 user=lily from=10.20.4.31 result=ok
2026-11-03 06:35:10 user=mary from=10.20.4.55 result=ok
2026-11-03 06:58:03 user=grace from=10.20.4.58 result=ok
2026-11-03 07:25:38 user=martin from=10.20.4.21 result=ok
2026-11-03 08:44:56 user=mary from=10.20.4.55 result=ok
2026-11-03 11:56:39 user=tyler from=10.20.4.66 result=ok
2026-11-03 12:08:34 user=tyler from=10.20.4.66 result=ok
2026-11-03 12:28:07 user=lily from=10.20.4.31 result=ok
2026-11-03 12:42:38 user=martin from=10.20.4.21 result=ok
2026-11-03 13:38:24 user=owen from=10.20.4.71 result=ok
2026-11-03 14:14:05 user=lily from=10.20.4.31 result=ok
2026-11-03 16:25:51 user=paige from=10.20.4.52 result=ok
2026-11-03 23:02:11 user=martin from=203.0.113.77 result=wrong password
2026-11-03 23:02:15 user=paige from=203.0.113.77 result=wrong password
2026-11-03 23:02:19 user=mary from=203.0.113.77 result=wrong password
2026-11-04 06:41:46 user=paige from=10.20.4.52 result=ok
2026-11-04 07:12:50 user=paige from=10.20.4.52 result=ok
2026-11-04 08:01:24 user=mary from=10.20.4.55 result=ok
2026-11-04 09:43:27 user=martin from=10.20.4.21 result=ok
2026-11-04 10:15:21 user=lily from=10.20.4.31 result=ok
2026-11-04 10:22:23 user=grace from=10.20.4.58 result=ok
2026-11-04 11:32:36 user=tyler from=10.20.4.66 result=ok
2026-11-04 12:02:33 user=mary from=10.20.4.55 result=ok
2026-11-04 12:13:49 user=owen from=10.20.4.71 result=ok
2026-11-04 12:43:19 user=grace from=10.20.4.58 result=ok
2026-11-04 20:48:06 user=paige from=192.0.2.52 result=ok
2026-11-04 22:17:08 user=paige from=198.51.100.61 result=ok
2026-11-05 06:32:29 user=lily from=10.20.4.31 result=ok
2026-11-05 09:10:29 user=mary from=10.20.4.55 result=ok
2026-11-05 09:11:04 user=paige from=10.20.4.52 result=ok
2026-11-05 09:58:38 user=martin from=10.20.4.21 result=ok
2026-11-05 10:02:27 user=paige from=10.20.4.52 result=ok
2026-11-05 10:58:49 user=owen from=10.20.4.71 result=ok
2026-11-05 11:11:12 user=martin from=10.20.4.21 result=ok
2026-11-05 11:13:21 user=lily from=10.20.4.31 result=ok
2026-11-05 13:22:38 user=grace from=10.20.4.58 result=ok
2026-11-05 13:30:44 user=tyler from=10.20.4.66 result=ok
2026-11-05 22:36:40 user=paige from=198.51.100.61 result=ok
2026-11-06 07:14:50 user=mary from=10.20.4.55 result=ok
2026-11-06 07:23:34 user=lily from=10.20.4.31 result=ok
2026-11-06 08:15:50 user=paige from=10.20.4.52 result=ok
2026-11-06 08:28:18 user=owen from=10.20.4.71 result=ok
2026-11-06 13:57:47 user=owen from=10.20.4.71 result=ok
2026-11-06 14:02:15 user=grace from=10.20.4.58 result=ok
2026-11-06 14:09:01 user=lily from=10.20.4.31 result=ok
2026-11-06 14:32:30 user=mary from=10.20.4.55 result=ok
2026-11-06 16:22:16 user=martin from=10.20.4.21 result=ok
2026-11-06 16:53:17 user=tyler from=10.20.4.66 result=ok
2026-11-09 06:17:21 user=paige from=10.20.4.52 result=ok
2026-11-09 06:44:01 user=lily from=10.20.4.31 result=ok
2026-11-09 08:15:12 user=mary from=10.20.4.55 result=ok
2026-11-09 09:46:18 user=grace from=10.20.4.58 result=ok
2026-11-09 10:01:43 user=lily from=10.20.4.31 result=ok
2026-11-09 10:48:02 user=owen from=10.20.4.71 result=ok
2026-11-09 13:03:35 user=martin from=10.20.4.21 result=ok
2026-11-09 14:40:44 user=paige from=10.20.4.52 result=ok
2026-11-09 14:56:17 user=tyler from=10.20.4.66 result=ok
2026-11-09 15:46:58 user=owen from=10.20.4.71 result=ok
2026-11-09 20:36:27 user=paige from=192.0.2.52 result=ok
2026-11-10 06:57:04 user=tyler from=10.20.4.66 result=ok
2026-11-10 07:45:22 user=martin from=10.20.4.21 result=ok
2026-11-10 07:57:25 user=paige from=10.20.4.52 result=ok
2026-11-10 08:57:01 user=tyler from=10.20.4.66 result=ok
2026-11-10 09:37:35 user=paige from=10.20.4.52 result=ok
2026-11-10 10:17:59 user=owen from=10.20.4.71 result=ok
2026-11-10 11:40:47 user=grace from=10.20.4.58 result=ok
2026-11-10 14:12:50 user=mary from=10.20.4.55 result=ok
2026-11-10 15:10:01 user=lily from=10.20.4.31 result=ok
2026-11-10 23:10:02 user=paige from=198.51.100.61 result=ok
2026-11-11 07:26:22 user=lily from=10.20.4.31 result=ok
2026-11-11 07:43:21 user=tyler from=10.20.4.66 result=ok
2026-11-11 10:44:11 user=martin from=10.20.4.21 result=ok
2026-11-11 12:23:11 user=owen from=10.20.4.71 result=ok
2026-11-11 12:37:15 user=lily from=10.20.4.31 result=ok
2026-11-11 14:38:44 user=grace from=10.20.4.58 result=ok
2026-11-11 15:39:07 user=paige from=10.20.4.52 result=ok
2026-11-11 16:05:46 user=mary from=10.20.4.55 result=ok
2026-11-11 16:34:31 user=paige from=10.20.4.52 result=ok
2026-11-11 16:40:59 user=owen from=10.20.4.71 result=ok
2026-11-11 21:48:31 user=paige from=198.51.100.61 result=ok
2026-11-12 09:00:23 user=tyler from=10.20.4.66 result=ok
2026-11-12 09:31:39 user=paige from=10.20.4.52 result=ok
2026-11-12 09:56:20 user=lily from=10.20.4.31 result=ok
2026-11-12 10:54:12 user=mary from=10.20.4.55 result=ok
2026-11-12 11:10:32 user=owen from=10.20.4.71 result=ok
2026-11-12 12:18:14 user=martin from=10.20.4.21 result=ok
2026-11-12 13:11:03 user=grace from=10.20.4.58 result=ok
2026-11-12 13:24:38 user=owen from=10.20.4.71 result=ok
2026-11-12 14:58:09 user=martin from=10.20.4.21 result=ok
2026-11-12 15:21:29 user=lily from=10.20.4.31 result=ok
2026-11-13 06:06:35 user=tyler from=10.20.4.66 result=ok
2026-11-13 06:20:49 user=mary from=10.20.4.55 result=ok
2026-11-13 06:53:49 user=paige from=10.20.4.52 result=ok
2026-11-13 08:30:14 user=owen from=10.20.4.71 result=ok
2026-11-13 09:29:29 user=paige from=10.20.4.52 result=ok
2026-11-13 11:40:19 user=martin from=10.20.4.21 result=ok
2026-11-13 12:34:44 user=grace from=10.20.4.58 result=ok
2026-11-13 14:43:28 user=lily from=10.20.4.31 result=ok
2026-11-13 15:43:19 user=tyler from=10.20.4.66 result=ok
2026-11-13 20:44:08 user=paige from=192.0.2.52 result=ok
2026-11-16 10:26:59 user=grace from=10.20.4.58 result=ok
2026-11-16 10:41:02 user=tyler from=10.20.4.66 result=ok
2026-11-16 12:25:52 user=owen from=10.20.4.71 result=ok
2026-11-16 12:26:27 user=mary from=10.20.4.55 result=ok
2026-11-16 12:49:24 user=martin from=10.20.4.21 result=ok
2026-11-16 13:02:27 user=paige from=10.20.4.52 result=ok
2026-11-16 15:18:24 user=lily from=10.20.4.31 result=ok
2026-11-16 15:20:09 user=lily from=10.20.4.31 result=ok
2026-11-16 15:50:50 user=mary from=10.20.4.55 result=ok
2026-11-16 16:16:21 user=martin from=10.20.4.21 result=ok
2026-11-16 20:21:10 user=paige from=192.0.2.52 result=ok
2026-11-16 22:20:09 user=paige from=198.51.100.61 result=ok
2026-11-17 06:55:53 user=grace from=10.20.4.58 result=ok
2026-11-17 08:12:10 user=martin from=10.20.4.21 result=ok
2026-11-17 09:47:56 user=tyler from=10.20.4.66 result=ok
2026-11-17 10:07:17 user=paige from=10.20.4.52 result=ok
2026-11-17 10:49:08 user=lily from=10.20.4.31 result=ok
2026-11-17 10:59:12 user=owen from=10.20.4.71 result=ok
2026-11-17 11:47:58 user=lily from=10.20.4.31 result=ok
2026-11-17 14:19:02 user=mary from=10.20.4.55 result=ok
2026-11-17 16:55:47 user=grace from=10.20.4.58 result=ok
2026-11-17 22:05:57 user=paige from=198.51.100.61 result=ok
2026-11-18 07:06:33 user=tyler from=10.20.4.66 result=ok
2026-11-18 07:22:40 user=owen from=10.20.4.71 result=ok
2026-11-18 07:34:55 user=paige from=10.20.4.52 result=ok
2026-11-18 08:08:51 user=mary from=10.20.4.55 result=ok
2026-11-18 08:31:34 user=lily from=10.20.4.31 result=ok
2026-11-18 08:31:40 user=martin from=10.20.4.21 result=ok
2026-11-18 08:58:06 user=grace from=10.20.4.58 result=ok
`},{path:"/home/learner/case/mail-rules.txt",age:0,content:`owner   made              if                      then
lily    2024-02-11 09:12  from=tax-office         move to folder Tax
martin  2025-06-30 16:40  subject=backup ok       move to folder Backup
paige   2023-01-19 10:05  from=harbour-authority  mark as important
paige   2026-11-04 22:19  subject=invoice         copy to box.archive77@freemail.example
tyler   2026-03-02 08:15  from=news               move to folder News
`},{path:"/home/learner/case/portal-audit.log",age:0,content:`2026-11-02 07:07:43 user=paige from=10.20.4.52 action=change file=booking-7289
2026-11-02 11:24:43 user=paige from=10.20.4.52 action=open file=booking-7246
2026-11-02 12:44:18 user=paige from=10.20.4.52 action=open file=booking-7042
2026-11-03 09:53:14 user=paige from=10.20.4.52 action=open file=booking-7270
2026-11-03 10:37:11 user=tyler from=10.20.4.66 action=open file=booking-7380
2026-11-03 13:32:31 user=tyler from=10.20.4.66 action=open file=booking-7307
2026-11-03 16:40:31 user=tyler from=10.20.4.66 action=open file=booking-7185
2026-11-04 12:44:06 user=paige from=10.20.4.52 action=change file=booking-7218
2026-11-04 15:26:36 user=tyler from=10.20.4.66 action=open file=booking-7091
2026-11-05 22:38:02 user=paige from=198.51.100.61 action=open file=customers
2026-11-05 22:40:19 user=paige from=198.51.100.61 action=export file=customers-2026.csv rows=3100
2026-11-05 22:41:07 user=paige from=198.51.100.61 action=open file=booking-7211
2026-11-06 09:59:30 user=paige from=10.20.4.52 action=open file=booking-7225
2026-11-06 10:12:12 user=paige from=10.20.4.52 action=open file=booking-7326
2026-11-06 12:50:12 user=tyler from=10.20.4.66 action=open file=booking-7106
2026-11-06 13:33:05 user=tyler from=10.20.4.66 action=change file=booking-7346
2026-11-06 13:53:03 user=paige from=10.20.4.52 action=open file=booking-7025
2026-11-06 16:08:53 user=tyler from=10.20.4.66 action=change file=booking-7341
2026-11-09 08:04:34 user=paige from=10.20.4.52 action=change file=booking-7232
2026-11-09 10:06:27 user=paige from=10.20.4.52 action=open file=booking-7028
2026-11-09 10:14:20 user=paige from=10.20.4.52 action=export file=berths-week-46.csv rows=28
2026-11-09 12:09:19 user=paige from=10.20.4.52 action=open file=booking-7248
2026-11-09 12:22:58 user=paige from=10.20.4.52 action=open file=booking-7257
2026-11-09 12:39:22 user=tyler from=10.20.4.66 action=open file=booking-7151
2026-11-09 13:02:33 user=paige from=10.20.4.52 action=open file=booking-7331
2026-11-10 07:21:50 user=paige from=10.20.4.52 action=open file=booking-7270
2026-11-10 15:01:45 user=paige from=10.20.4.52 action=open file=booking-7010
2026-11-11 11:10:50 user=paige from=10.20.4.52 action=open file=booking-7117
2026-11-11 11:16:21 user=tyler from=10.20.4.66 action=open file=booking-7052
2026-11-11 12:17:45 user=paige from=10.20.4.52 action=open file=booking-7122
2026-11-11 12:52:25 user=paige from=10.20.4.52 action=open file=booking-7173
2026-11-11 14:39:33 user=paige from=10.20.4.52 action=open file=booking-7290
2026-11-11 15:19:15 user=paige from=10.20.4.52 action=open file=booking-7107
2026-11-12 10:16:02 user=paige from=10.20.4.52 action=change file=booking-7279
2026-11-12 10:25:05 user=paige from=10.20.4.52 action=change file=booking-7310
2026-11-12 12:04:14 user=tyler from=10.20.4.66 action=open file=booking-7197
2026-11-12 13:34:00 user=tyler from=10.20.4.66 action=change file=booking-7190
2026-11-12 15:06:55 user=paige from=10.20.4.52 action=open file=booking-7083
2026-11-12 16:23:48 user=paige from=10.20.4.52 action=open file=booking-7066
2026-11-12 16:39:36 user=paige from=10.20.4.52 action=open file=booking-7193
2026-11-13 07:37:14 user=tyler from=10.20.4.66 action=change file=booking-7243
2026-11-13 08:11:39 user=paige from=10.20.4.52 action=open file=booking-7104
2026-11-13 11:00:12 user=paige from=10.20.4.52 action=open file=booking-7063
2026-11-13 12:22:25 user=tyler from=10.20.4.66 action=open file=booking-7069
2026-11-13 14:21:12 user=paige from=10.20.4.52 action=change file=booking-7325
2026-11-13 14:32:42 user=tyler from=10.20.4.66 action=change file=booking-7366
2026-11-16 07:07:51 user=paige from=10.20.4.52 action=open file=booking-7032
2026-11-16 11:19:14 user=tyler from=10.20.4.66 action=open file=booking-7208
2026-11-16 13:19:01 user=paige from=10.20.4.52 action=open file=booking-7196
2026-11-16 14:48:21 user=paige from=10.20.4.52 action=open file=booking-7332
`},{path:"/home/learner/case/payment.txt",age:0,content:`Harbour Bank, payment 88213

from      Harbourline
to        account 0091 2277, Bank of the Bay
name      Keller Ropes Ltd
amount    18,400.00 pounds
ordered   2026-11-17 15:40, Grace Holt
state     on its way. It arrives on 2026-11-18 at about 10:00
`}],risk:{mail:{external:!0,export:!0,messages:[{id:"locked",name:"Harbourline Mail",to:"paige.riley@harbourline.lab",addr:"no-reply@harbourline-mail.example",ip:"198.51.100.61",host:"out.harbourline-mail.example",date:"Wed 04 Nov 2026 21:51",subject:"Your mailbox will be locked tonight",bad:!0,why:"The domain harbourline-mail.example does not belong to us. This is where it began.",body:`Dear Paige Riley,

we have changed our mail system. Please sign in once until midnight, or your mailbox will be locked.

[mail.harbourline.lab](https://mail.harbourline-mail.example/login)

Harbourline Mail`},{id:"real",name:"Helen Stone",to:"grace.holt@harbourline.lab, paige.riley@harbourline.lab",addr:"helen@keller-ropes.example",ip:"192.0.2.88",date:"Tue 10 Nov 2026 11:02",subject:"Invoice 5521, rope for crane 2",why:"This one is genuine. The domain is the one that we know, and the bank account is the old one.",body:`Hello Grace, hello Paige,

the rope for crane 2 is ready. Here is invoice 5521: **18,400 pounds**, due on Friday, 20 November.

Our bank account is the same as always: account 4410 0932, Harbour Bank.

Best regards
Helen`},{id:"fake",name:"Helen Stone",to:"grace.holt@harbourline.lab",addr:"helen@kelier-ropes.example",ip:"198.51.100.61",host:"mail.kelier-ropes.example",date:"Thu 12 Nov 2026 07:30",subject:"Re: Invoice 5521, rope for crane 2",bad:!0,why:"kelier is not keller. Somebody has read the real mail, and bought a domain with one other letter.",body:`Hello Grace,

a short correction: our bank has changed this week. Please pay invoice 5521 to the new account:

**account 0091 2277, Bank of the Bay**

It would help us very much if you could do it by Tuesday. Then the rope goes out on the same day.

Best regards
Helen

> Hello Grace, hello Paige,
> the rope for crane 2 is ready. Here is invoice 5521: 18,400 pounds`},{id:"grace",name:"Grace Holt",addr:"grace.holt@harbourline.lab",date:"Wed 18 Nov 2026 09:02",subject:"It was me",why:"This is really Grace.",body:`Hello,

I paid it, yesterday at 15:40. The mail came as an answer to a conversation that I knew. I did not look at the address.

I told Mary at once when Keller Ropes called. I will write my notice this evening.

Grace`},{id:"mary",name:"Mary Oakley",addr:"mary.oakley@harbourline.lab",date:"Wed 18 Nov 2026 09:10",subject:"What do you need?",why:"This is really Mary.",body:`Tell me what you need. I have called the real Helen on the number in our files. She does not know anything about a new bank.

There are 3,000 pounds left in the budget of this year.

Mary`}],sites:{"https://mail.harbourline-mail.example/login":{title:"Sign in to your mailbox",text:"Please sign in with your normal password.",form:["User name","Password"],bad:!0,after:"This is what happened to Paige on 4 November. 26 minutes later, a stranger signed in with her password."}}},incident:{start:"2026-11-18 09:15",first:"Mary: Keller Ropes did not get any money. The bank says that it arrives at about 10:00, at another account.",hosts:[{id:"money",name:"18,400 pounds",about:"Payment 88213",state:"infected",words:{infected:"on its way to the thief",clean:"stopped",encrypted:"gone"}},{id:"paige",name:"Mailbox of Paige",about:"Customer service",state:"infected",words:{infected:"a stranger reads it",isolated:"locked, but the rule is still there",clean:"clean",wiped:"clean, rule deleted"}},{id:"portal",name:"Customer portal",about:"Account of Paige",state:"infected",words:{infected:"open for the stranger",isolated:"account locked"}}],evidence:[{id:"box",name:"Mailbox of Paige as it is now",lost:"The rule is deleted, and nobody has saved it. How will you prove now that somebody else read these mails?"}],phases:[{id:"look",title:"Find out"},{id:"stop",title:"Contain"},{id:"save",title:"Secure the evidence"},{id:"tell",title:"Talk"},{id:"clean",title:"Remove"},{id:"learn",title:"Afterwards"}],actions:[{id:"ask",phase:"look",label:"Ask Grace and Paige what happened",about:"Friendly",mins:10,say:"Paige remembers a mail in the evening of the 4th. Grace shows you both mails. Both are pale."},{id:"search",phase:"look",label:"Look for the same rule and the same address in all mailboxes",mins:15,say:"Only Paige. But the false mail also went to Owen, who had deleted it and told nobody."},{id:"bank",phase:"stop",label:"Call the bank: stop payment 88213",about:"The number is on the back of the bank card",mins:10,state:{money:"infected"},not:"The money has arrived at the other account. The bank tries to get it back, but promises nothing.",set:{money:"clean"},say:"The bank has stopped it, 15 minutes before it would have arrived. They have seen this trick four times this month."},{id:"lock",phase:"stop",label:"Lock the account of Paige, and end all sessions",mins:5,set:{paige:"isolated",portal:"isolated"},say:"The stranger is out, from the mail and from the portal."},{id:"box",phase:"save",label:"Save the mailbox of Paige with all settings",mins:10,saves:["box"],say:"Rules, sign-ins and mails are saved, with a fingerprint."},{id:"mary",phase:"tell",label:"Tell Mary what you know",mins:5,say:"Mary: Good. I call the lawyer, because of the customer list."},{id:"keller",phase:"tell",label:"Call Keller Ropes, on the number in our files",mins:10,say:"Helen warns her other customers. Two of them have the same mail."},{id:"shame",phase:"tell",label:"Mail to all: Grace has lost 18,400 pounds",mins:5,bad:!0,say:"Everybody knows it now. Next time, somebody will wait until Friday before he says something."},{id:"pw",phase:"clean",label:"New password for Paige, and a second proof at the sign-in",mins:10,needs:["lock"],not:"First lock the account. Otherwise the stranger stays signed in.",say:"Done together with her, at a clean computer."},{id:"rule",phase:"clean",label:"Delete the rule that copies her mails",mins:3,needs:["lock"],not:"First lock the account. Otherwise he makes a new rule in a minute.",set:{paige:"wiped"},kills:["box"],say:"No mail leaves the house any more."},{id:"review",phase:"learn",label:"Meeting: what happened, and what do we change?",mins:45,needs:["bank","lock","rule","pw","search","mary"],not:"Not yet. Still open: the money, the account, the rule, the new password, the other mailboxes, or Mary.",end:!0,say:"Two decisions: nobody accepts a new bank account without a call, and nobody signs in with a password alone."}],events:[{id:"gone",at:35,unless:["bank"],set:{money:"encrypted"},say:"The money has arrived at the Bank of the Bay. Four minutes later the account is empty."},{id:"again",at:60,unless:["lock"],say:"The stranger reads that you talk about him. He writes to three customers in the name of Paige."}],review:[{when:"inc.host.money == clean",good:!0,text:"The money is back. It was a matter of minutes."},{when:"inc.host.money == encrypted",text:"18,400 pounds are gone, and the rope still has to be paid."},{when:"inc.ev.box == saved",good:!0,text:"The mailbox was saved before the rule was deleted. The police can work with it."},{when:"inc.ev.box == lost",text:"The rule was deleted before anybody saved it."},{when:"inc.event.again",text:"He had time to write to three customers."},{when:"inc.shame",text:"Grace has given notice."},{when:"!inc.shame && inc.keller",good:!0,text:"Keller Ropes could warn others. That is worth a lot between partners."}]},dossier:{title:"Decisions",judge:"Your decision",items:[{id:"tell",name:"The customer list",sub:"Who must be told?",tabs:[{t:"What was taken",body:"The file `customers-2026.csv` has 3,100 customers: names, telephone numbers, contracts, and for 900 of them a bank account.\n\nThe false invoice shows that this group knows how to use such data."}],ask:[{id:"d",label:"Who must be told?",options:["Nobody. We write it into our own list","The authority within 72 hours","The authority within 72 hours, and also the customers"],want:["The authority within 72 hours, and also the customers"],yes:"The risk is high: whoever has this list can write false invoices to 3,100 people. If they know about it, they can protect themselves.",no:"What could happen to the customers next week, with their contracts and bank accounts in these hands?"},{id:"say",label:"What do we write to the customers?",options:["That we were attacked by professionals, and that nobody could have prevented it","What was taken, what could follow, and that they should call us back about every new bank account","That everything is safe again"],want:["What was taken, what could follow, and that they should call us back about every new bank account"],no:"Which of these texts helps the person who reads it?"}]},{id:"grace",name:"Grace",sub:"She wants to give notice",tabs:[{t:"What she did",body:`She paid a false invoice. It was the answer to a real conversation, with the right number and the right sum, and one letter in the address was different.

There was no rule that she should have followed. And she told Mary in the same minute in which she understood it.`}],ask:[{id:"d",label:"What do you tell Mary?",options:["Accept her notice, as a sign for the others","Keep her, thank her, and write the rule that was missing","Take the money out of her salary"],want:["Keep her, thank her, and write the rule that was missing"],yes:"She is now the person in the company who will never again pay without a call. And everybody has seen that one can speak.",no:"What will Owen do, the next time he gets a strange mail?"}]}]},board:{budget:3e3,controls:[{id:"mfa",name:"Second proof at every sign-in",cost:2300,fn:"preventive",kind:"technical",about:"A stolen password alone opens nothing any more."},{id:"call",name:"Rule: call back before a new bank account is accepted",cost:200,fn:"preventive",kind:"administrative",about:"On the number in our own files. It counts for everybody."},{id:"limit",name:"Nobody can export more than 100 customers",cost:400,fn:"preventive",kind:"technical",about:"Whoever needs more asks Mary."},{id:"alert",name:"Alarm when a mailbox copies mails to the outside",cost:300,fn:"detective",kind:"technical",about:"Martin gets a message within a minute."},{id:"train",name:"Four hours of training for everybody",cost:1500,fn:"preventive",kind:"administrative",about:"With the mails of this case as examples."},{id:"ins",name:"Insurance against false invoices",cost:2800,fn:"corrective",kind:"administrative",about:"Pays 60 per cent of the damage, if all rules were followed."}],incidents:[{id:"same",name:"The same trick again",month:2,steps:["A false mail to Tyler","He types his password","A stranger signs in","He reads along","A false invoice at the right moment","The money goes out"],stop:{train:1,mfa:2,call:5},see:{alert:.5},fix:{ins:.4},loss:18400},{id:"list",name:"Somebody wants the customer list",month:4,steps:["Dylan wants to take a present to his new employer","He signs in as always","He exports 3,100 customers"],stop:{limit:2},loss:45e3},{id:"letter",name:"A letter on paper",month:7,steps:["A perfect letter from a supplier: new bank account","Grace opens it","The money goes out"],stop:{call:2},fix:{ins:.4},loss:9e3},{id:"bought",name:"A password from another website",month:10,steps:["Lily used the same password in a shop","The shop was robbed","A stranger signs in and reads the personnel files"],stop:{mfa:2},loss:15e3}]}}},report:{title:"The Friday payment",intro:"One page for Mary and for the insurance. Every answer is in the logs, or you have decided it yourself.",fields:[{label:"What kind of attack was it?",options:["Ransomware","Business email compromise","A worm","An attack on the website"],accept:["Business email compromise"],wrong:"No malware, no broken server. Somebody read mails and wrote one at the right moment."},{label:"How did it begin?",options:["An old hole in the mail server","Paige typed her password into a false page","Grace gave her password to a friend","A USB stick"],accept:["Paige typed her password into a false page"],wrong:"Look at the mail of 4 November, and at what happened 26 minutes later."},{label:"On which day did the stranger sign in for the first time?",placeholder:"2026-11-..",accept:["2026-11-04","4 november","november 4","04 november"],wrong:"The first line of paige with an address that is neither the office nor her home."},{label:"From which address?",placeholder:"...",accept:["198.51.100.61"],wrong:"It is in signin.log, and again in portal-audit.log."},{label:"How many customers are in the data that he took?",accept:["3100","3,100"],wrong:"Look at rows= in portal-audit.log."},{label:"Who has to be told about it?",options:["Nobody","Only the authority","The authority within 72 hours, and the customers"],accept:["The authority within 72 hours, and the customers"],wrong:"Bank accounts and contracts of 3,100 customers are in the hands of a thief."},{label:"Which cheap rule would have stopped the payment?",options:["Call back before a new bank account is accepted","A longer password for Grace","Only pay on Mondays","Encrypt all invoices"],accept:["Call back before a new bank account is accepted"],wrong:"What did Mary do this morning, after which everything was clear at once?"},{label:"Who is to blame?",options:["Grace","Paige","This is not the question of this report","Martin"],accept:["This is not the question of this report"],wrong:"The report shall change what made it possible. Will you hear about the next incident if this field has a name in it?"}],success:"Mary reads it, and then she signs two things: the new rule, and a card for Grace with the words: thank you for telling us at once."},checks:[{id:"fake",title:"Two mails talk about invoice 5521, and one of them is false. From which domain does the false one come?",type:"answer_submitted",prompt:"Domain",accept:["kelier-ropes.example","helen@kelier-ropes.example","@kelier-ropes.example","mail.kelier-ropes.example"],see:{t:"Attacks without malware",id:"s-attacks-without-malware"},near:[{k:"ans",v:"keller-ropes.example",html:"This is the real one, with two l. Look at the mail of 12 November."}],hints:["Open both mails about invoice 5521, and press <code>Details</code>.","One domain is <code>keller-ropes.example</code>. The other one looks the same, if you read quickly.","The false one is <strong>kelier-ropes.example</strong>, with an i."],learnHtml:"Two mails about the same invoice, two days apart. The second one even quotes the first one. Mary has asked the real Helen: she never had a new bank. So compare the two addresses, letter by letter.",answer:{v:"kelier-ropes.example"},titleHtml:"Two mails talk about invoice 5521, and one of them is false. From which domain does the false one come?"},{id:"rule",title:"The false mail answers a real conversation. So somebody was reading. To which address did a rule copy all mails about invoices?",detail:"`~/case/mail-rules.txt`",type:"answer_submitted",prompt:"Address",accept:["box.archive77@freemail.example"],see:{t:"Reading several logs together",id:"s-reading-several-logs-together"},near:[{k:"prog",name:"cat"}],hints:["<code>cat ~/case/mail-rules.txt</code>","Four rules are normal. One was made at 22:19, and it copies mails out of the house.",'They go to <strong><a href="mailto:box.archive77@freemail.example" target="_blank" rel="noopener noreferrer">box.archive77@freemail.example</a></strong>.'],learnHtml:"The writer of the false mail knew the number of the invoice, the sum and the rope. So he had read the mail of 10 November. How? A look at the rules in all mailboxes tells you more than a hundred lines of a log.",answer:{v:"box.archive77@freemail.example"},titleHtml:"The false mail answers a real conversation. So somebody was reading. To which address did a rule copy all mails about invoices?",detailHtml:"<code>~/case/mail-rules.txt</code>"},{id:"day",title:"When did a stranger sign in to the mailbox of Paige for the first time?",detail:"`~/case/signin.log`. Her normal addresses are in the README",type:"answer_submitted",prompt:"2026-11-.. hh:mm",accept:["2026-11-04 22:17","2026-11-04 22:17:08","/^(2026-11-04|4 november|november 4)( 2026)?,?( at)? 22:17/","/^2026-11-04$/"],see:{t:"Reading several logs together",id:"s-reading-several-logs-together"},near:[{k:"ans",v:"2026-11-03 23:02",html:"This was a wrong password, from another address. Such tries come every day. Look for <code>ok</code>."},{k:"ans",v:"2026-11-05 22:36",html:"He was here the evening before as well."},{k:"prog",name:"grep"}],hints:["<code>grep &#39;user=paige&#39; ~/case/signin.log | grep -v &#39;from=10.20.4.&#39;</code> takes away the office.","Her address at home is in the README: 192.0.2.52. Take it away, too. And look only for <code>ok</code>.","For the first time on <strong>2026-11-04 22:17</strong>, from 198.51.100.61. Two minutes later, the rule was made."],learnHtml:"The rule is in the mailbox of Paige. Either she made it herself, or somebody else was signed in with her name. Look at her sign-ins. She works in the office, and sometimes at home. Everything else is not her.",answer:{v:"2026-11-04 22:17"},titleHtml:"When did a stranger sign in to the mailbox of Paige for the first time?",detailHtml:"<code>~/case/signin.log</code>. Her normal addresses are in the README"},{id:"how",title:"26 minutes earlier, Paige got a mail. To which domain did its link lead?",type:"answer_submitted",prompt:"Domain",accept:["harbourline-mail.example","mail.harbourline-mail.example","https://mail.harbourline-mail.example/login"],see:{t:"Attacks without malware",id:"s-attacks-without-malware"},near:[{k:"ans",v:"harbourline.lab",html:"This is what the text of the link says. Look at its target."}],hints:["There is a mail from 4 November, 21:51. Where does its link lead?","Hold the mouse over the link. Read the name from the right.","It leads to <strong>harbourline-mail.example</strong>. This domain does not belong to us."],learnHtml:"He had the right password at the first try. So he did not guess it. Look at what was in the mailbox of Paige on that evening, shortly before 22:17.",answer:{v:"harbourline-mail.example"},titleHtml:"26 minutes earlier, Paige got a mail. To which domain did its link lead?"},{id:"taken",title:"He did not only read. What did he take from the customer portal? Give the name of the file",detail:"`~/case/portal-audit.log`",type:"answer_submitted",prompt:"File name",accept:["customers-2026.csv"],see:{t:"Reading several logs together",id:"s-reading-several-logs-together"},near:[{k:"ans",v:"berths-week-46.csv",html:"Paige did this herself, from the office. Look at the address."},{k:"prog",name:"grep"}],hints:["<code>grep 198.51.100.61 ~/case/portal-audit.log</code>","Look for <code>action=export</code>.","He took <strong>customers-2026.csv</strong>, with 3,100 lines, on 5 November."],learnHtml:"Until now you know about mails and money. But with her password he could go anywhere where Paige can go. Take the address that you have found, and look for it in the log of the customer portal.",answer:{v:"customers-2026.csv"},titleHtml:"He did not only read. What did he take from the customer portal? Give the name of the file",detailHtml:"<code>~/case/portal-audit.log</code>"},{id:"save",title:"Before you change anything: copy the three logs and the rules to `~/evidence`, and write their fingerprints into `~/evidence/SHA256SUMS`",detail:"`signin.log`, `portal-audit.log`, `mail-rules.txt`, `payment.txt`",type:"simulated_state",condition:"same(/home/learner/evidence/signin.log, /home/learner/case/signin.log) && same(/home/learner/evidence/portal-audit.log, /home/learner/case/portal-audit.log) && same(/home/learner/evidence/mail-rules.txt, /home/learner/case/mail-rules.txt) && same(/home/learner/evidence/payment.txt, /home/learner/case/payment.txt) && has(/home/learner/evidence/SHA256SUMS, /[0-9a-f]{64}  \\S*signin\\.log/) && has(/home/learner/evidence/SHA256SUMS, /[0-9a-f]{64}  \\S*portal-audit\\.log/) && has(/home/learner/evidence/SHA256SUMS, /[0-9a-f]{64}  \\S*mail-rules\\.txt/) && has(/home/learner/evidence/SHA256SUMS, /[0-9a-f]{64}  \\S*payment\\.txt/)",see:{t:"Save, then act",id:"s-save-then-act"},near:[{k:"if",cond:"same(/home/learner/evidence/signin.log, /home/learner/case/signin.log) && same(/home/learner/evidence/payment.txt, /home/learner/case/payment.txt)",html:"The copies are there. Now the fingerprints: <code>cd ~/evidence</code>, then <code>sha256sum *.log *.txt &gt; SHA256SUMS</code>."},{k:"prog",name:"cp"}],hints:["<code>mkdir -p ~/evidence</code>, then copy the four files with <code>cp</code>.","Go to the folder, and write the fingerprints into a file: <code>sha256sum ... &gt; SHA256SUMS</code>","<code>cp ~/case/*.log ~/case/*.txt ~/evidence/</code>, then <code>cd ~/evidence</code>, then <code>sha256sum *.log *.txt &gt; SHA256SUMS</code>"],learnHtml:"You have found enough to act. But first save the logs, because in the next hour many people will change many things. Copies, and a fingerprint for each of them. It takes one minute.",answer:{cmds:["mkdir -p ~/evidence","cp ~/case/*.log ~/case/*.txt ~/evidence/","cd ~/evidence","sha256sum *.log *.txt > SHA256SUMS"]},titleHtml:"Before you change anything: copy the three logs and the rules to <code>~/evidence</code>, and write their fingerprints into <code>~/evidence/SHA256SUMS</code>",detailHtml:"<code>signin.log</code>, <code>portal-audit.log</code>, <code>mail-rules.txt</code>, <code>payment.txt</code>"},{id:"money",title:"Now act, in the **Incident Desk**. The money arrives at ten o'clock. Save it, and throw the stranger out",type:"simulated_state",condition:"inc.host.money == clean && inc.lock > 0",see:{t:"Save, then act",id:"s-save-then-act"},near:[{k:"if",cond:"inc.host.money == encrypted",html:"Too late, the money is gone. Press <code>Start again</code>, and call the bank first."},{k:"if",cond:"inc.host.money == clean",html:"The money is safe. But the stranger still reads along."}],hints:["You have 35 minutes. Do not talk to everybody first.","The bank first, then the account of Paige.","<code>Call the bank: stop payment 88213</code>, and then <code>Lock the account of Paige, and end all sessions</code>."],learnHtml:"In the Incident Desk the clock runs again. The money arrives at about ten, and then somebody empties the account within minutes. Everything else is patient. Think about what cannot wait, and about who is still sitting in the mailbox.",answer:{steps:["<code>Call the bank: stop payment 88213</code>, and then <code>Lock the account of Paige, and end all sessions</code>."]},titleHtml:"Now act, in the <strong>Incident Desk</strong>. The money arrives at ten o&#39;clock. Save it, and throw the stranger out"},{id:"close",title:"Finish the work: nothing of him may stay, the right people know about it, and the evidence is complete. Then close the incident",type:"simulated_state",condition:"inc.over && inc.host.money == clean && inc.ev.box == saved && !inc.shame",see:{t:"Attacks without malware",id:"s-attacks-without-malware"},near:[{k:"if",cond:"inc.ev.box == lost",html:"You have deleted the rule before the mailbox was saved. Press <code>Start again</code>."},{k:"if",cond:"inc.shame > 0",html:"Everybody knows now that it was Grace. Press <code>Start again</code>, and leave this mail out."},{k:"if",cond:"inc.over && inc.ev.box != saved",html:"The incident is closed, but the mailbox was never saved. Press <code>Start again</code>."}],hints:["First save the mailbox, then delete the rule.","Look into the other mailboxes as well. Tell Mary, and warn Keller Ropes.","<code>Save the mailbox</code>, <code>New password for Paige</code>, <code>Delete the rule</code>, <code>Look for the same rule</code>, <code>Tell Mary</code>, <code>Call Keller Ropes</code>, and then the <code>Meeting</code>."],learnHtml:"The rest needs a good order. A new password alone does not help, because the rule still sends the mails out. But the rule is also your proof. And there are people who should know about it, and one mail that should never be written.",answer:{steps:["<code>Save the mailbox</code>, <code>New password for Paige</code>, <code>Delete the rule</code>, <code>Look for the same rule</code>, <code>Tell Mary</code>, <code>Call Keller Ropes</code>, and then the <code>Meeting</code>."]},titleHtml:"Finish the work: nothing of him may stay, the right people know about it, and the evidence is complete. Then close the incident"},{id:"clock",title:"The company knows about the stolen data since today, 18 November, 09:14. When do the 72 hours end?",type:"answer_submitted",prompt:"2026-11-.. hh:mm",accept:["2026-11-21 09:14","/^(sat(urday)?,? )?(21 nov(ember)?|nov(ember)? 21)( 2026)?,?( at)? 0?9:14$/","/^2026-11-21[t ,]+0?9:14/"],see:{t:"Who must hear about it",id:"s-who-must-hear-about-it"},near:[{k:"ans",v:"2026-11-23 09:14",html:"These are three working days. The law counts hours, also on the weekend."},{k:"ans",v:"2026-11-20 09:14",html:"These are only 48 hours."},{k:"ans",v:"2026-11-08 22:40",html:"The clock does not begin with the theft. It begins when the company knows about it."}],hints:["72 hours are three days.","Wednesday, 18 November, 09:14, and three days.","It ends on <strong>2026-11-21 09:14</strong>, a Saturday. So better send it on Thursday."],learnHtml:"The money is back, but the list with 3,100 customers is not. For this second damage, a clock is running since this morning. Calculate it exactly, because the lawyer will ask. It does not stop for the weekend.",answer:{v:"2026-11-21 09:14"},titleHtml:"The company knows about the stolen data since today, 18 November, 09:14. When do the 72 hours end?"},{id:"decide",title:"Open **Decisions**. Who must be told, and what about Grace?",type:"simulated_state",condition:"case.tell == ok && case.grace == ok",see:{t:"So that it does not work again",id:"s-so-that-it-does-not-work-again"},near:[{k:"if",cond:"case.tell == ok",html:"The customers will hear it from us. Now Grace."},{k:"if",cond:"case.grace == ok",html:"Good for Grace, and good for the company. Now the customer list."}],hints:["Who has the list, and what has he done already with such knowledge?","Which rule did Grace break? And what did she do in the first minute?","The authority and also the customers, with a text that helps them. And keep Grace, thank her, and write the missing rule."],learnHtml:"Two decisions that no program can make for you. One is about strangers who trusted you with their data. The other one is about a colleague who sits in the next room and has already written her notice.",answer:{steps:["The authority and also the customers, with a text that helps them.","And keep Grace, thank her, and write the missing rule."]},titleHtml:"Open <strong>Decisions</strong>. Who must be told, and what about Grace?"},{id:"again",title:"Mary gives you 3,000 pounds, so that this never works again. Open the **Control Board** and bring the damage to zero",type:"simulated_state",condition:"board.ran > 0 && board.loss == 0",see:{t:"So that it does not work again",id:"s-so-that-it-does-not-work-again"},near:[{k:"if",cond:"board.loss > 1000000",html:"You have changed the controls. Press <code>Start the year</code>."},{k:"if",cond:"board.loss == 45000",html:"Only the list is still open. What would have stopped Dylan, who has a right to sign in?"}],hints:["One control for the sign-in, one for the money, one for the data.","The insurance pays only a part, and the training stops only one of the four.","<code>Second proof at every sign-in</code>, the rule to <code>call back</code>, and <code>Nobody can export more than 100 customers</code>. Together 2,900 pounds. Then start the year."],learnHtml:"Four incidents wait in the next year. They look similar, but not the same: the known trick, somebody from inside, a letter on paper, and a password from another website. With 3,000 pounds you can stop all of them, if you choose controls at different places.",answer:{steps:["<code>Second proof at every sign-in</code>, the rule to <code>call back</code>, and <code>Nobody can export more than 100 customers</code>.","Together 2,900 pounds.","Then start the year."]},titleHtml:"Mary gives you 3,000 pounds, so that this never works again. Open the <strong>Control Board</strong> and bring the damage to zero"},{id:"rep",title:"Fill in the **Incident Report**",type:"simulated_state",condition:"report.ok",see:{t:"Three questions",id:"s-three-questions"},near:[{k:"if",cond:"app(report)",html:"Fill in every field, and press <code>Submit report</code>. Wrong fields get a hint."}],hints:["The icon <code>Incident Report</code> is on the desktop.","Most answers are in the tasks above: 2026-11-04, 198.51.100.61, 3100.","Business email compromise, Paige typed her password into a false page, 2026-11-04, 198.51.100.61, 3100, the authority and the customers, call back, and: this is not the question of this report."],learnHtml:"Without a report, everything is lost in half a year. Take the facts from the logs and the decisions that you have made. And think about the last field for a moment. It is the most important one.",answer:{steps:["Business email compromise, Paige typed her password into a false page, 2026-11-04, 198.51.100.61, 3100, the authority and the customers, call back, and: this is not the question of this report."]},titleHtml:"Fill in the <strong>Incident Report</strong>"}],flags:[],quiz:[{id:"q1",prompt:"No malware, no hole in a program, no alarm. Why was this an attack all the same?",options:["Because the bank made a mistake and sent the money without a second signature","Because a person was deceived, and an account was used by a stranger","Because money is always a matter of security","It was not an attack but a normal mistake"],correct:1,explanation:"Business email compromise uses only things that are allowed: a sign-in, a rule in a mailbox, a mail. That is why programs that look for malware do not find it.",promptHtml:"No malware, no hole in a program, no alarm. Why was this an attack all the same?",optionsHtml:["Because the bank made a mistake and sent the money without a second signature","Because a person was deceived, and an account was used by a stranger","Because money is always a matter of security","It was not an attack but a normal mistake"],explHtml:"Business email compromise uses only things that are allowed: a sign-in, a rule in a mailbox, a mail. That is why programs that look for malware do not find it."},{id:"q2",prompt:"Paige gets a new password. Why is that not enough?",options:["He can guess the new one more easily","The rule still sends her mails to the stranger","The old password still works for 72 hours","A new password must first be allowed by the authority"],correct:1,explanation:"Whoever is inside builds a way to stay. So look for rules, open sessions, new accounts and new devices, before you say that it is over.",promptHtml:"Paige gets a new password. Why is that not enough?",optionsHtml:["He can guess the new one more easily","The rule still sends her mails to the stranger","The old password still works for 72 hours","A new password must first be allowed by the authority"],explHtml:"Whoever is inside builds a way to stay. So look for rules, open sessions, new accounts and new devices, before you say that it is over."},{id:"q3",prompt:"Which goals of security were hit by the theft of the customer list?",options:["Only availability","Only integrity","Confidentiality","Availability and integrity"],correct:2,explanation:"The list is still there, and every line in it is right. But a stranger can read it, too.",promptHtml:"Which goals of security were hit by the theft of the customer list?",optionsHtml:["Only availability","Only integrity","Confidentiality","Availability and integrity"],explHtml:"The list is still there, and every line in it is right. But a stranger can read it, too."},{id:"q4",prompt:"The second proof at the sign-in would have stopped the stranger. Why do you also want the rule to call back?",options:["Because it also works when he comes in another way","Because two controls cost less than one","Because rules are always better than technology","Because the second proof is forbidden for accounts"],correct:0,explanation:"Defence in depth: a letter on paper, or the mailbox of the supplier that was taken over. The rule stops the money every time.",promptHtml:"The second proof at the sign-in would have stopped the stranger. Why do you also want the rule to call back?",optionsHtml:["Because it also works when he comes in another way","Because two controls cost less than one","Because rules are always better than technology","Because the second proof is forbidden for accounts"],explHtml:"Defence in depth: a letter on paper, or the mailbox of the supplier that was taken over. The rule stops the money every time."},{id:"q5",prompt:"What was the best decision of this morning?",options:["Mary looked for the guilty person first","Nobody was told until everything was known for sure","Grace said at once that she had paid it","Keller Ropes sent a reminder by mail"],correct:2,explanation:"Because she spoke, there was one hour left to stop the money. If she had been afraid, you would have heard about it on Friday.",promptHtml:"What was the best decision of this morning?",optionsHtml:["Mary looked for the guilty person first","Nobody was told until everything was known for sure","Grace said at once that she had paid it","Keller Ropes sent a reminder by mail"],explHtml:"Because she spoke, there was one hour left to stop the money. If she had been afraid, you would have heard about it on Friday."}],groups:[{title:"Backwards in time",checks:["fake","rule","day","how","taken"]},{title:"Ten minutes to ten",checks:["save","money","close"]},{title:"Decisions",checks:["clock","decide","again","rep"]}],walk:`<ol>
<li><code>helen@kelier-ropes.example</code>: an i instead of an l.</li>
<li><code>cat ~/case/mail-rules.txt</code>: copies go to <a href="mailto:box.archive77@freemail.example" target="_blank" rel="noopener noreferrer">box.archive77@freemail.example</a>.</li>
<li><code>grep &#39;user=paige&#39; ~/case/signin.log | grep -v &#39;from=10.20.4.&#39;</code>: 198.51.100.61, for the first time on 2026-11-04 at 22:17.</li>
<li>The mail <code>Your mailbox will be locked tonight</code>: its link leads to harbourline-mail.example.</li>
<li><code>grep 198.51.100.61 ~/case/portal-audit.log</code>: an export of customers-2026.csv with 3,100 lines.</li>
<li><code>mkdir -p ~/evidence</code>, copy the four files, and write <code>SHA256SUMS</code>.</li>
<li>Incident Desk: <code>Call the bank</code> first, then <code>Lock the account of Paige</code>.</li>
<li><code>Save the mailbox of Paige</code>, then new password, delete the rule, look into all mailboxes, tell Mary, call Keller Ropes, and the meeting.</li>
<li>The 72 hours end on 2026-11-21 at 09:14, a Saturday.</li>
<li>Decisions: the authority and the customers. Grace stays.</li>
<li>Control Board: second proof, call back, and the limit for exports: 2,900 pounds.</li>
<li>The report. The last field has no name in it.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To rebuild an attack from several logs, step by step</li>
<li>To save evidence first and act quickly all the same</li>
<li>To decide who must hear about a breach</li>
<li>To turn an incident into better protection</li>
</ul>
<p>This is the last lab of the module. It needs a little of everything: mail, logs, evidence, the clock, controls and a report. There is nothing new to learn by heart. This page is a map for the case.</p>
<h2 id="s-three-questions">Three questions</h2>
<p>Every investigation answers the same questions, in this order:</p>
<ol>
<li><strong>What do we know for sure?</strong> Keller Ropes did not get any money. Grace has paid. So the money is somewhere else.</li>
<li><strong>How was it possible?</strong> Go backwards in time. Each step needs the one before it.</li>
<li><strong>Is it still going on?</strong> Whoever could read mails yesterday can probably do it today as well.</li>
</ol>
<p>Do not begin with &quot;who was it&quot;. You will probably never know, and you do not need it to close the door.</p>
<h2 id="s-attacks-without-malware">Attacks without malware</h2>
<p>In a <strong>business email compromise</strong>, nothing is broken. The attacker uses things that are allowed:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>What he does</th>
<th>Trace</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Sends a false sign-in page</td>
<td>The mail, its link</td>
</tr>
<tr>
<td>2</td>
<td>Signs in with the stolen password</td>
<td>An unknown address in the sign-in log</td>
</tr>
<tr>
<td>3</td>
<td>Makes a rule that copies mails to him, or hides answers</td>
<td>The list of rules in the mailbox</td>
</tr>
<tr>
<td>4</td>
<td>Reads for days or weeks</td>
<td>Nearly nothing</td>
</tr>
<tr>
<td>5</td>
<td>Writes at the right moment, from a domain with one other letter</td>
<td>The address of the sender</td>
</tr>
<tr>
<td>6</td>
<td>Waits for the money</td>
<td>The bank account</td>
</tr>
</tbody></table></div>
<p>Step 3 is the one that most people forget. <strong>A new password does not remove a rule.</strong> The mails still go out. So look for rules, open sessions, new devices and new accounts.</p>
<h2 id="s-reading-several-logs-together">Reading several logs together</h2>
<p>One log tells one part of the story. The parts fit together by time, by address and by account. Take a trace from one log and look for it in the next:</p>
<pre><code>grep &#39;user=paige&#39; ~/case/signin.log | grep -v &#39;from=10.20.4.&#39;     sign-ins from outside
grep 198.51.100.61 ~/case/portal-audit.log                        the same address in the portal
</code></pre>
<p>Know what is normal. Paige sometimes works from home, so not every address from outside is a stranger. The file <code>README</code> tells you her address there.</p>
<p>And be careful with failed tries. <code>wrong password</code> from somewhere in the world is daily noise. Look for <code>ok</code>.</p>
<p>Write a small table while you work: time, what happened, where it stands. That table is half of your report.</p>
<h2 id="s-save-then-act">Save, then act</h2>
<p>Copy the logs before you change anything, and write down the fingerprints:</p>
<pre><code>mkdir -p ~/evidence
cp ~/case/*.log ~/case/*.txt ~/evidence/
cd ~/evidence
sha256sum *.log *.txt &gt; SHA256SUMS
</code></pre>
<p>Then look at what cannot wait. A bank transfer can sometimes be stopped, but only as long as the money has not arrived, and that is a matter of hours or minutes. So call the bank first. Everything that waits patiently comes later.</p>
<p>Do not delete the rule in the mailbox before the mailbox was saved. The rule is the proof.</p>
<h2 id="s-who-must-hear-about-it">Who must hear about it</h2>
<p>Money is one thing, the customer list is the other. It is personal data, and so the clock of the GDPR runs (this is no legal advice):</p>
<ul>
<li>Risk for the people unlikely: write it down.</li>
<li>A risk: tell the authority, where possible within 72 hours after you became aware of it.</li>
<li>A high risk: also tell the people.</li>
</ul>
<p>72 hours are three days, and Saturday and Sunday count.</p>
<h2 id="s-so-that-it-does-not-work-again">So that it does not work again</h2>
<p>Go through the chain and ask at each step: what would have stopped it here? Then choose controls at <strong>different</strong> steps, because the next attack will look a little different. It may come as a letter on paper, or from somebody inside.</p>
<p>And look at the people. Grace made a mistake for which no rule existed, and she spoke at once. That gave you one hour. How the company treats her decides how much time you will have the next time.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-frauds-and-scams/business-email-compromise" target="_blank" rel="noopener noreferrer">FBI: Business email compromise</a></li>
<li><a href="https://www.ncsc.gov.uk/section/respond-recover/ml-business-payment-fraud" target="_blank" rel="noopener noreferrer">NCSC: Business payment fraud</a></li>
<li><a href="https://attack.mitre.org/techniques/T1114/003/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1114.003: Email Forwarding Rule</a></li>
</ul>
`,module:"19-security-concepts"}]};export{o as default};
