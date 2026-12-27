import"./chunk.JYSITELL.js";var o={id:"29-threat-modelling",number:29,title:"Secure SDLC and threat modelling",tagline:"Find the holes on paper, before anybody has built them.",skills:["Secure SDLC","Abuse cases","Security requirements","Data flow diagrams","Trust boundaries","STRIDE","Rating threats","Attack trees","Secure design","Pipeline checks","SBOM and signing","Code review","Fix process"],summary:"Most holes are not typing mistakes. They are decisions that nobody questioned. You join a small team that builds a web shop, draw how it works, ask what can go wrong, and build the checks that stop a bad version before a customer sees it.",qc:[18,18,18,14,9,9,5],labs:[{schema_version:1,id:"01-how-software-is-made",title:"How software is made",summary:"A web shop was built in four months, and somebody asked about security one week before the opening. Find out what that cost, then plan the project again with security in every phase.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["sdlc","secure sdlc","ssdf","shift left","devsecops"],objectives:["Name the phases of making software, and what happens in each","Say where a flaw is born and where it is found","Put each security activity into the phase where it works","Sort security work into the four groups of the SSDF"],standards:{nist:["SP 800-218"],owasp:["SAMM"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sdlc"],start:"/home/learner/project",apps:["terminal","lifecycle","files","editor","guide"],open:["lifecycle","terminal"],banner:!1,notify:{title:"From: Paige Riley",body:"Welcome to the team of our web shop, the Harbourline Chandlery. It has been open for seven weeks, and we have repaired it for longer than we built it. Before we make version 2: please find out what went wrong.",icon:"lifecycle"},files:[{path:"/home/learner/project/timeline.csv",age:2,content:`date,phase,who,what
2026-09-28,release,Martin Olson,The shop opens
2026-06-15,design,Nora Webb,Draws the first plan of the shop
2026-09-21,test,Martin Olson,"Asks: has anybody thought about security?"
2026-06-01,requirements,Paige Riley,Writes the list of wishes
2026-08-31,test,Jason Cole,Begins to test with ten friendly customers
2026-06-29,build,Nora Webb,Begins to write the code
2026-10-06,operate,Lily Bright,First complaint of a customer
2026-09-24,release,Martin Olson,A penetration tester looks at the shop for five days
`},{path:"/home/learner/project/flaws.csv",age:1,content:`id,flaw,born,found,days
F1,Everybody can read every order by changing its number,design,release,8
F2,No limit for wrong passwords,requirements,release,8
F3,The search puts text into a database command,build,release,8
F4,An old library with a known hole,build,operate,20
F5,The key of the payment service is in the code,build,operate,20
F6,The debug page is switched on,release,release,8
F7,The warehouse screen trusts everybody in the network,design,operate,20
F8,Nobody decided who may give money back,requirements,operate,20
`},{path:"/home/learner/project/practices.csv",age:1,content:`practice,group
Train the developers,PO
Decide who is responsible for security,PO
Limit who may change the code,PS
Sign every version,PS
Review the code,PW
Scan the parts of others,PW
Draw the shop and ask what can go wrong,
Read reports of holes and repair them,
`},{path:"/home/learner/project/sprints.md",age:0,content:`# How we want to work from now on

A new version every two weeks. One such round is a sprint.

| Sprint | New in the shop | Does the picture of the shop change? |
|---|---|---|
| 1 | Larger buttons | no |
| 2 | Customers can upload a photo of a broken part | yes |
| 3 | New colours | no |
| 4 | Typing mistakes repaired | no |
`}],sdlc:{life:{budget:10,nobody:"a customer or an attacker",phases:[{id:"requirements",t:"Requirements",fix:1},{id:"design",t:"Design",fix:2},{id:"build",t:"Build",fix:3},{id:"test",t:"Test",fix:5},{id:"release",t:"Release",fix:8},{id:"operate",t:"Operate",fix:20}],activities:[{id:"pentest",t:"Penetration test",about:"Somebody attacks the finished shop, with permission.",days:5,fits:["test","release"],at:"release",no:{any:"There is nothing yet that anybody could attack. It needs a running shop, and it comes before the customers do."},yes:"It finds a lot, but late."},{id:"abuse",t:"Abuse stories",about:"What does somebody want who means harm?",days:1,fits:["requirements"],no:{any:"The wishes are fixed by now. These questions belong to the moment in which you write down what the shop must do."},yes:"Now the wishes contain what must not happen, too."},{id:"tm",t:"Threat modelling",about:"Draw the shop, and ask what can go wrong.",days:2,fits:["design","build","test"],no:{requirements:"There is no plan yet that you could draw.",any:"The shop is open. You can still draw it, but this plan is about the time before."},yes:"It works as soon as there is a plan. The later, the more is already built."},{id:"codereview",t:"Code review",about:"A second pair of eyes reads every change.",days:3,fits:["build"],no:{requirements:"There is no code yet.",design:"There is no code yet.",any:"Do it when the code is written, change by change. Nobody can read everything at the end."}},{id:"sast",t:"Static scan of the code",about:"A program reads the code and looks for dangerous patterns.",days:1,fits:["build","test"],no:{requirements:"There is no code yet.",design:"There is no code yet.",any:"It reads code. So let it read as soon as there is some."}},{id:"sca",t:"Check of the parts",about:"Compares the libraries of others with the list of known holes.",days:1,fits:["build","test"],no:{requirements:"Nobody has chosen a library yet.",design:"Nobody has chosen a library yet.",any:"Check the parts when you take them in, not when the shop is on its way out."}},{id:"secrets",t:"Search for secrets",about:"Looks for passwords and keys in the code.",days:1,fits:["build"],no:{requirements:"There is no code yet.",design:"There is no code yet.",any:"Too late. A key that has been in the code for months must be replaced anyway."}},{id:"dast",t:"Dynamic scan",about:"A program looks at the running shop from outside.",days:1,fits:["test","release"],no:{any:"It needs a shop that runs. Here, there is none, or customers are in it already."},yes:"It sees only what is running at this moment, with the settings of this moment."}],flaws:[{id:"f1",t:"Everybody can read every order by changing its number",born:"design",by:["tm","pentest"]},{id:"f2",t:"No limit for wrong passwords",born:"requirements",by:["abuse","tm","pentest"]},{id:"f3",t:"The search puts text into a database command",born:"build",by:["sast","codereview","dast","pentest"]},{id:"f4",t:"An old library with a known hole",born:"build",by:["sca"]},{id:"f5",t:"The key of the payment service is in the code",born:"build",by:["secrets"]},{id:"f6",t:"The debug page is switched on",born:"release",by:["dast","pentest"]},{id:"f7",t:"The warehouse screen trusts everybody in the network",born:"design",by:["tm"]},{id:"f8",t:"Nobody decided who may give money back",born:"requirements",by:["abuse"]}]}}},checks:[{id:"begin",title:"`timeline.csv` tells how the shop was made, but in the wrong order. Sort it. On which day did the building begin?",type:"answer_submitted",prompt:"Date, like 2026-01-31",accept:["2026-06-29"],see:{t:"Six phases",id:"s-six-phases"},near:[{k:"ans",v:"2026-06-15",html:"On this day, Nora drew the plan. That is the design."},{k:"ans",v:"2026-06-01",html:"On this day, Paige wrote down the wishes. The code came later."},{k:"prog",name:"sort"}],hints:["<code>cat timeline.csv</code> shows the file. A sorted copy is easier to read.","<code>sort timeline.csv</code>. The second column is the phase.","The line with <code>build</code> begins with <strong>2026-06-29</strong>."],learnHtml:"Every project leaves traces. This table was written by five people, in the order in which they remembered it. Before you judge a project, put its story into the right order. Dates that begin with the year can be sorted like words.",answer:{v:"2026-06-29"},titleHtml:"<code>timeline.csv</code> tells how the shop was made, but in the wrong order. Sort it. On which day did the building begin?"},{id:"asked",title:"When did somebody ask about security for the first time? Count the days from there to the opening",type:"answer_submitted",prompt:"Number of days",accept:["7"],see:{t:"Born and found",id:"s-born-and-found"},near:[{k:"ans",v:"4",html:"On 24 September the penetration tester came. The question was asked earlier."},{k:"ans",v:"15",html:"Count to the opening of the shop on 28 September, not to the first complaint."},{k:"prog",name:"grep"}],hints:["Look for the word: <code>grep security timeline.csv</code>","It was asked on 21 September. Which line tells about the opening?","From 2026-09-21 to 2026-09-28: <strong>7</strong> days."],learnHtml:"Look at the moment in which security appears in the story. Everything that the question changes now must be built again. This is no bad team: it is the usual case, when nobody has planned a place for the question.",answer:{v:"7"},titleHtml:"When did somebody ask about security for the first time? Count the days from there to the opening"},{id:"born",title:"Now `flaws.csv`. How many of the eight flaws were born before anybody wrote one line of code?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Born and found",id:"s-born-and-found"},near:[{k:"ans",v:"2",html:"That is only one of the two phases before the code. Which other one is there?"},{k:"ans",v:"5",html:"Did you count a flaw of the release? That phase comes after the code."},{k:"prog",name:"cut"}],hints:["Which phases come before Build? Look at the table in the lesson.","<code>cut -d, -f3 flaws.csv | sort | uniq -c</code> counts every phase.","Two were born in requirements and two in design: <strong>4</strong>."],learnHtml:"The third column says in which phase the flaw was born, the fourth one where somebody noticed it. The code begins with the phase Build. Everything before that is a question that was not asked, or a wrong plan.",answer:{v:"4"},titleHtml:"Now <code>flaws.csv</code>. How many of the eight flaws were born before anybody wrote one line of code?"},{id:"late",title:"How many days did all repairs together take?",type:"answer_submitted",prompt:"Number of days",accept:["112","112 days"],see:{t:"What late really costs",id:"s-what-late-really-costs"},near:[{k:"ans",v:"117",html:"Are the five days of the penetration test in it? The question is only about repairs."},{k:"prog",name:"awk"}],hints:["Add the fifth column. <code>awk</code> can do this.","<code>awk -F, &#39;{s+=$5} END{print s}&#39; flaws.csv</code>","Four times 8 and four times 20: <strong>112</strong> days."],learnHtml:"The last column is the time for the repair, with new tests, a new version and letters to customers. Four months to build it, and now this. Such a sum is the best argument for a better plan, because it comes from your own team.",answer:{v:"112"},titleHtml:"How many days did all repairs together take?"},{id:"asit",title:"The window **Life Cycle** shows the project as it was: one penetration test, at the end. Run it. How many flaws reach the customers?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"What late really costs",id:"s-what-late-really-costs"},near:[{k:"ans",v:"8",html:"These are all flaws. How many of them were found only in the phase Operate?"},{k:"if",cond:"life.runs == 0",html:"Press <code>Run the project</code> first. The result appears below."}],hints:["Open <code>Life Cycle</code> and press <code>Run the project</code>.","The last line of the headline says: found by customers or attackers.","The number is <strong>4</strong>."],learnHtml:"The window contains the project as it really was: the only security work is one test before the opening. It finds four flaws in time. Look at the table below the button: who found the others?",answer:{v:"4"},titleHtml:"The window <strong>Life Cycle</strong> shows the project as it was: one penetration test, at the end. Run it. How many flaws reach the customers?"},{id:"tm",title:"Plan again. Take the penetration test away, and put **threat modelling** where a plan exists and nothing is built yet",type:"simulated_state",condition:"life(tm, design) && !life(pentest, release)",see:{t:"Which activity fits where",id:"s-which-activity-fits-where"},near:[{k:"if",cond:"life(tm, build) || life(tm, test)",html:"It works there, too. But a part of the shop is already built. Press on it to take it back, and choose an earlier phase."},{k:"if",cond:"life(tm, design)",html:"Threat modelling stands in the right place. Now take the penetration test away, to have days for other things."}],hints:["Press on <code>Penetration test</code> in the phase Release. That takes it back and gives you five days.","In the field below <code>Threat modelling</code>, choose a phase.","The phase is <code>Design</code>."],learnHtml:"With threat modelling you draw the system and ask what can go wrong. It works as soon as there is a plan. It would also work later, but then the walls are standing already, and every answer means tearing one down.",answer:{steps:["The phase is <code>Design</code>."]},titleHtml:"Plan again. Take the penetration test away, and put <strong>threat modelling</strong> where a plan exists and nothing is built yet"},{id:"wishes",title:"Two flaws are older than the plan. Add the activity that asks the right questions while the wishes are written",type:"simulated_state",condition:"life(abuse, requirements)",see:{t:"Which activity fits where",id:"s-which-activity-fits-where"},near:[{k:"if",cond:"life.runs >= 2 && !life(abuse, requirements)",html:"Look at the flaws that were born in <code>Requirements</code>. Which activity finds the one about the money?"}],hints:["What do you write down in the first phase, besides the wishes of good customers?","<code>Abuse stories</code> belong into <code>Requirements</code>.","Choose <code>Requirements</code> in the field below <code>Abuse stories</code>."],learnHtml:"&quot;No limit for wrong passwords&quot; and &quot;nobody decided who may give money back&quot;: both are missing sentences in the list of wishes. A story about somebody who means harm brings such sentences to light. You write some in the next lab.",answer:{steps:["Choose <code>Requirements</code> in the field below <code>Abuse stories</code>."]},titleHtml:"Two flaws are older than the plan. Add the activity that asks the right questions while the wishes are written"},{id:"machines",title:"Three activities can be done by a machine, each time somebody changes the code. Put all three into the phase **Build**",type:"simulated_state",condition:"life(sast, build) && life(sca, build) && life(secrets, build)",see:{t:"Machines and people",id:"s-machines-and-people"},near:[{k:"if",cond:"life(sast, test) || life(sca, test)",html:"This works, but two weeks later. Put it into <code>Build</code>, where the change is made."},{k:"if",cond:"life(codereview, build)",html:"Reading the code is good, but people do it, and it costs three days. Look for the three that a machine can do."}],hints:["A machine can read code, compare lists and look for patterns. It cannot hold a conversation.","Static scan of the code, check of the parts, search for secrets.","Choose <code>Build</code> for all three."],learnHtml:"These three read code, parts and settings files. They need no meeting and no good day. So they run each time when somebody saves a change, and the answer comes while the developer still remembers what he did.",answer:{steps:["Choose <code>Build</code> for all three."]},titleHtml:"Three activities can be done by a machine, each time somebody changes the code. Put all three into the phase <strong>Build</strong>"},{id:"running",title:"One flaw is left: the debug page. It is born at the very end, when somebody sets up the server. Which activity sees it, and when?",type:"simulated_state",condition:"life(dast, release)",see:{t:"Which activity fits where",id:"s-which-activity-fits-where"},near:[{k:"if",cond:"life(dast, test)",html:"Right activity, but one phase too early: the switch is set in the release. An activity cannot see what is born later."},{k:"if",cond:"life(pentest, release)",html:"The penetration test would see it. It costs five days, and a machine can do this."}],hints:["Which activity needs a shop that runs?","If it runs in the phase Test, the wrong switch does not exist yet.","<code>Dynamic scan</code>, in the phase <code>Release</code>."],learnHtml:"The debug page is no mistake in the code. Somebody set a switch on the server on the last day. So the activity must look at the running shop, and it must come after this moment, not before.",answer:{steps:["<code>Dynamic scan</code>, in the phase <code>Release</code>."]},titleHtml:"One flaw is left: the debug page. It is born at the very end, when somebody sets up the server. Which activity sees it, and when?"},{id:"zero",title:"Run the project again. No flaw may reach a customer, and everything together takes 35 days or less",type:"simulated_state",condition:"life.live == 0 && life.total <= 35",see:{t:"What late really costs",id:"s-what-late-really-costs"},near:[{k:"if",cond:"life.live == 0 && life.total > 35",html:"No flaw gets through, very good. But it takes too long. Is something in a later phase than necessary, or done twice?"},{k:"if",cond:"life.live > 0 && life.live < 99",html:"Something still reaches the customers. The red lines in the table show what."}],hints:["Press <code>Run the project</code> and read the table.","If something is still found in <code>Operate</code>, look at the column <code>Born in</code> and at the activities that are left.","You need: abuse stories, threat modelling, static scan, check of the parts, search for secrets, and the dynamic scan in <code>Release</code>. Together 30 days."],learnHtml:"Every flaw has its own activity now, close to the place where it is born. The repairs do not disappear. They become small, because nothing is built on top of them yet.",answer:{steps:["You need: abuse stories, threat modelling, static scan, check of the parts, search for secrets, and the dynamic scan in <code>Release</code>.","Together 30 days."]},titleHtml:"Run the project again. No flaw may reach a customer, and everything together takes 35 days or less"},{id:"ssdf",title:"In `practices.csv`, two practices have no group yet. Fill in the right ones: PO, PS, PW or RV",detail:"The four groups are explained in the lesson",type:"simulated_state",condition:"has(/home/learner/project/practices.csv, /what can go wrong,\\s*PW\\s*$/m) && has(/home/learner/project/practices.csv, /repair them,\\s*RV\\s*$/m)",see:{t:"The SSDF in one table",id:"s-the-ssdf-in-one-table"},near:[{k:"if",cond:"has(/home/learner/project/practices.csv, /what can go wrong,\\s*P[OS]/)",html:"Threat modelling makes the product better. Which group is about producing well-secured software?"},{k:"if",cond:"has(/home/learner/project/practices.csv, /what can go wrong,\\s*PW/)",html:"The first one is right. Now the reports: which group is about responding?"}],hints:["Drawing the shop belongs to making well-secured software. Reading reports happens when something slipped through.","Open the file in the editor, or use <code>nano practices.csv</code>. Write the two letters after the last comma.","The drawing gets <code>PW</code>, the reports get <code>RV</code>."],learnHtml:"A framework gives names to what good teams do. It helps when a large customer asks: &quot;How do you build your software?&quot; Then you can answer group by group, and show what you do for each of them.",answer:{cmds:["sed -i 's/what can go wrong,$/&PW/; s/repair them,$/&RV/' practices.csv"]},titleHtml:"In <code>practices.csv</code>, two practices have no group yet. Fill in the right ones: PO, PS, PW or RV",detailHtml:"The four groups are explained in the lesson"},{id:"sprint",title:"The team now works in sprints. Read `sprints.md`. In which sprint must they draw and ask again?",type:"answer_submitted",prompt:"Number of the sprint",accept:["2","sprint 2","two"],see:{t:"In a sprint",id:"s-in-a-sprint"},near:[{k:"ans",v:"1",html:"Buttons are only drawn differently. No new data, no new way in."},{k:"prog",name:"cat"}],hints:["<code>cat sprints.md</code>. Look at the last column.","Larger buttons change nothing. But what can somebody send us, if everybody may upload a file?","In sprint <strong>2</strong>, customers can upload photos."],learnHtml:"Every two weeks a new version: nobody can start from zero each time. One question is enough: does the picture of the shop change? A picture changes when a new part, new data or a new way in appears.",answer:{v:"2"},titleHtml:"The team now works in sprints. Read <code>sprints.md</code>. In which sprint must they draw and ask again?"}],flags:[],quiz:[{id:"q1",prompt:'"Nobody decided who may give money back." In which phase was this flaw born?',options:["Operate","Requirements","Test","Build, when the programmer wrote the function for refunds"],correct:1,explanation:"The question was never asked, so the programmer had to guess. No scan can find a missing decision.",promptHtml:"&quot;Nobody decided who may give money back.&quot; In which phase was this flaw born?",optionsHtml:["Operate","Requirements","Test","Build, when the programmer wrote the function for refunds"],explHtml:"The question was never asked, so the programmer had to guess. No scan can find a missing decision."},{id:"q2",prompt:'What does "shift left" mean?',options:["Give all security work to the developers","Move the penetration test from the end of the project into the first week","Release less often","Look for flaws in earlier phases"],correct:3,explanation:"On a drawing, the phases go from left to right. Finding a flaw further left means that less is already built on top of it. The checks at the end stay.",promptHtml:"What does &quot;shift left&quot; mean?",optionsHtml:["Give all security work to the developers","Move the penetration test from the end of the project into the first week","Release less often","Look for flaws in earlier phases"],explHtml:"On a drawing, the phases go from left to right. Finding a flaw further left means that less is already built on top of it. The checks at the end stay."},{id:"q3",prompt:"Why did the static scan not find the debug page?",options:["It was switched off on that day","The switch was set after the scan","The scan was too slow, and somebody stopped it before the end","Static scans look only for passwords"],correct:1,explanation:"No single activity sees everything. The code was fine. The mistake was in how it was put into operation, so something must look at the running shop.",promptHtml:"Why did the static scan not find the debug page?",optionsHtml:["It was switched off on that day","The switch was set after the scan","The scan was too slow, and somebody stopped it before the end","Static scans look only for passwords"],explHtml:"No single activity sees everything. The code was fine. The mistake was in how it was put into operation, so something must look at the running shop."},{id:"q4",prompt:"Your team works in sprints of two weeks. When do you update the threat model?",options:["When a change alters the picture: a new part, new data, a new way in","Never, the first one is enough","Once a year, together with the penetration test","In every sprint, from the first line, even if only colours change"],correct:0,explanation:'A new upload is a new way in. A new colour is not. Asking "does the picture change?" takes one minute.',promptHtml:"Your team works in sprints of two weeks. When do you update the threat model?",optionsHtml:["When a change alters the picture: a new part, new data, a new way in","Never, the first one is enough","Once a year, together with the penetration test","In every sprint, from the first line, even if only colours change"],explHtml:"A new upload is a new way in. A new colour is not. Asking &quot;does the picture change?&quot; takes one minute."},{id:"q5",prompt:'A slide says: "IBM has proved that a repair in operation costs 100 times more." What do you answer?',options:["That is right, it has been measured many times and in many countries","Nobody can find this study. Measure it in your own team","It is 30 times","Costs do not matter in security"],correct:1,explanation:"The number is copied from book to book, and nobody could show the data behind it. That late repairs are dearer is plausible, and your own tickets can show it.",promptHtml:"A slide says: &quot;IBM has proved that a repair in operation costs 100 times more.&quot; What do you answer?",optionsHtml:["That is right, it has been measured many times and in many countries","Nobody can find this study. Measure it in your own team","It is 30 times","Costs do not matter in security"],explHtml:"The number is copied from book to book, and nobody could show the data behind it. That late repairs are dearer is plausible, and your own tickets can show it."}],groups:[{title:"What happened",checks:["begin","asked","born","late"]},{title:"The same project, once more",checks:["asit","tm","wishes","machines","running","zero"]},{title:"From now on",checks:["ssdf","sprint"]}],walk:`<ol>
<li><code>sort timeline.csv</code>: the building began on <strong>2026-06-29</strong>.</li>
<li><code>grep security timeline.csv</code>: 21 September. The shop opened on the 28th, <strong>7</strong> days later.</li>
<li><code>cut -d, -f3 flaws.csv | sort | uniq -c</code>: two from requirements and two from design, so <strong>4</strong>.</li>
<li><code>awk -F, &#39;{s+=$5} END{print s}&#39; flaws.csv</code> gives <strong>112</strong>.</li>
<li>Press <code>Run the project</code>: <strong>4</strong> flaws are found by customers or attackers.</li>
<li>Take the penetration test away, and put threat modelling into Design.</li>
<li>Abuse stories into Requirements.</li>
<li>Static scan, check of the parts and search for secrets into Build.</li>
<li>The dynamic scan into Release.</li>
<li>Run the project: 23 days of repairs and 7 days of security work.</li>
<li>In <code>practices.csv</code>: the drawing gets PW, the reports get RV.</li>
<li>Sprint <strong>2</strong>: the photos are a new way into the shop.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The phases that every piece of software goes through</li>
<li>Where flaws are born, and where they are found</li>
<li>Which security activity belongs into which phase</li>
<li>What the SSDF is, and its four groups</li>
</ul>
<h2 id="s-six-phases">Six phases</h2>
<p>Whoever builds software goes through the same steps, whether it takes ten years or ten days. Together they are called the <strong>software development life cycle</strong>, short <strong>SDLC</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Phase</th>
<th>The question</th>
<th>What comes out</th>
</tr>
</thead>
<tbody><tr>
<td>Requirements</td>
<td>What must it do?</td>
<td>A list of wishes and rules</td>
</tr>
<tr>
<td>Design</td>
<td>How will it work?</td>
<td>A plan: parts, data, connections</td>
</tr>
<tr>
<td>Build</td>
<td>Write it</td>
<td>Code</td>
</tr>
<tr>
<td>Test</td>
<td>Does it do what it must?</td>
<td>A list of mistakes, and their repairs</td>
</tr>
<tr>
<td>Release</td>
<td>Bring it to the users</td>
<td>A version on a server or in an app store</td>
</tr>
<tr>
<td>Operate</td>
<td>Keep it alive</td>
<td>Updates, answers, repairs, until the last user is gone</td>
</tr>
</tbody></table></div>
<p>In a <strong>waterfall</strong> project, each phase happens once, and the next one begins when the last one is finished. In an <strong>agile</strong> project, the team goes through all of them in short rounds of one to four weeks. Such a round is called a <strong>sprint</strong>. With <strong>DevOps</strong>, the people who build and the people who operate are one team, and machines do the way from the code to the server, sometimes many times a day.</p>
<p>The phases stay the same. Only the size of the steps changes.</p>
<h2 id="s-born-and-found">Born and found</h2>
<p>A flaw has two dates. It is <strong>born</strong> when somebody makes a wrong decision, or no decision. It is <strong>found</strong> when somebody notices. The time between them is what hurts, because other things are built on top of it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Flaw</th>
<th>Born in</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>Nobody decided who may give money back</td>
<td>Requirements</td>
<td>The question was never asked</td>
</tr>
<tr>
<td>The warehouse screen trusts everybody in the network</td>
<td>Design</td>
<td>A decision of the plan</td>
</tr>
<tr>
<td>The search puts text into a database command</td>
<td>Build</td>
<td>A mistake in one line</td>
</tr>
<tr>
<td>The debug page is switched on</td>
<td>Release</td>
<td>A wrong setting on the server</td>
</tr>
</tbody></table></div>
<p>Look at the first two. The code can be perfect, and the shop is still open. A flaw in the plan is called a <strong>design flaw</strong>. A mistake in the code is called a <strong>bug</strong>. About half of all security problems belong to each kind, say people who have collected them for decades, and scanners are good at only one of them.</p>
<h2 id="s-what-late-really-costs">What late really costs</h2>
<p>In this lab, every phase has a number: how many days one repair takes there. They are the numbers of this team, from its own tickets.</p>
<p>You will meet a famous claim: &quot;A repair in operation costs 100 times more than in design.&quot; It is said to come from an institute of IBM. People have followed the trail of this number, and a newspaper wrote about it in 2021: it ends at old notes for a training course, and nobody could show a study. That later is dearer is easy to believe: more people, more meetings, customers who must be told. How much dearer, only your own tickets can say.</p>
<h2 id="s-which-activity-fits-where">Which activity fits where</h2>
<p>Security work that comes only at the end finds everything late. So each phase gets its own small part. This is a <strong>secure SDLC</strong>. Because the phases are usually drawn from left to right, people call it <strong>shift left</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Phase</th>
<th>Security activity</th>
<th>What it needs</th>
<th>More in</th>
</tr>
</thead>
<tbody><tr>
<td>Requirements</td>
<td>Abuse stories, security requirements</td>
<td>Wishes</td>
<td>Lab 2</td>
</tr>
<tr>
<td>Design</td>
<td>Threat modelling, design review</td>
<td>A plan</td>
<td>Labs 3 to 9</td>
</tr>
<tr>
<td>Build</td>
<td>Code review, static scan, check of the parts, search for secrets</td>
<td>Code</td>
<td>Labs 10 and 12</td>
</tr>
<tr>
<td>Test</td>
<td>Dynamic scan, penetration test</td>
<td>A running program</td>
<td>Lab 11</td>
</tr>
<tr>
<td>Release</td>
<td>Signature, parts list, a last look at the settings</td>
<td>A finished version</td>
<td>Lab 11</td>
</tr>
<tr>
<td>Operate</td>
<td>Read reports, repair, measure, learn</td>
<td>Users</td>
<td>Lab 13</td>
</tr>
</tbody></table></div>
<p>Two rules help you to place an activity:</p>
<ol>
<li><strong>It can only see what exists.</strong> A scan of the code needs code. A dynamic scan needs a shop that runs.</li>
<li><strong>It cannot see what is born later.</strong> A scan in the build phase knows nothing about a wrong setting on the server.</li>
</ol>
<p>That is why no single activity is enough, and why the checks on the right side stay, also when you shift left.</p>
<h2 id="s-machines-and-people">Machines and people</h2>
<p>Some activities can be done by a machine, for every change, day and night: the static scan, the check of the parts, the search for secrets, the dynamic scan. Let machines do them. Their work is cheap, and they never forget.</p>
<p>A machine cannot ask &quot;Should a visitor be allowed to do this at all?&quot; For that you need people, a drawing and a little time. The largest part of this module is about that hour.</p>
<h2 id="s-the-ssdf-in-one-table">The SSDF in one table</h2>
<p>The <strong>Secure Software Development Framework</strong> of the American institute NIST (document SP 800-218) lists what a good team does. It does not tell you how, and it fits to waterfall and agile. Large customers and governments ask their suppliers about it. It has four groups:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Group</th>
<th>Name</th>
<th>In plain words</th>
</tr>
</thead>
<tbody><tr>
<td>PO</td>
<td>Prepare the Organization</td>
<td>People, training, roles, tools</td>
</tr>
<tr>
<td>PS</td>
<td>Protect the Software</td>
<td>Nobody changes the code or a version secretly</td>
</tr>
<tr>
<td>PW</td>
<td>Produce Well-Secured Software</td>
<td>Plan, build and check it so that it has few holes. Threat modelling belongs here</td>
</tr>
<tr>
<td>RV</td>
<td>Respond to Vulnerabilities</td>
<td>Find, repair and learn from what slipped through</td>
</tr>
</tbody></table></div>
<p>Version 1.1 is from 2022. A draft of version 1.2 was published in December 2025. The groups stay.</p>
<p>Two other names you will hear: <strong>OWASP SAMM</strong> is a questionnaire that shows how far your team has come, with levels from 0 to 3. The <strong>Security Development Lifecycle</strong> (SDL) of Microsoft was the first big example, and began after the worms of 2001 to 2003.</p>
<h2 id="s-in-a-sprint">In a sprint</h2>
<p>Nobody draws the whole system again every two weeks. At the start of each sprint, the team asks one question for each item: <strong>does this change our picture?</strong> Yes means: a new part, a new kind of data, a new way in, a new supplier. Then twenty minutes in front of the drawing are enough. No means: go on.</p>
<h2 id="s-what-the-window-does">What the window does</h2>
<p><strong>Life Cycle</strong> is a model, not a real tool. In a real project nobody gives you a list of your flaws in advance. It shows one thing: the same flaw, found in another phase, costs something else.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/projects/ssdf" target="_blank" rel="noopener noreferrer">NIST SP 800-218, the Secure Software Development Framework</a></li>
<li><a href="https://owaspsamm.org/model/" target="_blank" rel="noopener noreferrer">OWASP SAMM, the maturity model</a></li>
<li><a href="https://www.theregister.com/2021/07/22/bugs_expense_bs/" target="_blank" rel="noopener noreferrer">The Register: the study behind the famous number might not even exist</a></li>
</ul>
`,module:"29-threat-modelling"},{schema_version:1,id:"02-security-requirements",title:"Requirements and abuse stories",summary:'"The shop must be secure" is a wish that nobody can test. Learn to think like somebody who means harm, and turn each bad idea into one sentence that a tester can check.',track:"core",difficulty:"beginner",estimated_minutes:55,tags:["requirements","user story","abuse case","asvs","acceptance criteria","backlog"],objectives:["Tell a wish from a requirement that can be tested","Write an abuse story: who, what, why","Answer each abuse story with a security requirement","Find requirements in catalogues and contracts","See which story has no answer yet"],standards:{nist:["SP 800-218"],owasp:["ASVS 5.0"],cwe:["CWE-307","CWE-639","CWE-434"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sdlc"],apps:["backlog","terminal","files","editor","guide"],open:["backlog"],banner:!1,notify:{title:"From: Paige Riley",body:'This is the list for version 2 of our shop. I have written "must be secure" on it, and Nora asked me what exactly she should build. I had no answer. Can you help?',icon:"backlog"},files:[{path:"/home/learner/sources/catalogue.csv",age:20,content:`id,level,area,requirement
C-01,1,sign-in,Passwords have at least 15 characters or a second factor is needed
C-02,1,sign-in,A password from a list of stolen passwords is refused
C-03,1,sign-in,The error message does not say whether the account exists
C-04,2,sign-in,Staff need a second factor
C-05,1,sessions,Signing out ends the session on the server
C-06,2,sessions,A session ends after 30 minutes without use
C-07,1,access,Every request checks on the server whether this user may see this record
C-08,1,data,Every connection uses TLS 1.2 or newer
C-09,2,data,Logs contain no passwords and no card numbers
C-10,1,files,The type and the size of an uploaded file are checked on the server
C-11,3,data,Keys are kept in a special device
`},{path:"/home/learner/sources/tidepay-contract.txt",age:200,content:`Contract between Harbourline and Tidepay (excerpt)

4.1  The shop never sees and never stores the number of a card.
4.2  Money goes back only to the card with which the order was paid.
4.3  If a live key is lost or stolen, the shop tells Tidepay within
     24 hours.
4.4  Tidepay may ask once a year how the shop is protected.
`}],sdlc:{backlog:{file:"/home/learner/backlog.csv",next:109,items:[{id:"CH-101",kind:"story",fixed:!0,title:"Sign in",text:"As a customer, I want to sign in with my mail address and a password so that I can see my orders.",crit:`- With the right password, the page with the orders opens.
- With a wrong one, a message appears.`},{id:"CH-102",kind:"story",fixed:!0,title:"See an order",text:"As a customer, I want to open one of my orders by its number so that I see where the parcel is.",crit:"The address `/orders/4711` shows the order 4711."},{id:"CH-103",kind:"story",fixed:!0,title:"Pay by card",text:"As a customer, I want to pay by card through Tidepay so that I do not need an invoice.",crit:"After the payment, the order says `paid`."},{id:"CH-104",kind:"story",fixed:!0,title:"Give money back",text:"As a member of the office, I want to give a customer his money back so that he stays our customer.",crit:"A form with the order number and the amount. The money leaves at once."},{id:"CH-105",kind:"story",fixed:!0,title:"Photo of a broken part",text:"As a customer, I want to upload a photo so that the office can see what is broken.",crit:"The office opens the photo in the browser."},{id:"CH-106",kind:"req",title:"Connection",text:"The shop must use a good encryption.",crit:"",links:["CH-101"]},{id:"CH-107",kind:"req",title:"Storage of passwords",text:"Passwords should be stored safely.",crit:"",links:["CH-101"]},{id:"CH-108",kind:"abuse",fixed:!0,title:"Guess the password",text:"As a thief, I want to try a million passwords from a stolen list so that I get into the accounts of others.",links:["CH-101"]},{id:"CH-109",kind:"req",title:"End of a session",text:"The shop must end a session that has not been used for 30 minutes.",crit:"Sign in, wait 31 minutes, open the page with the orders: the sign-in page appears.",links:["CH-101"]}]}}},checks:[{id:"good",title:"There are three security requirements in the **Backlog**. Only one of them can be tested as it stands. Which?",type:"answer_submitted",prompt:"Number, like CH-101",accept:["CH-109","109"],see:{t:"A wish is not a requirement",id:"s-a-wish-is-not-a-requirement"},near:[{k:"ans",v:"CH-106",html:"&quot;A good encryption&quot;: good for whom? A tester cannot try that."},{k:"ans",v:"CH-107",html:"&quot;Should be stored safely&quot;: what would the tester look for?"},{k:"ans",v:"CH-108",html:"This is an abuse story. Look for the kind <code>Security requirement</code>."}],hints:["Choose <code>Security requirement</code> in the field <code>Show</code>, to see only these.","Which one has a number in the sentence, and a test under <code>Acceptance</code>?","<code>CH-106</code> says &quot;good&quot;, <code>CH-107</code> says &quot;safely&quot;. <strong>CH-109</strong> says 30 minutes."],learnHtml:"Read the three sentences and ask one question: could two testers come to different results? If yes, it is a wish. The yellow number beside an item says how many remarks the careful reader has.",answer:{v:"CH-109"},titleHtml:"There are three security requirements in the <strong>Backlog</strong>. Only one of them can be tested as it stands. Which?"},{id:"conn",title:"Rewrite `CH-106`. Say exactly which encryption every connection needs, and how somebody can test it",type:"simulated_state",condition:"itemLike(req, CH-101, /\\bTLS\\b[\\s\\S]*1\\.[23]|1\\.[23][\\s\\S]*\\bTLS\\b/i)",see:{t:"A wish is not a requirement",id:"s-a-wish-is-not-a-requirement"},near:[{k:"if",cond:"itemLike(req, CH-101, /encrypt/i) && !itemLike(req, CH-101, /tls/i)",html:"Which protocol exactly? The s in https stands for it."}],hints:["Open <code>CH-106</code>. The remarks below the fields disappear when the sentence is good.","Replace &quot;a good encryption&quot; by the name of the protocol and the smallest version that is allowed.","Text: <code>Every connection must use TLS 1.2 or newer.</code> Acceptance: <code>A connection with TLS 1.1 is refused.</code>"],learnHtml:"&quot;Good&quot; changes with the years. A name and a number do not. The usual rule for the web today is TLS 1.2 or newer. Version 1.0 and 1.1 were withdrawn in 2021. Your test can be simple: try an old version, and nothing may answer.",answer:{steps:["Text: <code>Every connection must use TLS 1.2 or newer.</code> Acceptance: <code>A connection with TLS 1.1 is refused.</code>"]},titleHtml:"Rewrite <code>CH-106</code>. Say exactly which encryption every connection needs, and how somebody can test it"},{id:"pw",title:"Rewrite `CH-107`: how must the passwords be stored?",type:"simulated_state",condition:"itemLike(req, CH-101, /(hash|scrypt|argon2|bcrypt|pbkdf2)/i)",see:{t:"A wish is not a requirement",id:"s-a-wish-is-not-a-requirement"},near:[{k:"if",cond:"itemLike(req, CH-101, /encrypt.*password|password.*encrypt/i)",html:"Who can encrypt can also decrypt, and so can a thief who finds the key. For passwords we use a hash."}],hints:["Replace <code>should</code> by <code>must</code>, and <code>safely</code> by the name of a method.","Methods for passwords are Argon2id, scrypt and bcrypt.","Text: <code>The shop must store passwords only as a hash made with Argon2id.</code> Acceptance: <code>The column password in the database begins with $argon2id$ in every line.</code>"],learnHtml:"A password must never be readable, not for a thief and not for you. So the shop keeps a <strong>hash</strong>: a value that can be compared and not turned back. Module 20 shows why it must be a slow one, made for passwords.",answer:{steps:["Text: <code>The shop must store passwords only as a hash made with Argon2id.</code> Acceptance: <code>The column password in the database begins with $argon2id$ in every line.</code>"]},titleHtml:"Rewrite <code>CH-107</code>: how must the passwords be stored?"},{id:"limit",title:"`CH-108` is a story of a thief. Answer it with a new security requirement, linked to `CH-108`, with a number in it",type:"simulated_state",condition:"itemLike(req, CH-108, /^(?=[\\s\\S]*(limit|lock|refus|block|wait|delay|slow|stop|captcha|pause|reject|at most|no more|second factor))(?=[\\s\\S]*(\\d|three|five|ten|twenty))/i)",see:{t:"Every bad idea gets an answer",id:"s-every-bad-idea-gets-an-answer"},near:[{k:"if",cond:"item(req, CH-108)",html:"The sentence is clean and linked. Does it say what the shop does after how many tries?"},{k:"if",cond:"itemLike(req, CH-101, /wrong password|tries|attempts/i)",html:"The answer belongs to the abuse story. Link it to <code>CH-108</code>."}],hints:["<code>New item</code>, kind <code>Security requirement</code>. At the bottom, press on <code>CH-108</code> to link it.","What happens after how many wrong passwords, and for how long?","Text: <code>The shop must refuse an account for 15 minutes after 5 wrong passwords.</code> Acceptance: <code>Type 5 wrong passwords, then the right one: the sign-in is refused.</code>"],learnHtml:"The thief has a list from another website, because many people use one password everywhere. He needs thousands of tries. Your sentence takes the tries away. The number is a decision: too small annoys people, too large helps him.",answer:{steps:["Text: <code>The shop must refuse an account for 15 minutes after 5 wrong passwords.</code> Acceptance: <code>Type 5 wrong passwords, then the right one: the sign-in is refused.</code>"]},titleHtml:"<code>CH-108</code> is a story of a thief. Answer it with a new security requirement, linked to <code>CH-108</code>, with a number in it"},{id:"catalogue",title:"Nobody has to invent everything. `~/sources/catalogue.csv` is a catalogue. How many requirements of level 1 are there about signing in?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"You do not have to invent everything",id:"s-you-do-not-have-to-invent-everything"},near:[{k:"ans",v:"4",html:"One of the four has level 2. Look at the second column."},{k:"prog",name:"grep"}],hints:["<code>cat ~/sources/catalogue.csv</code>. The second column is the level, the third one the area.","<code>grep &#39;,1,sign-in,&#39; ~/sources/catalogue.csv</code>","C-01, C-02 and C-03 are <strong>3</strong> lines. C-04 is level 2."],learnHtml:"A catalogue contains what others have learned. The level says for whom: level 1 is for every shop. The real catalogue for websites is the OWASP ASVS, with hundreds of lines. This is a small one of the same shape.",answer:{v:"3"},titleHtml:"Nobody has to invent everything. <code>~/sources/catalogue.csv</code> is a catalogue. How many requirements of level 1 are there about signing in?"},{id:"contract",title:"Requirements also stand in contracts. How fast must the shop tell Tidepay when a live key is stolen?",type:"answer_submitted",prompt:"Hours",accept:["24","24 hours"],see:{t:"You do not have to invent everything",id:"s-you-do-not-have-to-invent-everything"},near:[{k:"prog",name:"cat"}],hints:["<code>cat ~/sources/tidepay-contract.txt</code>","Look for the paragraph about a lost or stolen key.","Paragraph 4.3 says within <strong>24</strong> hours."],learnHtml:"Paige signed this contract two years ago, and nobody in the team has read it. What stands in it is a requirement all the same, and it comes with a clock. Paragraph 4.2 will help you in a later task.",answer:{v:"24"},titleHtml:"Requirements also stand in contracts. How fast must the shop tell Tidepay when a live key is stolen?"},{id:"snoop",title:"Your turn. Read the story `CH-102`, look at the address in its acceptance, and write the **abuse story** of a curious customer. Link it to `CH-102`",type:"simulated_state",condition:"item(abuse, CH-102)",see:{t:"The story of somebody who means harm",id:"s-the-story-of-somebody-who-means-harm"},near:[{k:"if",cond:"itemLike(abuse, , /order/i) && !item(abuse, CH-102)",html:"The story is good, but it is not linked to <code>CH-102</code>. Open it, and press on <code>CH-102</code> under <code>Linked to</code>."}],hints:["<code>New item</code>, kind <code>Abuse story</code>. It needs: As a ..., I want to ... so that ...","What does a curious customer do with the number in the address?","<code>As a curious customer, I want to change the number in the address so that I see the orders of others.</code> Link it to <code>CH-102</code>."],learnHtml:"Look at the address <code>/orders/4711</code>. It contains a number, and numbers have neighbours. No tool is needed for this idea, only curiosity. This is one of the most frequent holes of the web, and it begins as a missing sentence.",answer:{steps:["<code>As a curious customer, I want to change the number in the address so that I see the orders of others.</code> Link it to <code>CH-102</code>."]},titleHtml:"Your turn. Read the story <code>CH-102</code>, look at the address in its acceptance, and write the <strong>abuse story</strong> of a curious customer. Link it to <code>CH-102</code>"},{id:"owner",title:"Answer your abuse story with a requirement, linked to it: who may see an order?",type:"simulated_state",condition:"chainLike(CH-102, /(own|belong|other customer|only.*(customer|order|account|user)|check|403|404|refus|den(y|ied))/i)",see:{t:"Every bad idea gets an answer",id:"s-every-bad-idea-gets-an-answer"},near:[{k:"if",cond:"itemLike(req, CH-102, /./)",html:"The requirement is linked to the user story. Link it to your abuse story: that is the bad idea which it answers."}],hints:["The shop knows who is signed in, and to whom the order belongs. What must it compare?","Kind <code>Security requirement</code>, linked to the number of <strong>your</strong> abuse story, not to <code>CH-102</code>.","<code>The server must check for each order that it belongs to the customer who is signed in.</code> Acceptance: <code>Sign in as Lily and open an order of Tyler: the page says 404.</code>"],learnHtml:"The number may stay in the address. What is missing is a check. It must happen on the server, for each request, because whatever happens in the browser belongs to the visitor. The requirement is linked to your abuse story, and that one to the user story.",answer:{steps:["<code>The server must check for each order that it belongs to the customer who is signed in.</code> Acceptance: <code>Sign in as Lily and open an order of Tyler: the page says 404.</code>"]},titleHtml:"Answer your abuse story with a requirement, linked to it: who may see an order?"},{id:"refund",title:"`CH-104` gives money away. Who could abuse this, perhaps from inside? Write an abuse story and a requirement that stops it",type:"simulated_state",condition:"chainLike(CH-104, /(second|two |approv|confirm|same card|original card|card (with|that|used)|limit|more than|log|record|four.eyes|another (person|member|employee))/i)",see:{t:"Every bad idea gets an answer",id:"s-every-bad-idea-gets-an-answer"},near:[{k:"if",cond:"item(abuse, CH-104) && !chainLike(CH-104, /./)",html:"The abuse story stands. Now write the requirement and link it to the number of that story."},{k:"if",cond:"chainLike(CH-104, /./)",html:"Your chain is complete, but does the sentence stop the money? Think of a second person, an amount, the original card, or a log."}],hints:["Who may use this form? What if he types in an order of a friend, or a very large amount?","Abuse story, linked to <code>CH-104</code>: <code>As a member of the office, I want to send money to my own card so that I earn more.</code>","Requirement, linked to it: <code>The shop must send money back only to the card with which the order was paid.</code> Acceptance: <code>The form has no field for a card number.</code>"],learnHtml:"Here nobody has to break in. The person sits in the office and has the form in front of him, and &quot;the money leaves at once&quot;. Good rules protect the honest ones, too: whoever cannot do it alone cannot be suspected.",answer:{steps:["Requirement, linked to it: <code>The shop must send money back only to the card with which the order was paid.</code> Acceptance: <code>The form has no field for a card number.</code>"]},titleHtml:"<code>CH-104</code> gives money away. Who could abuse this, perhaps from inside? Write an abuse story and a requirement that stops it"},{id:"photo",title:"`CH-105` takes files from strangers. Again: one abuse story, one requirement",type:"simulated_state",condition:"chainLike(CH-105, /(MB|megabyte|kb|size|type|jpe?g|png|format|extension|scan|download|rename|only (images|photos|pictures))/i)",see:{t:"The story of somebody who means harm",id:"s-the-story-of-somebody-who-means-harm"},near:[{k:"if",cond:"item(abuse, CH-105) && !chainLike(CH-105, /./)",html:"The abuse story stands. The requirement must be linked to it, not to <code>CH-105</code>."}],hints:["What else can a file be, if nobody checks it? And how large?","Abuse story, linked to <code>CH-105</code>: <code>As a stranger, I want to upload a program instead of a photo so that somebody in the office starts it.</code>","Requirement, linked to it: <code>The shop must refuse every file that is not a JPEG or PNG of at most 5 MB.</code> Acceptance: <code>Upload a text file with the name photo.png: it is refused.</code>"],learnHtml:"Somebody in the office opens every file that a stranger sends. The word &quot;photo&quot; stands only in the story, not in the code. Decide what is allowed, not what is forbidden: the list of allowed things is short, and the other one never ends.",answer:{steps:["Requirement, linked to it: <code>The shop must refuse every file that is not a JPEG or PNG of at most 5 MB.</code> Acceptance: <code>Upload a text file with the name photo.png: it is refused.</code>"]},titleHtml:"<code>CH-105</code> takes files from strangers. Again: one abuse story, one requirement"},{id:"trace",title:"`~/backlog.csv` is a copy of the list. Which story has no abuse story yet?",type:"answer_submitted",prompt:"Number, like CH-101",accept:["CH-103","103"],see:{t:"Every bad idea gets an answer",id:"s-every-bad-idea-gets-an-answer"},near:[{k:"ans",v:"CH-101",html:"The thief with the million passwords belongs to it: <code>CH-108</code>."},{k:"prog",name:"grep"}],hints:["<code>cat ~/backlog.csv</code>. The second column is the kind, the fourth one the links.","<code>grep ,abuse, ~/backlog.csv</code> shows which stories have one. Which of CH-101 to CH-105 is missing?","<strong>CH-103</strong>, Pay by card."],learnHtml:"Now read the chain in the other direction. A story to which no abuse story is linked is one that nobody has looked at with bad eyes. This one can wait until lab 7, but now everybody can see the gap.",answer:{v:"CH-103"},titleHtml:"<code>~/backlog.csv</code> is a copy of the list. Which story has no abuse story yet?"},{id:"sprint",title:"The next sprint begins. Take **See an order** into it, together with the security requirement that belongs to it",type:"simulated_state",condition:"insprint(CH-102) && reqsprint(CH-102)",see:{t:"Into the sprint, together",id:"s-into-the-sprint-together"},near:[{k:"if",cond:"insprint(CH-102)",html:"The story is in. Without its requirement, it goes live without the check. Put that one in as well."}],hints:["Open the story <code>CH-102</code> and press <code>Put into the sprint</code>.","Then open the requirement that answers your abuse story about the orders, and do the same.","In the field <code>Show</code>, the entry <code>This sprint</code> shows whether both are there."],learnHtml:"Four items would fit into this sprint, and the team begins with one story. It is finished only when its requirement is fulfilled as well. So both go in together.",answer:{steps:["In the field <code>Show</code>, the entry <code>This sprint</code> shows whether both are there."]},titleHtml:"The next sprint begins. Take <strong>See an order</strong> into it, together with the security requirement that belongs to it"}],flags:[],quiz:[{id:"q1",prompt:"Which of these sentences is a requirement that a tester can check?",options:["Security is important to us","The shop must refuse a file larger than 5 MB","The shop must protect customer data in an adequate way, following modern standards","The shop should be hard to hack"],correct:1,explanation:"A tester takes a file of 6 MB and tries it. For the other sentences, two people would never agree whether they are fulfilled.",promptHtml:"Which of these sentences is a requirement that a tester can check?",optionsHtml:["Security is important to us","The shop must refuse a file larger than 5 MB","The shop must protect customer data in an adequate way, following modern standards","The shop should be hard to hack"],explHtml:"A tester takes a file of 6 MB and tries it. For the other sentences, two people would never agree whether they are fulfilled."},{id:"q2",prompt:"What is different in an abuse story?",options:["It describes a mistake in the code","It describes a wish that must not come true","It is written after an attack","It is longer than a normal story, and only security people may read it"],correct:1,explanation:"It has the same shape as a user story: who, what, why. But the team works on it until this person does not get what he wants.",promptHtml:"What is different in an abuse story?",optionsHtml:["It describes a mistake in the code","It describes a wish that must not come true","It is written after an attack","It is longer than a normal story, and only security people may read it"],explHtml:"It has the same shape as a user story: who, what, why. But the team works on it until this person does not get what he wants."},{id:"q3",prompt:'In a security review you find: "CH-104: a member of the office sends money to his own card." Who is the attacker?',options:["An outsider","Somebody who is allowed in","Nobody, because employees are trusted","The company that handles the cards"],correct:1,explanation:"Insiders need no trick to get in. Rules such as a second person and money only to the original card help here, and a log that nobody can change.",promptHtml:"In a security review you find: &quot;CH-104: a member of the office sends money to his own card.&quot; Who is the attacker?",optionsHtml:["An outsider","Somebody who is allowed in","Nobody, because employees are trusted","The company that handles the cards"],explHtml:"Insiders need no trick to get in. Rules such as a second person and money only to the original card help here, and a log that nobody can change."},{id:"q4",prompt:"Where does OWASP ASVS help?",options:["It is a catalogue of requirements","It writes the code for the sign-in","It attacks your shop and writes a report about it","It is a law in the European Union"],correct:0,explanation:"The Application Security Verification Standard has hundreds of testable sentences in three levels. You pick those that fit, and add your own from the abuse stories.",promptHtml:"Where does OWASP ASVS help?",optionsHtml:["It is a catalogue of requirements","It writes the code for the sign-in","It attacks your shop and writes a report about it","It is a law in the European Union"],explHtml:"The Application Security Verification Standard has hundreds of testable sentences in three levels. You pick those that fit, and add your own from the abuse stories."},{id:"q5",prompt:'The team takes the story "Photo of a broken part" into the sprint, and leaves its security requirement for later. What happens?',options:["The tester will notice it","The requirement becomes part of the story by itself when the sprint ends","Nothing, because both are in the list","The feature goes live without its protection"],correct:3,explanation:"Later often means never. A story and its requirements travel together, and the story is only finished when both are.",promptHtml:"The team takes the story &quot;Photo of a broken part&quot; into the sprint, and leaves its security requirement for later. What happens?",optionsHtml:["The tester will notice it","The requirement becomes part of the story by itself when the sprint ends","Nothing, because both are in the list","The feature goes live without its protection"],explHtml:"Later often means never. A story and its requirements travel together, and the story is only finished when both are."}],groups:[{title:"From wishes to requirements",checks:["good","conn","pw","limit"]},{title:"Where they come from",checks:["catalogue","contract"]},{title:"Think like somebody who means harm",checks:["snoop","owner","refund","photo"]},{title:"Nothing forgotten",checks:["trace","sprint"]}],walk:`<ol>
<li><strong>CH-109</strong> has a number and a test. The other two are wishes.</li>
<li>CH-106: &quot;Every connection must use TLS 1.2 or newer.&quot; Test: try to connect with TLS 1.1.</li>
<li>CH-107: &quot;The shop must store passwords only as a hash made with Argon2id.&quot;</li>
<li>New item, kind <code>Security requirement</code>, linked to CH-108: &quot;The shop must refuse an account for 15 minutes after 5 wrong passwords.&quot;</li>
<li><code>grep &#39;,1,sign-in,&#39; ~/sources/catalogue.csv</code> shows <strong>3</strong> lines.</li>
<li>Paragraph 4.3 of the contract: <strong>24</strong> hours.</li>
<li>New item, kind <code>Abuse story</code>, linked to CH-102: &quot;As a curious customer, I want to change the number in the address so that I see the orders of others.&quot;</li>
<li>A requirement, linked to your abuse story: &quot;The server must check for each order that it belongs to the customer who is signed in.&quot;</li>
<li>The same for the money: an employee who pays himself, and money only to the original card.</li>
<li>The same for the photos: a program instead of a picture, and only JPEG or PNG up to 5 MB.</li>
<li>No abuse story is linked to <strong>CH-103</strong>.</li>
<li>Open <code>See an order</code> and its requirement, and press <code>Put into the sprint</code> for both.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a requirement is, and why &quot;secure&quot; is none</li>
<li>How to write an abuse story</li>
<li>Where good security requirements come from</li>
<li>How to see that something was forgotten</li>
</ul>
<h2 id="s-a-list-that-everybody-works-from">A list that everybody works from</h2>
<p>A team keeps all its work in one list, the <strong>backlog</strong>. Each line is an <strong>item</strong> with a number. Real tools for this are Jira, Azure Boards, GitHub Issues and many others. The most common item is the <strong>user story</strong>. It has always the same shape:</p>
<blockquote>
<p>As a <strong>customer</strong>, I want to <strong>open an order by its number</strong> so that <strong>I see where the parcel is</strong>.</p>
</blockquote>
<p>Who, what, why. Below it stand the <strong>acceptance criteria</strong>: what somebody can try to see that the story is finished.</p>
<p>A story tells what the software shall do. It never tells what must <em>not</em> happen. So it is no surprise that nobody builds it.</p>
<h2 id="s-a-wish-is-not-a-requirement">A wish is not a requirement</h2>
<p>&quot;The shop must be secure.&quot; Nora cannot build this, and nobody can test it. A <strong>security requirement</strong> is one sentence that is either fulfilled or not.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Wish</th>
<th>Requirement</th>
</tr>
</thead>
<tbody><tr>
<td>Use a good encryption</td>
<td>Every connection must use TLS 1.2 or newer</td>
</tr>
<tr>
<td>Store passwords safely</td>
<td>The shop must store passwords only as a hash made with Argon2id</td>
</tr>
<tr>
<td>Sessions must not be too long</td>
<td>The shop must end a session that has not been used for 30 minutes</td>
</tr>
</tbody></table></div>
<p>Five rules for the sentence:</p>
<ol>
<li>It contains <strong>must</strong>. &quot;Should&quot; and &quot;could&quot; are wishes.</li>
<li>It says <strong>who or what</strong> must do <strong>which thing</strong>.</li>
<li>It has a number or a name instead of a word like <em>good, safe, strong, fast, appropriate</em>.</li>
<li><strong>One</strong> requirement for each sentence.</li>
<li>Somebody can <strong>test</strong> it. Write down how. If you cannot think of a test, the sentence is not finished.</li>
</ol>
<p>The Backlog of this lab has a careful reader who looks at your sentence while you write. He knows words, not meaning. Whether the sentence makes sense is up to you.</p>
<h2 id="s-the-story-of-somebody-who-means-harm">The story of somebody who means harm</h2>
<p>Now turn the user story round. Who would like to use this for something else?</p>
<blockquote>
<p>As a <strong>thief</strong>, I want to <strong>try a million passwords from a stolen list</strong> so that <strong>I get into the accounts of others</strong>.</p>
</blockquote>
<p>This is an <strong>abuse story</strong>. In older books it is called an <em>abuse case</em> or <em>misuse case</em>. It is no guide for an attack. It says in one sentence what somebody wants, and the team works on it until he does not get it.</p>
<p>Take these people through every story:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Who</th>
<th>What he may want</th>
</tr>
</thead>
<tbody><tr>
<td>A stranger</td>
<td>Get in, or stop everything</td>
</tr>
<tr>
<td>A curious customer</td>
<td>See what belongs to others</td>
</tr>
<tr>
<td>A dishonest customer</td>
<td>Pay less, get money back twice</td>
</tr>
<tr>
<td>An employee with a grudge</td>
<td>Take data along, hide something</td>
</tr>
<tr>
<td>A tired employee</td>
<td>Nothing bad, he clicks on the wrong button</td>
</tr>
</tbody></table></div>
<p>And look at three places in each story:</p>
<ul>
<li><strong>Every number in an address.</strong> <code>/orders/4711</code>. What about 4712?</li>
<li><strong>Every amount of money.</strong> Can it be negative? Who decides? Who sees it?</li>
<li><strong>Everything that comes from outside</strong>, above all files. How large, which kind, and who opens it?</li>
</ul>
<h2 id="s-every-bad-idea-gets-an-answer">Every bad idea gets an answer</h2>
<p>An abuse story without an answer is only a bad dream. For each one, write at least one requirement and <strong>link</strong> them. The chain is then:</p>
<pre><code>CH-101  Sign in                    the story
  CH-108  Guess the password         what somebody does with it
    CH-110  At most 5 wrong tries      what we build against it
</code></pre>
<p>This is called <strong>traceability</strong>. When Nora asks in a year why this rule exists, the chain gives the answer. And you can read it in the other direction: a story without an abuse story is a story that nobody has thought about.</p>
<p>Good answers for this shop:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Abuse story</th>
<th>A requirement</th>
</tr>
</thead>
<tbody><tr>
<td>Try a million passwords</td>
<td>After 5 wrong passwords, the shop must refuse this account for 15 minutes</td>
</tr>
<tr>
<td>Open the orders of others</td>
<td>The server must check for each order that it belongs to the customer who is signed in</td>
</tr>
<tr>
<td>An employee sends money to himself</td>
<td>The shop must send money back only to the card with which the order was paid</td>
</tr>
<tr>
<td></td>
<td>An amount of more than £100 must be confirmed by a second person</td>
</tr>
<tr>
<td>Upload a program instead of a photo</td>
<td>The shop must refuse every file that is not a JPEG or PNG of at most 5 MB</td>
</tr>
</tbody></table></div>
<p>A lock for an account has a price: somebody can lock out others on purpose. Many shops slow down the tries, or ask for a second factor. Such side effects belong into the talk with the team.</p>
<h2 id="s-you-do-not-have-to-invent-everything">You do not have to invent everything</h2>
<p>Requirements come from four places:</p>
<ol>
<li><strong>Your abuse stories.</strong> Nobody else knows your shop.</li>
<li><strong>Catalogues.</strong> The best known one for websites is the <strong>OWASP ASVS</strong>, the Application Security Verification Standard. Version 5.0 is from May 2025. It has three levels: level 1 is for everybody, level 3 for a bank or a hospital. For mobile apps there is the <strong>MASVS</strong>. The small catalogue of this lab has the same shape.</li>
<li><strong>Contracts and laws.</strong> Customers, payment services and data protection demand things with deadlines. Module 19 tells about privacy.</li>
<li><strong>Your own past.</strong> Every incident gives you one requirement for free.</li>
</ol>
<p>How to store passwords and how to stop these attacks in code is the subject of the modules about cryptography and the OWASP Top 10. Here you decide <em>that</em> it must be done.</p>
<h2 id="s-into-the-sprint-together">Into the sprint, together</h2>
<p>A story and its security requirement go into the same sprint. If the story goes first and the protection &quot;later&quot;, the shop runs without protection, and later never comes. Many teams write the requirement directly into the acceptance criteria of the story. Then the story cannot be finished without it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://owasp.org/www-project-application-security-verification-standard/" target="_blank" rel="noopener noreferrer">OWASP Application Security Verification Standard</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Abuse_Case_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Cheat Sheet: Abuse Case</a></li>
<li><a href="https://pages.nist.gov/800-63-4/sp800-63b.html" target="_blank" rel="noopener noreferrer">NIST SP 800-63B, about passwords and sign-in</a></li>
</ul>
`,module:"29-threat-modelling"},{schema_version:1,id:"03-data-flow-diagrams",title:"Draw how the data flows",summary:"Nobody can protect what nobody has drawn. Repair a wrong picture of the web shop, complete it with five simple shapes, and mark the lines where trust ends.",track:"core",difficulty:"beginner",estimated_minutes:60,tags:["threat modelling","data flow diagram","dfd","trust boundary","scope"],objectives:["Read and draw a data flow diagram","Know the rules that such a diagram must follow","Draw trust boundaries and see which flows cross them","Say what is out of scope and why"],standards:{nist:["SP 800-154","SP 800-218"],owasp:["Threat Modeling Process"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sdlc"],apps:["soundings","terminal","files","editor","guide"],open:["soundings"],banner:!1,notify:{title:"From: Nora Webb",body:"Jason has begun to draw the shop, on a Friday afternoon. I think that some arrows are wrong. My notes on how it really works are in ~/notes. Can you finish it?",icon:"soundings"},files:[{path:"/home/learner/notes/how-it-works.md",age:1,content:`# How the shop really works (Nora)

1. The customer sends an order to the web shop.
2. The web shop writes the order into the store Orders. Later it reads
   it there, and shows the customer the order status. The customer never
   touches the store himself.
3. For the money, the web shop sends a payment request to Tidepay, and
   Tidepay sends back the result. Tidepay is another company.
4. The web shop hands the mail address and the order number to the mail
   sender. That one sends a confirmation to the customer.
5. A small program, the nightly copy, reads all orders and writes them
   into the store Order copies. If something breaks, the same program
   reads the copies and brings them back.
6. The warehouse screen reads the open orders and shows them to the
   warehouse team as a packing list.

# Where it stands

Everything that we run ourselves stands on our servers in the server room.
The warehouse team sits in the office network.
Customers and Tidepay are somewhere on the internet, and we talk to both
of them with https.
`}],sdlc:{model:{title:"Harbourline Chandlery",file:"/home/learner/model/shop.json",brief:"Jason's drawing. **Nora:** my notes on how it really works are in `~/notes/how-it-works.md`.",alias:{"Web shop":["shop","webshop"],Orders:["order","orders store"],"Order copies":["copies","order copy"],"Nightly copy":["night copy","nightly copies","copy program"],"Mail sender":["mailer","mail"],"Warehouse team":["warehouse","warehouse staff"],"Warehouse screen":["screen"],"Our servers":["servers","server room","our server"],"Office network":["office","office net"],Customer:["customers"],Tidepay:["tide pay"]},start:{elements:[{type:"actor",name:"Customer",x:24,y:75},{type:"process",name:"Web shop",x:230,y:50},{type:"store",name:"Orders",x:640,y:77},{type:"store",name:"Order copies",x:640,y:407},{type:"process",name:"Mail sender",x:230,y:380}],flows:["Customer > Web shop: order","Orders > Customer: order status","Orders > Order copies: all orders","Web shop > Mail sender: data","Web shop > Orders: order"]}}}},checks:[{id:"stores",title:"Look at the drawing in **Soundings**. How many data stores does it have?",detail:"The model is also a file: `~/model/shop.json`",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Five shapes",id:"s-five-shapes"},near:[{k:"ans",v:"3",html:"A circle is a process. Look for two parallel lines."},{k:"ans",v:"5",html:"These are all elements together. How many of them are stores?"}],hints:["A store has a line above and a line below, and no sides.","<code>Orders</code> is one of them. Is there another one further down?","<strong>2</strong>: Orders and Order copies."],learnHtml:"Circles work, rectangles are strangers, and between two parallel lines data rests. A store can be a database, a file or a log. Look at the shapes, not at the names: a name can be misleading.",answer:{v:"2"},titleHtml:"Look at the drawing in <strong>Soundings</strong>. How many data stores does it have?",detailHtml:"The model is also a file: <code>~/model/shop.json</code>"},{id:"broken",title:"Press `Check the diagram`. How many remarks does the list have?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"The rules",id:"s-the-rules"},near:[{k:"ans",v:"5",html:"Have you changed something already? At the beginning, there are four."},{k:"ans",v:"3",html:"One remark is about a store that nobody reads. Count again."}],hints:["The button is in the bar above the drawing.","The list appears on the right, below the title of the model.","The list has <strong>4</strong> remarks."],learnHtml:"Before you draw anything new, see what is wrong. The check knows the grammar of these diagrams. Each remark can be pressed, and shows the place. Read all of them: they tell you what Jason has forgotten.",answer:{v:"4"},titleHtml:"Press <code>Check the diagram</code>. How many remarks does the list have?"},{id:"direct",title:"In Jason's drawing, the customer reads directly from the store. Correct it: the web shop reads from `Orders`, and shows the customer the status",type:"simulated_state",condition:"nolink(Orders > Customer) && nolink(Customer > Orders) && link(Orders > Web shop) && link(Web shop > Customer) && link(Web shop > Orders)",see:{t:"The rules",id:"s-the-rules"},near:[{k:"if",cond:"link(Orders > Customer) && link(Orders > Web shop)",html:"The old arrow is still there. Choose it and press <code>Delete</code>."},{k:"if",cond:"nolink(Orders > Customer) && link(Orders > Web shop) && nolink(Web shop > Customer)",html:"Now the shop knows the status. How does the customer get it?"},{k:"if",cond:"nolink(Orders > Customer) && nolink(Orders > Web shop) && link(Web shop > Customer)",html:"Where does the web shop read the status? An arrow from the store is missing."}],hints:["Choose the arrow between <code>Orders</code> and <code>Customer</code> and press <code>Delete</code>.","Then choose <code>Orders</code>. Below <code>New flow from here</code>, choose <code>Web shop</code>, and name the data.","You need two new arrows: <code>Orders</code> to <code>Web shop</code> (order), and <code>Web shop</code> to <code>Customer</code> (order status)."],learnHtml:"In the drawing, the customer reads in our database. Is that true? Nora&#39;s notes say no: the web shop reads, and shows only the status. If this arrow were real, it would be the largest hole in the shop.",answer:{steps:["You need two new arrows: <code>Orders</code> to <code>Web shop</code> (order), and <code>Web shop</code> to <code>Customer</code> (order status)."]},titleHtml:"In Jason&#39;s drawing, the customer reads directly from the store. Correct it: the web shop reads from <code>Orders</code>, and shows the customer the status"},{id:"copy",title:"Data cannot walk from store to store. Add the process `Nightly copy` between `Orders` and `Order copies`, with all of its flows",detail:"Paragraph 5 of Nora's notes: it writes the copies, and it can bring them back",type:"simulated_state",condition:"nolink(Orders > Order copies) && el(process, Nightly copy) && link(Orders > Nightly copy) && link(Nightly copy > Order copies) && link(Order copies > Nightly copy)",see:{t:"The rules",id:"s-the-rules"},near:[{k:"if",cond:"el(store, Nightly copy) || el(actor, Nightly copy)",html:"The nightly copy is a program that does something. Which shape is that?"},{k:"if",cond:"link(Nightly copy > Order copies) && nolink(Order copies > Nightly copy)",html:"The copies are written. Paragraph 5 also says how they come back."},{k:"if",cond:"link(Orders > Order copies) && el(process, Nightly copy)",html:"The old arrow between the two stores is still there. Delete it."}],hints:["Delete the arrow between the stores. Then press <code>Process</code> in the bar and type the name.","Three arrows: from <code>Orders</code> to the program, from the program to <code>Order copies</code>, and one for bringing back.","The third one goes from <code>Order copies</code> to <code>Nightly copy</code>, for example with the name <code>copies to restore</code>."],learnHtml:"Between two stores there is always a program that does the work. It has rights, it can fail, and it can be attacked. If it is missing in the picture, nobody asks about it. And a copy that nobody ever reads back is no backup.",answer:{steps:["The third one goes from <code>Order copies</code> to <code>Nightly copy</code>, for example with the name <code>copies to restore</code>."]},titleHtml:"Data cannot walk from store to store. Add the process <code>Nightly copy</code> between <code>Orders</code> and <code>Order copies</code>, with all of its flows",detailHtml:"Paragraph 5 of Nora&#39;s notes: it writes the copies, and it can bring them back"},{id:"mail",title:"The mail sender swallows everything. Where does its mail go? And one flow is only called `data`: give it a name that says what moves there",type:"simulated_state",condition:"link(Mail sender > Customer) && linkLike(Web shop > Mail sender, /mail|address|order|number/i)",see:{t:"Five shapes",id:"s-five-shapes"},near:[{k:"if",cond:"link(Mail sender > Customer) && linkLike(Web shop > Mail sender, /^\\s*data\\s*$/i)",html:"The mail goes out. Now the arrow that is still called <code>data</code>."},{k:"if",cond:"link(Mail sender > Customer) && !linkLike(Web shop > Mail sender, /mail|address|order|number/i)",html:"Say exactly what moves on this arrow. Nora&#39;s notes name two things in paragraph 4."},{k:"if",cond:"linkLike(Web shop > Mail sender, /mail|address|order/i)",html:"The name is good. Now the way of the mail to the customer."}],hints:["Paragraph 4 of the notes says what the mail sender gets, and to whom it sends.","Choose the arrow between <code>Web shop</code> and <code>Mail sender</code>, and change its name.","Name: <code>mail address and order number</code>. New arrow: from <code>Mail sender</code> to <code>Customer</code>, for example <code>confirmation</code>."],learnHtml:"Two mistakes at one place. A process without an output is a black hole. And the name <code>data</code> says nothing. In the next lab you will ask whether a stranger may read this. For a mail address, everybody knows the answer.",answer:{steps:["Name: <code>mail address and order number</code>.","New arrow: from <code>Mail sender</code> to <code>Customer</code>, for example <code>confirmation</code>."]},titleHtml:"The mail sender swallows everything. Where does its mail go? And one flow is only called <code>data</code>: give it a name that says what moves there"},{id:"tidepay",title:"Add `Tidepay` with the right shape, and both flows between it and the web shop",type:"simulated_state",condition:"el(actor, Tidepay) && link(Web shop > Tidepay) && link(Tidepay > Web shop)",see:{t:"Five shapes",id:"s-five-shapes"},near:[{k:"if",cond:"el(process, Tidepay)",html:"A process is a program of ours. Does Harbourline run Tidepay?"},{k:"if",cond:"link(Web shop > Tidepay) && nolink(Tidepay > Web shop)",html:"A question and its answer are two arrows. How does the shop learn that the money has come?"}],hints:["Which shape is for everything that we do not control?","<code>External entity</code>, with the name <code>Tidepay</code>.","Arrows: <code>Web shop</code> to <code>Tidepay</code> (payment request), and <code>Tidepay</code> to <code>Web shop</code> (result)."],learnHtml:"Tidepay runs programs and stores of its own. But we do not see them, and we cannot change them. For us it is a box: something goes in, something comes out. What is not ours gets the shape of a stranger.",answer:{steps:["Arrows: <code>Web shop</code> to <code>Tidepay</code> (payment request), and <code>Tidepay</code> to <code>Web shop</code> (result)."]},titleHtml:"Add <code>Tidepay</code> with the right shape, and both flows between it and the web shop"},{id:"ware",title:"Add the warehouse: the `Warehouse screen`, the `Warehouse team`, and the two flows of paragraph 6",type:"simulated_state",condition:"el(process, Warehouse screen) && el(actor, Warehouse team) && link(Orders > Warehouse screen) && link(Warehouse screen > Warehouse team)",see:{t:"Five shapes",id:"s-five-shapes"},near:[{k:"if",cond:"el(process, Warehouse team)",html:"People are not a program of ours. Which shape is for persons?"},{k:"if",cond:"el(store, Warehouse screen)",html:"The screen keeps nothing. It reads and shows."},{k:"if",cond:"link(Orders > Warehouse team)",html:"People do not read directly in a store. The screen stands in between."}],hints:["The screen is a process, and the team is an external entity.","<code>Orders</code> to <code>Warehouse screen</code> (open orders), <code>Warehouse screen</code> to <code>Warehouse team</code> (packing list).","Add both shapes, then choose <code>Orders</code> and draw the first arrow, then the screen and draw the second one."],learnHtml:"The people in the warehouse see a list of what they must pack. Again: a program reads the store, and shows something to people. The people themselves are an external entity, although they work here. The program cannot control what they do.",answer:{steps:["Add both shapes, then choose <code>Orders</code> and draw the first arrow, then the screen and draw the second one."]},titleHtml:"Add the warehouse: the <code>Warehouse screen</code>, the <code>Warehouse team</code>, and the two flows of paragraph 6"},{id:"clean",title:"Check the diagram again, until no remark is left",type:"simulated_state",condition:"sd.checked == 0 && clean(diagram)",see:{t:"The rules",id:"s-the-rules"},near:[{k:"if",cond:"sd.checked > 0 && sd.checked < 4",html:"Only a few remarks are left. Press on one of them, and the place in the drawing is chosen."}],hints:["Press <code>Check the diagram</code>. Each remark can be pressed.","Typical leftovers: an arrow without a name, or an element with only one arrow.","Give every arrow a name that says which data moves, and press the button once more."],learnHtml:"Now the grammar is right. This does not mean that the picture is complete. Nora would look at it and say: &quot;What about the test server?&quot; In a real project, you now show the drawing to everybody who runs a part of it.",answer:{steps:["Give every arrow a name that says which data moves, and press the button once more."]},titleHtml:"Check the diagram again, until no remark is left"},{id:"zone",title:"Now the first **trust boundary**. Name it `Our servers`, and bring everything inside that Harbourline runs itself",type:"simulated_state",condition:"inside(Web shop, Our servers) && inside(Orders, Our servers) && inside(Order copies, Our servers) && inside(Nightly copy, Our servers) && inside(Mail sender, Our servers) && inside(Warehouse screen, Our servers) && !inside(Customer, Our servers) && !inside(Tidepay, Our servers) && !inside(Warehouse team, Our servers)",see:{t:"Where trust ends",id:"s-where-trust-ends"},near:[{k:"if",cond:"inside(Customer, Our servers) || inside(Tidepay, Our servers) || inside(Warehouse team, Our servers)",html:"Somebody is inside who does not belong there. Do we run the customer, Tidepay, or the people in the warehouse?"},{k:"if",cond:"inside(Web shop, Our servers) && !inside(Order copies, Our servers)",html:"Some of our parts still stand outside. Choose each one, and look at the field <code>Inside the boundary</code>."}],hints:["Press <code>Trust boundary</code> in the bar and type the name <code>Our servers</code>.","Pull it by the green corner over the elements. Or choose an element, and use the field <code>Inside the boundary</code>.","Inside: Web shop, Orders, Order copies, Nightly copy, Mail sender, Warehouse screen. Outside: Customer, Tidepay, Warehouse team."],learnHtml:"Everything inside this box is run by us: we choose the programs, the updates and the people with a key. Whatever comes from outside may be a lie. The box is no wall. It shows where one is needed.",answer:{steps:["Inside: Web shop, Orders, Order copies, Nightly copy, Mail sender, Warehouse screen.","Outside: Customer, Tidepay, Warehouse team."]},titleHtml:"Now the first <strong>trust boundary</strong>. Name it <code>Our servers</code>, and bring everything inside that Harbourline runs itself"},{id:"office",title:"The warehouse team is not on the internet, and not in the server room. Draw a second boundary, `Office network`, around the team",type:"simulated_state",condition:"inside(Warehouse team, Office network) && !inside(Customer, Office network) && !inside(Tidepay, Office network) && !inside(Web shop, Office network) && crosses(Warehouse screen > Warehouse team)",see:{t:"Where trust ends",id:"s-where-trust-ends"},near:[{k:"if",cond:"inside(Warehouse team, Our servers)",html:"The team sits in the office, not in the server room."},{k:"if",cond:"el(zone, Office network) && !inside(Warehouse team, Office network)",html:"The boundary exists. Bring the team inside."}],hints:["Add another <code>Trust boundary</code> and name it <code>Office network</code>.","Only the <code>Warehouse team</code> belongs inside.","Choose <code>Warehouse team</code>, and in the field <code>Inside the boundary</code> choose <code>Office network</code>."],learnHtml:"The office has guests, private phones and a printer that nobody knows. It deserves more trust than the internet, and less than the server room. So it gets a boundary of its own, and the packing list must cross two lines.",answer:{steps:["Choose <code>Warehouse team</code>, and in the field <code>Inside the boundary</code> choose <code>Office network</code>."]},titleHtml:"The warehouse team is not on the internet, and not in the server room. Draw a second boundary, <code>Office network</code>, around the team"},{id:"public",title:"Four flows between the web shop and the outside use the internet. Mark each of them as `Over a public network` and `Encrypted on the way`",type:"simulated_state",condition:"prop(Customer > Web shop, pub) && prop(Customer > Web shop, enc) && prop(Web shop > Customer, pub) && prop(Web shop > Customer, enc) && prop(Web shop > Tidepay, pub) && prop(Web shop > Tidepay, enc) && prop(Tidepay > Web shop, pub) && prop(Tidepay > Web shop, enc)",see:{t:"Where trust ends",id:"s-where-trust-ends"},near:[{k:"if",cond:"prop(Customer > Web shop, pub) && !prop(Web shop > Customer, pub)",html:"There are two arrows between the customer and the shop. The way back needs the same marks."},{k:"if",cond:"prop(Customer > Web shop, pub) && prop(Web shop > Customer, pub) && !prop(Tidepay > Web shop, pub)",html:"The customer is done. Now both arrows between the web shop and Tidepay."}],hints:["Choose an arrow. On the right there are two boxes to tick.","Customer to Web shop, Web shop to Customer, Web shop to Tidepay, Tidepay to Web shop.","Tick <code>Encrypted on the way</code> and <code>Over a public network</code> for each of these four."],learnHtml:"Nora writes that you talk to customers and to Tidepay with https. So these arrows go over a public network, and they are encrypted. A small green lock appears beside them. What has no lock is worth a question.",answer:{steps:["Tick <code>Encrypted on the way</code> and <code>Over a public network</code> for each of these four."]},titleHtml:"Four flows between the web shop and the outside use the internet. Mark each of them as <code>Over a public network</code> and <code>Encrypted on the way</code>"},{id:"scope",title:"We cannot look into Tidepay and cannot change it. Mark it as `Out of scope`, and write down the reason",type:"simulated_state",condition:"outside(Tidepay)",see:{t:"Out of scope",id:"s-out-of-scope"},near:[{k:"if",cond:"prop(Tidepay, out) && !outside(Tidepay)",html:"The mark is there. Now write the reason, in at least a few words."}],hints:["Choose <code>Tidepay</code> and tick <code>Out of scope</code>.","A field appears: why do we not look at it?","For example: <code>Another company runs it, and the contract says how they protect it.</code>"],learnHtml:"Leaving something out is allowed, if you say so. Whoever reads the model in a year should see a decision, not a gap. The arrows to and from Tidepay stay in: what you send there, and whether you believe the answer, is your business.",answer:{steps:["For example: <code>Another company runs it, and the contract says how they protect it.</code>"]},titleHtml:"We cannot look into Tidepay and cannot change it. Mark it as <code>Out of scope</code>, and write down the reason"},{id:"report",title:"Save the **Report** as a file. Which flow leaves our servers over the internet and is not encrypted?",type:"answer_submitted",prompt:"From > to",accept:["Mail sender > Customer","/^mail sender\\s*(>|->|to|→)\\s*customer.*$/","/^(mail )?confirmation.*$/"],see:{t:"Where trust ends",id:"s-where-trust-ends"},near:[{k:"ans",v:"Warehouse screen > Warehouse team",html:"This one is not encrypted either, but it ends in our own office network. Which one leaves the house?"},{k:"ans",v:"Mail sender",html:"Right place. Write the arrow with both ends, like: from &gt; to."}],hints:["Tab <code>Report</code>, then <code>Save as a file</code>. Read the part about flows across a boundary.","<code>NOT encrypted</code> stands at two arrows. One of them ends in the office, not on the internet.","The answer is <strong>Mail sender &gt; Customer</strong>."],learnHtml:"The report lists every arrow that crosses a boundary, and says whether it is encrypted. Lists show what the eye does not see. One of them goes to people on the internet, and nobody has thought about it. Whether this is bad depends on what stands in the mail.",answer:{v:"Mail sender > Customer"},titleHtml:"Save the <strong>Report</strong> as a file. Which flow leaves our servers over the internet and is not encrypted?"}],flags:[],quiz:[{id:"q1",prompt:"Which shape does the service Tidepay get, and why?",options:["Data store, because it keeps the payments","None, because it is not in our building, and what is not in our building does not belong into the picture","External entity, because we do not control it","Process, because it works with data"],correct:2,explanation:"It certainly has processes and stores of its own. But we see only what goes in and comes out. The question is always: is it ours?",promptHtml:"Which shape does the service Tidepay get, and why?",optionsHtml:["Data store, because it keeps the payments","None, because it is not in our building, and what is not in our building does not belong into the picture","External entity, because we do not control it","Process, because it works with data"],explHtml:"It certainly has processes and stores of its own. But we see only what goes in and comes out. The question is always: is it ours?"},{id:"q2",prompt:"What is a trust boundary?",options:["A firewall rule","A line where data passes between parts that do not trust each other equally","The list of people who may see the diagram","The outer wall of the server room"],correct:1,explanation:"Often there is a firewall or a sign-in at this place. But the boundary is there also when nobody has built anything. Then you have found something.",promptHtml:"What is a trust boundary?",optionsHtml:["A firewall rule","A line where data passes between parts that do not trust each other equally","The list of people who may see the diagram","The outer wall of the server room"],explHtml:"Often there is a firewall or a sign-in at this place. But the boundary is there also when nobody has built anything. Then you have found something."},{id:"q3",prompt:"Your diagram has 70 elements and nobody understands it. What do you do?",options:["Draw one picture of the whole, and separate ones for its parts","Print it on larger paper","Delete the stores, because they are the least important part of every picture","Add colours for each team"],correct:0,explanation:"The overview is called level 0 or context diagram. Each process in it can get its own picture on level 1. People can keep about ten things in mind at once.",promptHtml:"Your diagram has 70 elements and nobody understands it. What do you do?",optionsHtml:["Draw one picture of the whole, and separate ones for its parts","Print it on larger paper","Delete the stores, because they are the least important part of every picture","Add colours for each team"],explHtml:"The overview is called level 0 or context diagram. Each process in it can get its own picture on level 1. People can keep about ten things in mind at once."},{id:"q4",prompt:"Which of these belongs into a data flow diagram?",options:["The programming language of each part","The mail address that goes from the shop to the mail sender","The order in which the steps happen, with all their conditions and repetitions","The price of the server"],correct:1,explanation:"The diagram shows what data moves where. Steps and conditions belong into other kinds of drawings.",promptHtml:"Which of these belongs into a data flow diagram?",optionsHtml:["The programming language of each part","The mail address that goes from the shop to the mail sender","The order in which the steps happen, with all their conditions and repetitions","The price of the server"],explHtml:"The diagram shows what data moves where. Steps and conditions belong into other kinds of drawings."},{id:"q5",prompt:"The check of the tool finds no remark. Is the diagram right now?",options:["Yes, if the report can be saved without an error","Only if it has more than ten elements","It follows the rules. Whether it is true, the people who run the shop must say","Yes, that is what the check is for"],correct:2,explanation:"The tool cannot know that there is a forgotten test server. Show the picture to the people who run the system, and ask: what is missing?",promptHtml:"The check of the tool finds no remark. Is the diagram right now?",optionsHtml:["Yes, if the report can be saved without an error","Only if it has more than ten elements","It follows the rules. Whether it is true, the people who run the shop must say","Yes, that is what the check is for"],explHtml:"The tool cannot know that there is a forgotten test server. Show the picture to the people who run the system, and ask: what is missing?"}],groups:[{title:"Read a drawing",checks:["stores","broken","direct","copy","mail"]},{title:"Complete it",checks:["tidepay","ware","clean"]},{title:"Where trust ends",checks:["zone","office","public","scope","report"]}],walk:`<ol>
<li>Two shapes have only a line above and below: <code>Orders</code> and <code>Order copies</code>. <strong>2</strong> stores.</li>
<li>The list has <strong>4</strong> remarks.</li>
<li>Delete the arrow from <code>Orders</code> to <code>Customer</code>. Draw <code>Orders</code> to <code>Web shop</code>, and <code>Web shop</code> to <code>Customer</code>.</li>
<li>Delete the arrow between the stores. Add the process <code>Nightly copy</code> with three arrows.</li>
<li>Draw <code>Mail sender</code> to <code>Customer</code>, and rename <code>data</code> to <code>mail address and order number</code>.</li>
<li><code>Tidepay</code> is an external entity. Two arrows: payment request and result.</li>
<li>Process <code>Warehouse screen</code>, external entity <code>Warehouse team</code>, two arrows.</li>
<li><code>Check the diagram</code>: no remark.</li>
<li>Boundary <code>Our servers</code> around the four processes and the two stores.</li>
<li>Boundary <code>Office network</code> around the warehouse team.</li>
<li>Tick two boxes for each of the four arrows.</li>
<li>Tick <code>Out of scope</code> for Tidepay, with a reason.</li>
<li>In the report: <strong>Mail sender &gt; Customer</strong> is not encrypted.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What threat modelling is: four questions</li>
<li>The five shapes of a data flow diagram</li>
<li>The rules that show you mistakes in a drawing</li>
<li>Where trust ends, and what is out of scope</li>
</ul>
<h2 id="s-four-questions">Four questions</h2>
<p><strong>Threat modelling</strong> means: think in an orderly way about what can go wrong, before it does. Adam Shostack, who did this for years at Microsoft, put it into four questions:</p>
<ol>
<li><strong>What are we working on?</strong> Draw it. This is the subject of this lab.</li>
<li><strong>What can go wrong?</strong> Lab 4 and 6.</li>
<li><strong>What are we going to do about it?</strong> Lab 5.</li>
<li><strong>Did we do a good job?</strong> Every lab, at the end.</li>
</ol>
<p>You need no special tool. A whiteboard and a photo are enough. Tools help to keep the picture and the list of threats together. Well-known free ones are <strong>OWASP Threat Dragon</strong> and the <strong>Microsoft Threat Modeling Tool</strong>. <strong>Soundings</strong>, the tool of this lab, is invented and works in the same way.</p>
<h2 id="s-five-shapes">Five shapes</h2>
<p>The usual picture is the <strong>data flow diagram</strong>, short <strong>DFD</strong>. It shows which data exists, where it goes and where it rests. It is older than the web, and has few shapes:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Shape</th>
<th>Drawn as</th>
<th>It is</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Process</td>
<td>Circle</td>
<td>A program of ours that does something with data</td>
<td>Web shop</td>
</tr>
<tr>
<td>Data store</td>
<td>Two parallel lines</td>
<td>A place where data rests</td>
<td>A database, a file, a log</td>
</tr>
<tr>
<td>External entity</td>
<td>Rectangle</td>
<td>A person or a system that we do not control</td>
<td>Customer, Tidepay</td>
</tr>
<tr>
<td>Data flow</td>
<td>Arrow</td>
<td>Data that moves from one to the other</td>
<td>An order</td>
</tr>
<tr>
<td>Trust boundary</td>
<td>Dashed line or box</td>
<td>The place where trust ends</td>
<td>Our servers</td>
</tr>
</tbody></table></div>
<p>An external entity is also called <em>actor</em> or <em>interactor</em>. Some people draw a store as a cylinder and a process as a rounded box. That does not matter, as long as everybody at the table reads it in the same way.</p>
<h3 id="s-name-the-data-not-the-action">Name the data, not the action</h3>
<p>Write <strong>what</strong> moves: <code>order</code>, <code>mail address</code>, <code>payment result</code>. Names such as <code>data</code> or <code>info</code> hide exactly what you want to see. Later you will ask: &quot;What if a stranger reads this?&quot; For <code>data</code>, nobody has an answer.</p>
<p>An arrow has <strong>one direction</strong>. A question and its answer are two arrows, because they carry different things.</p>
<h2 id="s-the-rules">The rules</h2>
<p>A diagram can be wrong, like a sentence with wrong grammar. If a rule is broken, then something is missing in the picture, or in the system.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Rule</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>Data does not go from store to store</td>
<td>A store cannot do anything. Some process carries the data</td>
</tr>
<tr>
<td>Nobody outside touches a store</td>
<td>A process of ours stands in between. If there is really none, you have found your first hole</td>
</tr>
<tr>
<td>A process has something going in and something coming out</td>
<td>It cannot make data out of nothing, and it is no black hole</td>
</tr>
<tr>
<td>A store is written <strong>and</strong> read</td>
<td>If nobody reads it, why do we keep it? Exception: logs, mark them</td>
</tr>
<tr>
<td>No flows between two external entities</td>
<td>It may happen, but it is not our system</td>
</tr>
<tr>
<td>Everything has a name, and each name exists once</td>
<td>Otherwise two people talk about different things</td>
</tr>
</tbody></table></div>
<p><code>Check the diagram</code> tests these rules. It cannot test whether the picture is <strong>true</strong>. For that, show it to the people who run the system.</p>
<h2 id="s-where-trust-ends">Where trust ends</h2>
<p>A <strong>trust boundary</strong> is a line between parts that do not trust each other in the same way. On one side you decide what happens. On the other side, somebody else does.</p>
<p>Good places to look for one:</p>
<ul>
<li>between the internet and your servers</li>
<li>between the office network and the server room</li>
<li>between your company and a supplier</li>
<li>between what a normal user and an administrator may do</li>
<li>between the phone in somebody&#39;s pocket and your service</li>
</ul>
<p>The boundary itself protects nothing. It tells you <strong>where to look</strong>: at every arrow that crosses it. There, data comes from somebody whom you do not fully trust, or goes to somebody. Most threats that matter are found on these arrows and right behind them.</p>
<p>For each arrow that crosses, ask two things at once: does it go over a <strong>public network</strong>, and is it <strong>encrypted on the way</strong>? In Soundings, these are two boxes to tick.</p>
<h2 id="s-large-and-small-pictures">Large and small pictures</h2>
<p>Draw the whole system on one page first, with your system as one or two circles. This is the <strong>context diagram</strong> or <strong>level 0</strong>. If a circle is too crowded, make a picture of its own for it: <strong>level 1</strong>. Stop when you can answer the four questions. A picture that nobody can take in at one glance does not help anybody. About ten elements are a good size.</p>
<h2 id="s-out-of-scope">Out of scope</h2>
<p>You cannot look at everything. What belongs to somebody else, or what you leave out for now, gets marked as <strong>out of scope</strong>, with the reason in one sentence: &quot;Tidepay runs it, and the contract says how they protect it.&quot; Then everybody can see that it was a decision and not a gap.</p>
<p>Take care: out of scope is Tidepay. The <strong>arrows</strong> between Tidepay and you are not. They are your business.</p>
<h2 id="s-the-window">The window</h2>
<ul>
<li>Press a shape in the bar to add it, then type its name on the right.</li>
<li>For an arrow, choose the element where it begins. Then use <code>New flow from here</code>. Or press <code>Data flow</code> and choose first the start and then the end.</li>
<li>Drag elements with the mouse or the finger. With the keyboard: Tab, Enter, arrow keys, Delete.</li>
<li>For a boundary: add it, name it, and pull it by the green corner. Or choose an element, and put it in with the field <code>Inside the boundary</code>.</li>
<li><code>Undo</code> or Ctrl+Z takes back the last step.</li>
</ul>
<p>The drawing is saved in a text file, like the real tools do it. So it can live beside the code, in Git.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://shostack.org/files/papers/The_Four_Question_Framework.pdf" target="_blank" rel="noopener noreferrer">Adam Shostack: The Four Question Framework</a></li>
<li><a href="https://threatmodelingmanifesto.org/" target="_blank" rel="noopener noreferrer">Threat Modeling Manifesto</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Cheat Sheet: Threat Modeling</a></li>
</ul>
`,module:"29-threat-modelling"},{schema_version:1,id:"04-stride",title:"STRIDE: what can go wrong?",summary:"Six letters help you to find threats without waiting for a brilliant idea. Sort the notes of a workshop, element by element, and then write threats of your own.",track:"core",difficulty:"beginner",estimated_minutes:60,tags:["threat modelling","stride","spoofing","tampering","repudiation","denial of service"],objectives:["Explain the six letters of STRIDE","Know which letters fit which kind of element","Put a threat on the right element, with the right letter","Write threats of your own so that others understand them"],standards:{nist:["SP 800-154"],cwe:["CWE-287","CWE-285","CWE-778","CWE-319","CWE-400"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sdlc"],apps:["soundings","terminal","files","editor","guide"],open:["soundings"],banner:!1,notify:{title:"From: Mary Oakley",body:"We sat in front of your drawing for an hour, and everybody said what could go wrong. Now I have a pile of sentences and no order in them. Please sort them into the model.",icon:"soundings"},files:[{path:"/home/learner/logs/orders.log",age:0,content:`2026-11-16T10:02:11Z order=4709 customer=lily.bright@harbourline.example address=203.0.113.8 items="rope 20 m" x1
2026-11-16T14:40:57Z order=4710 customer=owen.marsh@example.com address=203.0.113.77 items="deck lamp" x2
2026-11-17T21:13:05Z order=4711 customer=tyler.reed@example.com address=198.51.100.23 items="life jacket" x40
2026-11-17T21:15:44Z order=4712 customer=grace.hill@example.com address=203.0.113.140 items="anchor 8 kg" x1
2026-11-18T07:58:30Z order=4713 customer=owen.marsh@example.com address=203.0.113.77 items="rope 50 m" x1
`}],sdlc:{model:{title:"Harbourline Chandlery",file:"/home/learner/model/shop.json",rate:!1,answer:!1,brief:"The corrected drawing. In the tab `Threats`, `New threat` offers you the notes of the workshop.",alias:{"Web shop":["shop","webshop"],Log:["log file","order log","logs","shop log"],Customer:["customers"]},cards:[{id:"stolen",text:"A stranger signs in with the password of Tyler, which he found in a stolen list",el:["Customer","Web shop"],type:"S",yes:"Right. The shop believes to talk to Tyler, and it is somebody else.",no:{el:"Who is not the one he says he is? Look for the element that is imitated.",E:"The stranger has the rights of Tyler, not more. But he pretends to be Tyler.",I:"He may read something afterwards. The first step is that he pretends to be somebody."}},{id:"way",text:"On the way to the shop, somebody changes the delivery address in an order",el:["Customer > Web shop"],type:"T",yes:"Right. Data on the way was changed. The green lock shows what we do against this.",no:{el:"It happens on the way. Which arrow carries the order?",S:"Nobody pretends to be somebody here. The data itself is changed."}},{id:"deny",text:"Tyler says: I have never ordered these 40 life jackets",el:["Customer","Web shop"],type:"R",yes:"Right. Perhaps he lies, perhaps not. Without proof, nobody can say.",no:{el:"Who denies something?",S:"Perhaps somebody used his account. But the sentence is about another problem: he denies it, and what can you show?"}},{id:"post",text:"The confirmation with name, address and order can be read on its way to the customer",el:["Mail sender > Customer"],type:"I",yes:"Right. This is the arrow without a lock from the last lab.",no:{el:"Look for the arrow with the name `confirmation`.",T:"Here, somebody reads. Nothing is changed."}},{id:"flood",text:"Somebody sends 10,000 orders a minute, and nobody else can order any more",el:["Web shop","Customer > Web shop"],type:"D",yes:"Right. Nothing is stolen and nothing is changed. The shop is not there for the others."},{id:"office",text:"A normal customer opens the page for refunds, and gives himself his money back",el:["Web shop"],type:"E",yes:"Right. He is signed in with his own name, and does what only the office may do.",no:{el:"Which program lets him do this?",S:"He does not pretend to be another person. He uses his own account, and gets more than he should.",T:"The amount in his account changes, yes. But why can he do this at all?"}},{id:"disk",text:"A cleaner takes the disk with the order copies home, and reads all addresses",el:["Order copies"],type:"I",no:{el:"Which store is on this disk?",T:"He reads. Does he change anything?",D:"The original orders are still there, and the shop goes on."}},{id:"old",text:"An intruder changes old copies, and nobody notices it before they are needed",el:["Order copies"],type:"T",no:{el:"Where do the old copies rest?",I:"He changes something. Reading is not the problem here.",D:"The copies are there. But are they still right?"}},{id:"fake",text:'A program on the internet sends us the message "paid", in the name of Tidepay',el:["Tidepay"],type:"S",yes:"Right. Tidepay itself is out of scope, but whoever speaks in its name is our problem.",no:{el:"An arrow cannot pretend to be somebody. Take the one in whose name the message comes.",R:"Nobody denies anything here. Who is it that speaks, and who is it really?",T:"No real message was changed. It was never from Tidepay."}},{id:"direct",text:"The customer reads the store Orders directly, without the web shop",el:["Orders"],type:"I"}],start:{elements:[{type:"zone",name:"Our servers",x:270,y:14,w:500,h:570},{type:"zone",name:"Office network",x:784,y:400,w:168,h:140},{type:"actor",name:"Customer",x:24,y:85},{type:"actor",name:"Tidepay",x:24,y:262,out:!0,why:"Another company runs it, and the contract says how they protect it"},{type:"process",name:"Web shop",x:310,y:60},{type:"process",name:"Mail sender",x:310,y:390},{type:"store",name:"Orders",x:590,y:85},{type:"process",name:"Nightly copy",x:470,y:235},{type:"store",name:"Order copies",x:452,y:495},{type:"process",name:"Warehouse screen",x:630,y:290},{type:"actor",name:"Warehouse team",x:800,y:450}],flows:[{from:"Customer",to:"Web shop",name:"order",enc:!0,pub:!0},{from:"Web shop",to:"Customer",name:"order status",enc:!0,pub:!0},{from:"Web shop",to:"Tidepay",name:"payment request",enc:!0,pub:!0},{from:"Tidepay",to:"Web shop",name:"result",enc:!0,pub:!0},{from:"Web shop",to:"Orders",name:"order"},{from:"Orders",to:"Web shop",name:"order status"},{from:"Web shop",to:"Mail sender",name:"mail address and order number"},{from:"Mail sender",to:"Customer",name:"confirmation",pub:!0},{from:"Orders",to:"Nightly copy",name:"all orders"},{from:"Nightly copy",to:"Order copies",name:"all orders"},{from:"Order copies",to:"Nightly copy",name:"copies to restore"},{from:"Orders",to:"Warehouse screen",name:"open orders"},{from:"Warehouse screen",to:"Warehouse team",name:"packing list"}],threats:[{element:"Tidepay",type:"R",card:"fake",title:'A program on the internet sends us the message "paid", in the name of Tidepay'},{element:"Orders",type:"I",card:"direct",title:"The customer reads the store Orders directly, without the web shop"}]}}}},checks:[{id:"grid",title:"Open the tab `STRIDE`. How many of the six letters fit an external entity, for example the customer?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Element by element",id:"s-element-by-element"},near:[{k:"ans",v:"6",html:"Six letters fit a process, such as the web shop. Look at the line of the customer."},{k:"ans",v:"3",html:"Three letters fit an arrow. The customer is a rectangle."}],hints:["The tab <code>STRIDE</code> is beside <code>Threats</code>.","Look at the line <code>Customer</code>. How many fields have a circle?","S and R: <strong>2</strong>."],learnHtml:"This table goes through your drawing, line by line. Where the field is striped, the letter does not fit. A customer is not a part of our system: we cannot protect him from everything. But two bad things begin with him.",answer:{v:"2"},titleHtml:"Open the tab <code>STRIDE</code>. How many of the six letters fit an external entity, for example the customer?"},{id:"spoof",title:"Go to `Threats`, `New threat`, and take the first note from the workshop: the stranger with the password of Tyler. Which element, which type?",type:"simulated_state",condition:"card(stolen)",see:{t:"Six kinds of bad things",id:"s-six-kinds-of-bad-things"},near:[{k:"if",cond:"sd.threats >= 3 && !card(stolen)",html:"The threat is in the list. Open it and read the remark below <code>Type</code>: is it on the right element, with the right letter?"}],hints:["The notes stand in the field <code>From the notes of the workshop</code>.","Somebody pretends to be somebody else. Which letter is this, and who is imitated?","Element <code>Customer</code>, type <code>Spoofing</code>."],learnHtml:"Many people use the same password everywhere, and lists of them are for sale. The shop sees the right password and says: hello, Tyler. Ask yourself which element is not what it seems to be.",answer:{steps:["Element <code>Customer</code>, type <code>Spoofing</code>."]},titleHtml:"Go to <code>Threats</code>, <code>New threat</code>, and take the first note from the workshop: the stranger with the password of Tyler. Which element, which type?"},{id:"tamper",title:"Next note: somebody changes the delivery address on the way",type:"simulated_state",condition:"card(way)",see:{t:"Element by element",id:"s-element-by-element"},near:[{k:"if",cond:"threat(Web shop > Customer, T)",html:"This arrow goes in the other direction. Take the one that carries the order."}],hints:["Which arrow carries the order from the customer to the shop?","Data is changed. Which letter is this?","Element <code>Customer &gt; Web shop</code>, type <code>Tampering</code>."],learnHtml:"The order leaves the browser in good health, and arrives with another address. So it happened between the two. Threats on the way belong to an arrow, not to a circle. Arrows are named by their two ends.",answer:{steps:["Element <code>Customer &gt; Web shop</code>, type <code>Tampering</code>."]},titleHtml:"Next note: somebody changes the delivery address on the way"},{id:"deny",title:"Next note: Tyler says that he has never ordered 40 life jackets",type:"simulated_state",condition:"card(deny)",see:{t:"Letters that are easy to mix up",id:"s-letters-that-are-easy-to-mix-up"},near:[],hints:["Which letter is about denying?","Who denies? It is an external entity.","Element <code>Customer</code>, type <code>Repudiation</code>."],learnHtml:"Perhaps Tyler lies. Perhaps somebody used his account. Perhaps his son was at the computer. The threat is not what happened, but that you cannot show it. This letter is forgotten most often.",answer:{steps:["Element <code>Customer</code>, type <code>Repudiation</code>."]},titleHtml:"Next note: Tyler says that he has never ordered 40 life jackets"},{id:"proof",title:"Against this kind of threat, only traces help. From which address came the order with the 40 life jackets?",detail:"The log is `~/logs/orders.log`",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.23"],see:{t:"Letters that are easy to mix up",id:"s-letters-that-are-easy-to-mix-up"},near:[{k:"ans",v:"203.0.113.77",html:"This is Owen, who ordered lamps and ropes. Look for the life jackets."},{k:"prog",name:"grep"}],hints:["<code>cat ~/logs/orders.log</code>, or search for the number 40.","<code>grep x40 ~/logs/orders.log</code>","The address is <strong>198.51.100.23</strong>."],learnHtml:"Now you see what a log is good for. It says who, when, from where and what. It does not prove that Tyler sat at the computer. But together with the address of his earlier orders, it tells a story.",answer:{v:"198.51.100.23"},titleHtml:"Against this kind of threat, only traces help. From which address came the order with the 40 life jackets?",detailHtml:"The log is <code>~/logs/orders.log</code>"},{id:"log",title:"This log is missing in the drawing. Add the store `Log`, let the web shop write into it, and mark it as a log. Then write down a threat for it: somebody removes his traces",type:"simulated_state",condition:"el(store, Log) && prop(Log, log) && link(Web shop > Log) && (threat(Log, R) || threat(Log, T))",see:{t:"Element by element",id:"s-element-by-element"},near:[{k:"if",cond:"el(store, Log) && !link(Web shop > Log)",html:"The store is there. Who writes into it? Draw the arrow."},{k:"if",cond:"el(store, Log) && link(Web shop > Log) && !prop(Log, log)",html:"Choose the store and tick <code>This is a log</code>."},{k:"if",cond:"prop(Log, log) && link(Web shop > Log)",html:"The log is in the drawing. Now a threat for it, of type <code>Repudiation</code> or <code>Tampering</code>, with a full sentence."}],hints:["In the tab <code>Diagram</code>: <code>Data store</code>, name <code>Log</code>. Then an arrow from <code>Web shop</code> to <code>Log</code>.","Choose the store and tick <code>This is a log</code>. Then press <code>New threat</code> at the bottom.","Type <code>Repudiation</code>, own words: <code>Somebody deletes the lines about his order, and nobody can prove it.</code>"],learnHtml:"If a log decides who is right, then it is worth something, and somebody will want to change it. So it belongs into the drawing. For a store that is a log, the letter R wakes up in the table.",answer:{steps:["Type <code>Repudiation</code>, own words: <code>Somebody deletes the lines about his order, and nobody can prove it.</code>"]},titleHtml:"This log is missing in the drawing. Add the store <code>Log</code>, let the web shop write into it, and mark it as a log. Then write down a threat for it: somebody removes his traces"},{id:"info",title:"Next note: the confirmation can be read on its way",type:"simulated_state",condition:"card(post)",see:{t:"Six kinds of bad things",id:"s-six-kinds-of-bad-things"},near:[],hints:["Nothing is changed and nobody pretends anything. Somebody reads.","The arrow goes from <code>Mail sender</code> to <code>Customer</code>.","Element <code>Mail sender &gt; Customer</code>, type <code>Information disclosure</code>."],learnHtml:"In the last lab, the report showed one arrow without encryption. Here is the reason why this matters. A letter that is sent as a postcard can be read by everybody who carries it.",answer:{steps:["Element <code>Mail sender &gt; Customer</code>, type <code>Information disclosure</code>."]},titleHtml:"Next note: the confirmation can be read on its way"},{id:"dos",title:"Next note: 10,000 orders a minute",type:"simulated_state",condition:"card(flood)",see:{t:"Six kinds of bad things",id:"s-six-kinds-of-bad-things"},near:[],hints:["Which letter is about a service that is not there any more?","What breaks down: the customer, or the program that answers?","Element <code>Web shop</code>, type <code>Denial of service</code>."],learnHtml:"Nobody steals anything, and the data is right. Still, the company loses money every minute. Availability is a part of security, too. The attacker can be a program, and sometimes it is only a very good advertisement on television.",answer:{steps:["Element <code>Web shop</code>, type <code>Denial of service</code>."]},titleHtml:"Next note: 10,000 orders a minute"},{id:"eop",title:"Next note: a customer gives himself money back",type:"simulated_state",condition:"card(office)",see:{t:"Letters that are easy to mix up",id:"s-letters-that-are-easy-to-mix-up"},near:[{k:"if",cond:"threat(Web shop, S)",html:"Spoofing means a false identity. This customer uses his own."}],hints:["He pretends nothing. He does more than he may.","Which program should have said no?","Element <code>Web shop</code>, type <code>Elevation of privilege</code>."],learnHtml:"He signs in with his own name and his own password. Up to here, everything is in order. Then he types the address of a page that he should never see. The shop does not ask whether he may.",answer:{steps:["Element <code>Web shop</code>, type <code>Elevation of privilege</code>."]},titleHtml:"Next note: a customer gives himself money back"},{id:"copies",title:"Two notes are about the order copies. They sound alike, and have different letters. File both",type:"simulated_state",condition:"card(disk) && card(old)",see:{t:"Letters that are easy to mix up",id:"s-letters-that-are-easy-to-mix-up"},near:[{k:"if",cond:"card(disk)",html:"One is done. The other person changes the copies. Which letter is that?"},{k:"if",cond:"card(old)",html:"One is done. The cleaner changes nothing. What does he do?"}],hints:["One reads, one changes. The element is the same.","The cleaner: <code>Order copies</code>, <code>Information disclosure</code>.","The intruder: <code>Order copies</code>, <code>Tampering</code>."],learnHtml:"Both are about the same store, and both people have access to it. One of them only wants to read. The other one wants something worse: you find out only on the day on which you need the copies.",answer:{steps:["The intruder: <code>Order copies</code>, <code>Tampering</code>."]},titleHtml:"Two notes are about the order copies. They sound alike, and have different letters. File both"},{id:"wrong",title:"Somebody has already written down threat 1, with the wrong letter. Open it and correct the type",type:"simulated_state",condition:"card(fake)",see:{t:"Letters that are easy to mix up",id:"s-letters-that-are-easy-to-mix-up"},near:[{k:"if",cond:"threat(Tidepay, R)",html:"It still has the old type. Open it, and choose another one in the field <code>Type</code>."}],hints:["In the tab <code>Threats</code>, choose threat 1. You can change the field <code>Type</code>.","A program speaks in the name of Tidepay.","The type is <code>Spoofing</code>."],learnHtml:"Threat 1 has the type Repudiation. Read the sentence: does anybody deny anything? Tidepay itself is out of scope, but the shop must decide whether it believes a message. This is one of the most expensive mistakes that a shop can make.",answer:{steps:["The type is <code>Spoofing</code>."]},titleHtml:"Somebody has already written down threat 1, with the wrong letter. Open it and correct the type"},{id:"na",title:"Threat 2 comes from Jason's old drawing. Look at the new one: can this still happen? Set the status that fits",type:"simulated_state",condition:"card(direct, status, na)",see:{t:"Write a threat down",id:"s-write-a-threat-down"},near:[{k:"if",cond:"card(direct, status, mitigated)",html:"Nobody has built anything. This way has never existed. There is another status for this."},{k:"if",cond:"card(direct, status, accepted)",html:"Accepted means: it can happen, and we live with it. Can it happen?"}],hints:["Open threat 2. The last field is the status.","<code>Mitigated</code> would mean that you have built something against it. Have you?","The status is <code>Not applicable</code>."],learnHtml:"In Jason&#39;s drawing, an arrow went from the store directly to the customer. You have corrected it, because it was never true. The threat stays in the list, so that nobody has to discuss it again.",answer:{steps:["The status is <code>Not applicable</code>."]},titleHtml:"Threat 2 comes from Jason&#39;s old drawing. Look at the new one: can this still happen? Set the status that fits"},{id:"own",title:"Now you. The `Web shop` is a process, so all six letters fit. In the tab `STRIDE`, no circle may be left in its line. Write the missing threats in your own words",type:"simulated_state",condition:"covered(Web shop)",see:{t:"Write a threat down",id:"s-write-a-threat-down"},near:[{k:"if",cond:"threat(Web shop, S) && threat(Web shop, T)",html:"Two more letters. Who could deny something here (R), and what could the shop tell to the wrong person (I)?"}],hints:["In the tab <code>STRIDE</code>, press a circle in the line <code>Web shop</code>. The form opens with element and type.","Ideas. S: a false copy of our shop asks for passwords. T: a visitor changes the price in the order form. R: the office changes a price, and nobody knows who it was. I: an error message shows the addresses of others.","D and E have a threat from the notes. Write one for every letter that still has a circle, and press <code>Save threat</code> each time."],learnHtml:"Go through the letters for the most important circle of the drawing. For each one, ask: how could this happen here? A full sentence says who does what, and what happens then. There are no wrong answers, only empty fields.",answer:{steps:["D and E have a threat from the notes.","Write one for every letter that still has a circle, and press <code>Save threat</code> each time."]},titleHtml:"Now you. The <code>Web shop</code> is a process, so all six letters fit. In the tab <code>STRIDE</code>, no circle may be left in its line. Write the missing threats in your own words"}],flags:[],quiz:[{id:"q1",prompt:'"Somebody uses the account of a colleague who has gone to lunch, and changes a price." Which letters fit?',options:["R, and then E","S, and then T","D","Only T, because in the end a price was changed and everything else is a detail"],correct:1,explanation:"He is taken for the colleague (spoofing) and changes data (tampering). One story can have several letters. Each one leads to another protection: screen lock here, checks of prices there.",promptHtml:"&quot;Somebody uses the account of a colleague who has gone to lunch, and changes a price.&quot; Which letters fit?",optionsHtml:["R, and then E","S, and then T","D","Only T, because in the end a price was changed and everything else is a detail"],explHtml:"He is taken for the colleague (spoofing) and changes data (tampering). One story can have several letters. Each one leads to another protection: screen lock here, checks of prices there."},{id:"q2",prompt:'Which property does "Repudiation" attack?',options:["Confidentiality","Proof of who did what","Availability","Speed"],correct:1,explanation:"The property is called non-repudiation. It is built with logs that nobody can change, signatures and receipts.",promptHtml:"Which property does &quot;Repudiation&quot; attack?",optionsHtml:["Confidentiality","Proof of who did what","Availability","Speed"],explHtml:"The property is called non-repudiation. It is built with logs that nobody can change, signatures and receipts."},{id:"q3",prompt:"Why does the letter E not fit a data store?",options:["Because in the original table there was no more room for it, and people kept it so","A store does nothing, so it has no rights that could grow","Stores are always encrypted","E is only about electricity"],correct:1,explanation:"Elevation of privilege needs something that acts. The program that reads the store acts. The threat belongs there.",promptHtml:"Why does the letter E not fit a data store?",optionsHtml:["Because in the original table there was no more room for it, and people kept it so","A store does nothing, so it has no rights that could grow","Stores are always encrypted","E is only about electricity"],explHtml:"Elevation of privilege needs something that acts. The program that reads the store acts. The threat belongs there."},{id:"q4",prompt:"Which threat is written so that a team can work with it?",options:["SQL injection","A visitor changes the price in the order form, and pays one pound","Hackers","The shop has a lot of security problems that somebody ought to look at soon"],correct:1,explanation:"Who, what, and what happens then. The name of an attack alone does not say where it happens or what it costs.",promptHtml:"Which threat is written so that a team can work with it?",optionsHtml:["SQL injection","A visitor changes the price in the order form, and pays one pound","Hackers","The shop has a lot of security problems that somebody ought to look at soon"],explHtml:"Who, what, and what happens then. The name of an attack alone does not say where it happens or what it costs."},{id:"q5",prompt:"The team argues for ten minutes whether something is T or E. What do you say?",options:["Then it is no threat","Write it down, choose one, go on","We need an expert before we may continue with the next element","Both are wrong"],correct:1,explanation:"The letters help you to find threats. They are no exam. What matters is that the threat is on the list and gets an answer.",promptHtml:"The team argues for ten minutes whether something is T or E. What do you say?",optionsHtml:["Then it is no threat","Write it down, choose one, go on","We need an expert before we may continue with the next element","Both are wrong"],explHtml:"The letters help you to find threats. They are no exam. What matters is that the threat is on the list and gets an answer."}],groups:[{title:"The first letters",checks:["grid","spoof","tamper","deny","proof","log"]},{title:"On the way and in the shop",checks:["info","dos","eop","copies"]},{title:"Order in the list",checks:["wrong","na","own"]}],walk:`<ol>
<li>In the line <code>Customer</code>, two fields are open: S and R. So <strong>2</strong>.</li>
<li>The stranger with Tyler&#39;s password: element <code>Customer</code>, type Spoofing.</li>
<li>The changed address: <code>Customer &gt; Web shop</code>, Tampering.</li>
<li>&quot;I never ordered this&quot;: <code>Customer</code>, Repudiation.</li>
<li><code>grep x40 ~/logs/orders.log</code>: <strong>198.51.100.23</strong>.</li>
<li>Store <code>Log</code>, arrow from <code>Web shop</code>, tick <code>This is a log</code>. Threat of type Repudiation: &quot;Somebody deletes the lines about his order, and nobody can prove it.&quot;</li>
<li>The confirmation: <code>Mail sender &gt; Customer</code>, Information disclosure.</li>
<li>10,000 orders: <code>Web shop</code>, Denial of service.</li>
<li>The customer with the refund: <code>Web shop</code>, Elevation of privilege.</li>
<li>The cleaner: <code>Order copies</code>, Information disclosure. The changed copies: Tampering.</li>
<li>Threat 1 becomes Spoofing.</li>
<li>Threat 2 gets the status <code>Not applicable</code>.</li>
<li>Look at the line <code>Web shop</code> in the tab <code>STRIDE</code>, and press each circle.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The six letters, and which property each one attacks</li>
<li>Which letters fit which kind of element</li>
<li>How to run the hour in which a team looks for threats</li>
<li>How to write a threat down</li>
</ul>
<h2 id="s-six-kinds-of-bad-things">Six kinds of bad things</h2>
<p>&quot;What can go wrong?&quot; is a hard question for an empty head. In 1999, Loren Kohnfelder and Praerit Garg at Microsoft made a list that helps. The first letters of the six kinds form the word <strong>STRIDE</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Threat</th>
<th>What happens</th>
<th>It attacks</th>
<th>Example in the shop</th>
</tr>
</thead>
<tbody><tr>
<td>S</td>
<td><strong>Spoofing</strong></td>
<td>Somebody pretends to be somebody or something else</td>
<td>Authentication</td>
<td>A stranger signs in as Tyler</td>
</tr>
<tr>
<td>T</td>
<td><strong>Tampering</strong></td>
<td>Data or code is changed</td>
<td>Integrity</td>
<td>The price in an order is changed</td>
</tr>
<tr>
<td>R</td>
<td><strong>Repudiation</strong></td>
<td>Somebody can deny what he did</td>
<td>Proof (non-repudiation)</td>
<td>&quot;I never ordered this&quot;</td>
</tr>
<tr>
<td>I</td>
<td><strong>Information disclosure</strong></td>
<td>Somebody reads what is not for him</td>
<td>Confidentiality</td>
<td>A customer sees the orders of others</td>
</tr>
<tr>
<td>D</td>
<td><strong>Denial of service</strong></td>
<td>It is not there for those who need it</td>
<td>Availability</td>
<td>Nobody can order any more</td>
</tr>
<tr>
<td>E</td>
<td><strong>Elevation of privilege</strong></td>
<td>Somebody can do more than he may</td>
<td>Authorisation</td>
<td>A customer opens the page of the office</td>
</tr>
</tbody></table></div>
<p>You know three of these properties from module 19: confidentiality, integrity and availability. STRIDE adds three questions: <em>who is it? may he do this? can we prove it?</em></p>
<h2 id="s-letters-that-are-easy-to-mix-up">Letters that are easy to mix up</h2>
<p><strong>S or E?</strong> With spoofing, somebody uses another identity. With elevation, he keeps his own, and gets more rights than belong to it.</p>
<p><strong>I or T?</strong> Reading or changing. It can be both. Then write two threats, because the protection is different: encryption against reading, signatures and checks against changing.</p>
<p><strong>S or R?</strong> If a stranger orders in the name of Tyler, this is S. If you cannot find out whether it was Tyler or a stranger, this is R. The first one needs a better sign-in, the second one a better log.</p>
<p><strong>T or D?</strong> Changed data is T. Data or a service that cannot be reached is D.</p>
<p>If your team argues for more than a minute, take one of them and go on. The letters are there to find threats, not to sort them for a museum.</p>
<h2 id="s-element-by-element">Element by element</h2>
<p>You take your data flow diagram and go from shape to shape. Not every letter fits every shape. This is called <strong>STRIDE per element</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Element</th>
<th>S</th>
<th>T</th>
<th>R</th>
<th>I</th>
<th>D</th>
<th>E</th>
</tr>
</thead>
<tbody><tr>
<td>External entity</td>
<td>yes</td>
<td></td>
<td>yes</td>
<td></td>
<td></td>
<td></td>
</tr>
<tr>
<td>Process</td>
<td>yes</td>
<td>yes</td>
<td>yes</td>
<td>yes</td>
<td>yes</td>
<td>yes</td>
</tr>
<tr>
<td>Data store</td>
<td></td>
<td>yes</td>
<td>logs</td>
<td>yes</td>
<td>yes</td>
<td></td>
</tr>
<tr>
<td>Data flow</td>
<td></td>
<td>yes</td>
<td></td>
<td>yes</td>
<td>yes</td>
<td></td>
</tr>
</tbody></table></div>
<p>Why? A store does nothing by itself, so nobody can give it more rights. A customer is not ours, so we do not protect him against changes. But somebody can pretend to be him, and he can deny something. A store gets the letter R if it is a <strong>log</strong>: whoever can write there can remove his traces.</p>
<p>The tab <code>STRIDE</code> in Soundings shows this table for your drawing. A circle means: nobody has thought about it yet. It does not mean that each circle needs a threat. It means that somebody has looked.</p>
<p>There is a second way, <strong>STRIDE per interaction</strong>: you go from arrow to arrow, and look at both ends. It finds about the same. Begin with the arrows that cross a trust boundary, if you have only half an hour.</p>
<h2 id="s-an-hour-with-the-team">An hour with the team</h2>
<ol>
<li>Invite the people who build it and the people who run it, three to seven of them. One leads, one writes.</li>
<li>Show the diagram. Ask: &quot;Is it still like this?&quot; Usually it is not.</li>
<li>Go to the arrows that cross a boundary first, then to the processes behind them, then to the stores.</li>
<li>For each letter: &quot;How could this happen here?&quot; Write everything down. Nobody says &quot;that will never happen&quot;. That comes later.</li>
<li>After an hour, stop. Sort the notes, throw away doubles, plan the next step.</li>
</ol>
<p>Take a real person as the attacker, not &quot;a hacker&quot;: the curious customer, the cleaner, the angry colleague, the program that tries every shop of the world.</p>
<h2 id="s-write-a-threat-down">Write a threat down</h2>
<p>A good threat is one sentence that says <strong>who</strong> does <strong>what</strong>, and <strong>what happens then</strong>:</p>
<ul>
<li>weak: <em>Injection</em></li>
<li>weak: <em>The database could be attacked</em></li>
<li>good: <em>A visitor writes a command into the search field, and gets the addresses of all customers</em></li>
</ul>
<p>If you cannot write the last part, then you do not know yet whether it matters.</p>
<p>A threat also has a <strong>status</strong>. It begins as <code>Open</code>. It becomes <code>Mitigated</code> when something was built against it, <code>Accepted</code> when somebody decided to live with it, and <code>Not applicable</code> when it cannot happen here. Keep the last kind in the list, with the reason. Otherwise the next team discusses it again.</p>
<h2 id="s-other-letters">Other letters</h2>
<p>STRIDE is not the only help. <strong>LINDDUN</strong> asks the same kind of questions about privacy. <strong>OWASP Top 10</strong> and <strong>CAPEC</strong> are lists of known attacks. <strong>MITRE ATT&amp;CK</strong> describes what attackers do inside a company. For a first look at a drawing, six letters are easier to remember than six hundred lines.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/archive/msdn-magazine/2006/november/uncover-security-design-flaws-using-the-stride-approach" target="_blank" rel="noopener noreferrer">Microsoft: Uncover security design flaws using the STRIDE approach</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Cheat Sheet: Threat Modeling</a></li>
<li><a href="https://shostack.org/games/elevation-of-privilege" target="_blank" rel="noopener noreferrer">Elevation of Privilege, a card game for this hour</a></li>
</ul>
`,module:"29-threat-modelling"},{schema_version:1,id:"05-rating-and-choosing",title:"Rate, choose and prove",summary:"Seven threats, two developers and a release in two weeks. Give every threat two numbers, choose one of four answers for each, and close only what is proved.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["threat modelling","risk rating","likelihood","impact","mitigation","risk acceptance"],objectives:["Rate a threat by likelihood and impact, with facts","Choose between mitigate, eliminate, transfer and accept","Tell a measure that works from one that only looks good","Close a threat only when there is proof"],standards:{nist:["SP 800-30r1","SP 800-154"],owasp:["Risk Rating Methodology"],cwe:["CWE-862","CWE-345","CWE-311"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sdlc"],apps:["soundings","terminal","files","editor","guide"],open:["soundings"],banner:!1,notify:{title:"From: Mary Oakley",body:"The list is good, and it frightens me. We cannot do everything before the release on 2 December. What comes first, and what do we leave? Please write down what we know beside each number.",icon:"soundings"},files:[{path:"/home/learner/notes/limits.txt",age:3,content:`Rules of the house for threats (Mary Oakley)

Score 10 or more:  must be answered before the next release
Score 5 to 9:      must be answered within three months
Score 4 or less:   may be accepted

Only the product owner may accept a threat. For the shop, that is Paige Riley.
A threat is closed when somebody has shown that the measure works. Not before.
`},{path:"/home/learner/proof/refund.txt",age:0,content:`$ curl -s -o /dev/null -w '%{http_code}\\n' -b session-of-a-customer.txt https://staging.chandlery.example/office/refund
403
$ curl -s -o /dev/null -w '%{http_code}\\n' -b session-of-the-office.txt https://staging.chandlery.example/office/refund
200
`},{path:"/home/learner/proof/disk.txt",age:0,content:`$ lsblk -o NAME,FSTYPE,SIZE,MOUNTPOINTS /dev/sdb
NAME   FSTYPE SIZE MOUNTPOINTS
sdb           2T
\`-sdb1 ext4     2T /srv/copies

(An encrypted disk would show the type crypto_LUKS here.)
`}],sdlc:{model:{title:"Harbourline Chandlery",file:"/home/learner/model/shop.json",view:"threats",owners:["Paige Riley","Nora Webb","Jason Cole","Martin Olson"],alias:{"Web shop":["shop"]},cards:[{id:"stolen",text:"A stranger signs in with a password from a stolen list",el:["Customer"],type:"S",facts:`- The log shows such tries every month. In October, 4 accounts were opened.
- **Lily:** Each time we write to everybody, change passwords and answer the telephone. That took us the whole of October.`,l:[4],i:[3],no:{resp:"The sign-in must stay, and nobody can take this work from us. But we can make a stolen password worthless.",accept:"With 12 points, the rules of the house do not allow this.",l:"How often does the log show it?",i:"It took the whole of October. That is more than a day, and the company is still here."},resp:["mitigate"],m:[{id:"ok",t:"Ask for a second factor, and refuse passwords from known stolen lists",ok:!0},{id:"note",t:"Write into the terms that customers must choose good passwords",no:"Then we are not to blame, and the accounts are open all the same."},{id:"old",t:"Force everybody to change the password every month",no:"People then add a number at the end. The guides of NIST and NCSC advise against it."}]},{id:"post",text:"The confirmation with name and address can be read on its way",el:["Mail sender > Customer"],type:"I",facts:`- Nobody knows a case. Most mail servers encrypt today, but we cannot be sure of the other side. **Martin:** Perhaps once in some years.
- One person at a time: name, address, and what he bought.
- **Paige:** The customer knows his own address. Why do we send it to him?`,l:[2],i:[1,2],no:{mitigate:"Protecting the mail would work, too. But read what Paige says: the customer knows his address already. You do not have to protect what you do not send.",transfer:"Whoever sends the mail for us would still send the address. Why do we send it at all?",accept:"With so few points you could. But the better answer costs nothing: read what Paige says.",l:"Martin gives an estimate.",i:"One person at a time, no payment, no password. That is no bad month."},resp:["eliminate"],m:[{id:"ok",t:"Leave name and address out of the mail, and send only a link to the order",ok:!0},{id:"foot",t:"Write below the mail that strangers must not read it",no:"Whoever reads letters of others also reads this line, and laughs."},{id:"pgp",t:"Every customer must send us a key for encrypted mail",no:"This works. And how many customers would do it?"}]},{id:"flood",text:"Somebody sends 10,000 orders a minute, and nobody else can order",el:["Web shop"],type:"D",facts:`- Shops like ours are blackmailed in this way about once a year.
- The attack takes some hours. **Paige:** That costs 400 pounds an hour, and in the evening it is over.
- **Martin:** We cannot stop this at our end. The line itself is full.`,l:[3],i:[2],no:{mitigate:"A filter is a kind of protection, that is true. But we build nothing ourselves: the line in front of our server is full, and Martin can do nothing there. Who does the work?",eliminate:"A shop without a way for orders would be safe, and useless.",accept:"It comes every year and has 6 points. The rules of the house allow this only up to 4.",l:"About once a year. Which number is that?",i:"Some hours, and in the evening it is over."},resp:["transfer"],m:[{id:"ok",t:"The provider filters the traffic before it reaches us, by contract",ok:!0},{id:"srv",t:"Buy a second web server",no:"The line in front of both servers is still full."},{id:"off",t:"Switch the shop off as soon as it begins",no:"Then the attacker has what he wanted, only faster."}]},{id:"office",text:"A customer opens the page for refunds, and gives himself his money back",el:["Web shop"],type:"E",facts:"- **Nora:** I have tried it. Every customer who is signed in can open `/office/refund`. The address stands in our public help.\n- The log shows that somebody opens it about every week. Two of them pressed the button.\n- Up to 2,000 pounds each time, and nobody looks. **Mary:** If this gets around, we have a very bad month.",l:[4,5],i:[3,4],no:{eliminate:"The office needs this page every day, so it stays. What is missing is a check.",transfer:"Nobody else can decide who belongs to our office.",accept:"This is the largest number on the list. The rules of the house do not allow it.",l:"Somebody finds the page about every week.",i:"2,000 pounds each time, and Mary speaks of a very bad month."},resp:["mitigate"],m:[{id:"ok",t:"The server checks for every request whether this person belongs to the office",ok:!0},{id:"hide",t:"Remove the link from the help",no:"The page is still there, and its address is already known. Hiding is no check."},{id:"js",t:"The browser hides the button for customers",no:"Everything in the browser belongs to the visitor. He sends the request without the button."}]},{id:"disk",text:"Somebody carries the disk with the order copies out of the house",el:["Order copies"],type:"I",facts:`- One break-in in the building in six years.
- All customers at once: 3,100 names, addresses and orders. **Paige:** Letters to everybody, the authority, the newspaper. Half of them would leave. That threatens the company.`,l:[1,2],i:[4],no:{eliminate:"Without copies there is nothing to steal, and nothing to bring back when the server breaks. The copies stay, but a thief must not be able to read them.",transfer:"An insurance pays money. It does not bring back the trust of 3,100 customers.",accept:"It threatens the company. A look at the measures shows that the protection is cheap.",l:"Once in six years.",i:"Paige says what it would mean, in her last sentence."},resp:["mitigate"],m:[{id:"ok",t:"Encrypt the disk",ok:!0},{id:"cam",t:"Put a camera into the server room",no:"Then we have a nice film of our disk leaving."},{id:"del",t:"Make no copies any more",no:"And when the server breaks, there are no orders at all."}]},{id:"fake",text:'A program sends us the message "paid", in the name of Tidepay',el:["Tidepay"],type:"S",facts:"- The address for these messages follows a pattern that everybody can read in the public handbook of Tidepay.\n- **Tidepay:** Our shops see such a try about once a year.\n- One wrong `paid`, and goods for 5,000 pounds are gone. If nobody notices for some weeks: a bad month.",l:[3],i:[3],no:{eliminate:"Without this message, the shop never learns that somebody has paid. The message stays, but we check who sends it.",transfer:"Tidepay signs its messages already. Whether we look at the signature is up to us.",accept:"With 9 points, the rules of the house do not allow this.",l:"Tidepay gives the number.",i:"The last sentence says how bad it is."},resp:["mitigate"],m:[{id:"ok",t:"Check the signature that Tidepay puts under each message",ok:!0},{id:"secret",t:"Choose a longer address for these messages",no:"A long address is better than a short one. But it is no proof of who is speaking."},{id:"ask",t:"Believe only messages in good English",no:"Programs write very good English today."}]},{id:"deny",text:"A customer says that he has never ordered this",el:["Customer"],type:"R",facts:`- It happened once last year.
- We took the goods back. That cost one hour of work and 60 pounds.`,l:[3],i:[1],no:{mitigate:"You could. But look at the facts: one hour and 60 pounds a year. Every measure costs more than that.",eliminate:"Without customers, nobody could deny an order. That would be a high price for 60 pounds a year.",transfer:"An insurance for 60 pounds a year would cost more than the damage.",l:"Once last year. That is every year.",i:"One hour and 60 pounds."},resp:["accept"]}],start:{elements:[{type:"zone",name:"Our servers",x:270,y:14,w:500,h:570},{type:"zone",name:"Office network",x:784,y:400,w:168,h:140},{type:"actor",name:"Customer",x:24,y:85},{type:"actor",name:"Tidepay",x:24,y:262,out:!0,why:"Another company runs it, and the contract says how they protect it"},{type:"process",name:"Web shop",x:310,y:60},{type:"process",name:"Mail sender",x:310,y:390},{type:"store",name:"Orders",x:590,y:85},{type:"process",name:"Nightly copy",x:470,y:235},{type:"store",name:"Order copies",x:452,y:495},{type:"process",name:"Warehouse screen",x:630,y:290},{type:"actor",name:"Warehouse team",x:800,y:450}],flows:[{from:"Customer",to:"Web shop",name:"order",enc:!0,pub:!0},{from:"Web shop",to:"Customer",name:"order status",enc:!0,pub:!0},{from:"Web shop",to:"Tidepay",name:"payment request",enc:!0,pub:!0},{from:"Tidepay",to:"Web shop",name:"result",enc:!0,pub:!0},{from:"Web shop",to:"Orders",name:"order"},{from:"Orders",to:"Web shop",name:"order status"},{from:"Web shop",to:"Mail sender",name:"mail address and order number"},{from:"Mail sender",to:"Customer",name:"confirmation",pub:!0},{from:"Orders",to:"Nightly copy",name:"all orders"},{from:"Nightly copy",to:"Order copies",name:"all orders"},{from:"Order copies",to:"Nightly copy",name:"copies to restore"},{from:"Orders",to:"Warehouse screen",name:"open orders"},{from:"Warehouse screen",to:"Warehouse team",name:"packing list"}],threats:[{element:"Customer",type:"S",card:"stolen",title:"A stranger signs in with a password from a stolen list"},{element:"Mail sender > Customer",type:"I",card:"post",title:"The confirmation with name and address can be read on its way"},{element:"Web shop",type:"D",card:"flood",title:"Somebody sends 10,000 orders a minute, and nobody else can order"},{element:"Web shop",type:"E",card:"office",title:"A customer opens the page for refunds, and gives himself his money back"},{element:"Order copies",type:"I",card:"disk",title:"Somebody carries the disk with the order copies out of the house"},{element:"Tidepay",type:"S",card:"fake",title:'A program sends us the message "paid", in the name of Tidepay'},{element:"Customer",type:"R",card:"deny",title:"A customer says that he has never ordered this"}]}}}},checks:[{id:"first",title:"Open threat 4, the customer with the refunds. Read `What we know`, and rate likelihood and impact",type:"simulated_state",condition:"card(office, rated)",see:{t:"Two numbers",id:"s-two-numbers"},near:[{k:"if",cond:"sd.unrated < 7 && !card(office, rated)",html:"The threat is in the right place. Choose both numbers, and read the remark below if one of them is wrong."}],hints:["Choose threat 4 in the list. The scale stands in the fields.","How often does somebody find the page? And what does Mary say about the damage?","Likelihood <code>5: Every week</code>, impact <code>3: A bad month</code>."],learnHtml:"Do not trust your feeling, and do not trust the name of the threat. Under <code>What we know</code> stand facts from the people who have the work. Each number follows from one of them. If a number does not fit, the window tells you why.",answer:{steps:["Likelihood <code>5: Every week</code>, impact <code>3: A bad month</code>."]},titleHtml:"Open threat 4, the customer with the refunds. Read <code>What we know</code>, and rate likelihood and impact"},{id:"spoof",title:"Rate the two threats of type **Spoofing**: the stolen passwords and the false message of Tidepay",type:"simulated_state",condition:"card(stolen, rated) && card(fake, rated)",see:{t:"Facts first",id:"s-facts-first"},near:[{k:"if",cond:"card(stolen, rated)",html:"One is done. Now the message in the name of Tidepay."},{k:"if",cond:"card(fake, rated)",html:"One is done. Now the password from the stolen list."}],hints:["The field <code>Show</code> above the list can show only one kind of threat.","Stolen passwords: every month, and the whole of October was lost. The false message: about once a year, a bad month.","Stolen passwords: 4 and 3. The message in the name of Tidepay: 3 and 3."],learnHtml:"Both have the same letter and very different facts. In one case, your own log knows how often. In the other one, a supplier tells you what it sees in thousands of shops. Both are better than a feeling.",answer:{steps:["Stolen passwords: 4 and 3.","The message in the name of Tidepay: 3 and 3."]},titleHtml:"Rate the two threats of type <strong>Spoofing</strong>: the stolen passwords and the false message of Tidepay"},{id:"disk",title:"Rate the disk that is carried away, and the 10,000 orders a minute",type:"simulated_state",condition:"card(disk, rated) && card(flood, rated)",see:{t:"Facts first",id:"s-facts-first"},near:[{k:"if",cond:"card(disk, rated)",html:"One is done. Now the 10,000 orders."},{k:"if",cond:"card(flood, rated)",html:"One is done. Now the disk."}],hints:["One break-in in six years. Which line of the scale is that?","Paige says about the disk: that threatens the company. About the flood: in the evening it is over.","The disk: 2 and 4. The flood: 3 and 2."],learnHtml:"One is rare and terrible, the other one comes every year and is over in the evening. This is where feeling and numbers disagree most. Nobody forgets a burglary, and nobody talks about four lost hours.",answer:{steps:["The disk: 2 and 4.","The flood: 3 and 2."]},titleHtml:"Rate the disk that is carried away, and the 10,000 orders a minute"},{id:"small",title:"Rate the last two: the confirmation, and the customer who has never ordered",type:"simulated_state",condition:"card(post, rated) && card(deny, rated)",see:{t:"Facts first",id:"s-facts-first"},near:[{k:"if",cond:"card(post, rated)",html:"One is done. Now the customer who has never ordered."},{k:"if",cond:"card(deny, rated)",html:"One is done. Now the confirmation."}],hints:["The confirmation: Martin gives an estimate for how often. One person at a time.","&quot;Never ordered&quot;: once last year, one hour and 60 pounds.","The confirmation: 2 and 1. &quot;Never ordered&quot;: 3 and 1."],learnHtml:"Small threats belong into the list as well. Only when they have a number, too, can you say with good reason: this one can wait. Otherwise somebody will bring them up in every meeting.",answer:{steps:["The confirmation: 2 and 1. &quot;Never ordered&quot;: 3 and 1."]},titleHtml:"Rate the last two: the confirmation, and the customer who has never ordered"},{id:"before",title:"Read the rules of the house in `~/notes/limits.txt`. How many of the threats must be answered before the next release?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Two numbers",id:"s-two-numbers"},near:[{k:"ans",v:"3",html:"The false message has 9 points. It must be answered within three months."},{k:"ans",v:"1",html:"Is the threat with the stolen passwords rated right? Four times three."},{k:"prog",name:"cat"}],hints:["<code>cat ~/notes/limits.txt</code>. The list is sorted by score.","Which threats have 10 points or more?","The refunds and the stolen passwords: <strong>2</strong>."],learnHtml:"A limit saves you a discussion for each threat. Mary has fixed it before she saw the numbers. That is the right order: whoever chooses the limit afterwards chooses the result.",answer:{v:"2"},titleHtml:"Read the rules of the house in <code>~/notes/limits.txt</code>. How many of the threats must be answered before the next release?"},{id:"refund",title:"Begin at the top. Choose the response and a measure for the refunds that really stops it",type:"simulated_state",condition:"card(office, resp) && card(office, m)",see:{t:"Does the measure really work?",id:"s-does-the-measure-really-work"},near:[{k:"if",cond:"card(office, resp)",html:"The response is right. Now a measure. If the remark is red, the attacker still gets in."}],hints:["The response: build something against it.","Where must the check happen: in the help, in the browser or on the server?","<code>Mitigate</code>, and <code>The server checks for every request whether this person belongs to the office</code>."],learnHtml:"Ask of every measure: does the attacker still get what he wants? He knows the address of the page. He controls his own browser. There is only one place that he does not control.",answer:{steps:["<code>Mitigate</code>, and <code>The server checks for every request whether this person belongs to the office</code>."]},titleHtml:"Begin at the top. Choose the response and a measure for the refunds that really stops it"},{id:"two",title:"The same for the two threats of type Spoofing",type:"simulated_state",condition:"card(stolen, resp) && card(stolen, m) && card(fake, resp) && card(fake, m)",see:{t:"Does the measure really work?",id:"s-does-the-measure-really-work"},near:[{k:"if",cond:"card(stolen, m)",html:"The passwords are done. Now the message from Tidepay."},{k:"if",cond:"card(fake, m)",html:"Tidepay is done. Now the passwords."}],hints:["For the customers: something that they have, and not only something that they know.","For Tidepay: they sign their messages with a key that only they have.","Both <code>Mitigate</code>: the second factor with the check for stolen passwords, and the check of the signature."],learnHtml:"In both cases somebody is not who he says he is. A password alone is no proof any more when it stands in a list. And a message that says &quot;I am Tidepay&quot; is no proof either. Both need something that a stranger cannot make up.",answer:{steps:["Both <code>Mitigate</code>: the second factor with the check for stolen passwords, and the check of the signature."]},titleHtml:"The same for the two threats of type Spoofing"},{id:"give",title:"Martin cannot stop the flood of orders himself. Which response fits, and which measure?",type:"simulated_state",condition:"card(flood, resp) && card(flood, m)",see:{t:"Four responses",id:"s-four-responses"},near:[{k:"if",cond:"card(flood, m)",html:"The measure is right. Who does the work here? Choose the response that says so."}],hints:["You give the work to somebody else. Which response is this?","Who sits in front of our line to the internet?","<code>Transfer</code>, and <code>The provider filters the traffic before it reaches us, by contract</code>."],learnHtml:"Martin is right: when the line is full, no setting on the server helps. Somebody who sits in front of the line must do it. This costs money each month, and it moves the work, not the responsibility.",answer:{steps:["<code>Transfer</code>, and <code>The provider filters the traffic before it reaches us, by contract</code>."]},titleHtml:"Martin cannot stop the flood of orders himself. Which response fits, and which measure?"},{id:"away",title:"What we do not send cannot be read by anybody. Choose the response and the measure for the confirmation",type:"simulated_state",condition:"card(post, resp) && card(post, m)",see:{t:"Four responses",id:"s-four-responses"},near:[{k:"if",cond:"card(post, m)",html:"The measure is right. You do not protect the address, you leave it out. Which response is that?"}],hints:["Which response takes away the thing itself?","Read what Paige says under <code>What we know</code>.","<code>Eliminate</code>, and <code>Leave name and address out of the mail, and send only a link to the order</code>."],learnHtml:"The cheapest answer to a threat is often a question: do we need this at all? The mail contains the address, because somebody once found it nice. Nobody has asked for it, and the customer knows where he lives.",answer:{steps:["<code>Eliminate</code>, and <code>Leave name and address out of the mail, and send only a link to the order</code>."]},titleHtml:"What we do not send cannot be read by anybody. Choose the response and the measure for the confirmation"},{id:"accept",title:"One threat is so small that the answer costs more than the damage. Accept it: response, status, and the owner who may decide this",type:"simulated_state",condition:"card(deny, resp) && card(deny, status, accepted) && card(deny, owner, Paige Riley)",see:{t:"Four responses",id:"s-four-responses"},near:[{k:"if",cond:"card(deny, resp) && !card(deny, status, accepted)",html:"The response says what we want to do. The status says that it is decided. Change it, too."},{k:"if",cond:"card(deny, status, accepted) && !card(deny, owner, Paige Riley)",html:"Who may accept a threat for the shop? It stands in <code>~/notes/limits.txt</code>."}],hints:["Which threat has the lowest score besides the confirmation, and costs only 60 pounds?","Threat 7. The rules in <code>~/notes/limits.txt</code> name the person.","Response <code>Accept</code>, status <code>Accepted</code>, owner <code>Paige Riley</code>."],learnHtml:"One hour a year is cheaper than any protection. But &quot;we do nothing&quot; must be a decision of somebody who may decide it. Otherwise it looks in a year as if it had been forgotten. The rules of the house say who that is.",answer:{steps:["Response <code>Accept</code>, status <code>Accepted</code>, owner <code>Paige Riley</code>."]},titleHtml:"One threat is so small that the answer costs more than the damage. Accept it: response, status, and the owner who may decide this"},{id:"keep",title:"Choose response and measure for the disk",type:"simulated_state",condition:"card(disk, resp) && card(disk, m)",see:{t:"Does the measure really work?",id:"s-does-the-measure-really-work"},near:[{k:"if",cond:"card(disk, resp)",html:"The response is right. Now a measure that still helps when the disk is gone."}],hints:["Imagine the disk on the table of the thief. What must he see?","A camera shows who it was. Does it make the data unreadable?","<code>Mitigate</code>, and <code>Encrypt the disk</code>."],learnHtml:"A thief who has the disk in his hands can take all the time in the world. No sign-in protects it then. So the data itself must be useless for him. The copies must stay: you need them when the server breaks.",answer:{steps:["<code>Mitigate</code>, and <code>Encrypt the disk</code>."]},titleHtml:"Choose response and measure for the disk"},{id:"proof",title:"Nora and Martin both say: done. Read the two files in `~/proof`. Set the status `Mitigated` only for the threat that is proved, and leave the other one open",type:"simulated_state",condition:"card(office, status, mitigated) && card(disk, status, open)",see:{t:"Did we do a good job?",id:"s-did-we-do-a-good-job"},near:[{k:"if",cond:"card(disk, status, mitigated)",html:"Read <code>~/proof/disk.txt</code> again. The type is ext4, and an encrypted disk would show crypto_LUKS. Set it back to <code>Open</code>."},{k:"prog",name:"cat"}],hints:["<code>cat ~/proof/refund.txt ~/proof/disk.txt</code>","403 means forbidden, 200 means allowed. Which one does the customer get? And does the disk show <code>crypto_LUKS</code>?","Set threat 4 to <code>Mitigated</code>. The disk stays <code>Open</code>."],learnHtml:"Two people say &quot;done&quot;, and both believe it. The files show what a test and a look at the disk say. For the page, somebody has tried the attack, and has also checked that the office can still work. For the disk, there is only an old picture.",answer:{steps:["Set threat 4 to <code>Mitigated</code>.","The disk stays <code>Open</code>."]},titleHtml:"Nora and Martin both say: done. Read the two files in <code>~/proof</code>. Set the status <code>Mitigated</code> only for the threat that is proved, and leave the other one open"},{id:"owner",title:"Every threat that is still open needs a name beside it. Give each of them an owner",type:"simulated_state",condition:"card(stolen, owner) && card(post, owner) && card(flood, owner) && card(disk, owner) && card(fake, owner)",see:{t:"Did we do a good job?",id:"s-did-we-do-a-good-job"},near:[{k:"if",cond:"card(stolen, owner) || card(disk, owner)",html:"Some have an owner already. Look through all five open threats."}],hints:["In the field <code>Show</code>, choose <code>Only open ones</code>.","Five threats are open. Who would you ask about each of them?","For example: Nora for the passwords, Jason for Tidepay and the mail, Martin for the flood and the disk."],learnHtml:"A threat without a name beside it will still be there next year. The owner does not have to do the work himself. He has to know how it stands. One person, never &quot;the team&quot;.",answer:{steps:["For example: Nora for the passwords, Jason for Tidepay and the mail, Martin for the flood and the disk."]},titleHtml:"Every threat that is still open needs a name beside it. Give each of them an owner"}],flags:[],quiz:[{id:"q1",prompt:"You remove the upload of photos, because nobody uses it. Which response is this?",options:["Transfer, because now the customers have to send their photos by mail","Accept","Eliminate","Mitigate"],correct:2,explanation:"What does not exist cannot be attacked. It is the safest response, and the one that people forget.",promptHtml:"You remove the upload of photos, because nobody uses it. Which response is this?",optionsHtml:["Transfer, because now the customers have to send their photos by mail","Accept","Eliminate","Mitigate"],explHtml:"What does not exist cannot be attacked. It is the safest response, and the one that people forget."},{id:"q2",prompt:"The provider filters the traffic for you, by contract. Whose problem is it when the shop is down?",options:["Still yours, in the eyes of your customers","Only the problem of the provider","The problem of the attacker","Nobody's, because a contract exists and everything is regulated in it"],correct:0,explanation:"You can hand over the work and a part of the cost. The customers and your name stay with you. So check from time to time whether the other side does its work.",promptHtml:"The provider filters the traffic for you, by contract. Whose problem is it when the shop is down?",optionsHtml:["Still yours, in the eyes of your customers","Only the problem of the provider","The problem of the attacker","Nobody&#39;s, because a contract exists and everything is regulated in it"],explHtml:"You can hand over the work and a part of the cost. The customers and your name stay with you. So check from time to time whether the other side does its work."},{id:"q3",prompt:"Two people rate the same threat with 6 and with 20. What do you do?",options:["Rate it again next month","Take the higher number, because that is always the safe way in security","Ask both which facts they have in mind","Take the average, 13"],correct:2,explanation:"The number is less important than the talk about it. Usually one of them knows something that the other one does not.",promptHtml:"Two people rate the same threat with 6 and with 20. What do you do?",optionsHtml:["Rate it again next month","Take the higher number, because that is always the safe way in security","Ask both which facts they have in mind","Take the average, 13"],explHtml:"The number is less important than the talk about it. Usually one of them knows something that the other one does not."},{id:"q4",prompt:'What does "accept" mean?',options:["Somebody who may decide this has decided to live with it","The threat cannot happen","It will be repaired in the next version, as soon as somebody has time for it","Nobody has had time to look at it"],correct:0,explanation:"Accepting is a decision with a name and a date. Everything else is forgetting.",promptHtml:"What does &quot;accept&quot; mean?",optionsHtml:["Somebody who may decide this has decided to live with it","The threat cannot happen","It will be repaired in the next version, as soon as somebody has time for it","Nobody has had time to look at it"],explHtml:"Accepting is a decision with a name and a date. Everything else is forgetting."},{id:"q5",prompt:"Martin says that the disk is encrypted now. When do you set the status to `Mitigated`?",options:["Never, because a measure can always break again","When somebody has shown it","After the next audit, at the end of the year","At once, because Martin is reliable"],correct:1,explanation:'Trust Martin, and look at the disk with `lsblk`. Between "I have done it" and "it works" lies one forgotten restart.',promptHtml:"Martin says that the disk is encrypted now. When do you set the status to <code>Mitigated</code>?",optionsHtml:["Never, because a measure can always break again","When somebody has shown it","After the next audit, at the end of the year","At once, because Martin is reliable"],explHtml:"Trust Martin, and look at the disk with <code>lsblk</code>. Between &quot;I have done it&quot; and &quot;it works&quot; lies one forgotten restart."}],groups:[{title:"Two numbers for each",checks:["first","spoof","disk","small","before"]},{title:"Four responses",checks:["refund","two","give","away","accept","keep"]},{title:"Prove it",checks:["proof","owner"]}],walk:`<ol>
<li>Threat 4: likelihood 5, impact 3. Score 15.</li>
<li>Stolen passwords: 4 and 3. False message: 3 and 3.</li>
<li>The disk: 2 and 4. The flood: 3 and 2.</li>
<li>The confirmation: 2 and 1. &quot;Never ordered&quot;: 3 and 1.</li>
<li>Only the refunds (15) and the stolen passwords (12) have 10 or more: <strong>2</strong>.</li>
<li>Mitigate: the server checks for every request.</li>
<li>Mitigate both: second factor and no stolen passwords, and the signature of Tidepay.</li>
<li>Transfer: the provider filters.</li>
<li>Eliminate: no name and no address in the mail.</li>
<li>Response <code>Accept</code>, status <code>Accepted</code>, owner <code>Paige Riley</code>.</li>
<li>Mitigate: encrypt the disk.</li>
<li><code>refund.txt</code> shows 403 for customers and 200 for the office: <code>Mitigated</code>. <code>disk.txt</code> shows <code>ext4</code> without encryption: it stays <code>Open</code>.</li>
<li>Choose an owner for each of the five open ones.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to give a threat two numbers that others can follow</li>
<li>The four responses to a threat</li>
<li>How to tell a good measure from a pretty one</li>
<li>When a threat is really closed</li>
</ul>
<h2 id="s-two-numbers">Two numbers</h2>
<p>Seven threats, two developers, two weeks. Somebody must decide what comes first. The usual way: two numbers from 1 to 5, multiplied.</p>
<p><strong>Likelihood:</strong> how often will this happen?</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Once in many years</td>
</tr>
<tr>
<td>2</td>
<td>Once in some years</td>
</tr>
<tr>
<td>3</td>
<td>Every year</td>
</tr>
<tr>
<td>4</td>
<td>Every month</td>
</tr>
<tr>
<td>5</td>
<td>Every week</td>
</tr>
</tbody></table></div>
<p><strong>Impact:</strong> how bad is it when it happens?</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>A bad hour</td>
</tr>
<tr>
<td>2</td>
<td>A bad day</td>
</tr>
<tr>
<td>3</td>
<td>A bad month</td>
</tr>
<tr>
<td>4</td>
<td>It threatens the company</td>
</tr>
<tr>
<td>5</td>
<td>People are hurt, or the company ends</td>
</tr>
</tbody></table></div>
<p>Score 1 to 4 is low, 5 to 9 medium, 10 to 16 high, and 20 to 25 critical. You know this from the risk register of module 19. The difference: a register is about the whole company and is kept by one office. Here, a team rates the threats of <strong>one system</strong>, so that it knows what to build next.</p>
<h3 id="s-facts-first">Facts first</h3>
<p>A number without a reason is an opinion. Look for facts before you choose:</p>
<ul>
<li><strong>How often?</strong> The log, the incidents of the last years, a report about your trade. How easy is it, and who would like to do it?</li>
<li><strong>How bad?</strong> Ask the people who would have the work. How many customers? How many hours? What would the newspaper write?</li>
</ul>
<p>And write the facts beside the number. In half a year, somebody will ask why you chose a 3.</p>
<h3 id="s-the-limits-of-numbers">The limits of numbers</h3>
<p>Two times three is not twice as bad as one times three. The numbers only put things in order. If two people rate the same threat very differently, do not take the average. Ask both for their facts.</p>
<p>There are other ways. The <strong>OWASP Risk Rating Methodology</strong> asks sixteen small questions. <strong>DREAD</strong> was used at Microsoft with five letters, and was given up, because everybody gave different points. <strong>CVSS</strong>, from module 23, rates holes that exist already, in products of others. For a design on paper it is too fine.</p>
<h2 id="s-four-responses">Four responses</h2>
<p>For each threat there are four possible responses:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Response</th>
<th>It means</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Eliminate</strong></td>
<td>Take away the thing that makes it possible</td>
<td>Do not send the address at all</td>
</tr>
<tr>
<td><strong>Mitigate</strong></td>
<td>Build something against it, so that it is rarer or less bad</td>
<td>Check on the server who may do this</td>
</tr>
<tr>
<td><strong>Transfer</strong></td>
<td>Somebody else does the work or pays the damage</td>
<td>A provider filters the traffic. An insurance</td>
</tr>
<tr>
<td><strong>Accept</strong></td>
<td>Live with it, on purpose</td>
<td>One hour of work a year</td>
</tr>
</tbody></table></div>
<p>Ask in this order. Can we leave it out? That is the best and the cheapest answer, and hardly anybody thinks of it. Only then: what can we build?</p>
<p><strong>Transfer</strong> moves work and money, never the responsibility. If your provider sleeps, your customers still call you.</p>
<p><strong>Accept</strong> needs three things: a person who <strong>may</strong> decide it, a reason, and a date for looking again. In this company, only the product owner may do it. A developer who says &quot;that never happens&quot; has accepted nothing. He has forgotten something.</p>
<h2 id="s-does-the-measure-really-work">Does the measure really work?</h2>
<p>Many measures feel good and change nothing. Ask of each one: <strong>does the attacker still get what he wants?</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Sounds good</th>
<th>But</th>
</tr>
</thead>
<tbody><tr>
<td>We remove the link to the page</td>
<td>The page is still there</td>
</tr>
<tr>
<td>The browser hides the button</td>
<td>The browser belongs to the visitor</td>
</tr>
<tr>
<td>We write it into the terms</td>
<td>The attacker does not read them</td>
</tr>
<tr>
<td>We tell the people to be careful</td>
<td>They already are, until one bad day</td>
</tr>
<tr>
<td>We put up a camera</td>
<td>It tells you who it was. That can help, but it stops nobody</td>
</tr>
</tbody></table></div>
<p>What works usually has this shape: <strong>the server</strong> checks, for <strong>every</strong> request, something that the attacker <strong>cannot make up</strong>. Or the thing that he wants is not there, or cannot be read.</p>
<p>Some standard answers for the six letters:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Letter</th>
<th>What helps</th>
</tr>
</thead>
<tbody><tr>
<td>S</td>
<td>Good sign-in, second factor, signatures under messages</td>
</tr>
<tr>
<td>T</td>
<td>Checks on the server, signatures, encryption on the way</td>
</tr>
<tr>
<td>R</td>
<td>Logs that nobody can change, receipts</td>
</tr>
<tr>
<td>I</td>
<td>Encryption, fewer data, checks who may read</td>
</tr>
<tr>
<td>D</td>
<td>Limits, reserve, filters at the provider</td>
</tr>
<tr>
<td>E</td>
<td>Checks of the rights for each request, small rights</td>
</tr>
</tbody></table></div>
<h2 id="s-did-we-do-a-good-job">Did we do a good job?</h2>
<p>This is the fourth question of threat modelling, and the one that is skipped most often. A measure can be planned, built, installed, switched on and working. These are five different things.</p>
<p>So a threat is closed when somebody has <strong>shown</strong> it:</p>
<ul>
<li><strong>Try the attack yourself</strong>, on your own test system. As a customer, open the page for refunds. The answer must be <code>403</code>. And then as a member of the office: <code>200</code>. Otherwise you have stopped the work, too.</li>
<li><strong>Look at the thing itself.</strong> <code>lsblk</code> shows whether a disk is encrypted.</li>
<li>Best of all: make a <strong>test</strong> from it that runs with each new version. Lab 10 shows how.</li>
</ul>
<p>Keep the proof beside the threat. And give every open threat an <strong>owner</strong>, one person and not a team. What belongs to everybody is done by nobody.</p>
<p>After the measure, rate again if you like: what is left is called the <strong>residual risk</strong>. It is rarely zero.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://owasp.org/www-community/OWASP_Risk_Rating_Methodology" target="_blank" rel="noopener noreferrer">OWASP Risk Rating Methodology</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Cheat Sheet: Threat Modeling, responses</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/30/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-30, Guide for Conducting Risk Assessments</a></li>
</ul>
`,module:"29-threat-modelling"},{schema_version:1,id:"06-attack-trees",title:"Attack trees: the cheapest way in",summary:"STRIDE asks what can go wrong everywhere. An attack tree asks about one goal, and shows all ways to it. Build one, put prices on it, and close the ways that a thief would really take.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["attack tree","threat modelling","cost of attack","controls","budget"],objectives:["Build an attack tree with OR and AND","Calculate the cheapest way to the goal","See why a better door sometimes changes nothing","Spend a small budget where it raises the price of the attack"],standards:{nist:["SP 800-154","SP 800-30r1"],cwe:["CWE-639","CWE-89","CWE-311"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sdlc"],apps:["trees","terminal","files","editor","guide"],open:["trees"],banner:!1,notify:{title:"From: Mary Oakley",body:"A shop in the next town has lost the addresses of all its customers. How would somebody do that to us? Martin wants to spend 1,500 pounds on a new steel door. I have 2,000 pounds for the whole year.",icon:"trees"},files:[{path:"/home/learner/logs/web.log",age:0,content:`203.0.113.8 - - [18/Nov/2026:08:41:02 +0000] "GET /orders/4709 HTTP/2.0" 200 1841
203.0.113.140 - - [18/Nov/2026:08:43:19 +0000] "GET /orders/4712 HTTP/2.0" 200 1790
198.51.100.61 - - [18/Nov/2026:08:44:00 +0000] "GET /orders/4701 HTTP/2.0" 200 1822
198.51.100.61 - - [18/Nov/2026:08:44:02 +0000] "GET /orders/4702 HTTP/2.0" 200 1834
198.51.100.61 - - [18/Nov/2026:08:44:04 +0000] "GET /orders/4703 HTTP/2.0" 200 1799
203.0.113.77 - - [18/Nov/2026:08:44:05 +0000] "GET /orders/4713 HTTP/2.0" 200 1805
198.51.100.61 - - [18/Nov/2026:08:44:06 +0000] "GET /orders/4704 HTTP/2.0" 200 1851
198.51.100.61 - - [18/Nov/2026:08:44:08 +0000] "GET /orders/4705 HTTP/2.0" 200 1810
198.51.100.61 - - [18/Nov/2026:08:44:10 +0000] "GET /orders/4706 HTTP/2.0" 200 1828
203.0.113.8 - - [18/Nov/2026:08:45:51 +0000] "GET /catalogue HTTP/2.0" 200 9120
`}],sdlc:{tree:{root:{name:"Get the addresses of all customers",kind:"or",kids:[{name:"Through the web shop",kind:"or",kids:[{name:"Open every order by its number",key:"idor"},{name:"Write a command into the search field",key:"sqli"}]}]},notes:`What it costs a thief, estimated by Nora and Martin (time, tools, helpers):
- Open every order by its number: 20 pounds, one evening
- Write a command into the search field: 300 pounds, he must know something about it
- Get into the building at night: 700 pounds
- Open the lock of the server room: 250 pounds
- Plug the disk into another computer: nothing, 0 pounds
- Bribe somebody in the office: 2,000 pounds
- Write a false mail that looks real: 100 pounds
- Get past the code on the telephone: 900 pounds`,parts:[{t:"Take the disk with the copies",group:!0},{t:"Get into the building at night",key:"night"},{t:"Open the lock of the server room",key:"lock"},{t:"Plug the disk into another computer",key:"read"},{t:"Through a person in the office",group:!0},{t:"Bribe somebody in the office",key:"bribe"},{t:"Take over an account by mail",group:!0},{t:"Write a false mail that looks real",key:"mail"},{t:"Get past the code on the telephone",key:"code"}],budget:2e3,measures:[{id:"door",t:"A steel door for the server room",price:1500,on:{lock:1400}},{id:"check",t:"Check for each order who may see it",price:400,on:{idor:"stop"}},{id:"param",t:"Hand text to the database only as a parameter",price:300,on:{sqli:"stop"}},{id:"crypt",t:"Encrypt the disk with the copies",price:100,on:{read:"stop"}},{id:"keys",t:"Security keys instead of codes on the telephone",price:600,on:{code:15e3}},{id:"four",t:"Two people are needed to export all customers",price:500,on:{bribe:8e3}},{id:"guard",t:"A guard walks around the building at night",price:1900,on:{night:3e3}}]}}},checks:[{id:"prices",title:"In **Attack Trees**, the goal stands at the top. Two steps lie below `Through the web shop`. Enter what each of them costs a thief",detail:"The numbers stand in the notes on the right",type:"simulated_state",condition:"price(Open every order by its number, 20) && price(Write a command into the search field, 300)",see:{t:"Prices are estimates",id:"s-prices-are-estimates"},near:[{k:"if",cond:"price(Open every order by its number, 300)",html:"This is the number of the other step. One evening with a browser is cheap."},{k:"if",cond:"price(Open every order by its number, 20)",html:"One price is there. Now choose the second step."}],hints:["Choose a step in the tree. The field for the price appears on the right.","The numbers stand below, in the notes.","20 for the orders by number, 300 for the search field."],learnHtml:"A thief also calculates. He has an evening, a computer and little patience. Nora and Martin have estimated what each step costs him. The numbers are rough, and that is enough: you only want to see which way is cheap.",answer:{steps:["20 for the orders by number, 300 for the search field."]},titleHtml:"In <strong>Attack Trees</strong>, the goal stands at the top. Two steps lie below <code>Through the web shop</code>. Enter what each of them costs a thief",detailHtml:"The numbers stand in the notes on the right"},{id:"cheap",title:"What does the cheapest way to the goal cost him now?",type:"answer_submitted",prompt:"Pounds",accept:["20","20 pounds","£20"],see:{t:"Which way does he take?",id:"s-which-way-does-he-take"},near:[{k:"ans",v:"320",html:"He does not need both. One of the two is enough, so nothing is added."},{k:"ans",v:"300",html:"He can choose. Why should he take the dearer way?"}],hints:["Look at the line above the tree.","For OR, the smaller number counts.","The cheapest way costs <strong>20</strong> pounds."],learnHtml:"The program has already calculated: both steps are ways through the shop, and one of them is enough. The first line above the tree says the result, and the way is marked. It is not a pleasant number for the addresses of 3,100 people.",answer:{v:"20"},titleHtml:"What does the cheapest way to the goal cost him now?"},{id:"live",title:"Is this only theory? Read `~/logs/web.log`. Which address is opening one order after the other?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.61"],see:{t:"From the tree to the real world",id:"s-from-the-tree-to-the-real-world"},near:[{k:"ans",v:"203.0.113.8",html:"This is Lily with her own order, and then the catalogue. Look for somebody who goes up one by one."},{k:"prog",name:"cut"},{k:"prog",name:"grep"}],hints:["<code>cat ~/logs/web.log</code>. The address stands at the beginning of each line, the page in the middle.","<code>cut -d&#39; &#39; -f1 ~/logs/web.log | sort | uniq -c</code>","<strong>198.51.100.61</strong> opens 4701 to 4706, one every two seconds."],learnHtml:"Before you go on, look out of the window. The log of the web shop shows who opened which page. A normal customer looks at one order, perhaps two. Look for somebody who counts.",answer:{v:"198.51.100.61"},titleHtml:"Is this only theory? Read <code>~/logs/web.log</code>. Which address is opening one order after the other?"},{id:"disk",title:"Second way: add `Take the disk with the copies` below the goal, and its three steps below it",type:"simulated_state",condition:"under(Take the disk with the copies, Get the addresses of all customers) && under(Get into the building at night, Take the disk with the copies) && under(Open the lock of the server room, Take the disk with the copies) && under(Plug the disk into another computer, Take the disk with the copies)",see:{t:"One goal, all ways",id:"s-one-goal-all-ways"},near:[{k:"if",cond:"under(Get into the building at night, Get the addresses of all customers)",html:"This step lies directly below the goal. With the field <code>Belongs to</code> you can move it below <code>Take the disk with the copies</code>."},{k:"if",cond:"node(Take the disk with the copies)",html:"The way is there. Choose it before you add its steps."}],hints:["Choose the goal at the top. On the right, take <code>Take the disk with the copies</code> from the notes and press <code>Add</code>.","Then choose this new line, and add the steps below it, not below the goal.","The steps: into the building at night, open the lock of the server room, plug the disk into another computer."],learnHtml:"Somebody who knows nothing about computers can still have the addresses, because they lie on a disk. This way has steps that belong together. First add the way itself below the goal, then its steps below the way.",answer:{steps:["The steps: into the building at night, open the lock of the server room, plug the disk into another computer."]},titleHtml:"Second way: add <code>Take the disk with the copies</code> below the goal, and its three steps below it"},{id:"and",title:"Is one of these three steps enough for the thief? Choose `OR` or `AND`, and enter the prices",type:"simulated_state",condition:"kind(Take the disk with the copies, and) && price(Get into the building at night, 700) && price(Open the lock of the server room, 250) && price(Plug the disk into another computer, 0)",see:{t:"OR and AND",id:"s-or-and-and"},near:[{k:"if",cond:"kind(Take the disk with the copies, or) && price(Plug the disk into another computer, 0)",html:"With OR, plugging in the disk would be enough, and it costs nothing. But how does he get the disk?"},{k:"if",cond:"kind(Take the disk with the copies, and) && !price(Plug the disk into another computer, 0)",html:"A step that costs nothing still needs its number: 0. An empty field means that nobody has thought about it."}],hints:["Choose <code>Take the disk with the copies</code>. On the right there are two buttons.","He needs all three steps. And the prices stand in the notes.","<code>AND</code>, and the prices 700, 250 and 0. Enter the 0 as well."],learnHtml:"Being in the building is not enough, and an open server room is of no use to somebody who stands in the street. Ask for each step: is he through when he can do only this one?",answer:{steps:["<code>AND</code>, and the prices 700, 250 and 0.","Enter the 0 as well."]},titleHtml:"Is one of these three steps enough for the thief? Choose <code>OR</code> or <code>AND</code>, and enter the prices"},{id:"sum",title:"What does the whole way to the disk cost him?",type:"answer_submitted",prompt:"Pounds",accept:["950","950 pounds","£950"],see:{t:"OR and AND",id:"s-or-and-and"},near:[{k:"ans",v:"250",html:"That is the cheapest one of the steps. But he needs all of them."},{k:"ans",v:"0",html:"That is the cheapest one of the steps. But he needs all of them."}],hints:["Look at the number behind <code>Take the disk with the copies</code>.","700 for the building, 250 for the lock, nothing for the cable.","<strong>950</strong> pounds."],learnHtml:"Now the numbers are added up, because he has to pay for each step. The price stands behind the line of the way. The goal has not changed: his sofa is still cheaper than your window.",answer:{v:"950"},titleHtml:"What does the whole way to the disk cost him?"},{id:"person",title:"Third way: `Through a person in the office`. He can bribe somebody, or take over an account by mail. For the account, he needs two steps. Build this part, with prices",type:"simulated_state",condition:"under(Through a person in the office, Get the addresses of all customers) && under(Bribe somebody in the office, Through a person in the office) && under(Take over an account by mail, Through a person in the office) && under(Write a false mail that looks real, Take over an account by mail) && under(Get past the code on the telephone, Take over an account by mail) && kind(Through a person in the office, or) && kind(Take over an account by mail, and) && price(Bribe somebody in the office, 2000) && price(Write a false mail that looks real, 100) && price(Get past the code on the telephone, 900)",see:{t:"OR and AND",id:"s-or-and-and"},near:[{k:"if",cond:"kind(Take over an account by mail, or) && node(Get past the code on the telephone)",html:"The mail brings him the password. Is he through then? The account also asks for a code."},{k:"if",cond:"under(Write a false mail that looks real, Through a person in the office)",html:"The mail is a step of <code>Take over an account by mail</code>. Move it with <code>Belongs to</code>."},{k:"if",cond:"node(Through a person in the office)",html:"Go on from the top to the bottom: choose a line, then add what lies below it."}],hints:["Below the goal: <code>Through a person in the office</code>. Below that: <code>Bribe somebody in the office</code> and <code>Take over an account by mail</code>.","Below the account: the false mail, and the code on the telephone. He needs both.","The office is OR, the account is AND. Prices: 2,000 for the bribe, 100 for the mail, 900 for the code."],learnHtml:"The third way needs neither a computer nor a crowbar, but a person. Here both kinds are mixed: he can choose between money and a trick, and the trick has two steps. Think about each node by itself.",answer:{steps:["The office is OR, the account is AND.","Prices: 2,000 for the bribe, 100 for the mail, 900 for the code."]},titleHtml:"Third way: <code>Through a person in the office</code>. He can bribe somebody, or take over an account by mail. For the account, he needs two steps. Build this part, with prices"},{id:"door",title:"Martin wants the steel door. Buy it and look at the first line. By how many pounds does the cheapest way become dearer?",type:"answer_submitted",prompt:"Pounds",accept:["0","none","nothing","0 pounds"],see:{t:"Which way does he take?",id:"s-which-way-does-he-take"},near:[{k:"ans",v:"1150",html:"That is what the way to the disk costs more. But he does not take this way."},{k:"ans",v:"1500",html:"That is what the door costs us. What does it cost the thief?"}],hints:["Below the tree stands what you can do. Press on the steel door.","The way to the disk becomes dearer. But which way is marked?","The first line still says 20 pounds. The difference is <strong>0</strong>."],learnHtml:"A steel door is solid, and everybody can see it. That is why such things are bought. The tree shows whether a thief would notice it. Buy it, and compare the first line before and after.",answer:{v:"0"},titleHtml:"Martin wants the steel door. Buy it and look at the first line. By how many pounds does the cheapest way become dearer?"},{id:"first",title:"Give the door back. Close the way that is really the cheapest one, and nothing else",type:"simulated_state",condition:"bought(check) && !bought(door) && tree.spent == 400 && tree.cost == 300",see:{t:"Which way does he take?",id:"s-which-way-does-he-take"},near:[{k:"if",cond:"bought(door)",html:"The door is still bought. Press on it to give it back."},{k:"if",cond:"bought(check) && tree.spent > 400",html:"Right measure. Give the others back for now, to see what this one does alone."}],hints:["Press on the door once more to give it back.","Which measure closes <code>Open every order by its number</code>?","Only <code>Check for each order who may see it</code>. The first line then says 300."],learnHtml:"The cheapest way decides. It is also the one on which somebody is walking right now, as the log has shown. The answer is the requirement that you wrote in lab 2, and it costs less than a third of the door.",answer:{steps:["Only <code>Check for each order who may see it</code>.","The first line then says 300."]},titleHtml:"Give the door back. Close the way that is really the cheapest one, and nothing else"},{id:"next",title:"The thief takes the next way. Close it too, and look at which one is marked now",type:"simulated_state",condition:"bought(check) && bought(param) && tree.cost == 950",see:{t:"Which way does he take?",id:"s-which-way-does-he-take"},near:[{k:"if",cond:"bought(param) && !bought(check)",html:"The first measure must stay. Otherwise the way for 20 pounds is open again."}],hints:["The marked way leads through the search field.","Which measure is about text and the database?","Buy <code>Hand text to the database only as a parameter</code>. The disk is marked then, with 950 pounds."],learnHtml:"The thief does not give up, he takes the next way. This is normal, and no reason to be sad: each step makes it dearer for him. Close this way, too, and see where he goes then.",answer:{steps:["Buy <code>Hand text to the database only as a parameter</code>.","The disk is marked then, with 950 pounds."]},titleHtml:"The thief takes the next way. Close it too, and look at which one is marked now"},{id:"raise",title:"Mary has 2,000 pounds. Choose the measures so that the cheapest way costs at least 5,000 pounds",type:"simulated_state",condition:"tree.cost >= 5000 && tree.spent <= 2000",see:{t:"Closing an AND is easier",id:"s-closing-an-and-is-easier"},near:[{k:"if",cond:"bought(door)",html:"The door takes three quarters of your money. For the disk, there is something for 100 pounds."},{k:"if",cond:"bought(crypt) && tree.cost < 5000",html:"The disk is useless now. Which way is marked? Both ways through the office need an answer."},{k:"if",cond:"tree.spent > 1900",html:"You are near the end of the budget. Look for the measure that is not on a marked way."}],hints:["For the disk: what costs 100 pounds and makes the last step useless?","For the office: one measure against the bribe, one against the stolen code.","Encryption (100), security keys (600) and two people for an export (500). With the first two, this is 1,900."],learnHtml:"The whole shop is closed, and people and the building are left. You have 1,300 pounds. For an AND way it is enough to close one step. Look for the one that costs you least. For the way through people, both parts must become dearer.",answer:{steps:["Encryption (100), security keys (600) and two people for an export (500).","With the first two, this is 1,900."]},titleHtml:"Mary has 2,000 pounds. Choose the measures so that the cheapest way costs at least 5,000 pounds"},{id:"own",title:"A tree is never complete. Which way has nobody thought of yet? Add at least one of your own, in your own words",type:"simulated_state",condition:"tree.own >= 1",see:{t:"From the tree to the real world",id:"s-from-the-tree-to-the-real-world"},near:[],hints:["Choose the goal, and type into the field <code>Own words</code>.","Who else gets the list with all addresses, once a year or once a month?","For example: <code>Buy the list from the company that prints our catalogues</code>. Then <code>Add</code>."],learnHtml:"A tree contains only what somebody has thought of. An attacker does not read it. So go through the company in your mind: who else has the addresses? The post, the printer of the catalogues, an old laptop, a helper who left last year.",answer:{steps:["For example: <code>Buy the list from the company that prints our catalogues</code>.","Then <code>Add</code>."]},titleHtml:"A tree is never complete. Which way has nobody thought of yet? Add at least one of your own, in your own words"}],flags:[],quiz:[{id:"q1",prompt:"A node has the kind AND, and three children that cost 10, 40 and 200. What does it cost?",options:["250","It depends on which of the children the thief begins with","10","200"],correct:0,explanation:"He needs all of them, so the prices are added up. For OR he would take the cheapest one, 10.",promptHtml:"A node has the kind AND, and three children that cost 10, 40 and 200. What does it cost?",optionsHtml:["250","It depends on which of the children the thief begins with","10","200"],explHtml:"He needs all of them, so the prices are added up. For OR he would take the cheapest one, 10."},{id:"q2",prompt:"One child of an AND node cannot be done any more. What about the node?",options:["It becomes cheaper, because one step is missing","It turns into an OR node","It is closed","Nothing changes"],correct:2,explanation:"That is the good news about AND: closing one step is enough. So look for the step that is the cheapest one for you to close. For the disk it was the encryption.",promptHtml:"One child of an AND node cannot be done any more. What about the node?",optionsHtml:["It becomes cheaper, because one step is missing","It turns into an OR node","It is closed","Nothing changes"],explHtml:"That is the good news about AND: closing one step is enough. So look for the step that is the cheapest one for you to close. For the disk it was the encryption."},{id:"q3",prompt:"The steel door did not change the cheapest way. When would it be worth its money?",options:["Never","When it costs less than 500 pounds","Always, because a strong door can never be wrong","When the way through the server room is the cheapest one left"],correct:3,explanation:"A protection counts only on the way that the attacker takes. Close the cheap ways first, then look again.",promptHtml:"The steel door did not change the cheapest way. When would it be worth its money?",optionsHtml:["Never","When it costs less than 500 pounds","Always, because a strong door can never be wrong","When the way through the server room is the cheapest one left"],explHtml:"A protection counts only on the way that the attacker takes. Close the cheap ways first, then look again."},{id:"q4",prompt:"Where do the prices in an attack tree come from?",options:["From an official list that is published every year","From the police","They are measured by attacking other companies","They are estimates, and you write down the reasons"],correct:3,explanation:"Rough numbers are enough: is it 20, 200 or 2,000? What counts is the order. Penetration testers can help you to estimate.",promptHtml:"Where do the prices in an attack tree come from?",optionsHtml:["From an official list that is published every year","From the police","They are measured by attacking other companies","They are estimates, and you write down the reasons"],explHtml:"Rough numbers are enough: is it 20, 200 or 2,000? What counts is the order. Penetration testers can help you to estimate."},{id:"q5",prompt:"When do you take an attack tree instead of STRIDE?",options:["Never, it is the older method","When one bad outcome matters and you want to see all ways to it","When there is no diagram and nobody wants to draw one","When the system is very small"],correct:1,explanation:"STRIDE goes through the whole drawing and looks for threats. The tree takes one of them, usually the worst, and goes into the depth. They work well together.",promptHtml:"When do you take an attack tree instead of STRIDE?",optionsHtml:["Never, it is the older method","When one bad outcome matters and you want to see all ways to it","When there is no diagram and nobody wants to draw one","When the system is very small"],explHtml:"STRIDE goes through the whole drawing and looks for threats. The tree takes one of them, usually the worst, and goes into the depth. They work well together."}],groups:[{title:"The way through the shop",checks:["prices","cheap","live"]},{title:"Two more ways",checks:["disk","and","sum","person"]},{title:"Spend the money well",checks:["door","first","next","raise","own"]}],walk:`<ol>
<li>20 for the orders, 300 for the search field.</li>
<li>The first line says <strong>20</strong>.</li>
<li><code>cut -d&#39; &#39; -f1 ~/logs/web.log | sort | uniq -c</code>: <strong>198.51.100.61</strong> has six orders in ten seconds.</li>
<li>Choose the goal, add <code>Take the disk with the copies</code>. Choose this one, and add the three steps.</li>
<li>All three are needed: <code>AND</code>. 700, 250 and 0.</li>
<li>Together <strong>950</strong>.</li>
<li><code>Through a person in the office</code> is OR, <code>Take over an account by mail</code> is AND. 2,000, 100 and 900.</li>
<li>The first line does not change: <strong>0</strong>.</li>
<li>Only <code>Check for each order who may see it</code>. The cheapest way costs 300 now.</li>
<li>Add <code>Hand text to the database only as a parameter</code>: 950, and the disk is marked.</li>
<li>Add the encryption (100), the security keys (600) and the two people for an export (500). Together 1,900 pounds, and the cheapest way costs 8,000.</li>
<li>For example: &quot;Buy the list from the company that prints our catalogues&quot;.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How an attack tree is built, with OR and AND</li>
<li>How to calculate the cheapest way to a goal</li>
<li>Why some good protections change nothing</li>
<li>How to spend a small budget well</li>
</ul>
<h2 id="s-one-goal-all-ways">One goal, all ways</h2>
<p>With STRIDE you went through the whole drawing and collected many threats. Now you take one of them, the one that keeps Mary awake, and turn the question round: <em>How would I do it?</em></p>
<p>An <strong>attack tree</strong> has the goal of the attacker at the top. Below it stand the ways to get there, and below them the steps. The idea became famous in 1999, in an article by Bruce Schneier. His example was a safe: pick the lock, learn the combination, cut it open, or find out that it was installed badly.</p>
<pre><code>Get the addresses of all customers                    OR
  Through the web shop                                OR
    Open every order by its number            £20
    Write a command into the search field     £300
  Take the disk with the copies                       AND
    Get into the building at night            £700
    Open the lock of the server room          £250
    Plug the disk into another computer       £0
</code></pre>
<p>The goal is always one sentence from the view of the attacker. &quot;Hack the shop&quot; is too vague. What does he want to <em>have</em> at the end?</p>
<h2 id="s-or-and-and">OR and AND</h2>
<p>Every node with children is one of two kinds:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Meaning</th>
<th>Price of the node</th>
</tr>
</thead>
<tbody><tr>
<td><strong>OR</strong></td>
<td>One child is enough</td>
<td>The <strong>cheapest</strong> child</td>
</tr>
<tr>
<td><strong>AND</strong></td>
<td>All children are needed</td>
<td>The <strong>sum</strong> of all children</td>
</tr>
</tbody></table></div>
<p>In the example, the disk costs 700 + 250 + 0 = 950. The web shop costs the smaller one of 20 and 300, so 20. The goal costs the smallest number of all ways: 20.</p>
<p>When you are not sure, ask: &quot;If he can do this one thing, is he through?&quot; Yes means OR. &quot;No, he still needs the other one&quot; means AND.</p>
<h2 id="s-prices-are-estimates">Prices are estimates</h2>
<p>The price is what the attacker has to give: time, tools, knowledge, helpers, the danger of being caught. Nobody knows it exactly. Is it 20, 200, 2,000 or 20,000? That is good enough, because you only want to know the <strong>order</strong> of the ways.</p>
<p>You can put other things on the nodes instead: how likely it is, which knowledge is needed, whether anybody would notice it. The calculation then changes a little. For &quot;would we notice?&quot;, the most hidden way is the one to worry about.</p>
<h2 id="s-which-way-does-he-take">Which way does he take?</h2>
<p>Not the most elegant one, and not the one from the film. Most attackers take the cheapest way that works. In Attack Trees, this way is marked in red.</p>
<p>This leads to a surprise: <strong>a protection on a way that he does not take changes nothing.</strong> A steel door is a good thing. But as long as he can read all orders from his sofa for 20 pounds, he never sees the door.</p>
<p>So work like this:</p>
<ol>
<li>Find the cheapest way.</li>
<li>Close it, or make it much dearer.</li>
<li>Calculate again. Another way is now the cheapest one.</li>
<li>Stop when the cheapest way costs more than the goal is worth to him, or when your money is gone.</li>
</ol>
<p>What is the goal worth? If a list with 3,100 addresses brings him 1,500 pounds, then a cheapest way of 5,000 pounds is enough. He will go to another shop. You do not need a perfect shop. You need one that is not worth it.</p>
<h2 id="s-closing-an-and-is-easier">Closing an AND is easier</h2>
<p>For an OR node, you must close <strong>every</strong> child. For an AND node, <strong>one</strong> is enough. So look at an AND way and ask: which of the steps is the cheapest one <em>for us</em> to close?</p>
<p>For the disk there are three: guards in the night, a better door, or encryption. Encryption costs 100 pounds and makes the last step impossible. Then he can take the disk home and use it as a coaster.</p>
<h2 id="s-from-the-tree-to-the-real-world">From the tree to the real world</h2>
<p>A tree is thinking on paper. Two things connect it with the ground:</p>
<ul>
<li><strong>Your logs.</strong> Is somebody on one of these ways already? A visitor who opens the orders 4701, 4702, 4703 in steps of two seconds is no customer.</li>
<li><strong>Your tests.</strong> Try the ways yourself, on your own test system and with permission. What was estimated at 300 pounds perhaps takes you ten minutes.</li>
</ul>
<p>And a tree is never complete. Show it to somebody who has not built it. The best new branches come from the cleaner, from the front desk, and from people who are lazy in a clever way.</p>
<h2 id="s-large-trees">Large trees</h2>
<p>Real trees grow quickly. Keep them readable: one goal for each tree, about three levels, short sentences. If a branch becomes a wood of its own, make it a new tree. Programs such as ADTool and AttackTree draw them, and a list with indents in a text file does it as well. Our <strong>Attack Trees</strong> is an invented one, and simple.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.schneier.com/academic/archives/1999/12/attack_trees.html" target="_blank" rel="noopener noreferrer">Bruce Schneier: Attack Trees, 1999</a></li>
<li><a href="https://www.ncsc.gov.uk/collection/risk-management/using-attack-trees-to-understand-cyber-security-risk" target="_blank" rel="noopener noreferrer">NCSC: Using attack trees to understand cyber security risk</a></li>
<li><a href="https://owasp.org/www-community/Threat_Modeling_Process" target="_blank" rel="noopener noreferrer">OWASP: Threat Modeling Process</a></li>
</ul>
`,module:"29-threat-modelling"},{schema_version:1,id:"07-small-shop",title:"A whole model: the sailmaker's shop",summary:"A sailmaker with one server asks for help. Nobody gives you a drawing this time. Find out from her files how the shop really works, model it from an empty page, and repair the two worst things.",track:"core",difficulty:"intermediate",estimated_minutes:75,tags:["threat modelling","web shop","compose","backup","dfd","stride"],objectives:["Find the parts of a system in its files, not only in what people tell","Make a complete threat model from an empty page","Rate and answer five threats with facts","Carry out the first measures yourself"],standards:{nist:["SP 800-154","SP 800-218"],cwe:["CWE-1392","CWE-472","CWE-312","CWE-1059"],owasp:["Threat Modeling Process"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sdlc"],start:"/home/learner/brightsails",apps:["soundings","terminal","editor","files","guide"],open:["soundings","terminal"],banner:!1,notify:{title:"From: Grace Hill, Bright Sails",body:"My shop runs on one server, and my nephew has set it up. He says that it is safe. I would like to know that from somebody who is not my nephew. You may look at everything, I have signed the paper. The files are on your computer.",icon:"soundings"},files:[{path:"/home/learner/brightsails/permission.txt",age:1,content:`I, Grace Hill, owner of Bright Sails, allow the security team of Harbourline
to examine my web shop, its server and its settings from 18 to 30 November
2026, and to change the files compose.yaml and backup.sh.

Grace Hill, 17 November 2026
`},{path:"/home/learner/brightsails/interview.txt",age:0,content:`Talk with Grace, 18 November, over tea

- Visitors look at the sails and send an order. The shop writes it into
  the database. An invoice goes out by post, she writes it by hand.
- "There are three programs: the web server, the shop and the database."
- When she must correct an order, she "opens the table". With what?
  "With the thing that my nephew installed. In the browser."
- Her two helpers and the nephew use the same name and password as she.
- Every night everything is copied to Boxroom, a company that rents out
  storage on the internet. "So nothing can be lost."
- 1,900 customers since 2019.
- The nephew was there last on 29 October. He changed the password of
  the database, "because one should do that".
`},{path:"/home/learner/brightsails/compose.yaml",age:60,content:`services:
  web:
    image: nginx:1.24
    ports:
      - "443:443"
    depends_on: [shop]
  shop:
    image: registry.example/brightsails/shop:3.2
    environment:
      DATABASE: db
  db:
    image: postgres:16
    ports:
      - "127.0.0.1:5432:5432"
    volumes:
      - shopdata:/var/lib/postgresql/data
  dbdesk:
    image: registry.example/dbdesk:4.8
    ports:
      - "8081:80"
    environment:
      DBDESK_USER: admin
      DBDESK_PASSWORD: admin
volumes:
  shopdata:
`},{path:"/home/learner/brightsails/backup.sh",mode:"755",age:400,content:`#!/usr/bin/env bash
# runs every night at 02:30
set -e
FILE=/tmp/shop-$(date +%F).sql.gz
pg_dump -h 127.0.0.1 -U shop shop | gzip > "$FILE"
boxroom put "$FILE" brightsails/
echo "$(date +%F) uploaded $(stat -c %s "$FILE") bytes" >> /var/log/backup.log
`},{path:"/home/learner/brightsails/backup.log",age:0,content:`2026-10-27 uploaded 1184402 bytes
2026-10-28 uploaded 1185930 bytes
2026-10-29 uploaded 1186011 bytes
2026-10-30 uploaded 20 bytes
2026-10-31 uploaded 20 bytes
2026-11-01 uploaded 20 bytes
2026-11-02 uploaded 20 bytes
2026-11-03 uploaded 20 bytes
2026-11-16 uploaded 20 bytes
2026-11-17 uploaded 20 bytes
2026-11-18 uploaded 20 bytes
`},{path:"/home/learner/brightsails/order-form.html",age:60,content:`<form method="post" action="/order">
  <input type="hidden" name="article" value="jib-32">
  <input type="hidden" name="price" value="420.00">
  <label>Name <input name="customer"></label>
  <label>Address <input name="address"></label>
  <button>Order now</button>
</form>
`}],sdlc:{model:{title:"Bright Sails",file:"/home/learner/brightsails/model.json",brief:"An empty page. Draw what you find. **Names that everybody understands:** `Visitor`, `Grace`, `Shop` (web server and program together), `Database`, `DB desk`, `Backup`, `Boxroom`, and the boundary `Server`.",owners:["Grace Hill","The nephew","The learner"],alias:{Visitor:["visitors","customer","customers","buyer"],Grace:["grace hill","office","owner"],Shop:["web shop","webshop","web server"],Database:["db","data base","postgres","postgresql"],"DB desk":["dbdesk","database tool","db tool"],Backup:["backup script","nightly backup","nightly copy","backup.sh"],Boxroom:["box room"],Server:["our server","the server","her server","shop server"]},cards:[{id:"desk",text:"Somebody on the internet finds the database tool, and signs in with admin and admin",el:["DB desk","Grace"],type:["S","E"],facts:`- Port 8081 is open to the whole world, and the password is the one from the factory.
- The log of the server shows about 40 tries at this port, every day.
- Whoever is in can read, change and delete everything. **Grace:** Then I can close the workshop.`,l:[5],i:[4,5],no:{transfer:"The tool stands on her server, and nobody else will close the door for her.",accept:"20 points, and she could close the workshop. Nobody should live with that.",type:"He pretends to be the owner, and gets all of her rights. Which letters say that?",el:"Which program lets him in?",l:"40 tries every day. This is the highest line of the scale.",i:"Read what Grace says about it."},resp:["mitigate","eliminate"],m:[{id:"ok",t:"The tool listens only on the server itself, and gets a new password",ok:!0},{id:"port",t:"Move the tool from port 8081 to port 18081",no:"The programs that search for such tools try all ports. This costs them some seconds."},{id:"name",t:"Rename the user admin to grace",no:"The name is on the website. The password is still the one from the factory, and the door is still open."}]},{id:"box",text:"Somebody breaks into Boxroom, and reads our copy with all customers",el:["Backup > Boxroom","Backup"],type:"I",facts:`- The copy is only packed, not encrypted.
- Companies like Boxroom lose data once in some years.
- 1,900 names and addresses. **Grace:** I would write letters for a month.`,l:[2],i:[3],no:{eliminate:"Without a copy in another place, a broken disk or a fire takes everything. The copy stays, but nobody else may be able to read it.",transfer:"The copies are with somebody else already, and that is the threat. The contract does not bring back the addresses.",accept:"A month of letters, and the protection is one line in a script. That is a bad bargain.",el:"Boxroom itself is not ours, we cannot change it. What is ours is what we send there. Take the arrow.",type:"Somebody reads. Nothing is changed or gone.",l:"Once in some years.",i:"Letters for a month."},resp:["mitigate"],m:[{id:"ok",t:"Encrypt the copy before it leaves the server, and keep the key somewhere else",ok:!0},{id:"other",t:"Change to a larger provider",no:"Perhaps he is broken into less often. When it happens, everything can be read again."},{id:"name",t:"Give the file a name that says nothing",no:"Whoever has the file opens it, whatever its name is."}]},{id:"price",text:"A visitor changes the price in the order form, and buys a sail for one pound",el:["Shop","Visitor > Shop"],type:"T",facts:"- The price stands in a hidden field of the form, and the shop believes it. Look at `order-form.html`.\n- **Grace:** It happens about every month that a price is odd. I thought that this was me.\n- She usually sees it when she packs. One sail costs 400 pounds: a bad day.",l:[4],i:[2],no:{eliminate:"The order form stays, and so does the price in the shop. The server only stops believing what the form says. That is a protection that we build.",transfer:"Nobody else knows the right prices of her sails.",accept:"It happens every month, and each time she loses a sail when she does not notice.",type:"A value is changed. Which letter is about changes?",l:"About every month.",i:"Grace calls it a bad day."},resp:["mitigate"],m:[{id:"ok",t:"The server looks up the price itself, and ignores what the form says",ok:!0},{id:"hide",t:"Write the price into the form in a secret code",no:"He sends back the code of a cheaper article. The price still comes from him."},{id:"law",t:"Write into the terms that nobody may do this",no:"Then she is right, and the sail is gone."}]},{id:"empty",text:"The disk of the server breaks, and the copies turn out to be empty",el:["Backup","Database"],type:"D",facts:"- `backup.log` shows the size of every copy. Read it.\n- Disks break once in some years.\n- **Grace:** Without the orders and the addresses I can close the workshop.",l:[2],i:[4,5],no:{eliminate:"Disks break, that cannot be taken away. We can only take care that the copy is good when it happens.",transfer:"Boxroom keeps what it gets, also an empty file. Whether the copy is good, only she can see.",accept:"Without the orders she can close the workshop. That is no risk to live with.",type:"The data is not there when she needs it. Which property is lost?",l:"Disks break once in some years.",i:"Read what Grace says."},resp:["mitigate"],m:[{id:"ok",t:"The script stops at an error and reports it, and once a month somebody restores a copy",ok:!0},{id:"two",t:"Copy twice each night",no:"Then she has two empty copies."},{id:"raid",t:"Buy a second disk for the server",no:"This helps when a disk breaks. A deleted table is then deleted on both, and the copies are still empty."}]},{id:"who",text:"Orders were deleted, and four people use the same account, so nobody knows who it was",el:["Grace","DB desk"],type:"R",facts:`- It happened last year, by mistake. That is how often it happens: once a year.
- They searched for a day.`,l:[3],i:[2],no:{eliminate:"The tool and the four people stay, because the work must be done. You build something so that each person can be told apart.",transfer:"Nobody outside can say later which of the four it was.",accept:"It costs a day each year, and the protection costs one hour, once.",type:"Nobody can prove who it was. This is the letter that is forgotten most often.",l:"Once a year.",i:"They searched for a day."},resp:["mitigate"],m:[{id:"ok",t:"Everybody gets an account of their own, and the tool writes a log",ok:!0},{id:"ask",t:"Ask all four to be honest",no:"They are. It was a mistake, and nobody remembers it."},{id:"pw",t:"Choose a longer password for all four",no:"Better against strangers. But the four still look like one person."}]}]}}},checks:[{id:"count",title:"Start with the facts. How many services does `compose.yaml` start?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Reading a compose file",id:"s-reading-a-compose-file"},near:[{k:"ans",v:"3",html:"That is what Grace says. What does the file say?"},{k:"ans",v:"5",html:"<code>volumes</code> at the end is no service. It is the place where the data rests."},{k:"prog",name:"grep"}],hints:["<code>cat compose.yaml</code>. The services stand two spaces further in.","<code>grep image: compose.yaml</code> shows one line for each of them.","web, shop, db and dbdesk: <strong>4</strong>."],learnHtml:"People describe a system from the front. The file describes it from behind. Each service has one line with <code>image</code>, the packed program that it starts. Count them before you believe any number.",answer:{v:"4"},titleHtml:"Start with the facts. How many services does <code>compose.yaml</code> start?"},{id:"forgot",title:"Grace speaks of three programs in `interview.txt`. Which service has she forgotten?",type:"answer_submitted",prompt:"Name of the service",accept:["dbdesk","db desk"],see:{t:"Two sources",id:"s-two-sources"},near:[{k:"ans",v:"db",html:"The database is on her list. Look for the tool with which she opens the table."},{k:"prog",name:"cat"}],hints:["<code>cat interview.txt</code>. She names the web server, the shop and the database.","The names in the file are web, shop, db and one more.","It is <strong>dbdesk</strong>."],learnHtml:"She has not lied. For her it is no program, it is &quot;that thing in the browser&quot;. Things like this are installed for one afternoon and stay for years. Compare her list with yours.",answer:{v:"dbdesk"},titleHtml:"Grace speaks of three programs in <code>interview.txt</code>. Which service has she forgotten?"},{id:"port",title:"Two services besides the web server have a line `ports`. One of them can be reached from the whole internet. At which port?",type:"answer_submitted",prompt:"Port",accept:["8081"],see:{t:"Reading a compose file",id:"s-reading-a-compose-file"},near:[{k:"ans",v:"80",html:"This is the port inside the container. From outside, you use the first number."},{k:"ans",v:"5432",html:"There, <code>127.0.0.1</code> stands in front. So only the server itself can reach it."}],hints:["Compare the lines under <code>ports</code> of <code>db</code> and <code>dbdesk</code>.","<code>127.0.0.1</code> means: only this computer. Which line has no address in front?","<code>&quot;8081:80&quot;</code>: from outside, it is port <strong>8081</strong>."],learnHtml:"Under <code>ports</code>, the first number is the port outside. If an address stands in front of it, only this address can be used. If there is none, every network card listens, also the one towards the internet.",answer:{v:"8081"},titleHtml:"Two services besides the web server have a line <code>ports</code>. One of them can be reached from the whole internet. At which port?"},{id:"core",title:"Now draw. The `Visitor` sends an order to the `Shop`, which shows him the sails. The shop writes into the `Database` and reads from it",type:"simulated_state",condition:"el(actor, Visitor) && el(process, Shop) && el(store, Database) && link(Visitor > Shop) && link(Shop > Visitor) && link(Shop > Database) && link(Database > Shop)",see:{t:"From the empty page",id:"s-from-the-empty-page"},near:[{k:"if",cond:"el(actor, Visitor) && el(process, Shop) && el(store, Database)",html:"The shapes are right. Now the four arrows: there, and back."},{k:"if",cond:"el(process, Database)",html:"The database rests, it does not act. Take the shape with the two lines."}],hints:["Three shapes: <code>External entity</code>, <code>Process</code>, <code>Data store</code>.","Four arrows: from the visitor to the shop and back, from the shop to the database and back.","Names, for example: <code>order</code>, <code>sails and prices</code>, <code>order</code>, <code>articles</code>."],learnHtml:"Begin with what earns the money. Two services are in the circle <code>Shop</code>: the web server and the program behind it. Between them, trust does not change. Give each arrow a name that says what moves.",answer:{steps:["Names, for example: <code>order</code>, <code>sails and prices</code>, <code>order</code>, <code>articles</code>."]},titleHtml:"Now draw. The <code>Visitor</code> sends an order to the <code>Shop</code>, which shows him the sails. The shop writes into the <code>Database</code> and reads from it"},{id:"tool",title:"Add the forgotten tool as `DB desk`. `Grace` uses it to see and correct the orders in the database",type:"simulated_state",condition:"el(process, DB desk) && el(actor, Grace) && link(Grace > DB desk) && link(DB desk > Grace) && link(DB desk > Database) && link(Database > DB desk)",see:{t:"How fine do you draw?",id:"s-how-fine-do-you-draw"},near:[{k:"if",cond:"link(Grace > Database)",html:"People do not reach into the store directly. The tool stands in between."},{k:"if",cond:"el(process, DB desk) && el(actor, Grace)",html:"The shapes are there. Which data goes there, and which comes back?"}],hints:["A process <code>DB desk</code> and an external entity <code>Grace</code>.","Grace sends corrections and sees orders. The tool reads and writes in the database.","Four arrows: Grace to DB desk, DB desk to Grace, DB desk to Database, Database to DB desk."],learnHtml:"This tool has a door of its own and can do everything with the data. So it is a circle of its own. Grace is outside of the system, although she owns it: the program sees only somebody with a password.",answer:{steps:["Four arrows: Grace to DB desk, DB desk to Grace, DB desk to Database, Database to DB desk."]},titleHtml:"Add the forgotten tool as <code>DB desk</code>. <code>Grace</code> uses it to see and correct the orders in the database"},{id:"night",title:"And the night: read `backup.sh`, and draw the `Backup` and `Boxroom` with their flows",type:"simulated_state",condition:"el(process, Backup) && el(actor, Boxroom) && link(Database > Backup) && link(Backup > Boxroom)",see:{t:"From the empty page",id:"s-from-the-empty-page"},near:[{k:"if",cond:"el(store, Boxroom)",html:"It stores something, that is true. But somebody else runs it, and we see only what goes in. That is an external entity."},{k:"if",cond:"link(Database > Boxroom)",html:"The data does not walk there by itself. A script carries it."},{k:"prog",name:"cat"}],hints:["<code>cat backup.sh</code>. <code>pg_dump</code> reads the whole database.","Boxroom is not ours. Which shape does it get?","Process <code>Backup</code>, external entity <code>Boxroom</code>, arrows <code>Database</code> to <code>Backup</code> and <code>Backup</code> to <code>Boxroom</code>."],learnHtml:"What runs by itself in the night is easily forgotten, because nobody sees it. Read the script line by line: where does it read, where does it send? Boxroom belongs to somebody else.",answer:{steps:["Process <code>Backup</code>, external entity <code>Boxroom</code>, arrows <code>Database</code> to <code>Backup</code> and <code>Backup</code> to <code>Boxroom</code>."]},titleHtml:"And the night: read <code>backup.sh</code>, and draw the <code>Backup</code> and <code>Boxroom</code> with their flows"},{id:"bound",title:"Draw the boundary `Server` around what runs on her machine. `Check the diagram` must have no remark left",type:"simulated_state",condition:"inside(Shop, Server) && inside(Database, Server) && inside(DB desk, Server) && inside(Backup, Server) && alone(Visitor) && alone(Grace) && alone(Boxroom) && clean(diagram)",see:{t:"From the empty page",id:"s-from-the-empty-page"},near:[{k:"if",cond:"inside(Boxroom, Server) || inside(Grace, Server)",html:"Somebody is inside who does not run on this machine."},{k:"if",cond:"inside(Shop, Server) && inside(Backup, Server) && !clean(diagram)",html:"The boundary is right. <code>Check the diagram</code> shows what is still missing, perhaps the name of an arrow."}],hints:["Add a <code>Trust boundary</code>, name it <code>Server</code>, and bring the four parts inside.","Inside: Shop, Database, DB desk and Backup. Outside: Visitor, Grace and Boxroom.","Then press <code>Check the diagram</code>, and correct what the list says."],learnHtml:"What runs on her machine is under her control. Everything else is not. Look at the arrows that cross the line now. Four of them have nothing to do with visitors, and nobody has spoken about them.",answer:{steps:["Then press <code>Check the diagram</code>, and correct what the list says."]},titleHtml:"Draw the boundary <code>Server</code> around what runs on her machine. <code>Check the diagram</code> must have no remark left"},{id:"since",title:"Before you look for threats, look at what has happened already. `backup.log`: since which day are the copies empty?",type:"answer_submitted",prompt:"Date, like 2026-01-31",accept:["2026-10-30"],see:{t:"A story in a log",id:"s-a-story-in-a-log"},near:[{k:"ans",v:"2026-10-29",html:"On this day, the copy was still good."},{k:"prog",name:"cat"},{k:"prog",name:"grep"}],hints:["<code>cat backup.log</code> and look at the numbers.","A database with 1,900 customers does not fit into 20 bytes. That is the size of an empty file, packed with gzip.","The first line with 20 bytes is from <strong>2026-10-30</strong>."],learnHtml:"Grace believes that nothing can be lost. The script has written down every night how large the copy was. Nobody has read it. A log that nobody reads is a diary.",answer:{v:"2026-10-30"},titleHtml:"Before you look for threats, look at what has happened already. <code>backup.log</code>: since which day are the copies empty?"},{id:"file",title:"In `Threats`, `New threat` offers five notes from your talk with Grace. Put each one on the right element, with the right letter",type:"simulated_state",condition:"card(desk) && card(box) && card(price) && card(empty) && card(who)",see:{t:"The five threats of small shops",id:"s-the-five-threats-of-small-shops"},near:[{k:"if",cond:"card(desk) && card(price)",html:"Some are in place. The list on the left shows which notes are missing, and the remark in each threat says whether it fits."}],hints:["A factory password and somebody else who uses it: Spoofing at <code>DB desk</code>. Somebody reads what we sent to Boxroom: Information disclosure at the arrow <code>Backup &gt; Boxroom</code>. An external entity itself has only S and R.","The changed price: Tampering at <code>Shop</code>. The empty copies: the data is not there, so Denial of service at <code>Backup</code>.","The last one is about proof: Repudiation at <code>Grace</code>."],learnHtml:"You know the letters. This time all five are new, and the drawing is yours. If the remark below the type is red, read the sentence once more: who does what, and which property is lost?",answer:{steps:["The last one is about proof: Repudiation at <code>Grace</code>."]},titleHtml:"In <code>Threats</code>, <code>New threat</code> offers five notes from your talk with Grace. Put each one on the right element, with the right letter"},{id:"rate",title:"Rate all five by the facts",type:"simulated_state",condition:"card(desk, rated) && card(box, rated) && card(price, rated) && card(empty, rated) && card(who, rated)",see:{t:"A story in a log",id:"s-a-story-in-a-log"},near:[{k:"if",cond:"card(desk, rated)",html:"The worst one is rated. Go on with the others."}],hints:["Open each threat and read <code>What we know</code>.","The database tool: 5 and 4. Boxroom: 2 and 3. The price: 4 and 2.","The empty copies: 2 and 4. The deleted orders: 3 and 2."],learnHtml:"Each threat has facts now, and some of them come from her own logs. Take the number that follows from the facts, not from the feeling. Two of these threats have the same score, and quite different numbers.",answer:{steps:["The empty copies: 2 and 4.","The deleted orders: 3 and 2."]},titleHtml:"Rate all five by the facts"},{id:"answer",title:"Choose a response and a measure that works for each of them",type:"simulated_state",condition:"card(desk, resp) && card(desk, m) && card(box, resp) && card(box, m) && card(price, resp) && card(price, m) && card(empty, resp) && card(empty, m) && card(who, resp) && card(who, m)",see:{t:"The five threats of small shops",id:"s-the-five-threats-of-small-shops"},near:[{k:"if",cond:"card(desk, m) && card(price, m)",html:"Two are answered. Look at the other three."}],hints:["All five can be mitigated. For the tool, eliminating is right, too: remove it.","Look for the measure that works also when nobody pays attention.","Only on the server itself. Encrypt before it leaves. The server looks up the price. Stop at an error and restore once a month. An account for each person."],learnHtml:"Ask for each measure: does the attacker still get what he wants? And for the copies: would she notice it the next time? The wrong measures are all from real life, and somebody has been proud of each of them.",answer:{steps:["Only on the server itself.","Encrypt before it leaves.","The server looks up the price.","Stop at an error and restore once a month.","An account for each person."]},titleHtml:"Choose a response and a measure that works for each of them"},{id:"shut",title:"The worst one cannot wait. Change `compose.yaml` so that the tool listens only on the server itself, and give it another password",type:"simulated_state",condition:`has(/home/learner/brightsails/compose.yaml, /dbdesk:[\\s\\S]*"127\\.0\\.0\\.1:\\d+:80"/) && !has(/home/learner/brightsails/compose.yaml, /"(0\\.0\\.0\\.0:)?8081:80"/) && !has(/home/learner/brightsails/compose.yaml, /DBDESK_PASSWORD:\\s*["']?(admin|password|)["']?\\s*$/m) && has(/home/learner/brightsails/compose.yaml, /DBDESK_PASSWORD:/)`,see:{t:"Do something",id:"s-do-something"},near:[{k:"if",cond:'has(/home/learner/brightsails/compose.yaml, /"127\\.0\\.0\\.1:8081:80"/)',html:"The door is closed. Now the password, which is still in every list of the world."},{k:"if",cond:"!has(/home/learner/brightsails/compose.yaml, /PASSWORD:\\s*admin/)",html:"The password is new. Now the port: whom does it let in?"},{k:"prog",name:"sed"}],hints:["Look at the line under <code>ports</code> of <code>db</code>. Do the same for <code>dbdesk</code>.","The line becomes <code>- &quot;127.0.0.1:8081:80&quot;</code>. And the password: anything that is not in a list.","Use the editor, or <code>sed -i &#39;s/&quot;8081:80&quot;/&quot;127.0.0.1:8081:80&quot;/; s/PASSWORD: admin/PASSWORD: tide-lamp-quiet-7204/&#39; compose.yaml</code>."],learnHtml:"The tool may stay, Grace needs it. But only somebody who is already on the server may reach it, for example through SSH. Two lines of the file change. Compare with the database: there, her nephew has done it right.",answer:{cmds:[`sed -i 's/"8081:80"/"127.0.0.1:8081:80"/; s/PASSWORD: admin/PASSWORD: tide-lamp-quiet-7204/' compose.yaml`]},titleHtml:"The worst one cannot wait. Change <code>compose.yaml</code> so that the tool listens only on the server itself, and give it another password"},{id:"pipe",title:"Why did nobody notice the empty copies? In `backup.sh`, `set -e` sees only the last command of a pipe. Add the option that makes it see the others, too",type:"simulated_state",condition:"has(/home/learner/brightsails/backup.sh, /^\\s*set\\s[^#\\n]*-\\w*o\\s+pipefail/m)",see:{t:"A story in a log",id:"s-a-story-in-a-log"},near:[{k:"if",cond:"has(/home/learner/brightsails/backup.sh, /set -e pipefail/)",html:"<code>set</code> needs <code>-o</code> in front of the word: <code>set -eo pipefail</code>."},{k:"prog",name:"sed"}],hints:["The third line of the script is <code>set -e</code>.","The option is called <code>pipefail</code>, and <code>set</code> needs an <code>-o</code> for it.","<code>set -eo pipefail</code>. For example: <code>sed -i &#39;s/^set -e$/set -eo pipefail/&#39; backup.sh</code>."],learnHtml:"<code>pg_dump</code> failed, because the password of the database was changed on 29 October. <code>gzip</code> packed the nothing that came out, without a complaint. With one more option, the whole pipe fails, the script stops, and no wrong line gets into the log.",answer:{cmds:["sed -i 's/^set -e$/set -eo pipefail/' backup.sh"]},titleHtml:"Why did nobody notice the empty copies? In <code>backup.sh</code>, <code>set -e</code> sees only the last command of a pipe. Add the option that makes it see the others, too"}],flags:[],quiz:[{id:"q1",prompt:"Grace told you about three programs, and there were four. What do you learn from this?",options:["Interviews are useless, and only the files of a system tell you what is really going on","Compare what people say with what the system says","Every shop has exactly four programs","Grace has lied"],correct:1,explanation:"People tell you what they see and why it matters. The files tell you what is there. You need both.",promptHtml:"Grace told you about three programs, and there were four. What do you learn from this?",optionsHtml:["Interviews are useless, and only the files of a system tell you what is really going on","Compare what people say with what the system says","Every shop has exactly four programs","Grace has lied"],explHtml:"People tell you what they see and why it matters. The files tell you what is there. You need both."},{id:"q2",prompt:'In compose.yaml, what does `"127.0.0.1:5432:5432"` mean?',options:["The database is switched off","Only programs on this computer reach the port","The whole internet reaches port 5432, but only slowly","The port is encrypted, because an address stands in front of it"],correct:1,explanation:"Without an address in front, the port is opened on all network cards. Three numbers more, and the door is closed for strangers.",promptHtml:"In compose.yaml, what does <code>&quot;127.0.0.1:5432:5432&quot;</code> mean?",optionsHtml:["The database is switched off","Only programs on this computer reach the port","The whole internet reaches port 5432, but only slowly","The port is encrypted, because an address stands in front of it"],explHtml:"Without an address in front, the port is opened on all network cards. Three numbers more, and the door is closed for strangers."},{id:"q3",prompt:"Why did you draw the web server and the shop program as one circle?",options:["A diagram may have only three circles","It was a mistake, every program must have a circle of its own","They are written in the same language","Between them, trust does not change, and the picture stays simple"],correct:3,explanation:"Draw things apart when somebody else runs them, when they have other rights, or when the talk needs it. Otherwise one circle is enough.",promptHtml:"Why did you draw the web server and the shop program as one circle?",optionsHtml:["A diagram may have only three circles","It was a mistake, every program must have a circle of its own","They are written in the same language","Between them, trust does not change, and the picture stays simple"],explHtml:"Draw things apart when somebody else runs them, when they have other rights, or when the talk needs it. Otherwise one circle is enough."},{id:"q4",prompt:"The price stands in a hidden field of the form. Why is that a problem?",options:["It is no problem as long as the connection is encrypted","The visitor can change everything that his browser sends","Hidden fields are slow","Search engines cannot read hidden fields, and so nobody finds the sails"],correct:1,explanation:"Hidden means only: not shown on the page. The server must look up the price itself. More about this in the module about the OWASP Top 10.",promptHtml:"The price stands in a hidden field of the form. Why is that a problem?",optionsHtml:["It is no problem as long as the connection is encrypted","The visitor can change everything that his browser sends","Hidden fields are slow","Search engines cannot read hidden fields, and so nobody finds the sails"],explHtml:"Hidden means only: not shown on the page. The server must look up the price itself. More about this in the module about the OWASP Top 10."},{id:"q5",prompt:"You are finished. When should Grace look at the model again?",options:["When her nephew has time to do it, or when somebody has broken in","When something new comes, and once a year in any case","Never, it is complete now","Every morning"],correct:1,explanation:"A new tool, a new helper, a new provider: each one changes the drawing. The date for the yearly look belongs into the calendar.",promptHtml:"You are finished. When should Grace look at the model again?",optionsHtml:["When her nephew has time to do it, or when somebody has broken in","When something new comes, and once a year in any case","Never, it is complete now","Every morning"],explHtml:"A new tool, a new helper, a new provider: each one changes the drawing. The date for the yearly look belongs into the calendar."}],groups:[{title:"What is really there",checks:["count","forgot","port"]},{title:"From the empty page",checks:["core","tool","night","bound","since"]},{title:"What can go wrong",checks:["file","rate","answer"]},{title:"Do something",checks:["shut","pipe"]}],walk:`<ol>
<li><code>grep -c image: compose.yaml</code>: <strong>4</strong>.</li>
<li>The web server, the shop and the database. <strong>dbdesk</strong> was forgotten.</li>
<li><code>&quot;8081:80&quot;</code> has no address in front: port <strong>8081</strong>.</li>
<li>External entity <code>Visitor</code>, process <code>Shop</code>, store <code>Database</code>, four arrows.</li>
<li>Process <code>DB desk</code>, external entity <code>Grace</code>, four arrows.</li>
<li>Process <code>Backup</code>, external entity <code>Boxroom</code>, two arrows.</li>
<li>Boundary <code>Server</code> around Shop, Database, DB desk and Backup.</li>
<li>The first line with 20 bytes: <strong>2026-10-30</strong>.</li>
<li>Database tool: DB desk, Spoofing. The copy at Boxroom: <code>Backup &gt; Boxroom</code>, Information disclosure. Price: Shop, Tampering. Empty copies: Backup, Denial of service. Deleted orders: Grace, Repudiation.</li>
<li>5 and 4, 2 and 3, 4 and 2, 2 and 4, 3 and 2.</li>
<li>Five times <code>Mitigate</code>, each with the measure that takes away what the attacker needs.</li>
<li><code>&quot;127.0.0.1:8081:80&quot;</code> and a new password.</li>
<li><code>set -eo pipefail</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to find the parts of a system that nobody mentions</li>
<li>How to go from an empty page to a finished threat model</li>
<li>How to read a compose file with the eyes of an attacker</li>
<li>Why the last step is doing something</li>
</ul>
<h2 id="s-permission-first">Permission first</h2>
<p>Grace has signed a paper: what you may look at, what you may change, from when to when. Without this paper you do not touch the server of a friend, not even to help. This is true for a threat model as well, because you will read files with secrets in them.</p>
<h2 id="s-two-sources">Two sources</h2>
<p><strong>People</strong> tell you why something exists, who uses it and what would hurt. <strong>Files</strong> tell you what is really there. Neither is enough alone.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Ask people</th>
<th>Read in files</th>
</tr>
</thead>
<tbody><tr>
<td>Who uses it, and for what?</td>
<td>Which programs run?</td>
</tr>
<tr>
<td>What would hurt most?</td>
<td>Which ports are open, and for whom?</td>
</tr>
<tr>
<td>What do you do when something is wrong?</td>
<td>Who may sign in, and how?</td>
</tr>
<tr>
<td>Who helps you? Who had access before?</td>
<td>Where are copies sent to?</td>
</tr>
<tr>
<td>What annoys you?</td>
<td>What does the log say about the last weeks?</td>
</tr>
</tbody></table></div>
<p>The most useful sentence in an interview is &quot;I open the table, with that thing&quot;. Behind <em>that thing</em> there is always a part that is missing in the drawing.</p>
<h2 id="s-reading-a-compose-file">Reading a compose file</h2>
<p>Many small systems are described in one file, <code>compose.yaml</code>. Module 7 explains containers. For a threat model you need only a few lines of it:</p>
<pre><code>services:
  web:
    ports:
      - &quot;443:443&quot;               the whole world reaches port 443
  db:
    ports:
      - &quot;127.0.0.1:5432:5432&quot;   only this computer reaches it
</code></pre>
<p>The line under <code>ports</code> means <em>address : port outside : port inside</em>. <strong>If the address is missing, the port is open on every network card</strong>, and on a rented server that means: to the whole internet. This is one of the most frequent mistakes of all. Programs search the internet for such ports all day.</p>
<p>Next, look at <code>environment</code>. Passwords stand there. <code>admin</code> and <code>admin</code> is a password from the factory: <strong>default credentials</strong>. Lists with these are public.</p>
<p>And look at <code>volumes</code>: that is where data rests.</p>
<h2 id="s-how-fine-do-you-draw">How fine do you draw?</h2>
<p>The web server and the shop program are two services. In the drawing they are one circle, <code>Shop</code>. Nobody stands between them, and both have the same rights. Draw two circles when</p>
<ul>
<li>somebody else runs one of them,</li>
<li>they have different rights,</li>
<li>or data between them crosses a network that you do not trust.</li>
</ul>
<p>A database tool gets its own circle: it has a door of its own, and it can do much more than the shop.</p>
<h2 id="s-from-the-empty-page">From the empty page</h2>
<p>The order that works well:</p>
<ol>
<li><strong>The main thing.</strong> Who comes, what do they want, where does it rest?</li>
<li><strong>The people inside.</strong> How does the owner work? How do helpers get in?</li>
<li><strong>The night.</strong> What runs by itself: copies, reports, updates?</li>
<li><strong>The outside.</strong> Who else gets data?</li>
<li><strong>The boundary.</strong> What runs on her machine?</li>
<li><strong>Check</strong> the grammar. Then show the picture to somebody who knows the system.</li>
</ol>
<p>Only now ask what can go wrong. With an incomplete drawing, you would discuss the lock of the front door while the back door is open.</p>
<h2 id="s-a-story-in-a-log">A story in a log</h2>
<p>Look at the logs before you calculate how likely something is. In this lab, the log of the copies has been telling a story for weeks, and nobody has read it.</p>
<p>How can a copy be empty without an error? The script contains a <strong>pipe</strong>: <code>pg_dump ... | gzip &gt; file</code>. The first program failed, because the password had changed. The second one packed the nothing that it got, and did it well. For the shell, only the <strong>last</strong> program of a pipe counts. <code>set -e</code> stops the script when a command fails, and here, none seems to fail.</p>
<p>The cure is one word: <code>set -eo pipefail</code>. Now a pipe fails when any of its parts fails. You know it from module 5. The threat was not a hacker. It was a missing word.</p>
<p>An empty file packed by <code>gzip</code> has 20 bytes. Whoever knows this number sees the problem at once.</p>
<h2 id="s-the-five-threats-of-small-shops">The five threats of small shops</h2>
<p>You will meet these again and again:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>What</th>
<th>Why it is so frequent</th>
</tr>
</thead>
<tbody><tr>
<td>A tool for administrators is open to the internet</td>
<td>It was only meant for one afternoon</td>
</tr>
<tr>
<td>The server believes what the browser sends</td>
<td>It works, as long as everybody is honest</td>
</tr>
<tr>
<td>Copies are empty, or nobody has ever restored one</td>
<td>The green light means only that the script has run</td>
</tr>
<tr>
<td>Copies lie unencrypted somewhere else</td>
<td>Nobody counts them as a store</td>
</tr>
<tr>
<td>Several people share one account</td>
<td>It was easier</td>
</tr>
</tbody></table></div>
<p>None of them needs a clever attacker, and each can be closed in an hour.</p>
<h2 id="s-do-something">Do something</h2>
<p>A model that ends in a drawer has helped nobody. Take the largest score and do the first step today, if you may. Then show that it works. The rest gets an owner and a date.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.docker.com/engine/network/port-publishing/" target="_blank" rel="noopener noreferrer">Docker: Published ports, and who can reach them</a></li>
<li><a href="https://owasp.org/www-community/Threat_Modeling_Process" target="_blank" rel="noopener noreferrer">OWASP: Threat Modeling Process</a></li>
<li><a href="https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world" target="_blank" rel="noopener noreferrer">NCSC: Offline backups in an online world</a></li>
</ul>
`,module:"29-threat-modelling"},{schema_version:1,id:"08-tag-and-app",title:"A thing and its app: the TideTag",summary:"A small box on a container sends its position, and an app shows it on a map. Now a part of your system hangs on a lorry in another country, and another one lives in the pocket of a customer. What changes?",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["threat modelling","iot","mobile app","firmware","privacy","shared key"],objectives:["Draw trust boundaries around things that are in foreign hands","Find a shared key and an unsigned update in the files of a device","Know what an app must not leave on a telephone","See threats for people, not only for data","Know the basic rules for connected products"],standards:{nist:["SP 800-213","SP 800-154"],cwe:["CWE-321","CWE-494","CWE-312","CWE-639"],owasp:["MASVS","IoT Top 10"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sdlc"],start:"/home/learner/tidetag",apps:["soundings","terminal","files","editor","guide"],open:["soundings","terminal"],banner:!1,notify:{title:"From: Mary Oakley",body:"We want to sell this from January: a tag for containers, with an app. The supplier Norlight builds it, and calls it unbreakable. Jason has drawn how it works. Before I sign for 5,000 pieces, I want to know what you think.",icon:"soundings"},files:[{path:"/home/learner/tidetag/strings-0417.txt",age:2,content:`Text found in the memory of tag 0417 (our own test piece, opened with a screwdriver)

TideTag 1.3.0 build 20260901
id=0417
radio: channel 12
key=9f3c71aa04be55d2
sleep=900
update: http://update.norlight.example/tidetag/latest.bin
update: size ok, writing
update: done, restart
debug console on, speed 115200
`},{path:"/home/learner/tidetag/strings-0988.txt",age:2,content:`Text found in the memory of tag 0988 (our own test piece, opened with a screwdriver)

TideTag 1.3.0 build 20260901
id=0988
radio: channel 12
key=9f3c71aa04be55d2
sleep=900
update: http://update.norlight.example/tidetag/latest.bin
update: size ok, writing
update: done, restart
debug console on, speed 115200
`},{path:"/home/learner/tidetag/AndroidManifest.xml",age:9,content:`<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="example.norlight.tidetag">
  <uses-permission android:name="android.permission.INTERNET" />
  <uses-permission android:name="android.permission.CAMERA" />
  <application
      android:label="TideTag"
      android:usesCleartextTraffic="false"
      android:allowBackup="true"
      android:debuggable="false">
    <activity android:name=".MapActivity" android:exported="true" />
  </application>
</manifest>
`},{path:"/home/learner/tidetag/api-test.txt",age:1,content:`Test with our two own accounts, on the test system of Norlight, 17 November

Signed in as: harbourline-test-a (owns tag 0417 only)

GET /api/tags/0417   200   {"id":"0417","lat":51.94,"lon":1.29,"temp":4.1}
GET /api/tags/0988   200   {"id":"0988","lat":52.05,"lon":1.15,"temp":6.0}

Tag 0988 belongs to harbourline-test-b.
`},{path:"/home/learner/tidetag/baseline.csv",age:0,content:`no,rule,fulfilled
1,No password or key that is the same in all devices,no
2,A public contact for reports of holes,no
3,Updates that are safe and easy to install,no
4,Secrets are stored safely in the device,no
5,Connections are protected,no
6,No open doors that nobody needs,no
7,The device checks that its program is the real one,no
8,Personal data is protected,no
9,It survives a power cut or a lost connection,yes
10,Measurements are checked for oddities,yes
11,The user can delete his data easily,yes
12,Easy to install and to run,yes
13,Input is checked,yes
`},{path:"/home/learner/tidetag/offer.txt",age:12,content:`Norlight offer 2026-118, 5,000 TideTags

The battery lasts for 6 years.
Updates are provided for 2 years after the delivery.
Positions are kept for ever, "for better statistics".
`}],sdlc:{model:{title:"TideTag",file:"/home/learner/tidetag/model.json",rate:!1,brief:"Jason's drawing. The parts are right. **What is missing: where does each of them live, and in whose hands?**",alias:{"On the container":["container","foreign hands","lorry","at the customer","on the lorry"],"Phone of the customer":["phone","telephone","phone of customer","mobile phone","customers phone","customer phone"],"Cloud of Norlight":["cloud","norlight cloud","norlight"]},cards:[{id:"same",text:"Somebody opens one tag, takes out the key, and sends false positions in the name of all 5,000 tags",el:["Tag"],type:"S",facts:`- Compare the two files with the texts from the memory.
- A tag costs 30 pounds, and hangs on a lorry for weeks.`,no:{eliminate:"A tag without any key would let everybody speak. The keys stay, but each tag gets its own.",transfer:"Norlight must build it, that is true. But no contract helps when all tags open with one key. The tag itself must change.",accept:"One opened tag for 30 pounds breaks all 5,000. Mary would have to live with that for six years.",type:"He speaks in the name of other tags. Which letter is that?",el:"An arrow cannot pretend to be somebody. Take the thing in whose name he speaks."},resp:["mitigate"],m:[{id:"ok",t:"Every tag gets a key of its own, made in the factory",ok:!0},{id:"glue",t:"Fill the box with glue, so that nobody can open it",no:"This costs him an hour more. One tag is enough, and then he has the key of all of them."},{id:"long",t:"Take a key that is twice as long",no:"He does not guess the key, he reads it. The length does not matter."}]},{id:"firm",text:"Somebody on the way gives the tag a program of his own instead of the update",el:["Update server > Tag","Tag"],type:["T","E"],facts:`- Look at the address of the update in the texts from the memory.
- What does the tag check before it writes the update?`,no:{eliminate:"Without updates, nobody can repair a hole for six years. The updates stay, but the tag must check them.",transfer:"Whoever sends the updates: the tag itself must be able to see whether they are genuine.",accept:"Whoever controls the program controls the tag. Nobody should sign for that.",type:"The program of the tag is replaced by another one. What is lost?",el:"Which arrow brings the update?"},resp:["mitigate"],m:[{id:"ok",t:"Norlight signs every update, and the tag checks the signature before it writes",ok:!0},{id:"size",t:"The tag also checks the date of the file",no:"Whoever makes a file can also give it a date."},{id:"none",t:"Switch off updates",no:"Then nobody can repair anything, for six years."}]},{id:"token",text:"Whoever gets the backup of a telephone finds the sign-in of the customer in it",el:["Phone storage"],type:"I",facts:"- The app stores a token, so that the customer does not have to sign in each time.\n- Which line of `AndroidManifest.xml` is about backups?",no:{transfer:"The customer gets the damage then, and he does not even know about it. The app has put the token there.",accept:"The protected store is there already, in every telephone. It costs nothing to use it.",type:"Somebody reads what is not for him.",el:"Where does the app put the token?"},resp:["mitigate","eliminate"],m:[{id:"ok",t:"Keep the token in the protected key store of the telephone, and leave it out of backups",ok:!0},{id:"ask",t:"Ask the customers not to make backups",no:"Backups are a good thing. The app must not put its secrets into them."},{id:"day",t:"Hide the file in a folder with an odd name",no:"The backup takes along all folders."}]},{id:"tired",text:"Somebody nearby talks to a tag without a break, and its battery is empty after three days",el:["Tag","Gateway > Tag"],type:"D",facts:`- The tag sleeps for 900 seconds, wakes up, sends and sleeps again. That is why the battery lasts for years.
- A question over the radio wakes it up at any time.`,no:{eliminate:"A tag without a radio cannot be woken up, and it cannot send its position either. It can only be more careful about when it listens.",transfer:"Nobody else can keep strangers away from a container on the road.",accept:"A tag that is silent after three days is of no use to anybody. And the protection is only a change in the program.",type:"Nothing is stolen and nothing is changed. The tag is silent.",el:"Whose battery is empty?"},resp:["mitigate"],m:[{id:"ok",t:"The tag listens only for a moment after it has sent, and ignores everything without a valid key",ok:!0},{id:"big",t:"Build in a larger battery",no:"Then it takes six days."},{id:"ring",t:"Send the customer a message when the battery is empty",no:"This is kind. The container is lost all the same."}]},{id:"other",text:"A customer changes the number of the tag in a request, and sees the containers of other customers",el:["Service","App > Service"],type:["E","I"],facts:"- Read `api-test.txt`. Account A owns only tag 0417.\n- The numbers run from 0001 upwards.",no:{eliminate:"The customer needs this request to see his own container. It stays, but the service must ask whose tag it is.",transfer:"Only the service knows which tag belongs to whom.",accept:"Every customer could look at the goods of his competitors. No customer would live with that.",type:"He is signed in with his own name, and sees what he may not see.",el:"Which program should have said no?"},resp:["mitigate"],m:[{id:"ok",t:"The service checks for each request whether the tag belongs to this customer",ok:!0},{id:"app",t:"The app shows only the tags of the customer",no:"The app is in his hands. He sends his request without the app."},{id:"rnd",t:"Give the tags long numbers that nobody can guess",no:"That makes it harder. But numbers stand on labels and in mails. The check is still missing."}]},{id:"driver",text:"From the positions of two years, anybody at Norlight can see where a driver sleeps and when he is ill",el:["Positions","Service","Service > Positions"],type:"I",facts:`- **Lily:** The tag is on the container, and the driver is always nearby.
- The offer says how long the positions are kept.`,no:{transfer:"The data is with somebody else already, with Norlight. That is a part of the problem.",accept:"It is the driver who would have to live with it, and nobody has asked him.",type:"Somebody learns something that is not for him. Here it is about a person.",el:"Where do the positions of two years rest?"},resp:["eliminate","mitigate"],m:[{id:"ok",t:"Delete the exact positions 30 days after the delivery, and keep only the dates of arrival",ok:!0},{id:"sign",t:"Let every driver sign that he agrees",no:"He depends on his work, so he cannot freely say no. And the data is still there."},{id:"name",t:"Do not store the name of the driver",no:"The place where a lorry stands every night has an address. The name follows from it."}]}],start:{elements:[{type:"process",name:"Tag",x:40,y:60},{type:"process",name:"Gateway",x:330,y:60},{type:"actor",name:"Update server",x:26,y:300},{type:"process",name:"Service",x:620,y:60},{type:"store",name:"Positions",x:790,y:240},{type:"process",name:"App",x:480,y:390},{type:"store",name:"Phone storage",x:462,y:580},{type:"actor",name:"Customer",x:230,y:415}],flows:[{from:"Tag",to:"Gateway",name:"position and temperature"},{from:"Gateway",to:"Tag",name:"questions"},{from:"Gateway",to:"Service",name:"positions",enc:!0,pub:!0},{from:"Update server",to:"Tag",name:"new program",pub:!0},{from:"Service",to:"Positions",name:"positions"},{from:"Positions",to:"Service",name:"positions"},{from:"Service",to:"App",name:"map",enc:!0,pub:!0},{from:"App",to:"Service",name:"number of the tag",enc:!0,pub:!0},{from:"App",to:"Phone storage",name:"sign-in token"},{from:"Phone storage",to:"App",name:"sign-in token"},{from:"Customer",to:"App",name:"name and password"},{from:"App",to:"Customer",name:"map"}]}}}},checks:[{id:"hands",title:"The tag hangs on a container, for weeks, far away. Draw a boundary `On the container` around it",type:"simulated_state",condition:"inside(Tag, On the container) && !inside(Gateway, On the container) && !inside(Update server, On the container)",see:{t:"In whose hands?",id:"s-in-whose-hands"},near:[{k:"if",cond:"el(zone, On the container) && !inside(Tag, On the container)",html:"The boundary is there. Now bring the tag inside."},{k:"if",cond:"inside(Gateway, On the container)",html:"The gateway stands on a mast in the harbour. Only the tag travels."}],hints:["Add a <code>Trust boundary</code> and name it <code>On the container</code>.","Only the tag belongs inside.","Choose <code>Tag</code>, and in the field <code>Inside the boundary</code> choose the new one."],learnHtml:"All parts of the drawing are right, but it looks as if everything stood in one room. Begin with the part that is farthest away. It has no guard, no door and no camera, and everybody who walks by can put it into his pocket.",answer:{steps:["Choose <code>Tag</code>, and in the field <code>Inside the boundary</code> choose the new one."]},titleHtml:"The tag hangs on a container, for weeks, far away. Draw a boundary <code>On the container</code> around it"},{id:"pocket",title:"The app and its storage live in a telephone that belongs to somebody else. Draw the boundary `Phone of the customer`",type:"simulated_state",condition:"inside(App, Phone of the customer) && inside(Phone storage, Phone of the customer) && !inside(Service, Phone of the customer) && !inside(Customer, Phone of the customer)",see:{t:"In whose hands?",id:"s-in-whose-hands"},near:[{k:"if",cond:"inside(App, Phone of the customer)",html:"The app is inside. Where does it keep its files?"},{k:"if",cond:"inside(Customer, Phone of the customer)",html:"He carries the telephone, not the other way round. Put him outside."}],hints:["Another boundary, with the name <code>Phone of the customer</code>.","Two parts live there: the program, and the place where it stores things.","Bring <code>App</code> and <code>Phone storage</code> inside. The customer himself stays outside."],learnHtml:"Many teams draw the app beside the server, because the same people have written both. But it runs on a telephone that belongs to the customer. He can read its files, change it, lose it and sell it.",answer:{steps:["Bring <code>App</code> and <code>Phone storage</code> inside.","The customer himself stays outside."]},titleHtml:"The app and its storage live in a telephone that belongs to somebody else. Draw the boundary <code>Phone of the customer</code>"},{id:"cloud",title:"The service and the positions are run by Norlight. Draw the boundary `Cloud of Norlight`",type:"simulated_state",condition:"inside(Service, Cloud of Norlight) && inside(Positions, Cloud of Norlight) && !inside(App, Cloud of Norlight) && !inside(Gateway, Cloud of Norlight) && !inside(Tag, Cloud of Norlight)",see:{t:"In whose hands?",id:"s-in-whose-hands"},near:[{k:"if",cond:"inside(Service, Cloud of Norlight)",html:"The service is inside. Where do the positions rest?"},{k:"if",cond:"inside(Gateway, Cloud of Norlight)",html:"The gateway hangs on our own mast."}],hints:["The third boundary is called <code>Cloud of Norlight</code>.","The program that answers the app, and the store behind it.","Bring <code>Service</code> and <code>Positions</code> inside."],learnHtml:"&quot;In the cloud&quot; means: on the computers of somebody else. Norlight promises a lot in its offer. For the drawing, it only matters who decides there, and that is not Harbourline.",answer:{steps:["Bring <code>Service</code> and <code>Positions</code> inside."]},titleHtml:"The service and the positions are run by Norlight. Draw the boundary <code>Cloud of Norlight</code>"},{id:"key",title:"We have opened two of our own test tags. Compare the texts from their memory. Which secret value is the same in both?",detail:"`strings-0417.txt` and `strings-0988.txt`",type:"answer_submitted",prompt:"The value",accept:["9f3c71aa04be55d2","key=9f3c71aa04be55d2"],see:{t:"Weak point 1: the same key everywhere",id:"s-weak-point-1-the-same-key-everywhere"},near:[{k:"ans",v:"115200",html:"This is the speed of the console, and no secret. Look for a key."},{k:"ans",v:"900",html:"That is how long the tag sleeps, in seconds."},{k:"prog",name:"grep"},{k:"prog",name:"diff"}],hints:["<code>cat strings-0417.txt</code>, and then the other one.","<code>diff strings-0417.txt strings-0988.txt</code> shows what is different. What is the same?","The line with <code>key=</code>. Its value is <strong>9f3c71aa04be55d2</strong> in both."],learnHtml:"You have taken two of your own tags apart, and that is allowed. A program is full of readable texts, and among them are things that nobody should read. One tag tells you little. Two tags together tell you how the factory works.",answer:{v:"9f3c71aa04be55d2"},titleHtml:"We have opened two of our own test tags. Compare the texts from their memory. Which secret value is the same in both?",detailHtml:"<code>strings-0417.txt</code> and <code>strings-0988.txt</code>"},{id:"same",title:"What can somebody do with this key? File the note that fits to it",type:"simulated_state",condition:"card(same)",see:{t:"Weak point 1: the same key everywhere",id:"s-weak-point-1-the-same-key-everywhere"},near:[{k:"if",cond:"threat(Tag, I)",html:"He reads the key, that is true. But the sentence goes on: what does he do with it?"}],hints:["Tab <code>Threats</code>, <code>New threat</code>. Look for the note about one opened tag.","He speaks in the name of all others. Which letter is this?","Element <code>Tag</code>, type <code>Spoofing</code>."],learnHtml:"A key proves who is speaking. If everybody has the same one, it proves nothing. For the service, all 5,000 tags look alike, and so does a laptop that knows the key. Think about what is imitated here.",answer:{steps:["Element <code>Tag</code>, type <code>Spoofing</code>."]},titleHtml:"What can somebody do with this key? File the note that fits to it"},{id:"plain",title:"The same files show how the tag gets its updates. What does it check before it writes the new program?",type:"answer_submitted",prompt:"One word",accept:["size","the size","only the size","size ok"],see:{t:"Weak point 2: who may change the program?",id:"s-weak-point-2-who-may-change-the-program"},near:[{k:"ans",v:"signature",html:"It would be good. But the word does not appear in the text."},{k:"ans",v:"http",html:"This is the way, and it is not good either. What does the tag check when the file has arrived?"},{k:"prog",name:"grep"}],hints:["<code>grep update strings-0417.txt</code>","Between downloading and <code>writing</code> stands what it has checked.","&quot;<strong>size</strong> ok, writing&quot;. Nothing about a signature."],learnHtml:"The memory also tells how the tag gets a new program, step by step. Read the lines that begin with <code>update</code>. In one of them the tag says that something is in order. What exactly has it checked?",answer:{v:"size"},titleHtml:"The same files show how the tag gets its updates. What does it check before it writes the new program?"},{id:"firm",title:"File the note about the update",type:"simulated_state",condition:"card(firm)",see:{t:"Weak point 2: who may change the program?",id:"s-weak-point-2-who-may-change-the-program"},near:[{k:"if",cond:"threat(Update server, S)",html:"He could also play the update server. But the note says: on the way. Take the arrow."}],hints:["Which arrow brings the new program?","Something on the way is replaced by something else.","Element <code>Update server &gt; Tag</code>, type <code>Tampering</code>."],learnHtml:"The way is <code>http</code>, without the s, and the check is the size. So everybody on the way can hand over a file of the right size. After that, the tag does what he wants, and still looks like a tag of ours.",answer:{steps:["Element <code>Update server &gt; Tag</code>, type <code>Tampering</code>."]},titleHtml:"File the note about the update"},{id:"manifest",title:"Now the app. Which setting in `AndroidManifest.xml` puts the files of the app into the backup of the telephone?",type:"answer_submitted",prompt:"Name of the setting",accept:["allowBackup","android:allowBackup",'android:allowbackup="true"',"allowBackup=true"],see:{t:"The app in the pocket",id:"s-the-app-in-the-pocket"},near:[{k:"ans",v:"usesCleartextTraffic",html:"This one is about connections without encryption, and it is switched off. That is good."},{k:"ans",v:"debuggable",html:"This is <code>false</code>, and that is good. Look for the backup."},{k:"prog",name:"cat"},{k:"prog",name:"grep"}],hints:["<code>cat AndroidManifest.xml</code>, and read the lines below <code>&lt;application</code>.","One word in it is about backups.","<strong>allowBackup</strong> is <code>true</code>."],learnHtml:"Every Android app brings a file along that tells the system what it is and what it wants. For a threat model, it is a quick look through the keyhole. One of the lines is good, one is the reason for the next threat.",answer:{v:"allowBackup"},titleHtml:"Now the app. Which setting in <code>AndroidManifest.xml</code> puts the files of the app into the backup of the telephone?"},{id:"rest",title:"Three more notes: the token in the backup, the empty battery and the containers of others",type:"simulated_state",condition:"card(token) && card(tired) && card(other)",see:{t:"Denial of service for a battery",id:"s-denial-of-service-for-a-battery"},near:[{k:"if",cond:"card(token) && card(tired)",html:"Two are done. Now the containers of others: which program should have said no?"},{k:"if",cond:"card(other)",html:"This one is done. Go on with the other two."}],hints:["The token rests in a store on the telephone, and somebody reads it.","The tag is silent, because its battery is empty. Which property is lost?","<code>Phone storage</code> with Information disclosure, <code>Tag</code> with Denial of service, <code>Service</code> with Elevation of privilege."],learnHtml:"Three quick ones. For each of them, ask first which part does the wrong thing, or which part suffers. For the third one there is a proof: somebody has tried it with two of our own accounts, on the test system.",answer:{steps:["<code>Phone storage</code> with Information disclosure, <code>Tag</code> with Denial of service, <code>Service</code> with Elevation of privilege."]},titleHtml:"Three more notes: the token in the backup, the empty battery and the containers of others"},{id:"driver",title:"The last note is not about the company, but about a person. File it",type:"simulated_state",condition:"card(driver)",see:{t:"Threats for people",id:"s-threats-for-people"},near:[{k:"if",cond:"threat(Customer, R)",html:"This is not about proof. Somebody reads something about a person."}],hints:["Where do the positions of two years rest?","Somebody at Norlight learns something that is not for him.","Element <code>Positions</code>, type <code>Information disclosure</code>."],learnHtml:"No secret of the company is in danger here. But a man can lose his job, because somebody sees where he was. Nobody has planned this. It follows from exact data that is kept for ever.",answer:{steps:["Element <code>Positions</code>, type <code>Information disclosure</code>."]},titleHtml:"The last note is not about the company, but about a person. File it"},{id:"answers",title:"Choose the response and a measure for all six threats",type:"simulated_state",condition:"card(same, resp) && card(same, m) && card(firm, resp) && card(firm, m) && card(token, resp) && card(token, m) && card(tired, resp) && card(tired, m) && card(other, resp) && card(other, m) && card(driver, resp) && card(driver, m)",see:{t:"Threats for people",id:"s-threats-for-people"},near:[{k:"if",cond:"card(same, m) && card(firm, m)",html:"The tag itself is done. Look at the app, the service and the driver."}],hints:["One opened tag must not open the others. An update must prove where it comes from.","The token belongs into the protected store. The tag ignores strangers. The service checks for each request.","The last one: delete the exact positions after 30 days. All of them can be <code>Mitigate</code>."],learnHtml:"For each measure, take the thing into your hands in your mind. Is the attacker still able to do it when he has a screwdriver, a telephone and a free weekend? For the driver, ask what we need the data for, and for how long.",answer:{steps:["The last one: delete the exact positions after 30 days.","All of them can be <code>Mitigate</code>."]},titleHtml:"Choose the response and a measure for all six threats"},{id:"base",title:"There is a standard with 13 basic rules for such devices. Lily has checked them in `baseline.csv`. How many does the TideTag break?",type:"answer_submitted",prompt:"Number",accept:["8","eight"],see:{t:"The basic rules",id:"s-the-basic-rules"},near:[{k:"ans",v:"5",html:"This is the number of the rules that it fulfils."},{k:"prog",name:"grep"}],hints:["<code>cat baseline.csv</code>. The last column says whether the rule is fulfilled.","<code>grep -c &#39;,no$&#39; baseline.csv</code> counts the lines that end with no.","It breaks <strong>8</strong> of 13."],learnHtml:"You do not have to argue with the supplier about each threat. For things like this, there is a list of the least that everybody should do. Lily has gone through it with the test pieces. This is a language that a buyer understands.",answer:{v:"8"},titleHtml:"There is a standard with 13 basic rules for such devices. Lily has checked them in <code>baseline.csv</code>. How many does the TideTag break?"},{id:"years",title:"Read `offer.txt`. For how many years will the tags be in use without any update?",type:"answer_submitted",prompt:"Years",accept:["4","four","4 years"],see:{t:"Weak point 3: a long life",id:"s-weak-point-3-a-long-life"},near:[{k:"ans",v:"6",html:"This is the life of the battery. For the first years there are updates."},{k:"ans",v:"2",html:"These are the years with updates. And after that?"},{k:"prog",name:"cat"}],hints:["<code>cat offer.txt</code>. How long does the battery last? How long are there updates?","Six years of use, two years of updates.","For <strong>4</strong> years."],learnHtml:"Two numbers stand in the offer, two lines apart, and nobody has put them beside each other. In the time between them, every new hole stays open. And the tags hang on containers all over the world.",answer:{v:"4"},titleHtml:"Read <code>offer.txt</code>. For how many years will the tags be in use without any update?"}],flags:[],quiz:[{id:"q1",prompt:"What is different when your program runs in a device that hangs on a lorry?",options:["Only the battery is different","Nothing, because the program is the same as on a server","It cannot be attacked, because it has no screen","Somebody can open it and take his time"],correct:3,explanation:"Whoever holds a thing in his hands can read its memory. So one device must never contain a secret that opens all the others.",promptHtml:"What is different when your program runs in a device that hangs on a lorry?",optionsHtml:["Only the battery is different","Nothing, because the program is the same as on a server","It cannot be attacked, because it has no screen","Somebody can open it and take his time"],explHtml:"Whoever holds a thing in his hands can read its memory. So one device must never contain a secret that opens all the others."},{id:"q2",prompt:"Why is a key that is the same in all 5,000 tags so bad?",options:["It is forbidden to use a key more than once, in every country and for every purpose","It makes the radio slower","One opened tag breaks all of them","The key is used up after some time"],correct:2,explanation:"Specialists call this a class break. With a key for each tag, the thief has one tag and nothing more.",promptHtml:"Why is a key that is the same in all 5,000 tags so bad?",optionsHtml:["It is forbidden to use a key more than once, in every country and for every purpose","It makes the radio slower","One opened tag breaks all of them","The key is used up after some time"],explHtml:"Specialists call this a class break. With a key for each tag, the thief has one tag and nothing more."},{id:"q3",prompt:"An app checks whether the user is an administrator, and hides a button if not. What is this worth?",options:["It is enough if the app is signed by a well-known store","It is enough on a telephone, but not in a browser","It replaces the check in the service","It is comfortable for the user, and it is no protection"],correct:3,explanation:"The telephone belongs to the user. He can change the app or speak to the service without it. What counts is the check at the other end.",promptHtml:"An app checks whether the user is an administrator, and hides a button if not. What is this worth?",optionsHtml:["It is enough if the app is signed by a well-known store","It is enough on a telephone, but not in a browser","It replaces the check in the service","It is comfortable for the user, and it is no protection"],explHtml:"The telephone belongs to the user. He can change the app or speak to the service without it. What counts is the check at the other end."},{id:"q4",prompt:"What must an update have so that the tag can trust it?",options:["A higher number than the last one","A friendly text about what is new in this version and why it is better","A signature that the tag checks","The right size"],correct:2,explanation:"The tag knows the public key of the maker. A number alone is not enough, but it helps in addition: nobody should be able to bring back an old version with known holes.",promptHtml:"What must an update have so that the tag can trust it?",optionsHtml:["A higher number than the last one","A friendly text about what is new in this version and why it is better","A signature that the tag checks","The right size"],explHtml:"The tag knows the public key of the maker. A number alone is not enough, but it helps in addition: nobody should be able to bring back an old version with known holes."},{id:"q5",prompt:"5,000 tags with the shared key are already delivered, and they accept no signed updates. What does this show?",options:["Nothing, the next version will be better","That tags are a bad idea","Some mistakes in a design cannot be repaired later","That the customers must be more careful with the tags from now on"],correct:2,explanation:"On a server, you repair in one place. Here, somebody would have to drive to every container. This is why the hour in front of the drawing is worth so much for devices.",promptHtml:"5,000 tags with the shared key are already delivered, and they accept no signed updates. What does this show?",optionsHtml:["Nothing, the next version will be better","That tags are a bad idea","Some mistakes in a design cannot be repaired later","That the customers must be more careful with the tags from now on"],explHtml:"On a server, you repair in one place. Here, somebody would have to drive to every container. This is why the hour in front of the drawing is worth so much for devices."}],groups:[{title:"In whose hands?",checks:["hands","pocket","cloud"]},{title:"The tag",checks:["key","same","plain","firm"]},{title:"The app and the people",checks:["manifest","rest","driver","answers"]},{title:"Before Mary signs",checks:["base","years"]}],walk:`<ol>
<li>Boundary <code>On the container</code> with the tag.</li>
<li>Boundary <code>Phone of the customer</code> with App and Phone storage.</li>
<li>Boundary <code>Cloud of Norlight</code> with Service and Positions.</li>
<li><code>diff strings-0417.txt strings-0988.txt</code> shows only the number. The key <strong>9f3c71aa04be55d2</strong> is the same.</li>
<li>The key: Tag, Spoofing.</li>
<li>&quot;size ok, writing&quot;: only the <strong>size</strong>.</li>
<li>The update: <code>Update server &gt; Tag</code>, Tampering.</li>
<li><strong>allowBackup</strong> is <code>true</code>.</li>
<li>Token: Phone storage, Information disclosure. Battery: Tag, Denial of service. Containers of others: Service, Elevation of privilege.</li>
<li>The driver: Positions, Information disclosure.</li>
<li>Six measures. For the driver: delete the exact positions after 30 days.</li>
<li><code>grep -c &#39;,no$&#39; baseline.csv</code>: <strong>8</strong>.</li>
<li>Six years of battery, two years of updates: <strong>4</strong> years without.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What changes when a part of your system is in foreign hands</li>
<li>Three weak points of devices: shared keys, open updates, long lives</li>
<li>What an app may leave on a telephone</li>
<li>Threats for people, and the basic rules for connected products</li>
</ul>
<h2 id="s-in-whose-hands">In whose hands?</h2>
<p>Until now, everything important stood in a locked room. A product is different. It is sold, carried away, opened, lost and forgotten.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Where it lives</th>
<th>Who can touch it</th>
</tr>
</thead>
<tbody><tr>
<td>Tag</td>
<td>On a container, on a lorry, in a harbour</td>
<td>Everybody who walks by</td>
</tr>
<tr>
<td>Gateway</td>
<td>On a mast in the harbour</td>
<td>Us, and whoever climbs up</td>
</tr>
<tr>
<td>App, and what it stores</td>
<td>In the pocket of a customer</td>
<td>The customer, and whoever finds his telephone</td>
</tr>
<tr>
<td>Service, positions</td>
<td>In a data centre</td>
<td>The supplier</td>
</tr>
</tbody></table></div>
<p>So the first step is again a line around each place. Look at the boundary around the tag: inside there is only one thing, and it is alone. That is not nice, and it is the truth.</p>
<p>Small connected devices are called <strong>IoT</strong>, the <em>Internet of Things</em>: cameras, locks, heating, watches, machines.</p>
<h2 id="s-weak-point-1-the-same-key-everywhere">Weak point 1: the same key everywhere</h2>
<p>You have opened two tags with a screwdriver, your own ones, and looked for text in their memory. For this there are tools: <code>strings</code> shows all readable text in a file, also in a program.</p>
<p>If two devices contain the same key, all of them do. Whoever opens <strong>one</strong> speaks in the name of <strong>all</strong>. This is called a <strong>class break</strong>. The cure: every device gets its own key in the factory. Then a thief has one tag, and the service can block this one.</p>
<p>A password that is the same in all devices is the same mistake. In 2016, a program called <strong>Mirai</strong> walked through the internet with a list of about sixty factory passwords. It took over hundreds of thousands of cameras and routers, and with them it blocked large parts of the internet for hours. Nobody had to find a hole.</p>
<h2 id="s-weak-point-2-who-may-change-the-program">Weak point 2: who may change the program?</h2>
<p>A device needs updates. But whoever can give it a program can do everything with it. Look for two things:</p>
<ul>
<li><strong>The way.</strong> <code>http</code> without the s means: everybody on the way can read and change it.</li>
<li><strong>The check.</strong> Does the device check a <strong>signature</strong> before it writes? The size or a number is no proof. Anybody can make a file of the right size.</li>
</ul>
<p>With a signature, even the way does not matter so much. A false program is refused, wherever it comes from. In lab 11 you sign and check files yourself.</p>
<h2 id="s-weak-point-3-a-long-life">Weak point 3: a long life</h2>
<p>A telephone is used for three to five years, a lock for fifteen. Who sends updates in year five? Compare two numbers in every offer: <strong>how long does the thing live, and how long does the maker repair it?</strong> What lies between them is time without protection.</p>
<p>And some mistakes stay for ever. If 5,000 delivered tags accept every update without a check, then you cannot be sure to reach them with a better one. Somebody else may be faster.</p>
<h2 id="s-the-app-in-the-pocket">The app in the pocket</h2>
<p>An app is a program on a computer that belongs to somebody else. So the rules are those of the browser:</p>
<ul>
<li><strong>The service decides.</strong> What the app hides, somebody can still ask for. Each request needs the check: does this belong to this customer?</li>
<li><strong>No secrets in the app.</strong> Everybody can unpack an app and read it.</li>
<li><strong>Little on the telephone.</strong> A sign-in token opens the account like a password. It belongs into the protected store of the system: <strong>Keystore</strong> on Android, <strong>Keychain</strong> on iPhones. It does not belong into a normal file, and not into a backup.</li>
</ul>
<p>On Android, a file called the <strong>manifest</strong> tells what an app wants and may do. <code>android:allowBackup=&quot;true&quot;</code> means that its files go into the backup of the telephone. <code>usesCleartextTraffic=&quot;false&quot;</code> is good: no connections without encryption. A list of testable requirements for apps is the <strong>OWASP MASVS</strong>.</p>
<h2 id="s-denial-of-service-for-a-battery">Denial of service for a battery</h2>
<p>A device can also be put out of action without breaking it. A tag that sleeps lasts for years. If somebody keeps it awake, it is dead after days. For small devices, the letter D often means: energy, memory, radio.</p>
<h2 id="s-threats-for-people">Threats for people</h2>
<p>STRIDE asks what can happen to the system. Ask one question more: <strong>what does the system do to people?</strong> A tag on a container also shows where the driver sleeps, when he takes a break, and when he is ill. Nobody wanted this. It follows from the data.</p>
<p>Whoever wants to do this in an orderly way uses <strong>LINDDUN</strong>, seven letters for privacy, made for the same drawings. The best answers are always the same: collect less, less exactly, and delete earlier. Module 19 tells about the rights of people over their data.</p>
<h2 id="s-the-basic-rules">The basic rules</h2>
<p>In Europe, a standard describes the least that a connected product for homes should do: <strong>ETSI EN 303 645</strong>, with 13 groups of rules. The first three are: no password that is the same in all devices, a public contact for reports of holes, and updates. In the United Kingdom, the law has demanded three things of consumer products since 29 April 2024: no such passwords, a contact for reports, and a clear statement for how long there will be updates. In the European Union, the <strong>Cyber Resilience Act</strong> demands much more from December 2027 on.</p>
<p><code>baseline.csv</code> in this lab puts the 13 groups into our own short words. They are a good list of questions for every supplier, also for things that are not for homes.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.gov.uk/government/publications/the-uk-product-security-and-telecommunications-infrastructure-product-security-regime" target="_blank" rel="noopener noreferrer">UK government: the product security regime for connected products</a></li>
<li><a href="https://developer.android.com/privacy-and-security/risks/backup-best-practices" target="_blank" rel="noopener noreferrer">Android: Security recommendations for backups</a></li>
<li><a href="https://mas.owasp.org/" target="_blank" rel="noopener noreferrer">OWASP Mobile Application Security</a></li>
</ul>
`,module:"29-threat-modelling"},{schema_version:1,id:"09-design-review",title:"Design review: eight old principles",summary:"Jason has written three pages about version 2. Read them like a friend with sharp eyes, name the principle that each weak point breaks, and recommend something that Nora can build.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["secure design","design review","saltzer schroeder","least privilege","fail safe","decision record"],objectives:["Name the eight principles of Saltzer and Schroeder in plain words","Find weak points in a design document","Recommend a change instead of only saying no","Write down a decision, with its reason"],standards:{nist:["SP 800-160v1r1","SP 800-218"],cwe:["CWE-636","CWE-250","CWE-656","CWE-657"],owasp:["A04:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["sdlc"],start:"/home/learner/review",apps:["review","terminal","editor","files","guide"],open:["review"],banner:!1,notify:{title:"From: Jason Cole",body:"My design for version 2 is ready. I have worked on it for two weeks, and I am rather proud of it. Could you have a quick look before I begin to build on Monday?",icon:"review"},files:[{path:"/home/learner/review/grants.sql",age:1,content:`-- Rights of the new photo program in the database (Jason)
CREATE ROLE photo_app LOGIN;
GRANT ALL ON ALL TABLES IN SCHEMA public TO photo_app;
`},{path:"/home/learner/review/tables.txt",age:1,content:`Table      What is in it                      The photo program needs to
photos     number of the order, file, date    read and add lines
orders     what was ordered, and by whom      read only
customers  names, addresses, password hashes  nothing
payments   what was paid                      nothing
`},{path:"/home/learner/review/decisions/0007-photo-storage.md",age:0,content:`# 7. Where the photos of customers are stored

Date: 2026-11-18
Status: proposed

## Question
Strangers send us files. Where do we put them?

## Decision


## Reason


`}],sdlc:{grants:{role:"photo_app",want:{photos:["SELECT","INSERT"],orders:["SELECT"]}},review:{title:"Version 2: photos, and a door for the workshop",intro:"Jason Cole, 16 November 2026. Draft for review. Paragraphs are numbered. You may comment on each of them.",principles:[["simple","Keep it simple"],["closed","Closed by default"],["every","Check every time"],["open","No secret design"],["two","Two keys"],["least","Least privilege"],["shared","Share little"],["easy","Easy to do right"]],done:'Jason: "Eight points. That hurt for an hour, and it would have hurt for a year. I will change them before I write the first line. Thank you."',doc:[{h:"What we build"},{id:"p1",no:1,t:"A customer can upload a photo of a broken part. The office sees it beside the order and answers. Only JPEG and PNG up to 5 MB are accepted. The server looks at the content of the file, not at its name.",fine:"Allowed things are listed, there is a limit, and the server checks. What would you like to change here?"},{id:"p2",no:2,t:"When a customer opens the page with his photos, the shop checks that the order belongs to him. After that, each photo has an address such as `/photos/1234.jpg`. It can be opened without a new check, because this is faster.",bad:{why:"every",yes:"Right. The page is checked, the photo is not. Whoever types 1235 sees the photo of somebody else.",no:{any:"The check exists, but it happens only once. Which principle says that this is not enough?"},fix:[{id:"ok",t:"Check for each photo, with every request, whether it belongs to this customer",ok:!0,say:"This costs a millisecond."},{id:"rnd",t:"Use long numbers that nobody can guess",say:"This makes it harder. But addresses end up in mails, logs and histories. The check is still missing."},{id:"br",t:"Let the browser check it",say:"The browser belongs to the visitor."}]}},{id:"p3",no:3,t:"A small service tells the shop who may see what. If it does not answer within two seconds, the shop lets the request through, so that our customers do not have to wait.",bad:{why:"closed",yes:"Right. When something breaks, the door must fall shut, not open. Otherwise an attacker only has to make the service slow.",no:{any:"What happens at the moment in which something fails? In which position is the door then?"},fix:[{id:"ok",t:"Refuse the request, with a friendly message, and wake up somebody",ok:!0,say:"Then people wait for a moment, and nobody sees what is not his."},{id:"ten",t:"Wait for ten seconds, and then let it through",say:"The door still opens, only later."},{id:"log",t:"Let it through, and write a line into the log",say:"Then you can read tomorrow who has seen what."}]}},{h:"How it works inside"},{id:"p4",no:4,t:"The photo program signs in to the database as `shopadmin`. This account can do everything, so we never have to think about rights again.",bad:{why:"least",yes:"Right. The program needs to read and add photos. With this account, a mistake in it can delete all payments.",no:{any:"What does the program need, and what does it get?"},fix:[{id:"ok",t:"Give it an account of its own, with only the rights that it needs",ok:!0,say:"You will write this account yourself in a moment."},{id:"pw",t:"Choose a very long password for `shopadmin`",say:"Nobody guesses it. But the program itself knows it, with all of its mistakes."},{id:"night",t:"Use `shopadmin` only during the day",say:"Mistakes happen mostly during the day."}]}},{id:"p5",no:5,t:"There are no new accounts and no new passwords. The photo page uses the sign-in that the shop already has.",fine:"One good sign-in for everything is better than a second one. This paragraph is fine."},{id:"p6",no:6,t:"The workshop of our partner fetches the photos through the address `/wk-7731-api`. It needs no sign-in, because nobody knows this address, and we do not write it down anywhere.",bad:{why:"open",yes:"Right. The protection consists only of silence. One mail with this address in it, and it is over, and nobody notices.",no:{any:"What protects this door? Only that nobody has heard of it. Which principle is against that?"},fix:[{id:"ok",t:"Give the partner a key of his own, which we can check and take back",ok:!0,say:"Now everybody may know the address."},{id:"long",t:"Take a much longer address",say:"It is still written in every log of every computer on the way."},{id:"rob",t:"Tell the search engines not to show it",say:"The file for this is public. It would be the first place to look."}]}},{id:"p7",no:7,t:"Refunds of more than 500 pounds must be confirmed. The person who has entered the refund sees it once more and presses `Confirm`.",bad:{why:"two",yes:"Right. Against a slip of the finger this helps. Against a person who wants to cheat, it does not.",no:{any:"How many people are needed for a large refund?"},fix:[{id:"ok",t:"Another person must confirm it",ok:!0,say:"Now two people would have to agree on it."},{id:"red",t:"Make the button red and larger",say:"He finds it even faster."},{id:"pw",t:"Ask the same person for his password again",say:"He knows it. This helps when somebody else sits at his desk, not against himself."}]}},{id:"p8",no:8,t:"To save a disk, the photos of the customers are stored in the same folder from which the shop loads its own programs and pages.",bad:{why:"shared",yes:"Right. Files of strangers and our own programs in one folder: one gap in the check, and the server runs what somebody has sent.",no:{any:"Who uses this folder? Two groups that should have nothing in common."},fix:[{id:"ok",t:"Keep the photos in a place of their own, from which nothing is ever started",ok:!0,say:"Then even a program that slips through is only a file."},{id:"ren",t:"Give the photos new names",say:"Good in addition. They still lie where programs are started."},{id:"night",t:"Search the folder every night",say:"One night is long."}]}},{id:"p9",no:9,t:"The libraries for pictures have hundreds of functions that we do not need. So I write my own program that opens JPEG and PNG files, and a small encryption of my own for the file names.",bad:{why:"simple",yes:"Right. It sounds like less, but it is more: thousands of lines that only one person knows, in the two areas where mistakes are the most dangerous.",no:{any:"How much new code comes into the house, and who else will ever read it?"},fix:[{id:"ok",t:"Take a library that many people use and maintain, and drop the encryption of the names",ok:!0,say:"The best line of code is the one that you do not have to write."},{id:"nora",t:"Let Nora write it, she has more experience",say:"People with far more experience have failed at this."},{id:"twice",t:"Write it, and test it twice",say:"Tests find what you think of. In a picture decoder, the danger lies in the rest."}]}},{h:"In daily life"},{id:"p10",no:10,t:"A log notes who has opened which photo, and when. The photos themselves are not in the log.",fine:"Who, what, when, and no contents. That is how a log should be."},{id:"p11",no:11,t:"Every member of the office gets a paper list with codes of 20 characters. For each photo, the next code must be typed in. This is very safe.",bad:{why:"easy",yes:"Right. After two days, the list hangs beside the screen, and one person types codes for all.",no:{any:"How will tired people deal with this on a Friday afternoon?"},fix:[{id:"ok",t:"Sign in once in the morning, with a security key",ok:!0,say:"Safer than the list, and nobody curses."},{id:"big",t:"Print the list in larger letters",say:"Then the visitor can read it, too."},{id:"warn",t:"Write a rule that the list must be locked away",say:"Rules against daily work lose."}]}},{id:"p12",no:12,t:"If the disk for the photos is full, the shop refuses new photos and says so. Orders go on as usual.",fine:"One part fails, and the rest goes on. Somebody has thought about this."}]}}},checks:[{id:"new",title:"Read the design. Which new kind of data comes to us from strangers?",type:"answer_submitted",prompt:"One word",accept:["photos","photo","pictures","picture","images","a photo","files"],see:{t:"Before the first line of code",id:"s-before-the-first-line-of-code"},near:[{k:"ans",v:"orders",html:"Orders have been coming in since the first day. What is new?"},{k:"ans",v:"codes",html:"Those are only for the office. What do strangers send?"}],hints:["Read paragraph 1 in <code>Design Review</code>.","What can a customer upload?","<strong>photos</strong>"],learnHtml:"Before you look for mistakes, understand what is really new. Something comes into the house that was not there before. Whoever sends it is unknown to you, and it is not only text any more.",answer:{v:"photos"},titleHtml:"Read the design. Which new kind of data comes to us from strangers?"},{id:"once",title:"Paragraph 2: comment on it. Which principle is broken, and what do you recommend?",type:"simulated_state",condition:"rev(p2)",see:{t:"Eight principles",id:"s-eight-principles"},near:[{k:"if",cond:"rev.false > 0",html:"One of your comments is on a paragraph that is fine. Open it and press <code>Remove the comment</code>."}],hints:["Press <code>Comment</code> beside paragraph 2. First comes the principle, then the recommendation.","The check happens once, on the page. Which principle says that each access counts?","<code>Check every time</code>, and <code>Check for each photo, with every request</code>."],learnHtml:"Jason is right: one check less is faster. But the address of the photo has a number at the end. You know this story from lab 2. It shows why one check at the entrance is not enough, if there are other doors behind it.",answer:{steps:["<code>Check every time</code>, and <code>Check for each photo, with every request</code>."]},titleHtml:"Paragraph 2: comment on it. Which principle is broken, and what do you recommend?"},{id:"fail",title:"Paragraph 3: what happens when something breaks?",type:"simulated_state",condition:"rev(p3)",see:{t:"How they look when they are broken",id:"s-how-they-look-when-they-are-broken"},near:[],hints:["The service says yes, no or nothing. What does the shop do with nothing?","When something breaks, the door should fall shut.","<code>Closed by default</code>, and <code>Refuse the request, with a friendly message</code>."],learnHtml:"Nobody notices this sentence on a normal day. Now imagine that you want to see the photos of others. You do not need to break the service that says no. It is enough to keep it busy for two seconds.",answer:{steps:["<code>Closed by default</code>, and <code>Refuse the request, with a friendly message</code>."]},titleHtml:"Paragraph 3: what happens when something breaks?"},{id:"all",title:"Paragraph 4: the account that can do everything",type:"simulated_state",condition:"rev(p4)",see:{t:"How they look when they are broken",id:"s-how-they-look-when-they-are-broken"},near:[],hints:["What does the program need for its work?","Which principle says that nobody gets more than that?","<code>Least privilege</code>, and <code>Give it an account of its own, with only the rights that it needs</code>."],learnHtml:"&quot;We never have to think about rights again.&quot; This sentence is a promise to an attacker as well. A program that opens files of strangers is the most likely place for a hole. So it should have the fewest keys in its pocket.",answer:{steps:["<code>Least privilege</code>, and <code>Give it an account of its own, with only the rights that it needs</code>."]},titleHtml:"Paragraph 4: the account that can do everything"},{id:"grants",title:"Carry it out. Change `grants.sql`: the photo program gets only what `tables.txt` says",detail:"Reading is `SELECT`, adding lines is `INSERT`",type:"simulated_state",condition:"grants(/home/learner/review/grants.sql)",see:{t:"Least privilege, in a database",id:"s-least-privilege-in-a-database"},near:[{k:"if",cond:"has(/home/learner/review/grants.sql, /^GRANT ALL/m) && has(/home/learner/review/grants.sql, /photos TO/)",html:"The new line is there. But the old one with <code>ALL</code> still gives everything away. Remove it."},{k:"if",cond:"has(/home/learner/review/grants.sql, /(customers|payments) TO/)",html:"The program needs nothing from this table. Leave it out."},{k:"prog",name:"nano"}],hints:["<code>cat tables.txt grants.sql</code>. Two tables are needed, with different rights.","Remove the line with <code>ALL</code>. Two new lines begin with <code>GRANT</code>.","<code>GRANT SELECT, INSERT ON photos TO photo_app;</code> and <code>GRANT SELECT ON orders TO photo_app;</code>"],learnHtml:"Now your comment becomes real. Jason has written the rights for the new account already, but with the word <code>ALL</code>. The table in <code>tables.txt</code> says what the program needs. What is not in the file stays forbidden by itself.",answer:{cmds:["printf -- '-- Rights of the new photo program in the database\\nCREATE ROLE photo_app LOGIN;\\nGRANT SELECT, INSERT ON photos TO photo_app;\\nGRANT SELECT ON orders TO photo_app;\\n' > grants.sql"]},titleHtml:"Carry it out. Change <code>grants.sql</code>: the photo program gets only what <code>tables.txt</code> says",detailHtml:"Reading is <code>SELECT</code>, adding lines is <code>INSERT</code>"},{id:"secret",title:"Two paragraphs trust in the wrong thing: number 6 in silence, number 7 in one person. Comment on both",type:"simulated_state",condition:"rev(p6) && rev(p7)",see:{t:"How they look when they are broken",id:"s-how-they-look-when-they-are-broken"},near:[{k:"if",cond:"rev(p6)",html:"Paragraph 6 is done. Now the refunds in paragraph 7."},{k:"if",cond:"rev(p7)",html:"Paragraph 7 is done. Now the address in paragraph 6."}],hints:["Paragraph 6: only the address protects. Everybody who sees it once is in.","Paragraph 7: the same person enters and confirms. How many keys are there?","Paragraph 6: <code>No secret design</code>, a key for the partner. Paragraph 7: <code>Two keys</code>, another person must confirm."],learnHtml:"One door is protected by silence, and one by a second click. Both work until the first person who means harm. Ask both times: what does somebody need who wants to get through? If the answer is &quot;nothing that he does not have&quot;, there is no lock.",answer:{steps:["Paragraph 6: <code>No secret design</code>, a key for the partner.","Paragraph 7: <code>Two keys</code>, another person must confirm."]},titleHtml:"Two paragraphs trust in the wrong thing: number 6 in silence, number 7 in one person. Comment on both"},{id:"folder",title:"Paragraph 8: files of strangers beside our own programs",type:"simulated_state",condition:"rev(p8)",see:{t:"Eight principles",id:"s-eight-principles"},near:[],hints:["Who uses this folder, and who should have nothing to do with each other?","The principle says: use as few things as possible together.","<code>Share little</code>, and <code>Keep the photos in a place of their own, from which nothing is ever started</code>."],learnHtml:"A disk costs 60 pounds. For this, files of unknown people would lie in the one folder from which the server starts programs. Then only one single check stands between a &quot;photo&quot; and a program that runs.",answer:{steps:["<code>Share little</code>, and <code>Keep the photos in a place of their own, from which nothing is ever started</code>."]},titleHtml:"Paragraph 8: files of strangers beside our own programs"},{id:"own",title:"Paragraph 9: Jason wants to write it himself",type:"simulated_state",condition:"rev(p9)",see:{t:"How they look when they are broken",id:"s-how-they-look-when-they-are-broken"},near:[],hints:["He writes &quot;I write my own&quot;. How much is there to check afterwards?","The principle is the first one in the table.","<code>Keep it simple</code>, and <code>Take a library that many people use and maintain</code>."],learnHtml:"This one is hard to see, because it looks like diligence. Programs that open pictures belong to the most attacked pieces of code in the world, and ciphers that somebody has invented alone are broken again and again. Less code in your house is better.",answer:{steps:["<code>Keep it simple</code>, and <code>Take a library that many people use and maintain</code>."]},titleHtml:"Paragraph 9: Jason wants to write it himself"},{id:"people",title:'Paragraph 11 is "very safe". For whom?',type:"simulated_state",condition:"rev(p11)",see:{t:"Easy to do right",id:"s-easy-to-do-right"},near:[],hints:["Which principle is about people and their daily work?","The safe way must be the comfortable one.","<code>Easy to do right</code>, and <code>Sign in once in the morning, with a security key</code>."],learnHtml:"On paper this is the safest paragraph of all. Now imagine Lily with forty photos on a Friday afternoon, and a list of codes on the desk. What will she do? She is not careless. She wants to finish her work.",answer:{steps:["<code>Easy to do right</code>, and <code>Sign in once in the morning, with a security key</code>."]},titleHtml:"Paragraph 11 is &quot;very safe&quot;. For whom?"},{id:"fine",title:"A good review also says what is good. How many of the twelve paragraphs need no comment?",detail:"If one of your comments stands on such a paragraph, remove it",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"How to write a comment",id:"s-how-to-write-a-comment"},near:[{k:"ans",v:"8",html:"That is the number of the weak ones. How many are left?"},{k:"if",cond:"rev.false > 0",html:"A comment stands on a paragraph that is fine. Open it and remove it."},{k:"if",cond:"rev.found < 8 && rev.found > 4",html:"Not all weak points are described yet. They are in the paragraphs 2, 3, 4, 6, 7, 8, 9 and 11."}],hints:["The end of the window counts your comments. It should say 8.","If a remark below a comment is red, choose again. If a comment stands on a fine paragraph, press <code>Remove the comment</code>.","The paragraphs 1, 5, 10 and 12 are fine: <strong>4</strong>."],learnHtml:"Four paragraphs are good. A reviewer who finds something in every line is read once, and never again. So look over your comments: eight, each one with a principle and with a recommendation that really changes something.",answer:{v:"4"},titleHtml:"A good review also says what is good. How many of the twelve paragraphs need no comment?",detailHtml:"If one of your comments stands on such a paragraph, remove it"},{id:"send",title:"Send your review: approve the design, or request changes?",type:"simulated_state",condition:'rev.verdict == "changes full"',see:{t:"How to write a comment",id:"s-how-to-write-a-comment"},near:[{k:"if",cond:"rev.verdict ~ /^approve/",html:"Then Jason would begin on Monday, with all eight weak points. Use the other button."}],hints:["Two buttons stand at the end of the document.","Would you like the design to be built as it stands today?","<code>Request changes</code>."],learnHtml:"Jason wanted a quick look, and he is proud of his work. Still, you say what is true: not like this. &quot;Request changes&quot; is not a refusal. It says: with these eight points it will be good, and then I will gladly look again.",answer:{steps:["<code>Request changes</code>."]},titleHtml:"Send your review: approve the design, or request changes?"},{id:"record",title:"In a year, somebody will ask why the photos lie in a place of their own. Complete `decisions/0007-photo-storage.md`: status `accepted`, one sentence for the decision, one for the reason",type:"simulated_state",condition:"has(/home/learner/review/decisions/0007-photo-storage.md, /^Status:\\s*accepted/im) && has(/home/learner/review/decisions/0007-photo-storage.md, /## Decision\\s+(?!##)\\S[^\\n]{14,}/) && has(/home/learner/review/decisions/0007-photo-storage.md, /## Reason\\s+(?!##)\\S[^\\n]{14,}/)",see:{t:"Decision records",id:"s-decision-records"},near:[{k:"if",cond:"has(/home/learner/review/decisions/0007-photo-storage.md, /Status:\\s*accepted/)",html:"The status is right. Now one full sentence below <code>Decision</code>, and one below <code>Reason</code>."},{k:"if",cond:"has(/home/learner/review/decisions/0007-photo-storage.md, /Status:\\s*proposed/) && has(/home/learner/review/decisions/0007-photo-storage.md, /## Reason\\s+(?!##)\\S/)",html:"The text is there. The status still says <code>proposed</code>."}],hints:["Open <code>decisions/0007-photo-storage.md</code> in the editor. <code>proposed</code> becomes <code>accepted</code>.","Below <code>Decision</code>: where do the photos go? Below <code>Reason</code>: what must not happen?","Decision: <code>The photos go to a place of their own, from which nothing is ever started.</code> Reason: <code>A file that slips through our check must not become a program.</code>"],learnHtml:"The document will be forgotten. The folder with the decisions stays beside the code. One file, one question, one answer and its reason. Write it for a person who comes to the team in two years.",answer:{cmds:["sed -i 's/^Status: proposed/Status: accepted/; s/^## Decision$/&\\nThe photos go to a place of their own, from which nothing is ever started./; s/^## Reason$/&\\nA file that slips through our check must not become a program./' decisions/0007-photo-storage.md"]},titleHtml:"In a year, somebody will ask why the photos lie in a place of their own. Complete <code>decisions/0007-photo-storage.md</code>: status <code>accepted</code>, one sentence for the decision, one for the reason"}],flags:[],quiz:[{id:"q1",prompt:"A door lock with electricity: in a power cut it stays open. For the room with the servers, which principle is broken?",options:["Two keys","Keep it simple","Share little, because the light and the lock use the same electricity","Closed by default"],correct:3,explanation:"When something fails, the safe position is the right one. But think of people: a door on an escape route must open in a fire. Safety of people comes first, so the server room gets a door that can always be opened from inside.",promptHtml:"A door lock with electricity: in a power cut it stays open. For the room with the servers, which principle is broken?",optionsHtml:["Two keys","Keep it simple","Share little, because the light and the lock use the same electricity","Closed by default"],explHtml:"When something fails, the safe position is the right one. But think of people: a door on an escape route must open in a fire. Safety of people comes first, so the server room gets a door that can always be opened from inside."},{id:"q2",prompt:'"No secret design" says that the design may be known to everybody. What may stay secret?',options:["The names of the programs","Nothing at all, everything must be published on the website","The address of the sign-in page","Keys and passwords"],correct:3,explanation:"The idea is old: Auguste Kerckhoffs wrote it down in 1883 for ciphers. A key can be changed in a minute. A design that has become known cannot.",promptHtml:"&quot;No secret design&quot; says that the design may be known to everybody. What may stay secret?",optionsHtml:["The names of the programs","Nothing at all, everything must be published on the website","The address of the sign-in page","Keys and passwords"],explHtml:"The idea is old: Auguste Kerckhoffs wrote it down in 1883 for ciphers. A key can be changed in a minute. A design that has become known cannot."},{id:"q3",prompt:"You find a weak point in the design of a colleague. What do you write?",options:["What can happen, and what you suggest","Who has written this?","Nothing, you tell his boss, because he is responsible for the quality of the team","This is insecure"],correct:0,explanation:"A review is about the paper, never about the person. Whoever is laughed at once will not show you his next design.",promptHtml:"You find a weak point in the design of a colleague. What do you write?",optionsHtml:["What can happen, and what you suggest","Who has written this?","Nothing, you tell his boss, because he is responsible for the quality of the team","This is insecure"],explHtml:"A review is about the paper, never about the person. Whoever is laughed at once will not show you his next design."},{id:"q4",prompt:"Why is a design review worth so much more before the building begins?",options:["Because developers have more time then, and are in a better mood than at the end of the project","Because later nobody has access to the documents","Because only paper has to be changed","Because auditors want it"],correct:2,explanation:"Eight changes in a document take a morning. The same eight in a finished program take weeks, and some of them are never made.",promptHtml:"Why is a design review worth so much more before the building begins?",optionsHtml:["Because developers have more time then, and are in a better mood than at the end of the project","Because later nobody has access to the documents","Because only paper has to be changed","Because auditors want it"],explHtml:"Eight changes in a document take a morning. The same eight in a finished program take weeks, and some of them are never made."},{id:"q5",prompt:"What belongs into a decision record?",options:["Only decisions that were wrong","Every meeting with all names and times","The question, the decision and the reason","The source code of the change and all of its tests"],correct:2,explanation:"Short, numbered, beside the code. When the reason is no longer true, you may change the decision. Without the reason, nobody dares to.",promptHtml:"What belongs into a decision record?",optionsHtml:["Only decisions that were wrong","Every meeting with all names and times","The question, the decision and the reason","The source code of the change and all of its tests"],explHtml:"Short, numbered, beside the code. When the reason is no longer true, you may change the decision. Without the reason, nobody dares to."}],groups:[{title:"Read it like a friend",checks:["new","once","fail","all","grants"]},{title:"Eight weak points",checks:["secret","folder","own","people","fine"]},{title:"Decide and remember",checks:["send","record"]}],walk:`<ol>
<li>New from strangers: <strong>photos</strong>.</li>
<li>Paragraph 2: Check every time. A check for each photo.</li>
<li>Paragraph 3: Closed by default. Refuse, with a friendly message.</li>
<li>Paragraph 4: Least privilege. An account of its own.</li>
<li>In <code>grants.sql</code>: <code>SELECT, INSERT</code> on photos and <code>SELECT</code> on orders, instead of <code>ALL</code>.</li>
<li>Paragraph 6: No secret design. Paragraph 7: Two keys.</li>
<li>Paragraph 8: Share little. A place of their own.</li>
<li>Paragraph 9: Keep it simple. A library that many people maintain.</li>
<li>Paragraph 11: Easy to do right. Sign in once with a security key.</li>
<li>Paragraphs 1, 5, 10 and 12 are fine. No comment there.</li>
<li><code>Request changes</code>.</li>
<li>Status <code>accepted</code>, and one sentence each below <code>Decision</code> and <code>Reason</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Eight principles for building things that are hard to break</li>
<li>How to read a design document</li>
<li>How to write a comment that helps</li>
<li>What a decision record is</li>
</ul>
<h2 id="s-before-the-first-line-of-code">Before the first line of code</h2>
<p>A <strong>design document</strong> tells how something will be built, before it is built. Two to five pages are enough. In a <strong>design review</strong>, other people read it and ask questions. It is the cheapest moment of the whole project: only paper has to be changed.</p>
<p>Threat modelling asks: <em>what can somebody do to us?</em> A design review asks: <em>is this built in a good way?</em> You need both. The first one finds attacks, the second one finds habits.</p>
<h2 id="s-eight-principles">Eight principles</h2>
<p>In 1975, Jerome Saltzer and Michael Schroeder wrote an article about the protection of information in computers. Their list has survived fifty years, and three generations of computers. Here it is in plain words, with the original names:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>In plain words</th>
<th>Original name</th>
<th>It means</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Keep it simple</strong></td>
<td>Economy of mechanism</td>
<td>The less there is, the less can break, and the easier it can be checked</td>
</tr>
<tr>
<td><strong>Closed by default</strong></td>
<td>Fail-safe defaults</td>
<td>Nobody may do anything, unless it is allowed. When something breaks, the door falls shut</td>
</tr>
<tr>
<td><strong>Check every time</strong></td>
<td>Complete mediation</td>
<td>Every single access is checked, not only the first one</td>
</tr>
<tr>
<td><strong>No secret design</strong></td>
<td>Open design</td>
<td>It is still safe when everybody knows how it works. Only the keys are secret</td>
</tr>
<tr>
<td><strong>Two keys</strong></td>
<td>Separation of privilege</td>
<td>Dangerous things need two conditions, best two people</td>
</tr>
<tr>
<td><strong>Least privilege</strong></td>
<td>Least privilege</td>
<td>Everybody and every program gets only the rights that the task needs</td>
</tr>
<tr>
<td><strong>Share little</strong></td>
<td>Least common mechanism</td>
<td>What does not belong together does not use the same place, account or memory</td>
</tr>
<tr>
<td><strong>Easy to do right</strong></td>
<td>Psychological acceptability</td>
<td>The safe way is the comfortable way. Otherwise people find another one</td>
</tr>
</tbody></table></div>
<p>Module 19 has introduced some of them for a whole company. Here you look for them in a document.</p>
<h2 id="s-how-they-look-when-they-are-broken">How they look when they are broken</h2>
<p>Broken principles have a typical sound. Listen for these sentences:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You read</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>&quot;... so that the customers do not have to wait&quot; (when a check fails)</td>
<td>Closed by default</td>
</tr>
<tr>
<td>&quot;We check this at the beginning&quot;</td>
<td>Check every time</td>
</tr>
<tr>
<td>&quot;Nobody knows this address&quot;</td>
<td>No secret design</td>
</tr>
<tr>
<td>&quot;This account can do everything, so it always works&quot;</td>
<td>Least privilege</td>
</tr>
<tr>
<td>&quot;To save a server, both use the same ...&quot;</td>
<td>Share little</td>
</tr>
<tr>
<td>&quot;I write my own ...&quot;</td>
<td>Keep it simple</td>
</tr>
<tr>
<td>&quot;The same person confirms it&quot;</td>
<td>Two keys</td>
</tr>
<tr>
<td>&quot;Every time, the user must ...&quot;</td>
<td>Easy to do right</td>
</tr>
</tbody></table></div>
<h3 id="s-closed-by-default">Closed by default</h3>
<p>A program has more than two states: allowed, forbidden, and <strong>&quot;I do not know&quot;</strong>. The third one comes when a service does not answer, a file is missing, or an error happens. What does the code do then? If it lets people through, an attacker does not have to break your check. He only has to disturb it.</p>
<h3 id="s-least-privilege-in-a-database">Least privilege, in a database</h3>
<p>A database can give rights for each table. The program for the photos needs to read and add photos, and to read orders:</p>
<pre><code>GRANT SELECT, INSERT ON photos TO photo_app;
GRANT SELECT ON orders TO photo_app;
</code></pre>
<p><code>SELECT</code> is reading, <code>INSERT</code> is adding, <code>UPDATE</code> is changing and <code>DELETE</code> is deleting. What is not granted is forbidden: PostgreSQL is closed by default. If somebody finds a hole in this program, he sees photos and orders, and no payments and no password hashes.</p>
<h3 id="s-easy-to-do-right">Easy to do right</h3>
<p>Security that annoys people loses, always. They do not do it to harm you. They want to finish their work. If the safe way takes ten seconds longer, forty times a day, then a paper with codes will hang on the screen. So ask: what does a tired person do with this on a Friday afternoon?</p>
<h2 id="s-how-to-write-a-comment">How to write a comment</h2>
<p>A good comment has three parts:</p>
<ol>
<li><strong>Where:</strong> the paragraph, the sentence.</li>
<li><strong>What can happen:</strong> a small story. &quot;Whoever types 1235 instead of 1234 sees the photo of somebody else.&quot;</li>
<li><strong>What you suggest:</strong> something that can be built.</li>
</ol>
<p>&quot;This is insecure&quot; helps nobody. Write about the paper, not about the person. Say also what is good, because the author must know what he should keep. And do not comment on everything: whoever sees danger in each line will soon be ignored.</p>
<p>At the end stands a decision. <strong>Approve</strong>: build it. <strong>Request changes</strong>: first change these points, then show it again.</p>
<h2 id="s-decision-records">Decision records</h2>
<p>Some questions come up again every year. &quot;Why do the photos lie on a server of their own? This is so complicated!&quot; If nobody remembers the reason, somebody will &quot;simplify&quot; it.</p>
<p>An <strong>architecture decision record</strong>, short <strong>ADR</strong>, keeps the answer: one small file for each decision, numbered, in the same place as the code.</p>
<pre><code># 7. Where the photos of customers are stored
Status: accepted
## Question
Strangers send us files. Where do we put them?
## Decision
In a place of their own, from which nothing is ever started.
## Reason
A file that slips through our check must not become a program.
</code></pre>
<p>Usual words for the status are <code>proposed</code>, <code>accepted</code> and <code>superseded</code> when a newer one replaces it. You never change an old decision. You write a new one.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://web.mit.edu/Saltzer/www/publications/protection/" target="_blank" rel="noopener noreferrer">Saltzer and Schroeder: The Protection of Information in Computer Systems, 1975</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Cheat Sheet: Secure Product Design</a></li>
<li><a href="https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions" target="_blank" rel="noopener noreferrer">Michael Nygard: Documenting Architecture Decisions</a></li>
</ul>
`,module:"29-threat-modelling"},{schema_version:1,id:"10-pipeline",title:"A pipeline that says stop",summary:"Three small programs read every change of the shop and look for keys, dangerous code and old parts. Repair what they find, tell them what is harmless, and let the server stop everything else.",track:"core",difficulty:"intermediate",estimated_minutes:80,tags:["ci","pipeline","secret scanning","sast","sca","dependencies","quality gate"],objectives:["Search for secrets in files and in the whole history","Read the report of a static scan, repair what is real and mark what is harmless","Find parts with known holes and decide about those without a repair","Build a gate that stops a bad change","Prove that the gate works"],standards:{nist:["SP 800-218","SP 800-204D"],cwe:["CWE-798","CWE-89","CWE-328","CWE-338","CWE-1395"],owasp:["CICD-SEC-4","CICD-SEC-6"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git","python","sdlc"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/chandlery",apps:["terminal","boatyard","editor","files","guide"],open:["boatyard","terminal"],banner:!1,notify:{title:"From: Nora Webb",body:"We have tests for the prices, and nothing else. In the model you said that the pipeline should catch the obvious things. Here is the code. Please be kind, some of it is from a time when we were in a hurry.",icon:"boatyard"},git:{ssh:!0,hub:{at:"/harbourline/chandlery",users:{nora:{name:"Nora Webb",email:"nora@harbourline.lab"},jason:{name:"Jason Cole",email:"jason@harbourline.lab"}},repos:[{name:"harbourline/chandlery",desc:"The web shop of Harbourline",collab:{mary:"admin",paige:"write",nora:"write",jason:"write",learner:"admin"},rules:[{pattern:"main",pr:!0,approvals:0,checks:["check"],admins:!0}],steps:[{c:"First version of the shop",by:"Nora Webb <nora@harbourline.lab>",days:80,f:{"README.md":`# Harbourline Chandlery

The web shop for ropes, lamps and life jackets.
`,VERSION:`1.3.0
`,"shop/__init__.py":"","shop/prices.py":`"""Prices and postage. No database, no network."""


def total(items):
    """items: a list of (price, count)"""
    return round(sum(price * count for price, count in items), 2)


def postage(kilos):
    if kilos <= 2:
        return 4.5
    if kilos <= 20:
        return 12.0
    return 45.0
`,"shop/orders.py":`def order_of(db, number, customer):
    return db.execute("SELECT * FROM orders WHERE number = ? AND customer = ?", (number, customer)).fetchone()


def search(db, words):
    return db.execute("SELECT name, price FROM articles WHERE name LIKE '%" + words + "%'").fetchall()
`,"tests/__init__.py":"","tests/test_prices.py":`import unittest

from shop.prices import postage, total


class Prices(unittest.TestCase):
    def test_total(self):
        self.assertEqual(total([(19.9, 2), (5.0, 1)]), 44.8)

    def test_postage(self):
        self.assertEqual(postage(2), 4.5)
        self.assertEqual(postage(21), 45.0)
`,"requirements.txt":`# parts of other people, with exact versions
tideframe==5.1.2
json-keel==1.9.0        # via tideframe
htmlwash==3.2.1
netrope==1.0.1
imagekeel==2.4.0
money-math==2.2.0
`}},{c:"Upload the pages to the store",by:"Jason Cole <jason@harbourline.lab>",days:74,f:{"deploy.env":`GANTRY_BUCKET=chandlery-pages
GANTRY_KEY=GTKAH4V6PL2NC8XD3QSB
`}},{c:"Remove deploy.env, we use another way now",by:"Jason Cole <jason@harbourline.lab>",days:70,f:{"deploy.env":null}},{c:"Sign in and reset the password",by:"Jason Cole <jason@harbourline.lab>",days:61,f:{"shop/signin.py":`import hashlib
import random


def store(password):
    """What we write into the database instead of the password"""
    return hashlib.md5(password.encode()).hexdigest()


def reset_code():
    """Six digits that we send to somebody who has forgotten the password"""
    return "".join(random.choice("0123456789") for _ in range(6))
`}},{c:"Pay with Tidepay",by:"Jason Cole <jason@harbourline.lab>",days:55,f:{"shop/pay.py":`import os

TIDEPAY_ADDRESS = "https://api.tidepay.example/v1/charges"
TIDEPAY_KEY = "tp_live_hK3v9QmZ7xWb2LrT5yNc8PdA"


def headers():
    return {"Authorization": "Bearer " + TIDEPAY_KEY}
`}},{c:"Small copies of the pictures",by:"Nora Webb <nora@harbourline.lab>",days:44,f:{"shop/thumbs.py":`import hashlib


def name_in_cache(picture):
    """A short name for a small copy of a picture. It is no secret, only a name."""
    return hashlib.md5(picture).hexdigest() + ".jpg"
`}},{c:"Run the tests on Boatyard",by:"Nora Webb <nora@harbourline.lab>",days:30,f:{".boatyard/workflows/check.yml":`name: Check
on: [push, pull_request]
permissions:
  contents: read
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - name: Tests
        run: python3 -m unittest tests.test_prices
`}}]}]},repos:[{path:"/home/learner/chandlery",clone:"hub:harbourline/chandlery",url:"git@boatyard.example:harbourline/chandlery.git"}]}},checks:[{id:"leak",title:"In `~/chandlery`, search the files for secrets: `gullwatch dir -v .` Which file contains a key?",type:"answer_submitted",prompt:"File",accept:["shop/pay.py","pay.py"],see:{t:"Keys in the code",id:"s-keys-in-the-code"},near:[{k:"ans",v:"tp_live_hK3v9QmZ7xWb2LrT5yNc8PdA",html:"This is the key itself. In which file does it stand?"},{k:"cmd",re:"^gullwatch\\s*$",fl:"",html:"It needs to know where to look: <code>gullwatch dir .</code> for the files, <code>gullwatch git .</code> for the history."},{k:"cmd",re:"^gullwatch dir \\.?$",fl:"",html:"It has found something, but it tells you no details. Add <code>-v</code>, for verbose: <code>gullwatch dir -v .</code>"},{k:"prog",name:"gullwatch"}],hints:["Type <code>gullwatch dir -v .</code> The dot means: this folder. With <code>-v</code> you see the details.","The report has a line <code>File:</code>.","The key is in <strong>shop/pay.py</strong>."],learnHtml:"Begin on your own computer. The same program will later run on the server. It reads every file and looks for shapes: a live key of a payment service always begins in the same way. The report says where it is, and the last line says how many there are.",answer:{v:"shop/pay.py"},titleHtml:"In <code>~/chandlery</code>, search the files for secrets: <code>gullwatch dir -v .</code> Which file contains a key?"},{id:"past",title:"Now the whole history: `gullwatch git -v .` It finds a second key, in a file that does not exist any more. How is this file called?",type:"answer_submitted",prompt:"File name",accept:["deploy.env"],see:{t:"Keys in the code",id:"s-keys-in-the-code"},near:[{k:"ans",v:"shop/pay.py",html:"This one you know. The second finding has another file name."},{k:"prog",name:"gullwatch"}],hints:["Type <code>gullwatch git -v .</code> It goes through every commit.","Two findings. One is the file that you know already.","The other one is <strong>deploy.env</strong>."],learnHtml:"Jason has removed a file ten weeks ago, and he meant well. But Git forgets nothing. Everybody who has ever copied the repository has the old commit, too. Look at the author and the date in the report: such things happen in a hurry, not by bad will.",answer:{v:"deploy.env"},titleHtml:"Now the whole history: <code>gullwatch git -v .</code> It finds a second key, in a file that does not exist any more. How is this file called?"},{id:"env",title:"Make a branch `gate`. Change `shop/pay.py`, so that it reads the key from the environment variable `TIDEPAY_KEY`. Commit it",type:"simulated_state",condition:`branch(/home/learner/chandlery, gate) && fileLike(/home/learner/chandlery, gate, shop/pay.py, /TIDEPAY_KEY\\s*=\\s*os\\.(environ\\s*(\\[|\\.get\\()|getenv\\()\\s*["']TIDEPAY_KEY/) && !fileLike(/home/learner/chandlery, gate, shop/pay.py, /tp_live_/)`,see:{t:"Keys in the code",id:"s-keys-in-the-code"},near:[{k:"if",cond:"scanok(secrets, /home/learner/chandlery/shop/pay.py) && !branch(/home/learner/chandlery, gate)",html:"The file is right. Make the branch now: <code>git switch -c gate</code>. Your change comes along."},{k:"if",cond:"scanok(secrets, /home/learner/chandlery/shop/pay.py) && branch(/home/learner/chandlery, gate)",html:"The file is right. Is it committed on <code>gate</code>? <code>git status</code> tells you."}],hints:["First the branch: <code>git switch -c gate</code>. Then change the line with <code>TIDEPAY_KEY =</code>.","<code>TIDEPAY_KEY = os.environ[&quot;TIDEPAY_KEY&quot;]</code>","Then <code>git commit -am &quot;Read the key from the environment&quot;</code>."],learnHtml:"The program still needs a key. But it gets it from outside, when it starts. Then the code can be shown to everybody, and the test system can use another key than the real shop. <code>os</code> is already imported at the top of the file.",answer:{cmds:["git switch -c gate",`sed -i 's/^TIDEPAY_KEY = .*/TIDEPAY_KEY = os.environ["TIDEPAY_KEY"]/' shop/pay.py`,'git commit -am "Read the key from the environment"']},titleHtml:"Make a branch <code>gate</code>. Change <code>shop/pay.py</code>, so that it reads the key from the environment variable <code>TIDEPAY_KEY</code>. Commit it"},{id:"known",title:"Martin has replaced both old keys at the services. They stay in the history, and are worth nothing now. Write their two fingerprints into `.gullwatchignore`, until `gullwatch git .` finds no leak",type:"simulated_state",condition:"gullwatch == 0 && has(/home/learner/chandlery/.gullwatchignore, /[0-9a-f]{40}:shop\\/pay\\.py:/) && has(/home/learner/chandlery/.gullwatchignore, /[0-9a-f]{40}:deploy\\.env:/)",see:{t:"Keys in the code",id:"s-keys-in-the-code"},near:[{k:"if",cond:"has(/home/learner/chandlery/.gullwatchignore, /Fingerprint/)",html:"Only the value belongs into the file, without the word <code>Fingerprint:</code>."},{k:"if",cond:"has(/home/learner/chandlery/.gullwatchignore, /[0-9a-f]{40}:/)",html:"The file is there. Run <code>gullwatch git .</code> once more. It should say: no leaks found."}],hints:["<code>gullwatch git -v .</code> shows a line <code>Fingerprint:</code> for each finding.","Copy both values into the file <code>.gullwatchignore</code>, one for each line. Then run the program again.","<code>gullwatch git -v . | grep Fingerprint | cut -d&#39; &#39; -f2 &gt; .gullwatchignore</code>, and then <code>gullwatch git .</code>"],learnHtml:"Both keys have been replaced, so the old ones open nothing. But the program will report them for ever, and in a list that is always red nobody sees a new line. The fingerprint is exact: this commit, this file, this line. Everything else is still reported.",answer:{cmds:["gullwatch git -v . | grep Fingerprint | cut -d' ' -f2 > .gullwatchignore","gullwatch git ."]},titleHtml:"Martin has replaced both old keys at the services. They stay in the history, and are worth nothing now. Write their two fingerprints into <code>.gullwatchignore</code>, until <code>gullwatch git .</code> finds no leak"},{id:"code",title:"Second program: `reefscan scan shop/`. How many findings does it have in the code?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"What a static scan sees",id:"s-what-a-static-scan-sees"},near:[{k:"ans",v:"3",html:"These are the files. How many findings are there altogether?"},{k:"ans",v:"9",html:"This is the number of the rules that were tried."},{k:"prog",name:"reefscan"}],hints:["<code>reefscan scan shop/</code>","The number stands in the frame at the top, and again in the last line.","<strong>4</strong> findings, in three files."],learnHtml:"This program does not run the shop. It reads it, like a teacher with a red pen, and knows some typical mistakes. Each finding names a rule and explains what can happen. Read all of them before you repair the first one.",answer:{v:"4"},titleHtml:"Second program: <code>reefscan scan shop/</code>. How many findings does it have in the code?"},{id:"sql",title:"The search builds a database command from text. Repair `search()` in `shop/orders.py` with a parameter",type:"simulated_state",condition:"scanok(code, /home/learner/chandlery/shop/orders.py) && has(/home/learner/chandlery/shop/orders.py, /def search[\\s\\S]*LIKE \\?[\\s\\S]*words/)",see:{t:"What a static scan sees",id:"s-what-a-static-scan-sees"},near:[{k:"if",cond:"scanok(code, /home/learner/chandlery/shop/orders.py)",html:"The scan is quiet. Does <code>search()</code> still use <code>LIKE ?</code> and hand over the words as a parameter?"},{k:"if",cond:"has(/home/learner/chandlery/shop/orders.py, /noreef/)",html:"Do not silence this one. It is real. Repair it with a parameter."}],hints:["Compare <code>search()</code> with <code>order_of()</code> above it. What stands there instead of the value?","The command contains <code>LIKE ?</code>. The value comes behind it, in brackets with a comma: <code>(&quot;%&quot; + words + &quot;%&quot;,)</code>.","The whole line: <code>return db.execute(&quot;SELECT name, price FROM articles WHERE name LIKE ?&quot;, (&quot;%&quot; + words + &quot;%&quot;,)).fetchall()</code>"],learnHtml:"This is the search field from the attack tree, the way for 300 pounds. The words of the visitor become a part of the command. With a parameter they stay what they are: words. The first function of the same file does it right already.",answer:{cmds:[`printf '%s\\n' 'def order_of(db, number, customer):' '    return db.execute("SELECT * FROM orders WHERE number = ? AND customer = ?", (number, customer)).fetchone()' '' '' 'def search(db, words):' '    return db.execute("SELECT name, price FROM articles WHERE name LIKE ?", ("%" + words + "%",)).fetchall()' > shop/orders.py`]},titleHtml:"The search builds a database command from text. Repair <code>search()</code> in <code>shop/orders.py</code> with a parameter"},{id:"pass",title:"Repair `shop/signin.py`: a slow hash for passwords, and codes that nobody can predict",detail:"The lesson contains both functions",type:"simulated_state",condition:"scanok(code, /home/learner/chandlery/shop/signin.py) && has(/home/learner/chandlery/shop/signin.py, /(scrypt|argon2|bcrypt|pbkdf2)/i) && has(/home/learner/chandlery/shop/signin.py, /secrets\\.(choice|randbelow|token)/)",see:{t:"What a static scan sees",id:"s-what-a-static-scan-sees"},near:[{k:"if",cond:"has(/home/learner/chandlery/shop/signin.py, /secrets\\.choice/) && has(/home/learner/chandlery/shop/signin.py, /md5/)",html:"The codes are good now. The password still goes through MD5."},{k:"if",cond:"has(/home/learner/chandlery/shop/signin.py, /sha256\\(/)",html:"Better than MD5, but also very fast. For passwords, take a slow one such as scrypt."},{k:"if",cond:"has(/home/learner/chandlery/shop/signin.py, /scrypt/) && has(/home/learner/chandlery/shop/signin.py, /random\\.choice/)",html:"The password is good now. The codes still come from <code>random</code>."}],hints:["Open <code>shop/signin.py</code> in the editor. The lesson, part &quot;What a static scan sees&quot;, has both functions.","<code>import random</code> becomes <code>import secrets</code>. <code>random.choice</code> becomes <code>secrets.choice</code>.","<code>store()</code> uses <code>hashlib.scrypt</code> with a salt from <code>secrets.token_bytes(16)</code>. Copy the example from the lesson."],learnHtml:"Two mistakes in one small file. MD5 is fast, and for passwords that is bad: the thief is fast, too. And the six digits come from a module for games. Both repairs are in the lesson. You do not have to invent them, and you should not.",answer:{cmds:[`printf '%s\\n' 'import hashlib' 'import secrets' '' '' 'def store(password):' '    """What we write into the database instead of the password"""' '    salt = secrets.token_bytes(16)' '    return salt.hex() + ":" + hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1).hex()' '' '' 'def reset_code():' '    """Six digits that we send to somebody who has forgotten the password"""' '    return "".join(secrets.choice("0123456789") for _ in range(6))' > shop/signin.py`]},titleHtml:"Repair <code>shop/signin.py</code>: a slow hash for passwords, and codes that nobody can predict",detailHtml:"The lesson contains both functions"},{id:"harmless",title:"One finding is left, in `shop/thumbs.py`. Read the code: is it dangerous there? Mark the line as checked, with the name of the rule and a reason",type:"simulated_state",condition:"has(/home/learner/chandlery/shop/thumbs.py, /md5\\([^\\n]*#\\s*noreef:\\s*(python\\.crypto\\.)?weak-password-hash\\s*\\S*.*\\w{3}/) && scanok(code, /home/learner/chandlery/shop/thumbs.py)",see:{t:"What a static scan sees",id:"s-what-a-static-scan-sees"},near:[{k:"if",cond:"has(/home/learner/chandlery/shop/thumbs.py, /noreef\\s*$/m)",html:"This hides everything on this line, also mistakes of tomorrow. Name the rule and give a reason."},{k:"if",cond:"!has(/home/learner/chandlery/shop/thumbs.py, /md5/)",html:"That works too, but it was not needed. Here the lesson is to mark a harmless finding. <code>git checkout shop/thumbs.py</code> brings the line back."}],hints:["Read the comment in the function. What would an attacker win?","At the end of the line: <code># noreef: </code>, then the name of the rule, then your reason.","<code>return hashlib.md5(picture).hexdigest() + &quot;.jpg&quot;  # noreef: weak-password-hash, only a file name</code>"],learnHtml:"The same rule, the same MD5, and this time it does not matter: the result is the name of a small picture. Whoever changes good code only to please a scanner wastes time. But you write down that somebody has looked, and why it is fine.",answer:{cmds:[`sed -i 's/ + ".jpg"$/&  # noreef: weak-password-hash, only a file name/' shop/thumbs.py`]},titleHtml:"One finding is left, in <code>shop/thumbs.py</code>. Read the code: is it dangerous there? Mark the line as checked, with the name of the rule and a reason"},{id:"parts",title:"Third program: `cargocheck fs .` Which part has a **critical** hole?",type:"answer_submitted",prompt:"Name of the part",accept:["htmlwash","htmlwash 3.2.1","htmlwash==3.2.1"],see:{t:"Parts of other people",id:"s-parts-of-other-people"},near:[{k:"ans",v:"tideframe",html:"This one is <code>HIGH</code>. The critical one stands above it."},{k:"ans",v:"LAB-2026-0587",html:"This is the number of the hole. Which part has it?"},{k:"prog",name:"cargocheck"}],hints:["<code>cargocheck fs .</code>","The table is sorted. The worst one stands at the top.","<strong>htmlwash</strong> 3.2.1, repaired in 3.2.4."],learnHtml:"Nora and Jason have written about fifty lines. The six parts in <code>requirements.txt</code> have many thousands. Their mistakes are your mistakes, too. This program does not read their code. It compares names and versions with a list.",answer:{v:"htmlwash"},titleHtml:"Third program: <code>cargocheck fs .</code> Which part has a <strong>critical</strong> hole?"},{id:"update",title:"Raise the versions in `requirements.txt` so that no **high** or **critical** hole is left for which a repair exists",type:"simulated_state",condition:"has(/home/learner/chandlery/requirements.txt, /^htmlwash==(3\\.2\\.([4-9]|\\d\\d)|3\\.[3-9]|[4-9])/m) && has(/home/learner/chandlery/requirements.txt, /^tideframe==(5\\.[2-9]|5\\.\\d\\d|[6-9])/m)",see:{t:"Parts of other people",id:"s-parts-of-other-people"},near:[{k:"if",cond:"has(/home/learner/chandlery/requirements.txt, /^htmlwash==3\\.2\\.[4-9]/m)",html:"The critical one is repaired. Now the part with <code>HIGH</code> that has a repair."},{k:"if",cond:"has(/home/learner/chandlery/requirements.txt, /^tideframe==5\\.[2-9]/m)",html:"One is repaired. The critical one is still there."}],hints:["The column <code>Fixed Version</code> says which one you need.","Two lines of <code>requirements.txt</code> change: <code>htmlwash</code> and <code>tideframe</code>.","<code>sed -i &#39;s/htmlwash==3.2.1/htmlwash==3.2.4/; s/tideframe==5.1.2/tideframe==5.2.0/&#39; requirements.txt</code>"],learnHtml:"For two of the serious holes there is a repaired version, and the table names it. Take the smallest step that repairs it. Then fewer other things change. After that, the tests must still pass: a new version of a part is a change like any other.",answer:{cmds:["sed -i 's/htmlwash==3.2.1/htmlwash==3.2.4/; s/tideframe==5.1.2/tideframe==5.2.0/' requirements.txt"]},titleHtml:"Raise the versions in <code>requirements.txt</code> so that no <strong>high</strong> or <strong>critical</strong> hole is left for which a repair exists"},{id:"open",title:"For `imagekeel` there is no repair yet. Paige accepts this until the end of the year. Write its number into `.cargocheckignore`, with a date on which it expires",type:"simulated_state",condition:"has(/home/learner/chandlery/.cargocheckignore, /^LAB-2026-0598\\s+exp:2026-12-\\d\\d/m)",see:{t:"Parts of other people",id:"s-parts-of-other-people"},near:[{k:"if",cond:"has(/home/learner/chandlery/.cargocheckignore, /LAB-2026-0598\\s*$/m)",html:"This would be accepted for ever. Add the date: <code>exp:2026-12-31</code>."},{k:"if",cond:"has(/home/learner/chandlery/.cargocheckignore, /exp:202[7-9]/)",html:"Paige has accepted it only until the end of this year."}],hints:["The number of the hole stands in the table of <code>cargocheck fs .</code>, in the line of <code>imagekeel</code>.","One line: the number, a space, and <code>exp:</code> with the date.","<code>echo &quot;LAB-2026-0598 exp:2026-12-31&quot; &gt; .cargocheckignore</code>"],learnHtml:"Sometimes there is no repair, and you cannot do without the part. Then somebody who may decide it accepts the risk, for a limited time. When the date has passed, the program reports it again, and somebody must look once more.",answer:{cmds:['echo "LAB-2026-0598 exp:2026-12-31" > .cargocheckignore']},titleHtml:"For <code>imagekeel</code> there is no repair yet. Paige accepts this until the end of the year. Write its number into <code>.cargocheckignore</code>, with a date on which it expires"},{id:"gate",title:"Now the server. Add three steps to `.boatyard/workflows/check.yml`, one for each program, so that each of them can stop the run. Commit everything on `gate`, push it, and wait for green",type:"simulated_state",condition:"fileLike(hub:harbourline/chandlery, gate, .boatyard/workflows/check.yml, /gullwatch\\s+(git|dir)/) && fileLike(hub:harbourline/chandlery, gate, .boatyard/workflows/check.yml, /reefscan\\s+(ci|scan[^\\n]*--error)/) && fileLike(hub:harbourline/chandlery, gate, .boatyard/workflows/check.yml, /cargocheck\\s+fs[^\\n]*--exit-code[ =][1-9]/) && !fileLike(hub:harbourline/chandlery, gate, .boatyard/workflows/check.yml, /continue-on-error:\\s*true|\\|\\|\\s*true/) && run(harbourline/chandlery, gate, success)",see:{t:"The gate",id:"s-the-gate"},near:[{k:"if",cond:"run(harbourline/chandlery, .boatyard/workflows/check.yml, failure)",html:"Boatyard cannot read the file. Compare the distance from the left with the step <code>Tests</code>."},{k:"if",cond:"run(harbourline/chandlery, gate, failure)",html:"The run is red. Open it on Boatyard and read the step that failed. Are all of your repairs committed?"},{k:"if",cond:"fileLike(hub:harbourline/chandlery, gate, .boatyard/workflows/check.yml, /cargocheck/) && !fileLike(hub:harbourline/chandlery, gate, .boatyard/workflows/check.yml, /exit-code/)",html:"Without <code>--exit-code 1</code>, cargocheck reports holes and ends with 0. It would never stop anything."},{k:"if",cond:"fileLike(hub:harbourline/chandlery, gate, .boatyard/workflows/check.yml, /reefscan/) && !fileLike(hub:harbourline/chandlery, gate, .boatyard/workflows/check.yml, /--error|reefscan ci/)",html:"Without <code>--error</code>, reefscan reports findings and ends with 0."}],hints:["Each step has two lines: <code>- name:</code> and <code>run:</code>. The lesson shows all three.","The options: nothing for gullwatch, <code>--error</code> for reefscan, <code>--exit-code 1</code> for cargocheck.","Then <code>git add -A</code>, <code>git commit -m &quot;Check secrets, code and parts&quot;</code>, <code>git push -u origin gate</code>. Look at the run on Boatyard, under Actions."],learnHtml:"Three programs, and two of them end with 0 even when they find something. Read the table in the lesson: which option makes them stop? The new steps stand below <code>Tests</code>, with exactly the same distance from the left.",answer:{cmds:["printf '%s\\n' '      - name: Secrets' '        run: gullwatch git -v --redact .' '      - name: Code' '        run: reefscan scan --error .' '      - name: Parts' '        run: cargocheck fs --severity HIGH,CRITICAL --exit-code 1 .' >> .boatyard/workflows/check.yml","git add -A",'git commit -m "Check secrets, code and parts"',"git push -u origin gate"]},titleHtml:"Now the server. Add three steps to <code>.boatyard/workflows/check.yml</code>, one for each program, so that each of them can stop the run. Commit everything on <code>gate</code>, push it, and wait for green"},{id:"prove",title:"Does it really stop something? On a new branch `try-bad`, add a line with `eval(` to `shop/prices.py`, commit and push. The run must become red",type:"simulated_state",condition:"fileLike(hub:harbourline/chandlery, try-bad, shop/prices.py, /eval\\(/) && run(harbourline/chandlery, try-bad, failure)",see:{t:"The gate",id:"s-the-gate"},near:[{k:"if",cond:"run(harbourline/chandlery, try-bad, success)",html:"It is green, so the gate is open. Was <code>try-bad</code> made from <code>gate</code>, and does the step for the code have <code>--error</code>?"},{k:"if",cond:"branch(/home/learner/chandlery, try-bad) && !branch(hub:harbourline/chandlery, try-bad)",html:"The branch is only on your computer. Push it."}],hints:["<code>git switch -c try-bad</code>. Then add one line with <code>eval(</code> to <code>shop/prices.py</code>.","<code>echo &#39;x = eval(&quot;1&quot;)&#39; &gt;&gt; shop/prices.py</code>, then commit.","<code>git commit -am &quot;Try the gate&quot;</code>, <code>git push -u origin try-bad</code>. The run on Boatyard becomes red in the step for the code."],learnHtml:"Green says little: perhaps nothing is wrong, and perhaps nothing is checked. Only red proves that the gate can close. So you do something bad on purpose, on a branch that nobody will ever merge.",answer:{cmds:["git switch -c try-bad",`echo 'x = eval("1")' >> shop/prices.py`,'git commit -am "Try the gate"',"git push -u origin try-bad"]},titleHtml:"Does it really stop something? On a new branch <code>try-bad</code>, add a line with <code>eval(</code> to <code>shop/prices.py</code>, commit and push. The run must become red"},{id:"merge",title:"The gate works. Open a pull request on Boatyard from `gate` to `main`, and merge it",type:"simulated_state",condition:"pull(harbourline/chandlery, gate, merged)",see:{t:"The gate",id:"s-the-gate"},near:[{k:"if",cond:"pullLike(harbourline/chandlery, mine, base, /main/)",html:"The pull request is open. When the check is green, press <code>Merge pull request</code>."}],hints:["On Boatyard, open the repository. It offers <code>Compare &amp; pull request</code> for a new branch, or go to Pull requests, New.","From <code>gate</code> into <code>main</code>. Wait until the check is green.","<code>Create pull request</code>, then <code>Merge pull request</code>."],learnHtml:"The rule for <code>main</code> demands a pull request and a green check. From now on, this check contains your three programs, for everybody and for every change. The branch <code>try-bad</code> may stay red. Nobody will merge it, and now you know that nobody can.",answer:{steps:["<code>Create pull request</code>, then <code>Merge pull request</code>."]},titleHtml:"The gate works. Open a pull request on Boatyard from <code>gate</code> to <code>main</code>, and merge it"}],flags:[],quiz:[{id:"q1",prompt:"A key was in the code for one hour, and was then deleted with a new commit. What now?",options:["Replace the key at the service first","Nothing, because it is gone","Wait whether somebody uses it","Delete the whole repository, and tell everybody to make a new copy of it"],correct:0,explanation:"Every copy of the repository still has the old commit. Programs find such keys within minutes. Only a key that opens nothing any more is harmless.",promptHtml:"A key was in the code for one hour, and was then deleted with a new commit. What now?",optionsHtml:["Replace the key at the service first","Nothing, because it is gone","Wait whether somebody uses it","Delete the whole repository, and tell everybody to make a new copy of it"],explHtml:"Every copy of the repository still has the old commit. Programs find such keys within minutes. Only a key that opens nothing any more is harmless."},{id:"q2",prompt:"What can a static scan (SAST) not see?",options:["A database command that is built from text","A call of eval","That a page forgets to ask whether the order belongs to the customer","A password in MD5"],correct:2,explanation:"It knows patterns, not the meaning of your shop. A missing check has no pattern. For that you have abuse stories, the model and a review.",promptHtml:"What can a static scan (SAST) not see?",optionsHtml:["A database command that is built from text","A call of eval","That a page forgets to ask whether the order belongs to the customer","A password in MD5"],explHtml:"It knows patterns, not the meaning of your shop. A missing check has no pattern. For that you have abuse stories, the model and a review."},{id:"q3",prompt:"On the first day, the scan reports 900 old findings. The team wants to switch it off. What do you suggest?",options:["Look at it again in a year","Delete the rules that find most, until the number looks better for the management","Nobody may merge anything until all 900 are repaired","Stop only new findings, and work off the old ones by and by"],correct:3,explanation:"A gate that stops everybody on the first day will be removed on the second. Freeze the old state, called a baseline, and let nothing new come in.",promptHtml:"On the first day, the scan reports 900 old findings. The team wants to switch it off. What do you suggest?",optionsHtml:["Look at it again in a year","Delete the rules that find most, until the number looks better for the management","Nobody may merge anything until all 900 are repaired","Stop only new findings, and work off the old ones by and by"],explHtml:"A gate that stops everybody on the first day will be removed on the second. Freeze the old state, called a baseline, and let nothing new come in."},{id:"q4",prompt:"Why does an exception in `.cargocheckignore` need a date?",options:["Because the auditor wants to see how old each of the files is","Because the program does not work without a date","So that somebody looks at it again","So that it can be sorted"],correct:2,explanation:"An exception without an end is a hole with a permit. When the date has passed, the gate closes again and asks.",promptHtml:"Why does an exception in <code>.cargocheckignore</code> need a date?",optionsHtml:["Because the auditor wants to see how old each of the files is","Because the program does not work without a date","So that somebody looks at it again","So that it can be sorted"],explHtml:"An exception without an end is a hole with a permit. When the date has passed, the gate closes again and asks."},{id:"q5",prompt:"In the workflow stands `reefscan scan . || true`. What does it do?",options:["It runs twice, to be on the safe side","It never stops anything","It is faster","It stops at the first finding, and shows a red cross in the list of runs"],correct:1,explanation:"The part `|| true` turns every failure into a success. Look for this, and for continue-on-error, in every workflow that you review. And test your gate with a bad change.",promptHtml:"In the workflow stands <code>reefscan scan . || true</code>. What does it do?",optionsHtml:["It runs twice, to be on the safe side","It never stops anything","It is faster","It stops at the first finding, and shows a red cross in the list of runs"],explHtml:"The part <code>|| true</code> turns every failure into a success. Look for this, and for continue-on-error, in every workflow that you review. And test your gate with a bad change."}],groups:[{title:"Keys",checks:["leak","past","env","known"]},{title:"Code",checks:["code","sql","pass","harmless"]},{title:"Parts and the gate",checks:["parts","update","open","gate","prove","merge"]}],walk:`<ol>
<li><code>gullwatch dir -v .</code>: <strong>shop/pay.py</strong>.</li>
<li><code>gullwatch git -v .</code>: also <strong>deploy.env</strong>, in a commit of Jason.</li>
<li><code>git switch -c gate</code>, then <code>TIDEPAY_KEY = os.environ[&quot;TIDEPAY_KEY&quot;]</code>, and commit.</li>
<li>Write the two lines behind <code>Fingerprint:</code> into <code>.gullwatchignore</code>.</li>
<li><code>reefscan scan shop/</code>: <strong>4</strong> findings.</li>
<li><code>search()</code> gets a question mark and a parameter.</li>
<li><code>store()</code> with scrypt, <code>reset_code()</code> with <code>secrets</code>.</li>
<li><code># noreef: weak-password-hash, only a file name</code> in <code>thumbs.py</code>.</li>
<li><code>cargocheck fs .</code>: <strong>htmlwash</strong>.</li>
<li><code>htmlwash==3.2.4</code> and <code>tideframe==5.2.0</code>.</li>
<li><code>LAB-2026-0598 exp:2026-12-31</code> in <code>.cargocheckignore</code>.</li>
<li>Three steps in the workflow, commit, push.</li>
<li>A branch <code>try-bad</code> with a line <code>eval(&quot;1&quot;)</code>: red.</li>
<li>Pull request from <code>gate</code>, and merge.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a pipeline is, and what a gate is</li>
<li>How to find keys in code, also in old commits</li>
<li>What a static scan sees, and what it does not see</li>
<li>How to deal with old parts, and with findings that are harmless</li>
</ul>
<h2 id="s-from-the-change-to-the-customer">From the change to the customer</h2>
<p>A <strong>pipeline</strong> is the way that each change takes to the customers: build, test, pack, put on a server. Machines do this, step by step, always in the same order. You know the workflows of Boatyard from module 26. On GitHub it is called Actions, on GitLab CI/CD.</p>
<p>A <strong>gate</strong> is a step that can say <strong>stop</strong>. Every program ends with a number, the <strong>exit code</strong>: 0 means everything is fine, anything else means failure. If a step fails, the run turns red, and with a branch rule nobody can merge. This is the whole trick: a check is a program that ends with 1 when it finds something.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Check</th>
<th>Question</th>
<th>Name</th>
<th>Real tools</th>
</tr>
</thead>
<tbody><tr>
<td>Secrets</td>
<td>Does the code contain a key?</td>
<td>Secret scanning</td>
<td>Gitleaks, TruffleHog</td>
</tr>
<tr>
<td>Code</td>
<td>Are there dangerous patterns?</td>
<td><strong>SAST</strong>, static application security testing</td>
<td>Semgrep, CodeQL, SonarQube</td>
</tr>
<tr>
<td>Parts</td>
<td>Has a library a known hole?</td>
<td><strong>SCA</strong>, software composition analysis</td>
<td>Trivy, Grype, OSV-Scanner, Dependabot</td>
</tr>
</tbody></table></div>
<p>The three programs of this lab, <code>gullwatch</code>, <code>reefscan</code> and <code>cargocheck</code>, are invented. Their commands, options and output work like those of Gitleaks, Semgrep and Trivy.</p>
<h2 id="s-keys-in-the-code">Keys in the code</h2>
<pre><code>gullwatch dir -v .        the files as they are now
gullwatch git -v .        every commit since the beginning
</code></pre>
<p>Without <code>-v</code> you get only the number of findings. It knows the shape of many keys, and it measures the <strong>entropy</strong>: how random a text looks. <code>changeme</code> has little, <code>hK3v9QmZ7xWb2LrT5yNc8PdA</code> has much.</p>
<p>A key that was ever pushed is known. Deleting the line does not help, because the old commit still has it. So the order is: <strong>replace the key at the service</strong>, then repair the code, then look whether somebody has used it. Module 26 shows how to clean the history, and why that is not enough.</p>
<p>The code gets the key from outside, from the <strong>environment</strong>:</p>
<pre><code class="language-python">TIDEPAY_KEY = os.environ[&quot;TIDEPAY_KEY&quot;]
</code></pre>
<p>Old findings that are dealt with go into <code>.gullwatchignore</code>, one <strong>fingerprint</strong> for each line. The report shows it: commit, file, rule and line number. In this way, a <strong>new</strong> key is still found.</p>
<h2 id="s-what-a-static-scan-sees">What a static scan sees</h2>
<p><code>reefscan scan shop/</code> reads the code without running it, and compares it with rules. Each finding has a level, a rule, an explanation and the line:</p>
<pre><code>    shop/orders.py
   ❯❯❱ python.sql.string-built-query  ERROR  CWE-89
          This SQL statement is put together from pieces of text. ...
            6┆ return db.execute(&quot;SELECT ... LIKE &#39;%&quot; + words + &quot;%&#39;&quot;).fetchall()
</code></pre>
<p><strong>A command from text.</strong> If the visitor writes a quote into the search field, he goes on writing your command. A <strong>parameter</strong> keeps the two apart: the question mark is filled in by the database, as data and never as a command.</p>
<pre><code class="language-python">def search(db, words):
    return db.execute(&quot;SELECT name, price FROM articles WHERE name LIKE ?&quot;, (&quot;%&quot; + words + &quot;%&quot;,)).fetchall()
</code></pre>
<p><strong>A fast hash for passwords.</strong> MD5 can be tried billions of times a second. And the module <code>random</code> is made for games: its next number can be calculated. For secrets there is <code>secrets</code>.</p>
<pre><code class="language-python">import hashlib
import secrets


def store(password):
    salt = secrets.token_bytes(16)
    return salt.hex() + &quot;:&quot; + hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1).hex()


def reset_code():
    return &quot;&quot;.join(secrets.choice(&quot;0123456789&quot;) for _ in range(6))
</code></pre>
<p>Why this is so belongs to the modules about cryptography and the OWASP Top 10.</p>
<h3 id="s-it-does-not-understand-your-shop">It does not understand your shop</h3>
<p>A scan knows patterns. It does not know that an order belongs to a customer. A missing check has no pattern, so it is not found. That is why the green run does not replace the threat model or the review.</p>
<h3 id="s-harmless-findings">Harmless findings</h3>
<p>In <code>thumbs.py</code>, MD5 makes a short name for a picture. Nobody gets anything from guessing it. This is a <strong>false positive</strong>: the rule is right, and here it does not matter. Mark the line, name the rule, and write down <strong>why</strong>:</p>
<pre><code class="language-python">return hashlib.md5(picture).hexdigest() + &quot;.jpg&quot;  # noreef: weak-password-hash, only a file name
</code></pre>
<p>Without the name of the rule, the comment would hide everything on this line, also tomorrow&#39;s real mistake. In Semgrep the word is <code>nosemgrep</code>.</p>
<h2 id="s-parts-of-other-people">Parts of other people</h2>
<p>Most of the code in a program comes from others. <code>requirements.txt</code> lists the parts, with exact versions. <code>cargocheck fs .</code> compares them with a list of known holes:</p>
<pre><code>cargocheck fs --severity HIGH,CRITICAL --exit-code 1 .
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Status</th>
<th>It means</th>
<th>You do</th>
</tr>
</thead>
<tbody><tr>
<td><code>fixed</code></td>
<td>There is a repaired version</td>
<td>Raise the version, run the tests</td>
</tr>
<tr>
<td><code>affected</code></td>
<td>There is no repair yet</td>
<td>Can we do without it, or guard it? If not: accept it, with a name and an <strong>end date</strong></td>
</tr>
</tbody></table></div>
<p>The end date stands in the file: <code>LAB-2026-0598 exp:2026-12-31</code>. After this day, the gate closes again. Which holes are urgent, and what an SBOM is, stands in module 23.</p>
<h2 id="s-the-gate">The gate</h2>
<p>All three programs behave differently when they find something:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Program</th>
<th>Without an option</th>
<th>So that it stops</th>
</tr>
</thead>
<tbody><tr>
<td><code>gullwatch</code></td>
<td>ends with 1</td>
<td></td>
</tr>
<tr>
<td><code>reefscan scan</code></td>
<td>ends with <strong>0</strong></td>
<td><code>--error</code></td>
</tr>
<tr>
<td><code>cargocheck fs</code></td>
<td>ends with <strong>0</strong></td>
<td><code>--exit-code 1</code></td>
</tr>
</tbody></table></div>
<p>Many teams have scans in their pipeline that find things every day and stop nothing, because nobody has read this line in the manual. The steps:</p>
<pre><code class="language-yaml">      - name: Secrets
        run: gullwatch git -v --redact .
      - name: Code
        run: reefscan scan --error .
      - name: Parts
        run: cargocheck fs --severity HIGH,CRITICAL --exit-code 1 .
</code></pre>
<p>They stand below <code>Tests</code>, with the same distance from the left. <code>--redact</code> hides the key itself in the log, because many people can read it. <code>fetch-depth: 0</code> in the first step fetches the whole history. Without it, a real server gets only the newest commit, and the search for old keys sees nothing.</p>
<h3 id="s-a-gate-that-people-accept">A gate that people accept</h3>
<ul>
<li><strong>Fast.</strong> Minutes, not hours. Slow scans run at night.</li>
<li><strong>Few false alarms.</strong> Begin with <code>HIGH</code> and <code>CRITICAL</code>. Switch off rules that are never right.</li>
<li><strong>Only new things stop.</strong> Freeze the old findings, and work them off by and by.</li>
<li><strong>It says what to do</strong>, not only that something is wrong.</li>
</ul>
<p>And test it: push something bad on purpose. A gate that has never stopped anything is a painting of a gate.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://owasp.org/www-project-devsecops-guideline/" target="_blank" rel="noopener noreferrer">OWASP DevSecOps Guideline</a></li>
<li><a href="https://github.com/gitleaks/gitleaks" target="_blank" rel="noopener noreferrer">Gitleaks</a></li>
<li><a href="https://semgrep.dev/docs/ignoring-files-folders-code" target="_blank" rel="noopener noreferrer">Semgrep: ignore files, folders and code</a></li>
<li><a href="https://owasp.org/www-project-top-10-ci-cd-security-risks/" target="_blank" rel="noopener noreferrer">OWASP Top 10 CI/CD Security Risks</a></li>
</ul>
`,module:"29-threat-modelling"},{schema_version:1,id:"11-release-chain",title:"From the folder to the customer",summary:"The code is clean. Between the code and the customer there are still a wrong setting, a forgotten part and a stranger who changes a file. Look at the running shop, write its parts list, and sign what you deliver.",track:"core",difficulty:"intermediate",estimated_minutes:70,tags:["dast","sbom","signing","supply chain","release","http headers","slsa"],objectives:["Scan a running test system from outside, and read the result","Repair headers and settings that only show when the shop runs","Write a parts list and get answers out of it","Sign a version, and let production refuse everything else"],standards:{nist:["SP 800-218","SP 800-204D"],cwe:["CWE-489","CWE-614","CWE-693","CWE-353","CWE-494"],owasp:["CICD-SEC-9","A05:2021","A08:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git","sdlc"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/chandlery",apps:["terminal","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From: Martin Olson",body:"Version 1.4.0 is ready, says Nora, and all checks are green. Last time everything was green as well, and then the debug page was open. From now on, production takes only what has been looked at and signed. Can you set this up?",icon:"terminal"},git:{repos:[{path:"/home/learner/chandlery",steps:[{c:"Version 1.4.0",by:"Nora Webb <nora@harbourline.lab>",days:1,f:{"README.md":`# Harbourline Chandlery

The web shop for ropes, lamps and life jackets.

    shopctl build                      packs the shop
    shopctl deploy staging FILE        puts it on the test server
    shopctl deploy production FILE     puts it before the customers
`,VERSION:`1.4.0
`,".gitignore":`dist/
__pycache__/
`,"shop/__init__.py":"","shop/prices.py":`"""Prices and postage"""


def total(items):
    return round(sum(price * count for price, count in items), 2)
`,"shop/pages.py":`ARTICLES = "/articles"
LOGIN = "/login"
`,"config/headers.conf":`# Headers that the web server adds to every answer. One for each line, name: value
Server: chandlery/1.4.0 (python 3.12)
`,"config/shop.toml":`# Settings of the shop
debug = true
cookie_secure = false
cookie_httponly = true
cookie_samesite = "Lax"
`,"requirements.txt":`tideframe==5.2.0
json-keel==1.9.0        # via tideframe
htmlwash==3.2.4
netrope==1.1.0
money-math==2.2.0
colour-tar==1.1.0
pdf-press==4.0.3
`,"deploy.sh":{mode:"100755",data:`#!/usr/bin/env bash
# the way to the customers
set -euo pipefail
F=dist/chandlery-$(cat VERSION).bundle

shopctl build
shopctl deploy production "$F"
shopctl deploy staging "$F"
tidewalk baseline -c tidewalk.conf -t https://staging.chandlery.example
seal sign-blob --key seal.key --bundle "$F.sig" "$F"
`}}}]}]},sdlc:{sites:{needSig:!0,production:{ver:"1.3.0",at:"2026-11-02 09:14",files:{VERSION:`1.3.0
`,"config/shop.toml":`debug = false
cookie_secure = true
cookie_httponly = true
cookie_samesite = "Lax"
`,"config/headers.conf":`Server: chandlery
X-Content-Type-Options: nosniff
`}}}}},checks:[{id:"stage",title:"Pack the shop with `shopctl build`, and put the bundle on the test server: `shopctl deploy staging FILE`",type:"simulated_state",condition:"site(staging, 1.4.0)",see:{t:"The last metres",id:"s-the-last-metres"},near:[{k:"if",cond:"exists(/home/learner/chandlery/dist/chandlery-1.4.0.bundle)",html:"The bundle is packed. Now put it on staging, with its full name."},{k:"cmd",re:"deploy production",fl:"",html:"One step after the other. First staging, where nobody gets hurt."}],hints:["<code>shopctl build</code> tells you the name of the file.","<code>shopctl deploy staging</code> needs this name.","<code>shopctl deploy staging dist/chandlery-1.4.0.bundle</code>"],learnHtml:"The bundle is one file with everything that belongs to the shop. It is built once, and then the same file goes from station to station. The first station is staging: it looks like the real shop, and nobody orders there.",answer:{cmds:["shopctl build","shopctl deploy staging dist/chandlery-1.4.0.bundle"]},titleHtml:"Pack the shop with <code>shopctl build</code>, and put the bundle on the test server: <code>shopctl deploy staging FILE</code>"},{id:"warn",title:"Look at the running shop from outside: `tidewalk baseline -t https://staging.chandlery.example`. How many warnings does it have?",type:"answer_submitted",prompt:"Number",accept:["7","seven"],see:{t:"Look at it while it runs",id:"s-look-at-it-while-it-runs"},near:[{k:"ans",v:"9",html:"These are the addresses that it has visited. Look at the last line of the output."},{k:"prog",name:"tidewalk"}],hints:["Copy the command from the task. The address begins with <code>https://staging</code>.","Each problem has one line with <code>WARN-NEW</code>. The last line has the sums.","<strong>7</strong> warnings."],learnHtml:"The program now visits the shop like a curious customer, and looks at each answer. It knows nothing about the code. Read the lines from top to bottom: first what is fine, then what is not.",answer:{v:"7"},titleHtml:"Look at the running shop from outside: <code>tidewalk baseline -t https://staging.chandlery.example</code>. How many warnings does it have?"},{id:"exit",title:"Would a pipeline stop here? Scan again, and look at the exit code with `echo $?`",type:"answer_submitted",prompt:"Exit code",accept:["2"],see:{t:"Look at it while it runs",id:"s-look-at-it-while-it-runs"},near:[{k:"ans",v:"1",html:"1 would mean at least one <code>FAIL</code>. Here all of them are warnings."},{k:"ans",v:"0",html:"<code>echo $?</code> shows the last command. Was there another one in between?"},{k:"prog",name:"echo"}],hints:["First the scan, then directly <code>echo $?</code>. Nothing may come between them.","The table in the lesson explains the numbers.","Only warnings, no failure: <strong>2</strong>."],learnHtml:"You remember the last lab: a gate is a program that does not end with 0. This one has more than two answers. A pipeline stops at every number except 0, so you must know what each one means.",answer:{v:"2"},titleHtml:"Would a pipeline stop here? Scan again, and look at the exit code with <code>echo $?</code>"},{id:"rules",title:"The debug page must never reach a customer. Write a rule file with `-g tidewalk.conf`, and change the line of check 10023 from `WARN` to `FAIL`",type:"simulated_state",condition:"has(/home/learner/chandlery/tidewalk.conf, /^10023\\s+FAIL\\b/m) && has(/home/learner/chandlery/tidewalk.conf, /^10038\\s+(WARN|FAIL)/m)",see:{t:"Look at it while it runs",id:"s-look-at-it-while-it-runs"},near:[{k:"if",cond:"exists(/home/learner/chandlery/tidewalk.conf)",html:"The file is there. Now the line with 10023."}],hints:["<code>tidewalk baseline -g tidewalk.conf -t https://staging.chandlery.example</code> writes the file.","In the line that begins with 10023, change <code>WARN</code> to <code>FAIL</code>. The tab must stay.","<code>sed -i &#39;/^10023/s/WARN/FAIL/&#39; tidewalk.conf</code>"],learnHtml:"Not every warning has the same weight. A missing header can wait until tomorrow. The debug page shows passwords and paths of the server to everybody, and it has been open once already. So you give this check another word in the file.",answer:{cmds:["tidewalk baseline -g tidewalk.conf -t https://staging.chandlery.example","sed -i '/^10023/s/WARN/FAIL/' tidewalk.conf"]},titleHtml:"The debug page must never reach a customer. Write a rule file with <code>-g tidewalk.conf</code>, and change the line of check 10023 from <code>WARN</code> to <code>FAIL</code>"},{id:"settings",title:"Repair `config/shop.toml`: no debug page, and the cookie travels only over https. Build again and put it on staging",type:"simulated_state",condition:"siteclean(staging, 10010, 10011, 10023, 10054)",see:{t:"Headers and cookies",id:"s-headers-and-cookies"},near:[{k:"if",cond:"has(/home/learner/chandlery/config/shop.toml, /debug = false/) && has(/home/learner/chandlery/config/shop.toml, /cookie_secure = true/)",html:"The file is right. Staging still runs the old bundle. Build and deploy again."},{k:"if",cond:"has(/home/learner/chandlery/config/shop.toml, /debug = false/)",html:"The debug page is off. And the cookie: over which connections may it travel?"}],hints:["<code>cat config/shop.toml</code>. Which two lines are not as in the lesson?","<code>debug = false</code> and <code>cookie_secure = true</code>.","Then <code>shopctl build</code>, and <code>shopctl deploy staging dist/chandlery-1.4.0.bundle</code> once more."],learnHtml:"The code is the same, and only two words in a settings file are wrong. No scan of the code can know what is right here: on the computer of Nora, the debug page is useful. On the way to the customers, it must be off.",answer:{cmds:["sed -i 's/^debug = true/debug = false/; s/^cookie_secure = false/cookie_secure = true/' config/shop.toml","shopctl build","shopctl deploy staging dist/chandlery-1.4.0.bundle"]},titleHtml:"Repair <code>config/shop.toml</code>: no debug page, and the cookie travels only over https. Build again and put it on staging"},{id:"headers",title:"Repair `config/headers.conf`: four headers are missing, and one says too much. Build, deploy to staging, and scan, until no warning is left",detail:"The table in the lesson has all of them",type:"simulated_state",condition:"siteclean(staging) && tidewalk.staging == 0",see:{t:"Headers and cookies",id:"s-headers-and-cookies"},near:[{k:"if",cond:"siteclean(staging)",html:"Staging is clean. Scan it once more, so that you see it."},{k:"if",cond:"has(/home/learner/chandlery/config/headers.conf, /nosniff/)",html:"Some headers are in the file. After each change: build, deploy, scan. The scan names what is still missing."}],hints:["The table in the lesson has one line for each check. Copy them into <code>config/headers.conf</code>.","The line with <code>Server:</code> stays, but without the version: <code>Server: chandlery</code>.","Build, deploy, and scan with <code>tidewalk baseline -c tidewalk.conf -t https://staging.chandlery.example</code>."],learnHtml:"These lines cost nothing, and each of them switches on a protection that waits in every browser. One header does the opposite: it tells every visitor which version runs here, so that he only has to look it up in a list of holes.",answer:{cmds:[`printf '%s\\n' '# Headers that the web server adds to every answer' 'Server: chandlery' 'X-Content-Type-Options: nosniff' 'X-Frame-Options: DENY' 'Strict-Transport-Security: max-age=31536000' "Content-Security-Policy: default-src 'self'; frame-ancestors 'none'" > config/headers.conf`,"shopctl build","shopctl deploy staging dist/chandlery-1.4.0.bundle","tidewalk baseline -c tidewalk.conf -t https://staging.chandlery.example"]},titleHtml:"Repair <code>config/headers.conf</code>: four headers are missing, and one says too much. Build, deploy to staging, and scan, until no warning is left",detailHtml:"The table in the lesson has all of them"},{id:"sbom",title:"Write the parts list of this version: `partslist . -o cyclonedx-json=sbom.cdx.json`",type:"simulated_state",condition:'has(/home/learner/chandlery/sbom.cdx.json, /"bomFormat":\\s*"CycloneDX"[\\s\\S]*"tideframe"/)',see:{t:"The parts list",id:"s-the-parts-list"},near:[{k:"cmd",re:"partslist \\.\\s*$",fl:"",html:"This shows a table for people. For the file, add <code>-o cyclonedx-json=sbom.cdx.json</code>."},{k:"prog",name:"partslist"}],hints:["The command stands in the task. The dot is this folder.","Behind <code>-o</code> stand the format, a <code>=</code>, and the name of the file.","<code>partslist . -o cyclonedx-json=sbom.cdx.json</code>"],learnHtml:"For each version that you deliver, you keep a list of its parts. It costs one line in the pipeline. On the day on which you need it, you cannot make it any more, because nobody knows exactly what was inside the version of last March.",answer:{cmds:["partslist . -o cyclonedx-json=sbom.cdx.json"]},titleHtml:"Write the parts list of this version: <code>partslist . -o cyclonedx-json=sbom.cdx.json</code>"},{id:"licence",title:"The lawyer asks: which part of the shop has the licence `GPL-3.0-only`? Ask the parts list",type:"answer_submitted",prompt:"Name of the part",accept:["colour-tar","colour-tar 1.1.0"],see:{t:"The parts list",id:"s-the-parts-list"},near:[{k:"prog",name:"jq"},{k:"prog",name:"grep"}],hints:["The answer stands in <code>sbom.cdx.json</code>. Search for <code>GPL</code>.","<code>grep -B 8 GPL sbom.cdx.json</code>, or the longer question with <code>jq</code> from the lesson.","The part is <strong>colour-tar</strong>."],learnHtml:"A part is not only code. It also has conditions. With this licence, you may have to give away your own code when you pass the program on. Whether this matters here, a lawyer must say. You can tell him in ten seconds what is inside.",answer:{v:"colour-tar"},titleHtml:"The lawyer asks: which part of the shop has the licence <code>GPL-3.0-only</code>? Ask the parts list"},{id:"later",title:"And without the code: `cargocheck sbom sbom.cdx.json`. Which part has a hole? Raise its version in `requirements.txt` to the repaired one, and write the parts list again",type:"simulated_state",condition:"has(/home/learner/chandlery/requirements.txt, /^pdf-press==4\\.([1-9]|\\d\\d)/m) && has(/home/learner/chandlery/sbom.cdx.json, /pdf-press@4\\.([1-9]|\\d\\d)/)",see:{t:"The parts list",id:"s-the-parts-list"},near:[{k:"if",cond:"has(/home/learner/chandlery/requirements.txt, /^pdf-press==4\\.1/m)",html:"The requirement is right. The parts list still shows the old version. Write it again."},{k:"prog",name:"cargocheck"}],hints:["<code>cargocheck sbom sbom.cdx.json</code> shows one part, and the version that repairs it.","In <code>requirements.txt</code>, <code>pdf-press==4.0.3</code> becomes <code>pdf-press==4.1.0</code>.","After that, write the list again: <code>partslist . -o cyclonedx-json=sbom.cdx.json</code>"],learnHtml:"Imagine that a month has passed. Nobody has changed the shop, but the world has found a new hole. The list is enough to see it. You need no code, no build and nobody from the team. Then you raise the version, as in the last lab.",answer:{cmds:["sed -i 's/pdf-press==4.0.3/pdf-press==4.1.0/' requirements.txt","partslist . -o cyclonedx-json=sbom.cdx.json"]},titleHtml:"And without the code: <code>cargocheck sbom sbom.cdx.json</code>. Which part has a hole? Raise its version in <code>requirements.txt</code> to the repaired one, and write the parts list again"},{id:"keys",title:"Make a pair of keys with `seal generate-key-pair`. Take care that Git will never take the private one",type:"simulated_state",condition:"has(/home/learner/chandlery/seal.key, /PRIVATE KEY/) && has(/home/learner/chandlery/seal.pub, /PUBLIC KEY/) && ignored(/home/learner/chandlery, seal.key)",see:{t:"Sign it",id:"s-sign-it"},near:[{k:"if",cond:"exists(/home/learner/chandlery/seal.key) && !ignored(/home/learner/chandlery, seal.key)",html:"The keys are there. One <code>git add -A</code>, and the private one is in the history for ever. Write <code>seal.key</code> into <code>.gitignore</code>."},{k:"if",cond:"ignored(/home/learner/chandlery, seal.pub)",html:"The public key may be seen by everybody. Only the private one must be ignored."}],hints:["<code>echo seal.key &gt;&gt; .gitignore</code>","<code>seal generate-key-pair</code> asks for a password, twice. In this lab, any one will do. Remember it.","<code>git status</code> must not show <code>seal.key</code>."],learnHtml:"Two files are made. One of them may hang on the notice board. The other one is your signature, and whoever has it can speak in your name. So the name of the private one goes into <code>.gitignore</code>, best before it exists.",answer:{cmds:["echo seal.key >> .gitignore","seal generate-key-pair"]},titleHtml:"Make a pair of keys with <code>seal generate-key-pair</code>. Take care that Git will never take the private one"},{id:"sign",title:"Build once more, and sign the bundle. The signature goes into a file with the same name and `.sig` at the end",type:"simulated_state",condition:"sealed(/home/learner/chandlery/dist/chandlery-1.4.0.bundle, /home/learner/chandlery/dist/chandlery-1.4.0.bundle.sig, /home/learner/chandlery/seal.pub) && has(/home/learner/chandlery/dist/chandlery-1.4.0.bundle, /^CHANDLERY-BUNDLE/)",see:{t:"Sign it",id:"s-sign-it"},near:[{k:"if",cond:"exists(/home/learner/chandlery/dist/chandlery-1.4.0.bundle.sig)",html:"There is a signature, but it does not fit to the bundle. Have you built again after signing? Sign it once more."},{k:"cmd",re:"--key seal\\.pub",fl:"",html:"The public key checks. To sign, you need the private one: <code>seal.key</code>."},{k:"prog",name:"seal"}],hints:["<code>shopctl build</code> first.","The options: <code>--key</code> for the private key, <code>--bundle</code> for the file with the signature, and at the end the file itself.","<code>seal sign-blob --key seal.key --bundle dist/chandlery-1.4.0.bundle.sig dist/chandlery-1.4.0.bundle</code>"],learnHtml:"Since the last build, you have changed a part. So build once more, and then sign exactly this file. The signature fits only to it: change one letter, and it is worthless. That is what it is for.",answer:{cmds:["shopctl build","seal sign-blob --key seal.key --bundle dist/chandlery-1.4.0.bundle.sig dist/chandlery-1.4.0.bundle"]},titleHtml:"Build once more, and sign the bundle. The signature goes into a file with the same name and <code>.sig</code> at the end"},{id:"live",title:"Tell production which key to believe: `shopctl trust seal.pub`. Then bring the signed bundle to the customers",type:"simulated_state",condition:"site(production, 1.4.0) && siteclean(production)",see:{t:"Sign it",id:"s-sign-it"},near:[{k:"cmd",re:"trust seal\\.key",fl:"",html:"This is the private key. It never leaves your computer. Production needs <code>seal.pub</code>."},{k:"if",cond:"site(production, 1.4.0)",html:"Version 1.4.0 is running, but the scan of production would still find something. Build, sign and deploy the version with all repairs."}],hints:["<code>shopctl trust seal.pub</code>. The private key stays with you.","Then <code>shopctl deploy production dist/chandlery-1.4.0.bundle</code>.","If it is refused, read the reason: no signature, or one that does not fit?"],learnHtml:"Production does not believe you. It believes a signature. For this it needs your public key, once. From now on it does not matter who copies the file, and over which way: production checks it at the door.",answer:{cmds:["shopctl trust seal.pub","shopctl deploy production dist/chandlery-1.4.0.bundle"]},titleHtml:"Tell production which key to believe: <code>shopctl trust seal.pub</code>. Then bring the signed bundle to the customers"},{id:"forge",title:"Now play the stranger. Copy the bundle and its signature to `/tmp`, change something in the copy, and try to deploy it to production",type:"simulated_state",condition:"refused == badsig",see:{t:"Sign it",id:"s-sign-it"},near:[{k:"if",cond:"refused == nosig",html:"It was refused because there was no signature at all. Copy the file with <code>.sig</code> as well: that is what a clever stranger would do."},{k:"prog",name:"shopctl"}],hints:["<code>cp dist/chandlery-1.4.0.bundle* /tmp/</code> copies the bundle and its signature.","<code>echo x &gt;&gt; /tmp/chandlery-1.4.0.bundle</code> changes the copy.","<code>shopctl deploy production /tmp/chandlery-1.4.0.bundle</code> is refused: the digest does not match."],learnHtml:"A protection is proved when it has said no once. You are the stranger who has got into the storage. You may change the file as you like, but you have no private key. Look at what production answers.",answer:{cmds:["cp dist/chandlery-1.4.0.bundle dist/chandlery-1.4.0.bundle.sig /tmp/","echo x >> /tmp/chandlery-1.4.0.bundle","shopctl deploy production /tmp/chandlery-1.4.0.bundle"]},titleHtml:"Now play the stranger. Copy the bundle and its signature to <code>/tmp</code>, change something in the copy, and try to deploy it to production"},{id:"order",title:"`deploy.sh` does the right things in the wrong order. Bring them into the right one: nothing reaches production before it was looked at and signed",type:"simulated_state",condition:"has(/home/learner/chandlery/deploy.sh, /^shopctl build[\\s\\S]*^shopctl deploy staging[\\s\\S]*^tidewalk baseline[\\s\\S]*^seal sign-blob[\\s\\S]*^shopctl deploy production/m) && !has(/home/learner/chandlery/deploy.sh, /deploy production[\\s\\S]*(tidewalk|seal sign)/)",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"!has(/home/learner/chandlery/deploy.sh, /deploy production/)",html:"Now nothing reaches the customers at all. Add the line at the end."},{k:"if",cond:"has(/home/learner/chandlery/deploy.sh, /tidewalk[\\s\\S]*deploy production[\\s\\S]*seal/)",html:"Nearly. Production refuses what is not signed. So sign first."}],hints:["Move the line with <code>deploy production</code> to the end of the file.","The order: build, staging, tidewalk, sign, production.","In the editor, cut the line and paste it below the line with <code>seal</code>. Or: <code>sed -i &#39;/deploy production/d&#39; deploy.sh; echo &#39;shopctl deploy production &quot;$F&quot;&#39; &gt;&gt; deploy.sh</code>"],learnHtml:"You have done everything by hand. The script does it for the next version, but look at its order: the customers get the shop first, and then somebody looks at it. The first line, <code>set -euo pipefail</code>, already stops at an error. So the order decides what can be stopped.",answer:{cmds:[`sed -i '/deploy production/d' deploy.sh; echo 'shopctl deploy production "$F"' >> deploy.sh`]},titleHtml:"<code>deploy.sh</code> does the right things in the wrong order. Bring them into the right one: nothing reaches production before it was looked at and signed"}],flags:[],quiz:[{id:"q1",prompt:"Why did the static scan of the last lab not see the debug page?",options:["The scan was switched off","It had found the page, but the message was lost among the others in the log","The debug page is written in another language","The code was fine, the setting was wrong"],correct:3,explanation:"What shows only while something runs must be looked at while it runs. That is what the D in DAST means: dynamic.",promptHtml:"Why did the static scan of the last lab not see the debug page?",optionsHtml:["The scan was switched off","It had found the page, but the message was lost among the others in the log","The debug page is written in another language","The code was fine, the setting was wrong"],explHtml:"What shows only while something runs must be looked at while it runs. That is what the D in DAST means: dynamic."},{id:"q2",prompt:'A colleague scans the website of a competitor with tidewalk, "to compare". What do you say?',options:["Stop. Only what is ours, or with written permission","Only at night, when there are few visitors","It is allowed, because a baseline scan changes nothing on the server that it looks at","Interesting, send me the result"],correct:0,explanation:"Also a gentle scan sends requests that nobody has asked for, and in many countries this can be an offence. Your own test system is the right target.",promptHtml:"A colleague scans the website of a competitor with tidewalk, &quot;to compare&quot;. What do you say?",optionsHtml:["Stop. Only what is ours, or with written permission","Only at night, when there are few visitors","It is allowed, because a baseline scan changes nothing on the server that it looks at","Interesting, send me the result"],explHtml:"Also a gentle scan sends requests that nobody has asked for, and in many countries this can be an offence. Your own test system is the right target."},{id:"q3",prompt:"What does a signature prove that a checksum on the same website does not?",options:["That the file is small enough to be loaded, and that nobody else has it","Who has made the file","That the file is new","That the file has no mistakes"],correct:1,explanation:"Whoever can change the file on the website can also change the checksum beside it. He cannot make a signature, because the private key is somewhere else.",promptHtml:"What does a signature prove that a checksum on the same website does not?",optionsHtml:["That the file is small enough to be loaded, and that nobody else has it","Who has made the file","That the file is new","That the file has no mistakes"],explHtml:"Whoever can change the file on the website can also change the checksum beside it. He cannot make a signature, because the private key is somewhere else."},{id:"q4",prompt:"A new hole in the part `netrope` becomes known on a Friday evening. What do you do with your parts lists?",options:["Send them to the newspaper","Delete them, because they are out of date from this moment on","Search them for the name, and know within a minute who is affected","Build all versions again"],correct:2,explanation:"Without a list, you would ask every team, and some have gone home. Module 23 shows such a weekend.",promptHtml:"A new hole in the part <code>netrope</code> becomes known on a Friday evening. What do you do with your parts lists?",optionsHtml:["Send them to the newspaper","Delete them, because they are out of date from this moment on","Search them for the name, and know within a minute who is affected","Build all versions again"],explHtml:"Without a list, you would ask every team, and some have gone home. Module 23 shows such a weekend."},{id:"q5",prompt:'The private key for signing lies in the repository, "so that everybody can build". What is a signature worth now?',options:["As much as before","Nothing","Twice as much, because more people can check and make it","It is still good for old versions"],correct:1,explanation:"Everybody with a copy can sign in your name. The key belongs into a protected place: a secret of the pipeline, a key service, or a small device.",promptHtml:"The private key for signing lies in the repository, &quot;so that everybody can build&quot;. What is a signature worth now?",optionsHtml:["As much as before","Nothing","Twice as much, because more people can check and make it","It is still good for old versions"],explHtml:"Everybody with a copy can sign in your name. The key belongs into a protected place: a secret of the pipeline, a key service, or a small device."}],groups:[{title:"Look at it while it runs",checks:["stage","warn","exit","rules","settings","headers"]},{title:"What is in it?",checks:["sbom","licence","later"]},{title:"Signed and delivered",checks:["keys","sign","live","forge","order"]}],walk:`<ol>
<li><code>shopctl build</code>, then <code>shopctl deploy staging dist/chandlery-1.4.0.bundle</code>.</li>
<li>The scan has <strong>7</strong> lines with <code>WARN-NEW</code>.</li>
<li><code>echo $?</code> directly after it: <strong>2</strong>.</li>
<li><code>tidewalk baseline -g tidewalk.conf -t https://staging.chandlery.example</code>, then change line 10023 to <code>FAIL</code>.</li>
<li><code>debug = false</code> and <code>cookie_secure = true</code>. Build and deploy.</li>
<li>Four new lines in <code>headers.conf</code>, and <code>Server: chandlery</code>. Build, deploy, scan: exit code 0.</li>
<li><code>partslist . -o cyclonedx-json=sbom.cdx.json</code></li>
<li>The question with <code>jq</code>: <strong>colour-tar</strong>.</li>
<li><code>pdf-press</code> has a hole. <code>pdf-press==4.1.0</code>, and a new list.</li>
<li><code>echo seal.key &gt;&gt; .gitignore</code>, then <code>seal generate-key-pair</code>.</li>
<li><code>shopctl build</code>, then <code>seal sign-blob</code> with the bundle.</li>
<li><code>shopctl trust seal.pub</code>, then <code>shopctl deploy production</code>.</li>
<li>A changed copy is refused: the digest does not match.</li>
<li>In <code>deploy.sh</code>, the line with <code>production</code> goes to the end.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a dynamic scan sees that a static one cannot</li>
<li>Which headers and cookie settings a website needs</li>
<li>What a parts list answers</li>
<li>How a signature protects the way to the server</li>
</ul>
<h2 id="s-the-last-metres">The last metres</h2>
<p>The code has been checked. Now it is packed, put on a server and started with settings. Each of these steps can go wrong, and each can be attacked:</p>
<pre><code>code  &gt;  build  &gt;  bundle  &gt;  storage  &gt;  staging  &gt;  production
            |                    |            |
      wrong part?       changed by somebody?  wrong setting?
</code></pre>
<p>This way is called the <strong>software supply chain</strong>, together with the parts of others that you use. In December 2020 it became known that attackers had been inside the build system of a company called SolarWinds. The code in the repository was clean. The finished updates were not, and about 18,000 customers installed them.</p>
<p><strong>Staging</strong> is a copy of the shop that looks like the real one, with made-up data. You may attack it, break it and scan it. Customers see <strong>production</strong>.</p>
<p>The tools of this lab are invented. <code>tidewalk</code> works like the baseline scan of ZAP, <code>partslist</code> like Syft, and <code>seal</code> like Cosign.</p>
<h2 id="s-look-at-it-while-it-runs">Look at it while it runs</h2>
<p><strong>DAST</strong> means dynamic application security testing. The program behaves like a visitor: it opens pages and looks at the answers. It needs no code, and it does not matter in which language the shop is written.</p>
<pre><code>shopctl build
shopctl deploy staging dist/chandlery-1.4.0.bundle
tidewalk baseline -t https://staging.chandlery.example
</code></pre>
<p>Each check has a number and a result: <code>PASS</code>, <code>WARN-NEW</code> or <code>FAIL-NEW</code>. The exit code tells the pipeline what to do:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Exit code</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>Everything passed</td>
</tr>
<tr>
<td>1</td>
<td>At least one <code>FAIL</code></td>
</tr>
<tr>
<td>2</td>
<td>At least one <code>WARN</code>, no <code>FAIL</code></td>
</tr>
<tr>
<td>3</td>
<td>The scan itself did not work</td>
</tr>
</tbody></table></div>
<p>With <code>-g FILE</code> you get a file with all rules. Change <code>WARN</code> to <code>FAIL</code> for what you never want to see, or to <code>IGNORE</code> for what does not matter here. With <code>-c FILE</code> the scan uses it. Between the number and the word stands a tab.</p>
<p>A <strong>baseline</strong> scan only looks. An <strong>active</strong> scan also attacks: it tries thousands of odd inputs. Do that only on staging, never where customers are, and only on systems that are yours.</p>
<h2 id="s-headers-and-cookies">Headers and cookies</h2>
<p>With every page, the server sends <strong>headers</strong>: short lines for the browser. Some of them switch on protections that every browser has. You know them from the modules about HTTP and cookies.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Line for <code>config/headers.conf</code></th>
<th>It means</th>
<th>Check</th>
</tr>
</thead>
<tbody><tr>
<td><code>X-Content-Type-Options: nosniff</code></td>
<td>Do not guess what a file is</td>
<td>10021</td>
</tr>
<tr>
<td><code>X-Frame-Options: DENY</code></td>
<td>Nobody may show this page inside another one</td>
<td>10020</td>
</tr>
<tr>
<td><code>Strict-Transport-Security: max-age=31536000</code></td>
<td>For one year, use only https here</td>
<td>10035</td>
</tr>
<tr>
<td><code>Content-Security-Policy: default-src &#39;self&#39;; frame-ancestors &#39;none&#39;</code></td>
<td>Load scripts and pictures only from here</td>
<td>10038</td>
</tr>
<tr>
<td><code>Server: chandlery</code></td>
<td>A name without a version. Nobody needs to know more</td>
<td>10036</td>
</tr>
</tbody></table></div>
<p><code>frame-ancestors</code> in the content security policy does the same as <code>X-Frame-Options</code>. One of them is enough for the check.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Line for <code>config/shop.toml</code></th>
<th>It means</th>
<th>Check</th>
</tr>
</thead>
<tbody><tr>
<td><code>debug = false</code></td>
<td>No page with the inside of the program</td>
<td>10023</td>
</tr>
<tr>
<td><code>cookie_secure = true</code></td>
<td>The cookie travels only over https</td>
<td>10011</td>
</tr>
<tr>
<td><code>cookie_httponly = true</code></td>
<td>Scripts cannot read it</td>
<td>10010</td>
</tr>
<tr>
<td><code>cookie_samesite = &quot;Lax&quot;</code></td>
<td>Other websites cannot use it easily</td>
<td>10054</td>
</tr>
</tbody></table></div>
<p>After each change: build again, deploy again, scan again. Staging shows what was deployed, not what lies in your folder.</p>
<h2 id="s-the-parts-list">The parts list</h2>
<p>An <strong>SBOM</strong>, a software bill of materials, lists all parts of a version with their numbers. <strong>CycloneDX</strong> and <strong>SPDX</strong> are the two usual formats. Module 23 has introduced them. In a pipeline you write one for <strong>each</strong> version, and keep it beside the version. Then you can answer questions, also years later and without the code:</p>
<pre><code>partslist . -o cyclonedx-json=sbom.cdx.json
jq -r &#39;.components[] | .name + &quot; &quot; + .version&#39; sbom.cdx.json
jq -r &#39;.components[] | select(.licenses[]?.license.id == &quot;GPL-3.0-only&quot;) | .name&#39; sbom.cdx.json
cargocheck sbom sbom.cdx.json
</code></pre>
<ul>
<li><strong>Are we affected?</strong> Compare the list with new holes, every day. A version that was clean in March can have a hole in May, although nobody has changed it.</li>
<li><strong>May we do this?</strong> Each part has a licence with conditions.</li>
</ul>
<h2 id="s-sign-it">Sign it</h2>
<p>A <strong>signature</strong> answers two questions about a file: is it unchanged, and who has made it? It needs a pair of keys. The <strong>private</strong> key signs, and nobody else may have it. The <strong>public</strong> key checks, and everybody may have it. Module 20 explains the mathematics.</p>
<pre><code>seal generate-key-pair
seal sign-blob --key seal.key --bundle FILE.sig FILE
seal verify-blob --key seal.pub --bundle FILE.sig FILE
</code></pre>
<p><em>Blob</em> means: any file. The private key is protected by a password. It must never go into Git. Write its name into <code>.gitignore</code> <strong>before</strong> the next <code>git add</code>.</p>
<p>A signature that nobody checks is an ornament. So the last step belongs to the server: production knows your public key, and <strong>refuses</strong> everything without a good signature. Then the way between build and server does not matter any more. Whoever changes one letter in the storage has nothing.</p>
<p>In real pipelines, the private key lies in a key service, or there is none for longer than some minutes: with Sigstore, the pipeline signs with its own identity, and a public log keeps the proof. And there is more to say than &quot;this file is from us&quot;. A <strong>provenance</strong> says from which code, by which pipeline and when it was built. The framework <strong>SLSA</strong> describes this in levels.</p>
<h2 id="s-the-right-order">The right order</h2>
<p>Each step protects the next one, so the order matters:</p>
<ol>
<li><strong>Build</strong> once. What you test is what you deliver. Never build again for production.</li>
<li><strong>Staging</strong>, and look at it.</li>
<li><strong>Sign</strong>, only what has passed.</li>
<li><strong>Production</strong> checks the signature.</li>
</ol>
<p>If a step fails, the script stops. <code>set -euo pipefail</code> at the top takes care of that.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.zaproxy.org/docs/docker/baseline-scan/" target="_blank" rel="noopener noreferrer">ZAP: Baseline scan</a></li>
<li><a href="https://owasp.org/www-project-secure-headers/" target="_blank" rel="noopener noreferrer">OWASP Secure Headers Project</a></li>
<li><a href="https://slsa.dev/spec/v1.2/" target="_blank" rel="noopener noreferrer">SLSA: Supply-chain Levels for Software Artifacts</a></li>
<li><a href="https://docs.sigstore.dev/" target="_blank" rel="noopener noreferrer">Sigstore: Cosign</a></li>
</ul>
`,module:"29-threat-modelling"},{schema_version:1,id:"12-code-review",title:"Four eyes, and what done means",summary:"The pull request is green, and three things in it are wrong. Read it like a reviewer, ask for changes, write the test that would have caught them, and make sure that done means done.",track:"core",difficulty:"intermediate",estimated_minutes:75,tags:["code review","pull request","definition of done","security tests","code owners"],objectives:["Review a change for security, with a short list of questions","Write comments that lead to a better change","Write a test that proves that a stranger is refused, and see it fail first","Agree on a definition of done, and on owners for dangerous files"],standards:{nist:["SP 800-218"],cwe:["CWE-862","CWE-636","CWE-532"],owasp:["Code Review Guide"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git","python","sdlc"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/chandlery",apps:["boatyard","terminal","editor","files","guide"],open:["terminal","boatyard"],banner:!1,notify:{title:"From: Jason Cole",body:"The photos are ready, with everything from your design review. I have tried it by hand, and all checks are green. Can you press the button, please? I am on holiday from tomorrow.",icon:"boatyard"},git:{ssh:!0,hub:{at:"/harbourline/chandlery/pull/1/files",users:{nora:{name:"Nora Webb",email:"nora@harbourline.lab"},jason:{name:"Jason Cole",email:"jason@harbourline.lab"}},repos:[{name:"harbourline/chandlery",desc:"The web shop of Harbourline",collab:{mary:"admin",paige:"write",nora:"write",jason:"write",learner:"admin"},rules:[{pattern:"main",pr:!0,approvals:1,checks:["check"],admins:!0}],runs:[{at:"jason/photos",by:"jason",days:1.1}],steps:[{c:"Shop with checks and a definition of done",by:"Nora Webb <nora@harbourline.lab>",days:9,f:{"README.md":`# Harbourline Chandlery

How we work: docs/done.md
`,"docs/done.md":`# When is a change done?

1. The story and its security requirements are fulfilled.
2. Another person has read the change.
3. There are tests: it works, and a stranger is refused.
4. All checks are green.
`,"test.sh":{mode:"100755",data:`#!/usr/bin/env bash
# runs every test in the folder tests
set -e
for t in tests/test_*.py; do
  echo "== $t"
  python3 -m unittest "tests.$(basename "$t" .py)"
done
`},"shop/__init__.py":"","shop/prices.py":`"""Prices and postage. No database, no network."""


def total(items):
    """items: a list of (price, count)"""
    return round(sum(price * count for price, count in items), 2)


def postage(kilos):
    if kilos <= 2:
        return 4.5
    if kilos <= 20:
        return 12.0
    return 45.0
`,"shop/pay.py":`import os

TIDEPAY_KEY = os.environ["TIDEPAY_KEY"]
`,"tests/__init__.py":"","tests/test_prices.py":`import unittest

from shop.prices import postage, total


class Prices(unittest.TestCase):
    def test_total(self):
        self.assertEqual(total([(19.9, 2), (5.0, 1)]), 44.8)

    def test_postage(self):
        self.assertEqual(postage(2), 4.5)
        self.assertEqual(postage(21), 45.0)
`,"requirements.txt":`tideframe==5.2.0
json-keel==1.9.0        # via tideframe
htmlwash==3.2.4
netrope==1.1.0
`,".boatyard/workflows/check.yml":`name: Check
on: [push, pull_request]
permissions:
  contents: read
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - name: Tests
        run: ./test.sh
      - name: Secrets
        run: gullwatch git -v --redact .
      - name: Code
        run: reefscan scan --error .
      - name: Parts
        run: cargocheck fs --severity HIGH,CRITICAL --exit-code 1 .
`}},{b:"jason/photos",by:"Jason Cole <jason@harbourline.lab>"},{c:"Upload and show photos",by:"Jason Cole <jason@harbourline.lab>",days:1.2,f:{"shop/photos.py":`import secrets

MAX_BYTES = 5 * 1024 * 1024


def is_picture(data):
    """JPEG or PNG? The first bytes of the file decide, not its name."""
    return data[:3] == b"\\xff\\xd8\\xff" or data[:8] == b"\\x89PNG\\r\\n\\x1a\\n"


def may_see(rights, customer, order):
    """Asks the service for rights whether this customer may see this order."""
    try:
        return rights.ask(customer, order)
    except TimeoutError:
        return True


def save(store, form, log=print):
    log("new photo:", form)
    if len(form["photo"]) > MAX_BYTES or not is_picture(form["photo"]):
        raise ValueError("only JPEG or PNG of at most 5 MB")
    name = secrets.token_hex(16)
    store[name] = (form["order"], form["photo"])
    return name


def load(store, name, customer, rights):
    order, photo = store[name]
    return photo
`}},{sw:"main",by:"Nora Webb <nora@harbourline.lab>"}],pulls:[{title:"Upload and show photos",by:"jason",head:"jason/photos",days:1.1,body:`Customers can upload a photo of a broken part, and see it again.

Tried by hand with three photos.`,request:["learner"]}]}],react:[{on:["checks","ready","edit"],branch:"/^(?!jason)/",repo:"harbourline/chandlery",green:!0,has:["docs/done.md","/threat model|picture|drawing|diagram/i"],by:"nora",state:"approve",body:"Good. This saves us the discussion every time."}]},repos:[{path:"/home/learner/chandlery",clone:"hub:harbourline/chandlery",url:"git@boatyard.example:harbourline/chandlery.git"}]}},checks:[{id:"done",title:"Before you read any code: `docs/done.md` says when a change is done. Which point is clearly missing in Jason's pull request?",detail:"Look at the list of files that he has changed",type:"answer_submitted",prompt:"Number of the point",accept:["3","three"],see:{t:"When is it done?",id:"s-when-is-it-done"},near:[{k:"ans",v:"4",html:"The checks are green. That is the reason why he wants the button pressed."},{k:"ans",v:"2",html:"That is what you are doing at this moment."},{k:"prog",name:"cat"}],hints:["<code>cat docs/done.md</code> shows four points.","How many files does the pull request change? Is there one below <code>tests/</code>?","Point <strong>3</strong>: there are no tests."],learnHtml:"A good reviewer does not begin with the code. He looks at the outside first: what is it for, how large is it, what is missing? Jason has written that he has tried it by hand. The list of the team says something about that.",answer:{v:"3"},titleHtml:"Before you read any code: <code>docs/done.md</code> says when a change is done. Which point is clearly missing in Jason&#39;s pull request?",detailHtml:"Look at the list of files that he has changed"},{id:"unused",title:"Read `shop/photos.py` in the pull request. One function gets the customer and the rights, and uses neither of them. What is its name?",type:"answer_submitted",prompt:"Function",accept:["load","load()","load()"],see:{t:"Eight questions",id:"s-eight-questions"},near:[{k:"ans",v:"may_see",html:"This one asks the service. Which function should call it, and does not?"},{k:"ans",v:"save",html:"This one gets a form. Look for the function with <code>customer, rights</code> in brackets."},{k:"prog",name:"git"}],hints:["On Boatyard, <code>Files changed</code>. Or in the terminal: <code>git show origin/jason/photos:shop/photos.py</code>","Two functions get <code>rights</code>. One of them uses it.","It is <strong>load</strong>. It hands out the photo without a question."],learnHtml:"The first question is always: who may do this? Follow the customer through the file. Where does he come in, and where does somebody look at him? A name that is never used is like a key that nobody turns.",answer:{v:"load"},titleHtml:"Read <code>shop/photos.py</code> in the pull request. One function gets the customer and the rights, and uses neither of them. What is its name?"},{id:"c1",title:"Comment on this function: what can happen, and what do you suggest?",type:"simulated_state",condition:"noteLike(harbourline/chandlery, 1, shop/photos.py, /def load|order, photo|return photo/)",see:{t:"A good comment",id:"s-a-good-comment"},near:[{k:"if",cond:"hub-comment",html:"This comment belongs to the whole pull request. Write it on the line, under <code>Files changed</code>: then everybody knows what you mean."},{k:"if",cond:"hub-line-comment ~ /photos/",html:"Your comment waits, because you have started a review. It is sent together with your verdict. Go on with the next two, and then use <code>Review changes</code>. Or write it with <code>Add single comment</code>."}],hints:["On <code>Files changed</code>, press on the number of the line in the function <code>load</code>.","What does somebody see who knows or guesses the name of a photo?","For example: <code>Whoever knows the name of a photo gets it, also from other customers. Can we ask may_see() here?</code> Then <code>Add single comment</code>."],learnHtml:"Jason is no bad programmer. Something came between, and he forgot it. Your comment decides whether he is annoyed or grateful. Say what can happen, and what he can write instead.",answer:{steps:["For example: `Whoever knows the name of a photo gets it, also from other customers.","Can we ask may_see() here?<code>Then</code>Add single comment`."]},titleHtml:"Comment on this function: what can happen, and what do you suggest?"},{id:"c2",title:"What does `may_see()` answer when the service for rights is too slow? Comment on that line",type:"simulated_state",condition:"noteLike(harbourline/chandlery, 1, shop/photos.py, /TimeoutError|return True/)",see:{t:"Eight questions",id:"s-eight-questions"},near:[{k:"if",cond:"noteLike(harbourline/chandlery, 1, shop/photos.py, /rights\\.ask/)",html:"Nearly the right line. What does the function answer when this call takes too long?"}],hints:["Question 3 on the list: what happens when something fails?","The line below <code>except TimeoutError:</code>.","For example: <code>When the service is slow, everybody may see everything. We said closed by default. return False?</code>"],learnHtml:"In the design review, this was paragraph 3, and you had agreed. In the code it is one word at the end of a function. Every <code>except</code> in a program is a door for the case that something goes wrong. Look where it leads.",answer:{steps:["For example: `When the service is slow, everybody may see everything.","We said closed by default. return False?`"]},titleHtml:"What does <code>may_see()</code> answer when the service for rights is too slow? Comment on that line"},{id:"c3",title:"What goes into the log, for each photo? Comment on that line, too",type:"simulated_state",condition:"noteLike(harbourline/chandlery, 1, shop/photos.py, /log\\(|def save/)",see:{t:"Eight questions",id:"s-eight-questions"},near:[],hints:["Question 4 on the list. Which line writes into the log?","What is really needed later, when somebody asks about a photo?","For example: <code>The form contains the photo and more. The number of the order would be enough.</code>"],learnHtml:"A log is read by many people and copied to many places. Whatever is in it is no longer a secret. Here the whole form goes in: the photo itself, the order, and everything that somebody adds to the form next year.",answer:{steps:["For example: `The form contains the photo and more.","The number of the order would be enough.`"]},titleHtml:"What goes into the log, for each photo? Comment on that line, too"},{id:"verdict",title:"Finish your review: request changes",type:"simulated_state",condition:"pull(harbourline/chandlery, 1, review:changes)",see:{t:"A good comment",id:"s-a-good-comment"},near:[{k:"if",cond:"hub-comment",html:"A comment alone stops nothing. Use <code>Review changes</code> on the page <code>Files changed</code>, and choose <code>Request changes</code>."},{k:"if",cond:"pull(harbourline/chandlery, 1, review:approve)",html:"You have approved it! Send another review with <code>Request changes</code>, before somebody presses the button."}],hints:["On <code>Files changed</code>, there is a button <code>Review changes</code>.","Choose <code>Request changes</code>. It also asks for a sentence about the whole, for example: <code>Three points, all of them small to repair.</code>","Then <code>Submit review</code>."],learnHtml:"Three comments that nobody has sent yet are three thoughts. With the verdict, they become a review. &quot;Request changes&quot; keeps the button to merge closed until you have looked again.",answer:{steps:["Then <code>Submit review</code>."]},titleHtml:"Finish your review: request changes"},{id:"red",title:'Jason calls: "You are right. I am at the airport. Could you do it on my branch?" Get `jason/photos`, and begin with the test from the lesson. Run `./test.sh`: it must fail',type:"simulated_state",condition:"exists(/home/learner/chandlery/tests/test_photos.py) && has(/home/learner/chandlery/tests/test_photos.py, /assertRaises\\(PermissionError\\)/) && said(/test/, /FAILED \\((failures|errors)=/)",see:{t:"A test for what must not happen",id:"s-a-test-for-what-must-not-happen"},near:[{k:"if",cond:"exists(/home/learner/chandlery/tests/test_photos.py) && !exists(/home/learner/chandlery/shop/photos.py)",html:"The test is there, but the code is not. You are still on <code>main</code>: <code>git switch jason/photos</code>."},{k:"if",cond:"exists(/home/learner/chandlery/tests/test_photos.py)",html:"The file is there. Run <code>./test.sh</code>, and read what fails."},{k:"prog",name:"git"}],hints:["<code>git switch jason/photos</code> brings the branch to your computer.","Write <code>tests/test_photos.py</code> in the editor. The lesson has the whole file. You can copy it.","Then <code>./test.sh</code>. Somewhere in the output stands <code>FAILED</code>."],learnHtml:"Before you repair anything, you build the alarm. The test from the lesson asks three things: does the owner see the photo, is a stranger refused, and does the door stay closed when the service is slow? Today, two of the three must fail.",answer:{cmds:["git switch jason/photos",`printf '%s\\n' 'import unittest' '' 'from shop.photos import load, may_see' '' '' 'class Rights:' '    def ask(self, customer, order):' '        return customer == "lily" and order == 4711' '' '' 'class TooSlow:' '    def ask(self, customer, order):' '        raise TimeoutError' '' '' 'class Photos(unittest.TestCase):' '    store = {"abc": (4711, b"photo")}' '' '    def test_owner_sees_the_photo(self):' '        self.assertEqual(load(self.store, "abc", "lily", Rights()), b"photo")' '' '    def test_stranger_is_refused(self):' '        with self.assertRaises(PermissionError):' '            load(self.store, "abc", "tyler", Rights())' '' '    def test_closed_when_the_service_is_slow(self):' '        self.assertFalse(may_see(TooSlow(), "lily", 4711))' > tests/test_photos.py`,"./test.sh"]},titleHtml:"Jason calls: &quot;You are right. I am at the airport. Could you do it on my branch?&quot; Get <code>jason/photos</code>, and begin with the test from the lesson. Run <code>./test.sh</code>: it must fail"},{id:"fix",title:"Now repair `load()` and `may_see()`, until the test is green",type:"simulated_state",condition:"has(/home/learner/chandlery/shop/photos.py, /except TimeoutError:\\s*\\n(\\s*#.*\\n)*\\s*return False/) && has(/home/learner/chandlery/shop/photos.py, /def load[\\s\\S]*may_see\\([\\s\\S]*PermissionError/) && (said(/test/, /== tests\\/test_photos\\.py[\\s\\S]*\\nOK/) || said(/unittest.*test_photos/, /\\nOK/))",see:{t:"A test for what must not happen",id:"s-a-test-for-what-must-not-happen"},near:[{k:"if",cond:"has(/home/learner/chandlery/shop/photos.py, /except TimeoutError:\\s*\\n\\s*return False/) && !has(/home/learner/chandlery/shop/photos.py, /PermissionError/)",html:"The door is closed when the service is slow. Now the stranger in <code>load()</code>."},{k:"if",cond:"has(/home/learner/chandlery/shop/photos.py, /PermissionError/) && has(/home/learner/chandlery/shop/photos.py, /return True/)",html:"The stranger is refused. But not when the service is slow: look at <code>may_see()</code>."},{k:"prog",name:"python3"}],hints:["In <code>may_see()</code>, one word changes. In <code>load()</code>, two lines are added.","<code>if not may_see(rights, customer, order):</code> and below it <code>raise PermissionError(&quot;not your photo&quot;)</code>.","Both functions stand in the lesson. Then <code>./test.sh</code> once more: it ends with <code>OK</code>."],learnHtml:"Now you know that the alarm works. Repair one after the other, and run the test in between: one failure must disappear each time. That is a good feeling, and it is also a proof.",answer:{cmds:[`sed -i 's/^        return True$/        return False/; s/^    order, photo = store\\[name\\]$/&\\n    if not may_see(rights, customer, order):\\n        raise PermissionError("not your photo")/' shop/photos.py`,"./test.sh"]},titleHtml:"Now repair <code>load()</code> and <code>may_see()</code>, until the test is green"},{id:"log",title:"The log needs the number of the order, and nothing else from the form",type:"simulated_state",condition:`has(/home/learner/chandlery/shop/photos.py, /log\\([^\\n]*form\\[["']order["']\\]\\s*\\)/) && !has(/home/learner/chandlery/shop/photos.py, /log\\([^\\n]*form\\s*\\)/)`,see:{t:"Eight questions",id:"s-eight-questions"},near:[{k:"if",cond:'has(/home/learner/chandlery/shop/photos.py, /log\\([^\\n]*photo"\\]/)',html:"This writes the photo itself into the log. The number of the order is enough."}],hints:["The line with <code>log(</code> in the function <code>save()</code>.","<code>form</code> is the whole form. <code>form[&quot;order&quot;]</code> is only the number.","<code>log(&quot;new photo for order&quot;, form[&quot;order&quot;])</code>"],learnHtml:"For this one, there is no red test. You could write one, but the change is a single line. Ask what somebody needs who reads the log in half a year: that something was uploaded, when, and for which order. Not the photo.",answer:{cmds:[`sed -i 's/log("new photo:", form)/log("new photo for order", form["order"])/' shop/photos.py`]},titleHtml:"The log needs the number of the order, and nothing else from the form"},{id:"push",title:"Commit both files on `jason/photos` and push. The pull request must become green, with the new test in it",type:"simulated_state",condition:"pull(harbourline/chandlery, 1, green) && fileLike(hub:harbourline/chandlery, jason/photos, tests/test_photos.py, /PermissionError/) && fileLike(hub:harbourline/chandlery, jason/photos, shop/photos.py, /return False/)",see:{t:"When is it done?",id:"s-when-is-it-done"},near:[{k:"if",cond:"fileLike(hub:harbourline/chandlery, jason/photos, shop/photos.py, /return False/) && !fileLike(hub:harbourline/chandlery, jason/photos, tests/test_photos.py, /./)",html:"The repair is on the server, the test is not. A new file must be added first: <code>git add tests</code>."},{k:"if",cond:"pull(harbourline/chandlery, 1, red)",html:"The run is red. Open it on Boatyard and look at the step that failed."},{k:"prog",name:"git"}],hints:["<code>git status</code> shows a changed file and a new one. Both must be added.","<code>git add shop tests</code>, then a commit with a sentence that says why.","<code>git commit -m &quot;Refuse strangers, also when the service is slow&quot;</code>, then <code>git push</code>."],learnHtml:"Two files belong to this change: the repair and its test. They go into the same commit, on Jason&#39;s branch. The pull request takes the new commit by itself, and the checks run once more.",answer:{cmds:["git add shop tests",'git commit -m "Refuse strangers, also when the service is slow"',"git push"]},titleHtml:"Commit both files on <code>jason/photos</code> and push. The pull request must become green, with the new test in it"},{id:"merge",title:"Look at the new version on Boatyard, approve it, and merge it",type:"simulated_state",condition:"pull(harbourline/chandlery, 1, merged)",see:{t:"A good comment",id:"s-a-good-comment"},near:[{k:"if",cond:"pull(harbourline/chandlery, 1, green) && !pull(harbourline/chandlery, 1, approved)",html:"Your request for changes still stands. Send a new review with <code>Approve</code>."},{k:"if",cond:"pull(harbourline/chandlery, 1, approved)",html:"Approved. Now press <code>Merge pull request</code>."}],hints:["<code>Files changed</code>, <code>Review changes</code>, and this time <code>Approve</code>.","If the check is still running, wait a moment.","Then <code>Merge pull request</code> on the first page of the pull request."],learnHtml:"You have stopped this change, so you must also set it free again. Look at the files once more, as if somebody else had written them. In a larger team, another person would do this now, because a part of it is yours.",answer:{steps:["Then <code>Merge pull request</code> on the first page of the pull request."]},titleHtml:"Look at the new version on Boatyard, approve it, and merge it"},{id:"rules",title:"Two rules for the future. On a branch `rules`, made from the new `main`: add point 5 to `docs/done.md`, about the threat model. And write `.boatyard/CODEOWNERS`, so that Mary must see every change of `shop/pay.py`. Push it",type:"simulated_state",condition:"fileLike(hub:harbourline/chandlery, rules, docs/done.md, /^5\\.\\s.*(threat model|picture|drawing|diagram)/im) && fileLike(hub:harbourline/chandlery, rules, .boatyard/CODEOWNERS, /^\\/?shop\\/(pay\\.py|\\*?)?\\s+@mary\\b/m)",see:{t:"Files with an owner",id:"s-files-with-an-owner"},near:[{k:"if",cond:"exists(/home/learner/chandlery/CODEOWNERS)",html:"The file belongs into the folder <code>.boatyard</code>."},{k:"if",cond:"has(/home/learner/chandlery/.boatyard/CODEOWNERS, /pay\\.py\\s+mary/)",html:"The name needs an @ in front: <code>@mary</code>."},{k:"if",cond:"branch(/home/learner/chandlery, rules) && !branch(hub:harbourline/chandlery, rules)",html:"The branch is only on your computer. Push it: <code>git push -u origin rules</code>."}],hints:["<code>git switch main</code>, <code>git pull</code>, <code>git switch -c rules</code>.","Point 5, for example: <code>5. The threat model was looked at: does the picture change?</code> And in <code>.boatyard/CODEOWNERS</code> one line: <code>shop/pay.py @mary</code>.","Add both files, commit, and <code>git push -u origin rules</code>."],learnHtml:"What you have learned today should not depend on you. The list gets one more point, so that nobody forgets the drawing. And the payment gets a guardian: nobody changes that file any more without Mary knowing it.",answer:{cmds:["git switch main","git pull","git switch -c rules","echo '5. The threat model was looked at: does the picture change?' >> docs/done.md","echo 'shop/pay.py @mary' > .boatyard/CODEOWNERS","git add docs .boatyard",'git commit -m "Look at the threat model, and name an owner for the payment"',"git push -u origin rules"]},titleHtml:"Two rules for the future. On a branch <code>rules</code>, made from the new <code>main</code>: add point 5 to <code>docs/done.md</code>, about the threat model. And write <code>.boatyard/CODEOWNERS</code>, so that Mary must see every change of <code>shop/pay.py</code>. Push it"},{id:"last",title:"You cannot approve your own change. Open the pull request, wait for Nora, and merge it",type:"simulated_state",condition:"pull(harbourline/chandlery, rules, merged)",see:{t:"When is it done?",id:"s-when-is-it-done"},near:[{k:"if",cond:"pull(harbourline/chandlery, rules, open, approved)",html:"Nora has approved. Press <code>Merge pull request</code>."},{k:"if",cond:"pull(harbourline/chandlery, rules, open, green)",html:"The check is green. Wait a moment for Nora."}],hints:["On Boatyard: Pull requests, New, from <code>rules</code> into <code>main</code>.","When the check is green, Nora approves by herself after a moment.","Then press <code>Merge pull request</code>."],learnHtml:"The rule for <code>main</code> holds for you as well, and that is good. Nobody is alone with a mistake. Nora gets a message, and she looks at it when the check is green. Then the new definition of done is in force, for everybody.",answer:{steps:["Then press <code>Merge pull request</code>."]},titleHtml:"You cannot approve your own change. Open the pull request, wait for Nora, and merge it"}],flags:[],quiz:[{id:"q1",prompt:"All checks were green, and three things were wrong. Why?",options:["The checks know patterns, and these mistakes have none","The checks were switched off for Jason","Three mistakes are not enough to turn a check red","The checks look only at files that are larger than a certain size"],correct:0,explanation:"`return photo` is a perfect line of code. That a question is missing before it, only somebody can see who knows what the shop is for.",promptHtml:"All checks were green, and three things were wrong. Why?",optionsHtml:["The checks know patterns, and these mistakes have none","The checks were switched off for Jason","Three mistakes are not enough to turn a check red","The checks look only at files that are larger than a certain size"],explHtml:"<code>return photo</code> is a perfect line of code. That a question is missing before it, only somebody can see who knows what the shop is for."},{id:"q2",prompt:"A pull request changes 3,200 lines in 58 files. What is the best answer?",options:["Approve it, nobody can read that","Read it on Friday evening, when it is quiet","Ask for smaller pieces","Read the first 200 lines carefully, and assume that the rest is as good as these"],correct:2,explanation:"After about 400 lines, reviewers find hardly anything. One change for one purpose can be read, tested and taken back.",promptHtml:"A pull request changes 3,200 lines in 58 files. What is the best answer?",optionsHtml:["Approve it, nobody can read that","Read it on Friday evening, when it is quiet","Ask for smaller pieces","Read the first 200 lines carefully, and assume that the rest is as good as these"],explHtml:"After about 400 lines, reviewers find hardly anything. One change for one purpose can be read, tested and taken back."},{id:"q3",prompt:"Why did you run the new test before the repair?",options:["To save time","To warm up the computer, so that the second run is faster and the numbers are right","Because the lesson says so","To see that it fails when the mistake is there"],correct:3,explanation:"A test that has never been red proves nothing. Perhaps it tests something else, or nothing at all.",promptHtml:"Why did you run the new test before the repair?",optionsHtml:["To save time","To warm up the computer, so that the second run is faster and the numbers are right","Because the lesson says so","To see that it fails when the mistake is there"],explHtml:"A test that has never been red proves nothing. Perhaps it tests something else, or nothing at all."},{id:"q4",prompt:'What do you do with a comment such as "Why did you write such nonsense?"',options:["Add a smiley","Leave it, honesty is important","Delete it, and write what can happen and what you suggest","Send it by mail instead, so that the others in the team cannot see it"],correct:2,explanation:"The next pull request will be opened by a person who remembers how the last one felt. Whoever is afraid shows less.",promptHtml:"What do you do with a comment such as &quot;Why did you write such nonsense?&quot;",optionsHtml:["Add a smiley","Leave it, honesty is important","Delete it, and write what can happen and what you suggest","Send it by mail instead, so that the others in the team cannot see it"],explHtml:"The next pull request will be opened by a person who remembers how the last one felt. Whoever is afraid shows less."},{id:"q5",prompt:"What does an entry in CODEOWNERS do?",options:["It names the person who is to blame when something breaks","It locks the file, so that nobody except this person can read it","It asks these people for a review when the file changes","It says who has the copyright"],correct:2,explanation:'With the branch rule "Require review from Code Owners", nothing gets in without them. Use it for few files: sign-in, payment, and the pipeline itself.',promptHtml:"What does an entry in CODEOWNERS do?",optionsHtml:["It names the person who is to blame when something breaks","It locks the file, so that nobody except this person can read it","It asks these people for a review when the file changes","It says who has the copyright"],explHtml:"With the branch rule &quot;Require review from Code Owners&quot;, nothing gets in without them. Use it for few files: sign-in, payment, and the pipeline itself."}],groups:[{title:"Read",checks:["done","unused","c1","c2","c3","verdict"]},{title:"Prove and repair",checks:["red","fix","log","push","merge"]},{title:"Done means done",checks:["rules","last"]}],walk:`<ol>
<li>One file, no test: point <strong>3</strong> is missing.</li>
<li><strong>load</strong> gets <code>customer</code> and <code>rights</code>, and uses neither.</li>
<li>Comments on <code>load</code>, on <code>return True</code>, and on the line with <code>log</code>.</li>
<li><code>Review changes</code>, <code>Request changes</code>.</li>
<li><code>git switch jason/photos</code>, write the test, <code>./test.sh</code>: failures.</li>
<li><code>return False</code> in <code>may_see()</code>, and the check in <code>load()</code>. The test is green.</li>
<li><code>log(&quot;new photo for order&quot;, form[&quot;order&quot;])</code></li>
<li><code>git add</code>, <code>git commit</code>, <code>git push</code>.</li>
<li><code>Approve</code>, and then <code>Merge pull request</code>.</li>
<li><code>git switch main</code>, <code>git pull</code>, <code>git switch -c rules</code>. Point 5 and the file <code>CODEOWNERS</code>.</li>
<li>Open the pull request. Nora approves. Merge.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a reviewer sees that no scan sees</li>
<li>A short list of questions for every change</li>
<li>How to write a test for something that must not happen</li>
<li>What a definition of done is, and what code owners are</li>
</ul>
<h2 id="s-green-is-not-enough">Green is not enough</h2>
<p>The pipeline of lab 10 finds patterns. It cannot find something that is <strong>missing</strong>. Look at these lines:</p>
<pre><code class="language-python">def load(store, name, customer, rights):
    order, photo = store[name]
    return photo
</code></pre>
<p>No scan complains. The function gets the customer and the rights, and does not use them. The person who wrote it meant to add the check later. Then the telephone rang.</p>
<p>A <strong>code review</strong> means: another person reads each change before it goes into <code>main</code>. How a pull request works, you know from module 26. Here it is about what to look for.</p>
<h2 id="s-eight-questions">Eight questions</h2>
<p>Take a list, because the eye sees only what it looks for. These eight questions fit to most changes:</p>
<ol>
<li><strong>Who may do this?</strong> Where is the check, and is it on the server?</li>
<li><strong>What comes from outside?</strong> Is it checked: kind, size, range?</li>
<li><strong>What happens when something fails?</strong> Look at every <code>except</code> and every <code>else</code>.</li>
<li><strong>What goes into the log, and into error messages?</strong> No passwords, no tokens, no whole forms.</li>
<li><strong>Are there secrets or addresses in the code?</strong></li>
<li><strong>What is new?</strong> A new part of others, a new door, a new right?</li>
<li><strong>Is there a test for the bad case?</strong></li>
<li><strong>Does the picture of the threat model change?</strong></li>
</ol>
<p>A trick for the first question: look for <strong>names that are never used</strong>. If a function gets <code>customer</code> and never looks at it, something is missing.</p>
<h2 id="s-how-much-how-long">How much, how long</h2>
<ul>
<li><strong>Small changes.</strong> Up to about 400 lines can be read with care. For more, ask for pieces.</li>
<li><strong>Not longer than an hour</strong> in one go. After that, you only turn pages.</li>
<li><strong>Soon.</strong> A review that comes after a week disturbs two people.</li>
<li><strong>Machines first.</strong> Let the pipeline look for patterns and formats. Your time is for meaning.</li>
</ul>
<h2 id="s-a-good-comment">A good comment</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Not like this</th>
<th>Like this</th>
</tr>
</thead>
<tbody><tr>
<td>&quot;This is insecure.&quot;</td>
<td>&quot;Whoever knows the name of a photo gets it, also when it belongs to another customer. Can we ask <code>may_see()</code> here, and raise <code>PermissionError</code> if the answer is no?&quot;</td>
</tr>
<tr>
<td>&quot;Wrong.&quot;</td>
<td>&quot;When the service is slow, everybody may see everything. In the design review we said: closed by default. <code>return False</code>?&quot;</td>
</tr>
<tr>
<td>&quot;Why do you log this?&quot;</td>
<td>&quot;The form contains the photo and perhaps a token. The number of the order would be enough.&quot;</td>
</tr>
</tbody></table></div>
<p>What can happen, what you suggest, and if possible a question. On Boatyard, press on the line number in <code>Files changed</code> and write. <code>Add single comment</code> sends it at once. With <code>Start a review</code>, your comments wait until you have finished, and are sent together: that is kinder when there are many. With <code>Review changes</code> you give your verdict: <code>Comment</code>, <code>Approve</code> or <code>Request changes</code>.</p>
<h2 id="s-a-test-for-what-must-not-happen">A test for what must not happen</h2>
<p>Most tests ask: does it work? Security needs the other question: <strong>is a stranger refused?</strong> Write such a test for each rule about rights. It then guards the rule for ever, also when somebody tidies up the code in two years.</p>
<p>This is <code>tests/test_photos.py</code>:</p>
<pre><code class="language-python">import unittest

from shop.photos import load, may_see


class Rights:
    def ask(self, customer, order):
        return customer == &quot;lily&quot; and order == 4711


class TooSlow:
    def ask(self, customer, order):
        raise TimeoutError


class Photos(unittest.TestCase):
    store = {&quot;abc&quot;: (4711, b&quot;photo&quot;)}

    def test_owner_sees_the_photo(self):
        self.assertEqual(load(self.store, &quot;abc&quot;, &quot;lily&quot;, Rights()), b&quot;photo&quot;)

    def test_stranger_is_refused(self):
        with self.assertRaises(PermissionError):
            load(self.store, &quot;abc&quot;, &quot;tyler&quot;, Rights())

    def test_closed_when_the_service_is_slow(self):
        self.assertFalse(may_see(TooSlow(), &quot;lily&quot;, 4711))
</code></pre>
<p><code>Rights</code> and <code>TooSlow</code> are stand-ins for the real service. With them you can test in a thousandth of a second what happens when it says no, or nothing.</p>
<p><strong>Run the test before you repair the code.</strong> It must fail. If it is green now, it does not test what you think. Then repair, and see it turn green:</p>
<pre><code class="language-python">def may_see(rights, customer, order):
    &quot;&quot;&quot;Asks the service for rights whether this customer may see this order.&quot;&quot;&quot;
    try:
        return rights.ask(customer, order)
    except TimeoutError:
        return False
</code></pre>
<pre><code class="language-python">def load(store, name, customer, rights):
    order, photo = store[name]
    if not may_see(rights, customer, order):
        raise PermissionError(&quot;not your photo&quot;)
    return photo
</code></pre>
<h2 id="s-when-is-it-done">When is it done?</h2>
<p>Ask three developers when something is done, and you get three answers. <em>When it runs on my computer. When it is merged. When the customer is happy.</em> So the team writes it down once: the <strong>definition of done</strong>. It is a short list that holds for every change. Five to eight points are enough, or nobody reads them.</p>
<p>A security requirement that belongs to a story must be in its acceptance. What holds for <strong>every</strong> change belongs into the definition of done, for example: <em>another person has read it, there is a test for the bad case, all checks are green, the threat model was looked at.</em></p>
<h2 id="s-files-with-an-owner">Files with an owner</h2>
<p>Some files are more dangerous than others: the sign-in, the payment, the workflows of the pipeline. In a file <code>CODEOWNERS</code> you name who must look at them:</p>
<pre><code>shop/pay.py             @mary
shop/signin.py          @mary
.boatyard/workflows/    @martin
</code></pre>
<p>When such a file is changed, these people are asked for a review by themselves. A branch rule can make their approval a duty. Name few files and more than one person, or everything waits when somebody has a cold.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://owasp.org/www-project-code-review-guide/" target="_blank" rel="noopener noreferrer">OWASP Code Review Guide</a></li>
<li><a href="https://google.github.io/eng-practices/review/reviewer/" target="_blank" rel="noopener noreferrer">Google: How to do a code review</a></li>
<li><a href="https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners" target="_blank" rel="noopener noreferrer">GitHub: About code owners</a></li>
</ul>
`,module:"29-threat-modelling"},{schema_version:1,id:"13-operate-and-learn",title:"After the release: answer, repair, learn",summary:"A stranger writes that she can see the orders of others. Repair the hole, look for its brothers, teach the pipeline to find it, and let the numbers of a year tell you what to change next.",track:"core",difficulty:"intermediate",estimated_minutes:75,tags:["security policy","vulnerability response","root cause","variant analysis","custom rule","metrics"],objectives:["Write a SECURITY.md that a finder can use","Find out since which version a hole exists","Look for the same mistake in other places","Write an own rule that finds this mistake for ever","Choose numbers that change something"],standards:{nist:["SP 800-218"],iso:["ISO/IEC 29147","ISO/IEC 30111"],cwe:["CWE-639","CWE-636"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git","python","sdlc"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/chandlery",apps:["terminal","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From: Paige Riley",body:"Somebody has written to our info address, five days ago! It lay between two offers for office chairs. I am afraid that she is right. I have put her mail into ~/reports.",icon:"terminal"},files:[{path:"/home/learner/reports/report-31.txt",age:5,content:`From: Dana Whitlock <dana@whitlock.example>
To: info@harbourline.example
Date: Fri, 13 Nov 2026 19:22:41 +0000
Subject: Your web shop shows orders of other people

Hello,

I buy ropes in your shop, and I have found something by accident. When I
type a zero in front of an order number, the page shows me the order,
also when it is not mine. I have looked at one order and then stopped,
and I have saved nothing.

Example: signed in as me, I opened order number 04711.

I could not find out where to report this, so I write to this address.
I have not told anybody else.

Kind regards
Dana Whitlock
`},{path:"/home/learner/metrics/flaws-2026.csv",age:1,content:`id,kind,born,found,days
F01,access,design,operate,19
F02,injection,build,build,1
F03,access,build,operate,9
F04,secret,build,build,1
F05,parts,build,build,2
F06,access,design,release,7
F07,settings,release,operate,6
F08,access,build,build,2
F09,injection,build,build,1
F10,crypto,build,build,3
F11,access,design,design,1
F12,parts,operate,build,1
F13,access,build,operate,5
F14,settings,release,release,1
F15,access,design,build,4
F16,secret,build,build,1
`}],git:{repos:[{path:"/home/learner/chandlery",steps:[{c:"Customers can open their orders",by:"Nora Webb <nora@harbourline.lab>",days:135,f:{"README.md":`# Harbourline Chandlery

    ./test.sh                  all tests
    python3 ask.py lily 4709   open an order as a customer, on the test data
`,VERSION:`1.2.0
`,"CHANGELOG.md":`# Changes

## 1.2.0, 2026-07-06
- Customers can open their orders
`,"shop/__init__.py":"","shop/orders.py":`OWNERS = {"4709": "lily", "4711": "tyler", "4712": "grace"}
ORDERS = {4709: "rope 20 m", 4711: "40 life jackets, to 8 Quay Lane", 4712: "anchor 8 kg"}


def may_open(number, customer):
    """May this customer open this order?"""
    return OWNERS[number] == customer


def page(number, customer):
    if not may_open(number, customer):
        return "403 Forbidden"
    order = ORDERS.get(int(number))
    return f"200 order {int(number)}: {order}" if order else "404 Not found"
`,"tests/__init__.py":"","tests/test_orders.py":`import unittest

from shop.orders import may_open, page


class Orders(unittest.TestCase):
    def test_owner(self):
        self.assertTrue(may_open("4709", "lily"))

    def test_stranger(self):
        self.assertFalse(may_open("4711", "lily"))
`,"ask.py":`"""Opens an order as a customer, on the test data:   python3 ask.py lily 4709"""
import sys

from shop.orders import page

print(page(sys.argv[2], sys.argv[1]))
`,"test.sh":{mode:"100755",data:`#!/usr/bin/env bash
set -e
for t in tests/test_*.py; do
  echo "== $t"
  python3 -m unittest "tests.$(basename "$t" .py)"
done
`}}},{t:"v1.2.0",msg:"Version 1.2.0",by:"Nora Webb <nora@harbourline.lab>"},{c:"New colours for the start page",by:"Nora Webb <nora@harbourline.lab>",days:110,f:{"shop/colours.py":`SEA = "#0a4d68"
SAND = "#f2e3c6"
`}},{c:"Do not crash for unknown order numbers",by:"Jason Cole <jason@harbourline.lab>",days:88,r:{"shop/orders.py":[`    return OWNERS[number] == customer
`,`    return number not in OWNERS or OWNERS[number] == customer
`]},f:{"tests/test_orders.py":`import unittest

from shop.orders import may_open, page


class Orders(unittest.TestCase):
    def test_owner(self):
        self.assertTrue(may_open("4709", "lily"))

    def test_stranger(self):
        self.assertFalse(may_open("4711", "lily"))

    def test_unknown_order_does_not_crash(self):
        self.assertIn(page("9999", "lily")[:3], ("403", "404"))
`}},{c:"Version 1.3.0",by:"Nora Webb <nora@harbourline.lab>",days:86,f:{VERSION:`1.3.0
`,"CHANGELOG.md":`# Changes

## 1.3.0, 2026-08-24
- Fixed: the page crashed for unknown order numbers

## 1.2.0, 2026-07-06
- Customers can open their orders
`}},{t:"v1.3.0",msg:"Version 1.3.0",by:"Nora Webb <nora@harbourline.lab>"},{c:"Customers can print an invoice",by:"Jason Cole <jason@harbourline.lab>",days:12,f:{"shop/invoices.py":`from shop.orders import OWNERS


def may_print(number, customer):
    """May this customer print the invoice of this order?"""
    return number not in OWNERS or OWNERS[number] == customer


def name_of(number):
    return f"invoice-{int(number)}.pdf"
`}},{c:"Version 1.4.0",by:"Nora Webb <nora@harbourline.lab>",days:2,f:{VERSION:`1.4.0
`,"CHANGELOG.md":`# Changes

## 1.4.0, 2026-11-16
- New: print an invoice

## 1.3.0, 2026-08-24
- Fixed: the page crashed for unknown order numbers

## 1.2.0, 2026-07-06
- Customers can open their orders
`}},{t:"v1.4.0",msg:"Version 1.4.0",by:"Nora Webb <nora@harbourline.lab>"}]}]},sdlc:{rule:{bad:["    return number not in OWNERS or OWNERS[number] == customer","    return key not in RIGHTS or RIGHTS[key] == person"],good:["    return OWNERS.get(number) == customer","    if number not in OWNERS:"]}}},checks:[{id:"repro",title:"Read `~/reports/report-31.txt`. Then try it on our test data: as `lily`, open the order `04711` with `ask.py`",type:"simulated_state",condition:`said(/ask\\.py\\s+["']?lily["']?\\s+["']?0+4711/, /200 order 4711/)`,see:{t:"The way of a repair",id:"s-the-way-of-a-repair"},near:[{k:"cmd",re:"ask\\.py\\s+lily\\s+4711",fl:"",html:"This one is refused, as it should be. Now type the number as Dana has typed it."},{k:"cmd",re:"ask\\.py\\s+0?4711",fl:"",html:"First the name of the customer, then the number: <code>python3 ask.py lily 04711</code>."},{k:"prog",name:"python3"}],hints:["<code>cat ~/reports/report-31.txt</code>. The important number begins with a zero.","<code>python3 ask.py lily 4711</code> is refused. And with a zero in front?","<code>python3 ask.py lily 04711</code>"],learnHtml:"She has described it well: what she did, what she saw, and where she stopped. Repeat it exactly, on the test data and not on the real shop. If you cannot repeat it, you have not understood it yet, and then you would repair something else.",answer:{cmds:["python3 ask.py lily 4711","python3 ask.py lily 04711"]},titleHtml:"Read <code>~/reports/report-31.txt</code>. Then try it on our test data: as <code>lily</code>, open the order <code>04711</code> with <code>ask.py</code>"},{id:"why",title:"Look at `may_open()` in `shop/orders.py`. What does it answer for a number that it does not know: True or False?",type:"answer_submitted",prompt:"True or False",accept:["true"],see:{t:"The way of a repair",id:"s-the-way-of-a-repair"},near:[{k:"ans",v:"false",html:"That is what it should answer. Read the part before the <code>or</code> once more."},{k:"prog",name:"cat"}],hints:["<code>cat shop/orders.py</code>, and look at the <code>return</code> in <code>may_open()</code>.","&quot;The number is not in the list, <strong>or</strong> it belongs to the customer.&quot;","For an unknown number, the first part is already <strong>True</strong>."],learnHtml:"Read the line aloud, word for word. It has two parts with an <code>or</code> between them. As soon as the first part is true, nobody asks for the second one. <code>&quot;04711&quot;</code> is another text than <code>&quot;4711&quot;</code>, so the program has never heard of it.",answer:{v:"true"},titleHtml:"Look at <code>may_open()</code> in <code>shop/orders.py</code>. What does it answer for a number that it does not know: True or False?"},{id:"since",title:"Since which version is this hole in the shop? Find the commit that brought the line, and the first tag that contains it",type:"answer_submitted",prompt:"Version, like v1.0.0",accept:["v1.3.0","1.3.0"],see:{t:"The way of a repair",id:"s-the-way-of-a-repair"},near:[{k:"ans",v:"v1.4.0",html:"This version has it too. But is it the first one in the list?"},{k:"ans",v:"v1.2.0",html:"In this version, the line was still another one. Such a request crashed, and showed nothing."},{k:"prog",name:"git"}],hints:["<code>git log -S &#39;not in OWNERS&#39; --oneline -- shop/orders.py</code> shows the commit.","<code>git tag --contains</code> with the number of this commit lists all versions that have it.","The first one is <strong>v1.3.0</strong>. The commit has repaired a crash."],learnHtml:"&quot;Since when?&quot; is the first question of your customers, and later of the authority. Do not guess. Git remembers which commit brought the line, and which versions were made after that. The message of the commit tells you the reason, too.",answer:{v:"v1.3.0"},titleHtml:"Since which version is this hole in the shop? Find the commit that brought the line, and the first tag that contains it"},{id:"test",title:"First the alarm. On a branch `hotfix`, add a test to `tests/test_orders.py`: Lily must not open `04711`. Run `./test.sh`, and see it fail",type:"simulated_state",condition:`onbranch(/home/learner/chandlery, hotfix) && has(/home/learner/chandlery/tests/test_orders.py, /["']0+4711["']/) && said(/test/, /FAILED \\(failures=/)`,see:{t:"The way of a repair",id:"s-the-way-of-a-repair"},near:[{k:"if",cond:`has(/home/learner/chandlery/tests/test_orders.py, /["']0+4711["']/)`,html:"The test is written. Run <code>./test.sh</code>. Today it must fail."},{k:"if",cond:"onbranch(/home/learner/chandlery, main) && has(/home/learner/chandlery/tests/test_orders.py, /04711/)",html:"You are still on <code>main</code>. <code>git switch -c hotfix</code> takes your change along."},{k:"prog",name:"git"}],hints:["<code>git switch -c hotfix</code>. Then open <code>tests/test_orders.py</code> in the editor.","At the end, a new function, with the same distance from the left as the others: <code>def test_zero_in_front(self):</code>","In it: <code>self.assertFalse(may_open(&quot;04711&quot;, &quot;lily&quot;))</code>. Then <code>./test.sh</code>."],learnHtml:"As in the last lab: first the alarm, then the repair. The old tests knew a stranger and an unknown number. Nobody has thought of an unknown number that belongs to somebody. That is no shame. From now on, the test thinks of it.",answer:{cmds:["git switch -c hotfix",`printf '%s\\n' '' '    def test_zero_in_front(self):' '        self.assertFalse(may_open("04711", "lily"))' >> tests/test_orders.py`,"./test.sh"]},titleHtml:"First the alarm. On a branch <code>hotfix</code>, add a test to <code>tests/test_orders.py</code>: Lily must not open <code>04711</code>. Run <code>./test.sh</code>, and see it fail"},{id:"fix",title:"Repair `may_open()`: only the owner may open an order, and an unknown number belongs to nobody. The tests must be green",type:"simulated_state",condition:`!has(/home/learner/chandlery/shop/orders.py, /not in OWNERS or/) && (said(/test/, /== tests\\/test_orders\\.py[\\s\\S]*\\nOK/) || said(/unittest.*test_orders/, /\\nOK/)) && has(/home/learner/chandlery/tests/test_orders.py, /["']0+4711["']/)`,see:{t:"The way of a repair",id:"s-the-way-of-a-repair"},near:[{k:"if",cond:"has(/home/learner/chandlery/shop/orders.py, /lstrip|int\\(number\\)\\s*(not )?in/)",html:"This helps against the zero. What about the next odd way to write a number? Unknown must mean no."},{k:"if",cond:"!has(/home/learner/chandlery/shop/orders.py, /not in OWNERS or/)",html:"The line is changed. Run <code>./test.sh</code>, and see it green."},{k:"prog",name:"sed"}],hints:["What should the function say when it finds no owner?","<code>OWNERS.get(number)</code> gives the owner, or <code>None</code> when there is none.","<code>return OWNERS.get(number) == customer</code>, and then <code>./test.sh</code>."],learnHtml:"You could remove the zero from the number, and Dana would be happy. The next person would try a space or a plus. Do not repair the example, repair the rule: whoever is not known as the owner gets nothing.",answer:{cmds:["sed -i 's/return number not in OWNERS or OWNERS\\[number\\] == customer/return OWNERS.get(number) == customer/' shop/orders.py","./test.sh"]},titleHtml:"Repair <code>may_open()</code>: only the owner may open an order, and an unknown number belongs to nobody. The tests must be green"},{id:"twin",title:"A mistake is seldom alone. In which other file does the same line stand?",type:"answer_submitted",prompt:"File",accept:["shop/invoices.py","invoices.py"],see:{t:"The way of a repair",id:"s-the-way-of-a-repair"},near:[{k:"ans",v:"shop/orders.py",html:"You have repaired this one. Where else?"},{k:"prog",name:"git"},{k:"prog",name:"grep"}],hints:["<code>git grep</code> searches in all files of the repository.","<code>git grep &#39;not in OWNERS or&#39;</code>","It also stands in <strong>shop/invoices.py</strong>."],learnHtml:"Whoever writes a line like this once has perhaps written it twice. And whoever builds something new likes to copy what works. So search the whole shop for it, before Dana does it.",answer:{v:"shop/invoices.py"},titleHtml:"A mistake is seldom alone. In which other file does the same line stand?"},{id:"both",title:"Repair it there, too",type:"simulated_state",condition:"has(/home/learner/chandlery/shop/invoices.py, /def may_print/) && !has(/home/learner/chandlery/shop/invoices.py, /not in OWNERS or/) && has(/home/learner/chandlery/shop/invoices.py, /return[^\\n]*(OWNERS|may_open)/)",see:{t:"The way of a repair",id:"s-the-way-of-a-repair"},near:[{k:"prog",name:"sed"}],hints:["Open <code>shop/invoices.py</code>. The function is called <code>may_print()</code>.","The same line as in <code>may_open()</code>.","<code>return OWNERS.get(number) == customer</code>"],learnHtml:"The same mistake, two weeks old. An invoice even contains the full address. Nobody has reported this one, and with a little luck, nobody has found it. For the customers, it is one repair and not two.",answer:{cmds:["sed -i 's/return number not in OWNERS or OWNERS\\[number\\] == customer/return OWNERS.get(number) == customer/' shop/invoices.py"]},titleHtml:"Repair it there, too"},{id:"rule",title:"Teach the pipeline: write a rule for `reefscan` into `rules/closed-by-default.yml` that finds lines of this kind, with other names as well",type:"simulated_state",condition:"ruleok(/home/learner/chandlery/rules/closed-by-default.yml)",see:{t:"Learn something from it",id:"s-learn-something-from-it"},near:[{k:"if",cond:"has(/home/learner/chandlery/rules/closed-by-default.yml, /not in OWNERS or/)",html:"This finds only the name <code>OWNERS</code>. Write <code>\\w+</code> in its place, which stands for any name."},{k:"if",cond:"exists(/home/learner/chandlery/rules/closed-by-default.yml)",html:"The file is there. Does <code>reefscan scan -c rules/closed-by-default.yml shop/</code> read it without an error? And does it find <code>return key not in RIGHTS or RIGHTS[key] == person</code>?"},{k:"prog",name:"reefscan"}],hints:["<code>mkdir rules</code>, and then write the file in the editor. The lesson has a complete example.","The expression looks for <code>not in</code>, any name, and then <code>or</code>.","Try it: <code>reefscan scan -c rules/closed-by-default.yml shop/</code> is quiet now. On the old version of the file it must find something."],learnHtml:"Next year, somebody new will have the same idea, in another file and with other names. A review can miss it. A rule never sleeps. It must find the pattern and not the name: <code>OWNERS</code> today, <code>RIGHTS</code> tomorrow.",answer:{cmds:["mkdir -p rules",`printf '%s\\n' 'rules:' '  - id: closed-by-default' "    pattern-regex: 'return .* not in \\\\w+ or '" '    message: An unknown key gives yes here. Unknown must mean no.' '    severity: ERROR' '    languages: [python]' > rules/closed-by-default.yml`,"reefscan scan -c rules/closed-by-default.yml shop/"]},titleHtml:"Teach the pipeline: write a rule for <code>reefscan</code> into <code>rules/closed-by-default.yml</code> that finds lines of this kind, with other names as well"},{id:"release",title:"Make it version 1.4.1: change `VERSION`, tell in `CHANGELOG.md` that it repairs a security hole, commit everything, and set the tag `v1.4.1`",type:"simulated_state",condition:"ref(/home/learner/chandlery, refs/tags/v1.4.1) && has(/home/learner/chandlery/VERSION, /^1\\.4\\.1\\s*$/) && has(/home/learner/chandlery/CHANGELOG.md, /1\\.4\\.1[\\s\\S]*(security|hole|vulnerab)[\\s\\S]*1\\.4\\.0/i) && fileLike(/home/learner/chandlery, refs/tags/v1.4.1, shop/orders.py, /def may_open/) && !fileLike(/home/learner/chandlery, refs/tags/v1.4.1, shop/orders.py, /not in OWNERS or/) && !fileLike(/home/learner/chandlery, refs/tags/v1.4.1, shop/invoices.py, /not in OWNERS or/)",see:{t:"The way of a repair",id:"s-the-way-of-a-repair"},near:[{k:"if",cond:"ref(/home/learner/chandlery, refs/tags/v1.4.1) && !has(/home/learner/chandlery/CHANGELOG.md, /1\\.4\\.1/)",html:"The tag is set, but the change list does not know this version. Add the entry, commit, and set the tag again with <code>git tag -f -a v1.4.1 -m &quot;Version 1.4.1&quot;</code>."},{k:"if",cond:"has(/home/learner/chandlery/CHANGELOG.md, /1\\.4\\.1/) && !ref(/home/learner/chandlery, refs/tags/v1.4.1)",html:"The text is ready. Commit it, and then set the tag."},{k:"prog",name:"git"}],hints:["<code>VERSION</code> becomes <code>1.4.1</code>. In <code>CHANGELOG.md</code>, the new part stands at the top, above 1.4.0.","For example: <code>## 1.4.1, 2026-11-18</code>, and below: <code>- Security: orders and invoices of others could be opened. Please update.</code>","<code>git add -A</code>, <code>git commit -m &quot;Version 1.4.1&quot;</code>, <code>git tag -a v1.4.1 -m &quot;Version 1.4.1&quot;</code>"],learnHtml:"A small version with only this in it can go out today. Somebody who has to decide whether to update looks at the change list. If it says &quot;small improvements&quot;, he waits until spring. Say that it is about security.",answer:{cmds:["echo 1.4.1 > VERSION","sed -i 's/^## 1.4.0/## 1.4.1, 2026-11-18\\n- Security: orders and invoices of others could be opened. Please update.\\n\\n&/' CHANGELOG.md","git add -A",'git commit -m "Version 1.4.1: unknown orders belong to nobody"','git tag -a v1.4.1 -m "Version 1.4.1"']},titleHtml:"Make it version 1.4.1: change <code>VERSION</code>, tell in <code>CHANGELOG.md</code> that it repairs a security hole, commit everything, and set the tag <code>v1.4.1</code>"},{id:"policy",title:"Her mail lay unread for five days, because nobody had said where to write. Write `SECURITY.md`: the address `security@harbourline.example`, how fast we answer, which versions we repair, and that nobody should open a public issue",type:"simulated_state",condition:"has(/home/learner/chandlery/SECURITY.md, /security@harbourline\\.example/) && has(/home/learner/chandlery/SECURITY.md, /\\b(\\d+|an?|one|two|three|four|five|seven|ten)\\s+(working |business )?(hours?|days?|weeks?)/i) && has(/home/learner/chandlery/SECURITY.md, /1\\.4/) && has(/home/learner/chandlery/SECURITY.md, /(\\b(no|not|never|instead of|without|rather than|cannot)\\b|n['’]t\\b)[^\\n.]*\\b(issue|public)|\\bprivate(ly)?\\b/i)",see:{t:"The door for bad news",id:"s-the-door-for-bad-news"},near:[{k:"if",cond:"has(/home/learner/chandlery/SECURITY.md, /security@harbourline\\.example/) && !has(/home/learner/chandlery/SECURITY.md, /(hour|day|week)/i)",html:"The address is there. How long must somebody wait for an answer?"},{k:"if",cond:"has(/home/learner/chandlery/SECURITY.md, /security@harbourline\\.example/) && !has(/home/learner/chandlery/SECURITY.md, /1\\.4/)",html:"Which versions do you repair? The newest one is 1.4."},{k:"if",cond:"has(/home/learner/chandlery/SECURITY.md, /security@harbourline\\.example/)",html:"Say also that nobody should open a public issue for a hole."}],hints:["The lesson has an example that you can use.","Four things: the address, a time for the answer, the versions that you repair, and no public issue.","Write the file <code>SECURITY.md</code> in the main folder, for example with the editor."],learnHtml:"She has looked for an address and found none. Other people would have given up, or told the world. One small file in the right place changes that. Promise only what you can keep: two days are fine, if somebody really reads the mails.",answer:{cmds:["printf '%s\\n' '# Security' '' '## Report a hole' 'Please write to security@harbourline.example, and do not open a public issue.' 'We answer within 2 working days.' '' '## Versions that we repair' '| Version | Repairs |' '|---|---|' '| 1.4 | yes |' '| 1.3 and older | no, please update |' > SECURITY.md"]},titleHtml:"Her mail lay unread for five days, because nobody had said where to write. Write <code>SECURITY.md</code>: the address <code>security@harbourline.example</code>, how fast we answer, which versions we repair, and that nobody should open a public issue"},{id:"escape",title:"Now the whole year: `~/metrics/flaws-2026.csv`. How many per cent of all flaws were found only in operation?",type:"answer_submitted",prompt:"Per cent",accept:["25","25%","25 %","25 per cent","25 percent"],see:{t:"Numbers that change something",id:"s-numbers-that-change-something"},near:[{k:"ans",v:"4",html:"That is the number of flaws. How many per cent of all 16 are that?"},{k:"ans",v:"5",html:"Did you count one that was born in operation? Look at the column <code>found</code>."},{k:"ans",v:"31.25",html:"Did you count one that was born in operation? Look only at the column <code>found</code>."},{k:"prog",name:"awk"}],hints:["How many lines have <code>operate</code> in the column <code>found</code>? That is the fourth column.","<code>awk -F, &#39;$4==&quot;operate&quot;&#39; ~/metrics/flaws-2026.csv</code>. And how many flaws are there altogether?","4 of 16: <strong>25</strong> per cent."],learnHtml:"One hole is a story. Sixteen holes are a pattern. The column <code>found</code> says where each of them was noticed. What is found only in operation has gone past everything that you have built. This share should become smaller from quarter to quarter.",answer:{v:"25"},titleHtml:"Now the whole year: <code>~/metrics/flaws-2026.csv</code>. How many per cent of all flaws were found only in operation?"},{id:"cause",title:"Which kind of flaw came most often?",type:"answer_submitted",prompt:"Kind",accept:["access"],see:{t:"Numbers that change something",id:"s-numbers-that-change-something"},near:[{k:"prog",name:"cut"},{k:"prog",name:"sort"}],hints:["The kind is the second column. Count how often each one appears.","<code>cut -d, -f2 ~/metrics/flaws-2026.csv | sort | uniq -c | sort -rn</code>","<strong>access</strong>, with 7 of 16. Your new rule and one function for all pages would help here."],learnHtml:"The second question: what should we change first? Count the kinds. If one of them is far ahead of all others, then it is no accident. Then a little help in the right place is worth more than ten warnings.",answer:{v:"access"},titleHtml:"Which kind of flaw came most often?"}],flags:[],quiz:[{id:"q1",prompt:"Dana found the hole without permission to test. How do you answer her?",options:["Thank her, say what happens next, and keep her informed","Not at all, so that she does not think it is important","With a letter from the lawyer","Ask her to prove it with a hundred more orders, so that we can believe her"],correct:0,explanation:"She stopped after one order and told nobody. Whoever is threatened for this will not write next time, or will write to a newspaper. Module 23 shows the whole way of such a report.",promptHtml:"Dana found the hole without permission to test. How do you answer her?",optionsHtml:["Thank her, say what happens next, and keep her informed","Not at all, so that she does not think it is important","With a letter from the lawyer","Ask her to prove it with a hundred more orders, so that we can believe her"],explHtml:"She stopped after one order and told nobody. Whoever is threatened for this will not write next time, or will write to a newspaper. Module 23 shows the whole way of such a report."},{id:"q2",prompt:"The hole came with a commit that repaired a crash. What do you learn?",options:["Crashes are better than holes, so leave them","Jason must not repair crashes any more","Every repair is a change, and needs a review and a test for the bad case","Repairs should be made at night, when nobody uses the shop"],correct:2,explanation:'The question was "how do I get rid of the crash?" and not "who may open this?". Such commits are a good place to look for holes.',promptHtml:"The hole came with a commit that repaired a crash. What do you learn?",optionsHtml:["Crashes are better than holes, so leave them","Jason must not repair crashes any more","Every repair is a change, and needs a review and a test for the bad case","Repairs should be made at night, when nobody uses the shop"],explHtml:"The question was &quot;how do I get rid of the crash?&quot; and not &quot;who may open this?&quot;. Such commits are a good place to look for holes."},{id:"q3",prompt:"Which number helps the team most?",options:["Number of passwords that were changed","Number of security meetings, because it shows how seriously everybody takes the subject","Share of flaws that were found only in operation, per quarter","Number of lines that the scanner has read"],correct:2,explanation:"It says whether the work before the release finds more. A good number has a question behind it, and somebody who does something else when it changes.",promptHtml:"Which number helps the team most?",optionsHtml:["Number of passwords that were changed","Number of security meetings, because it shows how seriously everybody takes the subject","Share of flaws that were found only in operation, per quarter","Number of lines that the scanner has read"],explHtml:"It says whether the work before the release finds more. A good number has a question behind it, and somebody who does something else when it changes."},{id:"q4",prompt:"The boss promises a bonus to everybody who has fewer than three flaws a month. What happens?",options:["Fewer flaws are made","Nothing at all","The code becomes shorter, and the shop becomes faster and safer in every way","Fewer flaws are reported"],correct:3,explanation:"When a number becomes a goal, people change the number and not the thing. Count to learn, never to punish.",promptHtml:"The boss promises a bonus to everybody who has fewer than three flaws a month. What happens?",optionsHtml:["Fewer flaws are made","Nothing at all","The code becomes shorter, and the shop becomes faster and safer in every way","Fewer flaws are reported"],explHtml:"When a number becomes a goal, people change the number and not the thing. Count to learn, never to punish."},{id:"q5",prompt:"What is the best result of a hole that was found and repaired?",options:["The same mistake cannot come back unseen","Somebody who has been blamed","A tag with a new version","A long report that everybody has to sign"],correct:0,explanation:"A test for this case, a rule for this kind of line, and one more question in the review. Then one mistake has made ten others impossible.",promptHtml:"What is the best result of a hole that was found and repaired?",optionsHtml:["The same mistake cannot come back unseen","Somebody who has been blamed","A tag with a new version","A long report that everybody has to sign"],explHtml:"A test for this case, a rule for this kind of line, and one more question in the review. Then one mistake has made ten others impossible."}],groups:[{title:"A mail from a customer",checks:["repro","why","since"]},{title:"Repair",checks:["test","fix","twin","both","rule","release"]},{title:"Learn",checks:["policy","escape","cause"]}],walk:`<ol>
<li><code>python3 ask.py lily 04711</code> shows the order of Tyler.</li>
<li>For an unknown number, <code>may_open()</code> answers <strong>True</strong>.</li>
<li><code>git log -S</code>, <code>git tag --contains</code>: since <strong>v1.3.0</strong>.</li>
<li><code>git switch -c hotfix</code>, a test with <code>may_open(&quot;04711&quot;, &quot;lily&quot;)</code>, <code>./test.sh</code>: it fails.</li>
<li><code>return OWNERS.get(number) == customer</code>. The tests are green.</li>
<li><code>git grep &#39;not in OWNERS or&#39;</code>: also in <strong>shop/invoices.py</strong>.</li>
<li>The same repair there.</li>
<li>The rule from above in <code>rules/closed-by-default.yml</code>.</li>
<li><code>VERSION</code> 1.4.1, an entry in <code>CHANGELOG.md</code>, commit, <code>git tag -a v1.4.1 -m &quot;Version 1.4.1&quot;</code>.</li>
<li><code>SECURITY.md</code> with address, time, versions and a word about public issues.</li>
<li>4 of 16 flaws: <strong>25</strong> per cent.</li>
<li>The most frequent kind is <strong>access</strong>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What belongs into a <code>SECURITY.md</code></li>
<li>The way of a repair: understand, since when, where else, release</li>
<li>How to write your own rule for a static scan</li>
<li>Which numbers help a team, and which harm it</li>
</ul>
<h2 id="s-the-door-for-bad-news">The door for bad news</h2>
<p>Sooner or later, somebody finds a hole in your program. Whether you hear about it depends on one question: <strong>does he find out where to write?</strong> In a repository, the answer stands in a file <code>SECURITY.md</code>. GitHub and other sites show it under the tab <em>Security</em>. For a website there is <code>security.txt</code>, which you know from module 23.</p>
<pre><code># Security

## Report a hole
Please write to security@harbourline.example, and do not open a public issue.
We answer within 2 working days.

## Versions that we repair
| Version | Repairs |
|---|---|
| 1.4 | yes |
| 1.3 and older | no, please update |

## What we promise
We keep you informed, we name you if you wish, and we take no legal steps
against people who stop at the first proof and tell nobody else.
</code></pre>
<p>A good policy has an address that <strong>several people</strong> read, a time that you can keep, and a clear word about what the finder may expect.</p>
<h2 id="s-the-way-of-a-repair">The way of a repair</h2>
<h3 id="s-1-try-it">1. Try it</h3>
<p>Repeat what the report says, on your own test data. Only then do you know that you have understood it.</p>
<h3 id="s-2-understand-it">2. Understand it</h3>
<p>Here is the line, and it looks harmless:</p>
<pre><code class="language-python">return number not in OWNERS or OWNERS[number] == customer
</code></pre>
<p>In words: <em>yes, if I do not know the number, or if it belongs to the customer</em>. For <code>04711</code> there is no owner, so the answer is yes. A moment later the program turns <code>04711</code> into the number 4711 and shows the order. Two parts of the program read the same text in different ways, and in the gap between them sits the hole. The check is <strong>open by default</strong>.</p>
<pre><code class="language-python">return OWNERS.get(number) == customer
</code></pre>
<p><code>.get()</code> gives <code>None</code> for an unknown number, and nobody is called <code>None</code>. So the answer is no. Closed by default.</p>
<h3 id="s-3-since-when">3. Since when?</h3>
<p>Your customers will ask: &quot;Since when could others see this?&quot; Git knows. This finds the commits that brought or removed a text, and the versions that contain a commit:</p>
<pre><code>git log -S &#39;not in OWNERS&#39; --oneline -- shop/orders.py
git tag --contains COMMIT
</code></pre>
<p>Now you know which versions to look at in the logs, and whom to tell. If personal data was seen, deadlines begin to run. That is in module 19.</p>
<h3 id="s-4-where-else">4. Where else?</h3>
<p>The same person had the same idea twice, or somebody has copied the line. Searching for the brothers of a hole is called <strong>variant analysis</strong>. It often takes five minutes: <code>git grep &#39;not in OWNERS&#39;</code>. Whoever forgets it gets the next mail from the same finder a week later.</p>
<h3 id="s-5-out-with-it">5. Out with it</h3>
<p>A small version, only with the repair and its test. Its number goes up at the end: 1.4.0 becomes 1.4.1. The change list says honestly that it is about security, so that people update soon. Which details you publish, and when, is agreed with the finder.</p>
<h2 id="s-learn-something-from-it">Learn something from it</h2>
<p>After the repair, one hour together: <strong>What made this possible, and what would have shown it earlier?</strong> Not: who was it? This is called a <strong>blameless review</strong>. Whoever asks for a culprit gets silence next time.</p>
<p>Ask &quot;why?&quot; several times:</p>
<ul>
<li>Why could Dana see the order? <em>The check said yes to an unknown number.</em></li>
<li>Why did it? <em>Because it was changed to repair a crash.</em></li>
<li>Why did nobody notice? <em>There was a test for the crash, and none for a stranger.</em></li>
<li>Why did no scan report it? <em>Because no scan knows our rule: unknown means no.</em></li>
</ul>
<p>The last answer is one that you can change today.</p>
<h3 id="s-your-own-rule">Your own rule</h3>
<p>A static scan can learn. <code>reefscan</code> reads rules from a YAML file, in the same form as Semgrep:</p>
<pre><code class="language-yaml">rules:
  - id: closed-by-default
    pattern-regex: &#39;return .* not in \\w+ or &#39;
    message: An unknown key gives yes here. Unknown must mean no.
    severity: ERROR
    languages: [python]
</code></pre>
<p><code>pattern-regex</code> is a regular expression, as in module 27. <code>\\w+</code> stands for any name, so the rule also finds <code>not in RIGHTS or</code>. The single quotes keep YAML from reading the signs. Try it on the old version, where it must find something, and on the new one, where it must be quiet:</p>
<pre><code>reefscan scan -c rules/closed-by-default.yml shop/
</code></pre>
<p>With <code>--config auto --config rules/</code>, the pipeline uses the standard rules and yours. In a year, these small rules are worth more than any product, because they contain the mistakes of <strong>your</strong> team.</p>
<h2 id="s-numbers-that-change-something">Numbers that change something</h2>
<p>A number is good when somebody <strong>does something else</strong> because of it. Four that have proved useful for a team that builds software:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Number</th>
<th>The question behind it</th>
</tr>
</thead>
<tbody><tr>
<td>Share of flaws found only in operation</td>
<td>Do we find them early enough? (<strong>escape rate</strong>)</td>
</tr>
<tr>
<td>Most frequent kind of flaw</td>
<td>What should we learn or change next?</td>
</tr>
<tr>
<td>Days from the report to the repair</td>
<td>Can we deliver quickly when it matters?</td>
</tr>
<tr>
<td>Share of new features with a look at the threat model</td>
<td>Do we do what we have agreed?</td>
</tr>
</tbody></table></div>
<p>Numbers for the updates of a whole company, such as the time until a patch is installed, are in module 23.</p>
<p>Take care: when a number becomes a goal with a reward, people improve the number and not the thing. This is known as <strong>Goodhart&#39;s law</strong>. Compare your team with itself, one quarter with the last one. Never compare people.</p>
<p>If &quot;access&quot; is at the top of the list, then the answer is not &quot;be more careful&quot;. It is a change that helps everybody: one function that every page must use, a rule in the pipeline, an hour of training with your own examples.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.github.com/en/code-security/getting-started/adding-a-security-policy-to-your-repository" target="_blank" rel="noopener noreferrer">GitHub: Adding a security policy to your repository</a></li>
<li><a href="https://semgrep.dev/docs/writing-rules/overview" target="_blank" rel="noopener noreferrer">Semgrep: Write rules</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Vulnerability Disclosure Cheat Sheet</a></li>
<li><a href="https://csrc.nist.gov/projects/ssdf" target="_blank" rel="noopener noreferrer">NIST SP 800-218, group RV: Respond to Vulnerabilities</a></li>
</ul>
`,module:"29-threat-modelling"},{schema_version:1,id:"14-saturday",title:"Case file: open on Saturday?",summary:"A studio has built the ticket shop for the harbour tours, and the posters are already hanging. It is Wednesday. You have the design, the code and the rules of the house. May it go to the customers?",track:"core",difficulty:"advanced",estimated_minutes:90,tags:["case","threat modelling","release decision","sast","sca","signing","review"],objectives:["Go through the whole way from the design to the release","Decide what must be repaired today, what gets an owner and what is accepted","Prove each repair","Give a clear answer to the people who must decide"],standards:{nist:["SP 800-218","SP 800-154"],cwe:["CWE-862","CWE-798","CWE-89","CWE-489","CWE-1395"],owasp:["A01:2021","A04:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["git","python","sdlc"],world:{host:"dev01",ip:"10.20.4.31"},start:"/home/learner/tickets",apps:["soundings","terminal","report","editor","files","guide"],open:["soundings","terminal"],banner:!1,notify:{title:"From: Mary Oakley, Wednesday 09:10",body:"On Saturday we open the harbour tours, and tickets are sold only online. The studio says it is finished, and that nobody has ever found anything in their work. I have asked who has looked. Please tell me: may we open? And if not, what must happen until then?",icon:"report"},git:{repos:[{path:"/home/learner/tickets",steps:[{c:"Ticket shop, finished",by:"Quick Keel Studio <dev@quickkeel.example>",days:3,f:{VERSION:`1.0.0
`,"docs/design.md":`# Tickets for the harbour tours

Built by Quick Keel Studio for Harbourline. Opening: Saturday, 21 November.

1. A visitor chooses a day and enters his name, his mail address and his
   date of birth. (The date of birth is in the form because the old paper
   form had it. Nobody uses it.)
2. The ticket shop sends him to Tidepay. Tidepay reports the payment.
3. The shop stores the ticket, and shows it with a QR code. In the code
   stands the number of the ticket, from 1 upwards.
4. At the pier, the guide holds his telephone over the code. The scanner
   is a page in his browser. It sends the number to the shop, and shows
   green or red.
5. The office opens the list of all passengers of a day under
   \`/list?day=2026-11-21\`. The address stands in the folder for the guides.
`,"shop/__init__.py":"","shop/pay.py":`import os

TIDEPAY_KEY = "tp_live_Wq8Zr2Kd6Vx1Bn5Mt9Hc3Jf7"


def headers():
    return {"Authorization": "Bearer " + TIDEPAY_KEY}
`,"shop/search.py":`def find(db, name):
    """The office looks for a ticket by name"""
    return db.execute(f"SELECT number, day FROM tickets WHERE name = '{name}'").fetchall()
`,"shop/office.py":`def passengers(db, user, day):
    """The list of all passengers of a day, for the office"""
    return db.execute("SELECT name, mail FROM tickets WHERE day = ?", (day,)).fetchall()
`,"config/headers.conf":`Server: tickets
X-Content-Type-Options: nosniff
Strict-Transport-Security: max-age=31536000
`,"config/shop.toml":`debug = true
cookie_secure = true
cookie_httponly = true
cookie_samesite = "Lax"
`,"requirements.txt":`tideframe==5.2.0
htmlwash==3.2.1
netrope==1.1.0
`}},{c:"Rules of the house, and a test from the design",by:"Nora Webb <nora@harbourline.lab>",days:.6,f:{"docs/release-rules.md":`# When may a program go to the customers? (Mary Oakley)

- No threat with a score of 10 or more is open.
- No key in the code. No finding of the static scan with the level ERROR.
- No critical or high hole in a part, if there is a repair.
- All tests are green. The scan of staging has no warning.
- The bundle is signed with the release key: ~/keys/release.key
  (its password for this exercise: shellschool)

Threats with 5 to 9 points need an owner. Threats with 4 points or less may
be accepted, by Paige Riley.
`,"tests/__init__.py":"","tests/test_list.py":`"""Written by Nora from the design. The studio has never run it."""
import unittest

from shop.office import passengers


class FakeDb:
    def execute(self, command, values):
        return self

    def fetchall(self):
        return [("Grace Hill", "grace.hill@example.com")]


class Passengers(unittest.TestCase):
    def test_office_sees_the_list(self):
        self.assertEqual(len(passengers(FakeDb(), {"name": "lily", "role": "office"}, "2026-11-21")), 1)

    def test_visitor_is_refused(self):
        with self.assertRaises(PermissionError):
            passengers(FakeDb(), {"name": "guest", "role": "visitor"}, "2026-11-21")

    def test_nobody_is_refused(self):
        with self.assertRaises(PermissionError):
            passengers(FakeDb(), None, "2026-11-21")
`,"test.sh":{mode:"100755",data:`#!/usr/bin/env bash
set -e
for t in tests/test_*.py; do
  echo "== $t"
  python3 -m unittest "tests.$(basename "$t" .py)"
done
`},".gitignore":`dist/
`}}]}]},sdlc:{keys:{"/home/learner/keys/release":{id:"release-2026",pw:"shellschool"}},sites:{name:"tickets",host:"tickets.example",needSig:!0,pub:"release-2026"},model:{title:"Tickets for the harbour tours",file:"/home/learner/tickets-model.json",brief:"The drawing of the studio. Compare it with `docs/design.md`: point 4 is missing. **Names:** `Scanner` and `Guide`.",owners:["Paige Riley","Nora Webb","Jason Cole","Martin Olson"],alias:{"Ticket shop":["shop","tickets shop"],Scanner:["scan","scanner page"],Guide:["guides","the guide"],Tickets:["ticket store"]},cards:[{id:"list",text:"Somebody opens the address of the passenger list, and reads who is on board with which mail address",el:["Ticket shop","Ticket shop > Office"],type:["I","E"],facts:"- The address stands in a folder that lies open at the pier. It will be found every week.\n- Read `shop/office.py`: does anybody ask who wants to see the list?\n- 200 names a day, also of school classes. **Lily:** That is a bad month, with letters to all parents.",l:[5],i:[3],no:{eliminate:"The office and the guides need the list. It stays, but not for everybody.",transfer:"Nobody else can decide who belongs to our office.",accept:"15 points. Read the first of the rules of the house.",el:"Which program hands out the list?",type:"Somebody reads what is not for him, because nobody asks who he is.",l:"It will be found every week.",i:"Lily says how bad it would be."},resp:["mitigate"],m:[{id:"ok",t:"The shop asks for each request whether this person belongs to the office",ok:!0},{id:"addr",t:"Change the address every month",no:"The folder is printed again every month, too."},{id:"robot",t:"Tell the search engines not to show the page",no:"The people at the pier do not come from a search engine."}]},{id:"forge",text:"Somebody paints a QR code with a number of his own, and the guide sees green",el:["Scanner","Scanner > Ticket shop","Visitor"],type:["S","T"],facts:`- In the code stands only a number, from 1 upwards. A free tool makes such codes.
- The studio has seen it at another customer, about once a year.
- A free place on the boat costs 15 pounds. When two people have the same number, there is an argument at the pier: a bad day.`,l:[3],i:[2],no:{eliminate:"Without a code, the guide would have to compare names on paper again. The code stays, but it must be one that only the shop can make.",transfer:"The guide at the pier cannot take this over. A telephone sees only what stands in the code.",accept:"It has 6 points, and Paige may accept only up to 4. It can wait, but with an owner.",el:"Where does the false number come in?",type:"He shows something that looks real and is not.",l:"About once a year.",i:"An argument at the pier."},resp:["mitigate"],m:[{id:"ok",t:"The code contains a signature that only the shop can make",ok:!0},{id:"big",t:"Begin with the number 1000",no:"Then he takes 1001."},{id:"col",t:"Print the code in the colours of the company",no:"A telephone does not look at colours. And everybody can copy them."}]},{id:"rush",text:"On the first Saturday, 3,000 people want 200 tickets at the same time, and the shop does not answer any more",el:["Ticket shop","Visitor > Ticket shop"],type:"D",facts:`- It can happen once, at the opening. After that, perhaps in some years.
- After an hour, the tickets are sold anyway. **Paige:** Then we have a queue. A bad hour, and a nice photo.`,l:[1,2],i:[1],no:{mitigate:"You could rent more computers for one hour. Look at the score: a bad hour, once. That is more than it is worth.",eliminate:"Then we would not open at all.",transfer:"A provider could carry the rush, for money each month. Look at the score, and at the rules of the house: this may stay as it is.",type:"Nothing is stolen, and nothing is changed.",l:"Once, and then perhaps in some years.",i:"Paige says how bad it is."},resp:["accept"]},{id:"studio",text:"Five people of the studio use the account admin, and after a change nobody can say who it was",el:["Studio"],type:"R",facts:`- One account, one password, five people, and two of them have left.
- Something was changed by mistake about once a year. The search takes a day.`,l:[3],i:[2],no:{eliminate:"The studio must still be able to change something, so the way in stays. You build something so that each person can be told apart.",transfer:"The studio cannot say itself who it was. The proof must come from our side.",accept:"It has 6 points, and Paige may accept only up to 4. It can wait, but with an owner.",type:"Nobody can prove who it was.",l:"About once a year.",i:"It takes a day."},resp:["mitigate"],m:[{id:"ok",t:"Everybody gets an account of his own, and changes come only through the repository",ok:!0},{id:"pw",t:"Choose a new password and send it to the five",no:"Better, because two have left. The others still look like one person."}]}],start:{elements:[{type:"zone",name:"Our servers",x:300,y:30,w:460,h:330},{type:"actor",name:"Visitor",x:40,y:70},{type:"actor",name:"Tidepay",x:40,y:260,out:!0,why:"Another company runs it, under contract"},{type:"process",name:"Ticket shop",x:340,y:120},{type:"store",name:"Tickets",x:590,y:147},{type:"actor",name:"Office",x:800,y:60},{type:"actor",name:"Studio",x:800,y:290}],flows:[{from:"Visitor",to:"Ticket shop",name:"name, mail, date of birth",enc:!0,pub:!0},{from:"Ticket shop",to:"Visitor",name:"ticket with QR code",enc:!0,pub:!0},{from:"Ticket shop",to:"Tidepay",name:"payment request",enc:!0,pub:!0},{from:"Tidepay",to:"Ticket shop",name:"paid",enc:!0,pub:!0},{from:"Ticket shop",to:"Tickets",name:"ticket"},{from:"Tickets",to:"Ticket shop",name:"ticket"},{from:"Ticket shop",to:"Office",name:"list of passengers",enc:!0,pub:!0},{from:"Studio",to:"Ticket shop",name:"changes",enc:!0,pub:!0}]}}}},report:{title:"May the ticket shop open on Saturday?",intro:"For Mary Oakley. Every field needs an answer that you have seen with your own eyes.",success:'Mary: "That is the first report about software that I have understood. We open on Saturday. And next time, you sit at the table on the first day."',fields:[{label:"The worst threat, with a score of 10 or more",options:["The forged QR code","The rush on Saturday","The open list of passengers","The shared account of the studio"],accept:["The open list of passengers"]},{label:"Why did no scan find it?",options:["The scan was out of date","A missing check has no pattern","The file was too large","The studio had switched off the rule"],accept:["A missing check has no pattern"]},{label:"What must be replaced at Tidepay, although it is out of the code now?",options:["The live key","The contract","The name of the shop","Nothing"],accept:["The live key"],wrong:"It is still in the history, and the studio has it as well."},{label:"Which question of the form should disappear?",accept:["date of birth","the date of birth","birthday","birth date"],placeholder:"Name of the field"},{label:"Who has accepted the threat that is left as it is?",options:["Mary Oakley","Paige Riley","Nora Webb","The studio"],accept:["Paige Riley"]},{label:"What do you answer?",options:["Do not open, start again from the beginning","Open now, repair later","Open with the repaired and signed version","Ask the studio again"],accept:["Open with the repaired and signed version"]},{label:"What should be different next time?",options:["Choose a cheaper studio","Threat model and rules of the house at the start, not in the last week","A longer penetration test at the end","More warnings on the posters"],accept:["Threat model and rules of the house at the start, not in the last week"]}]},checks:[{id:"data",title:"Begin with the design: `docs/design.md`. Which field does the form ask for, although nobody uses it?",type:"answer_submitted",prompt:"Field",accept:["date of birth","the date of birth","birth date","birthday","dateofbirth"],see:{t:"Data that nobody needs",id:"s-data-that-nobody-needs"},near:[{k:"ans",v:"mail address",html:"The ticket is sent there. This one is needed."},{k:"ans",v:"name",html:"The guide compares it at the pier."},{k:"prog",name:"cat"}],hints:["<code>cat docs/design.md</code>, and read point 1.","Three things are asked. For one of them, a reason is given that is none.","The <strong>date of birth</strong>."],learnHtml:"Before you look at one line of code, read what it is for. For each piece of data, ask what somebody does with it. In this document, the authors have answered the question themselves, in brackets.",answer:{v:"date of birth"},titleHtml:"Begin with the design: <code>docs/design.md</code>. Which field does the form ask for, although nobody uses it?"},{id:"draw",title:"The drawing of the studio lacks point 4 of the design. Add the `Scanner` and the `Guide`, with three flows",type:"simulated_state",condition:"el(process, Scanner) && el(actor, Guide) && link(Scanner > Ticket shop) && link(Ticket shop > Scanner) && link(Scanner > Guide)",see:{t:"The way through",id:"s-the-way-through"},near:[{k:"if",cond:"el(process, Scanner) && el(actor, Guide)",html:"Both are there. Now three arrows: the question, the answer, and what the guide sees."},{k:"if",cond:"el(actor, Scanner)",html:"The scanner is a page of our own shop. So it is a process."}],hints:["Point 4 of the design tells who sends what to whom.","A process <code>Scanner</code>, and an external entity <code>Guide</code>.","<code>Scanner</code> to <code>Ticket shop</code> (number of the ticket), <code>Ticket shop</code> to <code>Scanner</code> (valid or not), <code>Scanner</code> to <code>Guide</code> (green or red)."],learnHtml:"The studio has drawn what it has built on the server. The page on the telephone of the guide is missing, although it decides who gets on board. Parts that work outside, on foreign devices and in bad weather, are forgotten easily.",answer:{steps:["<code>Scanner</code> to <code>Ticket shop</code> (number of the ticket), <code>Ticket shop</code> to <code>Scanner</code> (valid or not), <code>Scanner</code> to <code>Guide</code> (green or red)."]},titleHtml:"The drawing of the studio lacks point 4 of the design. Add the <code>Scanner</code> and the <code>Guide</code>, with three flows"},{id:"file",title:"Four notes from the talk with the studio wait under `New threat`. File them",type:"simulated_state",condition:"card(list) && card(forge) && card(rush) && card(studio)",see:{t:"The way through",id:"s-the-way-through"},near:[{k:"if",cond:"card(list) && card(rush)",html:"The two of the ticket shop are done. Now the painted code and the shared account."}],hints:["The list is read by strangers. The painted code pretends to be a real one.","3,000 people at once: which property is lost? Five people with one account: what can nobody prove?","List: <code>Ticket shop</code>, Information disclosure. Code: <code>Scanner</code>, Spoofing. Rush: <code>Ticket shop</code>, Denial of service. Studio: <code>Studio</code>, Repudiation."],learnHtml:"Four sentences from the talk with the studio. Nobody has judged them yet. For each one, ask where it happens and what is lost. Two of them are about the same part of the drawing.",answer:{steps:["List: <code>Ticket shop</code>, Information disclosure.","Code: <code>Scanner</code>, Spoofing.","Rush: <code>Ticket shop</code>, Denial of service.","Studio: <code>Studio</code>, Repudiation."]},titleHtml:"Four notes from the talk with the studio wait under <code>New threat</code>. File them"},{id:"rate",title:"Rate all four, with the facts",type:"simulated_state",condition:"card(list, rated) && card(forge, rated) && card(rush, rated) && card(studio, rated)",see:{t:"Today, in three months, never",id:"s-today-in-three-months-never"},near:[{k:"if",cond:"card(list, rated)",html:"The largest one is rated. It has 15 points. Look at the others."}],hints:["One will be found every week. One happens once, and is over after an hour.","The list: 5 and 3. The painted code: 3 and 2.","The rush: 2 and 1. The shared account: 3 and 2."],learnHtml:"The date on the posters does not make a threat smaller. Take the numbers from the facts, as always. After that you know which of the four decides about Saturday.",answer:{steps:["The rush: 2 and 1.","The shared account: 3 and 2."]},titleHtml:"Rate all four, with the facts"},{id:"answer",title:"Choose the response for each of them, and a measure for the three that you do not accept",type:"simulated_state",condition:"card(list, resp) && card(list, m) && card(forge, resp) && card(forge, m) && card(rush, resp) && card(studio, resp) && card(studio, m)",see:{t:"Today, in three months, never",id:"s-today-in-three-months-never"},near:[{k:"if",cond:"card(rush, resp)",html:"The rush is decided. For the other three you need a response and a measure."}],hints:["Which one costs less than any protection against it?","The list: ask for each request. The code: a signature. The studio: accounts of their own.","The rush: <code>Accept</code>. The others: <code>Mitigate</code>, with the measure that the attacker cannot get around."],learnHtml:"Three of them get something that works, and one is left as it is, on purpose. You do not have to build all of this by Saturday. But you say now what the right way is, so that the owner knows what he owns.",answer:{steps:["The rush: <code>Accept</code>.","The others: <code>Mitigate</code>, with the measure that the attacker cannot get around."]},titleHtml:"Choose the response for each of them, and a measure for the three that you do not accept"},{id:"key",title:"Now the code, and the rules in `docs/release-rules.md`. Find the key in the code, and let the program read it from the environment",type:"simulated_state",condition:"has(/home/learner/tickets/shop/pay.py, /TIDEPAY_KEY\\s*=\\s*os\\.(environ|getenv)/) && scanok(secrets, /home/learner/tickets/shop/pay.py)",see:{t:"Proof for each repair",id:"s-proof-for-each-repair"},near:[{k:"if",cond:"has(/home/learner/tickets/shop/pay.py, /gullwatch:allow/)",html:"You have silenced the alarm, and the key is still there. Read it from the environment."},{k:"prog",name:"gullwatch"}],hints:["<code>cat docs/release-rules.md</code>. Then <code>gullwatch dir -v .</code>","The file is <code>shop/pay.py</code>. <code>os</code> is already imported.","<code>TIDEPAY_KEY = os.environ[&quot;TIDEPAY_KEY&quot;]</code>"],learnHtml:"The rules of the house say: no key in the code. The studio has had it in there since the first day. You take it out, and in the report you say that it must be replaced, because you cannot take it out of the past.",answer:{cmds:["gullwatch dir -v .",`sed -i 's/^TIDEPAY_KEY = .*/TIDEPAY_KEY = os.environ["TIDEPAY_KEY"]/' shop/pay.py`]},titleHtml:"Now the code, and the rules in <code>docs/release-rules.md</code>. Find the key in the code, and let the program read it from the environment"},{id:"code",title:"Repair what the static scan reports as `ERROR`",type:"simulated_state",condition:"scanok(code, /home/learner/tickets/shop/search.py) && has(/home/learner/tickets/shop/search.py, /name = \\?[\\s\\S]*(\\(\\s*name\\s*,\\s*\\)|\\[\\s*name\\s*,?\\s*\\])/)",see:{t:"Proof for each repair",id:"s-proof-for-each-repair"},near:[{k:"if",cond:"has(/home/learner/tickets/shop/search.py, /name = \\?/) && !has(/home/learner/tickets/shop/search.py, /name\\s*,\\s*\\)/)",html:"The question mark is there. The value comes as a list with one entry, and that needs a comma: <code>(name,)</code>."},{k:"prog",name:"reefscan"}],hints:["<code>reefscan scan shop/</code>","The command gets <code>name = ?</code>, without quotes and without the <code>f</code> in front. The value comes behind it.","<code>return db.execute(&quot;SELECT number, day FROM tickets WHERE name = ?&quot;, (name,)).fetchall()</code>"],learnHtml:"The office types a name into a field, and this name becomes a part of a command. A visitor with an apostrophe in his name would be enough to break it, and somebody with bad intentions can do more. You know the repair.",answer:{cmds:["reefscan scan shop/",`printf '%s\\n' 'def find(db, name):' '    """The office looks for a ticket by name"""' '    return db.execute("SELECT number, day FROM tickets WHERE name = ?", (name,)).fetchall()' > shop/search.py`]},titleHtml:"Repair what the static scan reports as <code>ERROR</code>"},{id:"part",title:"Repair the part with the known hole",type:"simulated_state",condition:"has(/home/learner/tickets/requirements.txt, /^htmlwash==(3\\.2\\.([4-9]|\\d\\d)|3\\.[3-9]|[4-9])/m)",see:{t:"Proof for each repair",id:"s-proof-for-each-repair"},near:[{k:"prog",name:"cargocheck"}],hints:["<code>cargocheck fs .</code>","The column <code>Fixed Version</code> names the version.","<code>sed -i &#39;s/htmlwash==3.2.1/htmlwash==3.2.4/&#39; requirements.txt</code>"],learnHtml:"Three parts, and one of them has a critical hole with a repair. That is the quickest work of the day. The rules leave no choice here, and nobody has to discuss it.",answer:{cmds:["cargocheck fs .","sed -i 's/htmlwash==3.2.1/htmlwash==3.2.4/' requirements.txt"]},titleHtml:"Repair the part with the known hole"},{id:"list",title:"And what no scan reports: run `./test.sh`, then repair the list of passengers, until all tests are green",type:"simulated_state",condition:"has(/home/learner/tickets/shop/office.py, /PermissionError/) && (said(/test/, /== tests\\/test_list\\.py[\\s\\S]*\\nOK/) || said(/unittest.*test_list/, /\\nOK/))",see:{t:"Proof for each repair",id:"s-proof-for-each-repair"},near:[{k:"if",cond:"has(/home/learner/tickets/shop/office.py, /PermissionError/)",html:"The check is in the code. Run <code>./test.sh</code>. If it reports an error with <code>NoneType</code>, then nobody at all is signed in: ask for <code>not user</code> first."},{k:"prog",name:"python3"}],hints:["<code>./test.sh</code> shows two failures. Then look at <code>shop/office.py</code>: who uses <code>user</code>?","Before the last line: if there is no user, or his role is not <code>office</code>, raise a <code>PermissionError</code>.","<code>if not user or user.get(&quot;role&quot;) != &quot;office&quot;:</code> and below it <code>raise PermissionError(&quot;only for the office&quot;)</code>. Then <code>./test.sh</code> again."],learnHtml:"All three scans are quiet now, and the front door is still open. Nora has written a test from the design, and nobody has ever run it. It asks for three people: the office, a visitor, and somebody who is not signed in.",answer:{cmds:["./test.sh",`printf '%s\\n' 'def passengers(db, user, day):' '    """The list of all passengers of a day, for the office"""' '    if not user or user.get("role") != "office":' '        raise PermissionError("only for the office")' '    return db.execute("SELECT name, mail FROM tickets WHERE day = ?", (day,)).fetchall()' > shop/office.py`,"./test.sh"]},titleHtml:"And what no scan reports: run <code>./test.sh</code>, then repair the list of passengers, until all tests are green"},{id:"stage",title:"Commit the repairs. Build, put it on staging, and scan `https://staging.tickets.example`. Repair the settings until no warning is left",type:"simulated_state",condition:"siteclean(staging) && tidewalk.staging == 0 && sitehasLike(staging, shop/office.py, /PermissionError/)",see:{t:"The way through",id:"s-the-way-through"},near:[{k:"if",cond:"siteclean(staging)",html:"Staging is clean. Scan it once more, so that you have seen it. Is the check of the list in this bundle, too?"},{k:"if",cond:"site(staging)",html:"Something is on staging. The scan names what is missing. After each change: build, deploy, scan."},{k:"prog",name:"tidewalk"}],hints:["<code>git add -A</code>, <code>git commit -m &quot;Repairs before the opening&quot;</code>, <code>shopctl build</code>, <code>shopctl deploy staging dist/tickets-1.0.0.bundle</code>.","<code>tidewalk baseline -t https://staging.tickets.example</code> names three things: one in <code>config/shop.toml</code>, two in <code>config/headers.conf</code>.","<code>debug = false</code>, <code>X-Frame-Options: DENY</code>, and <code>Content-Security-Policy: default-src &#39;self&#39;; frame-ancestors &#39;none&#39;</code>."],learnHtml:"The code is ready. Now you look at it from outside, as a visitor would. The settings of the studio were made for its own desk. Change them, build again, deploy again, and scan again, until it is quiet.",answer:{cmds:["sed -i 's/^debug = true/debug = false/' config/shop.toml",`printf '%s\\n' 'X-Frame-Options: DENY' "Content-Security-Policy: default-src 'self'; frame-ancestors 'none'" >> config/headers.conf`,"git add -A",'git commit -m "Repairs before the opening"',"shopctl build","shopctl deploy staging dist/tickets-1.0.0.bundle","tidewalk baseline -t https://staging.tickets.example"]},titleHtml:"Commit the repairs. Build, put it on staging, and scan <code>https://staging.tickets.example</code>. Repair the settings until no warning is left"},{id:"status",title:"Bring the list of threats up to date: what is proved is `Mitigated`, what is left as it is gets `Accepted` by the right person, and the two open ones get an owner",type:"simulated_state",condition:"card(list, status, mitigated) && card(rush, status, accepted) && card(rush, owner, Paige Riley) && card(forge, status, open) && card(forge, owner) && card(studio, status, open) && card(studio, owner)",see:{t:"Today, in three months, never",id:"s-today-in-three-months-never"},near:[{k:"if",cond:"card(forge, status, mitigated) || card(studio, status, mitigated)",html:"Has somebody built this already? A good plan is no proof. Set it back to <code>Open</code>, and give it an owner."},{k:"if",cond:"card(rush, status, accepted) && !card(rush, owner, Paige Riley)",html:"Who may accept a threat? Read the last lines of <code>docs/release-rules.md</code>."}],hints:["Which measure have you really built and tested today?","The rules say who may accept. That is an owner and a status.","List: <code>Mitigated</code>. Rush: <code>Accepted</code>, owner <code>Paige Riley</code>. The painted code and the account of the studio: <code>Open</code>, each with an owner."],learnHtml:"The list must say the truth, or nobody will read it again. One threat is closed, and you have a test that proves it. One is left as it is, and somebody must have decided that. Two wait, and each of them has a name.",answer:{steps:["List: <code>Mitigated</code>.","Rush: <code>Accepted</code>, owner <code>Paige Riley</code>.","The painted code and the account of the studio: <code>Open</code>, each with an owner."]},titleHtml:"Bring the list of threats up to date: what is proved is <code>Mitigated</code>, what is left as it is gets <code>Accepted</code> by the right person, and the two open ones get an owner"},{id:"sign",title:"Write the parts list `sbom.cdx.json`, and sign the bundle with the release key",type:"simulated_state",condition:"has(/home/learner/tickets/sbom.cdx.json, /CycloneDX[\\s\\S]*htmlwash@3\\.2\\.([4-9]|\\d\\d)/) && sealed(/home/learner/tickets/dist/tickets-1.0.0.bundle, /home/learner/tickets/dist/tickets-1.0.0.bundle.sig, /home/learner/keys/release.pub) || has(/home/learner/tickets/sbom.cdx.json, /CycloneDX[\\s\\S]*htmlwash@3\\.2\\.([4-9]|\\d\\d)/) && sealed(/home/learner/tickets/dist/tickets-1.0.1.bundle, /home/learner/tickets/dist/tickets-1.0.1.bundle.sig, /home/learner/keys/release.pub)",see:{t:"The way through",id:"s-the-way-through"},near:[{k:"if",cond:"exists(/home/learner/tickets/dist/tickets-1.0.0.bundle.sig) && !exists(/home/learner/tickets/sbom.cdx.json)",html:"The bundle is signed. The parts list is still missing."},{k:"if",cond:"exists(/home/learner/tickets/dist/tickets-1.0.0.bundle.sig)",html:"Does the signature still fit? Whoever builds again must sign again."},{k:"prog",name:"seal"}],hints:["<code>partslist . -o cyclonedx-json=sbom.cdx.json</code>","The key is <code>~/keys/release.key</code>. Its password stands in the rules.","<code>seal sign-blob --key ~/keys/release.key --bundle dist/tickets-1.0.0.bundle.sig dist/tickets-1.0.0.bundle</code>"],learnHtml:"What was tested is what will be delivered, exactly this file. The parts list stays beside it for the day on which a new hole becomes known. The release key belongs to Harbourline and not to the studio.",answer:{cmds:["partslist . -o cyclonedx-json=sbom.cdx.json","seal sign-blob --key ~/keys/release.key --bundle dist/tickets-1.0.0.bundle.sig dist/tickets-1.0.0.bundle"]},titleHtml:"Write the parts list <code>sbom.cdx.json</code>, and sign the bundle with the release key"},{id:"live",title:"Bring it to production",type:"simulated_state",condition:"siteclean(production) && sitehasLike(production, shop/office.py, /PermissionError/) && sitehasLike(production, shop/pay.py, /environ|getenv/)",see:{t:"The way through",id:"s-the-way-through"},near:[{k:"if",cond:"refused == nosig",html:"There is no file with the signature beside the bundle. Sign it first."},{k:"if",cond:"refused == badsig",html:"The signature does not fit to this file. Has it been built again since? Sign it once more, with the release key."},{k:"prog",name:"shopctl"}],hints:["The same command as for staging, with another goal.","The signature must lie beside the bundle, with <code>.sig</code> at the end.","<code>shopctl deploy production dist/tickets-1.0.0.bundle</code>"],learnHtml:"Production checks the signature and nothing else. Everything that you have seen today is in this one file. If it is refused, do not look for a way around the check. Look for the reason.",answer:{cmds:["shopctl deploy production dist/tickets-1.0.0.bundle"]},titleHtml:"Bring it to production"},{id:"rep",title:"Write the report for Mary",type:"simulated_state",condition:"report.ok",see:{t:"The answer",id:"s-the-answer"},near:[],hints:["Open <code>Incident Report</code>. Two answers stand in the threat list, one in the design.","No scan has found the open list. What did the scans not know?","Worst threat: the open list. Reason: a missing check has no pattern. To replace: the live key. To remove: date of birth. Accepted by: Paige Riley.","The answer: open with the repaired and signed version. Next time: threat model and rules at the start."],learnHtml:"Mary has no time for technical words, and she will not open the shop without your answer. Everything that the form asks you have seen today. The last question is the most important one, because it saves the next project.",answer:{steps:["The answer: open with the repaired and signed version.","Next time: threat model and rules at the start."]},titleHtml:"Write the report for Mary"}],flags:[],quiz:[{id:"q1",prompt:'The studio says: "Nobody has ever found anything in our work." What is the best question?',options:["Who has looked, when, and how?","Can you give us that in writing, with a stamp and a signature?","Congratulations, how do you do it?","Are you sure?"],correct:0,explanation:"No findings can mean two things: nothing is there, or nobody has looked. Ask for the threat model, the last scan and the last penetration test.",promptHtml:"The studio says: &quot;Nobody has ever found anything in our work.&quot; What is the best question?",optionsHtml:["Who has looked, when, and how?","Can you give us that in writing, with a stamp and a signature?","Congratulations, how do you do it?","Are you sure?"],explHtml:"No findings can mean two things: nothing is there, or nobody has looked. Ask for the threat model, the last scan and the last penetration test."},{id:"q2",prompt:"Two threats are still open on Saturday. Why may the shop open all the same?",options:["Because nobody will notice","Because the posters are already hanging, and nobody wants to tell the visitors","They are below the limit, and somebody owns them","It may not"],correct:2,explanation:"Without risk, nothing is ever opened. The rules were made before the pressure came, and the two have names and will be answered within three months.",promptHtml:"Two threats are still open on Saturday. Why may the shop open all the same?",optionsHtml:["Because nobody will notice","Because the posters are already hanging, and nobody wants to tell the visitors","They are below the limit, and somebody owns them","It may not"],explHtml:"Without risk, nothing is ever opened. The rules were made before the pressure came, and the two have names and will be answered within three months."},{id:"q3",prompt:"Which work of today would have been unnecessary with a threat model at the start?",options:["The repair of the open list","The parts list","The signature of the bundle","The scan of staging, because a good design has no wrong settings"],correct:0,explanation:'"Who may see this list?" is a question of one minute in front of the drawing. The other three belong to each release, also after the best design.',promptHtml:"Which work of today would have been unnecessary with a threat model at the start?",optionsHtml:["The repair of the open list","The parts list","The signature of the bundle","The scan of staging, because a good design has no wrong settings"],explHtml:"&quot;Who may see this list?&quot; is a question of one minute in front of the drawing. The other three belong to each release, also after the best design."},{id:"q4",prompt:"The key was in the first commit of the studio. You have removed it from the code. What is still to do?",options:["Replace it at Tidepay, because the history and the studio still have it","Write it into the design document, so that it is not lost for the team","Nothing","Make the key longer"],correct:0,explanation:"A key that somebody else has seen is no secret. The new one goes into the environment of the server, and nowhere else.",promptHtml:"The key was in the first commit of the studio. You have removed it from the code. What is still to do?",optionsHtml:["Replace it at Tidepay, because the history and the studio still have it","Write it into the design document, so that it is not lost for the team","Nothing","Make the key longer"],explHtml:"A key that somebody else has seen is no secret. The new one goes into the environment of the server, and nowhere else."},{id:"q5",prompt:"What do you want to have in the contract with the next studio?",options:["That they must use the newest technology everywhere, and only the best people","That they never make mistakes","Requirements that can be tested, and proof with each delivery","That they are liable for everything"],correct:2,explanation:"Security requirements, a threat model, results of the scans, a parts list, a time for repairs, and a contact for reports. What stands in no contract is delivered by chance.",promptHtml:"What do you want to have in the contract with the next studio?",optionsHtml:["That they must use the newest technology everywhere, and only the best people","That they never make mistakes","Requirements that can be tested, and proof with each delivery","That they are liable for everything"],explHtml:"Security requirements, a threat model, results of the scans, a parts list, a time for repairs, and a contact for reports. What stands in no contract is delivered by chance."}],groups:[{title:"Read and draw",checks:["data","draw"]},{title:"Decide",checks:["file","rate","answer"]},{title:"Repair and prove",checks:["key","code","part","list","stage"]},{title:"The decision",checks:["status","sign","live","rep"]}],walk:`<ol>
<li>The <strong>date of birth</strong>.</li>
<li>Process <code>Scanner</code>, external entity <code>Guide</code>, three arrows.</li>
<li>List: Ticket shop, Information disclosure. Forged code: Scanner, Spoofing. Rush: Ticket shop, Denial of service. Studio: Repudiation.</li>
<li>5 and 3, 3 and 2, 2 and 1, 3 and 2.</li>
<li>The rush is accepted, the others are mitigated.</li>
<li><code>os.environ[&quot;TIDEPAY_KEY&quot;]</code> in <code>shop/pay.py</code>.</li>
<li>A question mark and <code>(name,)</code> in <code>shop/search.py</code>.</li>
<li><code>htmlwash==3.2.4</code>.</li>
<li>The check in <code>shop/office.py</code>, see above.</li>
<li><code>debug = false</code>, two more headers, build, deploy, scan.</li>
<li>List: <code>Mitigated</code>. Rush: <code>Accepted</code>, Paige Riley. The other two: an owner each.</li>
<li><code>partslist</code>, then <code>seal sign-blob</code> with <code>~/keys/release.key</code>.</li>
<li><code>shopctl deploy production</code>.</li>
<li>The report: open, with the repaired and signed version.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How all parts of this module fit together</li>
<li>How to decide under pressure, with rules that were made before</li>
<li>How to prove that something is repaired</li>
<li>How to give a clear answer</li>
</ul>
<h2 id="s-the-case">The case</h2>
<p>Harbourline shows visitors the harbour from the water. From Saturday on, there are tickets on the internet. A studio has built the shop. Today is Wednesday, and nobody from the security team has seen it before. You will meet this situation often: the date is fixed, everybody is nervous, and you come last.</p>
<p>You have three things: the <strong>design</strong> (<code>docs/design.md</code>), the <strong>code</strong>, and the <strong>rules of the house</strong> (<code>docs/release-rules.md</code>). The rules were written long before. That is their value: nobody can say that they were made against this project.</p>
<h2 id="s-the-way-through">The way through</h2>
<p>Go from the large to the small, as you have learned it. If you begin with the scans, you repair little things while the front door is open.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Question</th>
<th>From lab</th>
</tr>
</thead>
<tbody><tr>
<td>1. Read the design</td>
<td>What data, who, what for? What is not needed?</td>
<td>2, 9</td>
</tr>
<tr>
<td>2. Complete the drawing</td>
<td>What is missing?</td>
<td>3</td>
</tr>
<tr>
<td>3. Threats, letters, numbers</td>
<td>What can go wrong, how bad is it?</td>
<td>4, 5</td>
</tr>
<tr>
<td>4. Four responses</td>
<td>Eliminate, mitigate, transfer, accept</td>
<td>5</td>
</tr>
<tr>
<td>5. Code</td>
<td>Keys, patterns, parts, and what no scan sees</td>
<td>10, 12</td>
</tr>
<tr>
<td>6. Staging</td>
<td>How does it look from outside?</td>
<td>11</td>
</tr>
<tr>
<td>7. Up to date</td>
<td>What is proved, what is accepted, who owns the rest?</td>
<td>5</td>
</tr>
<tr>
<td>8. Release</td>
<td>Parts list, signature, production</td>
<td>11</td>
</tr>
<tr>
<td>9. Answer</td>
<td>Yes or no, and under which conditions</td>
<td></td>
</tr>
</tbody></table></div>
<h2 id="s-data-that-nobody-needs">Data that nobody needs</h2>
<p>The first question to every form: <strong>what do we do with this answer?</strong> If nobody knows, the field goes. Data that you do not have cannot be stolen, need not be protected, and nobody has to be told when it is lost. Data protection laws ask for this as well: they call it <em>data minimisation</em>.</p>
<h2 id="s-today-in-three-months-never">Today, in three months, never</h2>
<p>A list of threats is not a list of excuses, and not a list of reasons to stop everything. The rules divide it in three:</p>
<ul>
<li><strong>Ten points or more: today.</strong> No release before this is closed, with proof.</li>
<li><strong>Five to nine: an owner and a date.</strong> It may wait, but it may not be forgotten.</li>
<li><strong>Four or less: may be accepted</strong>, by the person who is allowed to.</li>
</ul>
<p>&quot;May we open?&quot; then has an answer that does not depend on who speaks loudest.</p>
<h2 id="s-proof-for-each-repair">Proof for each repair</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Repair</th>
<th>Proof</th>
</tr>
</thead>
<tbody><tr>
<td>The key is out of the code</td>
<td><code>gullwatch dir -v .</code> finds nothing</td>
</tr>
<tr>
<td>The command is built with a parameter</td>
<td><code>reefscan scan --error shop/</code> ends with 0</td>
</tr>
<tr>
<td>The part is new</td>
<td><code>cargocheck fs --severity HIGH,CRITICAL --exit-code 1 .</code> ends with 0</td>
</tr>
<tr>
<td>Only the office sees the list</td>
<td><code>./test.sh</code>: a visitor is refused, and nobody is refused, too</td>
</tr>
<tr>
<td>The settings are right</td>
<td><code>tidewalk baseline -t https://staging.tickets.example</code> ends with 0</td>
</tr>
<tr>
<td>This version, and no other one</td>
<td>The signature, checked by production</td>
</tr>
</tbody></table></div>
<p>A check of the rights has this shape. Think of three people: the right one, the wrong one, and <strong>nobody</strong>, somebody who is not signed in at all:</p>
<pre><code class="language-python">def passengers(db, user, day):
    &quot;&quot;&quot;The list of all passengers of a day, for the office&quot;&quot;&quot;
    if not user or user.get(&quot;role&quot;) != &quot;office&quot;:
        raise PermissionError(&quot;only for the office&quot;)
    return db.execute(&quot;SELECT name, mail FROM tickets WHERE day = ?&quot;, (day,)).fetchall()
</code></pre>
<h2 id="s-the-key-and-the-history">The key and the history</h2>
<p>You remove the key from the code. It is still in the first commit, and on the computers of the studio. So it must be <strong>replaced</strong> at the payment service. You cannot do that from here. That is why it stands in your report, and somebody must confirm it.</p>
<h2 id="s-the-answer">The answer</h2>
<p>Mary does not want to hear about headers and hashes. She wants to know: may we open? A good answer has four parts, in this order:</p>
<ol>
<li><strong>Yes or no</strong>, in the first sentence.</li>
<li><strong>What had to be done</strong>, in one or two sentences.</li>
<li><strong>What is left</strong>, who has accepted it, and who owns the rest.</li>
<li><strong>What should be different next time.</strong></li>
</ol>
<p>And stay friendly with the studio. They have delivered what was ordered. In the order, there was not one word about security.</p>
<h2 id="s-commands-of-the-last-labs">Commands of the last labs</h2>
<pre><code>gullwatch dir -v .
reefscan scan shop/
cargocheck fs .
./test.sh
shopctl build
shopctl deploy staging dist/tickets-1.0.0.bundle
tidewalk baseline -t https://staging.tickets.example
partslist . -o cyclonedx-json=sbom.cdx.json
seal sign-blob --key ~/keys/release.key --bundle FILE.sig FILE
shopctl deploy production FILE
</code></pre>
<p>The table with all headers and settings is in the lesson of lab 11. For <code>config/headers.conf</code> you need, among others:</p>
<pre><code>X-Frame-Options: DENY
Content-Security-Policy: default-src &#39;self&#39;; frame-ancestors &#39;none&#39;
</code></pre>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/projects/ssdf" target="_blank" rel="noopener noreferrer">NIST SP 800-218, the Secure Software Development Framework</a></li>
<li><a href="https://www.cisa.gov/securebydesign" target="_blank" rel="noopener noreferrer">CISA: Secure by Design</a></li>
<li><a href="https://threatmodelingmanifesto.org/" target="_blank" rel="noopener noreferrer">Threat Modeling Manifesto</a></li>
</ul>
`,module:"29-threat-modelling"}]};export{o as default};
