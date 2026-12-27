import"./chunk.JYSITELL.js";var o={id:"03-linux-administration",number:3,title:"Linux administration",tagline:"Keep a server running, find out why it stopped, and decide who gets in.",skills:["Services and schedules","Logs","Accounts and SSH","Packages","Disks","Network and firewall","Performance","Hardening","Backups"],summary:"Defending a server starts with running one. You keep services alive, read what the machine tells you, manage people, disks and networks, harden the system, and then survive a very bad Monday.",qc:[20,18,17,14,9,9,5],rabbits:[{id:"hollywood",title:"I'm in",story:"In films, someone types very fast, green text flies past, and they say: I'm in. In real life you wait for a login prompt, mistype your password, and fix a config file. It is less exciting, and it works.",clue:"Type what people in films do with computers.",when:"tried(/^(sudo )?(hack|hackerman|hollywood)\\b/i)",link:["Pretend to be in a film","https://hackertyper.net/"],clueHtml:"Type what people in films do with computers."},{id:"bofh",title:"The worst operator of all",story:"Getting rid of ops? You sound like the Bastard Operator From Hell. In these comic stories, written since the 1990s, a system administrator takes revenge on everyone who dares to ask for help.",clue:"ops is your boss on this server. Try to throw ops out.",when:"tried(/^(sudo )?(userdel|deluser|pkill|killall|usermod -L|passwd -l)\\b.*\\bops\\b/)",link:["Who is he?","https://en.wikipedia.org/wiki/Bastard_Operator_From_Hell"],clueHtml:"ops is your boss on this server. Try to throw ops out."},{id:"wall",title:"The server behind the wall",story:"This one has been up for 41 days. A story from 2001 tells of a university server that ran for four years without anyone knowing where it was. They followed the cable, and found it behind a wall that builders had closed around it.",clue:"Ask the server how long it has been awake.",when:"ran(uptime)",clueHtml:"Ask the server how long it has been awake."}],labs:[{schema_version:1,id:"01-services",title:"Services that stay up",summary:"Find out what runs on a server, repair what does not, and write a service of your own.",track:"core",difficulty:"intermediate",estimated_minutes:40,tags:["linux","systemd","services","nginx"],objectives:["Read the state of a service","Find out why a service failed","Control what starts at boot","Write a unit file"],standards:{mitre_attack:["T1543.002","T1569.002"],nist:["SP 800-123"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0},apps:["terminal","editor","files","taskmgr","logview","guide"],open:["terminal"],banner:!1,notify:{title:"Welcome to the operations team",body:"From ops: You look after files01 this week. The berth board in the hall is dark. Please start there. Your sudo password is still shellschool.",icon:"report"},users:{tide:{uid:998,home:"/nonexistent",shell:"/usr/sbin/nologin"},"svc-board":{uid:997,home:"/nonexistent",shell:"/usr/sbin/nologin"}},files:[{path:"/usr/lib/systemd/system/berth-board.service",owner:"root",age:60,content:`[Unit]
Description=Berth board in the main hall
After=network-online.target

[Service]
User=svc-board
ExecStart=/opt/berth-board/board --config /etc/berth-board/board.conf
Restart=on-failure

[Install]
WantedBy=multi-user.target
`},{path:"/opt/berth-board/board",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE3%",age:60},{path:"/etc/berth-board/board.conf.example",owner:"root",content:`# Berth board
# Copy this file to board.conf
screen = main-hall
refresh_seconds = 30
source = http://api.harbourline.lab/v2/berths
`,age:60},{path:"/usr/lib/systemd/system/report-mailer.service",owner:"root",age:90,content:`[Unit]
Description=Sends the daily shipping report

[Service]
ExecStart=/opt/report-mailer/mailer --daemon
Restart=on-failure

[Install]
WantedBy=multi-user.target
`},{path:"/opt/report-mailer/mailer",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE4%",age:90},{path:"/usr/lib/systemd/system/fax-gateway.service",owner:"root",age:900,content:`[Unit]
Description=Fax gateway (nobody has used this since 2019)

[Service]
ExecStart=/opt/fax/faxd -p 4559
Restart=always

[Install]
WantedBy=multi-user.target
`},{path:"/opt/fax/faxd",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE5%",age:900},{path:"/opt/tide-watch/tide-watch.sh",owner:"root",mode:"755",age:1,content:`#!/bin/bash
# Watches the tide sensor. Runs until somebody stops it.
while true; do
    sleep 60
done
`},{path:"/etc/nginx/sites-available/berths",owner:"root",age:0,content:`server {
    listen 80;
    server_name berths.harbourline.lab
    root /srv/www/berths;
    index index.html;
}
`},{path:"/etc/nginx/sites-enabled/berths",link:"../sites-available/berths",owner:"root"},{path:"/srv/www/berths/index.html",owner:"deploy",group:"www-data",content:`<h1>Berths today</h1>
`}],services:[{unit:"berth-board",state:"failed",since:"2h",enabled:!0,id:"board",needs:[{file:"/etc/berth-board/board.conf",say:["Berth board 3.2 starting","FATAL cannot open /etc/berth-board/board.conf: No such file or directory"]}],hello:["Berth board 3.2 starting","Showing 6 berths on screen main-hall"]},{unit:"report-mailer",state:"active",since:"12d",id:"mailer",hello:["Waiting for 06:00"]},{unit:"fax-gateway",state:"active",since:"41d",enabled:!0,id:"faxd",ports:[{port:4559}]},{unit:"tide-watch",id:"tide-watch.sh"}]},checks:[{id:"st",title:"Look at the state of the web server, `nginx`",type:"simulated_state",condition:"typed(/^(sudo )?systemctl status nginx/)",see:{t:"Read the status",id:"s-read-the-status"},near:[{k:"cmd",re:"^service nginx status",fl:"",html:"That is the older command, and it works. Now try the modern one: <code>systemctl status nginx</code>."},{k:"prog",name:"systemctl"}],hints:["The command to control services is <code>systemctl</code>. One of its words shows the state.","Write <code>systemctl status</code> and then the name of the service.","Type <code>systemctl status nginx</code>. Look for the green words <strong>active (running)</strong>."],learnHtml:"A <strong>service</strong> is a program that works in the background. <code>systemctl status</code> shows if it runs, since when, and what it said last. You do not need <code>sudo</code> to look.",answer:{cmds:["systemctl status nginx"]},titleHtml:"Look at the state of the web server, <code>nginx</code>"},{id:"failed",title:"Which service on this server has failed?",type:"answer_submitted",prompt:"Service name",accept:["berth-board","berth-board.service"],see:{t:"What a service is",id:"s-what-a-service-is"},near:[{k:"ans",v:"nginx",html:"That one is running. Type <code>systemctl --failed</code>."},{k:"ans",v:"fax-gateway",html:"It is old, but it runs. Type <code>systemctl --failed</code>."}],hints:["<code>systemctl</code> can list only what is broken. The option is one plain word.","Type <code>systemctl --failed</code>. The name is at the start of the red line.","It is <strong>berth-board</strong>. The board in the hall is dark because of it."],learnHtml:"A service that stopped with an error is called <strong>failed</strong>. systemd keeps a list of them. This is the first thing to check on any server.",answer:{v:"berth-board"},titleHtml:"Which service on this server has failed?"},{id:"boot",title:"Three of these start by themselves after a restart: `cron`, `ssh`, `report-mailer` and `nginx`. Which one does not?",type:"answer_submitted",prompt:"Service name",accept:["report-mailer","report-mailer.service"],see:{t:"Start, stop and boot",id:"s-start-stop-and-boot"},near:[{k:"ans",v:"nginx",html:"That one says enabled. Compare the order of the names with the order of the answers."},{k:"ans",v:"cron",html:"That one says enabled. Compare the order of the names with the order of the answers."},{k:"ans",v:"ssh",html:"That one says enabled. Compare the order of the names with the order of the answers."}],hints:["Ask systemd: &quot;is it enabled?&quot; You can give several names at once.","<code>systemctl is-enabled cron ssh report-mailer nginx</code> prints one word for each, in the same order.","The third answer is &quot;disabled&quot;, so it is <strong>report-mailer</strong>."],learnHtml:"Running now and starting at boot are two different things. A service can run today and be gone after the next restart. <code>is-enabled</code> tells you which ones come back.",answer:{v:"report-mailer"},titleHtml:"Three of these start by themselves after a restart: <code>cron</code>, <code>ssh</code>, <code>report-mailer</code> and <code>nginx</code>. Which one does not?"},{id:"why",title:"Read the log of `berth-board`. Which file is it missing?",type:"answer_submitted",prompt:"Full path",accept:["/etc/berth-board/board.conf","board.conf"],see:{t:"Why did it fail?",id:"s-why-did-it-fail"},near:[{k:"ans",v:"/opt/berth-board/board",html:"That is the program, and it exists. Look for the line that says FATAL."},{k:"ans",v:"/etc/berth-board/board.conf.example",html:"That one exists. Which name does the program look for?"}],hints:["The reason is in the log of the service, not in the list of failed services.","<code>journalctl -u berth-board -n 20</code> shows the last 20 lines. Look for the word FATAL.","It cannot open <strong>/etc/berth-board/board.conf</strong>."],learnHtml:"Everything that a service prints goes into the <strong>journal</strong>. <code>journalctl -u</code> shows the lines of one service. The program usually says itself what is wrong.",answer:{v:"/etc/berth-board/board.conf"},titleHtml:"Read the log of <code>berth-board</code>. Which file is it missing?"},{id:"fix",title:"Give it that file, and start it",detail:"An example file lies in the same folder.",type:"simulated_state",condition:"active(berth-board)",see:{t:"Why did it fail?",id:"s-why-did-it-fail"},near:[{k:"if",cond:"exists(/etc/berth-board/board.conf) && !active(berth-board)",html:"The file is there now. Start the service with <code>sudo systemctl start berth-board</code>."},{k:"cmd",re:"^cp .*board",fl:"",html:"<code>/etc</code> belongs to root. Put <code>sudo</code> in front."},{k:"cmd",re:"systemctl (re)?start berth",fl:"",html:"It still fails. Check with <code>systemctl status berth-board</code>: the file is not there yet."}],hints:["Look into the folder first: <code>ls /etc/berth-board</code>.","Copy <code>board.conf.example</code> to <code>board.conf</code>, with <code>sudo cp</code>. Then start the service.","<code>sudo cp /etc/berth-board/board.conf.example /etc/berth-board/board.conf</code>, then <code>sudo systemctl start berth-board</code>. The password is <code>shellschool</code>."],learnHtml:"Many programs come with an example of their settings. You copy it to the real name and adjust it. The folder <code>/etc</code> belongs to root, so you need <code>sudo</code>.",answer:{cmds:["sudo cp /etc/berth-board/board.conf.example /etc/berth-board/board.conf","sudo systemctl start berth-board"]},titleHtml:"Give it that file, and start it",detailHtml:"An example file lies in the same folder."},{id:"test",title:"A colleague changed the `nginx` configuration and went on holiday. Test it, repair it, and load it without a restart",detail:"The new file is `/etc/nginx/sites-available/berths`.",type:"simulated_state",condition:"nginx-test == ok && unit-reloaded == nginx.service && has(/etc/nginx/sites-available/berths, /server_name[^;]*;/)",see:{t:"Start, stop and boot",id:"s-start-stop-and-boot"},near:[{k:"if",cond:"nginx-test == bad && !has(/etc/nginx/sites-available/berths, /server_name[^;]*;/)",html:"nginx found a mistake near line 4. Look at the end of the line before it: <code>server_name</code> needs a semicolon."},{k:"if",cond:"has(/etc/nginx/sites-available/berths, /server_name[^;]*;/) && nginx-test != ok",html:"The semicolon is there. Test again with <code>sudo nginx -t</code>."},{k:"if",cond:"nginx-test == ok && has(/etc/nginx/sites-available/berths, /server_name[^;]*;/)",html:"The test is fine. Now load it: <code>sudo systemctl reload nginx</code>."},{k:"cmd",re:"^nginx -t",fl:"",html:"Only root can test it. Put <code>sudo</code> in front."},{k:"cmd",re:"systemctl restart nginx",fl:"",html:"That works, but it cuts off everyone for a moment. The task asks for <code>reload</code>."}],hints:["Run <code>sudo nginx -t</code> and read the line that it complains about. The mistake is often one line earlier.","In nginx, every setting ends with a semicolon. Open the file with <code>sudo nano /etc/nginx/sites-available/berths</code> and look at <code>server_name</code>.","Add <code>;</code> after <code>berths.harbourline.lab</code>, save, run <code>sudo nginx -t</code> again, then <code>sudo systemctl reload nginx</code>."],learnHtml:"A web server with a broken configuration does not come back after a restart. So you <strong>test</strong> first. <code>sudo nginx -t</code> names the file and the line. Then <code>reload</code> takes the new settings without a break.",answer:{cmds:["sudo sed -i 's/harbourline.lab$/harbourline.lab;/' /etc/nginx/sites-available/berths","sudo nginx -t","sudo systemctl reload nginx"]},titleHtml:"A colleague changed the <code>nginx</code> configuration and went on holiday. Test it, repair it, and load it without a restart",detailHtml:"The new file is <code>/etc/nginx/sites-available/berths</code>."},{id:"enable",title:"Make sure `report-mailer` starts at every boot",type:"simulated_state",condition:"enabled(report-mailer)",see:{t:"Start, stop and boot",id:"s-start-stop-and-boot"},near:[{k:"cmd",re:"^systemctl enable",fl:"",html:"This changes the system, so it needs <code>sudo</code>."},{k:"cmd",re:"systemctl (re)?start report",fl:"",html:"It was already running. This task is about the next boot: use <code>enable</code>."}],hints:["You are looking for the opposite of &quot;disabled&quot;.","<code>sudo systemctl enable</code> and the name of the service.","Type <code>sudo systemctl enable report-mailer</code>. It prints the link that it made."],learnHtml:"<code>enable</code> makes a link that systemd follows at every boot. It does not start the service now. This one is already running, so that is all it needs.",answer:{cmds:["sudo systemctl enable report-mailer"]},titleHtml:"Make sure <code>report-mailer</code> starts at every boot"},{id:"stop",title:"Nobody has sent a fax since 2019. Stop `fax-gateway`, and keep it from starting at boot",type:"simulated_state",condition:"!active(fax-gateway) && !enabled(fax-gateway)",see:{t:"Start, stop and boot",id:"s-start-stop-and-boot"},near:[{k:"if",cond:"!active(fax-gateway) && enabled(fax-gateway)",html:"It is stopped, but it would come back after a restart. Use <code>sudo systemctl disable fax-gateway</code> as well."},{k:"if",cond:"active(fax-gateway) && !enabled(fax-gateway)",html:"It will not start at boot any more, but it is still running. Stop it too."}],hints:["There are two parts: stop it now, and do not start it at boot.","You can do both with <code>disable</code> and the option <code>--now</code>.","Type <code>sudo systemctl disable --now fax-gateway</code>."],learnHtml:"Every service that nobody needs is one more door for an attacker. <code>disable</code> keeps it from starting at boot, and <code>--now</code> stops it at the same time.",answer:{cmds:["sudo systemctl disable --now fax-gateway"]},titleHtml:"Nobody has sent a fax since 2019. Stop <code>fax-gateway</code>, and keep it from starting at boot"},{id:"mask",title:"Block `fax-gateway` completely, so that nobody can start it by accident",type:"simulated_state",condition:"masked(fax-gateway)",see:{t:"Start, stop and boot",id:"s-start-stop-and-boot"},near:[{k:"cmd",re:"^systemctl mask",fl:"",html:"This changes the system, so it needs <code>sudo</code>."}],hints:["There is a stronger word than <code>disable</code>. It hides the service from everything.","The word is <code>mask</code>.","Type <code>sudo systemctl mask fax-gateway</code>. Try to start it afterwards, and see what happens."],learnHtml:"A disabled service can still be started by hand, or by another service. <code>mask</code> links it to <code>/dev/null</code>, so that nothing can start it. <code>unmask</code> takes that back.",answer:{cmds:["sudo systemctl mask fax-gateway"]},titleHtml:"Block <code>fax-gateway</code> completely, so that nobody can start it by accident"},{id:"unit",title:"Write `/etc/systemd/system/tide-watch.service`. It runs `/opt/tide-watch/tide-watch.sh` as the user `tide`, and always restarts",type:"simulated_state",condition:"has(/etc/systemd/system/tide-watch.service, /^\\s*ExecStart=\\/opt\\/tide-watch\\/tide-watch\\.sh/m) && has(/etc/systemd/system/tide-watch.service, /^\\s*User=tide\\s*$/m) && has(/etc/systemd/system/tide-watch.service, /^\\s*Restart=always/m) && has(/etc/systemd/system/tide-watch.service, /WantedBy=multi-user\\.target/)",see:{t:"Write a unit file",id:"s-write-a-unit-file"},near:[{k:"if",cond:"exists(/etc/systemd/system/tide-watch.service) && !has(/etc/systemd/system/tide-watch.service, /^\\s*User=tide\\s*$/m)",html:"The file is there, but it does not say who runs it. Add <code>User=tide</code> under <code>[Service]</code>."},{k:"if",cond:"exists(/etc/systemd/system/tide-watch.service) && !has(/etc/systemd/system/tide-watch.service, /ExecStart=\\/opt/)",html:"The file is there, but <code>ExecStart=</code> with the full path is missing."},{k:"if",cond:"exists(/etc/systemd/system/tide-watch.service) && !has(/etc/systemd/system/tide-watch.service, /Restart=always/)",html:"Nearly. Add <code>Restart=always</code> under <code>[Service]</code>."},{k:"if",cond:"exists(/etc/systemd/system/tide-watch.service) && !has(/etc/systemd/system/tide-watch.service, /WantedBy=multi-user\\.target/)",html:"Nearly. <code>[Install]</code> needs <code>WantedBy=multi-user.target</code>, or it cannot be enabled."},{k:"cmd",re:"^nano .*systemd",fl:"",html:"That folder belongs to root. Open the file with <code>sudo nano</code>."}],hints:["Open the new file with <code>sudo nano /etc/systemd/system/tide-watch.service</code>. You need three headings in square brackets.","Under <code>[Service]</code> write <code>User=tide</code>, <code>ExecStart=/opt/tide-watch/tide-watch.sh</code> and <code>Restart=always</code>. Under <code>[Install]</code> write <code>WantedBy=multi-user.target</code>.","The file, line by line: <code>[Unit]</code>, <code>Description=Tide watch</code>, <code>[Service]</code>, <code>User=tide</code>, <code>ExecStart=/opt/tide-watch/tide-watch.sh</code>, <code>Restart=always</code>, <code>[Install]</code>, <code>WantedBy=multi-user.target</code>. Save with Ctrl+O and Enter, leave with Ctrl+X."],learnHtml:"A <strong>unit file</strong> tells systemd what to start and how. It has three parts: <code>[Unit]</code> describes it, <code>[Service]</code> says what to run and as whom, and <code>[Install]</code> says when. The lesson has a complete example.",answer:{cmds:["printf '[Unit]\\nDescription=Tide watch\\n\\n[Service]\\nUser=tide\\nExecStart=/opt/tide-watch/tide-watch.sh\\nRestart=always\\n\\n[Install]\\nWantedBy=multi-user.target\\n' | sudo tee /etc/systemd/system/tide-watch.service"]},titleHtml:"Write <code>/etc/systemd/system/tide-watch.service</code>. It runs <code>/opt/tide-watch/tide-watch.sh</code> as the user <code>tide</code>, and always restarts"},{id:"run",title:"Start your service now and at every boot",type:"simulated_state",condition:"active(tide-watch) && enabled(tide-watch)",see:{t:"Write a unit file",id:"s-write-a-unit-file"},near:[{k:"if",cond:"active(tide-watch) && !enabled(tide-watch)",html:"It runs, but only until the next restart. Enable it too."},{k:"if",cond:"enabled(tide-watch) && !active(tide-watch)",html:"It will start at boot, but it does not run now. Start it too."},{k:"if",cond:"failed(tide-watch)",html:"It failed. <code>systemctl status tide-watch</code> shows why. Check the path and the user in your file."}],hints:["First let systemd read your new file. Then start and enable it with one command.","<code>sudo systemctl daemon-reload</code> comes first. Then <code>enable</code> with the option that also starts it.","<code>sudo systemctl daemon-reload</code>, then <code>sudo systemctl enable --now tide-watch</code>. Check with <code>systemctl status tide-watch</code>."],learnHtml:"systemd keeps its own copy of all unit files. <code>daemon-reload</code> makes it read them again. After that, <code>enable --now</code> starts your service and also plans it for every boot.",answer:{cmds:["sudo systemctl daemon-reload","sudo systemctl enable --now tide-watch"]},titleHtml:"Start your service now and at every boot"},{id:"kill",title:"Kill its process, and watch it come back",type:"simulated_state",condition:"revived == tide-watch.service",see:{t:"Write a unit file",id:"s-write-a-unit-file"},near:[{k:"cmd",re:"^p?kill .*(tide|\\d)",fl:"",html:"It belongs to another user, so you need <code>sudo</code>."},{k:"cmd",re:"systemctl stop tide",fl:"",html:"A normal stop is not a crash, so it stays down. Start it again, then kill its process."},{k:"if",cond:"!active(tide-watch)",html:"It is not running at the moment. Start it with <code>sudo systemctl start tide-watch</code>."}],hints:["Find its process first: <code>pgrep -a tide-watch</code>, or read the Main PID in the status.","End it the hard way, with signal 9. <code>pkill -9</code> works by name, and it needs <code>sudo</code>.","Type <code>sudo pkill -9 tide-watch</code>, wait a second, then type <code>systemctl status tide-watch</code>. The PID is new."],learnHtml:"<code>Restart=always</code> means that systemd brings the program back, whatever happens. The only way to believe that is to try it.",answer:{cmds:["sudo pkill -9 tide-watch"]},titleHtml:"Kill its process, and watch it come back"},{id:"drop",title:"Let `harbour-sync` wait 30 seconds before it restarts, without touching its original file",detail:"`sudo systemctl edit harbour-sync`",type:"simulated_state",condition:"has(/etc/systemd/system/harbour-sync.service.d/override.conf, /\\[Service\\][\\s\\S]*RestartSec=30/)",see:{t:"Change a unit safely",id:"s-change-a-unit-safely"},near:[{k:"if",cond:"exists(/etc/systemd/system/harbour-sync.service.d/override.conf) && !has(/etc/systemd/system/harbour-sync.service.d/override.conf, /\\[Service\\]/)",html:"The heading <code>[Service]</code> is missing above your line."},{k:"cmd",re:"nano .*\\/usr\\/lib\\/systemd",fl:"",html:"That is the original file. Leave it alone, and use <code>sudo systemctl edit harbour-sync</code>."},{k:"cmd",re:"^systemctl edit",fl:"",html:"This changes the system, so it needs <code>sudo</code>."}],hints:["Use <code>sudo systemctl edit harbour-sync</code>. It opens an editor. Write between the comments.","A drop-in needs the heading as well. So two lines: <code>[Service]</code> and then the setting.","<code>sudo systemctl edit harbour-sync</code>, write <code>[Service]</code> and below it <code>RestartSec=30</code>, then Ctrl+O, Enter, Ctrl+X. <code>systemctl cat harbour-sync</code> shows both files."],learnHtml:"This unit came with a package. If you change the original, the next update overwrites your work. <code>systemctl edit</code> makes a small extra file, and only the lines in it are different.",answer:{steps:["<code>sudo systemctl edit harbour-sync</code>, write <code>[Service]</code> and below it <code>RestartSec=30</code>, then Ctrl+O, Enter, Ctrl+X.","<code>systemctl cat harbour-sync</code> shows both files."]},titleHtml:"Let <code>harbour-sync</code> wait 30 seconds before it restarts, without touching its original file",detailHtml:"<code>sudo systemctl edit harbour-sync</code>"}],flags:[],quiz:[{id:"q1",prompt:"`systemctl start app` prints nothing. What do you know now?",options:["That it was already running","The service works","That systemd tried. Check with status","That it starts at boot"],correct:2,explanation:"Many services report success as soon as the process exists. It can still die a moment later, so look at `systemctl status`.",promptHtml:"<code>systemctl start app</code> prints nothing. What do you know now?",optionsHtml:["That it was already running","The service works","That systemd tried. Check with status","That it starts at boot"],explHtml:"Many services report success as soon as the process exists. It can still die a moment later, so look at <code>systemctl status</code>."},{id:"q2",prompt:"What is the difference between `start` and `enable`?",options:["start is only for root","start is for now, enable is for the next boot","None","enable needs no root"],correct:1,explanation:"`enable --now` does both at once.",promptHtml:"What is the difference between <code>start</code> and <code>enable</code>?",optionsHtml:["start is only for root","start is for now, enable is for the next boot","None","enable needs no root"],explHtml:"<code>enable --now</code> does both at once."},{id:"q3",prompt:"You changed a unit file. The service still behaves as before. What did you forget?",options:["To run chmod","`systemctl daemon-reload`, then a restart of the service","To restart the computer","To log out"],correct:1,explanation:"systemd keeps unit files in memory. It reads them again when you ask for it.",promptHtml:"You changed a unit file. The service still behaves as before. What did you forget?",optionsHtml:["To run chmod","<code>systemctl daemon-reload</code>, then a restart of the service","To restart the computer","To log out"],explHtml:"systemd keeps unit files in memory. It reads them again when you ask for it."},{id:"q4",prompt:"Why should a service not run as root?",options:["Logs would be empty","It would be slower","If someone breaks into it, they are root at once","root has no home folder"],correct:2,explanation:"A `User=` line limits the damage. Attackers also like to hide inside services, so an unknown unit file is worth a look.",promptHtml:"Why should a service not run as root?",optionsHtml:["Logs would be empty","It would be slower","If someone breaks into it, they are root at once","root has no home folder"],explHtml:"A <code>User=</code> line limits the damage. Attackers also like to hide inside services, so an unknown unit file is worth a look."}],groups:[{title:"See what runs",checks:["st","failed","boot"]},{title:"Repair what is broken",checks:["why","fix","test"]},{title:"Decide what starts",checks:["enable","stop","mask"]},{title:"Make your own service",checks:["unit","run","kill","drop"]}],walk:`<ol>
<li><code>systemctl status nginx</code>, <code>q</code> if it fills the screen</li>
<li><code>systemctl --failed</code>: berth-board</li>
<li><code>systemctl is-enabled cron ssh report-mailer nginx</code>: the third is disabled</li>
<li><code>journalctl -u berth-board -n 20</code>: <code>/etc/berth-board/board.conf</code> is missing</li>
<li><code>cd /etc/berth-board</code>, <code>sudo cp board.conf.example board.conf</code>, <code>sudo systemctl start berth-board</code></li>
<li><code>sudo nginx -t</code> complains about line 4. The line above has no semicolon. Add it, test again, then <code>sudo systemctl reload nginx</code></li>
<li><code>sudo systemctl enable report-mailer</code></li>
<li><code>sudo systemctl disable --now fax-gateway</code></li>
<li><code>sudo systemctl mask fax-gateway</code></li>
<li><code>sudo nano /etc/systemd/system/tide-watch.service</code> with the lines from this lesson</li>
<li><code>sudo systemctl daemon-reload</code>, <code>sudo systemctl enable --now tide-watch</code></li>
<li><code>sudo pkill -9 tide-watch</code>, then <code>systemctl status tide-watch</code></li>
<li><code>sudo systemctl edit harbour-sync</code>, write <code>[Service]</code> and <code>RestartSec=30</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to see what runs on a server</li>
<li>How to find out why something stopped</li>
<li>How to decide what starts at boot</li>
<li>How to turn a script into a service</li>
</ul>
<h2 id="s-what-a-service-is">What a service is</h2>
<p>A <strong>service</strong> is a program that works in the background: a web server, a scheduler, a database. On most Linux systems, <strong>systemd</strong> starts them, watches them and restarts them. It is process number 1, the first program after the kernel.</p>
<p>You talk to it with <code>systemctl</code>. Reading is allowed for everyone. Changing something needs <code>sudo</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>systemctl status nginx</code></td>
<td>State, main process and the last log lines</td>
</tr>
<tr>
<td><code>systemctl list-units --type=service</code></td>
<td>Every service that is loaded</td>
</tr>
<tr>
<td><code>systemctl --failed</code></td>
<td>Only what is broken</td>
</tr>
<tr>
<td><code>systemctl is-active nginx</code></td>
<td>One word, good for scripts</td>
</tr>
<tr>
<td><code>systemctl cat nginx</code></td>
<td>The unit file, with all changes</td>
</tr>
<tr>
<td><code>systemctl show nginx -p MainPID</code></td>
<td>One single property</td>
</tr>
</tbody></table></div>
<h2 id="s-read-the-status">Read the status</h2>
<pre><code>● nginx.service - A high performance web server
     Loaded: loaded (/usr/lib/systemd/system/nginx.service; enabled; preset: enabled)
     Active: active (running) since Thu 2026-10-08 03:02:13 UTC; 1 month ago
   Main PID: 934 (nginx)
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Tells you</th>
</tr>
</thead>
<tbody><tr>
<td>Loaded</td>
<td>Where the unit file is, and if it starts at boot (<code>enabled</code>)</td>
</tr>
<tr>
<td>Active</td>
<td>What it does now, and since when</td>
</tr>
<tr>
<td>Main PID</td>
<td>The process that systemd watches</td>
</tr>
<tr>
<td>The lines at the end</td>
<td>What it said last. Often the reason is already here</td>
</tr>
</tbody></table></div>
<p><code>active (running)</code> is good. <code>inactive (dead)</code> means it was stopped. <code>failed</code> means it stopped by itself, with an error. <code>activating</code> for a long time means that it keeps trying.</p>
<h2 id="s-why-did-it-fail">Why did it fail?</h2>
<ol>
<li><code>systemctl status name</code> shows the exit code and the last lines.</li>
<li><code>journalctl -u name -n 50</code> shows more.</li>
<li><code>journalctl -xeu name</code> jumps to the end and adds explanations.</li>
</ol>
<p>Typical exit codes from systemd itself:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Status</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>203/EXEC</code></td>
<td>The program was not found, or is not executable</td>
</tr>
<tr>
<td><code>217/USER</code></td>
<td>The account in <code>User=</code> does not exist</td>
</tr>
<tr>
<td><code>200/CHDIR</code></td>
<td>The folder in <code>WorkingDirectory=</code> does not exist</td>
</tr>
<tr>
<td><code>1/FAILURE</code></td>
<td>The program itself gave up. Read its log</td>
</tr>
</tbody></table></div>
<p>After five quick failures, systemd stops trying and writes <strong>Start request repeated too quickly</strong>. Fix the cause, then start it again.</p>
<h2 id="s-start-stop-and-boot">Start, stop and boot</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Now</th>
<th>At boot</th>
</tr>
</thead>
<tbody><tr>
<td><code>start</code>, <code>stop</code>, <code>restart</code></td>
<td>yes</td>
<td>no</td>
</tr>
<tr>
<td><code>reload</code></td>
<td>reads its settings again, without a break</td>
<td>no</td>
</tr>
<tr>
<td><code>enable</code>, <code>disable</code></td>
<td>no</td>
<td>yes</td>
</tr>
<tr>
<td><code>enable --now</code>, <code>disable --now</code></td>
<td>yes</td>
<td>yes</td>
</tr>
<tr>
<td><code>mask</code>, <code>unmask</code></td>
<td>cannot be started at all</td>
<td>cannot be started at all</td>
</tr>
</tbody></table></div>
<p><code>enable</code> only makes a link in <code>/etc/systemd/system/multi-user.target.wants</code>. <code>mask</code> links the unit to <code>/dev/null</code>.</p>
<p>Programs such as nginx and sshd can check their own settings: <code>sudo nginx -t</code>, <code>sudo sshd -t</code>. <strong>Test first, then reload.</strong> A running service keeps its old settings if the new ones are broken. After a restart, it stays down.</p>
<h2 id="s-write-a-unit-file">Write a unit file</h2>
<p>Your own units go to <code>/etc/systemd/system</code>. Units from packages are in <code>/usr/lib/systemd/system</code>, and you leave those alone.</p>
<pre><code>[Unit]
Description=Watches the tide sensor
After=network-online.target

[Service]
User=tide
ExecStart=/opt/tide-watch/tide-watch.sh
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>After=</code></td>
<td>Start later than this one</td>
</tr>
<tr>
<td><code>Requires=</code>, <code>Wants=</code></td>
<td>Needs it, or would like it</td>
</tr>
<tr>
<td><code>Type=simple</code></td>
<td>The program stays in the foreground. This is the default</td>
</tr>
<tr>
<td><code>Type=oneshot</code></td>
<td>It does one thing and ends, like a backup</td>
</tr>
<tr>
<td><code>User=</code></td>
<td>Never run as root without a reason</td>
</tr>
<tr>
<td><code>Restart=</code></td>
<td><code>no</code>, <code>on-failure</code> or <code>always</code></td>
</tr>
<tr>
<td><code>Environment=</code>, <code>EnvironmentFile=</code></td>
<td>Settings for the program</td>
</tr>
<tr>
<td><code>WantedBy=multi-user.target</code></td>
<td>Start with a normal boot</td>
</tr>
</tbody></table></div>
<p>The path in <code>ExecStart=</code> must be complete. Then:</p>
<ol>
<li><code>sudo systemctl daemon-reload</code> makes systemd read the files again.</li>
<li><code>systemd-analyze verify file</code> finds typing mistakes.</li>
<li><code>sudo systemctl enable --now name</code></li>
</ol>
<h2 id="s-change-a-unit-safely">Change a unit safely</h2>
<p>A package update would overwrite your changes. So do not edit the original. <code>sudo systemctl edit name</code> opens an empty file, a <strong>drop-in</strong>. Only the lines that you write there are different. It is saved as <code>/etc/systemd/system/name.service.d/override.conf</code>.</p>
<p>To replace a list such as <code>ExecStart=</code>, first write it empty, then with the new value.</p>
<h2 id="s-harden-a-service">Harden a service</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Line in <code>[Service]</code></th>
<th>Protects</th>
</tr>
</thead>
<tbody><tr>
<td><code>NoNewPrivileges=yes</code></td>
<td>It can never become more powerful</td>
</tr>
<tr>
<td><code>ProtectSystem=strict</code></td>
<td>The system is read-only for it</td>
</tr>
<tr>
<td><code>ProtectHome=yes</code></td>
<td>It cannot see home folders</td>
</tr>
<tr>
<td><code>PrivateTmp=yes</code></td>
<td>It gets its own <code>/tmp</code></td>
</tr>
</tbody></table></div>
<p><code>systemd-analyze security name</code> on a real server gives each service a score. Attackers use services too, because a unit survives a restart. A unit file that nobody knows is a classic sign of a break-in.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html" target="_blank" rel="noopener noreferrer">systemd.service manual</a></li>
</ul>
`,module:"03-linux-administration",rabbits:[{id:"initwar",title:"The war about starting things",story:"You used the old `service` command. When Debian switched to systemd in 2014, the argument was so bitter that some people left and made their own version, called Devuan, just to avoid it.",clue:"Control a service the old way, without `systemctl`.",when:"typed(/^(sudo )?service \\S+ \\S+/)",link:["Meet Devuan","https://en.wikipedia.org/wiki/Devuan"],clueHtml:"Control a service the old way, without <code>systemctl</code>."},{id:"daemon",title:"Not that kind of demon",story:"Programs that work in the background are called daemons. In 1963, people at MIT took the word from Maxwell's demon, a tiny imaginary being that sorts molecules all day and never gets tired.",clue:"Ask the shell what a daemon is.",when:"tried(/\\bdaemons?\\b(?!-)/i)",link:["Where the word comes from","https://en.wikipedia.org/wiki/Daemon_(computing)"],clueHtml:"Ask the shell what a daemon is."},{id:"chaosmonkey",title:"The monkey in the data centre",story:"You killed a program on purpose to see if it recovers. Netflix made that a habit. Their tool Chaos Monkey switches off random servers during working hours, so that engineers build things that survive it.",clue:"Kill something that refuses to stay dead.",when:"revived",link:["Chaos Monkey","https://en.wikipedia.org/wiki/Chaos_engineering"],clueHtml:"Kill something that refuses to stay dead."}]},{schema_version:1,id:"02-schedules",title:"Jobs on a schedule",summary:"Plan work for the middle of the night, move the clock to test it, and find out why a job that works by hand fails in cron.",track:"core",difficulty:"intermediate",estimated_minutes:40,tags:["linux","cron","at","systemd-timers","automation"],objectives:["Read and write cron lines","Debug a job that fails only in cron","Find every place where jobs hide","Use at and systemd timers"],standards:{mitre_attack:["T1053.003","T1053.002","T1053.006"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0},apps:["planner","terminal","editor","files","guide"],open:["terminal","planner"],banner:!1,files:[{path:"/home/learner/bin/tide-report.sh",mode:"755",content:`#!/bin/bash
# Adds the next tide to the report
cd ~/reports || exit 1
tidecalc >> tide.txt
`,age:4},{path:"/home/learner/reports",dir:!0},{path:"/usr/local/bin/tidecalc",owner:"root",mode:"755",content:`#!/bin/bash
echo "$(date '+%F %H:%M') next high tide in 3 h 12 min"
`,age:200},{path:"/home/learner/old-server/crontab.txt",content:`# from the old server
30 2 * * 1  /opt/backup/weekly.sh
0 6-18/2 * * *  /opt/crane/check.sh
`,age:400},{path:"/etc/cron.d/nightly-copy",owner:"root",content:`# Copies the share to the backup folder
PATH=/usr/local/bin:/usr/bin:/bin
15 1 * * *  ops  /usr/bin/rsync -a /srv/share/ /var/backups/share/
`,age:70},{path:"/etc/cron.daily/logrotate",owner:"root",mode:"755",content:`#!/bin/sh
/usr/sbin/logrotate /etc/logrotate.conf
`,age:300},{path:"/etc/cron.daily/man-db",owner:"root",mode:"755",content:`#!/bin/sh
exit 0
`,age:300},{path:"/etc/cron.daily/rotate-photos.sh",owner:"root",mode:"755",content:`#!/bin/sh
# Keeps the last 30 days of the crane cameras
find /srv/share/cameras -mtime +30 -delete 2>/dev/null
exit 0
`,age:30},{path:"/etc/systemd/system/stock-count.service",owner:"root",content:`[Unit]
Description=Counts the containers in the yard

[Service]
Type=oneshot
ExecStart=/usr/local/bin/stock-count
`,age:9},{path:"/etc/systemd/system/stock-count.timer",owner:"root",content:`[Unit]
Description=Weekly stock count

[Timer]
OnCalendar=Thu *-*-* 05:40
Persistent=true

[Install]
WantedBy=timers.target
`,age:9},{path:"/usr/local/bin/stock-count",owner:"root",mode:"755",content:`#!/bin/bash
echo "412 containers in the yard"
`,age:9}]},checks:[{id:"read",title:"Read this line: `30 2 * * 1`. On which weekday does it run?",type:"answer_submitted",prompt:"Weekday",accept:["monday","mon","monday at 02:30","mondays"],wrong:"Look at the fifth field. 0 is Sunday.",see:{t:"The five fields",id:"s-the-five-fields"},near:[{k:"ans",v:"sunday",html:"Sunday is 0. This line says 1."},{k:"ans",v:"tuesday",html:"Count from 0, not from 1. Sunday is 0."}],hints:["Count to the fifth field. It is the weekday.","It says 1. The week starts with 0, which is Sunday.","0 is Sunday, so 1 is <strong>Monday</strong>. The whole line means: every Monday at 02:30."],learnHtml:"A cron line begins with five fields: minute, hour, day, month, weekday. A star means &quot;every&quot;. So this one runs at minute 30 of hour 2, on one special weekday.",answer:{v:"monday"},titleHtml:"Read this line: <code>30 2 * * 1</code>. On which weekday does it run?"},{id:"plan1",title:"Use the Schedule Planner to build: every weekday, Monday to Friday, at 07:30",type:"simulated_state",condition:"plan.key == 30|7|*|*|1,2,3,4,5",see:{t:"The five fields",id:"s-the-five-fields"},near:[{k:"if",cond:"plan.expr == 7 30 * * 1-5",html:"Minute and hour are the wrong way round. The minute comes first."},{k:"if",cond:"plan.key == 30|7|*|*|*",html:"The time is right. Now choose the days: Monday to Friday."},{k:"if",cond:"plan.key == 0,30|7|*|*|1,2,3,4,5",html:"It runs at 07:00 and at 07:30. Switch off the minute 00."}],hints:["Look at the sentence under the five boxes while you click. It should say 07:30, from Monday to Friday.","Hours: click 07. Minutes: click 30, and click 00 to switch it off. Weekdays: Mon to Fri.","You can also type into the boxes: Minute <strong>30</strong>, Hour <strong>7</strong>, Day <strong>*</strong>, Month <strong>*</strong>, Weekday <strong>1-5</strong>."],learnHtml:"The <strong>Schedule Planner</strong> turns clicks into a cron line and tells you in words what it means. The calendar shows the days on which it runs. <code>1-5</code> means &quot;from 1 to 5&quot;.",answer:{steps:["You can also type into the boxes: Minute <strong>30</strong>, Hour <strong>7</strong>, Day <strong>*</strong>, Month <strong>*</strong>, Weekday <strong>1-5</strong>."]},titleHtml:"Use the Schedule Planner to build: every weekday, Monday to Friday, at 07:30"},{id:"plan2",title:"Now build: every 15 minutes, but only in the hours from 08 to 17",type:"simulated_state",condition:"plan.key == 0,15,30,45|8,9,10,11,12,13,14,15,16,17|*|*|*",see:{t:"The five fields",id:"s-the-five-fields"},near:[{k:"if",cond:"plan.key == 0,15,30,45|8,9,10,11,12,13,14,15,16,17|*|*|1,2,3,4,5",html:"Nearly. It should run on every day, so the weekday field is a star."},{k:"if",cond:"plan.key == 0,15,30,45|*|*|*|*",html:"The minutes are right. Now limit the hours to 8-17."},{k:"if",cond:"plan.key == 15|8,9,10,11,12,13,14,15,16,17|*|*|*",html:"That is once an hour, at minute 15. Every 15 minutes is written <code>*/15</code>."}],hints:["Set Weekday back to a star first. Then think of the two parts: which minutes, and which hours?","The minute field needs a star, a slash and a number. The hour field needs a range.","Type into the boxes: Minute <strong>*/15</strong>, Hour <strong>8-17</strong>, Day <strong>*</strong>, Month <strong>*</strong>, Weekday <strong>*</strong>."],learnHtml:"<code>*/15</code> means &quot;every fifteenth&quot;: 0, 15, 30 and 45. And <code>8-17</code> in the hour field means all hours from 8 to 17, so the last run is at 17:45.",answer:{steps:["Type into the boxes: Minute <strong>*/15</strong>, Hour <strong>8-17</strong>, Day <strong>*</strong>, Month <strong>*</strong>, Weekday <strong>*</strong>."]},titleHtml:"Now build: every 15 minutes, but only in the hours from 08 to 17"},{id:"add",title:"Let your script `~/bin/tide-report.sh` run every 10 minutes",detail:"`crontab -e` opens your schedule.",type:"simulated_state",condition:"crontab(learner, /^\\*\\/10 \\* \\* \\* \\* .*tide-report\\.sh/m)",see:{t:"Your crontab",id:"s-your-crontab"},near:[{k:"if",cond:"crontab(learner, /^10 \\* \\* \\* \\* /m)",html:"That runs once an hour, at minute 10. Every 10 minutes is <code>*/10</code>."},{k:"if",cond:"crontab(learner, /tide-report/) && !crontab(learner, /^\\*\\/10 \\* \\* \\* \\* /m)",html:"The script is there, but the time is different. Every 10 minutes is <code>*/10 * * * *</code>."},{k:"if",cond:"crontab-error",html:"cron did not accept the line. It needs five fields before the command."},{k:"cmd",re:"^sudo crontab -e",fl:"",html:"That is the schedule of root. This is your own job, so leave out <code>sudo</code>."}],hints:["Open it with <code>crontab -e</code>. Go to the end of the file and add a new line.","&quot;Every 10 minutes&quot; is <code>*/10</code> in the first field, and stars in the other four. After that comes the path of the script.","The line is <code>*/10 * * * * ~/bin/tide-report.sh</code>. Save with Ctrl+O and Enter, leave with Ctrl+X. <code>crontab -l</code> shows it."],learnHtml:"Every user has a personal schedule, the <strong>crontab</strong>. <code>crontab -e</code> opens it in an editor. You add one line: first the five fields, then the command.",answer:{cmds:["echo '*/10 * * * * ~/bin/tide-report.sh' | crontab -"]},titleHtml:"Let your script <code>~/bin/tide-report.sh</code> run every 10 minutes",detailHtml:"<code>crontab -e</code> opens your schedule."},{id:"mail",title:"Move the lab clock to the next job. Then read the mail from cron. Which command was not found?",detail:"Your mail is in `/var/mail/learner`.",type:"answer_submitted",prompt:"Command",accept:["tidecalc"],see:{t:"Why it fails in cron",id:"s-why-it-fails-in-cron"},near:[{k:"ans",v:"tide-report.sh",html:"That script was found and started. Which command inside it was not found?"},{k:"ans",v:"cron",html:"cron worked. Read the last line of the mail."}],hints:["Open the Schedule Planner, and press <strong>To the next job</strong> at the bottom. Then look for mail.","Type <code>cat /var/mail/learner</code>. The error is at the end, below the empty line.","It says that <strong>tidecalc</strong> was not found. By hand, the script works. cron looks in fewer places."],learnHtml:"cron sends everything that a job prints to its owner, as a mail. When a job &quot;does nothing&quot;, the reason is usually waiting there. The planner has the lab clock, so you do not need to wait 10 minutes.",answer:{v:"tidecalc"},titleHtml:"Move the lab clock to the next job. Then read the mail from cron. Which command was not found?",detailHtml:"Your mail is in <code>/var/mail/learner</code>."},{id:"path",title:"Repair your schedule, so that the report gets written. Move the clock again to prove it",type:"simulated_state",condition:"has(/home/learner/reports/tide.txt, /high tide/) && cron-ran && cron-code == 0",see:{t:"Why it fails in cron",id:"s-why-it-fails-in-cron"},near:[{k:"if",cond:"crontab(learner, /^PATH=.*local/m) && !has(/home/learner/reports/tide.txt, /high tide/)",html:"Your schedule looks right. Now move the lab clock to the next job in the planner."},{k:"if",cond:"has(/home/learner/reports/tide.txt, /high tide/) && !cron-ran",html:"You ran it by hand. Now let cron do it: move the clock in the planner."},{k:"if",cond:"has(/home/learner/bin/tide-report.sh, /\\/usr\\/local\\/bin\\/tidecalc/) && !has(/home/learner/reports/tide.txt, /high tide/)",html:"The full path in the script works as well. Now move the lab clock to the next job."}],hints:["Find out where the command lives: <code>which tidecalc</code>.","It is in <code>/usr/local/bin</code>. Open <code>crontab -e</code> and add a first line: <code>PATH=</code> and all three folders, with colons in between.","The first line is <code>PATH=/usr/local/bin:/usr/bin:/bin</code>, and your job stays below it. Save, then press <strong>To the next job</strong> in the planner. <code>cat ~/reports/tide.txt</code> shows the result."],learnHtml:"Your terminal looks for commands in many folders. cron looks only in <code>/usr/bin</code> and <code>/bin</code>. You can use full paths in your script, or put a <code>PATH=</code> line at the top of your crontab.",answer:{steps:["The first line is <code>PATH=/usr/local/bin:/usr/bin:/bin</code>, and your job stays below it.","Save, then press <strong>To the next job</strong> in the planner.","<code>cat ~/reports/tide.txt</code> shows the result."]},titleHtml:"Repair your schedule, so that the report gets written. Move the clock again to prove it"},{id:"log",title:"Find the lines in the log that show when cron started your job",type:"simulated_state",condition:"typed(/journalctl .*(-u ?cron|-t ?CRON|CRON)/) || typed(/grep .*(CRON|cron|tide).*\\/var\\/log\\/syslog/)",see:{t:"Why it fails in cron",id:"s-why-it-fails-in-cron"},near:[{k:"cmd",re:"^cat .*syslog",fl:"",html:"It is in there, between many others. Use <code>grep CRON /var/log/syslog</code>."}],hints:["cron is a service, so its messages are in the journal, and also in <code>/var/log/syslog</code>.","For the journal: <code>journalctl</code> with the unit <code>cron</code>. For the file: <code>grep CRON</code>.","Type <code>journalctl -u cron -n 20</code>. Look for the lines with <strong>CMD</strong> and your script."],learnHtml:"cron writes a line into the log each time it starts something. That proves that the time was right, but it does not say if the job worked.",answer:{cmds:["journalctl -u cron -n 20 --no-pager"]},titleHtml:"Find the lines in the log that show when cron started your job"},{id:"sys",title:"Every night at 01:15, something copies the shared folder. As which user does it run?",detail:"It is not in anybody's own crontab.",type:"answer_submitted",prompt:"User",accept:["ops"],see:{t:"Where jobs hide",id:"s-where-jobs-hide"},near:[{k:"ans",v:"root",html:"That would be the usual choice, but not here. Read the word after the five time fields."},{k:"ans",v:"rsync",html:"That is the command. The user stands before it."}],hints:["Look into the folder: <code>ls /etc/cron.d</code>.","Read the file with <code>cat /etc/cron.d/nightly-copy</code>. The time is <code>15 1 * * *</code>. What comes right after it?","The sixth field is <strong>ops</strong>."],learnHtml:"Not every job is in a personal crontab. Packages and administrators put files into <code>/etc/cron.d</code>. These lines have one more field, between the time and the command: the user.",answer:{v:"ops"},titleHtml:"Every night at 01:15, something copies the shared folder. As which user does it run?",detailHtml:"It is not in anybody&#39;s own crontab."},{id:"dot",title:"One script in `/etc/cron.daily` has never run. Which one?",type:"answer_submitted",prompt:"File name",accept:["rotate-photos.sh","/etc/cron.daily/rotate-photos.sh"],see:{t:"Where jobs hide",id:"s-where-jobs-hide"},near:[{k:"ans",v:"logrotate",html:"That one is fine. Compare <code>ls</code> with <code>run-parts --test /etc/cron.daily</code>."},{k:"ans",v:"man-db",html:"That one is fine. Compare <code>ls</code> with <code>run-parts --test /etc/cron.daily</code>."}],hints:["Compare two lists: what is in the folder, and what would really run.","<code>ls /etc/cron.daily</code> shows all files. <code>run-parts --test /etc/cron.daily</code> shows only those that will run.","The one that is missing is <strong>rotate-photos.sh</strong>. The dot in its name is the reason."],learnHtml:"Scripts in <code>/etc/cron.daily</code> run once a day. But a strange old rule applies: the name may contain only letters, digits, <code>-</code> and <code>_</code>. All others are ignored, without any message.",answer:{v:"rotate-photos.sh"},titleHtml:"One script in <code>/etc/cron.daily</code> has never run. Which one?"},{id:"name",title:"Fix it",type:"simulated_state",condition:"exists(/etc/cron.daily/rotate-photos) && mode(/etc/cron.daily/rotate-photos, 755) && gone(/etc/cron.daily/rotate-photos.sh)",see:{t:"Where jobs hide",id:"s-where-jobs-hide"},near:[{k:"cmd",re:"^mv .*rotate",fl:"",html:"That folder belongs to root, so you need <code>sudo</code>."},{k:"if",cond:"exists(/etc/cron.daily/rotate-photos) && !gone(/etc/cron.daily/rotate-photos.sh)",html:"The new name is right, but the old file is still there. Remove it."}],hints:["Give it a name without a dot.","<code>mv</code> renames files. You need <code>sudo</code>, the old path and the new path.","<code>sudo mv /etc/cron.daily/rotate-photos.sh /etc/cron.daily/rotate-photos</code>. Check again with <code>run-parts --test /etc/cron.daily</code>."],learnHtml:"The script itself is good. Only its name has to change, and it must stay executable. Moving a file in <code>/etc</code> needs <code>sudo</code>.",answer:{cmds:["sudo mv /etc/cron.daily/rotate-photos.sh /etc/cron.daily/rotate-photos"]},titleHtml:"Fix it"},{id:"once",title:"Plan something for one time only: create the file `~/once.txt` in 5 minutes. Move the clock and check",type:"simulated_state",condition:"exists(/home/learner/once.txt) && at-ran",see:{t:"Once, later: at",id:"s-once-later-at"},near:[{k:"if",cond:"at-job && !at-ran",html:"It is waiting. <code>atq</code> shows it. Now move the lab clock with <strong>To the next job</strong>, or <strong>+10 min</strong>."},{k:"if",cond:"exists(/home/learner/once.txt) && !at-job",html:"You created the file yourself. Delete it, and let <code>at</code> do the work."}],hints:["Which command creates an empty file? Send it to <code>at</code> as text.","<code>echo &quot;touch ~/once.txt&quot;</code>, then a pipe, then <code>at</code> and the time. The time can be <code>now + 5 minutes</code>.","<code>echo &quot;touch ~/once.txt&quot; | at now + 5 minutes</code>. Then press <strong>To the next job</strong> in the planner, until the file is there."],learnHtml:"Sometimes you need a job only once: a restart tonight, a reminder in an hour. That is what <code>at</code> is for. It takes the command through a pipe, or you type it and end with Ctrl+D.",answer:{steps:["<code>echo &quot;touch ~/once.txt&quot; | at now + 5 minutes</code>.","Then press <strong>To the next job</strong> in the planner, until the file is there."]},titleHtml:"Plan something for one time only: create the file <code>~/once.txt</code> in 5 minutes. Move the clock and check"},{id:"timer",title:"systemd has schedules too. Switch on `stock-count.timer`, now and at boot",type:"simulated_state",condition:"active(stock-count.timer) && enabled(stock-count.timer)",see:{t:"systemd timers",id:"s-systemd-timers"},near:[{k:"cmd",re:"enable .*stock-count(\\.service)?$",fl:"",html:"That is the service. Write the full name: <code>stock-count.timer</code>."},{k:"if",cond:"active(stock-count.timer) && !enabled(stock-count.timer)",html:"It runs now, but it would be gone after a restart. Enable it too."},{k:"if",cond:"enabled(stock-count.timer) && !active(stock-count.timer)",html:"It will start at the next boot. Start it now as well."}],hints:["It works like every other unit: <code>enable</code>, and the option that also starts it now.","Write the full name, with <code>.timer</code> at the end. Otherwise systemd thinks that you mean the service.","<code>sudo systemctl enable --now stock-count.timer</code>"],learnHtml:"A <strong>timer</strong> is a unit that starts a service with the same name at a certain time. You switch on the timer, not the service. If you enable the service, it would start at every boot instead.",answer:{cmds:["sudo systemctl enable --now stock-count.timer"]},titleHtml:"systemd has schedules too. Switch on <code>stock-count.timer</code>, now and at boot"},{id:"when",title:"On which weekday will it count next?",type:"answer_submitted",prompt:"Weekday",accept:["thursday","thu"],see:{t:"systemd timers",id:"s-systemd-timers"},near:[{k:"ans",v:"wednesday",html:"That is today. Look at the column NEXT."},{k:"ans",v:"monday",html:"That is another timer. Look at the line of stock-count."}],hints:["There is a list of all timers.","Type <code>systemctl list-timers</code> and find the line that ends in stock-count.service. NEXT is the first column.","It starts with Thu, so it is <strong>Thursday</strong>, at 05:40."],learnHtml:"<code>systemctl list-timers</code> shows all timers, sorted by their next run. The columns NEXT and LEFT tell you when, and how long it takes until then.",answer:{v:"thursday"},titleHtml:"On which weekday will it count next?"}],flags:[],quiz:[{id:"q1",prompt:"What does `0 4 1 * *` mean?",options:["At 01:04 every day","At 04:01 every day","Every 4 hours","At 04:00 on the first day of each month"],correct:3,explanation:"The order is minute, hour, day, month, weekday.",promptHtml:"What does <code>0 4 1 * *</code> mean?",optionsHtml:["At 01:04 every day","At 04:01 every day","Every 4 hours","At 04:00 on the first day of each month"],explHtml:"The order is minute, hour, day, month, weekday."},{id:"q2",prompt:"A script works in your terminal and fails in cron. What do you check first?",options:["PATH and other settings, because cron starts with almost none","The colour of the prompt","The size of the disk","The network"],correct:0,explanation:"cron knows only `/usr/bin` and `/bin`. Use full paths, or set `PATH=` at the top of the crontab.",promptHtml:"A script works in your terminal and fails in cron. What do you check first?",optionsHtml:["PATH and other settings, because cron starts with almost none","The colour of the prompt","The size of the disk","The network"],explHtml:"cron knows only <code>/usr/bin</code> and <code>/bin</code>. Use full paths, or set <code>PATH=</code> at the top of the crontab."},{id:"q3",prompt:"Why do attackers like cron?",options:["It is fast","Their program starts again by itself, even after a restart","It needs no disk","It hides from root"],correct:1,explanation:"This is called persistence. On a suspicious server, read every crontab, `/etc/cron.d`, the timers and `atq`.",promptHtml:"Why do attackers like cron?",optionsHtml:["It is fast","Their program starts again by itself, even after a restart","It needs no disk","It hides from root"],explHtml:"This is called persistence. On a suspicious server, read every crontab, <code>/etc/cron.d</code>, the timers and <code>atq</code>."},{id:"q4",prompt:"What can a systemd timer do that cron cannot?",options:["Run at night","Run a script","Catch up on a run that was missed while the computer was off","Run every week"],correct:2,explanation:"With `Persistent=true`, it runs as soon as the computer is back. Its output also goes into the journal.",promptHtml:"What can a systemd timer do that cron cannot?",optionsHtml:["Run at night","Run a script","Catch up on a run that was missed while the computer was off","Run every week"],explHtml:"With <code>Persistent=true</code>, it runs as soon as the computer is back. Its output also goes into the journal."}],groups:[{title:"Read and build a schedule",checks:["read","plan1","plan2"]},{title:"Your own job",checks:["add","mail","path","log"]},{title:"Jobs of the system",checks:["sys","dot","name"]},{title:"Other ways",checks:["once","timer","when"]}],walk:`<ol>
<li>The fifth field is 1: Monday</li>
<li>In the planner: Minute 30, Hour 7, Weekday 1-5</li>
<li>Minute <code>*/15</code>, Hour <code>8-17</code>, Weekday <code>*</code></li>
<li><code>crontab -e</code>, add <code>*/10 * * * * ~/bin/tide-report.sh</code></li>
<li>In the planner, press <strong>To the next job</strong>. Then <code>cat /var/mail/learner</code>: tidecalc was not found</li>
<li><code>which tidecalc</code> says <code>/usr/local/bin</code>. Add <code>PATH=/usr/local/bin:/usr/bin:/bin</code> as the first line of the crontab, and move the clock again</li>
<li><code>journalctl -u cron -n 20</code></li>
<li><code>cat /etc/cron.d/nightly-copy</code>: ops</li>
<li><code>run-parts --test /etc/cron.daily</code>: <code>rotate-photos.sh</code> is not in the list</li>
<li><code>sudo mv /etc/cron.daily/rotate-photos.sh /etc/cron.daily/rotate-photos</code></li>
<li><code>echo &quot;touch ~/once.txt&quot; | at now + 5 minutes</code>, move the clock</li>
<li><code>sudo systemctl enable --now stock-count.timer</code></li>
<li><code>systemctl list-timers</code>: Thursday</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to read and write a schedule</li>
<li>Why jobs fail in cron although they work by hand</li>
<li>Where jobs can hide on a server</li>
<li>How to run something once, and how timers work</li>
</ul>
<h2 id="s-the-five-fields">The five fields</h2>
<pre><code>┌ minute (0-59)
│ ┌ hour (0-23)
│ │ ┌ day of the month (1-31)
│ │ │ ┌ month (1-12)
│ │ │ │ ┌ weekday (0-7, 0 and 7 are Sunday)
30 2 * * 1  /opt/backup/weekly.sh
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Means</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>*</code></td>
<td>every</td>
<td><code>* * * * *</code> every minute</td>
</tr>
<tr>
<td><code>5</code></td>
<td>exactly this</td>
<td><code>5 * * * *</code> five minutes past every hour</td>
</tr>
<tr>
<td><code>1-5</code></td>
<td>from, to</td>
<td><code>0 9 * * 1-5</code> at 09:00, Monday to Friday</td>
</tr>
<tr>
<td><code>1,15</code></td>
<td>this and that</td>
<td><code>0 6 1,15 * *</code> on the 1st and the 15th</td>
</tr>
<tr>
<td><code>*/10</code></td>
<td>every tenth</td>
<td><code>*/10 * * * *</code> every 10 minutes</td>
</tr>
<tr>
<td><code>@daily</code>, <code>@hourly</code>, <code>@reboot</code></td>
<td>short names</td>
<td><code>@reboot</code> once after the start</td>
</tr>
</tbody></table></div>
<p>If both the day and the weekday are filled in, cron runs when <strong>either</strong> of them fits.</p>
<h2 id="s-your-crontab">Your crontab</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>crontab -e</code></td>
<td>Edit your jobs</td>
</tr>
<tr>
<td><code>crontab -l</code></td>
<td>Show them</td>
</tr>
<tr>
<td><code>crontab -r</code></td>
<td>Delete all of them, without a question. It is right next to <code>-e</code> on the keyboard</td>
</tr>
<tr>
<td><code>sudo crontab -u ops -l</code></td>
<td>Somebody else&#39;s</td>
</tr>
</tbody></table></div>
<p>You can also put settings at the top of the file:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>PATH=/usr/local/bin:/usr/bin:/bin</code></td>
<td>Where to look for commands</td>
</tr>
<tr>
<td><code>MAILTO=ops</code></td>
<td>Who gets the output</td>
</tr>
<tr>
<td><code>SHELL=/bin/bash</code></td>
<td>Which shell runs the lines</td>
</tr>
</tbody></table></div>
<h2 id="s-why-it-fails-in-cron">Why it fails in cron</h2>
<p>cron does not read your <code>.bashrc</code>. It starts your job in your home folder, with a very short <code>PATH</code>: only <code>/usr/bin</code> and <code>/bin</code>. The usual reasons for trouble:</p>
<ol>
<li><strong>A command is not found.</strong> Use the full path, or set <code>PATH=</code> in the crontab.</li>
<li><strong>A relative path.</strong> Start the script with <code>cd /the/folder || exit 1</code>.</li>
<li><strong>The script is not executable.</strong> <code>chmod +x</code>.</li>
<li><strong>A percent sign.</strong> <code>%</code> means &quot;new line&quot; in a crontab. Write <code>\\%</code>, as in <code>date +\\%F</code>.</li>
<li><strong>Two copies at once.</strong> If a job may take longer than its interval, use <code>flock -n /tmp/job.lock command</code>.</li>
</ol>
<p>Everything a job prints is sent as a mail to its owner, in <code>/var/mail/NAME</code>. To keep it in a file instead, add <code>&gt;&gt; /home/me/job.log 2&gt;&amp;1</code>. The log shows only that a job was started, not if it worked: <code>journalctl -u cron</code>.</p>
<h2 id="s-where-jobs-hide">Where jobs hide</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>Who</th>
<th>Note</th>
</tr>
</thead>
<tbody><tr>
<td><code>/var/spool/cron/crontabs/</code></td>
<td>each user</td>
<td>Edit it only with <code>crontab -e</code></td>
</tr>
<tr>
<td><code>/etc/crontab</code></td>
<td>the system</td>
<td>Has a sixth field: the user</td>
</tr>
<tr>
<td><code>/etc/cron.d/</code></td>
<td>packages and admins</td>
<td>Also with the user. Files must belong to root</td>
</tr>
<tr>
<td><code>/etc/cron.hourly</code>, <code>daily</code>, <code>weekly</code>, <code>monthly</code></td>
<td>the system</td>
<td>Scripts, not lines</td>
</tr>
<tr>
<td><code>systemctl list-timers</code></td>
<td>systemd</td>
<td>See below</td>
</tr>
<tr>
<td><code>atq</code></td>
<td><code>at</code></td>
<td>Jobs that run once</td>
</tr>
</tbody></table></div>
<p>In the folders <code>cron.daily</code> and so on, a file name may contain only letters, digits, <code>-</code> and <code>_</code>. <strong>A script called <code>backup.sh</code> is silently ignored</strong>, because of the dot. <code>run-parts --test /etc/cron.daily</code> lists what will really run.</p>
<p>When you examine a server that may have been attacked, look at all of these places.</p>
<h2 id="s-once-later-at">Once, later: at</h2>
<pre><code>$ echo &quot;/opt/backup/now.sh&quot; | at 22:00
$ at now + 5 minutes
at&gt; touch done.txt
at&gt; (Ctrl+D)
</code></pre>
<p><code>atq</code> lists what is waiting. <code>atrm 7</code> removes job number 7.</p>
<h2 id="s-systemd-timers">systemd timers</h2>
<p>A timer is a unit that starts another unit with the same name. <code>stock-count.timer</code> starts <code>stock-count.service</code>.</p>
<pre><code>[Timer]
OnCalendar=Mon..Fri *-*-* 07:30
Persistent=true
RandomizedDelaySec=5min
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>systemctl list-timers</code></td>
<td>What runs next, and when</td>
</tr>
<tr>
<td><code>sudo systemctl enable --now name.timer</code></td>
<td>Switch it on. The timer, not the service</td>
</tr>
<tr>
<td><code>systemd-analyze calendar &quot;Thu 05:40&quot;</code></td>
<td>Shows the next run of an expression</td>
</tr>
<tr>
<td><code>journalctl -u name.service</code></td>
<td>What the job printed</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>cron</th>
<th>Timer</th>
</tr>
</thead>
<tbody><tr>
<td>Written in</td>
<td>one line</td>
<td>two files</td>
</tr>
<tr>
<td>Missed while off</td>
<td>lost</td>
<td>caught up, with <code>Persistent=true</code></td>
</tr>
<tr>
<td>Output</td>
<td>mail</td>
<td>journal</td>
</tr>
<tr>
<td>Limits for memory and CPU</td>
<td>no</td>
<td>yes</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://man7.org/linux/man-pages/man5/crontab.5.html" target="_blank" rel="noopener noreferrer">crontab(5) manual</a></li>
</ul>
`,module:"03-linux-administration",rabbits:[{id:"friday13",title:"Unlucky by design",story:"You planned Friday the 13th. Now look at the calendar: it runs on every 13th and on every Friday. When both day fields are filled in, cron uses OR, not AND. This has surprised people since the 1970s.",clue:"Plan something for midnight on Friday the 13th.",when:"plan.key == 0|0|13|*|5",link:["More about cron","https://en.wikipedia.org/wiki/Cron"],clueHtml:"Plan something for midnight on Friday the 13th."},{id:"y2038",title:"The end of time, on a Tuesday",story:"Old systems count the seconds since 1970 in 32 bits. On 19 January 2038, at 03:14:07 UTC, that counter is full, and they jump back to 1901. Linux has been fixed. Your grandmother's heating may not be.",clue:"Ask `date` about 19 January 2038.",when:"tried(/\\bdate\\b.*2038/)",link:["The year 2038 problem","https://en.wikipedia.org/wiki/Year_2038_problem"],clueHtml:"Ask <code>date</code> about 19 January 2038."},{id:"midnightrush",title:"Everybody's favourite minute",story:"Midnight sharp! You and half of the planet. So many jobs start at 00:00 that servers slow down every night. That is why systemd timers can add a random delay, and why experienced people choose something like 03:17.",clue:"Plan a job for exactly midnight, every day.",when:"plan.key == 0|0|*|*|*",link:["The thundering herd","https://en.wikipedia.org/wiki/Thundering_herd_problem"],clueHtml:"Plan a job for exactly midnight, every day."},{id:"teatime",title:"Tea is at four",story:"It worked, because `at` knows what teatime is: 16:00. It also understands noon, midnight and tomorrow. Somebody in the 1980s decided that a computer should know when to stop for tea.",clue:"Ask `at` to do something at a very British time of day.",when:"tried(/\\bat teatime\\b/)",clueHtml:"Ask <code>at</code> to do something at a very British time of day."}]},{schema_version:1,id:"03-logs",title:"Read what the server tells you",summary:"Follow events across services, find out why the server once restarted, and keep the logs from filling the disk.",track:"core",difficulty:"intermediate",estimated_minutes:40,tags:["linux","logs","journald","rsyslog","logrotate"],objectives:["Filter the journal by service time and level","Find the reason for an old restart","Send messages to their own file","Rotate logs before they fill the disk"],standards:{mitre_attack:["T1070.002","T1562.006"],nist:["SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0},apps:["terminal","logview","editor","files","guide"],open:["terminal"],banner:!1,files:[{path:"/usr/lib/systemd/system/quay-cam.service",owner:"root",content:`[Unit]
Description=Records the cameras on the quay

[Service]
ExecStart=/opt/quay-cam/recorder
Restart=always

[Install]
WantedBy=multi-user.target
`,age:200},{path:"/opt/quay-cam/recorder",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE6%",age:200}],services:[{unit:"quay-cam",state:"active",since:"41d",enabled:!0,id:"quay-cam"}],journal:[{at:"2026-10-08T02:12:44",boot:-1,id:"kernel",pri:6,msg:"eth0: link is up, 1000 Mbps full duplex"},{at:"2026-10-08T02:30:01",boot:-1,id:"CRON",pid:38801,msg:"(root) CMD (/opt/harbour-sync/bin/sync.sh)"},{at:"2026-10-08T02:58:20",boot:-1,id:"sshd",pid:802,msg:"Connection from 10.20.4.8 port 50112 on 10.20.4.17 port 22"},{at:"2026-10-08T03:00:52",boot:-1,id:"systemd-logind",pid:733,pri:5,msg:"Power key pressed short."},{at:"2026-10-08T03:00:52",boot:-1,id:"systemd-logind",pid:733,pri:5,msg:"Powering off..."},{at:"2026-10-08T03:00:53",boot:-1,id:"systemd",pid:1,msg:"Stopping nginx.service - A high performance web server and a reverse proxy server..."},{at:"2026-10-08T03:00:55",boot:-1,id:"systemd",pid:1,msg:"Reached target poweroff.target - System Power Off."},{at:"2026-10-08T03:00:55",boot:-1,id:"systemd-journald",pid:391,msg:"Journal stopped"},{at:"2026-11-17T22:14:09",id:"kernel",pri:4,msg:"blk_update_request: slow response, dev vdb, 4120 ms"},{at:"2026-11-18T01:07:33",id:"kernel",pri:3,msg:"I/O error, dev vdb, sector 88214528 op 0x0:(READ) flags 0x80700 phys_seg 1 prio class 2"},{at:"2026-11-18T01:07:34",id:"kernel",pri:3,msg:"I/O error, dev vdb, sector 88214536 op 0x0:(READ) flags 0x0 phys_seg 1 prio class 2"},{at:"2026-11-18T01:07:35",id:"kernel",pri:4,msg:"EXT4-fs warning (device vdb1): ext4_end_bio:343: I/O error 10 reading from inode 131"},{at:"2026-11-18T03:42:10",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T03:45:42",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 5 lost: no route to host 10.20.9.12"},{at:"2026-11-18T03:49:38",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T03:52:26",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 5 lost: no route to host 10.20.9.15"},{at:"2026-11-18T03:57:34",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T04:04:38",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T04:13:54",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T04:18:46",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T04:26:54",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T04:31:10",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T04:36:18",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T04:44:06",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.15"},{at:"2026-11-18T04:50:02",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T04:54:46",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 5 lost: no route to host 10.20.9.12"},{at:"2026-11-18T04:58:10",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T05:03:18",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.15"},{at:"2026-11-18T05:07:34",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 5 lost: no route to host 10.20.9.12"},{at:"2026-11-18T05:15:18",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T05:21:46",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T05:27:02",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T05:30:22",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T05:38:22",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.15"},{at:"2026-11-18T05:45:34",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 5 lost: no route to host 10.20.9.15"},{at:"2026-11-18T05:51:06",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.15"},{at:"2026-11-18T05:55:26",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T05:59:46",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 5 lost: no route to host 10.20.9.12"},{at:"2026-11-18T06:03:58",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T06:12:58",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.15"},{at:"2026-11-18T06:20:22",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.12"},{at:"2026-11-18T06:23:50",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.15"},{at:"2026-11-18T06:28:26",id:"quay-cam",unit:"quay-cam",pid:1420,pri:3,msg:"camera 2 lost: no route to host 10.20.9.15"}]},checks:[{id:"unit",title:"Show only the last 20 lines of the SSH service",type:"simulated_state",condition:"typed(/^(sudo )?journalctl (?=.*-u ?ssh)(?=.*(-n ?20|--lines=20))/) || typed(/^(sudo )?journalctl (?=.*--unit=ssh)(?=.*(-n ?20|--lines=20))/)",see:{t:"Search the journal",id:"s-search-the-journal"},near:[{k:"cmd",re:"^journalctl$",fl:"",html:"That is everything. Choose the service with <code>-u ssh</code>, and the number of lines with <code>-n 20</code>."},{k:"cmd",re:"^journalctl -u sshd? *$",fl:"",html:"Right service. Now add <code>-n 20</code> for the last 20 lines."},{k:"prog",name:"journalctl"}],hints:["<code>journalctl</code> needs two options here: one for the service, one for the number.","<code>-u ssh</code> chooses the service, <code>-n 20</code> the last 20 lines.","Type <code>journalctl -u ssh -n 20</code>. If it fills the screen, leave with <code>q</code>."],learnHtml:"The <strong>journal</strong> collects the messages of every service in one place. <code>-u</code> picks one service, and <code>-n</code> limits the number of lines. Without them you would get thousands.",answer:{cmds:["journalctl -u ssh -n 20"]},titleHtml:"Show only the last 20 lines of the SSH service"},{id:"err",title:"Which service has written the most errors since midnight?",type:"answer_submitted",prompt:"Service name",accept:["quay-cam","quay-cam.service"],see:{t:"Search the journal",id:"s-search-the-journal"},near:[{k:"ans",v:"harbour-sync",html:"It has some errors, but not the most. Count them: <code>journalctl -p err --since today | awk &#39;{print $5}&#39; | sort | uniq -c</code>."},{k:"ans",v:"kernel",html:"Those are serious, but only two. Which name comes up the most?"},{k:"ans",v:"sshd",html:"Failed logins are warnings, not errors. Use <code>-p err</code>."}],hints:["Combine a level and a time: <code>-p</code> and <code>--since</code>.","<code>journalctl -p err --since today</code> shows them. Which name in the fifth column comes up again and again?","It is <strong>quay-cam</strong>. To count them, add <code>| awk &#39;{print $5}&#39; | sort | uniq -c | sort -rn</code>."],learnHtml:"Each message has a level. <code>-p err</code> shows errors and everything worse. <code>--since today</code> starts at midnight. Together they answer the question that every shift begins with: what went wrong last night?",answer:{v:"quay-cam"},titleHtml:"Which service has written the most errors since midnight?"},{id:"start",title:"Open the Log Viewer and choose that service. At what time did its errors begin?",type:"answer_submitted",prompt:"HH:MM",accept:["03:42","3:42","03:42:10"],see:{t:"Search the journal",id:"s-search-the-journal"},near:[{k:"ans",v:"01:07",html:"Those are the errors of the disk, from the kernel. Choose quay-cam in the list at the top."}],hints:["Open the Log Viewer with its blue icon. Choose the service in the list at the top left, and press <strong>Errors</strong>.","Look for the first red bar and drag across it. The oldest event is at the bottom of the list.","The first error is at <strong>03:42</strong>. Until then, the cameras worked."],learnHtml:"The <strong>Log Viewer</strong> shows the same journal as a timeline. Each bar is a piece of time, and red means errors. Drag across the bars to zoom in. A sudden start often points to the cause.",answer:{v:"03:42"},titleHtml:"Open the Log Viewer and choose that service. At what time did its errors begin?"},{id:"boot",title:"On 8 October, this server went off in the middle of the night. What did somebody press?",type:"answer_submitted",prompt:"They pressed the...",accept:["power key","the power key","power button","the power button","power"],see:{t:"Why did it restart?",id:"s-why-did-it-restart"},near:[{k:"ans",v:"ctrl+alt+del",html:"Good guess, but the log says something else. Look at <code>journalctl -b -1</code>."},{k:"ans",v:"enter",html:"Look at the last lines of <code>journalctl -b -1</code>."}],hints:["<code>journalctl --list-boots</code> shows two starts. You want the earlier one.","<code>journalctl -b -1</code> shows it. Read the last few lines.","The line says &quot;Power key pressed short&quot;, so somebody pressed the <strong>power key</strong>. At 03:00 in the morning. Perhaps a cleaner with a duster."],learnHtml:"The journal also remembers the time before the last start. <code>-b -1</code> means &quot;the start before this one&quot;. The reason for a restart is always at the end of the old part.",answer:{v:"power key"},titleHtml:"On 8 October, this server went off in the middle of the night. What did somebody press?"},{id:"kern",title:"Ask the kernel: which disk reports read errors?",type:"answer_submitted",prompt:"Device",accept:["vdb","/dev/vdb","vdb1"],see:{t:"The kernel",id:"s-the-kernel"},near:[{k:"ans",v:"vda",html:"That one is healthy. Look for &quot;I/O error, dev&quot;."},{k:"ans",v:"eth0",html:"That is the network card. Look for &quot;I/O error, dev&quot;."}],hints:["The command is <code>dmesg</code>, with <code>sudo</code>. <code>-T</code> makes the times readable.","<code>sudo dmesg -T | grep -i error</code> keeps only the errors. Look for the word after &quot;dev&quot;.","It is <strong>vdb</strong>, the disk with /srv on it. On a real server, you would check the backup now."],learnHtml:"The kernel reports problems with hardware. <code>dmesg</code> shows its messages, and only root may read them. An <strong>I/O error</strong> means that a disk could not read its own data.",answer:{v:"vdb"},titleHtml:"Ask the kernel: which disk reports read errors?"},{id:"follow",title:"Watch the log live. Stop it with Ctrl+C",type:"simulated_state",condition:"journal-follow || tried(/tail -f .*\\/var\\/log/) && ctrlc",see:{t:"Search the journal",id:"s-search-the-journal"},near:[{k:"cmd",re:"^tail -f",fl:"",html:"That works for one file. <code>journalctl -f</code> follows all services at once."}],hints:["<code>journalctl</code> has the same option as <code>tail</code> for this.","<code>journalctl -f</code> waits for new lines. To get your prompt back, stop it.","Type <code>journalctl -f</code>, wait for a moment, then press Ctrl+C."],learnHtml:"While you repair something, you want to see new lines at once. <code>-f</code> means follow. The command does not end by itself.",answer:{steps:["Type <code>journalctl -f</code>, wait for a moment, then press Ctrl+C."]},titleHtml:"Watch the log live. Stop it with Ctrl+C"},{id:"auth",title:"Every use of `sudo` is written down. In which file under `/var/log`?",type:"answer_submitted",prompt:"File",accept:["auth.log","/var/log/auth.log"],see:{t:"Two places",id:"s-two-places"},near:[{k:"ans",v:"syslog",html:"Almost everything goes there, but not this. Which name sounds like &quot;authentication&quot;?"}],hints:["List the folder: <code>ls /var/log</code>. Which name sounds like &quot;authentication&quot;?","Look for your own commands: <code>grep COMMAND /var/log/auth.log</code>.","It is <strong>auth.log</strong>. On Red Hat systems the same file is called secure."],learnHtml:"The classic text files are still there, in <code>/var/log</code>. Everything about logins, passwords and permissions goes into one of them. It is the first file to read after a break-in.",answer:{v:"auth.log"},titleHtml:"Every use of <code>sudo</code> is written down. In which file under <code>/var/log</code>?"},{id:"tag",title:"Write a message of your own into the log, with the tag `drill`",type:"simulated_state",condition:"journal(/^drill: ./)",see:{t:"Write to the log",id:"s-write-to-the-log"},near:[{k:"cmd",re:"^logger (?!.*-t)",fl:"",html:"It is in the log, but under your own name. Add <code>-t drill</code>."}],hints:["The command is <code>logger</code>, then your message in quotes.","The option for the tag is <code>-t</code>.","Type <code>logger -t drill &quot;This is a test&quot;</code>. Then look for it: <code>journalctl -t drill</code>."],learnHtml:"Your own scripts can use the log as well, with <code>logger</code>. The <strong>tag</strong> is the name in front of the message, so that you can find it later.",answer:{cmds:['logger -t drill "This is a test"']},titleHtml:"Write a message of your own into the log, with the tag <code>drill</code>"},{id:"route",title:"The cranes will send messages as `local3`. Give them a file of their own, `/var/log/cranes.log`, and test it",detail:"Make the rule in `/etc/rsyslog.d/30-cranes.conf`.",type:"simulated_state",condition:"has(/etc/rsyslog.d/30-cranes.conf, /local3\\.\\S+\\s+-?\\/var\\/log\\/cranes\\.log/) && has(/var/log/cranes.log, /\\S/)",see:{t:"Rules for rsyslog",id:"s-rules-for-rsyslog"},near:[{k:"if",cond:"has(/etc/rsyslog.d/30-cranes.conf, /local3/) && unit-restarted != rsyslog.service",html:"The rule is written. rsyslog reads it only when it starts: <code>sudo systemctl restart rsyslog</code>."},{k:"if",cond:"unit-restarted == rsyslog.service && has(/etc/rsyslog.d/30-cranes.conf, /local3/) && !exists(/var/log/cranes.log)",html:"Ready. Now send a test: <code>logger -p local3.info &quot;crane 4 ready&quot;</code>."},{k:"cmd",re:"^logger (?!.*local3)",fl:"",html:"That message has the normal category. Add <code>-p local3.info</code>."},{k:"cmd",re:"^(echo|printf).*> *\\/etc",fl:"",html:"The arrow is done by your own shell, without root rights. Use <code>| sudo tee</code> and the file name."}],hints:["You need three steps: write the rule, restart the service, send a test message.","The rule is one line: <code>local3.*  /var/log/cranes.log</code>. Put it into <code>/etc/rsyslog.d/30-cranes.conf</code>, with <code>sudo nano</code>. Then <code>sudo systemctl restart rsyslog</code>.","After the restart, send a test with <code>logger -p local3.info &quot;crane 4 ready&quot;</code>, and check with <code>sudo cat /var/log/cranes.log</code>."],learnHtml:"<strong>rsyslog</strong> sorts messages into files. A rule has two parts: what, and where to. <code>local3.*</code> means &quot;category local3, every level&quot;. rsyslog reads its rules only when it starts.",answer:{cmds:["echo 'local3.* /var/log/cranes.log' | sudo tee /etc/rsyslog.d/30-cranes.conf","sudo systemctl restart rsyslog",'logger -p local3.info "crane 4 ready"']},titleHtml:"The cranes will send messages as <code>local3</code>. Give them a file of their own, <code>/var/log/cranes.log</code>, and test it",detailHtml:"Make the rule in <code>/etc/rsyslog.d/30-cranes.conf</code>."},{id:"rot",title:"Write `/etc/logrotate.d/cranes`: rotate that file every day, keep 7 old ones, and compress them",type:"simulated_state",condition:"has(/etc/logrotate.d/cranes, /\\/var\\/log\\/cranes\\.log\\s*\\{/) && has(/etc/logrotate.d/cranes, /^\\s*daily/m) && has(/etc/logrotate.d/cranes, /^\\s*rotate 7\\s*$/m) && has(/etc/logrotate.d/cranes, /^\\s*compress/m)",see:{t:"Rotate them",id:"s-rotate-them"},near:[{k:"if",cond:"exists(/etc/logrotate.d/cranes) && !has(/etc/logrotate.d/cranes, /rotate 7/)",html:"&quot;Keep 7 old ones&quot; is the line <code>rotate 7</code>."},{k:"if",cond:"exists(/etc/logrotate.d/cranes) && !has(/etc/logrotate.d/cranes, /daily/)",html:"&quot;Every day&quot; is the line <code>daily</code>."},{k:"if",cond:"exists(/etc/logrotate.d/cranes) && !has(/etc/logrotate.d/cranes, /compress/)",html:"Nearly. The line <code>compress</code> is missing."}],hints:["Look at an example first: <code>cat /etc/logrotate.d/nginx</code>.","You need the path of the log, then curly brackets, and between them three lines: how often, how many, and zipped.","In <code>sudo nano /etc/logrotate.d/cranes</code>: <code>/var/log/cranes.log {</code>, <code>daily</code>, <code>rotate 7</code>, <code>compress</code>, <code>}</code>. Each on its own line."],learnHtml:"A log that nobody limits fills the disk one day. <strong>logrotate</strong> renames it, starts a new one, and throws away the oldest. Each program has its own small file in <code>/etc/logrotate.d</code>.",answer:{cmds:["printf '/var/log/cranes.log {\\n    daily\\n    rotate 7\\n    compress\\n    missingok\\n    notifempty\\n}\\n' | sudo tee /etc/logrotate.d/cranes"]},titleHtml:"Write <code>/etc/logrotate.d/cranes</code>: rotate that file every day, keep 7 old ones, and compress them"},{id:"force",title:"Test your rule without changing anything, then rotate the log once by force",type:"simulated_state",condition:"typed(/logrotate (.* )?(-d|--debug)/) && (exists(/var/log/cranes.log.1.gz) || exists(/var/log/cranes.log.1))",see:{t:"Rotate them",id:"s-rotate-them"},near:[{k:"cmd",re:"^sudo logrotate -d",fl:"",html:"That was the test, and nothing has changed. Now the same with <code>-f</code>."},{k:"cmd",re:"^logrotate",fl:"",html:"Logs belong to root, so you need <code>sudo</code>."}],hints:["There are two runs of the same command, with different options.","First <code>sudo logrotate -d /etc/logrotate.d/cranes</code>. Read what it says. Then the same with <code>-f</code>.","<code>sudo logrotate -d /etc/logrotate.d/cranes</code>, then <code>sudo logrotate -f /etc/logrotate.d/cranes</code>. <code>ls /var/log/cranes*</code> shows the zipped old file."],learnHtml:"A mistake in this file can delete logs that you still need. So test it first: <code>-d</code> only talks about what it would do. <code>-f</code> does it at once, without waiting for the night.",answer:{cmds:["sudo logrotate -d /etc/logrotate.d/cranes","sudo logrotate -f /etc/logrotate.d/cranes"]},titleHtml:"Test your rule without changing anything, then rotate the log once by force"},{id:"size",title:"How big is the journal? Cut it down to 100 MB",type:"simulated_state",condition:"journal-usage && journal-vacuum",see:{t:"Rotate them",id:"s-rotate-them"},near:[{k:"cmd",re:"^journalctl --disk",fl:"",html:"That is how big it is. Now make it smaller with <code>sudo journalctl --vacuum-size=100M</code>."},{k:"cmd",re:"^journalctl --vacuum",fl:"",html:"This deletes data, so it needs <code>sudo</code>."}],hints:["Both are options of <code>journalctl</code>. The first one asks for the disk usage.","<code>journalctl --disk-usage</code> shows the size. The option for cleaning is <code>--vacuum-size=</code> and a size.","<code>journalctl --disk-usage</code>, then <code>sudo journalctl --vacuum-size=100M</code>."],learnHtml:"The journal needs space too. It has its own commands: one shows the size, and another one throws away the oldest parts. That is called vacuum.",answer:{cmds:["journalctl --disk-usage","sudo journalctl --vacuum-size=100M"]},titleHtml:"How big is the journal? Cut it down to 100 MB"}],flags:[],quiz:[{id:"q1",prompt:"What does `journalctl -p warning` show?",options:["Warnings from today","Everything except warnings","Only warnings","Warnings and everything that is worse"],correct:3,explanation:"A level always includes the more serious ones: 0 emerg up to 4 warning.",promptHtml:"What does <code>journalctl -p warning</code> show?",optionsHtml:["Warnings from today","Everything except warnings","Only warnings","Warnings and everything that is worse"],explHtml:"A level always includes the more serious ones: 0 emerg up to 4 warning."},{id:"q2",prompt:"A server restarted last night. Where do you look first?",options:["In the first lines after the restart","In the last lines before it, with `journalctl -b -1 -e`","In the crontab","In the web server log"],correct:1,explanation:"The cause is written before the restart","not after it.":null,promptHtml:"A server restarted last night. Where do you look first?",optionsHtml:["In the first lines after the restart","In the last lines before it, with <code>journalctl -b -1 -e</code>","In the crontab","In the web server log"],explHtml:"The cause is written before the restart"},{id:"q3",prompt:"Why do companies send their logs to another server as well?",options:["To make them longer","Because an attacker who becomes root can delete the local ones","Because logs are secret","To save electricity"],correct:1,explanation:"Deleting logs is a common step after a break-in. A copy on another machine survives it.",promptHtml:"Why do companies send their logs to another server as well?",optionsHtml:["To make them longer","Because an attacker who becomes root can delete the local ones","Because logs are secret","To save electricity"],explHtml:"Deleting logs is a common step after a break-in. A copy on another machine survives it."},{id:"q4",prompt:"What does `logrotate -d` do?",options:["Deletes old logs","Runs every day","Only says what it would do","Decompresses"],correct:2,explanation:"Test with `-d`. Then `-f` forces a rotation right now.",promptHtml:"What does <code>logrotate -d</code> do?",optionsHtml:["Deletes old logs","Runs every day","Only says what it would do","Decompresses"],explHtml:"Test with <code>-d</code>. Then <code>-f</code> forces a rotation right now."}],groups:[{title:"Search the journal",checks:["unit","err","start"]},{title:"When the whole server is in trouble",checks:["boot","kern","follow"]},{title:"Write to the log",checks:["auth","tag","route"]},{title:"Keep the disk free",checks:["rot","force","size"]}],walk:`<ol>
<li><code>journalctl -u ssh -n 20</code></li>
<li><code>journalctl -p err --since today</code>: most lines are from quay-cam</li>
<li>Log Viewer: choose quay-cam, press Errors. The first bar is at 03:42. Click the oldest event</li>
<li><code>journalctl -b -1 -e</code>: Power key pressed</li>
<li><code>sudo dmesg -T | grep error</code>: vdb</li>
<li><code>journalctl -f</code>, then Ctrl+C</li>
<li><code>grep sudo /var/log/auth.log</code></li>
<li><code>logger -t drill &quot;This is a test&quot;</code></li>
<li><code>echo &#39;local3.* /var/log/cranes.log&#39; | sudo tee /etc/rsyslog.d/30-cranes.conf</code>, <code>sudo systemctl restart rsyslog</code>, <code>logger -p local3.info &quot;crane 4 ready&quot;</code></li>
<li><code>sudo nano /etc/logrotate.d/cranes</code>, with the example from this lesson</li>
<li><code>sudo logrotate -d /etc/logrotate.d/cranes</code>, then with <code>-f</code></li>
<li><code>journalctl --disk-usage</code>, <code>sudo journalctl --vacuum-size=100M</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to find the right lines among thousands</li>
<li>How to find out why a server restarted</li>
<li>How to give a program its own log file</li>
<li>How to keep logs from filling the disk</li>
</ul>
<h2 id="s-two-places">Two places</h2>
<p>Modern Linux systems keep logs twice.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Journal</th>
<th>Text files</th>
</tr>
</thead>
<tbody><tr>
<td>Written by</td>
<td>systemd-journald</td>
<td>rsyslog</td>
</tr>
<tr>
<td>Read with</td>
<td><code>journalctl</code></td>
<td><code>less</code>, <code>grep</code>, <code>tail</code></td>
</tr>
<tr>
<td>Where</td>
<td><code>/var/log/journal</code>, binary</td>
<td><code>/var/log</code>, plain text</td>
</tr>
<tr>
<td>Good for</td>
<td>filtering by service, time and level</td>
<td>quick searches, sending to other servers</td>
</tr>
</tbody></table></div>
<p>The most important text files on Ubuntu and Debian:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>File</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>/var/log/syslog</code></td>
<td>Almost everything</td>
</tr>
<tr>
<td><code>/var/log/auth.log</code></td>
<td>Logins, SSH, sudo, new accounts</td>
</tr>
<tr>
<td><code>/var/log/kern.log</code></td>
<td>The kernel</td>
</tr>
<tr>
<td><code>/var/log/dpkg.log</code></td>
<td>Installed and updated packages</td>
</tr>
<tr>
<td><code>/var/log/nginx/</code></td>
<td>The web server</td>
</tr>
</tbody></table></div>
<p>Red Hat, Rocky and Fedora call the first two <code>messages</code> and <code>secure</code>.</p>
<h2 id="s-search-the-journal">Search the journal</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>-u nginx</code></td>
<td>One service</td>
</tr>
<tr>
<td><code>-p err</code></td>
<td>This level and everything worse</td>
</tr>
<tr>
<td><code>--since today</code>, <code>--since &quot;2 hours ago&quot;</code></td>
<td>From a time</td>
</tr>
<tr>
<td><code>--until 06:00</code></td>
<td>Up to a time</td>
</tr>
<tr>
<td><code>-g timeout</code></td>
<td>Only lines with a word</td>
</tr>
<tr>
<td><code>-n 20</code></td>
<td>The newest 20</td>
</tr>
<tr>
<td><code>-f</code></td>
<td>New lines as they come</td>
</tr>
<tr>
<td><code>-b</code>, <code>-b -1</code></td>
<td>Since the last start, or the start before</td>
</tr>
<tr>
<td><code>-k</code></td>
<td>Only the kernel</td>
</tr>
<tr>
<td><code>-r</code></td>
<td>Newest first</td>
</tr>
<tr>
<td><code>-o cat</code>, <code>-o json</code></td>
<td>Another format</td>
</tr>
</tbody></table></div>
<p>You can combine all of them: <code>journalctl -u ssh -p warning --since yesterday</code>.</p>
<p>To count who writes the most errors, use the tools from Linux 101:</p>
<pre><code>journalctl -p err --since today -o short | awk &#39;{print $5}&#39; | sort | uniq -c | sort -rn
</code></pre>
<h2 id="s-the-levels">The levels</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Number</th>
<th>Name</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>emerg</td>
<td>Nothing works any more</td>
</tr>
<tr>
<td>1</td>
<td>alert</td>
<td>Act now</td>
</tr>
<tr>
<td>2</td>
<td>crit</td>
<td>Critical</td>
</tr>
<tr>
<td>3</td>
<td>err</td>
<td>An error</td>
</tr>
<tr>
<td>4</td>
<td>warning</td>
<td>Could become a problem</td>
</tr>
<tr>
<td>5</td>
<td>notice</td>
<td>Normal, but important</td>
</tr>
<tr>
<td>6</td>
<td>info</td>
<td>Information</td>
</tr>
<tr>
<td>7</td>
<td>debug</td>
<td>Details for developers</td>
</tr>
</tbody></table></div>
<h2 id="s-why-did-it-restart">Why did it restart?</h2>
<p><code>journalctl --list-boots</code> numbers every start of the computer. 0 is now, -1 is the one before. The reason is at the <strong>end</strong> of the old one: <code>journalctl -b -1 -e</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You see</th>
<th>It was</th>
</tr>
</thead>
<tbody><tr>
<td><code>Power key pressed</code></td>
<td>A person at the machine</td>
</tr>
<tr>
<td><code>Out of memory: Killed process</code></td>
<td>Too little memory. The kernel stopped a program</td>
</tr>
<tr>
<td><code>System is rebooting</code>, with a user before it</td>
<td>Somebody typed <code>reboot</code></td>
</tr>
<tr>
<td>Nothing at all, it just stops</td>
<td>A power cut or a crash</td>
</tr>
</tbody></table></div>
<h2 id="s-the-kernel">The kernel</h2>
<p>The kernel talks about hardware: disks, network cards, memory. <code>sudo dmesg -T</code> shows it with readable times, <code>journalctl -k</code> does the same. <strong>I/O error</strong> next to a disk means: check your backups today, not tomorrow.</p>
<h2 id="s-write-to-the-log">Write to the log</h2>
<pre><code>logger &quot;backup finished&quot;
logger -t backup -p user.err &quot;backup failed&quot;
</code></pre>
<p><code>-t</code> is the name in front of the message. <code>-p</code> is the <strong>facility</strong> and the level. Facilities are categories. <code>local0</code> to <code>local7</code> are free for your own use.</p>
<h2 id="s-rules-for-rsyslog">Rules for rsyslog</h2>
<p>rsyslog decides by facility and level into which file a line goes. Your own rules belong in a file in <code>/etc/rsyslog.d</code>. The files are read in the order of their names.</p>
<pre><code># facility.level   file
local3.*           /var/log/cranes.log
&amp; stop
</code></pre>
<p><code>*</code> means every level. <code>&amp; stop</code> keeps these lines out of the general log. After a change: <code>sudo systemctl restart rsyslog</code>, then test it with <code>logger -p local3.info &quot;test&quot;</code>.</p>
<p>With <code>*.* @@logs.example.com:514</code>, all lines also go to another server. That is a good idea, because an attacker with root rights can delete everything here.</p>
<h2 id="s-rotate-them">Rotate them</h2>
<p>A log grows until the disk is full. <strong>logrotate</strong> runs once a day. It renames the old file, starts a new one, and deletes the oldest. Each program has a file in <code>/etc/logrotate.d</code>:</p>
<pre><code>/var/log/cranes.log {
    daily
    rotate 7
    compress
    missingok
    notifempty
}
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>daily</code>, <code>weekly</code>, <code>monthly</code></td>
<td>How often</td>
</tr>
<tr>
<td><code>size 100M</code></td>
<td>When it is this big</td>
</tr>
<tr>
<td><code>rotate 7</code></td>
<td>Keep seven old ones</td>
</tr>
<tr>
<td><code>compress</code></td>
<td>Zip them</td>
</tr>
<tr>
<td><code>delaycompress</code></td>
<td>Leave the newest old one readable</td>
</tr>
<tr>
<td><code>create 0640 syslog adm</code></td>
<td>Rights of the new file</td>
</tr>
<tr>
<td><code>postrotate</code> ... <code>endscript</code></td>
<td>Commands afterwards, for example a reload</td>
</tr>
<tr>
<td><code>copytruncate</code></td>
<td>For programs that never reopen their file</td>
</tr>
</tbody></table></div>
<p><code>sudo logrotate -d file</code> only shows what would happen. <code>sudo logrotate -f file</code> does it now.</p>
<p>The journal has its own limit, <code>SystemMaxUse=</code> in <code>/etc/systemd/journald.conf</code>. <code>journalctl --disk-usage</code> shows the size, and <code>sudo journalctl --vacuum-size=100M</code> deletes the oldest parts.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/92/final" target="_blank" rel="noopener noreferrer">NIST SP 800-92, Guide to Computer Security Log Management</a></li>
<li><a href="https://www.freedesktop.org/software/systemd/man/latest/journalctl.html" target="_blank" rel="noopener noreferrer">journalctl manual</a></li>
</ul>
`,module:"03-linux-administration",rabbits:[{id:"moth",title:"The first real bug",story:"On 9 September 1947, engineers at Harvard found a moth stuck in their computer. They taped it into the logbook and wrote: first actual case of bug being found. The page, with the moth, is in a museum.",clue:"Search the log for a small insect.",when:"lv.q ~ /^(bug|moth)/ || tried(/(grep|-g) .*\\b(bug|moth)s?\\b/i)",link:["See the moth","https://americanhistory.si.edu/collections/object/nmah_334663"],clueHtml:"Search the log for a small insect."},{id:"knots",title:"Why it is called a log",story:"Sailors threw a piece of wood, a log, over the back of the ship. It hung on a rope with knots. They counted how many knots ran out, and wrote the number into the log book. Speed at sea is still measured in knots.",clue:"Use `logger` to note the speed of a ship, in the right unit.",when:"typed(/^logger .*\\bknots?\\b/i)",link:["The chip log","https://en.wikipedia.org/wiki/Chip_log"],clueHtml:"Use <code>logger</code> to note the speed of a ship, in the right unit."},{id:"log4shell",title:"The log line that opened the door",story:"Here it is only text. In December 2021, millions of programs used a logging tool that did not just write such a line, but obeyed it, and loaded code from the internet. People even put it into their Wi-Fi names.",clue:"Log the famous attack text of December 2021. It has four letters after the bracket, and they are jndi.",when:"typed(/^logger .*jndi/i)",link:["Log4Shell","https://en.wikipedia.org/wiki/Log4Shell"],clueHtml:"Log the famous attack text of December 2021. It has four letters after the bracket, and they are jndi."}]},{schema_version:1,id:"04-accounts",title:"People and privileges",summary:"A new colleague starts, another one has left, and somebody has far too many rights. Put it in order.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["linux","accounts","sudo","permissions","acl"],objectives:["Create and remove accounts safely","Find accounts that should not exist","Give exactly the rights that a job needs","Share a folder between people"],standards:{mitre_attack:["T1136.001","T1078.003","T1548.003","T1098"],nist:["SP 800-53 AC-2","SP 800-53 AC-6"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0},apps:["terminal","perms","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From: Personnel",body:"Mary Lindqvist starts today and joins the analysts. Martin Olson left yesterday. Please take care of their accounts.",icon:"report"},groups:{berth:1600},users:{"svc-old":{uid:0,home:"/root",shell:"/bin/bash",password:"x",gecos:"old backup"},tempuser:{uid:1010,gecos:"Trainee, summer 2025",password:"summer"},auditor:{uid:1011,gecos:"External auditor",password:"x"}},files:[{path:"/home/tempuser/notes.txt",owner:"tempuser",content:`last day: 29 August
`,age:80},{path:"/srv/share/rates-2026.csv",owner:"martin",group:"analysts",mode:"640",content:`route,rate
north-east,412
south-west,388
`,age:9},{path:"/srv/share/forecast/q4.csv",owner:"martin",group:"analysts",mode:"640",content:`week,containers
47,412
48,438
`,age:5},{path:"/srv/share/forecast/q1.csv",owner:"martin",group:"analysts",mode:"640",content:`week,containers
1,390
`,age:3},{path:"/etc/sudoers.d/deploy",owner:"root",mode:"440",content:`# needed for the release in 2024
deploy ALL=(ALL) NOPASSWD: ALL
`,age:700},{path:"/etc/sudoers.d/ops.bak",owner:"root",mode:"440",content:`%analysts ALL=(ALL) /usr/bin/systemctl restart harbour-sync
`,age:300}]},checks:[{id:"add",title:"Create an account for Mary: name `mary`, with a home folder and `/bin/bash`",type:"simulated_state",condition:"account(mary) && isdir(/home/mary) && has(/etc/passwd, /^mary:.*:\\/bin\\/bash$/m)",see:{t:"Create an account",id:"s-create-an-account"},near:[{k:"if",cond:"account(mary) && !isdir(/home/mary)",html:"The account exists, but it has no home folder. Delete it with <code>sudo userdel mary</code>, and use <code>-m</code> this time."},{k:"if",cond:"account(mary) && isdir(/home/mary) && !has(/etc/passwd, /^mary:.*:\\/bin\\/bash$/m)",html:"Nearly. Her shell is not bash. Change it: <code>sudo usermod -s /bin/bash mary</code>."},{k:"cmd",re:"^(useradd|adduser)",fl:"",html:"Only root may create accounts. Put <code>sudo</code> in front."}],hints:["There are two ways: <code>useradd</code> with options, or <code>adduser</code>, which asks you questions.","For <code>useradd</code>, <code>-m</code> makes the home folder and <code>-s</code> sets the shell.","<code>sudo useradd -m -s /bin/bash -c &quot;Mary Lindqvist&quot; mary</code>. The password for sudo is <code>shellschool</code>."],learnHtml:"An account needs a name, a home folder and a login shell. <code>useradd</code> makes only what you ask for: without <code>-m</code>, there is no home folder. <code>adduser</code> asks for everything instead. Both need <code>sudo</code>.",answer:{cmds:['sudo useradd -m -s /bin/bash -c "Mary Lindqvist" mary']},titleHtml:"Create an account for Mary: name <code>mary</code>, with a home folder and <code>/bin/bash</code>"},{id:"pw",title:"Set a first password for her, and make sure that she must change it when she logs in",type:"simulated_state",condition:"has(/etc/shadow, /^mary:\\$[^:]+:0:/m)",see:{t:"Create an account",id:"s-create-an-account"},near:[{k:"if",cond:"passwd-set == mary",html:"The password is set. Now let it expire: <code>sudo chage -d 0 mary</code>."},{k:"cmd",re:"^passwd mary",fl:"",html:"You may change only your own password. For somebody else, you need <code>sudo</code>."},{k:"cmd",re:"^sudo passwd$",fl:"",html:"That is the password of root. Write her name behind it."}],hints:["Two commands: one sets the password, the other one lets it expire.","<code>sudo passwd mary</code> asks for the new password twice. At least 8 characters. Then <code>chage</code> with <code>-d 0</code>.","<code>sudo passwd mary</code>, then <code>sudo chage -d 0 mary</code>. Check with <code>sudo chage -l mary</code>."],learnHtml:"You choose the first password, so you know it. That is why she should replace it at once. <code>chage</code> controls the age of a password, and an age of &quot;day 0&quot; means: too old, change it now.",answer:{cmds:["sudo passwd mary","sudo chage -d 0 mary"]},titleHtml:"Set a first password for her, and make sure that she must change it when she logs in"},{id:"grp",title:"Put `paige` into the group `berth`. She must stay in `analysts`",type:"simulated_state",condition:"member(paige, berth) && member(paige, analysts)",see:{t:"Groups",id:"s-groups"},near:[{k:"if",cond:"member(paige, berth) && !member(paige, analysts)",html:"She is in berth now, but she lost analysts. That is what a missing <code>-a</code> does. Repair it: <code>sudo usermod -aG analysts paige</code>."},{k:"cmd",re:"^usermod",fl:"",html:"This changes the system, so it needs <code>sudo</code>."}],hints:["Look at her groups first: <code>id paige</code>.","You need <code>usermod</code> with two options that belong together: append, and groups.","<code>sudo usermod -aG berth paige</code>, then check with <code>id paige</code>. She should be in both groups."],learnHtml:"Groups decide which files a person can open. <code>usermod -G</code> <strong>replaces</strong> the whole list. <code>-aG</code> adds to it. Forgetting the <code>a</code> has locked many administrators out of their own server.",answer:{cmds:["sudo usermod -aG berth paige"]},titleHtml:"Put <code>paige</code> into the group <code>berth</code>. She must stay in <code>analysts</code>"},{id:"join",title:"Mary joins the group `analysts`",type:"simulated_state",condition:"member(mary, analysts)",see:{t:"Groups",id:"s-groups"},near:[{k:"cmd",re:"-aG mary analysts",fl:"",html:"The group comes first, then the person."}],hints:["It is the same command as before, with another name and another group.","<code>usermod -aG</code>, then the group, then the person.","<code>sudo usermod -aG analysts mary</code>"],learnHtml:"The same again, for the new colleague. The analysts share <code>/srv/share</code>, so she needs this group for her work.",answer:{cmds:["sudo usermod -aG analysts mary"]},titleHtml:"Mary joins the group <code>analysts</code>"},{id:"zero",title:"Only `root` should have the user number 0. Which other account has it?",type:"answer_submitted",prompt:"Account",accept:["svc-old"],see:{t:"Find what should not be there",id:"s-find-what-should-not-be-there"},near:[{k:"ans",v:"root",html:"That one is right. Which other line has a 0 in the third field?"},{k:"ans",v:"daemon",html:"That is number 1. Look for a 0 in the third field."}],hints:["Look through <code>/etc/passwd</code>, at the third field of every line.","<code>awk -F: &#39;$3 == 0&#39; /etc/passwd</code> prints only the lines where the number is 0.","The second one is <strong>svc-old</strong>. On a real server, you would now find out who made it, and when."],learnHtml:"Linux does not look at the name. <strong>Number 0 is root</strong>, whatever it is called. A second account with this number has all rights, and hardly anyone notices it. The number is the third field in <code>/etc/passwd</code>.",answer:{v:"svc-old"},titleHtml:"Only <code>root</code> should have the user number 0. Which other account has it?"},{id:"lock",title:"Martin has left. Lock his password, and let the account end yesterday, 2026-11-17",type:"simulated_state",condition:"locked(martin) && has(/etc/shadow, /^martin:(?:[^:]*:){6}20774:$/m)",see:{t:"When somebody leaves",id:"s-when-somebody-leaves"},near:[{k:"if",cond:"locked(martin) && !has(/etc/shadow, /^martin:(?:[^:]*:){6}\\d+:$/m)",html:"His password is locked, but an SSH key would still work. Add the end date: <code>sudo usermod -e 2026-11-17 martin</code>."},{k:"if",cond:"!locked(martin) && has(/etc/shadow, /^martin:(?:[^:]*:){6}\\d+:$/m)",html:"The end date is set. Lock the password too: <code>sudo usermod -L martin</code>."},{k:"cmd",re:"userdel",fl:"",html:"Do not delete it yet. His files are still needed, and we want to know who owned them."}],hints:["<code>usermod</code> can do both: one option locks, another one sets the end date.","<code>-L</code> locks the password. <code>-e</code> and a date, written as year-month-day, ends the account.","<code>sudo usermod -L -e 2026-11-17 martin</code>. Check with <code>sudo chage -l martin</code>."],learnHtml:"A locked password stops logins with a password. But an SSH key does not need one. So you also give the account an end date. After that day, nobody gets in at all.",answer:{cmds:["sudo usermod -L -e 2026-11-17 martin"]},titleHtml:"Martin has left. Lock his password, and let the account end yesterday, 2026-11-17"},{id:"hand",title:"Everything he owns under `/srv/share` now belongs to `paige`",type:"simulated_state",condition:"owner(/srv/share/rates-2026.csv, paige) && owner(/srv/share/forecast/q4.csv, paige) && owner(/srv/share/forecast/q1.csv, paige) && owner(/srv/share/forecast, root)",see:{t:"When somebody leaves",id:"s-when-somebody-leaves"},near:[{k:"if",cond:"owner(/srv/share/forecast, paige)",html:"You changed everything in the folder, also what belonged to others. Give the folder back: <code>sudo chown root /srv/share/forecast</code>."},{k:"if",cond:"owner(/srv/share/rates-2026.csv, paige) && !owner(/srv/share/forecast/q4.csv, paige)",html:"One file is done. There are more in the subfolder: <code>find /srv/share -user martin</code>."},{k:"cmd",re:"^find .*-user martin *$",fl:"",html:"These are his files. Now add <code>-exec chown paige {} +</code> and put <code>sudo</code> in front."}],hints:["Look first, change later: <code>find /srv/share -user martin</code>.","Then add the command: <code>-exec chown paige {} +</code>. Changing the owner needs <code>sudo</code>.","<code>sudo find /srv/share -user martin -exec chown paige {} +</code>"],learnHtml:"His files still have his name on them. Somebody else has to take over. <code>find</code> can search for the owner, and <code>-exec</code> runs a command on everything it finds. <code>{}</code> stands for the names.",answer:{cmds:["sudo find /srv/share -user martin -exec chown paige {} +"]},titleHtml:"Everything he owns under <code>/srv/share</code> now belongs to <code>paige</code>"},{id:"del",title:"Delete the account `tempuser`, together with its home folder",type:"simulated_state",condition:"!account(tempuser) && gone(/home/tempuser)",see:{t:"When somebody leaves",id:"s-when-somebody-leaves"},near:[{k:"if",cond:"!account(tempuser) && exists(/home/tempuser)",html:"The account is gone, but the folder is still there. Delete it with <code>sudo rm -r /home/tempuser</code>."},{k:"cmd",re:"^userdel",fl:"",html:"This needs <code>sudo</code>."}],hints:["The command is <code>userdel</code>.","The option <code>-r</code> removes the home folder too.","<code>sudo userdel -r tempuser</code>"],learnHtml:"This trainee left long ago, and nothing of theirs is needed. An old account that nobody watches is a gift for attackers. <code>userdel</code> removes the account, and with one option also the home folder.",answer:{cmds:["sudo userdel -r tempuser"]},titleHtml:"Delete the account <code>tempuser</code>, together with its home folder"},{id:"svc",title:"Create a system account `svc-tide` for a service. Nobody may log in with it",type:"simulated_state",condition:"has(/etc/passwd, /^svc-tide:x:\\d{1,3}:.*(nologin|false)$/m)",see:{t:"Create an account",id:"s-create-an-account"},near:[{k:"if",cond:"account(svc-tide) && !has(/etc/passwd, /^svc-tide:.*(nologin|false)$/m)",html:"The account exists, but somebody could log in with it. Change the shell: <code>sudo usermod -s /usr/sbin/nologin svc-tide</code>."},{k:"if",cond:"has(/etc/passwd, /^svc-tide:x:\\d{4}:/m)",html:"That is a normal account. Delete it, and use <code>-r</code> this time."}],hints:["<code>useradd</code> has an option for system accounts, and one for the shell.","<code>-r</code> makes it a system account. The shell that says no is <code>/usr/sbin/nologin</code>.","<code>sudo useradd -r -s /usr/sbin/nologin svc-tide</code>"],learnHtml:"Services get an account of their own. If somebody breaks into the service, they get only its few rights. Such an account has a low number, no home folder, and a shell that refuses every login.",answer:{cmds:["sudo useradd -r -s /usr/sbin/nologin svc-tide"]},titleHtml:"Create a system account <code>svc-tide</code> for a service. Nobody may log in with it"},{id:"who",title:"One account may do everything with `sudo`, without a password. Which one?",detail:"Read the files in `/etc/sudoers.d`.",type:"answer_submitted",prompt:"Account",accept:["deploy"],see:{t:"sudo rules",id:"s-sudo-rules"},near:[{k:"ans",v:"learner",html:"You have to type your password. Look for NOPASSWD."},{k:"ans",v:"ops",html:"Ops may do a lot, but with a password. Look for NOPASSWD."}],hints:["The files are readable only for root: <code>sudo ls /etc/sudoers.d</code>.","Search all of them for the dangerous word: <code>sudo grep -r NOPASSWD /etc/sudoers.d</code>.","It is <strong>deploy</strong>. The comment says &quot;needed for the release in 2024&quot;. Nobody has removed it since."],learnHtml:"Rules for <code>sudo</code> are often spread over several small files. Each line says who may do what. <code>NOPASSWD: ALL</code> is the most dangerous one: whoever gets into that account is root at once.",answer:{v:"deploy"},titleHtml:"One account may do everything with <code>sudo</code>, without a password. Which one?",detailHtml:"Read the files in <code>/etc/sudoers.d</code>."},{id:"rule",title:"Mary may restart the web server, and nothing else: exactly `/usr/bin/systemctl restart nginx`",type:"simulated_state",condition:"maysudo(mary, /usr/bin/systemctl restart nginx) && !maysudo(mary, /usr/bin/cat /etc/shadow) && !maysudo(mary, /usr/bin/systemctl stop ssh)",see:{t:"sudo rules",id:"s-sudo-rules"},near:[{k:"if",cond:"maysudo(mary, /usr/bin/cat /etc/shadow)",html:"She may do everything now. Limit the rule to the one command, and check that she is not in the group sudo."},{k:"if",cond:"maysudo(mary, /usr/bin/systemctl stop ssh)",html:"This rule allows every <code>systemctl</code> command. Write it out completely: <code>/usr/bin/systemctl restart nginx</code>."},{k:"if",cond:"exists(/etc/sudoers.d/mary) && !maysudo(mary, /usr/bin/systemctl restart nginx)",html:"The file is there, but the rule does not work yet. Compare it with: <code>mary ALL=(root) /usr/bin/systemctl restart nginx</code>."},{k:"if",cond:"visudo-check == 1",html:"<code>visudo</code> found a mistake. Every command needs its full path, like <code>/usr/bin/systemctl</code>."}],hints:["Make a new file with <code>sudo visudo -f /etc/sudoers.d/mary</code>. It needs only one line.","The pattern is: who, <code>ALL=(root)</code>, and the full command with its path.","The line is <code>mary ALL=(root) /usr/bin/systemctl restart nginx</code>. Check with <code>sudo -l -U mary</code>."],learnHtml:"Give exactly what the job needs, and nothing more. This is called <strong>least privilege</strong>. A rule names the person, where it counts, as whom, and the full command. <code>visudo</code> checks it before saving.",answer:{cmds:["echo 'mary ALL=(root) /usr/bin/systemctl restart nginx' | sudo tee /etc/sudoers.d/mary","sudo visudo -c"]},titleHtml:"Mary may restart the web server, and nothing else: exactly <code>/usr/bin/systemctl restart nginx</code>"},{id:"safe",title:"Take the unlimited rights away from the account that you found",type:"simulated_state",condition:"!maysudo(deploy, /usr/bin/cat /etc/shadow)",see:{t:"sudo rules",id:"s-sudo-rules"},near:[{k:"cmd",re:"^rm ",fl:"",html:"The file belongs to root, so you need <code>sudo</code>."},{k:"cmd",re:"userdel.*deploy",fl:"",html:"The account is still needed for the website. Only the rule has to go."}],hints:["The rule is in its own file in <code>/etc/sudoers.d</code>.","Remove the file with <code>sudo rm</code>, or edit it with <code>sudo visudo -f</code>.","<code>sudo rm /etc/sudoers.d/deploy</code>. Check with <code>sudo -l -U deploy</code>."],learnHtml:"Old rules stay for years, because nobody dares to touch them. The release from 2024 is long done. You can delete the file, or limit the rule to what the account really needs.",answer:{cmds:["sudo rm /etc/sudoers.d/deploy"]},titleHtml:"Take the unlimited rights away from the account that you found"},{id:"skip",title:"One file in `/etc/sudoers.d` is ignored, because of its name. Which one?",type:"answer_submitted",prompt:"File name",accept:["ops.bak","/etc/sudoers.d/ops.bak"],see:{t:"sudo rules",id:"s-sudo-rules"},near:[{k:"ans",v:"readme",html:"That one is read, but it contains only comments. Compare <code>sudo ls /etc/sudoers.d</code> with <code>sudo visudo -c</code>."},{k:"ans",v:"deploy",html:"That one was read, and that was the problem. Which name has a dot?"}],hints:["Compare what is in the folder with what <code>sudo</code> reads.","<code>sudo ls /etc/sudoers.d</code> shows all files. <code>sudo visudo -c</code> shows only those that count.","<strong>ops.bak</strong> is missing in the second list, because of its dot."],learnHtml:"A strange detail that has cost people hours: <code>sudo</code> ignores files with a dot in their name. So backup copies do no harm, but a file called <code>mary.conf</code> does nothing either. <code>visudo -c</code> lists the files it really reads.",answer:{v:"ops.bak"},titleHtml:"One file in <code>/etc/sudoers.d</code> is ignored, because of its name. Which one?"},{id:"dir",title:"Make a folder `/srv/berths` for the group `berth`. New files in it should belong to the group, and other people see nothing",type:"simulated_state",condition:"isdir(/srv/berths) && owner(/srv/berths, root:berth) && mode(/srv/berths, 2770)",see:{t:"Shared folders",id:"s-shared-folders"},near:[{k:"if",cond:"isdir(/srv/berths) && !owner(/srv/berths, root:berth)",html:"The folder is there. Now give it to the group: <code>sudo chgrp berth /srv/berths</code>."},{k:"if",cond:"mode(/srv/berths, 770)",html:"Nearly. Without setgid, new files keep the group of their creator. Use <code>2770</code>."},{k:"if",cond:"owner(/srv/berths, root:berth) && mode(/srv/berths, 755)",html:"The group is right. Now the rights: <code>sudo chmod 2770 /srv/berths</code>."}],hints:["Three steps: make the folder, give it to the group, set the rights.","<code>sudo mkdir</code>, then <code>sudo chgrp berth</code>, then <code>sudo chmod</code> with four digits. The first one is 2.","<code>sudo mkdir /srv/berths</code>, <code>sudo chgrp berth /srv/berths</code>, <code>sudo chmod 2770 /srv/berths</code>. <code>ls -ld /srv/berths</code> shows an s."],learnHtml:"In a shared folder, new files should belong to the whole group. That is what the <strong>setgid</strong> bit does: a 2 in front of the normal numbers. 770 lets owner and group do everything, and all others nothing.",answer:{cmds:["sudo mkdir /srv/berths","sudo chgrp berth /srv/berths","sudo chmod 2770 /srv/berths"]},titleHtml:"Make a folder <code>/srv/berths</code> for the group <code>berth</code>. New files in it should belong to the group, and other people see nothing"},{id:"acl",title:"The account `auditor` may read `/srv/share/rates-2026.csv`. Change nothing for anybody else",type:"simulated_state",condition:"acl(/srv/share/rates-2026.csv, auditor, 4) && mode(/srv/share/rates-2026.csv, 640) && !member(auditor, analysts)",see:{t:"One more person: ACLs",id:"s-one-more-person-acls"},near:[{k:"if",cond:"member(auditor, analysts)",html:"Now the auditor can read everything of the analysts. Take that back with <code>sudo gpasswd -d auditor analysts</code>, and use <code>setfacl</code>."},{k:"if",cond:"!mode(/srv/share/rates-2026.csv, 640)",html:"Now others can read it too. Set it back with <code>sudo chmod 640</code>, and use <code>setfacl</code> for the auditor."},{k:"if",cond:"acl(/srv/share/rates-2026.csv, auditor, 6)",html:"The auditor can also change the file. Only <code>r</code> was asked for."},{k:"cmd",re:"^setfacl",fl:"",html:"Only the owner or root may do that. Put <code>sudo</code> in front."}],hints:["There is a command that sets an entry for one more person: <code>setfacl</code>.","The entry has three parts with colons: <code>u</code> for user, the name, and the right. <code>-m</code> adds it.","<code>sudo setfacl -m u:auditor:r /srv/share/rates-2026.csv</code>. <code>ls -l</code> now shows a <code>+</code>, and <code>getfacl</code> shows the details."],learnHtml:"The auditor needs to read one file, for one week. If you put them into the group, they see everything. An <strong>ACL</strong> adds one person to one file, and the normal rights stay as they are.",answer:{cmds:["sudo setfacl -m u:auditor:r /srv/share/rates-2026.csv"]},titleHtml:"The account <code>auditor</code> may read <code>/srv/share/rates-2026.csv</code>. Change nothing for anybody else"}],flags:[],quiz:[{id:"q1",prompt:"What happens with `usermod -G berth paige`, without `-a`?",options:["She is in berth, and loses all her other extra groups","Nothing","Her account is locked","She is added to berth"],correct:0,explanation:"`-G` sets the whole list. `-aG` adds to it. People have lost their own sudo rights this way.",promptHtml:"What happens with <code>usermod -G berth paige</code>, without <code>-a</code>?",optionsHtml:["She is in berth, and loses all her other extra groups","Nothing","Her account is locked","She is added to berth"],explHtml:"<code>-G</code> sets the whole list. <code>-aG</code> adds to it. People have lost their own sudo rights this way."},{id:"q2",prompt:"You lock the password of someone who left. How could they still get in?",options:["By guessing","They cannot","Through the web server","With an SSH key, because a key does not need the password"],correct:3,explanation:"Set an end date for the account as well, and remove their keys.",promptHtml:"You lock the password of someone who left. How could they still get in?",optionsHtml:["By guessing","They cannot","Through the web server","With an SSH key, because a key does not need the password"],explHtml:"Set an end date for the account as well, and remove their keys."},{id:"q3",prompt:"Why edit sudo rules with `visudo`?",options:["It checks the file before it saves. A mistake could lock everybody out of sudo","It is faster","It is prettier","It needs no password"],correct:0,explanation:"`visudo -c` checks all files, also those that you wrote in another way.",promptHtml:"Why edit sudo rules with <code>visudo</code>?",optionsHtml:["It checks the file before it saves. A mistake could lock everybody out of sudo","It is faster","It is prettier","It needs no password"],explHtml:"<code>visudo -c</code> checks all files, also those that you wrote in another way."},{id:"q4",prompt:"Somebody may run `sudo vim`. Why is that dangerous?",options:["vim is hard to leave","It is not dangerous","vim is slow","From inside vim you can start a shell, and it runs as root"],correct:3,explanation:"Many programs can start other programs. For editing one file as root, there is `sudoedit`.",promptHtml:"Somebody may run <code>sudo vim</code>. Why is that dangerous?",optionsHtml:["vim is hard to leave","It is not dangerous","vim is slow","From inside vim you can start a shell, and it runs as root"],explHtml:"Many programs can start other programs. For editing one file as root, there is <code>sudoedit</code>."}],groups:[{title:"Somebody starts",checks:["add","pw","grp","join"]},{title:"Clean up",checks:["zero","lock","hand","del","svc"]},{title:"Who may do what",checks:["who","rule","safe","skip"]},{title:"Share files",checks:["dir","acl"]}],walk:`<ol>
<li><code>sudo useradd -m -s /bin/bash -c &quot;Mary Lindqvist&quot; mary</code></li>
<li><code>sudo passwd mary</code>, then <code>sudo chage -d 0 mary</code></li>
<li><code>sudo usermod -aG berth paige</code>, check with <code>id paige</code></li>
<li><code>sudo usermod -aG analysts mary</code></li>
<li><code>awk -F: &#39;$3 == 0&#39; /etc/passwd</code>: svc-old</li>
<li><code>sudo usermod -L -e 2026-11-17 martin</code></li>
<li><code>sudo find /srv/share -user martin -exec chown paige {} +</code></li>
<li><code>sudo userdel -r tempuser</code></li>
<li><code>sudo useradd -r -s /usr/sbin/nologin svc-tide</code></li>
<li><code>sudo cat /etc/sudoers.d/deploy</code></li>
<li><code>sudo visudo -f /etc/sudoers.d/mary</code>, write <code>mary ALL=(root) /usr/bin/systemctl restart nginx</code></li>
<li><code>sudo rm /etc/sudoers.d/deploy</code></li>
<li><code>sudo visudo -c</code> does not list <code>ops.bak</code></li>
<li><code>sudo mkdir /srv/berths</code>, <code>sudo chgrp berth /srv/berths</code>, <code>sudo chmod 2770 /srv/berths</code></li>
<li><code>sudo setfacl -m u:auditor:r /srv/share/rates-2026.csv</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to create, change and remove accounts</li>
<li>What the files behind them mean</li>
<li>How to give sudo rights without giving everything</li>
<li>How groups and ACLs share files</li>
</ul>
<h2 id="s-the-three-files">The three files</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>File</th>
<th>One line looks like</th>
<th>Who may read it</th>
</tr>
</thead>
<tbody><tr>
<td><code>/etc/passwd</code></td>
<td><code>mary:x:1005:1005:Mary:/home/mary:/bin/bash</code></td>
<td>everyone</td>
</tr>
<tr>
<td><code>/etc/shadow</code></td>
<td><code>mary:$y$j9T$...:20775:0:99999:7:::</code></td>
<td>only root</td>
</tr>
<tr>
<td><code>/etc/group</code></td>
<td><code>analysts:x:1500:learner,paige</code></td>
<td>everyone</td>
</tr>
</tbody></table></div>
<p>The fields in <code>passwd</code> are: name, a placeholder, <strong>user number</strong> (UID), group number, full name, home folder, login shell. Number <strong>0 is root</strong>, whatever the name says. Numbers below 1000 belong to services, people start at 1000.</p>
<p>In <code>shadow</code>, the second field is the scrambled password. <code>!</code> in front of it means locked. After that come the day of the last change and the rules for expiry.</p>
<h2 id="s-create-an-account">Create an account</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo adduser mary</code></td>
<td>Asks for everything. Comfortable on Debian and Ubuntu</td>
</tr>
<tr>
<td><code>sudo useradd -m -s /bin/bash mary</code></td>
<td>Works everywhere, good for scripts</td>
</tr>
<tr>
<td><code>sudo useradd -r -s /usr/sbin/nologin svc-app</code></td>
<td>For a service. No home, no login</td>
</tr>
<tr>
<td><code>sudo passwd mary</code></td>
<td>Set the password</td>
</tr>
<tr>
<td><code>sudo chage -d 0 mary</code></td>
<td>She must choose a new one at the next login</td>
</tr>
</tbody></table></div>
<p>New home folders are copied from <code>/etc/skel</code>.</p>
<h2 id="s-groups">Groups</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>id mary</code></td>
<td>Her number and all her groups</td>
</tr>
<tr>
<td><code>sudo groupadd berth</code></td>
<td>A new group</td>
</tr>
<tr>
<td><code>sudo usermod -aG berth mary</code></td>
<td>Add. <strong>Never forget the <code>-a</code></strong></td>
</tr>
<tr>
<td><code>sudo gpasswd -d mary berth</code></td>
<td>Remove</td>
</tr>
<tr>
<td><code>getent group berth</code></td>
<td>Who is in it?</td>
</tr>
</tbody></table></div>
<p>A new group counts from the next login. Until then, <code>id</code> shows the old list.</p>
<h2 id="s-when-somebody-leaves">When somebody leaves</h2>
<ol>
<li><strong>Lock</strong> the password: <code>sudo usermod -L martin</code></li>
<li><strong>End</strong> the account, because SSH keys work without a password: <code>sudo usermod -e 2026-11-17 martin</code>, or <code>chage -E</code></li>
<li>Stop what still runs: <code>pgrep -u martin</code>, and look at <code>crontab -u martin -l</code></li>
<li>Hand over the files: <code>sudo find /srv -user martin -exec chown paige {} +</code></li>
<li>Later, delete it: <code>sudo userdel -r martin</code>. <code>-r</code> also removes the home folder</li>
</ol>
<p>If you delete too early, the files keep only a number. The next new account may get the same number, and with it the files.</p>
<h2 id="s-find-what-should-not-be-there">Find what should not be there</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>Who else is root?</td>
<td><code>awk -F: &#39;$3 == 0&#39; /etc/passwd</code></td>
</tr>
<tr>
<td>Who can log in?</td>
<td><code>grep -v nologin /etc/passwd</code></td>
</tr>
<tr>
<td>Who has admin rights?</td>
<td><code>getent group sudo</code></td>
</tr>
<tr>
<td>Which files belong to nobody?</td>
<td><code>sudo find / -nouser</code></td>
</tr>
<tr>
<td>Who logged in last?</td>
<td><code>last</code></td>
</tr>
</tbody></table></div>
<p>A second account with number 0 is a classic back door.</p>
<h2 id="s-sudo-rules">sudo rules</h2>
<p>The rules are in <code>/etc/sudoers</code>, and in small files in <code>/etc/sudoers.d</code>. Edit them only with <code>visudo</code>: it checks the text before it saves.</p>
<pre><code>who     where = (as whom)  what
mary    ALL   = (root)     /usr/bin/systemctl restart nginx
%ops    ALL   = (ALL)      ALL
deploy  ALL   = (root)     NOPASSWD: /usr/bin/systemctl reload nginx
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>%ops</code></td>
<td>A group</td>
</tr>
<tr>
<td><code>ALL</code> in the last place</td>
<td>Everything. Be careful</td>
</tr>
<tr>
<td><code>NOPASSWD:</code></td>
<td>Does not ask for a password</td>
</tr>
<tr>
<td>A command with its options</td>
<td>Only exactly this</td>
</tr>
<tr>
<td>A full path</td>
<td>Necessary, always</td>
</tr>
</tbody></table></div>
<p>Two traps. A file in <code>/etc/sudoers.d</code> whose name contains a dot is ignored. And a program that can start other programs, such as <code>vim</code>, <code>less</code>, <code>find</code> or <code>tar</code>, gives away a root shell. The list <a href="https://gtfobins.github.io/" target="_blank" rel="noopener noreferrer">GTFOBins</a> shows which ones.</p>
<p><code>sudo -l</code> shows your own rights, <code>sudo -l -U mary</code> those of somebody else.</p>
<h2 id="s-shared-folders">Shared folders</h2>
<p>Normally, a new file belongs to the main group of its creator, and colleagues cannot open it. The <strong>setgid</strong> bit on a folder changes that: new files get the group of the folder.</p>
<pre><code>sudo mkdir /srv/berths
sudo chgrp berth /srv/berths
sudo chmod 2770 /srv/berths
</code></pre>
<p>The 2 at the front is setgid. <code>ls -ld</code> shows it as an <code>s</code>: <code>drwxrws---</code>. The number 1 at the front is the <strong>sticky bit</strong>: in a folder like <code>/tmp</code>, people may delete only their own files.</p>
<h2 id="s-one-more-person-acls">One more person: ACLs</h2>
<p>Sometimes one single person needs access, and a new group would be too much. An <strong>access control list</strong> adds that person to the file.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>setfacl -m u:auditor:r file</code></td>
<td>auditor may read it</td>
</tr>
<tr>
<td><code>setfacl -m g:berth:rw file</code></td>
<td>So may a group, with writing</td>
</tr>
<tr>
<td><code>getfacl file</code></td>
<td>Show it</td>
</tr>
<tr>
<td><code>setfacl -x u:auditor file</code></td>
<td>Take it back</td>
</tr>
</tbody></table></div>
<p><code>ls -l</code> shows a <code>+</code> at the end of the rights when a file has such a list.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.sudo.ws/docs/man/sudoers.man/" target="_blank" rel="noopener noreferrer">sudoers manual</a></li>
</ul>
`,module:"03-linux-administration",rabbits:[{id:"nobodyhome",title:"Nobody did it",story:"Linux has an account called nobody, for programs that should own nothing. Odysseus had the same idea: he told a giant that his name was Nobody. When the giant screamed that Nobody was hurting him, no help came.",clue:"Become nobody, or at least try.",when:"tried(/\\bnobody\\b/)",link:["The giant's story","https://en.wikipedia.org/wiki/Polyphemus"],clueHtml:"Become nobody, or at least try."},{id:"chess",title:"The password that was a chess move",story:"You looked at the password hashes. In 2019, people cracked a 39-year-old hash of Ken Thompson, who wrote the first Unix. His password was p/q2-q4! It is an opening move in chess, in the old notation.",clue:"Read the file with the password hashes.",when:"typed(/^sudo (cat|less|head|tail|grep|awk|more|nano|vim|getent) ?.*shadow/)",clueHtml:"Read the file with the password hashes."},{id:"sixdigits",title:"The most popular password on Earth",story:"123456 is at the top of the list of leaked passwords nearly every year. A computer guesses it before you have taken your finger off the key. A long sentence would take it longer than your whole life.",clue:"Give somebody the most popular password in the world. `chpasswd` does not complain.",when:"tried(/123456/)",link:["The list","https://en.wikipedia.org/wiki/List_of_the_most_common_passwords"],clueHtml:"Give somebody the most popular password in the world. <code>chpasswd</code> does not complain."}]},{schema_version:1,id:"05-ssh",title:"SSH, keys and locked doors",summary:"Replace passwords with keys, reach servers that are hidden behind others, and close the doors that attackers try first.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["linux","ssh","keys","tunnels","hardening"],objectives:["Log in with keys and an agent","React to a changed host key","Use a jump host and a tunnel","Harden an SSH server and prove it"],standards:{mitre_attack:["T1021.004","T1098.004","T1110","T1552.004","T1572"],nist:["NISTIR 7966"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0,host:"admin01",ip:"10.20.4.9"},apps:["terminal","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"From: ops",body:"admin01 is your base from now on. Please stop typing passwords into servers. Your password on all of them is still shellschool.",icon:"report"},files:[{path:"/home/learner/.ssh",dir:!0,mode:"700"},{path:"/home/learner/.ssh/known_hosts",mode:"600",content:`jump01 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOldKeyFromBeforeTheReinstall0000000000000aQ7
`,age:400},{path:"/home/learner/server-keys.txt",content:`Fingerprints of our servers, checked at the machine itself by ops

web01    SHA256:d2ViMDFoYXJib3VybGluZS1ob3N0LWtleS0wMTIzNDU
jump01   SHA256:anVtcDAxaGFyYm91cmxpbmUtaG9zdC1rZXktMDEyMzQ   (new! reinstalled on Monday)
db01     SHA256:ZGIwMWhhcmJvdXJsaW5lLWhvc3Qta2V5LTAxMjM0NTY   (only reachable through jump01)
`,age:1},{path:"/home/learner/keys/deploy_key",mode:"644",content:`-----BEGIN OPENSSH PRIVATE KEY-----
eyJzaW11bGF0ZWQiOnRydWUsInR5cGUiOiJlZDI1NTE5IiwiYmxvYiI6IkFBQUFDM056YU
MxbFpESTFOVEU1QUFBQUltVGkvcmgzNkUvTk0vRFlCRXI3enZFbmZONUV6SkJ0djMwMXZD
VkpxWVR5IiwiY29tbWVudCI6InJlbGVhc2VAY2kiLCJsb2NrIjpudWxsfQ==
-----END OPENSSH PRIVATE KEY-----
`,age:30}],remotes:{web01:{ip:"10.20.4.20",files:[{path:"/etc/ssh/sshd_config",owner:"root",content:`# This is the sshd server system-wide configuration file.
Include /etc/ssh/sshd_config.d/*.conf

Port 22
PermitRootLogin yes
MaxAuthTries 6
PubkeyAuthentication yes

# Passwords are switched off. (ops, 2025)
PasswordAuthentication no

X11Forwarding yes
PrintMotd no
Subsystem sftp /usr/lib/openssh/sftp-server
`,age:300},{path:"/etc/ssh/sshd_config.d/50-cloud-init.conf",owner:"root",mode:"600",content:`PasswordAuthentication yes
`,age:420},{path:"/home/deploy/.ssh",dir:!0,owner:"deploy",mode:"700"},{path:"/home/deploy/.ssh/authorized_keys",owner:"deploy",mode:"600",content:`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAImTi/rh36E/NM/DYBEr7zvEnfN5EzJBtv301vCVJqYTy release@ci
`,age:200},{path:"/opt/berth-admin/server",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE8%"},{path:"/usr/lib/systemd/system/berth-admin.service",owner:"root",content:`[Unit]
Description=Admin page for the berths, only for this machine

[Service]
ExecStart=/opt/berth-admin/server --listen 127.0.0.1:8080

[Install]
WantedBy=multi-user.target
`}],services:[{unit:"berth-admin",state:"active",since:"20d",enabled:!0,ports:[{port:8080,addr:"127.0.0.1"}],http:{"http://localhost:8080/":`Berth admin
-----------
Gate code for tonight: kingfisher
`}}]},jump01:{ip:"10.20.4.12"},db01:{ip:"10.20.7.30",via:"jump01"}}},checks:[{id:"key",title:"Make a key pair of the type `ed25519`, and protect it with a passphrase",type:"simulated_state",condition:"exists(/home/learner/.ssh/id_ed25519) && key-passphrase == set",see:{t:"Make and use a key",id:"s-make-and-use-a-key"},near:[{k:"if",cond:"exists(/home/learner/.ssh/id_ed25519) && key-passphrase != set",html:"The key exists, but without a passphrase anybody who copies it can use it. Add one: <code>ssh-keygen -p -f ~/.ssh/id_ed25519</code>."},{k:"if",cond:"keygen == rsa",html:"That is the older type. It works, but the task asks for <code>-t ed25519</code>."}],hints:["The command is <code>ssh-keygen</code>. The option <code>-t</code> chooses the type.","Type <code>ssh-keygen -t ed25519</code>. Press Enter when it asks for the file.","Then type a passphrase twice, at least 5 characters, for example <code>tide and timber</code>. You do not see it while typing. Remember it, you need it soon."],learnHtml:"A key pair has two halves: a private key that stays with you, and a public key that you give to servers. A <strong>passphrase</strong> protects the private half, in case somebody steals your laptop. <code>ed25519</code> is the modern type.",answer:{cmds:["ssh-keygen -t ed25519 -N shellschool -f ~/.ssh/id_ed25519"]},titleHtml:"Make a key pair of the type <code>ed25519</code>, and protect it with a passphrase"},{id:"copy",title:"Put your public key on `web01`",type:"simulated_state",condition:"on(web01, has(/home/learner/.ssh/authorized_keys, /ssh-ed25519 \\S+/))",see:{t:"Make and use a key",id:"s-make-and-use-a-key"},near:[{k:"cmd",re:"^scp .*id_ed25519 ",fl:"",html:"Careful! That is the private key. It never leaves your computer. Use <code>ssh-copy-id learner@web01</code>."}],hints:["One command copies the key and sets everything up.","It is <code>ssh-copy-id</code>, then your name on the server, an <code>@</code>, and the server.","<code>ssh-copy-id learner@web01</code>. Compare the fingerprint with <code>~/server-keys.txt</code>, answer <code>yes</code>, and type the password <code>shellschool</code>."],learnHtml:"The server has to know your <strong>public</strong> key. It belongs into the file <code>authorized_keys</code> in your home folder there. <code>ssh-copy-id</code> does that for you, with the right permissions. This time, you still need the password.",answer:{cmds:["ssh-copy-id learner@web01"]},titleHtml:"Put your public key on <code>web01</code>"},{id:"agent",title:"Give the key to the agent, then log in to `web01` without typing anything",type:"simulated_state",condition:"agent-key && ssh-auth == publickey",see:{t:"Make and use a key",id:"s-make-and-use-a-key"},near:[{k:"if",cond:"agent && !agent-key",html:"The agent is running. Now give it your key with <code>ssh-add</code>."},{k:"if",cond:"agent-key && ssh-auth != publickey",html:"The agent has your key. Now log in: <code>ssh learner@web01</code>."},{k:"cmd",re:"^ssh-agent",fl:"",html:"That only prints commands. Your shell has to run them: <code>eval &quot;$(ssh-agent)&quot;</code>."}],hints:["First start the agent, then give it the key. The lesson has both commands.","<code>eval &quot;$(ssh-agent)&quot;</code> starts it. <code>ssh-add</code> asks for the passphrase of your key.","<code>eval &quot;$(ssh-agent)&quot;</code>, then <code>ssh-add</code>, then <code>ssh learner@web01</code>. You are in, without any question. <code>exit</code> brings you back."],learnHtml:"Now the key opens the door, but you type the passphrase each time. The <strong>agent</strong> keeps the unlocked key in memory. You type it once, and then never again until you log out.",answer:{cmds:['eval "$(ssh-agent)"',"ssh-add ~/.ssh/id_ed25519","ssh learner@web01 hostname"]},titleHtml:"Give the key to the agent, then log in to <code>web01</code> without typing anything"},{id:"mitm",title:"`jump01` shows a new host key, and SSH refuses. Compare it with `~/server-keys.txt`. If it is right, remove the old one and connect",detail:"Leave `web01` first, with `exit`.",type:"simulated_state",condition:"hostkey-removed == jump01 && has(/home/learner/.ssh/known_hosts, /^jump01 (?!.*OldKey)/m)",see:{t:"When the host key changes",id:"s-when-the-host-key-changes"},near:[{k:"if",cond:"hostkey-removed == jump01",html:"The old key is gone. Now connect again: <code>ssh learner@jump01</code>."},{k:"if",cond:"hostkey-changed == jump01 && hostkey-removed != jump01",html:"Compare the fingerprint in the warning with <code>~/server-keys.txt</code>. It is the same, so remove the old key: <code>ssh-keygen -R jump01</code>."},{k:"cmd",re:"^rm .*known_hosts",fl:"",html:"That forgets every server. Remove only this one, with <code>ssh-keygen -R jump01</code>."}],hints:["Try <code>ssh learner@jump01</code>, and look at the fingerprint in the warning. Then read <code>cat ~/server-keys.txt</code>.","The fingerprint is the same as in the list, and the note says that the server is new. So you may remove the old key. The warning itself shows the command.","<code>ssh-keygen -R jump01</code>, then <code>ssh learner@jump01</code>, <code>yes</code>, and the password <code>shellschool</code>. <code>exit</code> brings you back."],learnHtml:"Servers have keys as well, and your computer remembers them. If one changes, there are two possible reasons: the server was reinstalled, or somebody is <strong>between</strong> you and the server. So you check before you trust it.",answer:{cmds:["ssh-keygen -R jump01","ssh-copy-id learner@jump01"]},titleHtml:"<code>jump01</code> shows a new host key, and SSH refuses. Compare it with <code>~/server-keys.txt</code>. If it is right, remove the old one and connect",detailHtml:"Leave <code>web01</code> first, with <code>exit</code>."},{id:"conf",title:"Make a short name: `ssh web` should take you to `web01`",type:"simulated_state",condition:"has(/home/learner/.ssh/config, /^\\s*Host\\s+(.*\\s)?web(\\s|$)/m) && typed(/^ssh web(\\s|$)/)",see:{t:"Short names: ~/.ssh/config",id:"s-short-names-ssh-config"},near:[{k:"if",cond:"exists(/home/learner/.ssh/config) && !has(/home/learner/.ssh/config, /HostName\\s+web01/i)",html:"The file needs a line <code>HostName web01</code>, so that SSH knows where &quot;web&quot; is."},{k:"if",cond:"has(/home/learner/.ssh/config, /^\\s*Host\\s+web/m) && !typed(/^ssh web(\\s|$)/)",html:"The name is there. Try it: <code>ssh web</code>."},{k:"if",cond:"user(root)",html:"Do this as learner, on admin01. Type <code>exit</code> first."}],hints:["Make the file with <code>nano ~/.ssh/config</code>. It needs three short lines.","The first line is <code>Host web</code>. Below it come <code>HostName</code> and <code>User</code>.","<code>Host web</code>, <code>HostName web01</code>, <code>User learner</code>, each on its own line. Save, then type <code>ssh web</code>. Leave again with <code>exit</code>."],learnHtml:"In <code>~/.ssh/config</code> you give each server a short name, together with your user name and all options. <code>scp</code> and <code>rsync</code> understand these names too.",answer:{cmds:["printf 'Host web\\n    HostName web01\\n    User learner\\n' > ~/.ssh/config","ssh web hostname"]},titleHtml:"Make a short name: <code>ssh web</code> should take you to <code>web01</code>"},{id:"jump",title:"`db01` cannot be reached from here. Go through `jump01`, with one command",type:"simulated_state",condition:"ssh == db01 || ssh-ran == db01",see:{t:"Through another server",id:"s-through-another-server"},near:[{k:"cmd",re:"^ssh (learner@)?db01",fl:"",html:"There is no direct way. Go through jump01, with <code>-J learner@jump01</code>."},{k:"if",cond:"ssh == jump01",html:"You are on jump01. That would work too, but then your key would have to be there. Type <code>exit</code>, and use <code>-J</code>."}],hints:["First try the direct way: <code>ssh learner@db01</code>. It times out. You need an option that names the server in between.","The option is <code>-J</code>, followed by the jump host.","<code>ssh -J learner@jump01 learner@db01</code>. Answer <code>yes</code>, and type the password <code>shellschool</code>. Then <code>exit</code>."],learnHtml:"The database server accepts connections only from <strong>jump01</strong>. With <code>-J</code>, you go through it in one step. Your key and your agent stay on your own computer.",answer:{cmds:["ssh -J learner@jump01 learner@db01 hostname"]},titleHtml:"<code>db01</code> cannot be reached from here. Go through <code>jump01</code>, with one command"},{id:"tun",title:"On `web01`, an admin page listens only on its own port 8080. Bring it to your port 9090, and read tonight's gate code",detail:"`curl http://localhost:9090`",type:"answer_submitted",prompt:"Gate code",accept:["kingfisher"],see:{t:"Through another server",id:"s-through-another-server"},near:[{k:"ans",v:"8080",html:"That is the port. Fetch the page with <code>curl http://localhost:9090</code>."}],hints:["The option is <code>-L</code>. It needs three parts: your port, the target as web01 sees it, and its port.","<code>ssh -L 9090:localhost:8080 learner@web01</code>. With <code>-N -f</code>, it runs in the background and does not open a shell. Then use <code>curl</code>.","<code>ssh -N -f -L 9090:localhost:8080 learner@web01</code>, then <code>curl http://localhost:9090</code>. The code is <strong>kingfisher</strong>."],learnHtml:"Some pages listen only to their own computer. A <strong>tunnel</strong> connects one of your ports with a port over there. Everything in between goes through SSH, encrypted.",answer:{v:"kingfisher"},titleHtml:"On <code>web01</code>, an admin page listens only on its own port 8080. Bring it to your port 9090, and read tonight&#39;s gate code",detailHtml:"<code>curl http://localhost:9090</code>"},{id:"perm",title:"Log in to `web01` as `deploy`, with the key `~/keys/deploy_key`. SSH will complain about it. Fix that",type:"simulated_state",condition:"mode(/home/learner/keys/deploy_key, 600) && typed(/^ssh .*deploy_key/) && ssh-auth == publickey",see:{t:"Make and use a key",id:"s-make-and-use-a-key"},near:[{k:"if",cond:"key-open && !mode(/home/learner/keys/deploy_key, 600)",html:"SSH ignores the key, because others can read it. <code>chmod 600 ~/keys/deploy_key</code>."},{k:"if",cond:"mode(/home/learner/keys/deploy_key, 600) && !typed(/^ssh .*deploy_key/)",html:"The rights are good now. Log in: <code>ssh -i ~/keys/deploy_key deploy@web01</code>."},{k:"cmd",re:"^ssh deploy@",fl:"",html:"Which key? Name it with <code>-i ~/keys/deploy_key</code>."}],hints:["Try it first: <code>ssh -i ~/keys/deploy_key deploy@web01</code>. Read the warning about permissions.","<code>chmod</code> sets the rights. 600 means: you may read and write, nobody else may do anything.","<code>chmod 600 ~/keys/deploy_key</code>, then <code>ssh -i ~/keys/deploy_key deploy@web01</code>. Then <code>exit</code>."],learnHtml:"A private key that others can read is not private any more. SSH ignores it, with a loud warning. It wants the mode 600: only you, read and write.",answer:{cmds:["chmod 600 ~/keys/deploy_key","ssh -i ~/keys/deploy_key deploy@web01 hostname"]},titleHtml:"Log in to <code>web01</code> as <code>deploy</code>, with the key <code>~/keys/deploy_key</code>. SSH will complain about it. Fix that"},{id:"eff",title:"On `web01`, the main configuration says that passwords are off. They still work. Which file overrides it?",type:"answer_submitted",prompt:"Full path",accept:["/etc/ssh/sshd_config.d/50-cloud-init.conf","50-cloud-init.conf"],see:{t:"Harden the server",id:"s-harden-the-server"},near:[{k:"ans",v:"/etc/ssh/sshd_config",html:"That file says no. Another one is read before it. Look at the line with Include."}],hints:["Log in with <code>ssh learner@web01</code>. Look at the first lines of <code>/etc/ssh/sshd_config</code>. What does <code>Include</code> do?","It reads all files in <code>/etc/ssh/sshd_config.d</code>. Search them: <code>sudo grep -r PasswordAuthentication /etc/ssh</code>.","The file is <strong>/etc/ssh/sshd_config.d/50-cloud-init.conf</strong>. <code>sudo sshd -T | grep password</code> shows what really counts."],learnHtml:"You changed the settings, and nothing happened: a common trap. sshd takes the <strong>first</strong> value that it finds, and files in <code>sshd_config.d</code> are read first. Do this on web01, as learner.",answer:{v:"/etc/ssh/sshd_config.d/50-cloud-init.conf"},titleHtml:"On <code>web01</code>, the main configuration says that passwords are off. They still work. Which file overrides it?"},{id:"nopw",title:"Switch off passwords on `web01` for real. Test, then restart the service",type:"simulated_state",condition:"on(web01, sshd(passwordauthentication, no) && active(ssh))",see:{t:"Harden the server",id:"s-harden-the-server"},near:[{k:"if",cond:"on(web01, has(/etc/ssh/sshd_config.d/50-cloud-init.conf, /PasswordAuthentication no/) && !sshd(passwordauthentication, no))",html:"The file is right. The service still has the old settings: <code>sudo systemctl restart ssh</code>."},{k:"if",cond:"on(web01, failed(ssh))",html:"sshd did not start again. <code>sudo sshd -t</code> shows the mistake. Your session is still open, so you can repair it."},{k:"if",cond:"on(web01, gone(/etc/ssh/sshd_config.d/50-cloud-init.conf) && !sshd(passwordauthentication, no))",html:"Good idea, now the main file counts. Restart the service: <code>sudo systemctl restart ssh</code>."}],hints:["On web01, open the small file with <code>sudo nano</code>. Change one word.","<code>PasswordAuthentication no</code>. Then <code>sudo sshd -t</code>. If it prints nothing, restart the service. On Ubuntu it is called <code>ssh</code>.","On web01: <code>sudo nano /etc/ssh/sshd_config.d/50-cloud-init.conf</code>, change <strong>yes</strong> to <strong>no</strong>, save. Then <code>sudo sshd -t</code> and <code>sudo systemctl restart ssh</code>."],learnHtml:"Now change it where it counts. Always test with <code>sshd -t</code> before you restart, and keep your session open. A mistake here could lock you out of a server that is far away.",answer:{cmds:["ssh learner@web01","sudo sed -i 's/yes/no/' /etc/ssh/sshd_config.d/50-cloud-init.conf","sudo sshd -t","sudo systemctl restart ssh"]},titleHtml:"Switch off passwords on <code>web01</code> for real. Test, then restart the service"},{id:"root",title:"And nobody logs in as `root` any more",type:"simulated_state",condition:"on(web01, sshd(permitrootlogin, no) && active(ssh))",see:{t:"Harden the server",id:"s-harden-the-server"},near:[{k:"if",cond:"on(web01, has(/etc/ssh/sshd_config, /^PermitRootLogin no/m) && !sshd(permitrootlogin, no))",html:"The file is right. Now restart the service: <code>sudo systemctl restart ssh</code>."},{k:"if",cond:"on(web01, has(/etc/ssh/sshd_config, /^PermitRootLogin prohibit-password/m))",html:"That still allows root with a key. The task asks for <code>no</code>."}],hints:["The setting is called <code>PermitRootLogin</code>, in the main file on web01.","<code>sudo nano /etc/ssh/sshd_config</code>, find the line and change it to <code>no</code>. Then test and restart, as before.","On web01: change the line to <code>PermitRootLogin no</code>, then <code>sudo sshd -t</code>, then <code>sudo systemctl restart ssh</code>."],learnHtml:"<code>root</code> exists on every server, so attackers try this name first. Without it, they would have to guess a name as well. You log in as yourself, and use <code>sudo</code>. That also shows in the log who did what.",answer:{cmds:["sudo sed -i 's/^PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config","sudo sshd -t","sudo systemctl restart ssh","exit"]},titleHtml:"And nobody logs in as <code>root</code> any more"},{id:"prove",title:"Prove it from `admin01`: try to log in to `web01` with a password only",type:"simulated_state",condition:"ssh-denied == publickey",see:{t:"Harden the server",id:"s-harden-the-server"},near:[{k:"if",cond:"host(web01)",html:"You are still on web01. Type <code>exit</code>, and try it from admin01."},{k:"cmd",re:"^ssh (learner@)?web",fl:"",html:"That used your key, so you got in. Add <code>-o PubkeyAuthentication=no</code>."}],hints:["Go back to admin01 with <code>exit</code>. Then connect in a way that does not use your key.","The option is <code>-o</code>, followed by a setting: <code>PubkeyAuthentication=no</code>.","On admin01: <code>ssh -o PubkeyAuthentication=no learner@web01</code>. <strong>Permission denied (publickey)</strong> is exactly what you want to see."],learnHtml:"A lock that nobody has tested is only a hope. With <code>-o PubkeyAuthentication=no</code>, SSH leaves your key at home, as an attacker without a key would. The server should refuse at once, without asking for a password.",answer:{cmds:["ssh -o PubkeyAuthentication=no learner@web01"]},titleHtml:"Prove it from <code>admin01</code>: try to log in to <code>web01</code> with a password only"}],flags:[],quiz:[{id:"q1",prompt:"Which file may you give to others?",options:["`id_ed25519.pub`","`id_ed25519`","None","Both"],correct:0,explanation:"The public key is like a lock. You can hang it on every door. The private key opens all of them.",promptHtml:"Which file may you give to others?",optionsHtml:["<code>id_ed25519.pub</code>","<code>id_ed25519</code>","None","Both"],explHtml:"The public key is like a lock. You can hang it on every door. The private key opens all of them."},{id:"q2",prompt:"SSH warns that a host key has changed. What do you do?",options:["Delete known_hosts","Try again later","Ask, or compare the fingerprint in another way, before you connect","Type yes"],correct:2,explanation:"Usually the server was reinstalled. But it could also be somebody who sits between you and the server.",promptHtml:"SSH warns that a host key has changed. What do you do?",optionsHtml:["Delete known_hosts","Try again later","Ask, or compare the fingerprint in another way, before you connect","Type yes"],explHtml:"Usually the server was reinstalled. But it could also be somebody who sits between you and the server."},{id:"q3",prompt:"What does `-L 9090:localhost:8080` do?",options:["Connects your own port 9090 with port 8080, as seen from the server","Copies a file","Changes the port of SSH","Opens port 9090 on the server"],correct:0,explanation:"Attackers use tunnels too, to reach machines that are not on the internet.",promptHtml:"What does <code>-L 9090:localhost:8080</code> do?",optionsHtml:["Connects your own port 9090 with port 8080, as seen from the server","Copies a file","Changes the port of SSH","Opens port 9090 on the server"],explHtml:"Attackers use tunnels too, to reach machines that are not on the internet."},{id:"q4",prompt:"You change sshd_config on a server far away. What protects you from locking yourself out?",options:["Nothing","A longer password","Restarting twice","Keep the old session open, run `sshd -t`, and test the login in a second window"],correct:3,explanation:"Existing sessions survive a restart of sshd. So you can still repair it.",promptHtml:"You change sshd_config on a server far away. What protects you from locking yourself out?",optionsHtml:["Nothing","A longer password","Restarting twice","Keep the old session open, run <code>sshd -t</code>, and test the login in a second window"],explHtml:"Existing sessions survive a restart of sshd. So you can still repair it."}],groups:[{title:"Keys instead of passwords",checks:["key","copy","agent","mitm"]},{title:"Comfort and detours",checks:["conf","jump","tun","perm"]},{title:"Close the doors",checks:["eff","nopw","root","prove"]}],walk:`<ol>
<li><code>ssh-keygen -t ed25519</code>, press Enter for the place, type a passphrase twice</li>
<li><code>ssh-copy-id learner@web01</code>, <code>yes</code>, <code>shellschool</code></li>
<li><code>eval &quot;$(ssh-agent)&quot;</code>, <code>ssh-add</code>, <code>ssh learner@web01</code>, <code>exit</code></li>
<li><code>ssh learner@jump01</code> refuses. Compare the fingerprint with <code>cat server-keys.txt</code>. Then <code>ssh-keygen -R jump01</code>, and connect again</li>
<li><code>nano ~/.ssh/config</code>, write <code>Host web</code>, <code>HostName web01</code>, <code>User learner</code>. Then <code>ssh web</code></li>
<li><code>ssh -J learner@jump01 learner@db01</code></li>
<li><code>ssh -N -f -L 9090:localhost:8080 learner@web01</code>, then <code>curl http://localhost:9090</code>: kingfisher</li>
<li><code>chmod 600 ~/keys/deploy_key</code>, <code>ssh -i ~/keys/deploy_key deploy@web01</code></li>
<li>On web01: <code>sudo ls /etc/ssh/sshd_config.d</code> shows <code>50-cloud-init.conf</code></li>
<li>On web01: <code>sudo nano /etc/ssh/sshd_config.d/50-cloud-init.conf</code>, change yes to no. <code>sudo sshd -t</code>, <code>sudo systemctl restart ssh</code></li>
<li>On web01: in <code>/etc/ssh/sshd_config</code>, write <code>PermitRootLogin no</code>. Test and restart</li>
<li>On admin01: <code>ssh -o PubkeyAuthentication=no learner@web01</code>: Permission denied (publickey)</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How keys replace passwords</li>
<li>What to do when a server suddenly looks different</li>
<li>How to reach machines that are not reachable</li>
<li>How to secure an SSH server, and prove it</li>
</ul>
<h2 id="s-how-it-works">How it works</h2>
<p>SSH gives you a shell on another computer, and encrypts everything on the way. Two checks happen at every connection:</p>
<ol>
<li><strong>The server proves who it is</strong>, with its host key. Your computer remembers it in <code>~/.ssh/known_hosts</code>.</li>
<li><strong>You prove who you are</strong>, with a password or, better, with a key.</li>
</ol>
<p>A key pair has two halves. The <strong>private key</strong> stays with you. The <strong>public key</strong> goes to every server that you use, into the file <code>~/.ssh/authorized_keys</code>. The server asks a question that only the private key can answer. The key itself never travels.</p>
<h2 id="s-make-and-use-a-key">Make and use a key</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>ssh-keygen -t ed25519 -C &quot;mary at work&quot;</code></td>
<td>A new pair. Say yes to a passphrase</td>
</tr>
<tr>
<td><code>ssh-copy-id user@host</code></td>
<td>Puts the public half on a server</td>
</tr>
<tr>
<td><code>eval &quot;$(ssh-agent)&quot;</code></td>
<td>Starts the agent in this shell</td>
</tr>
<tr>
<td><code>ssh-add</code></td>
<td>Gives the key to the agent. You type the passphrase once</td>
</tr>
<tr>
<td><code>ssh-add -l</code></td>
<td>Which keys does it hold?</td>
</tr>
<tr>
<td><code>ssh-keygen -p -f key</code></td>
<td>Change the passphrase</td>
</tr>
<tr>
<td><code>ssh -i other_key user@host</code></td>
<td>Use another key</td>
</tr>
<tr>
<td><code>ssh -v user@host</code></td>
<td>Shows every step. The best help with problems</td>
</tr>
</tbody></table></div>
<p><code>ed25519</code> is short, fast and strong. For very old servers, use <code>-t rsa -b 4096</code>.</p>
<p>SSH is strict about permissions, and it refuses keys that others could read:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>File</th>
<th>Should be</th>
</tr>
</thead>
<tbody><tr>
<td><code>~/.ssh</code></td>
<td>700</td>
</tr>
<tr>
<td>Private keys</td>
<td>600</td>
</tr>
<tr>
<td><code>authorized_keys</code>, <code>config</code></td>
<td>600</td>
</tr>
<tr>
<td>Your home folder</td>
<td>not writable for others</td>
</tr>
</tbody></table></div>
<h2 id="s-when-the-host-key-changes">When the host key changes</h2>
<p>The first time, SSH shows a <strong>fingerprint</strong> and asks. Compare it with one that you got in another way: from a colleague, a document, the console of the server. Later, SSH compares it for you. If it has changed, you see a big warning.</p>
<ul>
<li>The server was reinstalled: normal. Check the new fingerprint, then <code>ssh-keygen -R host</code> removes the old key.</li>
<li>Nobody knows why: stop. Somebody could be sitting between you and the server.</li>
</ul>
<h2 id="s-short-names-ssh-config">Short names: ~/.ssh/config</h2>
<pre><code>Host web
    HostName web01
    User learner
    IdentityFile ~/.ssh/id_ed25519

Host db01
    ProxyJump learner@jump01
</code></pre>
<p>After that, <code>ssh web</code> is enough. <code>scp</code> and <code>rsync</code> know these names too.</p>
<h2 id="s-through-another-server">Through another server</h2>
<p>Important machines are often not reachable directly. You go through a <strong>jump host</strong>, also called a bastion.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>ssh -J user@jump01 user@db01</code></td>
<td>One command, two hops. Your keys stay at home</td>
</tr>
<tr>
<td><code>ssh -L 9090:localhost:8080 user@web01</code></td>
<td>A tunnel. Your port 9090 leads to port 8080 of the server</td>
</tr>
<tr>
<td><code>ssh -N -f -L ...</code></td>
<td>Only the tunnel, in the background</td>
</tr>
<tr>
<td><code>ssh -D 1080 user@web01</code></td>
<td>A proxy for all kinds of connections</td>
</tr>
<tr>
<td><code>ssh -R 8000:localhost:80 user@web01</code></td>
<td>The other way round: the server reaches you</td>
</tr>
</tbody></table></div>
<p>Read <code>-L</code> like this: <strong>my port : target as the server sees it : its port</strong>.</p>
<h2 id="s-copy-files">Copy files</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td><code>scp file user@host:folder/</code></td>
<td>One file</td>
</tr>
<tr>
<td><code>scp -r folder user@host:</code></td>
<td>A folder</td>
</tr>
<tr>
<td><code>rsync -av folder/ user@host:folder/</code></td>
<td>Many files. Copies only what changed</td>
</tr>
<tr>
<td><code>sftp user@host</code></td>
<td>Look around and copy by hand</td>
</tr>
</tbody></table></div>
<h2 id="s-harden-the-server">Harden the server</h2>
<p>The settings of the server are in <code>/etc/ssh/sshd_config</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td><code>PasswordAuthentication no</code></td>
<td>Ends the guessing of passwords</td>
</tr>
<tr>
<td><code>PermitRootLogin no</code></td>
<td>People log in with their own name, and use sudo</td>
</tr>
<tr>
<td><code>AllowUsers mary ops</code></td>
<td>Everybody else is refused</td>
</tr>
<tr>
<td><code>MaxAuthTries 3</code></td>
<td>Fewer attempts per connection</td>
</tr>
<tr>
<td><code>X11Forwarding no</code></td>
<td>Off, if nobody needs it</td>
</tr>
</tbody></table></div>
<p><strong>The first value wins.</strong> The line <code>Include /etc/ssh/sshd_config.d/*.conf</code> is at the top, so small files in that folder beat the main file. Cloud images often bring one that allows passwords. <code>sudo sshd -T</code> prints what really counts.</p>
<p>Change it in this order:</p>
<ol>
<li>Keep your session open.</li>
<li>Edit the file.</li>
<li><code>sudo sshd -t</code> must print nothing.</li>
<li><code>sudo systemctl restart ssh</code></li>
<li>Try to log in from a second window.</li>
</ol>
<p>Another port than 22 makes the log quieter, but it does not stop an attacker. Tools like <code>fail2ban</code> block addresses that fail too often.</p>
<h2 id="s-what-attackers-do-with-ssh">What attackers do with SSH</h2>
<ul>
<li>They try thousands of passwords, day and night. You saw it in <code>auth.log</code>.</li>
<li>They add their own key to <code>authorized_keys</code>, and come back whenever they like.</li>
<li>They look for private keys without a passphrase, and use them on the next server.</li>
<li>They build tunnels into networks that are closed from outside.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/ir/7966/final" target="_blank" rel="noopener noreferrer">NISTIR 7966, Security of Interactive and Automated Access Management Using SSH</a></li>
<li><a href="https://www.openssh.com/manual.html" target="_blank" rel="noopener noreferrer">OpenSSH manuals</a></li>
</ul>
`,module:"03-linux-administration",rabbits:[{id:"port22",title:"How SSH got the number 22",story:"telnet sends everything in the open, also passwords. After an attack in 1995, Tatu Ylonen wrote SSH to replace it. He wanted a port next to telnet (23) and FTP (21). 22 was free, he asked for it by email, and got it the next day.",clue:"Try the old protocol that SSH replaced.",when:"tried(/^telnet\\b/)",link:["He tells the story himself","https://www.ssh.com/academy/ssh/port"],clueHtml:"Try the old protocol that SSH replaced."},{id:"bishop",title:"The drunken bishop",story:"The small picture under a new key is drawn by a walk across a board, in diagonal steps like a chess bishop, but without a plan. It is really called the drunken bishop. People notice a changed picture faster than a changed number.",clue:"Look at the fingerprint of one of your keys.",when:"key-listed",link:["How the bishop walks","https://en.wikipedia.org/wiki/OpenSSH"],clueHtml:"Look at the fingerprint of one of your keys."},{id:"halfsecond",title:"Half a second that saved the internet",story:"In 2024, Andres Freund noticed that SSH logins took half a second longer than usual. He looked into it, and found a back door that someone had spent years hiding in a small tool called xz. It was about to reach most of the world's servers.",clue:"Measure how long an SSH command takes, with `time`.",when:"typed(/^time ssh /)",link:["The xz back door","https://en.wikipedia.org/wiki/XZ_Utils_backdoor"],clueHtml:"Measure how long an SSH command takes, with <code>time</code>."}]},{schema_version:1,id:"06-packages",title:"Packages, updates and trust",summary:"Repair a broken package source, update a server without surprises, and find a program that somebody has secretly replaced.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["linux","apt","dpkg","updates","supply-chain"],objectives:["Repair package sources","Update safely and hold back what must wait","Find out where a file comes from","Detect a changed program"],standards:{mitre_attack:["T1195.002","T1554","T1072"],nist:["SP 800-40r4"],cis:["Control 7"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0},apps:["terminal","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"Ticket 2298: updates fail since August",body:"From ops: files01 has not had a single update for three months. The database team asks you not to touch postgresql-16 this week.",icon:"report"},files:[{path:"/etc/apt/sources.list.d/crane-tools.list",owner:"root",content:`# a tool that somebody tried in July
deb http://download.crane-tools.example/apt stable main
`,age:160},{path:"/etc/apt/sources.list",owner:"root",content:`deb http://archive.ubuntu.test/ubuntu noble main universe
deb http://archive.ubuntu.test/ubuntu noble-updates main universe
deb http://security.ubuntu.test/ubuntu noble-security main universe
`,age:220},{path:"/etc/apt/apt.conf.d/20auto-upgrades",owner:"root",content:`APT::Periodic::Update-Package-Lists "0";
APT::Periodic::Unattended-Upgrade "0";
`,age:220}],pkgs:{curl:{ver:"8.5.0-2ubuntu10.4",later:{cand:"8.5.0-2ubuntu10.6",from:"noble-updates"},d:"command line tool for transferring data with URL syntax",files:["/usr/bin/curl"],kb:227},openssl:{ver:"3.0.13-0ubuntu3.4",later:{cand:"3.0.13-0ubuntu3.6",from:"noble-security"},d:"Secure Sockets Layer toolkit",files:["/usr/bin/openssl"],kb:1003},tzdata:{ver:"2026a-0ubuntu0.24.04",later:{cand:"2026c-0ubuntu0.24.04",from:"noble-updates"},d:"time zone and daylight-saving time data",kb:274},"linux-image-generic":{ver:"6.8.0-49.49",later:{cand:"6.8.0-50.51",from:"noble-security"},d:"Generic Linux kernel image",kb:14320},"postgresql-16":{ver:"16.4-0ubuntu0.24.04.2",later:{cand:"16.6-0ubuntu0.24.04.1",from:"noble-security"},d:"The World's Most Advanced Open Source Relational Database",files:["/usr/lib/postgresql/16/bin/postgres"],kb:15600},nginx:{ver:"1.24.0-2ubuntu7.1",d:"small and powerful web server",files:["/usr/sbin/nginx"],kb:520},iproute2:{ver:"6.1.0-1ubuntu6",d:"networking and traffic control tools",files:["/usr/bin/ip","/usr/bin/ss"],kb:1120},lsof:{ver:"4.95.0-1build3",d:"utility to list open files",files:["/usr/bin/lsof"],bad:"/usr/bin/lsof",kb:248},procps:{ver:"4.0.4-4ubuntu3",d:"/proc file system utilities",files:["/usr/bin/ps","/usr/bin/top","/usr/bin/free"],kb:708},"openssh-server":{ver:"9.6p1-3ubuntu13.5",d:"secure shell server",files:["/usr/sbin/sshd"],kb:509},tcpdump:{st:"un",ver:"4.99.4-3ubuntu4",d:"command-line network traffic analyzer",files:["/usr/bin/tcpdump"],deps:["libpcap0.8t64"],kb:479},"libpcap0.8t64":{st:"un",ver:"1.10.4-4.1ubuntu3",d:"system interface for user-level packet capture",kb:151},telnetd:{ver:"0.17+2.5-3ubuntu4",d:"old and insecure remote login server",files:["/usr/sbin/telnetd"],deps:["openbsd-inetd"],conf:{"/etc/telnetd.conf":`# login without encryption
port 23
`},kb:44},"openbsd-inetd":{ver:"0.20221205-2",auto:!0,d:"OpenBSD Internet Superserver",files:["/usr/sbin/inetd"],conf:{"/etc/inetd.conf":`telnet stream tcp nowait root /usr/sbin/telnetd
`},kb:36},"unattended-upgrades":{ver:"2.9.1+nmu4ubuntu1",d:"automatic installation of security upgrades",kb:52}}},checks:[{id:"bad",title:"`sudo apt update` fails. Which file contains the broken source?",type:"answer_submitted",prompt:"File name",accept:["crane-tools.list","/etc/apt/sources.list.d/crane-tools.list"],see:{t:"Sources",id:"s-sources"},near:[{k:"ans",v:"sources.list",html:"That is the main file, and it is fine. Look in <code>/etc/apt/sources.list.d</code>."}],hints:["Run <code>sudo apt update</code> and read the line that begins with <code>Err</code>.","The address contains &quot;crane-tools&quot;. Search for that word in the folder with the sources: <code>grep -r crane /etc/apt</code>.","It is <strong>crane-tools.list</strong>, in <code>/etc/apt/sources.list.d</code>."],learnHtml:"apt gets its lists from several <strong>sources</strong>. If one of them has disappeared, the whole update fails. The error message names the address. Then you look for the file that contains it.",answer:{v:"crane-tools.list"},titleHtml:"<code>sudo apt update</code> fails. Which file contains the broken source?"},{id:"upd",title:"Switch that source off, and fetch the package lists without an error",type:"simulated_state",condition:"apt == update || apt-ok",see:{t:"Sources",id:"s-sources"},near:[{k:"if",cond:"gone(/etc/apt/sources.list.d/crane-tools.list) && apt == update-failed",html:"The bad source is gone. Now try again: <code>sudo apt update</code>."},{k:"cmd",re:"^apt update",fl:"",html:"Fetching the lists changes the system, so it needs <code>sudo</code>."}],hints:["The file belongs to root. Delete it, or edit it.","<code>sudo rm</code> and the full path. Then fetch the lists again.","<code>sudo rm /etc/apt/sources.list.d/crane-tools.list</code>, then <code>sudo apt update</code>."],learnHtml:"Nobody needs this tool any more. You can delete the file, or put a <code>#</code> in front of the line. After that, the update works again for the first time since August.",answer:{cmds:["sudo rm /etc/apt/sources.list.d/crane-tools.list","sudo apt update"]},titleHtml:"Switch that source off, and fetch the package lists without an error"},{id:"count",title:"How many packages can be upgraded?",type:"answer_submitted",prompt:"Number",accept:["5"],see:{t:"The daily commands",id:"s-the-daily-commands"},near:[],hints:["The option is called <code>--upgradable</code>.","Type <code>apt list --upgradable</code> and count the lines, without the first one.","There are <strong>5</strong>."],learnHtml:"The lists are fresh now, so apt knows what is new. <code>apt list --upgradable</code> shows each package with its new and its old version. The last line of <code>apt update</code> also gives the number.",answer:{v:"5"},titleHtml:"How many packages can be upgraded?"},{id:"sec",title:"Three of them are security updates. Two are the database and the kernel. What is the third?",type:"answer_submitted",prompt:"Package",accept:["openssl"],see:{t:"The daily commands",id:"s-the-daily-commands"},near:[{k:"ans",v:"curl",html:"That one comes from noble-updates. Look for noble-security."},{k:"ans",v:"tzdata",html:"That one comes from noble-updates. Look for noble-security."}],hints:["Look at the word after the slash in each line of <code>apt list --upgradable</code>.","<code>apt list --upgradable | grep security</code> leaves three lines.","The third one is <strong>openssl</strong>. It protects nearly every encrypted connection of this server."],learnHtml:"After the slash, you see which source the update comes from. <code>noble-security</code> means that it repairs a hole that attackers could use. Those should never wait long.",answer:{v:"openssl"},titleHtml:"Three of them are security updates. Two are the database and the kernel. What is the third?"},{id:"hold",title:"The database team needs time. Hold back `postgresql-16`",type:"simulated_state",condition:"pkg(postgresql-16, hold)",see:{t:"Hold something back",id:"s-hold-something-back"},near:[{k:"cmd",re:"^apt-mark hold",fl:"",html:"This changes the system, so it needs <code>sudo</code>."}],hints:["The command is <code>apt-mark</code>.","<code>apt-mark hold</code> and the name of the package, with <code>sudo</code>.","<code>sudo apt-mark hold postgresql-16</code>. <code>apt-mark showhold</code> shows all of them."],learnHtml:"The database team wants to test the new version first. If you <strong>hold</strong> a package, <code>apt upgrade</code> leaves it alone. Remember that it also gets no security repairs until you release it.",answer:{cmds:["sudo apt-mark hold postgresql-16"]},titleHtml:"The database team needs time. Hold back <code>postgresql-16</code>"},{id:"up",title:"Install all other updates",type:"simulated_state",condition:"pkgver(openssl, 3.0.13-0ubuntu3.6) && pkgver(curl, 8.5.0-2ubuntu10.6) && pkgver(postgresql-16, 16.4-0ubuntu0.24.04.2)",see:{t:"The daily commands",id:"s-the-daily-commands"},near:[{k:"if",cond:"!pkg(postgresql-16, hold)",html:"Wait! Hold the database back first: <code>sudo apt-mark hold postgresql-16</code>."},{k:"if",cond:"pkgver(postgresql-16, 16.6-0ubuntu0.24.04.1)",html:"The database was updated too. Reset the lab, and hold it back first."},{k:"cmd",re:"^sudo apt install (openssl|curl)",fl:"",html:"That updates one package. <code>sudo apt upgrade</code> takes all of them."}],hints:["You have the lists already. Now comes the second command.","<code>sudo apt upgrade</code>. Check the plan, then answer <code>y</code>.","Type <code>sudo apt upgrade</code>, then <code>y</code>. The database stays at its old version."],learnHtml:"Now install the rest. apt shows its plan before it begins: read the line &quot;kept back&quot;, it should name the database. <code>-s</code> would show the plan without doing anything.",answer:{cmds:["sudo apt upgrade -y"]},titleHtml:"Install all other updates"},{id:"boot",title:"The server wants a restart now. Which package is the reason?",type:"answer_submitted",prompt:"Package",accept:["linux-image-generic"],see:{t:"Restart or not?",id:"s-restart-or-not"},near:[{k:"ans",v:"openssl",html:"Services that use it need a restart, but not the whole computer. Read <code>/var/run/reboot-required.pkgs</code>."}],hints:["Look at the files with &quot;reboot&quot; in their name: <code>ls /var/run</code>.","<code>cat /var/run/reboot-required.pkgs</code> names the packages.","It is <strong>linux-image-generic</strong>, the kernel. You would plan the restart for the evening, and tell everybody."],learnHtml:"Most updates work at once. A few need a restart, because the old version is still in memory. Ubuntu leaves a note in <code>/var/run</code>.",answer:{v:"linux-image-generic"},titleHtml:"The server wants a restart now. Which package is the reason?"},{id:"own",title:"Which package did the program `/usr/bin/ss` come from?",type:"answer_submitted",prompt:"Package",accept:["iproute2"],see:{t:"Whose file is this?",id:"s-whose-file-is-this"},near:[{k:"ans",v:"procps",html:"That one brings <code>ps</code> and <code>top</code>. Ask with <code>dpkg -S /usr/bin/ss</code>."}],hints:["<code>dpkg</code> has an option to search for a file. It is a capital letter.","<code>dpkg -S</code> and the full path.","<code>dpkg -S /usr/bin/ss</code> says <strong>iproute2</strong>."],learnHtml:"Every program belongs to a package. dpkg remembers which file came from where. That is useful if a program is missing, and also if you find one that belongs to <strong>no</strong> package.",answer:{v:"iproute2"},titleHtml:"Which package did the program <code>/usr/bin/ss</code> come from?"},{id:"ver",title:"Which version of `nginx` is installed?",type:"answer_submitted",prompt:"Version",accept:["1.24.0-2ubuntu7.1","1.24.0","nginx/1.24.0"],see:{t:"The daily commands",id:"s-the-daily-commands"},near:[],hints:["<code>apt-cache policy</code> shows the installed version and the available one.","<code>apt-cache policy nginx</code>. Read the line &quot;Installed&quot;.","It is <strong>1.24.0-2ubuntu7.1</strong>."],learnHtml:"&quot;Are we affected?&quot; is the first question when a new hole becomes known. The answer is in the exact version, also in the part after the dash: there, Ubuntu counts its own repairs.",answer:{v:"1.24.0-2ubuntu7.1"},titleHtml:"Which version of <code>nginx</code> is installed?"},{id:"inst",title:"Install `tcpdump`. What else comes with it?",type:"answer_submitted",prompt:"Package",accept:["libpcap0.8t64","libpcap0.8","libpcap"],see:{t:"The daily commands",id:"s-the-daily-commands"},near:[],hints:["Install it, and read the line &quot;additional packages&quot;.","<code>sudo apt install tcpdump</code> tells you what it will add.","It is <strong>libpcap0.8t64</strong>, a library that catches network packets. Wireshark uses it too."],learnHtml:"Many packages need others. apt works that out, and asks before it installs more than you wanted. Read that question. It is the moment to say no.",answer:{v:"libpcap0.8t64"},titleHtml:"Install <code>tcpdump</code>. What else comes with it?"},{id:"dbg",title:"Compare the installed programs with their packages. Which program has been changed?",type:"answer_submitted",prompt:"Full path",accept:["/usr/bin/lsof","lsof"],see:{t:"Has somebody replaced a program?",id:"s-has-somebody-replaced-a-program"},near:[{k:"ans",v:"/usr/bin/ss",html:"That one is original. Check with <code>sudo dpkg -V</code>."}],hints:["Another option of <code>dpkg</code> with a capital letter: V, for verify.","<code>sudo dpkg -V</code> checks all packages. A <code>5</code> in the line means that the contents have changed.","It is <strong>/usr/bin/lsof</strong>, the tool that shows open files and connections. That is hardly an accident."],learnHtml:"Attackers like to replace tools with versions that hide something. dpkg keeps a fingerprint of every file that it installed, and can compare them. If everything is original, it prints nothing.",answer:{v:"/usr/bin/lsof"},titleHtml:"Compare the installed programs with their packages. Which program has been changed?"},{id:"fix",title:"Put the original back",type:"simulated_state",condition:"pkg(lsof, clean)",see:{t:"Has somebody replaced a program?",id:"s-has-somebody-replaced-a-program"},near:[{k:"cmd",re:"^sudo apt install lsof",fl:"",html:"apt says that it is already the newest version. Add <code>--reinstall</code>."}],hints:["<code>apt install</code> has an option for this. It means &quot;install again&quot;.","The option is <code>--reinstall</code>.","<code>sudo apt install --reinstall lsof</code>. Check with <code>sudo dpkg -V lsof</code>: no output is good."],learnHtml:"You can install a package again over itself. Then all its files are original. On a real server, you would first save a copy of the changed file as evidence, and call the security team.",answer:{cmds:["sudo apt install --reinstall lsof"]},titleHtml:"Put the original back"},{id:"purge",title:"`telnetd` sends passwords in the open. Remove it, together with its configuration",type:"simulated_state",condition:"pkg(telnetd, gone) && gone(/etc/telnetd.conf)",see:{t:"The daily commands",id:"s-the-daily-commands"},near:[{k:"if",cond:"pkg(telnetd, rc)",html:"The program is gone, but its settings are still there. <code>sudo apt purge telnetd</code> removes them too."},{k:"cmd",re:"^sudo apt remove telnetd",fl:"",html:"That keeps the configuration. Use <code>purge</code>."}],hints:["There are two words for removing. You need the thorough one.","<code>sudo apt purge</code> and the name.","<code>sudo apt purge telnetd</code>, then <code>y</code>."],learnHtml:"telnet is a remote login without any encryption: everybody on the way can read the password. <code>remove</code> would leave its settings behind. <code>purge</code> takes them too.",answer:{cmds:["sudo apt purge -y telnetd"]},titleHtml:"<code>telnetd</code> sends passwords in the open. Remove it, together with its configuration"},{id:"auto",title:"Something was installed only because `telnetd` needed it. Remove that as well",type:"simulated_state",condition:"!pkg(openbsd-inetd, installed)",see:{t:"The daily commands",id:"s-the-daily-commands"},near:[],hints:["The last command told you what to type.","It is <code>sudo apt autoremove</code>. Read the list before you say yes.","<code>sudo apt autoremove</code>, then <code>y</code>. It removes openbsd-inetd."],learnHtml:"apt remembers which packages you wanted, and which came only because another one needed them. When that one is gone, they are left over. <code>autoremove</code> cleans them up.",answer:{cmds:["sudo apt autoremove -y"]},titleHtml:"Something was installed only because <code>telnetd</code> needed it. Remove that as well"},{id:"daily",title:"Let the server install security updates by itself from now on",detail:"`/etc/apt/apt.conf.d/20auto-upgrades`",type:"simulated_state",condition:'has(/etc/apt/apt.conf.d/20auto-upgrades, /Unattended-Upgrade "1"/) && has(/etc/apt/apt.conf.d/20auto-upgrades, /Update-Package-Lists "1"/)',see:{t:"Updates by themselves",id:"s-updates-by-themselves"},near:[{k:"if",cond:'has(/etc/apt/apt.conf.d/20auto-upgrades, /Unattended-Upgrade "1"/) && has(/etc/apt/apt.conf.d/20auto-upgrades, /Lists "0"/)',html:"It would install updates, but never fetch the list. Change the first line too."},{k:"if",cond:'has(/etc/apt/apt.conf.d/20auto-upgrades, /Lists "1"/) && has(/etc/apt/apt.conf.d/20auto-upgrades, /Upgrade "0"/)',html:"It would fetch the list, but install nothing. Change the second line too."}],hints:["Open the file with <code>sudo nano</code>. It has two lines.","Change both numbers from 0 to 1, and leave the quotes and the semicolons.","In <code>sudo nano /etc/apt/apt.conf.d/20auto-upgrades</code>, both lines end in <code>&quot;1&quot;;</code>."],learnHtml:"For three months, nobody noticed that the updates had stopped. The package unattended-upgrades is already here, but switched off. <code>&quot;0&quot;</code> means never, <code>&quot;1&quot;</code> means every day.",answer:{cmds:[`sudo sed -i 's/"0"/"1"/' /etc/apt/apt.conf.d/20auto-upgrades`]},titleHtml:"Let the server install security updates by itself from now on",detailHtml:"<code>/etc/apt/apt.conf.d/20auto-upgrades</code>"}],flags:[],quiz:[{id:"q1",prompt:"What is the difference between `apt update` and `apt upgrade`?",options:["upgrade fetches the list, update installs","update fetches the list, upgrade installs","update is only for root","None"],correct:1,explanation:"Without a fresh list, `upgrade` does not know that there is something new.",promptHtml:"What is the difference between <code>apt update</code> and <code>apt upgrade</code>?",optionsHtml:["upgrade fetches the list, update installs","update fetches the list, upgrade installs","update is only for root","None"],explHtml:"Without a fresh list, <code>upgrade</code> does not know that there is something new."},{id:"q2",prompt:"Why is a package from the official source safer than a script from a website?",options:["It is signed, and the computer checks the signature","It is always newer","It needs no root","It is smaller"],correct:0,explanation:"A changed package no longer fits its signature, and apt refuses it. A script that you pipe into bash is checked by nobody.",promptHtml:"Why is a package from the official source safer than a script from a website?",optionsHtml:["It is signed, and the computer checks the signature","It is always newer","It needs no root","It is smaller"],explHtml:"A changed package no longer fits its signature, and apt refuses it. A script that you pipe into bash is checked by nobody."},{id:"q3",prompt:"What is the difference between `remove` and `purge`?",options:["There is none","purge also deletes the configuration files","purge is faster","remove deletes everything"],correct:1,explanation:"Forgotten configuration can contain passwords. `dpkg -l` shows such leftovers as `rc`.",promptHtml:"What is the difference between <code>remove</code> and <code>purge</code>?",optionsHtml:["There is none","purge also deletes the configuration files","purge is faster","remove deletes everything"],explHtml:"Forgotten configuration can contain passwords. <code>dpkg -l</code> shows such leftovers as <code>rc</code>."},{id:"q4",prompt:"You held back a package. What must not happen now?",options:["Nothing","A restart","A new kernel","That everybody forgets it. Held packages get no security updates either"],correct:3,explanation:"Write down why, and until when. `apt-mark showhold` lists them.",promptHtml:"You held back a package. What must not happen now?",optionsHtml:["Nothing","A restart","A new kernel","That everybody forgets it. Held packages get no security updates either"],explHtml:"Write down why, and until when. <code>apt-mark showhold</code> lists them."}],groups:[{title:"Repair the updates",checks:["bad","upd","count","sec"]},{title:"Update with care",checks:["hold","up","boot"]},{title:"Know your software",checks:["own","ver","inst"]},{title:"Trust, but check",checks:["dbg","fix","purge","auto","daily"]}],walk:`<ol>
<li><code>sudo apt update</code> names crane-tools.example. <code>grep -r crane /etc/apt</code> finds <code>crane-tools.list</code></li>
<li><code>sudo rm /etc/apt/sources.list.d/crane-tools.list</code>, <code>sudo apt update</code></li>
<li><code>apt list --upgradable</code>: 5</li>
<li>In the same list, noble-security: linux-image-generic, postgresql-16, openssl</li>
<li><code>sudo apt-mark hold postgresql-16</code></li>
<li><code>sudo apt upgrade</code></li>
<li><code>cat /var/run/reboot-required.pkgs</code>: linux-image-generic</li>
<li><code>dpkg -S /usr/bin/ss</code>: iproute2</li>
<li><code>apt-cache policy nginx</code>: 1.24.0-2ubuntu7.1</li>
<li><code>sudo apt install tcpdump</code>: libpcap0.8t64</li>
<li><code>sudo dpkg -V</code>: /usr/bin/lsof</li>
<li><code>sudo apt install --reinstall lsof</code></li>
<li><code>sudo apt purge telnetd</code></li>
<li><code>sudo apt autoremove</code></li>
<li><code>sudo nano /etc/apt/apt.conf.d/20auto-upgrades</code>, both values to 1</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Where software comes from, and why you can trust it</li>
<li>How to update without breaking something important</li>
<li>How to find out which package a file belongs to</li>
<li>How to notice that a program has been replaced</li>
</ul>
<h2 id="s-two-layers">Two layers</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Tool</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>dpkg</code></td>
<td>Installs single <code>.deb</code> files, and remembers which file belongs to which package</td>
</tr>
<tr>
<td><code>apt</code></td>
<td>Finds packages on the internet, with everything they need, and calls <code>dpkg</code></td>
</tr>
</tbody></table></div>
<p>On Red Hat, Rocky and Fedora, the same pair is called <code>rpm</code> and <code>dnf</code>. On Alpine it is <code>apk</code>, on Arch <code>pacman</code>.</p>
<h2 id="s-sources">Sources</h2>
<p>apt reads its sources from <code>/etc/apt/sources.list</code> and from the files in <code>/etc/apt/sources.list.d</code>. One line looks like this:</p>
<pre><code>deb [signed-by=/usr/share/keyrings/tool.gpg] https://apt.example.com stable main
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>signed-by</code></td>
<td>Only packages with this signature are accepted</td>
</tr>
<tr>
<td>the address</td>
<td>Where to look</td>
</tr>
<tr>
<td><code>stable</code></td>
<td>The version, on Ubuntu for example <code>noble</code>, <code>noble-updates</code>, <code>noble-security</code></td>
</tr>
<tr>
<td><code>main</code></td>
<td>The section</td>
</tr>
</tbody></table></div>
<p>One broken source makes <code>apt update</code> fail, and then <strong>no</strong> updates arrive. Put a <code>#</code> in front of the line, or remove the file.</p>
<p>Every source that you add may replace every program on your computer. So add few, and only from people you trust.</p>
<h2 id="s-the-daily-commands">The daily commands</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo apt update</code></td>
<td>Fetch the lists</td>
</tr>
<tr>
<td><code>apt list --upgradable</code></td>
<td>What is new?</td>
</tr>
<tr>
<td><code>sudo apt upgrade</code></td>
<td>Install all updates</td>
</tr>
<tr>
<td><code>sudo apt install name</code></td>
<td>Install, or update one package</td>
</tr>
<tr>
<td><code>apt show name</code>, <code>apt search word</code></td>
<td>Look before you install</td>
</tr>
<tr>
<td><code>apt-cache policy name</code></td>
<td>Installed version, and which one is available</td>
</tr>
<tr>
<td><code>sudo apt remove name</code></td>
<td>Remove, but keep the configuration</td>
</tr>
<tr>
<td><code>sudo apt purge name</code></td>
<td>Remove everything</td>
</tr>
<tr>
<td><code>sudo apt autoremove</code></td>
<td>Remove what nobody needs any more</td>
</tr>
<tr>
<td><code>sudo apt install --reinstall name</code></td>
<td>Put the original files back</td>
</tr>
<tr>
<td><code>-s</code></td>
<td>With any of them: only show what would happen</td>
</tr>
</tbody></table></div>
<h2 id="s-hold-something-back">Hold something back</h2>
<p>Sometimes one program must stay as it is for a while: a database, or a driver.</p>
<pre><code>sudo apt-mark hold postgresql-16
apt-mark showhold
sudo apt-mark unhold postgresql-16
</code></pre>
<p>A held package gets no security updates either. Give it an end date.</p>
<h2 id="s-restart-or-not">Restart or not?</h2>
<p>Most updates work after the service has restarted. A new kernel needs a restart of the whole computer. Ubuntu then creates <code>/var/run/reboot-required</code>, and the file next to it, <code>reboot-required.pkgs</code>, names the packages.</p>
<h2 id="s-whose-file-is-this">Whose file is this?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>Which package owns this file?</td>
<td><code>dpkg -S /usr/bin/ss</code></td>
</tr>
<tr>
<td>Which files are in the package?</td>
<td><code>dpkg -L nginx</code></td>
</tr>
<tr>
<td>Is it installed?</td>
<td><code>dpkg -l nginx</code></td>
</tr>
<tr>
<td>Were its files changed?</td>
<td><code>sudo dpkg -V nginx</code></td>
</tr>
</tbody></table></div>
<p>In <code>dpkg -l</code>, <code>ii</code> means installed, <code>hi</code> held, and <code>rc</code> means removed, but the configuration is still there.</p>
<h2 id="s-has-somebody-replaced-a-program">Has somebody replaced a program?</h2>
<p>Attackers sometimes replace tools such as <code>ps</code>, <code>ss</code> or <code>lsof</code> with versions that hide their traces. <code>dpkg -V</code> compares every file with the fingerprint from the package. No output is good. A <code>5</code> in the line means that the contents are different:</p>
<pre><code>??5??????   /usr/bin/lsof
</code></pre>
<p><code>--reinstall</code> brings the original back. But the change is evidence of a break-in: copy the file first, and find out how it got there. And remember that an attacker with root rights could change the list of fingerprints too.</p>
<h2 id="s-updates-by-themselves">Updates by themselves</h2>
<p>Security updates should not wait for a person. The package <code>unattended-upgrades</code> installs them every night. Two lines in <code>/etc/apt/apt.conf.d/20auto-upgrades</code> switch it on:</p>
<pre><code>APT::Periodic::Update-Package-Lists &quot;1&quot;;
APT::Periodic::Unattended-Upgrade &quot;1&quot;;
</code></pre>
<p>A good plan for servers: security updates at once and automatically, everything else once a week, first on a test server.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/40/r4/final" target="_blank" rel="noopener noreferrer">NIST SP 800-40r4, Enterprise Patch Management</a></li>
</ul>
`,module:"03-linux-administration",rabbits:[{id:"leftpad",title:"Eleven lines that broke the web",story:"You looked at what depends on what. In 2016, a programmer deleted his tiny package left-pad, eleven lines that add spaces to a text. Thousands of projects needed it without knowing, and suddenly nobody could build them.",clue:"Ask which packages need another package, or what a package needs.",when:"typed(/^apt(-cache)? r?depends /)",link:["The left-pad story","https://en.wikipedia.org/wiki/Npm_left-pad_incident"],clueHtml:"Ask which packages need another package, or what a package needs."},{id:"supercow",title:"This apt has super cow powers",story:"On a real Debian or Ubuntu computer, `apt moo` draws a cow. It has been hidden in there for more than twenty years. Ours can only applaud you for knowing it. Moo.",clue:"Say to `apt` what a cow would say.",when:"tried(/\\bapt(-get)? moo\\b/)",link:["Easter eggs in software","https://en.wikipedia.org/wiki/Easter_egg_(media)"],clueHtml:"Say to <code>apt</code> what a cow would say."},{id:"debian",title:"Named after a love story",story:"The files are called .deb because of Debian. Ian Murdock started it in 1993, and put his girlfriend's name in front of his own: Deb and Ian. All the versions are named after toys from a famous film.",clue:"Look at one single package file format: ask `file` or `man` about deb, or list a `*.deb`.",when:"tried(/\\.deb\\b|\\b(man|whatis|apropos) deb\\b/)",link:["Debian","https://en.wikipedia.org/wiki/Debian"],clueHtml:"Look at one single package file format: ask <code>file</code> or <code>man</code> about deb, or list a <code>*.deb</code>."}]},{schema_version:1,id:"07-disks",title:"Disks that grow",summary:"Make a full file system larger while people are using it, add new ones, and learn what LVM, inodes and swap are for.",track:"core",difficulty:"advanced",estimated_minutes:45,tags:["linux","storage","lvm","ext4","swap","inodes"],objectives:["Read the storage of a server","Extend a file system without a break","Create and mount new volumes","Tell a full disk from missing inodes"],standards:{nist:["SP 800-123"],cis:["Control 3"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0},apps:["terminal","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"Ticket 2320: no room for photos",body:"From the yard: we cannot save any more container photos in /srv/yard. A new disk is in the server. Please do not stop anything, we are loading a ship.",icon:"report"},disks:[{name:"vdc",size:"20G",kb:20971520,fs:"LVM2_member"},{name:"vdd",size:"30G",kb:31457280}],lvm:{pv:[{dev:"vdc",kb:20967424,vg:"vg_data"}],vg:{vg_data:{}},lv:[{name:"lv_yard",vg:"vg_data",kb:20967424,fskb:20967424,size:"20.00g",fs:"ext4",used:20128700,uuid:"4d1f0c55-7a30-4b52-9e0b-2f8c6d7a1e90"}]},mounts:{"/dev/vg_data/lv_yard":"/srv/yard"},inodes:{"/srv":6414139},files:[{path:"/srv/yard/2026-11/HLXU104417.jpg",owner:"ops",content:"photo",age:1},{path:"/srv/sessions/README",owner:"root",content:`Session files of the old booking website. One tiny file for each visitor.
Nobody has cleaned this up since 2022.
`,age:900},{path:"/srv/sessions/sess_0a81f",owner:"www-data",content:"",age:800},{path:"/srv/sessions/sess_0a820",owner:"www-data",content:"",age:800},{path:"/srv/sessions/sess_0a821",owner:"www-data",content:"",age:799},{path:"/srv/yard/scan/queue.db",owner:"ops",content:"queue",age:0}],procs:[{pid:5210,user:"ops",name:"yard-scan",cmd:"/usr/local/bin/yard-scan --watch /srv/yard/scan",rss:18200}],holds:[{pid:5210,path:"/srv/yard/scan/queue.db"}]},checks:[{id:"full",title:"Which file system is nearly full? Give its mount point",type:"answer_submitted",prompt:"Mounted on",accept:["/srv/yard"],see:{t:"The layers",id:"s-the-layers"},near:[{k:"ans",v:"/",html:"That one has some room left. Look for the highest number in Use%."},{k:"ans",v:"/srv",html:"That one has a lot of room. Its trouble is another one, and comes later."}],hints:["You know the command from Linux 101. Look at the column Use%.","<code>df -h</code>. One line is close to 100%.","It is <strong>/srv/yard</strong>."],learnHtml:"Start with the question that people ask: &quot;Why can I not save?&quot; <code>df -h</code> shows every file system with its size and how much is used.",answer:{v:"/srv/yard"},titleHtml:"Which file system is nearly full? Give its mount point"},{id:"vg",title:"It does not lie directly on a disk, but in a volume group. What is that group called?",type:"answer_submitted",prompt:"Volume group",accept:["vg_data"],see:{t:"The layers",id:"s-the-layers"},near:[{k:"ans",v:"lv_yard",html:"That is the volume inside the group. What is the pool around it called?"}],hints:["The name of the device already contains it, before the dash.","<code>sudo vgs</code> lists all volume groups. The column VFree shows what is left.","It is <strong>vg_data</strong>, and it has nothing left. So the pool has to grow first."],learnHtml:"The name in the first column begins with <code>/dev/mapper</code>. That means <strong>LVM</strong>: the file system is a piece of a larger pool. The pool is called a volume group. <code>vgs</code> lists them, and it needs <code>sudo</code>.",answer:{v:"vg_data"},titleHtml:"It does not lie directly on a disk, but in a volume group. What is that group called?"},{id:"new",title:"Which disk is completely unused?",type:"answer_submitted",prompt:"Device",accept:["vdd","/dev/vdd"],see:{t:"The layers",id:"s-the-layers"},near:[{k:"ans",v:"vdc",html:"That one is in the pool already. Something hangs below it in the tree."}],hints:["Look for a disk that stands alone, without anything below it.","<code>lsblk</code>. Compare vdb, vdc and vdd.","It is <strong>vdd</strong>, with 30 GB."],learnHtml:"<code>lsblk</code> shows all disks as a tree. A disk that is in use has something below it, or a mount point behind it.",answer:{v:"vdd"},titleHtml:"Which disk is completely unused?"},{id:"pv",title:"Prepare that disk for LVM",type:"simulated_state",condition:"pvcreate == vdd || vgmember(vdd, vg_data)",see:{t:"Make it larger",id:"s-make-it-larger"},near:[{k:"cmd",re:"pvcreate .*vd[abc]",fl:"",html:"Stop! That disk is in use. The empty one is <code>/dev/vdd</code>."},{k:"cmd",re:"^pvcreate",fl:"",html:"Only root may change disks. Use <code>sudo</code>."}],hints:["The command begins with <code>pv</code>, and it creates something.","<code>pvcreate</code>, with <code>sudo</code>, and the device.","<code>sudo pvcreate /dev/vdd</code>"],learnHtml:"Before a disk can join the pool, LVM writes a small label on it. This is called a <strong>physical volume</strong>. Everything on the disk is lost, so check the name twice.",answer:{cmds:["sudo pvcreate /dev/vdd"]},titleHtml:"Prepare that disk for LVM"},{id:"ext",title:"Add it to the volume group",type:"simulated_state",condition:"vgmember(vdd, vg_data)",see:{t:"Make it larger",id:"s-make-it-larger"},near:[{k:"cmd",re:"vgcreate",fl:"",html:"That makes a second pool. You want to enlarge the one that exists: <code>vgextend</code>."}],hints:["The command begins with <code>vg</code>, and it extends something.","<code>vgextend</code>, then the name of the group, then the disk.","<code>sudo vgextend vg_data /dev/vdd</code>. <code>sudo vgs</code> now shows free space."],learnHtml:"Now put the disk into the pool. The group gets larger at once, and nobody notices anything.",answer:{cmds:["sudo vgextend vg_data /dev/vdd"]},titleHtml:"Add it to the volume group"},{id:"grow",title:"Give `/srv/yard` 10 GB more, while it stays in use",type:"simulated_state",condition:"fssize(/srv/yard, 29)",see:{t:"Make it larger",id:"s-make-it-larger"},near:[{k:"if",cond:"lvextend == lv_yard && !fssize(/srv/yard, 29)",html:"The volume is larger, but the file system does not know it yet. <code>sudo resize2fs /dev/vg_data/lv_yard</code>."},{k:"cmd",re:"lvextend .*-L 10G",fl:"",html:"That means 10 GB in total, less than now. Write <code>+10G</code>."},{k:"cmd",re:"lvextend",fl:"",html:"Check the name of the volume, <code>/dev/vg_data/lv_yard</code>, and if the group has free space: <code>sudo vgs</code>."}],hints:["The command begins with <code>lv</code>. You want &quot;10 GB more&quot;, not &quot;10 GB in total&quot;.","<code>-L +10G</code> with a plus sign means more. <code>-r</code> takes the file system along.","<code>sudo lvextend -r -L +10G /dev/vg_data/lv_yard</code>. Then look at <code>df -h</code> again."],learnHtml:"There are two layers to enlarge: the volume, and the file system in it. <code>lvextend</code> does the first. With <code>-r</code>, it does both. The people in the yard can go on working all the time.",answer:{cmds:["sudo lvextend -r -L +10G /dev/vg_data/lv_yard"]},titleHtml:"Give <code>/srv/yard</code> 10 GB more, while it stays in use"},{id:"cam",title:"Make a new volume `lv_cams` with 5 GB in the same group",type:"simulated_state",condition:"lvkb(lv_cams, 5)",see:{t:"The layers",id:"s-the-layers"},near:[{k:"if",cond:"lvcreate && !lvkb(lv_cams, 5)",html:"The name or the size is different. It should be <code>lv_cams</code>, with 5 GB. Remove the wrong one with <code>sudo lvremove</code>."}],hints:["<code>lvcreate</code>, with three pieces of information.","<code>-L</code> for the size, <code>-n</code> for the name, and the group at the end.","<code>sudo lvcreate -L 5G -n lv_cams vg_data</code>"],learnHtml:"The cameras get a volume of their own. Then they can never fill the space of the others. A new volume needs a size, a name and the group from which it is cut.",answer:{cmds:["sudo lvcreate -L 5G -n lv_cams vg_data"]},titleHtml:"Make a new volume <code>lv_cams</code> with 5 GB in the same group"},{id:"mount",title:"Put ext4 on it, and mount it at `/srv/cams`",type:"simulated_state",condition:"mounted(/srv/cams)",see:{t:"The layers",id:"s-the-layers"},near:[{k:"if",cond:"mkfs == lv_cams && !exists(/srv/cams)",html:"The file system is ready. Now make the folder <code>/srv/cams</code>."},{k:"if",cond:"mkfs == lv_cams && exists(/srv/cams)",html:"Both are ready. Now mount it."},{k:"if",cond:"mkfs == lv_yard",html:"Oh no. That was the volume with the photos, and they are gone. Good that this is a simulation: press Reset."}],hints:["Three commands: <code>mkfs.ext4</code>, <code>mkdir</code>, <code>mount</code>.","The device is <code>/dev/vg_data/lv_cams</code>.","<code>sudo mkfs.ext4 /dev/vg_data/lv_cams</code>, <code>sudo mkdir /srv/cams</code>, <code>sudo mount /dev/vg_data/lv_cams /srv/cams</code>."],learnHtml:"A new volume is empty space. It needs a file system, a folder, and a mount, just like a partition.",answer:{cmds:["sudo mkfs.ext4 /dev/vg_data/lv_cams","sudo mkdir /srv/cams","sudo mount /dev/vg_data/lv_cams /srv/cams"]},titleHtml:"Put ext4 on it, and mount it at <code>/srv/cams</code>"},{id:"tab",title:"Mount it at every boot, and test the line",type:"simulated_state",condition:'has(/etc/fstab, /^(UUID="?[0-9a-f-]{30,36}"?|\\/dev\\/(mapper\\/vg_data-lv_cams|vg_data\\/lv_cams))\\s+\\/srv\\/cams\\s+ext4\\s+\\S+/m) && (mount-a == 0 || fstab-checked == 0)',see:{t:"The layers",id:"s-the-layers"},near:[{k:"if",cond:"has(/etc/fstab, /\\/srv\\/cams\\s+ext4/) && mount-a != 0",html:"The line is there. Now test it: <code>sudo mount -a</code>, or <code>sudo findmnt --verify</code>."},{k:"if",cond:"!has(/etc/fstab, /vda1/)",html:"The other lines are gone! With <code>tee</code>, you need <code>-a</code> to add something. Press Reset, or write them again."}],hints:["The line has six parts. Look at the others in the file: <code>cat /etc/fstab</code>.","<code>/dev/vg_data/lv_cams /srv/cams ext4 defaults 0 2</code>. Add it at the end, with <code>sudo nano</code>. Then test it.","Add that line, save, then <code>sudo mount -a</code>. No output means that all lines are fine."],learnHtml:"Without a line in <code>/etc/fstab</code>, the mount is gone after the next restart. The name of an LVM volume never changes, so here you may use it instead of the UUID.",answer:{cmds:["echo '/dev/vg_data/lv_cams /srv/cams ext4 defaults 0 2' | sudo tee -a /etc/fstab","sudo mount -a"]},titleHtml:"Mount it at every boot, and test the line"},{id:"ino",title:"`/srv` has plenty of space, but nobody can create a file there. How many percent of its inodes are used?",type:"answer_submitted",prompt:"Percent",accept:["100","100%"],see:{t:"Inodes",id:"s-inodes"},near:[{k:"ans",v:"19",html:"That is the space. You want the inodes: <code>df -i /srv</code>."}],hints:["<code>df</code> can count inodes instead of space, with one letter.","<code>df -i /srv</code>. Look at the column IUse%.","It is <strong>100</strong>%. Not one single file can be added."],learnHtml:"Every file needs an <strong>inode</strong>, a small card with its details. A file system has only a certain number of them. When they are used up, you cannot make new files, although there is a lot of space left.",answer:{v:"100"},titleHtml:"<code>/srv</code> has plenty of space, but nobody can create a file there. How many percent of its inodes are used?"},{id:"tiny",title:"Which folder in `/srv` holds the millions of tiny files?",type:"answer_submitted",prompt:"Folder",accept:["/srv/sessions","sessions","/srv/sessions/"],see:{t:"Inodes",id:"s-inodes"},near:[{k:"ans",v:"/srv/yard",html:"That one has its own file system. Look for a folder with tiny files."},{k:"ans",v:"/srv/share",html:"Only a few files there. Look at the others."}],hints:["Look at the folders in <code>/srv</code>. One of them belongs to a website that no longer exists.","<code>ls /srv</code>, then read the README files: <code>cat /srv/*/README</code>.","It is <strong>/srv/sessions</strong>. After asking the owner, you would delete them with <code>find -mtime +30 -delete</code>."],learnHtml:"Such a file system has millions of very small files somewhere. Usually an old program made them, and nobody ever cleaned up.",answer:{v:"/srv/sessions"},titleHtml:"Which folder in <code>/srv</code> holds the millions of tiny files?"},{id:"swap",title:"Add 1 GB of swap in the file `/swap2.img`",type:"simulated_state",condition:"swapon == /swap2.img && mode(/swap2.img, 600)",see:{t:"Swap",id:"s-swap"},near:[{k:"if",cond:"exists(/swap2.img) && !mode(/swap2.img, 600)",html:"Others could read it, and with it parts of the memory. <code>sudo chmod 600 /swap2.img</code>."},{k:"if",cond:"fallocate == /swap2.img && mode(/swap2.img, 600) && !mkswap",html:"Now prepare it: <code>sudo mkswap /swap2.img</code>."},{k:"if",cond:"mkswap == /swap2.img && swapon != /swap2.img",html:"Ready. Switch it on: <code>sudo swapon /swap2.img</code>."}],hints:["The four commands are <code>fallocate</code>, <code>chmod</code>, <code>mkswap</code> and <code>swapon</code>.","<code>sudo fallocate -l 1G /swap2.img</code>, and then <code>sudo chmod 600 /swap2.img</code>, because it can contain secrets from memory.","After these two: <code>sudo mkswap /swap2.img</code>, then <code>sudo swapon /swap2.img</code>. <code>swapon --show</code> shows it."],learnHtml:"<strong>Swap</strong> is a reserve on the disk for the time when memory runs out. It can simply be a file. Four steps: reserve the space, protect it, prepare it, switch it on.",answer:{cmds:["sudo fallocate -l 1G /swap2.img","sudo chmod 600 /swap2.img","sudo mkswap /swap2.img","sudo swapon /swap2.img"]},titleHtml:"Add 1 GB of swap in the file <code>/swap2.img</code>"},{id:"busy",title:"`/srv/yard` cannot be unmounted, because a program uses it. Which one?",type:"answer_submitted",prompt:"Program",accept:["yard-scan"],see:{t:"Unplug it properly",id:"s-unplug-it-properly"},near:[{k:"ans",v:"ops",html:"That is the user. The program is in the first column."},{k:"ans",v:"5210",html:"That is the process number. What is the program called?"}],hints:["Try <code>sudo umount /srv/yard</code>. It says &quot;target is busy&quot;.","The command that lists open files is <code>lsof</code>. Give it the folder.","<code>sudo lsof /srv/yard</code> shows <strong>yard-scan</strong>. You would ask ops before you stop it."],learnHtml:"You cannot unmount a file system while somebody uses it. That protects the data. To find out who it is, ask for the open files on it.",answer:{v:"yard-scan"},titleHtml:"<code>/srv/yard</code> cannot be unmounted, because a program uses it. Which one?"}],flags:[],quiz:[{id:"q1",prompt:"What is the main advantage of LVM?",options:["It is faster","It needs no file system","It encrypts everything","You can make volumes larger later, also across several disks"],correct:3,explanation:"With plain partitions, the next partition is usually in the way.",promptHtml:"What is the main advantage of LVM?",optionsHtml:["It is faster","It needs no file system","It encrypts everything","You can make volumes larger later, also across several disks"],explHtml:"With plain partitions, the next partition is usually in the way."},{id:"q2",prompt:"You extended the volume. The file system still shows the old size. What is missing?",options:["A restart","Another disk","Growing the file system as well, with `resize2fs` or `lvextend -r`","A new mount point"],correct:2,explanation:"Volume and file system are two layers. `-r` does both at once.",promptHtml:"You extended the volume. The file system still shows the old size. What is missing?",optionsHtml:["A restart","Another disk","Growing the file system as well, with <code>resize2fs</code> or <code>lvextend -r</code>","A new mount point"],explHtml:"Volume and file system are two layers. <code>-r</code> does both at once."},{id:"q3",prompt:"`df -h` shows 40% used, and still: No space left on device. What do you check?",options:["The cable","The inodes, with `df -i`","The memory","The password"],correct:1,explanation:"Every file needs an inode. Millions of tiny files use them up long before the space is gone.",promptHtml:"<code>df -h</code> shows 40% used, and still: No space left on device. What do you check?",optionsHtml:["The cable","The inodes, with <code>df -i</code>","The memory","The password"],explHtml:"Every file needs an inode. Millions of tiny files use them up long before the space is gone."},{id:"q4",prompt:"Is RAID a backup?",options:["Yes, everything is there twice","No. It protects against a broken disk, not against deleting or ransomware","Only with LVM","Only RAID 5"],correct:1,explanation:"A deleted file is deleted on both disks, in the same second.",promptHtml:"Is RAID a backup?",optionsHtml:["Yes, everything is there twice","No. It protects against a broken disk, not against deleting or ransomware","Only with LVM","Only RAID 5"],explHtml:"A deleted file is deleted on both disks, in the same second."}],groups:[{title:"Understand what is there",checks:["full","vg","new"]},{title:"Grow without a break",checks:["pv","ext","grow"]},{title:"Something new",checks:["cam","mount","tab"]},{title:"When full does not mean full",checks:["ino","tiny","swap","busy"]}],walk:`<ol>
<li><code>df -h</code>: /srv/yard is at 97%</li>
<li><code>sudo vgs</code>: vg_data. No free space left in it</li>
<li><code>lsblk</code>: vdd has nothing below it</li>
<li><code>sudo pvcreate /dev/vdd</code></li>
<li><code>sudo vgextend vg_data /dev/vdd</code></li>
<li><code>sudo lvextend -r -L +10G /dev/vg_data/lv_yard</code></li>
<li><code>sudo lvcreate -L 5G -n lv_cams vg_data</code></li>
<li><code>sudo mkfs.ext4 /dev/vg_data/lv_cams</code>, <code>sudo mkdir /srv/cams</code>, <code>sudo mount /dev/vg_data/lv_cams /srv/cams</code></li>
<li>Add <code>/dev/vg_data/lv_cams /srv/cams ext4 defaults 0 2</code> to <code>/etc/fstab</code>, then <code>sudo mount -a</code></li>
<li><code>df -i /srv</code>: 100%</li>
<li><code>ls /srv</code>, <code>cat /srv/sessions/README</code></li>
<li><code>sudo fallocate -l 1G /swap2.img</code>, <code>sudo chmod 600 /swap2.img</code>, <code>sudo mkswap /swap2.img</code>, <code>sudo swapon /swap2.img</code></li>
<li><code>sudo umount /srv/yard</code> is refused. <code>sudo lsof /srv/yard</code>: yard-scan</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How disks, volumes and file systems fit together</li>
<li>How to make a file system larger without a break</li>
<li>Why a disk can be full although it is not</li>
<li>What swap is for</li>
</ul>
<h2 id="s-the-layers">The layers</h2>
<pre><code>file system    /srv/yard        ext4
logical volume lv_yard          a piece, as large as you like
volume group   vg_data          one big pool
physical vol.  /dev/vdc  /dev/vdd
disk           vdc       vdd
</code></pre>
<p>Without <strong>LVM</strong>, a file system sits in a partition, and a partition cannot simply grow. LVM puts a pool in between. You throw disks into the pool, and cut volumes out of it. Both can happen while the server is running.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Layer</th>
<th>Show</th>
<th>Create</th>
<th>Enlarge</th>
</tr>
</thead>
<tbody><tr>
<td>Physical volume (PV)</td>
<td><code>sudo pvs</code></td>
<td><code>pvcreate /dev/vdd</code></td>
<td></td>
</tr>
<tr>
<td>Volume group (VG)</td>
<td><code>sudo vgs</code></td>
<td><code>vgcreate vg_data /dev/vdc</code></td>
<td><code>vgextend vg_data /dev/vdd</code></td>
</tr>
<tr>
<td>Logical volume (LV)</td>
<td><code>sudo lvs</code></td>
<td><code>lvcreate -L 5G -n lv_cams vg_data</code></td>
<td><code>lvextend -L +10G ...</code></td>
</tr>
<tr>
<td>File system</td>
<td><code>df -h</code></td>
<td><code>mkfs.ext4 /dev/vg_data/lv_cams</code></td>
<td><code>resize2fs ...</code></td>
</tr>
</tbody></table></div>
<p><code>lsblk</code> shows all layers as a tree. Volumes have two names for the same thing: <code>/dev/vg_data/lv_yard</code> and <code>/dev/mapper/vg_data-lv_yard</code>.</p>
<h2 id="s-make-it-larger">Make it larger</h2>
<ol>
<li><code>sudo pvcreate /dev/vdd</code> prepares the new disk</li>
<li><code>sudo vgextend vg_data /dev/vdd</code> puts it into the pool</li>
<li><code>sudo lvextend -r -L +10G /dev/vg_data/lv_yard</code> enlarges the volume, and with <code>-r</code> the file system too</li>
</ol>
<div class="md-t"><table>
<thead>
<tr>
<th>Size</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>-L +10G</code></td>
<td>10 GB more</td>
</tr>
<tr>
<td><code>-L 10G</code></td>
<td>10 GB in total</td>
</tr>
<tr>
<td><code>-l +100%FREE</code></td>
<td>Everything that is left</td>
</tr>
</tbody></table></div>
<p>Leave something free in the pool. You will need it one day, and then you will be glad. Making a file system <strong>smaller</strong> is risky, and possible only while it is not mounted. XFS cannot shrink at all.</p>
<h2 id="s-unplug-it-properly">Unplug it properly</h2>
<p><code>umount</code> refuses while somebody uses the file system: &quot;target is busy&quot;.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo lsof /srv/yard</code></td>
<td>Open files on it, with the programs</td>
</tr>
<tr>
<td><code>sudo fuser -m /srv/yard</code></td>
<td>Only the process numbers</td>
</tr>
</tbody></table></div>
<p>Your own shell counts as well: leave the folder first. <code>mount -o remount,ro /srv/yard</code> makes a file system read-only without unmounting it.</p>
<h2 id="s-inodes">Inodes</h2>
<p>For every file, the file system keeps a small card with owner, rights, times and the place of the data: the <strong>inode</strong>. Their number is fixed when the file system is made. Millions of tiny files can use up all inodes, although there is a lot of space left. The error message is the same: &quot;No space left on device&quot;.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>df -i</code></td>
<td>Used and free inodes</td>
</tr>
<tr>
<td><code>sudo du --inodes -s /srv/* | sort -n</code></td>
<td>Which folder has the most files, on a real server</td>
</tr>
<tr>
<td><code>ls folder | wc -l</code></td>
<td>How many are in this one?</td>
</tr>
</tbody></table></div>
<h2 id="s-swap">Swap</h2>
<p><strong>Swap</strong> is disk space that helps out when the memory is full. It is much slower than real memory, so it only buys time. Without any swap, the kernel has to stop a program at once.</p>
<pre><code>sudo fallocate -l 1G /swap2.img
sudo chmod 600 /swap2.img
sudo mkswap /swap2.img
sudo swapon /swap2.img
</code></pre>
<p>The mode 600 matters: swap can contain passwords from memory. For every boot, add <code>/swap2.img none swap sw 0 0</code> to <code>/etc/fstab</code>.</p>
<h2 id="s-which-file-system">Which file system?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Good to know</th>
</tr>
</thead>
<tbody><tr>
<td>ext4</td>
<td>The usual one. Reliable, can grow and shrink</td>
</tr>
<tr>
<td>XFS</td>
<td>Default on Red Hat. Good with large files, cannot shrink</td>
</tr>
<tr>
<td>Btrfs, ZFS</td>
<td>Snapshots, checksums, compression</td>
</tr>
<tr>
<td>vfat</td>
<td>For the small EFI partition and USB sticks</td>
</tr>
</tbody></table></div>
<h2 id="s-several-disks-together-raid">Several disks together: RAID</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Level</th>
<th>Disks</th>
<th>Survives</th>
<th>Costs</th>
</tr>
</thead>
<tbody><tr>
<td>RAID 0</td>
<td>2 or more</td>
<td>nothing</td>
<td>nothing, but one broken disk loses everything</td>
</tr>
<tr>
<td>RAID 1</td>
<td>2</td>
<td>1 disk</td>
<td>half the space</td>
</tr>
<tr>
<td>RAID 5</td>
<td>3 or more</td>
<td>1 disk</td>
<td>one disk</td>
</tr>
<tr>
<td>RAID 6</td>
<td>4 or more</td>
<td>2 disks</td>
<td>two disks</td>
</tr>
<tr>
<td>RAID 10</td>
<td>4 or more</td>
<td>1 disk per pair</td>
<td>half the space</td>
</tr>
</tbody></table></div>
<p>On Linux, <code>mdadm</code> manages RAID, and <code>cat /proc/mdstat</code> shows its health. <strong>RAID is not a backup.</strong></p>
<h2 id="s-encryption">Encryption</h2>
<p>A stolen disk can be read by anybody, unless it is encrypted. <strong>LUKS</strong> adds a layer for that: <code>cryptsetup luksFormat</code>, then <code>cryptsetup open</code>. After that, you use it like every other disk. Laptops and servers in foreign rooms should have it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://man7.org/linux/man-pages/man8/lvm.8.html" target="_blank" rel="noopener noreferrer">LVM manual page</a></li>
</ul>
`,module:"03-linux-administration",rabbits:[{id:"fiveMB",title:"Five megabytes, one tonne",story:"In 1956, IBM delivered the first hard disk. It stored about five megabytes, one photo from your phone, and weighed around a tonne. A forklift brought it to the plane. You have just managed gigabytes with one line.",clue:"List all disks with every detail, using `fdisk`.",when:"fdisk-l",link:["The first hard disk","https://en.wikipedia.org/wiki/IBM_305_RAMAC"],clueHtml:"List all disks with every detail, using <code>fdisk</code>."},{id:"lostfound",title:"The lost property office",story:"Every ext4 disk has a folder called lost+found. After a crash, the repair program puts pieces of files there when it no longer knows their names. Like at a railway station, most of it is never collected.",clue:"A fresh file system is not completely empty. Look inside it.",when:"tried(/lost\\\\?\\+found/)",link:["fsck","https://en.wikipedia.org/wiki/Fsck"],clueHtml:"A fresh file system is not completely empty. Look inside it."},{id:"swapstory",title:"Memory that is not there",story:"Swap lets a computer pretend to have more memory than it has. In 1962, the Atlas computer in Manchester did this first, with a magnetic drum. Some people said it was cheating. Today, every phone does it.",clue:"Ask the computer about its swap space.",when:"typed(/^(sudo )?(swapon --show|cat \\/proc\\/swaps)/)",link:["The Atlas computer","https://en.wikipedia.org/wiki/Atlas_(computer)"],clueHtml:"Ask the computer about its swap space."}]},{schema_version:1,id:"08-network",title:"Network settings and a firewall",summary:"A server has moved to another room, and now nothing finds it. Repair its network, then decide which doors stay open.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["linux","network","netplan","dns","ufw","firewall"],objectives:["Test a connection step by step","Change addresses gateway and DNS for good","See which services listen to the world","Set up a firewall without locking yourself out"],standards:{mitre_attack:["T1046","T1562.004"],nist:["SP 800-41r1"],cis:["Control 4","Control 12"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0},apps:["terminal","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"Ticket 2325: files01 has moved",body:"From ops: the server is in the new rack since this morning. Since then it cannot reach anything by name, and the backups cannot leave the building. The old room used other addresses.",icon:"report"},files:[{path:"/etc/netplan/50-cloud-init.yaml",owner:"root",mode:"600",content:`# Network of files01, written for the OLD room
network:
  version: 2
  ethernets:
    eth0:
      addresses:
        - 10.20.4.17/24
      routes:
        - to: default
          via: 10.20.4.254
      nameservers:
        addresses: [10.99.0.53]
`,age:400},{path:"/etc/hosts",owner:"root",content:`127.0.0.1 localhost
127.0.1.1 files01.harbourline.lab files01
10.20.4.17 files01.harbourline.lab files01
`,age:400},{path:"/home/learner/new-room.txt",content:`New rack, room 2.14
-------------------
Gateway     10.20.4.1
DNS server  10.20.4.2
Second card eth1: 172.16.8.17/24, only for the backup network
Camera server: 10.20.4.77, please call it cam01
`,age:0},{path:"/usr/lib/systemd/system/yard-db.service",owner:"root",content:`[Unit]
Description=Test database of the yard

[Service]
ExecStart=/opt/yard-db/dbd --listen 0.0.0.0:3306

[Install]
WantedBy=multi-user.target
`,age:60},{path:"/opt/yard-db/dbd",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE12%"}],services:[{unit:"yard-db",state:"active",since:"50d",enabled:!0,id:"dbd",ports:[{port:3306}],http:{"http://web01/":`Harbourline intranet, running on web01
`}}],net:{nics:[{name:"eth0",mac:"52:54:00:3a:91:c4",addr:["10.20.4.17/24"]},{name:"eth1",mac:"52:54:00:3a:91:c5",addr:[],up:!1}],gw:"10.20.4.254",goodgw:"10.20.4.1",dns:["10.99.0.53"],gooddns:"10.20.4.2",up:["10.20.7.30"]}},checks:[{id:"addr",title:"Which address does the card `eth0` have?",type:"answer_submitted",prompt:"Address",accept:["10.20.4.17","10.20.4.17/24"],see:{t:"Four things every server needs",id:"s-four-things-every-server-needs"},near:[{k:"ans",v:"127.0.0.1",html:"That is <code>lo</code>, the computer itself. Look at eth0."}],hints:["The command is <code>ip</code>, with the letter a for address.","<code>ip -br a</code> gives a short table. Look at the line of eth0.","It is <strong>10.20.4.17</strong>. That one is still right in the new room."],learnHtml:"Begin with the server itself: does its network card have an address? <code>ip a</code> shows all cards. <code>lo</code> is the computer talking to itself, and <code>eth0</code> is the first real card.",answer:{v:"10.20.4.17"},titleHtml:"Which address does the card <code>eth0</code> have?"},{id:"name",title:"`ping -c 1 web01` fails, but `ping -c 1 10.20.4.20` works. What is broken?",type:"answer_submitted",prompt:"Three letters",accept:["dns","the dns","name resolution","dns server","names"],see:{t:"Test from the inside to the outside",id:"s-test-from-the-inside-to-the-outside"},near:[{k:"ans",v:"gateway",html:"Good thought, and we will come to that. But a neighbour needs no gateway. What translates names?"},{k:"ans",v:"firewall",html:"Then the address would not answer either. What translates names?"}],hints:["Try both commands from the task, and compare the messages.","Who translates a name like web01 into a number? It works like a phone book.","It is <strong>DNS</strong>. The server still asks the phone book of the old room."],learnHtml:"You test step by step. A neighbour answers when you use its address, so the cable and the address are fine. It does not answer by name. Something has to translate names into addresses.",answer:{v:"dns"},titleHtml:"<code>ping -c 1 web01</code> fails, but <code>ping -c 1 10.20.4.20</code> works. What is broken?"},{id:"gw",title:"Which gateway does the server use now? Compare it with `~/new-room.txt`",type:"answer_submitted",prompt:"Address",accept:["10.20.4.254"],see:{t:"Test from the inside to the outside",id:"s-test-from-the-inside-to-the-outside"},near:[{k:"ans",v:"10.20.4.1",html:"That is how it should be. What does <code>ip r</code> say now?"}],hints:["Show the routes with <code>ip r</code>.","The address stands after &quot;default via&quot;.","It is <strong>10.20.4.254</strong>. The note says that the gateway in the new room is 10.20.4.1. That is why the backups cannot leave the building."],learnHtml:"Everything outside the own network goes through the <strong>gateway</strong>, the door to the other networks. <code>ip r</code> shows the routes. The one that begins with <code>default</code> is for everything else.",answer:{v:"10.20.4.254"},titleHtml:"Which gateway does the server use now? Compare it with <code>~/new-room.txt</code>"},{id:"plan",title:"Correct the gateway and the DNS server in the settings, and apply them",detail:"`/etc/netplan/50-cloud-init.yaml`",type:"simulated_state",condition:"nic(gw, 10.20.4.1) && nic(dns, 10.20.4.2)",see:{t:"Settings that stay",id:"s-settings-that-stay"},near:[{k:"if",cond:"has(/etc/netplan/50-cloud-init.yaml, /via",html:"10.20.4.1$/m) &amp;&amp; has(/etc/netplan/50-cloud-init.yaml, /10.20.4.2\\b/) &amp;&amp; !nic(gw, 10.20.4.1): The file is right. Now let the server use it: <code>sudo netplan apply</code>."},{k:"if",cond:"has(/etc/netplan/50-cloud-init.yaml, /via",html:"10.20.4.1$/m) &amp;&amp; has(/etc/netplan/50-cloud-init.yaml, /10.99/): The gateway is right. The DNS server still has the old address."},{k:"if",cond:"netplan-error",html:"netplan cannot read the file. Look at the line that it names: are the spaces right, and is there no tab?"},{k:"cmd",re:"^sudo ip (route|r) ",fl:"",html:"That works now, but it is gone after the next restart. Write it into the netplan file."}],hints:["Open the file with <code>sudo nano</code>. Two values are wrong. The right ones are in <code>~/new-room.txt</code>.","The line <code>via:</code> is the gateway. The line under <code>nameservers:</code> is DNS. After saving, use <code>netplan</code> to apply it.","<code>via: 10.20.4.1</code> and <code>addresses: [10.20.4.2]</code>. Save, then <code>sudo netplan apply</code>."],learnHtml:"netplan keeps the settings in a file with <strong>YAML</strong>. In YAML, the spaces at the beginning of a line have a meaning, so change only the numbers. Then netplan has to read the file again.",answer:{cmds:["sudo sed -i -e 's/10.20.4.254/10.20.4.1/' -e 's/10.99.0.53/10.20.4.2/' /etc/netplan/50-cloud-init.yaml","sudo netplan apply"]},titleHtml:"Correct the gateway and the DNS server in the settings, and apply them",detailHtml:"<code>/etc/netplan/50-cloud-init.yaml</code>"},{id:"test",title:"Prove it: reach `web01` by its name",type:"simulated_state",condition:"typed(/^(ping|dig|curl|host|nslookup|resolvectl query) .*web01/) && nic(dns, 10.20.4.2)",see:{t:"Test from the inside to the outside",id:"s-test-from-the-inside-to-the-outside"},near:[{k:"cmd",re:"^ping .*10\\.20\\.4\\.20",fl:"",html:"That worked before, too. Use the name: <code>ping -c 1 web01</code>."}],hints:["What did not work before?","Use the name again, not the address.","<code>ping -c 1 web01</code>. This time it answers."],learnHtml:"Never trust a repair that you have not tested. Use the same test that failed at the beginning.",answer:{cmds:["ping -c 1 web01"]},titleHtml:"Prove it: reach <code>web01</code> by its name"},{id:"eth1",title:"Give the second card `eth1` the address `172.16.8.17/24`, for good",type:"simulated_state",condition:"nic(eth1, 172.16.8.17/24) && has(/etc/netplan/50-cloud-init.yaml, /eth1:[\\s\\S]*172\\.16\\.8\\.17\\/24/)",see:{t:"Settings that stay",id:"s-settings-that-stay"},near:[{k:"if",cond:"has(/etc/netplan/50-cloud-init.yaml, /eth1:/) && !nic(eth1, 172.16.8.17/24)",html:"The lines are there. Is the <code>/24</code> there too, and are the spaces right? Then <code>sudo netplan apply</code>."},{k:"if",cond:"nic(eth1, 172.16.8.17/24)",html:"It works, but only until the next restart. Write it into the netplan file as well."}],hints:["Copy the structure of eth0. You need only the name and the address.","Under the block of eth0, write <code>eth1:</code> with 4 spaces, <code>addresses:</code> with 6, and <code>- 172.16.8.17/24</code> with 8.","Add these three lines at the end of the file, with exactly these spaces, save, then <code>sudo netplan apply</code>. <code>ip -br a</code> shows the result."],learnHtml:"The second card gets its own section in the same file. It stands on the same level as <code>eth0:</code>, so with the same number of spaces. It needs no gateway, because it only talks to the backup network.",answer:{cmds:["printf '    eth1:\\n      addresses:\\n        - 172.16.8.17/24\\n' | sudo tee -a /etc/netplan/50-cloud-init.yaml","sudo netplan apply"]},titleHtml:"Give the second card <code>eth1</code> the address <code>172.16.8.17/24</code>, for good"},{id:"hosts",title:"Give the camera server the name `cam01`, only on this computer",type:"simulated_state",condition:"has(/etc/hosts, /^10\\.20\\.4\\.77\\s+(\\S+\\s+)*cam01(\\s|$)/m)",see:{t:"Names without DNS",id:"s-names-without-dns"},near:[{k:"if",cond:"has(/etc/hosts, /^cam01/m)",html:"The other way round: first the address, then the name."},{k:"cmd",re:"^echo .*>> *\\/etc\\/hosts",fl:"",html:"The arrows are done by your own shell, without root rights. Use <code>| sudo tee -a /etc/hosts</code>."}],hints:["Look at the file: <code>cat /etc/hosts</code>. You add one line.","The address comes first: <code>10.20.4.77 cam01</code>.","<code>echo &quot;10.20.4.77 cam01&quot; | sudo tee -a /etc/hosts</code>, or use <code>sudo nano /etc/hosts</code>."],learnHtml:"You do not need a DNS server for one name. The computer looks into <code>/etc/hosts</code> first. Each line has an address, a space, and a name.",answer:{cmds:['echo "10.20.4.77 cam01" | sudo tee -a /etc/hosts']},titleHtml:"Give the camera server the name <code>cam01</code>, only on this computer"},{id:"open",title:"Something listens to the whole network that should not. Which port has the test database?",type:"answer_submitted",prompt:"Port",accept:["3306"],see:{t:"What is open?",id:"s-what-is-open"},near:[{k:"ans",v:"80",html:"That is the web server. It is supposed to be open."},{k:"ans",v:"8712",html:"That one listens on 127.0.0.1, so only this computer can reach it."}],hints:["Use <code>sudo</code>, or you do not see the names of the programs.","<code>sudo ss -tlnp</code>. Look for a program that is not ssh, nginx or harbour-sync.","The program dbd listens on <code>0.0.0.0:</code><strong>3306</strong>."],learnHtml:"Every program that waits for connections is a door. <code>ss -tlnp</code> lists them. <code>0.0.0.0</code> means that everybody can knock, and <code>127.0.0.1</code> means only this computer. A test database should never be open to everybody.",answer:{v:"3306"},titleHtml:"Something listens to the whole network that should not. Which port has the test database?"},{id:"ssh",title:"Set up the firewall. First allow SSH, before anything else",type:"simulated_state",condition:"fw(22, ALLOW) || fw(22, LIMIT)",see:{t:"The firewall: ufw",id:"s-the-firewall-ufw"},near:[{k:"cmd",re:"^sudo ufw enable",fl:"",html:"Stop! Allow SSH first. On a real server, you would be locked out now."}],hints:["The command is <code>ufw</code>, with <code>sudo</code>. You allow something.","You can write the port or the name of the service.","<code>sudo ufw allow ssh</code>. The rule is stored, but the firewall is still off."],learnHtml:"A firewall blocks everything that you do not allow. You are connected through SSH yourself. So the first rule is always for SSH, <strong>before</strong> you switch it on. Otherwise you cut your own line.",answer:{cmds:["sudo ufw allow ssh"]},titleHtml:"Set up the firewall. First allow SSH, before anything else"},{id:"web",title:"Allow the web server, port 80",type:"simulated_state",condition:"fw(80, ALLOW)",see:{t:"The firewall: ufw",id:"s-the-firewall-ufw"},near:[],hints:["It is the same command, with another port.","<code>80/tcp</code> is the port of the web server.","<code>sudo ufw allow 80/tcp</code>, or <code>sudo ufw allow http</code>."],learnHtml:"The intranet runs on this server, so the web port has to be open as well.",answer:{cmds:["sudo ufw allow 80/tcp"]},titleHtml:"Allow the web server, port 80"},{id:"on",title:"Switch the firewall on",type:"simulated_state",condition:"ufw-on && fwon(yes)",see:{t:"The firewall: ufw",id:"s-the-firewall-ufw"},near:[{k:"cmd",re:"^sudo ufw status",fl:"",html:"Still inactive. Switch it on with <code>sudo ufw enable</code>."}],hints:["The word is <code>enable</code>.","<code>sudo ufw enable</code> warns you about your connection. You have a rule for SSH, so you may say yes.","<code>sudo ufw enable</code>, then <code>y</code>. Check with <code>sudo ufw status verbose</code>."],learnHtml:"Now both rules are there, and you can switch it on. From this moment, everything else is blocked. It also starts at every boot.",answer:{cmds:["sudo ufw enable"]},titleHtml:"Switch the firewall on"},{id:"only",title:"Only the backup server, `10.20.4.60`, may reach port 3306",type:"simulated_state",condition:"fw(3306, ALLOW, 10.20.4.60) && !fw(3306, ALLOW, Anywhere) && fwon(yes)",see:{t:"The firewall: ufw",id:"s-the-firewall-ufw"},near:[{k:"if",cond:"fw(3306, ALLOW, Anywhere)",html:"Now everybody may reach the database. Remove that rule: <code>sudo ufw delete allow 3306</code>. Then name the address."}],hints:["The rule needs three parts: from which address, to where, and which port.","<code>ufw allow from ADDRESS to any port NUMBER</code>","<code>sudo ufw allow from 10.20.4.60 to any port 3306</code>"],learnHtml:"A rule can also depend on who is asking. The backup server needs the database, and nobody else does. So you name its address in the rule.",answer:{cmds:["sudo ufw allow from 10.20.4.60 to any port 3306"]},titleHtml:"Only the backup server, <code>10.20.4.60</code>, may reach port 3306"},{id:"limit",title:"Slow down people who guess passwords: limit SSH instead of allowing it freely",type:"simulated_state",condition:"fw(22, LIMIT) && !fw(22, ALLOW)",see:{t:"The firewall: ufw",id:"s-the-firewall-ufw"},near:[{k:"if",cond:"fw(22, LIMIT) && fw(22, ALLOW)",html:"Both rules are there, and the older one wins. Delete it: <code>sudo ufw delete allow ssh</code>."},{k:"if",cond:"!fw(22, LIMIT) && !fw(22, ALLOW)",html:"Careful! Now there is no rule for SSH at all. Add it quickly: <code>sudo ufw limit ssh</code>."}],hints:["Two steps: add the new rule, delete the old one.","<code>sudo ufw limit ssh</code> adds it. You can delete the old one by repeating it after the word <code>delete</code>.","<code>sudo ufw limit ssh</code>, then <code>sudo ufw delete allow ssh</code>. Check with <code>sudo ufw status numbered</code>."],learnHtml:"<code>limit</code> allows a connection, but blocks an address that tries six times within 30 seconds. A person does not notice. A program that guesses passwords does. The old rule has to go, because the first rule that fits wins.",answer:{cmds:["sudo ufw limit ssh","sudo ufw delete allow ssh"]},titleHtml:"Slow down people who guess passwords: limit SSH instead of allowing it freely"}],flags:[],quiz:[{id:"q1",prompt:"You can reach 10.20.4.20 but not web01. Where is the problem?",options:["The cable","The gateway","The names, so DNS or /etc/hosts","The firewall of web01"],correct:2,explanation:"If the address works, the connection works. Only the translation from name to address is missing.",promptHtml:"You can reach 10.20.4.20 but not web01. Where is the problem?",optionsHtml:["The cable","The gateway","The names, so DNS or /etc/hosts","The firewall of web01"],explHtml:"If the address works, the connection works. Only the translation from name to address is missing."},{id:"q2",prompt:"You set an address with `ip addr add`. What happens after a restart?",options:["It stays","The card is switched off","It is gone, because it was never written to a file","It changes to DHCP"],correct:2,explanation:"`ip` changes only the running system. For good, it belongs in netplan, or in NetworkManager on other systems.",promptHtml:"You set an address with <code>ip addr add</code>. What happens after a restart?",optionsHtml:["It stays","The card is switched off","It is gone, because it was never written to a file","It changes to DHCP"],explHtml:"<code>ip</code> changes only the running system. For good, it belongs in netplan, or in NetworkManager on other systems."},{id:"q3",prompt:"What does `127.0.0.1:8712` in `ss -tln` tell you?",options:["It is encrypted","It is a web server","Everybody can reach it","Only programs on this computer can reach it"],correct:3,explanation:"`0.0.0.0` means all addresses. 127.0.0.1 is only the computer itself. It is the best protection for a database.",promptHtml:"What does <code>127.0.0.1:8712</code> in <code>ss -tln</code> tell you?",optionsHtml:["It is encrypted","It is a web server","Everybody can reach it","Only programs on this computer can reach it"],explHtml:"<code>0.0.0.0</code> means all addresses. 127.0.0.1 is only the computer itself. It is the best protection for a database."},{id:"q4",prompt:"Why allow SSH before you switch on the firewall?",options:["SSH is always allowed","Otherwise you cut your own connection to the server","It is faster","The order does not matter"],correct:1,explanation:"Test the login from a second window before you close the first.",promptHtml:"Why allow SSH before you switch on the firewall?",optionsHtml:["SSH is always allowed","Otherwise you cut your own connection to the server","It is faster","The order does not matter"],explHtml:"Test the login from a second window before you close the first."}],groups:[{title:"What is broken?",checks:["addr","name","gw"]},{title:"Repair it for good",checks:["plan","test","eth1","hosts"]},{title:"Decide what stays open",checks:["open","ssh","web","on","only","limit"]}],walk:`<ol>
<li><code>ip -br a</code>: 10.20.4.17</li>
<li>The address answers, the name does not: DNS</li>
<li><code>ip r</code>: 10.20.4.254</li>
<li><code>sudo nano /etc/netplan/50-cloud-init.yaml</code>: change <code>via:</code> to 10.20.4.1, and the DNS server to 10.20.4.2. Then <code>sudo netplan apply</code></li>
<li><code>ping -c 1 web01</code></li>
<li>In the same file, below eth0 and with the same spaces: <code>eth1:</code>, <code>addresses:</code>, <code>- 172.16.8.17/24</code>. <code>sudo netplan apply</code></li>
<li><code>echo &quot;10.20.4.77 cam01&quot; | sudo tee -a /etc/hosts</code></li>
<li><code>sudo ss -tlnp</code>: dbd listens on 0.0.0.0:3306</li>
<li><code>sudo ufw allow ssh</code></li>
<li><code>sudo ufw allow 80/tcp</code></li>
<li><code>sudo ufw enable</code></li>
<li><code>sudo ufw allow from 10.20.4.60 to any port 3306</code></li>
<li><code>sudo ufw limit ssh</code>, <code>sudo ufw delete allow ssh</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to find out which part of a connection is broken</li>
<li>How to change network settings for good</li>
<li>How to see what is open to the world</li>
<li>How to use a firewall without cutting your own line</li>
</ul>
<h2 id="s-four-things-every-server-needs">Four things every server needs</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Example</th>
<th>Question</th>
</tr>
</thead>
<tbody><tr>
<td>Address</td>
<td><code>10.20.4.17/24</code></td>
<td>Who am I?</td>
</tr>
<tr>
<td>Gateway</td>
<td><code>10.20.4.1</code></td>
<td>Who takes my packets out of this network?</td>
</tr>
<tr>
<td>DNS server</td>
<td><code>10.20.4.2</code></td>
<td>Who translates names?</td>
</tr>
<tr>
<td>Open cable and card</td>
<td><code>UP</code></td>
<td>Is there a connection at all?</td>
</tr>
</tbody></table></div>
<p>The <code>/24</code> says how large the network is: here, all addresses from 10.20.4.1 to 10.20.4.254 are neighbours. Everything else goes through the gateway. The modules about networks explain this in full.</p>
<h2 id="s-test-from-the-inside-to-the-outside">Test from the inside to the outside</h2>
<ol>
<li><code>ip -br a</code>: is the card up, does it have an address?</li>
<li><code>ping -c 1 10.20.4.20</code>: does a neighbour answer?</li>
<li><code>ip r</code>, then <code>ping</code> the gateway: does it exist?</li>
<li><code>ping -c 1 10.20.7.30</code>: does something behind the gateway answer?</li>
<li><code>dig web01</code> or <code>resolvectl query web01</code>: do names work?</li>
<li><code>curl http://web01</code>: does the service answer?</li>
</ol>
<p>The first step that fails shows you where to look. If 2 works and 5 does not, it is DNS.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>ip a</code>, <code>ip -br a</code></td>
<td>Cards and addresses</td>
</tr>
<tr>
<td><code>ip r</code></td>
<td>Routes. <code>default via</code> is the gateway</td>
</tr>
<tr>
<td><code>ip n</code></td>
<td>Neighbours that it has talked to</td>
</tr>
<tr>
<td><code>resolvectl</code></td>
<td>DNS servers in use</td>
</tr>
<tr>
<td><code>ss -tlnp</code></td>
<td>Which program listens on which port</td>
</tr>
</tbody></table></div>
<h2 id="s-settings-that-stay">Settings that stay</h2>
<p><code>sudo ip addr add 10.0.0.5/24 dev eth1</code> works at once, and is forgotten after a restart. Settings that stay are in files. On Ubuntu, these belong to <strong>netplan</strong>, in <code>/etc/netplan</code>:</p>
<pre><code>network:
  version: 2
  ethernets:
    eth0:
      addresses:
        - 10.20.4.17/24
      routes:
        - to: default
          via: 10.20.4.1
      nameservers:
        addresses: [10.20.4.2]
</code></pre>
<p>The spaces at the beginning of the lines are part of the language. Use two for each step, and never a tab.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo netplan try</code></td>
<td>Uses the new settings, and goes back by itself if you do not confirm. Perfect for servers far away</td>
</tr>
<tr>
<td><code>sudo netplan apply</code></td>
<td>Uses them</td>
</tr>
<tr>
<td><code>sudo netplan generate</code></td>
<td>Only checks the file</td>
</tr>
</tbody></table></div>
<p>Red Hat and desktop systems use NetworkManager instead: <code>nmcli</code>, <code>nmtui</code>.</p>
<h2 id="s-names-without-dns">Names without DNS</h2>
<p>Before it asks DNS, the computer looks into <code>/etc/hosts</code>. One line, one address, and as many names as you like:</p>
<pre><code>10.20.4.77   cam01 cam01.harbourline.lab
</code></pre>
<p>This works only on this one computer. Malware likes this file too, because it can send you to a wrong address.</p>
<h2 id="s-what-is-open">What is open?</h2>
<p><code>sudo ss -tlnp</code> lists every program that waits for connections.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Local address</th>
<th>Who can reach it</th>
</tr>
</thead>
<tbody><tr>
<td><code>127.0.0.1:8712</code></td>
<td>Only this computer</td>
</tr>
<tr>
<td><code>0.0.0.0:3306</code></td>
<td>Everybody who can reach the server</td>
</tr>
<tr>
<td><code>[::]:22</code></td>
<td>The same, for IPv6</td>
</tr>
</tbody></table></div>
<p>The best protection for a service that nobody needs is to switch it off. The second best is to let it listen only on 127.0.0.1. The firewall comes third.</p>
<h2 id="s-the-firewall-ufw">The firewall: ufw</h2>
<p>A <strong>firewall</strong> decides which connections come in. <code>ufw</code> is a simple front end for the firewall in the Linux kernel. The rule for servers is: everything is forbidden, except what you allow.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo ufw allow 22/tcp</code>, <code>sudo ufw allow ssh</code></td>
<td>Allow a port, or a known name</td>
</tr>
<tr>
<td><code>sudo ufw allow from 10.20.4.60 to any port 3306</code></td>
<td>Only for one address</td>
</tr>
<tr>
<td><code>sudo ufw limit ssh</code></td>
<td>Block an address after 6 attempts in 30 seconds</td>
</tr>
<tr>
<td><code>sudo ufw deny 23</code></td>
<td>Forbid</td>
</tr>
<tr>
<td><code>sudo ufw enable</code></td>
<td>Switch it on, also for every boot</td>
</tr>
<tr>
<td><code>sudo ufw status numbered</code></td>
<td>Show the rules with numbers</td>
</tr>
<tr>
<td><code>sudo ufw delete 3</code>, <code>sudo ufw delete allow ssh</code></td>
<td>Remove a rule</td>
</tr>
<tr>
<td><code>sudo ufw default deny incoming</code></td>
<td>What happens to everything else</td>
</tr>
</tbody></table></div>
<p>The order matters. The first rule that fits wins. And <strong>allow SSH before you enable the firewall</strong>, or you lock yourself out.</p>
<p>Below ufw work <code>nftables</code> and the older <code>iptables</code>. <code>sudo nft list ruleset</code> shows the real rules. On Red Hat, the front end is called <code>firewalld</code>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/41/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-41r1, Guidelines on Firewalls</a></li>
<li><a href="https://netplan.readthedocs.io/" target="_blank" rel="noopener noreferrer">netplan reference</a></li>
</ul>
`,module:"03-linux-administration",rabbits:[{id:"haiku",title:"It was DNS",story:"Administrators all over the world know the saying: it is not DNS, there is no way it is DNS, it was DNS. In 2021, a mistake in one command made all of Facebook disappear from DNS for six hours. Even the doors in the office stopped working.",clue:"Ask for the address of any server while the names do not work.",when:"dns-failed",link:["The day Facebook vanished","https://en.wikipedia.org/wiki/2021_Facebook_outage"],clueHtml:"Ask for the address of any server while the names do not work."},{id:"lockedout",title:"The long drive",story:"You switched on a firewall without letting SSH in. On a real server far away, the line would now be dead. Every administrator does this exactly once. Then comes a long drive, or a very embarrassing phone call.",clue:"Switch on the firewall before you allow SSH. Here it is safe to try.",when:"ufw-on == locked",clueHtml:"Switch on the firewall before you allow SSH. Here it is safe to try."},{id:"sonar",title:"Named after a submarine",story:"Mike Muuss wrote ping in one evening in December 1983, to find a fault in a network. He named it after the sound of a sonar, which sends a click and waits for the echo. He said it was the most famous thing he ever made.",clue:"Send a click to your own computer, and wait for the echo.",when:"ping == localhost || ping == 127.0.0.1",link:["The story of ping","https://en.wikipedia.org/wiki/Ping_(networking_utility)"],clueHtml:"Send a click to your own computer, and wait for the echo."}]},{schema_version:1,id:"09-boot",title:"Boot, kernel and recovery",summary:"A server does not come up after a restart. Bring it back from emergency mode, then learn to control what the kernel does.",track:"core",difficulty:"advanced",estimated_minutes:45,tags:["linux","boot","grub","kernel","sysctl","recovery"],objectives:["Bring a server back from emergency mode","Know the steps from power on to login","Set kernel parameters for good","Block a kernel module"],standards:{mitre_attack:["T1547.006","T1542","T1052.001"],nist:["SP 800-123"],cis:["Control 4"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0},user:"root",emergency:!0,apps:["terminal","editor","files","guide"],open:["terminal"],banner:`You are in emergency mode. After logging in, type "journalctl -xb" to view
system logs, "systemctl reboot" to reboot, "systemctl default" or "exit"
to boot into default mode.

You are logged in as root, on the console of files01.
`,notify:{title:"Ticket 2331: files01 does not start",body:"From ops: we restarted it for the new kernel, and now there is only this black screen with 'emergency mode'. You are on the console, as root. Please be quick.",icon:"report"},disks:[{name:"vdc",size:"50G",kb:52428800,parts:[{name:"vdc1",size:"50G",kb:52427776,fs:"ext4",label:"archive",uuid:"7be41c90-5d2f-4e0a-9c37-1a6f80d2e4b1",used:3100400}]}],files:[{path:"/srv/archive",dir:!0,owner:"root"},{path:"/etc/fstab",owner:"root",content:`# <file system> <mount point> <type> <options> <dump> <pass>
/dev/vda1  /          ext4  defaults  0 1
/dev/vda15 /boot/efi  vfat  umask=0077 0 1
/dev/vdb1  /srv       ext4  defaults  0 2
# added by martin, 16 November
UUID=7be41c90-5d2f-4e0a-9c37-1a6f80d2e4b7 /srv/archive ext4 defaults 0 2
`,age:2},{path:"/boot/vmlinuz-6.8.0-49-generic",owner:"root",binary:!0,content:"%NOISE21%",age:0},{path:"/boot/initrd.img-6.8.0-49-generic",owner:"root",binary:!0,content:"%NOISE22%",age:0},{path:"/boot/vmlinuz-6.8.0-48-generic",owner:"root",binary:!0,content:"%NOISE23%",age:60},{path:"/boot/initrd.img-6.8.0-48-generic",owner:"root",binary:!0,content:"%NOISE24%",age:60},{path:"/etc/default/grub",owner:"root",content:`# After a change, run: update-grub
GRUB_DEFAULT=0
GRUB_TIMEOUT_STYLE=hidden
GRUB_TIMEOUT=0
GRUB_CMDLINE_LINUX_DEFAULT="quiet splash"
GRUB_CMDLINE_LINUX=""
`,age:220},{path:"/etc/sysctl.conf",owner:"root",content:`# Kernel settings. Better: put your own into /etc/sysctl.d/
#net.ipv4.ip_forward=1
`,age:220},{path:"/etc/sysctl.d/10-default.conf",owner:"root",content:`kernel.kptr_restrict = 1
`,age:220},{path:"/etc/modprobe.d/blacklist.conf",owner:"root",content:`# modules that should not load by themselves
blacklist pcspkr
`,age:220}],journal:[{ago:"95s",id:"systemd",pid:1,msg:"Timed out waiting for device dev-disk-by\\x2duuid-7be41c90\\x2d5d2f\\x2d4e0a\\x2d9c37\\x2d1a6f80d2e4b7.device.",pri:3},{ago:"95s",id:"systemd",pid:1,msg:"Dependency failed for srv-archive.mount - /srv/archive.",pri:3},{ago:"95s",id:"systemd",pid:1,msg:"Dependency failed for local-fs.target - Local File Systems.",pri:3},{ago:"94s",id:"systemd",pid:1,msg:"Started emergency.service - Emergency Shell."},{ago:"94s",id:"systemd",pid:1,msg:"Reached target emergency.target - Emergency Mode."}]},checks:[{id:"log",title:"Read the log of this start. Which mount point could not be mounted?",type:"answer_submitted",prompt:"Folder",accept:["/srv/archive"],see:{t:"Emergency mode",id:"s-emergency-mode"},near:[{k:"ans",v:"/srv",html:"That one works. Read the line with &quot;Dependency failed&quot; again."}],hints:["The message on the screen tells you the command: <code>journalctl -xb</code>.","<code>journalctl -b -p err</code> shows only errors, of this start. Look for &quot;Dependency failed&quot;.","It was <strong>/srv/archive</strong>."],learnHtml:"systemd stopped, because something from <code>/etc/fstab</code> could not be mounted. Only this shell is running, and you are already <strong>root</strong>, so you do not need <code>sudo</code>. The log of this start names the problem.",answer:{v:"/srv/archive"},titleHtml:"Read the log of this start. Which mount point could not be mounted?"},{id:"dev",title:"The log says that it waited for a disk. But the disk is there. Which partition has the label `archive`?",type:"answer_submitted",prompt:"Device",accept:["/dev/vdc1","vdc1"],see:{t:"Emergency mode",id:"s-emergency-mode"},near:[{k:"ans",v:"vdc",html:"That is the whole disk. Which partition on it?"}],hints:["<code>lsblk -f</code> shows a column LABEL. <code>blkid</code> works too.","Look for the word archive. Which name stands at the beginning of the line?","It is <strong>/dev/vdc1</strong>. The disk is there, so the mistake must be in fstab."],learnHtml:"&quot;Timed out waiting for device&quot; can mean two things: the disk is missing, or the line in fstab has a mistake. So look at what is really there. <code>lsblk -f</code> shows labels and UUIDs of every file system.",answer:{v:"/dev/vdc1"},titleHtml:"The log says that it waited for a disk. But the disk is there. Which partition has the label <code>archive</code>?"},{id:"fix",title:"Compare its UUID with the one in `/etc/fstab`. Correct the line, and test it",type:"simulated_state",condition:"has(/etc/fstab, /^UUID=7be41c90-5d2f-4e0a-9c37-1a6f80d2e4b1\\s+\\/srv\\/archive/m) && mounted(/srv/archive)",see:{t:"Emergency mode",id:"s-emergency-mode"},near:[{k:"if",cond:"has(/etc/fstab, /^UUID=7be41c90-5d2f-4e0a-9c37-1a6f80d2e4b1\\s+\\/srv\\/archive/m) && !mounted(/srv/archive)",html:"The line looks right now. Test it: <code>mount -a</code>."},{k:"if",cond:"!has(/etc/fstab, /^UUID=\\S+\\s+\\/srv\\/archive/m) && !mounted(/srv/archive)",html:"Without the line, the server would start, but the archive would be missing. Write it again, with the right UUID."}],hints:["<code>blkid /dev/vdc1</code> and <code>tail -1 /etc/fstab</code>. Look at the end of the two numbers.","The right one ends in <strong>b1</strong>, the wrong one in b7. Correct it with <code>nano /etc/fstab</code>.","Change the last character from 7 to 1, save, then type <code>mount -a</code>. <code>df -h</code> now shows /srv/archive."],learnHtml:"The <strong>UUID</strong> is the real name of a file system. Compare it character by character: Martin typed it by hand. After the change, <code>mount -a</code> tries everything in the file. No output means that all is well.",answer:{cmds:["sed -i 's/80d2e4b7/80d2e4b1/' /etc/fstab","mount -a"]},titleHtml:"Compare its UUID with the one in <code>/etc/fstab</code>. Correct the line, and test it"},{id:"go",title:"Let the server continue its normal start",type:"simulated_state",condition:"boot-again == ok",see:{t:"Emergency mode",id:"s-emergency-mode"},near:[{k:"if",cond:"boot-again == failed",html:"Something in fstab still does not work. <code>mount -a</code> shows what."}],hints:["The message at the beginning named the command.","It begins with <code>systemctl</code>.","Type <code>systemctl default</code>. Then check with <code>systemctl --failed</code>."],learnHtml:"The reason is gone, so systemd can go on where it stopped. You do not even need a restart.",answer:{cmds:["systemctl default"]},titleHtml:"Let the server continue its normal start"},{id:"nofail",title:"A missing archive should never stop the whole server again. Add the option for that",type:"simulated_state",condition:"has(/etc/fstab, /^UUID=\\S+\\s+\\/srv\\/archive\\s+ext4\\s+\\S*nofail/m)",see:{t:"Emergency mode",id:"s-emergency-mode"},near:[{k:"if",cond:"has(/etc/fstab, /archive.*defaults, nofail/)",html:"There is a space after the comma. Then nofail counts as another field. Remove the space."}],hints:["It belongs into the fourth field of the line, the options.","Change <code>defaults</code> to <code>defaults,nofail</code>. No space after the comma.","In <code>nano /etc/fstab</code>, the line ends in <code>ext4 defaults,nofail 0 2</code>."],learnHtml:"An archive disk is useful, but the website runs without it. The option <strong>nofail</strong> says: try to mount it, and if that does not work, start anyway.",answer:{cmds:["sed -i '/archive/s/defaults/defaults,nofail/' /etc/fstab"]},titleHtml:"A missing archive should never stop the whole server again. Add the option for that"},{id:"tgt",title:"This server starts a graphical desktop that nobody uses. Let it start in text mode",type:"simulated_state",condition:"set-default == multi-user.target",see:{t:"Targets",id:"s-targets"},near:[{k:"if",cond:"get-default",html:"That is the target for the next start. Change it with <code>systemctl set-default multi-user.target</code>."}],hints:["<code>systemctl get-default</code> shows the target of the next start.","There is also <code>set-default</code>. The normal target of a server is <code>multi-user.target</code>.","<code>systemctl set-default multi-user.target</code>"],learnHtml:"A <strong>target</strong> is a group of units that belong together. <code>graphical.target</code> brings a desktop. A server without a screen does not need it, and every program that does not run cannot be attacked.",answer:{cmds:["systemctl set-default multi-user.target"]},titleHtml:"This server starts a graphical desktop that nobody uses. Let it start in text mode"},{id:"blame",title:"Which service takes the longest at the start?",type:"answer_submitted",prompt:"Service",accept:["harbour-sync","harbour-sync.service"],see:{t:"Targets",id:"s-targets"},near:[{k:"ans",v:"nginx",html:"That one needs about one second. Look at the first line."}],hints:["The word is <code>blame</code>.","<code>systemd-analyze blame</code>. The slowest one is at the top.","It is <strong>harbour-sync</strong>, with nearly 5 seconds."],learnHtml:"If a server takes minutes to start, somebody has to wait for it. <code>systemd-analyze</code> measures the start, and one of its words tells you who is to blame.",answer:{v:"harbour-sync"},titleHtml:"Which service takes the longest at the start?"},{id:"kern",title:"Which kernel is running?",type:"answer_submitted",prompt:"Version",accept:["6.8.0-49-generic","6.8.0-49"],see:{t:"From power on to login",id:"s-from-power-on-to-login"},near:[],hints:["The command is <code>uname</code>, with an option for the release.","<code>uname -r</code>","It is <strong>6.8.0-49-generic</strong>."],learnHtml:"Several kernels can be installed, but only one is running. After an update, it is the old one until you restart. So always check which one it really is.",answer:{v:"6.8.0-49-generic"},titleHtml:"Which kernel is running?"},{id:"old",title:"If the new kernel makes trouble, which older one could you start instead?",detail:"Look into `/boot`.",type:"answer_submitted",prompt:"Version",accept:["6.8.0-48-generic","6.8.0-48","vmlinuz-6.8.0-48-generic"],see:{t:"The boot menu",id:"s-the-boot-menu"},near:[{k:"ans",v:"6.8.0-49-generic",html:"That one is running now. Which other one is there?"}],hints:["<code>ls /boot</code>","Two files begin with vmlinuz. Which one is not running?","It is <strong>6.8.0-48-generic</strong>."],learnHtml:"Ubuntu keeps the previous kernel, as a safety net. All of them are in <code>/boot</code>. The name of the file begins with <code>vmlinuz</code>.",answer:{v:"6.8.0-48-generic"},titleHtml:"If the new kernel makes trouble, which older one could you start instead?",detailHtml:"Look into <code>/boot</code>."},{id:"grub",title:"The boot menu is hidden, so nobody could choose it. Show it for 5 seconds",type:"simulated_state",condition:"has(/etc/default/grub, /^GRUB_TIMEOUT=5/m) && has(/etc/default/grub, /^GRUB_TIMEOUT_STYLE=menu/m) && has(/boot/grub/grub.cfg, /timeout=5/)",see:{t:"The boot menu",id:"s-the-boot-menu"},near:[{k:"if",cond:"has(/etc/default/grub, /^GRUB_TIMEOUT=5/m) && has(/etc/default/grub, /STYLE=hidden/)",html:"The time is right, but the menu is still hidden. Set the style to <code>menu</code>."},{k:"if",cond:"has(/etc/default/grub, /^GRUB_TIMEOUT=5/m) && has(/etc/default/grub, /STYLE=menu/) && !update-grub",html:"The file is right. Now run <code>update-grub</code>."},{k:"cmd",re:"nano .*grub\\.cfg",fl:"",html:"That file is made by a program. Your change would be lost. Edit <code>/etc/default/grub</code>."}],hints:["Two lines need a change: one is the time, the other one is the style.","<code>GRUB_TIMEOUT_STYLE=menu</code> and <code>GRUB_TIMEOUT=5</code>. The file explains in its first line what to do afterwards.","Change both lines with <code>nano /etc/default/grub</code>, save, then <code>update-grub</code>."],learnHtml:"A safety net helps only if you can reach it. The menu is hidden, and waits for 0 seconds. You change that in <code>/etc/default/grub</code>, and then <code>update-grub</code> writes the real configuration.",answer:{cmds:["sed -i -e 's/^GRUB_TIMEOUT=0/GRUB_TIMEOUT=5/' -e 's/STYLE=hidden/STYLE=menu/' /etc/default/grub","update-grub"]},titleHtml:"The boot menu is hidden, so nobody could choose it. Show it for 5 seconds"},{id:"ctl",title:"Tell the kernel to ignore redirects from the network, now and after every restart",detail:"`net.ipv4.conf.all.accept_redirects`",type:"simulated_state",condition:"ctl(net.ipv4.conf.all.accept_redirects, 0) && (has(/etc/sysctl.d/60-harbour.conf, /accept_redirects\\s*=\\s*0/) || has(/etc/sysctl.conf, /^\\s*net\\.ipv4\\.conf\\.all\\.accept_redirects\\s*=\\s*0/m))",see:{t:"Kernel settings: sysctl",id:"s-kernel-settings-sysctl"},near:[{k:"if",cond:"ctl(net.ipv4.conf.all.accept_redirects, 0) && !has(/etc/sysctl.d/60-harbour.conf, /accept_redirects/)",html:"It works now, but only until the next restart. Write it into <code>/etc/sysctl.d/60-harbour.conf</code>."},{k:"if",cond:"has(/etc/sysctl.d/60-harbour.conf, /accept_redirects\\s*=\\s*0/) && !ctl(net.ipv4.conf.all.accept_redirects, 0)",html:"The file is ready. Load it: <code>sysctl --system</code>."}],hints:["Write a file in <code>/etc/sysctl.d</code>, for example <code>60-harbour.conf</code>. It needs one line.","The line is <code>net.ipv4.conf.all.accept_redirects = 0</code>. Then let the kernel read all files: <code>sysctl --system</code>.","<code>echo &quot;net.ipv4.conf.all.accept_redirects = 0&quot; &gt; /etc/sysctl.d/60-harbour.conf</code>, then <code>sysctl --system</code>."],learnHtml:"With a redirect, another computer can say: &quot;send your packets to me, I know a better way&quot;. A server should not believe that. <code>sysctl -w</code> changes the kernel at once, but only a file in <code>/etc/sysctl.d</code> survives a restart.",answer:{cmds:['echo "net.ipv4.conf.all.accept_redirects = 0" > /etc/sysctl.d/60-harbour.conf',"sysctl --system"]},titleHtml:"Tell the kernel to ignore redirects from the network, now and after every restart",detailHtml:"<code>net.ipv4.conf.all.accept_redirects</code>"},{id:"usb",title:"Nobody should copy data to a USB stick here. Unload the module `usb_storage`, and block it",type:"simulated_state",condition:"nomod(usb_storage) && has(/etc/modprobe.d/no-usb.conf, /^\\s*install\\s+usb_storage\\s+\\/(usr\\/)?bin\\/(false|true)/m)",see:{t:"Kernel modules",id:"s-kernel-modules"},near:[{k:"if",cond:"nomod(usb_storage) && !exists(/etc/modprobe.d/no-usb.conf)",html:"It is unloaded, but the next stick would load it again. Write the file <code>/etc/modprobe.d/no-usb.conf</code>."},{k:"if",cond:"has(/etc/modprobe.d/no-usb.conf, /blacklist/) && !has(/etc/modprobe.d/no-usb.conf, /install/)",html:"<code>blacklist</code> only stops automatic loading. Use <code>install usb_storage /bin/false</code>."},{k:"if",cond:"has(/etc/modprobe.d/no-usb.conf, /install\\s+usb_storage/) && !nomod(usb_storage)",html:"The rule is there, but the module is still loaded. <code>modprobe -r usb_storage</code>."}],hints:["<code>modprobe</code> loads modules. With one option, it removes them.","<code>modprobe -r usb_storage</code>. The file belongs into <code>/etc/modprobe.d</code>, and it should be called <code>no-usb.conf</code>.","After removing it: <code>echo &quot;install usb_storage /bin/false&quot; &gt; /etc/modprobe.d/no-usb.conf</code>."],learnHtml:"A USB stick needs the driver <code>usb_storage</code>. Without it, the kernel sees the stick, but cannot read it. First you take the module out. Then a small file makes sure that it never comes back.",answer:{cmds:["modprobe -r usb_storage",'echo "install usb_storage /bin/false" > /etc/modprobe.d/no-usb.conf']},titleHtml:"Nobody should copy data to a USB stick here. Unload the module <code>usb_storage</code>, and block it"},{id:"proof",title:"Prove it: try to load the module",type:"simulated_state",condition:"mod-blocked == usb_storage",see:{t:"Kernel modules",id:"s-kernel-modules"},near:[],hints:["Try to load the module by hand.","<code>modprobe</code> and its name.","<code>modprobe usb_storage</code>. The error means that your rule works."],learnHtml:"A rule that nobody has tested is only a hope. This time, an error message is the result that you want.",answer:{cmds:["modprobe usb_storage"]},titleHtml:"Prove it: try to load the module"}],flags:[],quiz:[{id:"q1",prompt:"What does the boot loader GRUB do?",options:["It starts services","It shows the login","It loads the kernel and the initramfs into memory","It checks the disks"],correct:2,explanation:"First the firmware, then GRUB, then the kernel, then systemd.",promptHtml:"What does the boot loader GRUB do?",optionsHtml:["It starts services","It shows the login","It loads the kernel and the initramfs into memory","It checks the disks"],explHtml:"First the firmware, then GRUB, then the kernel, then systemd."},{id:"q2",prompt:"Why is the initramfs needed?",options:["For the colours","It is a backup","It holds the drivers that the kernel needs to reach the real disk","It stores passwords"],correct:2,explanation:"It is a tiny system in memory. When the disk is found, it steps aside.",promptHtml:"Why is the initramfs needed?",optionsHtml:["For the colours","It is a backup","It holds the drivers that the kernel needs to reach the real disk","It stores passwords"],explHtml:"It is a tiny system in memory. When the disk is found, it steps aside."},{id:"q3",prompt:"You type `sysctl -w name=1`. How long does it last?",options:["One hour","Until the next restart","Until you log out","For ever"],correct:1,explanation:"For good, write it into a file in `/etc/sysctl.d`.",promptHtml:"You type <code>sysctl -w name=1</code>. How long does it last?",optionsHtml:["One hour","Until the next restart","Until you log out","For ever"],explHtml:"For good, write it into a file in <code>/etc/sysctl.d</code>."},{id:"q4",prompt:"Somebody can stand in front of your server. What can they do with the boot menu?",options:["Only read the time","Nothing","Start a root shell without a password, if the menu is not protected and the disk is not encrypted","Only switch it off"],correct:2,explanation:"That is why servers stand in locked rooms, and why disks should be encrypted.",promptHtml:"Somebody can stand in front of your server. What can they do with the boot menu?",optionsHtml:["Only read the time","Nothing","Start a root shell without a password, if the menu is not protected and the disk is not encrypted","Only switch it off"],explHtml:"That is why servers stand in locked rooms, and why disks should be encrypted."}],groups:[{title:"Bring it back",checks:["log","dev","fix","go","nofail"]},{title:"Control the start",checks:["tgt","blame","kern","old","grub"]},{title:"Control the kernel",checks:["ctl","usb","proof"]}],walk:`<ol>
<li><code>journalctl -b -p err</code>: /srv/archive</li>
<li><code>lsblk -f</code> or <code>blkid</code>: vdc1</li>
<li>The last character differs: b1, not b7. <code>nano /etc/fstab</code>, then <code>mount -a</code></li>
<li><code>systemctl default</code></li>
<li>In <code>/etc/fstab</code>: <code>defaults,nofail</code></li>
<li><code>systemctl set-default multi-user.target</code></li>
<li><code>systemd-analyze blame</code>: harbour-sync</li>
<li><code>uname -r</code>: 6.8.0-49-generic</li>
<li><code>ls /boot</code>: 6.8.0-48-generic</li>
<li>In <code>/etc/default/grub</code>: <code>GRUB_TIMEOUT_STYLE=menu</code>, <code>GRUB_TIMEOUT=5</code>. Then <code>update-grub</code></li>
<li><code>echo &quot;net.ipv4.conf.all.accept_redirects = 0&quot; &gt; /etc/sysctl.d/60-harbour.conf</code>, <code>sysctl --system</code></li>
<li><code>modprobe -r usb_storage</code>, <code>echo &quot;install usb_storage /bin/false&quot; &gt; /etc/modprobe.d/no-usb.conf</code></li>
<li><code>modprobe usb_storage</code> fails</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What happens between power on and login</li>
<li>How to get out of emergency mode</li>
<li>How to change the boot menu and the kernel settings</li>
<li>How to block parts of the kernel that you do not want</li>
</ul>
<h2 id="s-from-power-on-to-login">From power on to login</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Who</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Firmware (UEFI)</td>
<td>Tests the hardware, finds the boot loader</td>
</tr>
<tr>
<td>2</td>
<td>GRUB</td>
<td>Shows a menu, loads the kernel and the initramfs</td>
</tr>
<tr>
<td>3</td>
<td>Kernel</td>
<td>Takes over memory, CPU and devices</td>
</tr>
<tr>
<td>4</td>
<td>initramfs</td>
<td>A tiny system in memory. It has the drivers for the real disk</td>
</tr>
<tr>
<td>5</td>
<td>systemd</td>
<td>Mounts the file systems, starts the services</td>
</tr>
<tr>
<td>6</td>
<td>Login</td>
<td>On the console, or through SSH</td>
</tr>
</tbody></table></div>
<p>If something goes wrong, the step where it stops tells you where to look.</p>
<h2 id="s-emergency-mode">Emergency mode</h2>
<p>When systemd cannot mount something from <code>/etc/fstab</code>, it does not guess. It stops, and gives you a shell as root. Nothing else runs, not even SSH. So you need the console: a screen, or the console of the cloud provider.</p>
<ol>
<li><code>journalctl -xb -p err</code> shows what failed</li>
<li><code>lsblk -f</code> and <code>blkid</code> show what is really there</li>
<li><code>nano /etc/fstab</code></li>
<li><code>mount -a</code> must give no error</li>
<li><code>systemctl default</code> continues the normal start</li>
</ol>
<p>Sometimes <code>/</code> is mounted read-only there. Then, first of all: <code>mount -o remount,rw /</code>.</p>
<p>The option <strong><code>nofail</code></strong> in fstab tells systemd: if this disk is missing, start anyway. Use it for everything that is not needed to run. <code>x-systemd.device-timeout=10s</code> shortens the wait.</p>
<h2 id="s-targets">Targets</h2>
<p>A <strong>target</strong> is a state of the system, made of many units.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Target</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>multi-user.target</code></td>
<td>Normal server, text only</td>
</tr>
<tr>
<td><code>graphical.target</code></td>
<td>With a desktop</td>
</tr>
<tr>
<td><code>rescue.target</code></td>
<td>One user, few services</td>
</tr>
<tr>
<td><code>emergency.target</code></td>
<td>Only a shell</td>
</tr>
</tbody></table></div>
<p><code>systemctl get-default</code> shows where it goes, <code>sudo systemctl set-default multi-user.target</code> changes it. A server does not need a desktop: it costs memory, and it is one more thing to attack.</p>
<p><code>systemd-analyze</code> shows how long the start took, and <code>systemd-analyze blame</code> lists the slowest services.</p>
<h2 id="s-the-boot-menu">The boot menu</h2>
<p>GRUB&#39;s settings are in <code>/etc/default/grub</code>. After a change, <code>sudo update-grub</code> writes the real file, <code>/boot/grub/grub.cfg</code>. Never edit that one yourself.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>GRUB_TIMEOUT=5</code></td>
<td>Wait 5 seconds</td>
</tr>
<tr>
<td><code>GRUB_TIMEOUT_STYLE=menu</code></td>
<td>Show the menu. <code>hidden</code> hides it</td>
</tr>
<tr>
<td><code>GRUB_DEFAULT=0</code></td>
<td>Which line starts by itself</td>
</tr>
<tr>
<td><code>GRUB_CMDLINE_LINUX_DEFAULT</code></td>
<td>Options for the kernel, like <code>quiet</code></td>
</tr>
</tbody></table></div>
<p>Old kernels stay in <code>/boot</code> for a while. If a new one does not work, you choose the old one in the menu, under &quot;Advanced options&quot;.</p>
<p><strong>Forgotten root password?</strong> In the menu, press <code>e</code>, add <code>rd.break</code> or <code>init=/bin/bash</code> at the end of the line that starts with <code>linux</code>, and press Ctrl+X. You get a root shell, without a password. That is useful, and it shows why a computer that others can touch needs an encrypted disk.</p>
<h2 id="s-kernel-settings-sysctl">Kernel settings: sysctl</h2>
<p>Many settings of the kernel can be changed while it runs.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sysctl -a</code></td>
<td>Show all</td>
</tr>
<tr>
<td><code>sysctl net.ipv4.ip_forward</code></td>
<td>Show one</td>
</tr>
<tr>
<td><code>sudo sysctl -w name=value</code></td>
<td>Change it now, until the next restart</td>
</tr>
<tr>
<td>a file in <code>/etc/sysctl.d/</code></td>
<td>Change it for good</td>
</tr>
<tr>
<td><code>sudo sysctl --system</code></td>
<td>Read all files again</td>
</tr>
</tbody></table></div>
<p>Good values for a server:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Value</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td><code>net.ipv4.conf.all.accept_redirects</code></td>
<td>0</td>
<td>Nobody may send your traffic another way</td>
</tr>
<tr>
<td><code>net.ipv4.ip_forward</code></td>
<td>0</td>
<td>Only routers and container hosts need 1</td>
</tr>
<tr>
<td><code>net.ipv4.tcp_syncookies</code></td>
<td>1</td>
<td>Helps against floods of connections</td>
</tr>
<tr>
<td><code>kernel.randomize_va_space</code></td>
<td>2</td>
<td>Makes memory attacks harder</td>
</tr>
<tr>
<td><code>kernel.dmesg_restrict</code></td>
<td>1</td>
<td>Kernel messages only for root</td>
</tr>
</tbody></table></div>
<h2 id="s-kernel-modules">Kernel modules</h2>
<p>Drivers are <strong>modules</strong>. The kernel loads them when it needs them.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>lsmod</code></td>
<td>What is loaded?</td>
</tr>
<tr>
<td><code>modinfo name</code></td>
<td>What is it?</td>
</tr>
<tr>
<td><code>sudo modprobe name</code></td>
<td>Load it</td>
</tr>
<tr>
<td><code>sudo modprobe -r name</code></td>
<td>Unload it</td>
</tr>
</tbody></table></div>
<p>To forbid a module, write a file in <code>/etc/modprobe.d</code>:</p>
<pre><code>install usb_storage /bin/false
</code></pre>
<p>&quot;Instead of loading it, run <code>false</code>&quot;, so it always fails. The word <code>blacklist</code> alone is weaker: it only stops automatic loading.</p>
<p>A module has all rights. Attackers use them to hide processes and files, which is called a <strong>rootkit</strong>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.kernel.org/admin-guide/sysctl/index.html" target="_blank" rel="noopener noreferrer">Kernel documentation: sysctl</a></li>
</ul>
`,module:"03-linux-administration",rabbits:[{id:"elephants",title:"Raising elephants is so utterly boring",story:"When Linux freezes completely, hold Alt and the SysRq key, and type R, E, I, S, U, B, slowly. The kernel itself then saves the data and restarts. People remember the letters with a sentence about elephants.",clue:"Raising Elephants Is So Utterly Boring. Type the first letters.",when:"tried(/\\b(reisub|sysrq)\\b/i)",link:["The magic SysRq key","https://en.wikipedia.org/wiki/Magic_SysRq_key"],clueHtml:"Raising Elephants Is So Utterly Boring. Type the first letters."},{id:"hobby",title:"Just a hobby",story:"On 25 August 1991, a student called Linus Torvalds wrote that he was making a free operating system. Just a hobby, he said, it won't be big and professional. Today it runs on most servers, all fast supercomputers, and your phone.",clue:"Read what the kernel says about itself in `/proc`.",when:"read(/proc/version)",link:["How Linux began","https://en.wikipedia.org/wiki/History_of_Linux"],clueHtml:"Read what the kernel says about itself in <code>/proc</code>."},{id:"tux",title:"Bitten by a penguin",story:"Why is the mascot of Linux a penguin? Linus says that one bit him in a zoo in Canberra, and gave him a disease called penguinitis: you lie awake at night, thinking about penguins, and feel great love for them.",clue:"Call the mascot of Linux.",when:"tried(/\\b(tux|penguin)\\b/i)",link:["Meet Tux","https://en.wikipedia.org/wiki/Tux_(mascot)"],clueHtml:"Call the mascot of Linux."}]},{schema_version:1,id:"10-performance",title:"Why is this server so slow?",summary:"Everybody complains, and nobody knows why. Find out whether it is the processor, the memory or the disk, and help without switching anything off.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["linux","performance","load","memory","iostat","strace","limits"],objectives:["Read the load average","Tell apart a lack of CPU memory and disk speed","Give programs less without stopping them","Set limits for a service","Look inside a program that hangs"],standards:{mitre_attack:["T1496","T1499"],nist:["SP 800-92","SP 800-61r3"],cis:["Control 8"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0},apps:["terminal","logview","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"Ticket 2340: files01 is terribly slow",body:"From the terminal office: opening one list takes a minute. Paige calculates the tides today, and that must not be stopped. Ops started something with the old photos, too.",icon:"report"},perf:{load5:4.31,load15:1.87,swused:1402112},procs:[{pid:51207,user:"paige",name:"tide-model",cmd:"/opt/tides/tide-model --year 2027 --threads 4",cpu:341.2,mem:3.9,rss:156200,vsz:912e3,stat:"Rl",time:"148:32",start:"08:30"},{pid:51388,user:"ops",name:"photo-dedup",cmd:"/usr/local/bin/photo-dedup /srv/share/photos --rewrite",cpu:4.1,mem:.9,rss:36100,vsz:88e3,stat:"D",time:"2:11",start:"08:52",wr:84200,dev:"vdb"}],files:[{path:"/usr/lib/systemd/system/berth-cache.service",owner:"root",age:90,content:`[Unit]
Description=Remembers which ship lies where

[Service]
ExecStart=/opt/berth/berth-cache --port 7311
Restart=always

[Install]
WantedBy=multi-user.target
`},{path:"/opt/berth/berth-cache",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE14%",age:90},{path:"/usr/lib/systemd/system/crane-feed.service",owner:"root",age:90,content:`[Unit]
Description=Reads the positions of the cranes

[Service]
ExecStart=/opt/crane/crane-feed --lock /run/crane/feed.lock
Restart=always

[Install]
WantedBy=multi-user.target
`},{path:"/opt/crane/crane-feed",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE15%",age:90},{path:"/run/crane/feed.lock",owner:"root",content:`40112
`,age:1},{path:"/opt/tides/tide-model",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE16%",age:200},{path:"/usr/local/bin/photo-dedup",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE17%",age:200}],services:[{unit:"berth-cache",state:"active",since:"26d",enabled:!0,id:"berth-cache",rss:2148e3,cpu:1.2,ports:[{port:7311,addr:"127.0.0.1"}],hello:["cache is empty, warming up"]},{unit:"crane-feed",state:"active",since:"5h",enabled:!0,id:"crane-feed",stuck:"/run/crane/feed.lock",trace:['openat(AT_FDCWD, "/run/crane/feed.lock", O_RDWR|O_CREAT|O_EXCL, 0644) = -1 EEXIST (File exists)',"clock_nanosleep(CLOCK_REALTIME, 0, {tv_sec=1, tv_nsec=0}, NULL) = 0"]}],journal:[{ago:"5h",id:"crane-feed",unit:"crane-feed",msg:"waiting for the lock"},{ago:"7h",id:"kernel",pri:4,msg:"berth-cache invoked oom-killer: gfp_mask=0x140cca(GFP_HIGHUSER_MOVABLE), order=0, oom_score_adj=0"},{ago:"7h",id:"kernel",pri:3,msg:"Out of memory: Killed process 40112 (crane-feed) total-vm:412200kB, anon-rss:188400kB, file-rss:0kB, UID:0 oom_score_adj:0"},{ago:"7h",id:"systemd",pid:1,unit:"crane-feed",pri:4,msg:"crane-feed.service: A process of this unit has been killed by the OOM killer."},{ago:"40m",id:"nginx",unit:"nginx",pri:2,msg:"[crit] 935#935: accept4() failed (24: Too many open files)"},{ago:"38m",id:"nginx",unit:"nginx",pri:2,msg:"[crit] 935#935: accept4() failed (24: Too many open files)"}]},checks:[{id:"cores",title:"How many processor cores does the server have?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"The load average",id:"s-the-load-average"},near:[],hints:["There is a short command for it. It means &quot;number of processors&quot;.","<code>nproc</code>","The server has <strong>4</strong> cores."],learnHtml:"A <strong>core</strong> is one worker inside the processor. Two programs can really run at the same time only if there are two cores. You need this number before the others make sense.",answer:{v:"4"},titleHtml:"How many processor cores does the server have?"},{id:"trend",title:"Compare the three numbers of the load average. Is the problem growing or going away?",type:"answer_submitted",prompt:"growing or going away",accept:["growing","getting worse","worse","rising","up","increasing"],see:{t:"The load average",id:"s-the-load-average"},near:[{k:"ans",v:"down",html:"The order is 1, 5 and 15 minutes. So the first one is the newest."}],hints:["Type <code>uptime</code>, and look at the three numbers at the end.","Is the first number, for the last minute, larger or smaller than the third one, for the last 15 minutes?","The first is above 4, the last is below 2. It is <strong>growing</strong>."],learnHtml:"<code>uptime</code> shows how many programs run or wait, as an average of the last 1, 5 and 15 minutes. So you can look into the past with it: the last number is the oldest.",answer:{v:"growing"},titleHtml:"Compare the three numbers of the load average. Is the problem growing or going away?"},{id:"cpu",title:"Which program uses the most processor time?",type:"answer_submitted",prompt:"Program",accept:["tide-model","/opt/tides/tide-model","51207"],see:{t:"Who uses the processor?",id:"s-who-uses-the-processor"},near:[],hints:["<code>top</code> sorts by processor use from the start. Leave it with <code>q</code>.","Or <code>ps aux --sort=-%cpu | head -3</code>. The minus sign means: the largest first.","It is <strong>tide-model</strong>, with more than 300%, so more than 3 cores."],learnHtml:"You know that the load is above 4, so programs are waiting in a queue. Now find out who stands in front. <code>top</code> shows it live, and <code>ps</code> can sort.",answer:{v:"tide-model"},titleHtml:"Which program uses the most processor time?"},{id:"nice",title:"Paige needs the result, so do not stop it. Let it wait politely for everybody else",type:"simulated_state",condition:"nice(tide-model, 10) && proc(tide-model)",see:{t:"Who uses the processor?",id:"s-who-uses-the-processor"},near:[{k:"if",cond:"noproc(tide-model)",html:"You stopped it, and hours of work are lost. Use &quot;Reset&quot;, and only change its priority."},{k:"cmd",re:"^renice ",fl:"",html:"It belongs to Paige. You need <code>sudo</code> in front."}],hints:["The command to change a running program is <code>renice</code>. You need its process ID.","<code>ps aux | grep tide</code> shows the ID in the second column. Everything from 10 to 19 is fine.","<code>sudo renice -n 19 -p 51207</code>"],learnHtml:"The <strong>nice value</strong> says how politely a program waits. With 19, it takes only what nobody else wants. Paige&#39;s calculation goes on, and the others do not notice it. It belongs to Paige, so you need root rights.",answer:{cmds:["sudo renice -n 19 -p 51207"]},titleHtml:"Paige needs the result, so do not stop it. Let it wait politely for everybody else"},{id:"wait",title:"Run `vmstat 1 3`. A column shows how long the processor only waits for disks. What is it called?",type:"answer_submitted",prompt:"Column",accept:["wa","%wa","iowait"],see:{t:"Who uses the disk?",id:"s-who-uses-the-disk"},near:[{k:"ans",v:"id",html:"That is idle, doing nothing because there is nothing to do. The other one means waiting."}],hints:["Run <code>vmstat 1 3</code>, and look at the header of the last columns: us, sy, id ...","One of them is short for &quot;wait&quot;.","It is <strong>wa</strong>. More than 10 is a sign that a disk is too slow."],learnHtml:"<code>vmstat</code> puts everything on one line. The part on the right is about the processor: how much it works, how much it does nothing, and how much it can only wait for data from a disk.",answer:{v:"wa"},titleHtml:"Run <code>vmstat 1 3</code>. A column shows how long the processor only waits for disks. What is it called?"},{id:"disk",title:"Which disk is nearly always busy?",type:"answer_submitted",prompt:"Device",accept:["vdb","/dev/vdb"],see:{t:"Who uses the disk?",id:"s-who-uses-the-disk"},near:[],hints:["Type <code>iostat -x</code>, and look at the last column.","One disk has a value near 100.","It is <strong>vdb</strong>, the disk with /srv on it."],learnHtml:"There are two disks, and only one has a problem. <code>iostat -x</code> shows a line for each. The column <strong>%util</strong> tells you how much of the time the disk was busy.",answer:{v:"vdb"},titleHtml:"Which disk is nearly always busy?"},{id:"io",title:"Which program writes so much to it?",type:"answer_submitted",prompt:"Program",accept:["photo-dedup","/usr/local/bin/photo-dedup","51388"],see:{t:"Who uses the disk?",id:"s-who-uses-the-disk"},near:[{k:"cmd",re:"^iotop",fl:"",html:"It needs root rights: <code>sudo iotop -bon1</code>."}],hints:["<code>sudo iotop -bon1</code>","The program with the largest number under DISK WRITE stands at the top.","It is <strong>photo-dedup</strong>. Ops started it for the old photos."],learnHtml:"Now find the program behind it. <code>iotop</code> is like <code>top</code>, but for disks. It needs root. The options <code>-bon1</code> mean: as text, only active programs, one time.",answer:{v:"photo-dedup"},titleHtml:"Which program writes so much to it?"},{id:"idle",title:"Let it write only when nobody else needs the disk",type:"simulated_state",condition:"idle(photo-dedup)",see:{t:"Who uses the disk?",id:"s-who-uses-the-disk"},near:[{k:"if",cond:"noproc(photo-dedup)",html:"You stopped it. That helps too, but ops will be sad. Use &quot;Reset&quot;, and only change its class."},{k:"cmd",re:"^ionice ",fl:"",html:"It belongs to ops. You need <code>sudo</code> in front."}],hints:["The command is <code>ionice</code>. The idle class has the number 3.","You need the process ID of photo-dedup. <code>pgrep photo-dedup</code> shows it.","<code>sudo ionice -c 3 -p 51388</code>"],learnHtml:"Disks have a queue as well. In the class <strong>idle</strong>, a program may use the disk only when nobody else wants to. The photos can wait until lunch.",answer:{cmds:["sudo ionice -c 3 -p 51388"]},titleHtml:"Let it write only when nobody else needs the disk"},{id:"mem",title:"Which program uses the most memory?",type:"answer_submitted",prompt:"Program",accept:["berth-cache","berth-cache.service","/opt/berth/berth-cache"],see:{t:"Memory",id:"s-memory"},near:[],hints:["Sort like before, but by memory: <code>--sort=-rss</code>.","<code>ps aux --sort=-rss | head -3</code>","It is <strong>berth-cache</strong>, with about 2 GB. It never forgets anything."],learnHtml:"<code>free -h</code> shows that hardly anything is available, and that more than 1 GB is in the slow swap space. So who takes it all? In <code>ps</code>, the column <strong>RSS</strong> is the real memory of a program.",answer:{v:"berth-cache"},titleHtml:"Which program uses the most memory?"},{id:"oom",title:"In the night, the memory was full. Which program did the kernel kill?",type:"answer_submitted",prompt:"Program",accept:["crane-feed","40112","crane-feed.service"],see:{t:"Memory",id:"s-memory"},near:[{k:"ans",v:"berth-cache",html:"That one asked for more memory. But who was killed? Look for &quot;Killed process&quot;."}],hints:["<code>journalctl -k</code> shows only messages of the kernel.","<code>journalctl -k | grep -i killed</code>. The name stands in brackets.","It killed <strong>crane-feed</strong>, a small and innocent program."],learnHtml:"When memory and swap are full, the kernel ends one program to save the rest. That is the <strong>OOM killer</strong>, for &quot;out of memory&quot;. It writes its decision into the kernel log.",answer:{v:"crane-feed"},titleHtml:"In the night, the memory was full. Which program did the kernel kill?"},{id:"limit",title:"It was the wrong one! Give `berth-cache` at most `512M` of memory, and restart it",type:"simulated_state",condition:"has(/etc/systemd/system/berth-cache.service.d/override.conf, /\\[Service\\][\\s\\S]*^\\s*MemoryMax=512M\\s*$/m) && unit-restarted == berth-cache.service && active(berth-cache)",see:{t:"Limits for a service",id:"s-limits-for-a-service"},near:[{k:"if",cond:"has(/etc/systemd/system/berth-cache.service.d/override.conf, /MemoryMax=512M/) && !has(/etc/systemd/system/berth-cache.service.d/override.conf, /\\[Service\\]/)",html:"The line needs its section above it: <code>[Service]</code>."},{k:"if",cond:"has(/etc/systemd/system/berth-cache.service.d/override.conf, /\\[Service\\][\\s\\S]*MemoryMax=512M/)",html:"The limit is written. A running service does not see it yet: <code>sudo systemctl restart berth-cache</code>."}],hints:["<code>sudo systemctl edit berth-cache</code> opens the file. It needs a section and one line.","The section is <code>[Service]</code>, and the line <code>MemoryMax=512M</code>. Afterwards, the service needs a restart.","Write <code>[Service]</code> and below it <code>MemoryMax=512M</code>, save, then <code>sudo systemctl restart berth-cache</code>. Look at <code>free -h</code> before and after!"],learnHtml:"The guilty one needs a box. With <strong>MemoryMax</strong>, systemd makes sure that this service never gets more. If it wants more, only this service suffers. <code>systemctl edit</code> writes a small extra file, so the next update does not delete your change.",answer:{cmds:["sudo mkdir -p /etc/systemd/system/berth-cache.service.d","printf '[Service]\\nMemoryMax=512M\\n' | sudo tee /etc/systemd/system/berth-cache.service.d/override.conf","sudo systemctl daemon-reload","sudo systemctl restart berth-cache"]},titleHtml:"It was the wrong one! Give <code>berth-cache</code> at most <code>512M</code> of memory, and restart it"},{id:"hang",title:"`crane-feed` runs, but does nothing. Look at what it asks the kernel. Which file is in its way?",type:"answer_submitted",prompt:"Path",accept:["/run/crane/feed.lock","feed.lock"],see:{t:"Look inside: strace",id:"s-look-inside-strace"},near:[{k:"cmd",re:"^strace -p",fl:"",html:"The program belongs to root, so you need <code>sudo</code>."}],hints:["You need its process ID: <code>pgrep crane-feed</code>. And you need root rights.","<code>sudo strace -p $(pgrep crane-feed)</code>. Which file does it try to open, and gets the answer &quot;File exists&quot;?","It is <strong>/run/crane/feed.lock</strong>, a lock file."],learnHtml:"systemd says that crane-feed is active, but no data arrives. Watch what it asks the kernel, with <code>strace</code>. If the same two lines come again and again, the program is stuck there. Stop with Ctrl+C.",answer:{v:"/run/crane/feed.lock"},titleHtml:"<code>crane-feed</code> runs, but does nothing. Look at what it asks the kernel. Which file is in its way?"},{id:"free",title:"Its owner died in the night. Remove the file, and restart the service",type:"simulated_state",condition:"gone(/run/crane/feed.lock) && unit-restarted == crane-feed.service && active(crane-feed)",see:{t:"Look inside: strace",id:"s-look-inside-strace"},near:[{k:"if",cond:"gone(/run/crane/feed.lock) && unit-restarted != crane-feed.service",html:"The lock is gone. Now give the program a fresh start: <code>sudo systemctl restart crane-feed</code>."},{k:"if",cond:"unit-restarted == crane-feed.service && exists(/run/crane/feed.lock)",html:"It waits for the same lock again. Remove the file first."}],hints:["<code>cat /run/crane/feed.lock</code> shows a number. <code>ps -p</code> with that number finds nothing.","Remove the file with <code>sudo rm</code>, then restart the service.","<code>sudo rm /run/crane/feed.lock</code>, then <code>sudo systemctl restart crane-feed</code>."],learnHtml:"A <strong>lock file</strong> means: &quot;I am working here, please wait&quot;. The program that made it was killed in the night, so it never cleaned up. The number inside is its process ID. Always check that it is really dead, before you remove a lock.",answer:{cmds:["sudo rm /run/crane/feed.lock","sudo systemctl restart crane-feed"]},titleHtml:"Its owner died in the night. Remove the file, and restart the service"},{id:"files",title:"nginx reports `Too many open files`. Allow it `65536` open files",type:"simulated_state",condition:"has(/etc/systemd/system/nginx.service.d/override.conf, /\\[Service\\][\\s\\S]*^\\s*LimitNOFILE=65536(:\\d+)?\\s*$/m) && unit-restarted == nginx.service && active(nginx)",see:{t:"Limits for a service",id:"s-limits-for-a-service"},near:[{k:"if",cond:"has(/etc/systemd/system/nginx.service.d/override.conf, /\\[Service\\][\\s\\S]*LimitNOFILE=65536/)",html:"The limit is written. Now restart nginx."},{k:"cmd",re:"^(sudo )?ulimit -n",fl:"",html:"That changes only your own shell. For a service, use <code>sudo systemctl edit nginx</code>."}],hints:["You do it the same way as with the memory: <code>sudo systemctl edit nginx</code>.","The setting is called <code>LimitNOFILE</code>, for &quot;number of files&quot;. Do not forget the section, and the restart.","Write <code>[Service]</code> and below it <code>LimitNOFILE=65536</code>, save, then <code>sudo systemctl restart nginx</code>."],learnHtml:"For Linux, a network connection is a file, too. A normal limit is 1024 open files. On a busy web server, the visitor with number 1025 gets nothing. systemd can raise the limit.",answer:{cmds:["sudo mkdir -p /etc/systemd/system/nginx.service.d","printf '[Service]\\nLimitNOFILE=65536\\n' | sudo tee /etc/systemd/system/nginx.service.d/override.conf","sudo systemctl daemon-reload","sudo systemctl restart nginx"]},titleHtml:"nginx reports <code>Too many open files</code>. Allow it <code>65536</code> open files"}],flags:[],quiz:[{id:"q1",prompt:"A server with 4 cores has a load of 4.0. What does that mean?",options:["It is broken","It uses 4% of the CPU","All cores are busy, and nobody has to wait yet","4 users are logged in"],correct:2,explanation:"Compare the load with the number of cores. Above it, programs wait in a queue.",promptHtml:"A server with 4 cores has a load of 4.0. What does that mean?",optionsHtml:["It is broken","It uses 4% of the CPU","All cores are busy, and nobody has to wait yet","4 users are logged in"],explHtml:"Compare the load with the number of cores. Above it, programs wait in a queue."},{id:"q2",prompt:"The load is 9, but the processor is 90% idle. What is the likely reason?",options:["Too much memory","The clock is wrong","A virus","Programs wait for a slow disk"],correct:3,explanation:"On Linux, programs in state D also count for the load. They wait for a disk or for the network.",promptHtml:"The load is 9, but the processor is 90% idle. What is the likely reason?",optionsHtml:["Too much memory","The clock is wrong","A virus","Programs wait for a slow disk"],explHtml:"On Linux, programs in state D also count for the load. They wait for a disk or for the network."},{id:"q3",prompt:"`free -h` shows only 90M free, but 2G available. Do you have to act?",options:["Yes, restart","Yes, buy memory","Yes, delete files","No. Linux uses free memory as a cache, and gives it back at once"],correct:3,explanation:"Always look at the column available. Unused memory would be wasted memory.",promptHtml:"<code>free -h</code> shows only 90M free, but 2G available. Do you have to act?",optionsHtml:["Yes, restart","Yes, buy memory","Yes, delete files","No. Linux uses free memory as a cache, and gives it back at once"],explHtml:"Always look at the column available. Unused memory would be wasted memory."},{id:"q4",prompt:"An unknown program uses 100% of all cores, under the user www-data. What do you think of first?",options:["An update","A backup","Somebody may be mining cryptocurrency on your server","A good day for the website"],correct:2,explanation:"Stolen processor time is MITRE ATT&CK technique T1496. A sudden high load is often the first sign of a break-in.",promptHtml:"An unknown program uses 100% of all cores, under the user www-data. What do you think of first?",optionsHtml:["An update","A backup","Somebody may be mining cryptocurrency on your server","A good day for the website"],explHtml:"Stolen processor time is MITRE ATT&amp;CK technique T1496. A sudden high load is often the first sign of a break-in."}],groups:[{title:"Is it the processor?",checks:["cores","trend","cpu","nice"]},{title:"Is it the disk?",checks:["wait","disk","io","idle"]},{title:"Is it the memory?",checks:["mem","oom","limit"]},{title:"Programs that hang",checks:["hang","free","files"]}],walk:`<ol>
<li><code>nproc</code>: 4</li>
<li><code>uptime</code>: the first number is higher than the last, so it is growing</li>
<li><code>ps aux --sort=-%cpu | head -3</code>: tide-model</li>
<li><code>sudo renice -n 19 -p 51207</code></li>
<li><code>vmstat 1 3</code>: wa</li>
<li><code>iostat -x</code>: vdb</li>
<li><code>sudo iotop -bon1</code>: photo-dedup</li>
<li><code>sudo ionice -c 3 -p 51388</code></li>
<li><code>ps aux --sort=-rss | head -3</code>: berth-cache</li>
<li><code>journalctl -k | grep -i killed</code>: crane-feed</li>
<li><code>sudo systemctl edit berth-cache</code>, write <code>[Service]</code> and <code>MemoryMax=512M</code>, then <code>sudo systemctl restart berth-cache</code></li>
<li><code>sudo strace -p $(pgrep crane-feed)</code>: /run/crane/feed.lock</li>
<li><code>sudo rm /run/crane/feed.lock</code>, <code>sudo systemctl restart crane-feed</code></li>
<li><code>sudo systemctl edit nginx</code>, write <code>[Service]</code> and <code>LimitNOFILE=65536</code>, then <code>sudo systemctl restart nginx</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to find the reason in one minute</li>
<li>What load, memory and disk numbers really mean</li>
<li>How to give a program less, without stopping it</li>
<li>How to look inside a program that hangs</li>
</ul>
<h2 id="s-four-things-that-can-run-out">Four things that can run out</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>What</th>
<th>You look with</th>
<th>A bad sign</th>
</tr>
</thead>
<tbody><tr>
<td>Processor</td>
<td><code>uptime</code>, <code>top</code>, <code>ps</code></td>
<td>Load above the number of cores</td>
</tr>
<tr>
<td>Memory</td>
<td><code>free -h</code>, <code>vmstat 1</code></td>
<td>Little &quot;available&quot;, much <code>si</code> and <code>so</code></td>
</tr>
<tr>
<td>Disk speed</td>
<td><code>iostat -x</code>, <code>sudo iotop</code></td>
<td><code>%util</code> near 100, high <code>wa</code></td>
</tr>
<tr>
<td>Limits</td>
<td><code>journalctl</code>, <code>ulimit -n</code></td>
<td>&quot;Too many open files&quot;</td>
</tr>
</tbody></table></div>
<p>Never guess, and never restart first. A restart also deletes the traces.</p>
<h2 id="s-the-load-average">The load average</h2>
<p><code>uptime</code> ends with three numbers, for example <code>4.52, 4.31, 1.87</code>. They are the averages of the last 1, 5 and 15 minutes. They say how many programs are running or waiting.</p>
<ul>
<li>Compare with the number of cores: <code>nproc</code>. With 4 cores, a load of 4 means: all are busy.</li>
<li>Compare the three with each other: if the first is the highest, it is getting worse.</li>
<li>On Linux, programs that wait for a disk count too. So a high load does not always mean a busy processor.</li>
</ul>
<h2 id="s-who-uses-the-processor">Who uses the processor?</h2>
<p><code>top</code> shows it live. Press <code>P</code> to sort by processor, <code>M</code> by memory, <code>q</code> to quit. In a script, use <code>ps -eo pid,user,comm,%cpu --sort=-%cpu | head</code>. One core is 100%, so a program on four cores can show 400%.</p>
<p><strong>Nice values</strong> decide who goes first. They go from -20 (selfish) to 19 (very polite). A program with a nice value of 19 still gets everything that nobody else wants.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>nice -n 10 ./long-job</code></td>
<td>Start politely</td>
</tr>
<tr>
<td><code>sudo renice -n 10 -p 51207</code></td>
<td>Change it while it runs</td>
</tr>
<tr>
<td><code>sudo renice -n 10 -u paige</code></td>
<td>All programs of one user</td>
</tr>
</tbody></table></div>
<p>You can always become more polite. Only root can take it back.</p>
<h2 id="s-who-uses-the-disk">Who uses the disk?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>vmstat 1 5</code></td>
<td>Every second, 5 times: everything on one line</td>
</tr>
<tr>
<td><code>iostat -x</code></td>
<td>Each disk. <code>%util</code> says how busy it is</td>
</tr>
<tr>
<td><code>sudo iotop -bon1</code></td>
<td>Which program reads and writes</td>
</tr>
</tbody></table></div>
<p>In <code>vmstat</code>, the columns under <code>cpu</code> are the most useful: <code>us</code> for programs, <code>sy</code> for the kernel, <code>id</code> for doing nothing, <code>wa</code> for waiting for a disk.</p>
<p>A program that waits for a disk has the state <strong>D</strong> in <code>ps</code>. You cannot even kill it, until the disk answers.</p>
<p><code>sudo ionice -c 3 -p PID</code> puts a program into the class <strong>idle</strong>: it may use the disk only when nobody else does. It is perfect for backups.</p>
<h2 id="s-memory">Memory</h2>
<pre><code>               total        used        free      shared  buff/cache   available
Mem:           3.9Gi       3.5Gi        41Mi        21Mi       120Mi       137Mi
</code></pre>
<p><strong>free</strong> is always small, because Linux uses spare memory to remember files. Look at <strong>available</strong>.</p>
<p>When nothing is left, the kernel uses the swap space, which is hundreds of times slower. When that is full too, it calls the <strong>OOM killer</strong>, which ends one program to save the others. Often it hits an innocent one. <code>journalctl -k | grep -i &quot;killed process&quot;</code> shows who died.</p>
<h2 id="s-limits-for-a-service">Limits for a service</h2>
<p>systemd can keep a service in a box. Write the limits with <code>sudo systemctl edit NAME</code>:</p>
<pre><code>[Service]
MemoryMax=512M
CPUQuota=50%
LimitNOFILE=65536
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Limits</th>
</tr>
</thead>
<tbody><tr>
<td><code>MemoryMax</code></td>
<td>Memory. If it needs more, only this service is killed</td>
</tr>
<tr>
<td><code>CPUQuota</code></td>
<td>Processor time. 100% is one core</td>
</tr>
<tr>
<td><code>LimitNOFILE</code></td>
<td>Open files. Every connection counts as a file</td>
</tr>
<tr>
<td><code>TasksMax</code></td>
<td>Number of processes</td>
</tr>
</tbody></table></div>
<p>Then restart the service. <code>systemctl show NAME -p MemoryMax</code> tells you the current value.</p>
<p>For normal users, <code>ulimit -a</code> shows the limits, and <code>/etc/security/limits.conf</code> changes them.</p>
<h2 id="s-look-inside-strace">Look inside: strace</h2>
<p>A program cannot do much by itself. For files, network and memory, it asks the kernel, with a <strong>system call</strong>. <code>sudo strace -p PID</code> shows these questions and the answers, live. Stop with Ctrl+C.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You see again and again</th>
<th>It means</th>
</tr>
</thead>
<tbody><tr>
<td><code>openat(...) = -1 ENOENT</code></td>
<td>It looks for a file that does not exist</td>
</tr>
<tr>
<td><code>openat(...) = -1 EACCES</code></td>
<td>It has no permission</td>
</tr>
<tr>
<td><code>openat(... O_EXCL) = -1 EEXIST</code></td>
<td>A lock file is already there</td>
</tr>
<tr>
<td><code>connect(...)</code>, and then nothing</td>
<td>It waits for another computer</td>
</tr>
</tbody></table></div>
<p>A <strong>lock file</strong> says &quot;somebody is already working here&quot;. If a program is killed, its lock may stay. The number inside is usually the process ID of the owner. Check that it is really dead: <code>ps -p 40112</code>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.brendangregg.com/Articles/Netflix_Linux_Perf_Analysis_60s.pdf" target="_blank" rel="noopener noreferrer">Brendan Gregg: Linux performance analysis in 60 seconds</a></li>
</ul>
`,module:"03-linux-administration",rabbits:[{id:"shouting",title:"Never shout at a disk",story:"In 2008, the engineer Brendan Gregg stood in a noisy data centre, watched a live graph of his disks, and screamed at them. The graph jumped. The sound shook the disks so much that they became slower. Yes, there is a video.",clue:"Ask how busy the disks are, and wonder what disturbs them.",when:"iostat",link:["Watch him shout","https://www.youtube.com/watch?v=tDacjrSCeq4"],clueHtml:"Ask how busy the disks are, and wonder what disturbs them."},{id:"turbo",title:"The turbo button",story:"PCs of the 1980s had a button called Turbo. When it was off, the computer became slower, on purpose. Old games counted on a slow processor, and on a fast one, the monsters moved so quickly that nobody could play.",clue:"Try to give a program a better place in the queue than you are allowed to.",when:"tried(/^(re)?nice\\s+(-n\\s*)?-\\d+/)",link:["The button that made it slower","https://en.wikipedia.org/wiki/Turbo_button"],clueHtml:"Try to give a program a better place in the queue than you are allowed to."},{id:"fivehundred",title:"The email that travelled 500 miles",story:"A university called its administrator: we cannot send email further than 500 miles. It sounds crazy, and it was true. A wrong setting made the mail server give up after 3 milliseconds. Light travels just over 500 miles in that time.",clue:"How far does light travel in 3 milliseconds? Type the answer in miles, only the number, as if it was a command.",when:"tried(/^(5\\d\\d|558)( ?miles)?$/i)",link:["Read the whole story","https://www.ibiblio.org/harris/500milemail.html"],clueHtml:"How far does light travel in 3 milliseconds? Type the answer in miles, only the number, as if it was a command."}]},{schema_version:1,id:"11-hardening",title:"Harden a server",summary:"An auditor gives this server a terrible score. Close what nobody needs, watch what matters, and raise the score above 85.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["linux","hardening","suid","auditd","fail2ban","lynis"],objectives:["Measure how safe a server is","Remove services and rights that nobody needs","Record changes to important files","Block people who guess passwords","Prove the result"],standards:{mitre_attack:["T1548.001","T1110","T1222.002","T1021.004"],nist:["SP 800-123","SP 800-53r5 CM-7"],cis:["Control 4","Control 8"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0},apps:["terminal","logview","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"Ticket 2352: the auditor is not amused",body:"From Paige: the insurance company checks files01 on Friday. They use a tool called lynis, and want a score of at least 85. Today we would get 40.",icon:"report"},auditlog:!0,files:[{path:"/home/learner/aquarium.txt",content:`To everybody: the new thermometer of the fish tank in the lobby needs the guest wifi.
Please do NOT plug it into the office network. Again.
                                             (facility team)
`,age:6},{path:"/usr/lib/systemd/system/telnetd.service",owner:"root",age:900,content:`[Unit]
Description=Old remote login, without encryption

[Service]
ExecStart=/usr/sbin/telnetd -debug 23

[Install]
WantedBy=multi-user.target
`},{path:"/usr/sbin/telnetd",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE18%",age:900},{path:"/usr/lib/systemd/system/cups.service",owner:"root",age:400,content:`[Unit]
Description=CUPS Scheduler, for printing

[Service]
ExecStart=/usr/sbin/cupsd -l
Restart=on-failure

[Install]
WantedBy=multi-user.target
`},{path:"/usr/sbin/cupsd",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE19%",age:400},{path:"/usr/lib/systemd/system/auditd.service",owner:"root",age:200,content:`[Unit]
Description=Security Auditing Service

[Service]
ExecStart=/usr/sbin/auditd
Restart=on-failure

[Install]
WantedBy=multi-user.target
`},{path:"/usr/sbin/auditd",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE20%",age:200},{path:"/usr/lib/systemd/system/fail2ban.service",owner:"root",age:200,content:`[Unit]
Description=Fail2Ban Service

[Service]
ExecStart=/usr/bin/fail2ban-server -xf start
Restart=on-failure

[Install]
WantedBy=multi-user.target
`},{path:"/usr/bin/fail2ban-server",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE22%",age:200},{path:"/etc/fail2ban/jail.conf",owner:"root",content:`# Do not change this file. The next update replaces it.
# Put your own settings into jail.local.
[DEFAULT]
bantime  = 10m
findtime = 10m
maxretry = 5

[sshd]
port    = ssh
logpath = %(sshd_log)s
`,age:200},{path:"/etc/audit/rules.d/audit.rules",owner:"root",mode:"640",content:`## First rule: delete everything old
-D

## How many events may wait
-b 8192
`,age:200},{path:"/usr/local/bin/disk-helper",owner:"root",mode:"4755",binary:!0,content:"ELF%NOISE21%",age:300},{path:"/opt/harbour/deploy.sh",owner:"root",mode:"777",content:`#!/bin/bash
# root runs this after every release
rsync -a /srv/share/release/ /var/www/html/
systemctl reload nginx
`,age:50},{path:"/etc/security/pwquality.conf",owner:"root",content:`# Rules for new passwords
# minlen = 8
# minclass = 0
# dictcheck = 1
`,age:400},{path:"/etc/ssh/sshd_config",owner:"root",content:`# This is the sshd server system-wide configuration file.
Include /etc/ssh/sshd_config.d/*.conf

Port 22
PermitRootLogin yes
MaxAuthTries 6
PubkeyAuthentication yes
PasswordAuthentication yes
PermitEmptyPasswords no
X11Forwarding yes
PrintMotd no
#Banner none
Subsystem sftp /usr/lib/openssh/sftp-server
`,age:300},{path:"/etc/issue.net",owner:"root",content:`Ubuntu 24.04.1 LTS
`,age:400}],services:[{unit:"telnetd",state:"active",since:"40d",enabled:!0,id:"telnetd",ports:[{port:23}]},{unit:"cups",state:"active",since:"40d",enabled:!0,id:"cupsd",ports:[{port:631}]},{unit:"auditd",state:"active",since:"40d",enabled:!0,id:"auditd"},{unit:"fail2ban",state:"inactive",since:"40d",enabled:!1,id:"fail2ban-server"}],journal:[{ago:"9m",id:"sshd",unit:"ssh",pid:51002,msg:"Failed password for root from 203.0.113.77 port 40122 ssh2"},{ago:"9m",id:"sshd",unit:"ssh",pid:51002,msg:"Failed password for root from 203.0.113.77 port 40122 ssh2"},{ago:"9m",id:"sshd",unit:"ssh",pid:51004,msg:"Failed password for root from 203.0.113.77 port 40130 ssh2"},{ago:"8m",id:"sshd",unit:"ssh",pid:51004,msg:"Failed password for invalid user admin from 203.0.113.77 port 40130 ssh2"},{ago:"8m",id:"sshd",unit:"ssh",pid:51007,msg:"Failed password for invalid user oracle from 203.0.113.77 port 40138 ssh2"},{ago:"6m",id:"sshd",unit:"ssh",pid:51011,msg:"Failed password for paige from 10.20.4.31 port 60211 ssh2"},{ago:"6m",id:"sshd",unit:"ssh",pid:51011,msg:"Failed password for paige from 10.20.4.31 port 60211 ssh2"},{ago:"5m",id:"sshd",unit:"ssh",pid:51011,msg:"Failed password for paige from 10.20.4.31 port 60211 ssh2"}]},checks:[{id:"score",title:"Run the tool of the auditor. How many points does the server have now?",type:"answer_submitted",prompt:"Hardening index",accept:["40"],see:{t:"What hardening means",id:"s-what-hardening-means"},near:[],hints:["The tool is called <code>lynis</code>. Type only its name to see how to use it.","It wants to look everywhere, so it needs <code>sudo</code>: <code>sudo lynis audit system</code>.","The hardening index is <strong>40</strong>. And you get a list of nine warnings, which is your plan for today."],learnHtml:"You can only show that something became better if you measured it before. <strong>lynis</strong> looks at the whole computer and gives points. It changes nothing, so it is safe to run at any time.",answer:{v:"40"},titleHtml:"Run the tool of the auditor. How many points does the server have now?"},{id:"clear",title:"Which open port belongs to an old login service that sends passwords in clear text?",type:"answer_submitted",prompt:"Port",accept:["23"],see:{t:"Services that nobody needs",id:"s-services-that-nobody-needs"},near:[{k:"ans",v:"631",html:"That is for printing. Nobody needs it here either, and it is the next one. But which one is for logging in?"},{k:"ans",v:"22",html:"That is SSH, the encrypted replacement. Which one is the old one?"}],hints:["List the open ports: <code>sudo ss -tlnp</code>.","Look for a program with a name that reminds you of the 1970s: telnetd.","It listens on port <strong>23</strong>."],learnHtml:"Every open port is a door. Behind each one is a program that can have mistakes. One service here is older than encryption itself: everything you type travels readable through the network, also your password.",answer:{v:"23"},titleHtml:"Which open port belongs to an old login service that sends passwords in clear text?"},{id:"telnet",title:"Stop that service, and make sure that it does not come back at the next boot",type:"simulated_state",condition:"!active(telnetd) && !enabled(telnetd)",see:{t:"Services that nobody needs",id:"s-services-that-nobody-needs"},near:[{k:"if",cond:"!active(telnetd) && enabled(telnetd)",html:"It is stopped, but the next boot starts it again. <code>sudo systemctl disable telnetd</code>."},{k:"if",cond:"active(telnetd) && !enabled(telnetd)",html:"It will not start at the next boot, but it is still running now. <code>sudo systemctl stop telnetd</code>."}],hints:["The command is <code>systemctl disable</code>, with an option that means &quot;and also now&quot;.","The option is <code>--now</code>.","<code>sudo systemctl disable --now telnetd</code>"],learnHtml:"Two things are needed. <code>stop</code> ends it now, but the next boot would start it again. <code>disable</code> removes it from the boot, but does not stop it. One option of systemctl does both together.",answer:{cmds:["sudo systemctl disable --now telnetd"]},titleHtml:"Stop that service, and make sure that it does not come back at the next boot"},{id:"cups",title:"This server never prints. Stop `cups`, and make sure that nothing at all can start it",type:"simulated_state",condition:"!active(cups) && masked(cups)",see:{t:"Services that nobody needs",id:"s-services-that-nobody-needs"},near:[{k:"if",cond:"!active(cups) && !masked(cups)",html:"It is stopped, but something else could start it. Use <code>mask</code> instead of <code>disable</code>."},{k:"if",cond:"active(cups) && masked(cups)",html:"It is masked, but still running. Stop it: <code>sudo systemctl stop cups</code>."}],hints:["The word is <code>mask</code>, and it also knows <code>--now</code>.","<code>sudo systemctl mask --now cups</code>"],learnHtml:"A disabled service can still be started, by hand or by another service that wants it. <strong>Masking</strong> connects it to /dev/null, so nothing can start it. Use this for things that must never run.",answer:{cmds:["sudo systemctl mask --now cups"]},titleHtml:"This server never prints. Stop <code>cups</code>, and make sure that nothing at all can start it"},{id:"suid",title:"Find all files with the SUID bit. Which one did not come with the system?",type:"answer_submitted",prompt:"Path",accept:["/usr/local/bin/disk-helper","disk-helper"],see:{t:"Programs with too many rights",id:"s-programs-with-too-many-rights"},near:[{k:"ans",v:"/usr/bin/passwd",html:"That one needs it: every user must be able to change the own password. Look for an unusual folder."},{k:"ans",v:"/usr/bin/sudo",html:"That one needs it, or it could not do its job. Look for an unusual folder."}],hints:["<code>find</code> can search for permissions. The number of the SUID bit is 4000.","<code>find / -perm -4000 -type f 2&gt;/dev/null</code>. Which path is not in /usr/bin or /usr/lib?","It is <strong>/usr/local/bin/disk-helper</strong>."],learnHtml:"The <strong>SUID bit</strong> lets a program run with the rights of its owner. For a few system programs that is normal. But if one of root&#39;s programs in an unusual folder has it, one mistake inside makes everybody root.",answer:{v:"/usr/local/bin/disk-helper"},titleHtml:"Find all files with the SUID bit. Which one did not come with the system?"},{id:"nosuid",title:"Take the SUID bit away from it. It should still run",type:"simulated_state",condition:"exists(/usr/local/bin/disk-helper) && mode(/usr/local/bin/disk-helper, 755)",see:{t:"Programs with too many rights",id:"s-programs-with-too-many-rights"},near:[{k:"if",cond:"gone(/usr/local/bin/disk-helper)",html:"You deleted it. Somebody may still need the program. Use &quot;Reset&quot;, and only change its rights."}],hints:["The command is <code>chmod</code>. You take something away from the user part.","The letter for the bit is <code>s</code>: <code>u-s</code>.","<code>sudo chmod u-s /usr/local/bin/disk-helper</code>"],learnHtml:"You do not need to delete the program. Without the bit, it runs with the rights of the person who starts it, like every other program.",answer:{cmds:["sudo chmod u-s /usr/local/bin/disk-helper"]},titleHtml:"Take the SUID bit away from it. It should still run"},{id:"ww",title:"Root runs a script that everybody can change. Which one?",type:"answer_submitted",prompt:"Path",accept:["/opt/harbour/deploy.sh","deploy.sh"],see:{t:"Files that everybody can change",id:"s-files-that-everybody-can-change"},near:[],hints:["The test is <code>-perm -o+w</code>. Search in /etc, /opt and /usr/local.","<code>find /etc /opt /usr/local -type f -perm -o+w</code>","It is <strong>/opt/harbour/deploy.sh</strong>. Its first comment says that root runs it."],learnHtml:"Think like an attacker: root runs a script, and everybody may write into it. Then everybody can give orders to root. <code>find</code> shows such files, with the test &quot;others may write&quot;.",answer:{v:"/opt/harbour/deploy.sh"},titleHtml:"Root runs a script that everybody can change. Which one?"},{id:"fixww",title:"Let only root change it. Everybody may still read and run it",type:"simulated_state",condition:"mode(/opt/harbour/deploy.sh, 755) && owner(/opt/harbour/deploy.sh, root)",see:{t:"Files that everybody can change",id:"s-files-that-everybody-can-change"},near:[{k:"if",cond:"mode(/opt/harbour/deploy.sh, 775)",html:"Now the group may still write. Take that away too: 755."}],hints:["As a number: 7 for the owner, and 5 for the group and the others.","<code>sudo chmod 755 /opt/harbour/deploy.sh</code>"],learnHtml:"The owner root should keep all rights. Everybody else may read and run it, but not write.",answer:{cmds:["sudo chmod 755 /opt/harbour/deploy.sh"]},titleHtml:"Let only root change it. Everybody may still read and run it"},{id:"ssh",title:"Forbid the login as root through SSH, and show `/etc/issue.net` before the login",type:"simulated_state",condition:"sshd(permitrootlogin, no) && sshd(banner, /etc/issue.net)",see:{t:"The login",id:"s-the-login"},near:[{k:"if",cond:"has(/etc/ssh/sshd_config.d/10-harbour.conf, /PermitRootLogin no/) && !sshd(permitrootlogin, no)",html:"The file is ready. The running service must read it: <code>sudo systemctl reload ssh</code>."},{k:"if",cond:"sshd(permitrootlogin, no) && !sshd(banner, /etc/issue.net)",html:"root is locked out. The banner line is still missing: <code>Banner /etc/issue.net</code>."}],hints:["Write two lines into a new file in <code>/etc/ssh/sshd_config.d/</code>, for example <code>10-harbour.conf</code>.","The lines are <code>PermitRootLogin no</code> and <code>Banner /etc/issue.net</code>. Then test with <code>sudo sshd -t</code>.","Save the file with <code>sudo nano /etc/ssh/sshd_config.d/10-harbour.conf</code>, then <code>sudo systemctl reload ssh</code>."],learnHtml:"Attackers know one name on every Linux server: root. Without a direct login, they need a name and a password, and <code>sudo</code> writes down who did what. The banner comes from a file that you fill in the next step. Test the settings before you load them.",answer:{cmds:["printf 'PermitRootLogin no\\nBanner /etc/issue.net\\n' | sudo tee /etc/ssh/sshd_config.d/10-harbour.conf","sudo sshd -t","sudo systemctl reload ssh"]},titleHtml:"Forbid the login as root through SSH, and show <code>/etc/issue.net</code> before the login"},{id:"banner",title:"Write the legal notice into that file. It must contain the words `authorised use only`",type:"simulated_state",condition:"has(/etc/issue.net, /authori[sz]ed use only/i) && !has(/etc/issue.net, /Ubuntu/)",see:{t:"The login",id:"s-the-login"},near:[{k:"if",cond:"has(/etc/issue.net, /Ubuntu/) && has(/etc/issue.net, /use only/i)",html:"Good text, but the line with the version is still there. Remove it."},{k:"cmd",re:"^echo .*> *\\/etc\\/issue",fl:"",html:"The arrow is done by your own shell, without root rights. Use <code>| sudo tee /etc/issue.net</code>."}],hints:["Overwrite the whole file, do not only add a line.","<code>echo</code> and <code>sudo tee</code> can do it, or <code>sudo nano /etc/issue.net</code>.","<code>echo &quot;Authorised use only. All activity is recorded.&quot; | sudo tee /etc/issue.net</code>"],learnHtml:"Now the text itself. At the moment, the file tells every stranger which system and version you use. That helps only attackers. Replace it with a warning.",answer:{cmds:['echo "Authorised use only. All activity is recorded." | sudo tee /etc/issue.net']},titleHtml:"Write the legal notice into that file. It must contain the words <code>authorised use only</code>"},{id:"pw",title:"New passwords must have at least 14 characters",detail:"`/etc/security/pwquality.conf`",type:"simulated_state",condition:"has(/etc/security/pwquality.conf, /^\\s*minlen\\s*=\\s*14\\s*$/m)",see:{t:"The login",id:"s-the-login"},near:[{k:"if",cond:"has(/etc/security/pwquality.conf, /^#\\s*minlen\\s*=\\s*14/m)",html:"The number is right, but the <code>#</code> still makes it a comment. Remove it."}],hints:["Open the file with <code>sudo nano</code>, and look for <code>minlen</code>.","Remove the <code>#</code> in front, and change the number.","The line should be <code>minlen = 14</code>."],learnHtml:"A long password is harder to guess than a short one with strange characters. Lines that begin with <code>#</code> are only comments, so the rule in this file is not active yet.",answer:{cmds:["sudo sed -i 's/^# minlen = 8/minlen = 14/' /etc/security/pwquality.conf"]},titleHtml:"New passwords must have at least 14 characters",detailHtml:"<code>/etc/security/pwquality.conf</code>"},{id:"audit",title:"Record every change of `/etc/shadow`, with the key `accounts`. Load the rule",detail:"`/etc/audit/rules.d/harbour.rules`",type:"simulated_state",condition:"has(/etc/audit/rules.d/harbour.rules, /^\\s*-w \\/etc\\/shadow -p \\w*w\\w* -k accounts\\s*$/m) && audit(/etc/shadow)",see:{t:"Who changed that? auditd",id:"s-who-changed-that-auditd"},near:[{k:"if",cond:"has(/etc/audit/rules.d/harbour.rules, /-w \\/etc\\/shadow/) && !audit(/etc/shadow)",html:"The rule is written, but not loaded: <code>sudo augenrules --load</code>."},{k:"if",cond:"audit(/etc/shadow) && !exists(/etc/audit/rules.d/harbour.rules)",html:"It works now, but it is gone after the next boot. Write it into the file, too."}],hints:["The rule goes into a new file, <code>/etc/audit/rules.d/harbour.rules</code>. The lesson shows how it looks.","<code>-w /etc/shadow -p wa -k accounts</code>. Afterwards, <code>augenrules</code> can load all rules.","<code>echo &quot;-w /etc/shadow -p wa -k accounts&quot; | sudo tee /etc/audit/rules.d/harbour.rules</code>, then <code>sudo augenrules --load</code>."],learnHtml:"<strong>auditd</strong> sits in the kernel, so nobody can go around it. <code>/etc/shadow</code> holds the passwords. If it changes, somebody created a user or changed a password. A rule has three parts: the file, the kind of access, and a name for searching.",answer:{cmds:['echo "-w /etc/shadow -p wa -k accounts" | sudo tee /etc/audit/rules.d/harbour.rules',"sudo augenrules --load"]},titleHtml:"Record every change of <code>/etc/shadow</code>, with the key <code>accounts</code>. Load the rule",detailHtml:"<code>/etc/audit/rules.d/harbour.rules</code>"},{id:"caught",title:"Try it: create a user called `probe`. Then search for the event in the audit log",type:"simulated_state",condition:"account(probe) && ausearch == accounts",see:{t:"Who changed that? auditd",id:"s-who-changed-that-auditd"},near:[{k:"if",cond:"account(probe) && !audit(/etc/shadow)",html:"The user is there, but the rule was not loaded in time. Finish the step before this one, then change something again."}],hints:["<code>sudo useradd probe</code> changes /etc/shadow.","Search by the key: <code>ausearch -k</code>. The option <code>-i</code> turns numbers into names.","<code>sudo useradd probe</code>, then <code>sudo ausearch -k accounts -i</code>. Look for <code>auid=learner</code>: it was you."],learnHtml:"An alarm that you never tested is no alarm. So do something that should be recorded, and look for it. In the result, <strong>auid</strong> is the person who logged in. It stays the same, even with <code>sudo</code>.",answer:{cmds:["sudo useradd probe","sudo ausearch -k accounts -i"]},titleHtml:"Try it: create a user called <code>probe</code>. Then search for the event in the audit log"},{id:"f2b",title:"Block addresses after 3 wrong passwords: switch on the `sshd` jail of fail2ban",detail:"`/etc/fail2ban/jail.local`",type:"simulated_state",condition:"has(/etc/fail2ban/jail.local, /\\[sshd\\][^\\[]*enabled\\s*=\\s*true/) && has(/etc/fail2ban/jail.local, /maxretry\\s*=\\s*3\\b/) && active(fail2ban) && enabled(fail2ban)",see:{t:"Block those who guess: fail2ban",id:"s-block-those-who-guess-fail2ban"},near:[{k:"if",cond:"has(/etc/fail2ban/jail.local, /enabled\\s*=\\s*true/) && !active(fail2ban)",html:"The settings are ready. Now <code>sudo systemctl enable --now fail2ban</code>."},{k:"if",cond:"active(fail2ban) && !enabled(fail2ban)",html:"It runs now, but not after the next boot. <code>sudo systemctl enable fail2ban</code>."},{k:"if",cond:"active(fail2ban) && !has(/etc/fail2ban/jail.local, /\\[sshd\\]/)",html:"It runs, but no jail is active. Write <code>[sshd]</code> and <code>enabled = true</code> into <code>/etc/fail2ban/jail.local</code>, and restart it."}],hints:["Your settings go into a new file, <code>/etc/fail2ban/jail.local</code>. The lesson shows an example.","You need <code>[sshd]</code>, <code>enabled = true</code> and <code>maxretry = 3</code>. Then start the service, also for every boot.","Write the file with <code>sudo nano /etc/fail2ban/jail.local</code>, then <code>sudo systemctl enable --now fail2ban</code>."],learnHtml:"At this moment, somebody tries one password after the other. <strong>fail2ban</strong> reads the log, counts, and blocks the address in the firewall. It is installed, but nobody switched it on.",answer:{cmds:["printf '[sshd]\\nenabled = true\\nmaxretry = 3\\nbantime = 1h\\n' | sudo tee /etc/fail2ban/jail.local","sudo systemctl enable --now fail2ban"]},titleHtml:"Block addresses after 3 wrong passwords: switch on the <code>sshd</code> jail of fail2ban",detailHtml:"<code>/etc/fail2ban/jail.local</code>"},{id:"unban",title:"Two addresses are blocked at once. One of them is Paige, who only mistyped. Let her in again",type:"simulated_state",condition:"unbanip == 10.20.4.31",see:{t:"Block those who guess: fail2ban",id:"s-block-those-who-guess-fail2ban"},near:[{k:"if",cond:"unbanip == 203.0.113.77",html:"Oh no, that is the attacker! Block it again with <code>banip</code>, and let 10.20.4.31 in."}],hints:["<code>sudo fail2ban-client status sshd</code> shows the list.","The other one tried root, admin and oracle. Which address is from the office?","<code>sudo fail2ban-client set sshd unbanip 10.20.4.31</code>"],learnHtml:"A machine cannot see the difference between an attacker and a tired colleague. So look at who was blocked. Addresses that begin with 10.20.4 are inside your own company.",answer:{cmds:["sudo fail2ban-client set sshd unbanip 10.20.4.31"]},titleHtml:"Two addresses are blocked at once. One of them is Paige, who only mistyped. Let her in again"},{id:"final",title:"Run the audit again, and reach at least 85 points",type:"simulated_state",condition:"lynis >= 85",see:{t:"What hardening means",id:"s-what-hardening-means"},near:[{k:"if",cond:"lynis < 85",html:"Not yet 85. The list of warnings shows what is still open."}],hints:["It is the same command as in the first task.","<code>sudo lynis audit system</code>. Each warning costs 6 points.","With everything done, you reach 94 points. Below 85, look at the list of warnings, and go back to that task."],learnHtml:"Measure again, with the same tool as at the beginning. If warnings are left, the list tells you where to look.",answer:{cmds:["sudo lynis audit system"]},titleHtml:"Run the audit again, and reach at least 85 points"}],flags:[],quiz:[{id:"q1",prompt:"What is the most effective way to protect a service that nobody uses?",options:["Switch it off, or remove it","Hide its port","Update it weekly","A strong password"],correct:0,explanation:"What does not run cannot be attacked. This idea is called reducing the attack surface.",promptHtml:"What is the most effective way to protect a service that nobody uses?",optionsHtml:["Switch it off, or remove it","Hide its port","Update it weekly","A strong password"],explHtml:"What does not run cannot be attacked. This idea is called reducing the attack surface."},{id:"q2",prompt:"What does the SUID bit do?",options:["It makes the program faster","It hides the file","It encrypts the file","The program runs with the rights of its owner, no matter who starts it"],correct:3,explanation:"If the owner is root and the program has a mistake, every user can become root.",promptHtml:"What does the SUID bit do?",optionsHtml:["It makes the program faster","It hides the file","It encrypts the file","The program runs with the rights of its owner, no matter who starts it"],explHtml:"If the owner is root and the program has a mistake, every user can become root."},{id:"q3",prompt:"What is the difference between disable and mask?",options:["mask deletes the program","There is none","disable needs a restart","disable only removes it from the boot. mask makes it impossible to start, even by another service"],correct:3,explanation:"A masked unit is a link to /dev/null.",promptHtml:"What is the difference between disable and mask?",optionsHtml:["mask deletes the program","There is none","disable needs a restart","disable only removes it from the boot. mask makes it impossible to start, even by another service"],explHtml:"A masked unit is a link to /dev/null."},{id:"q4",prompt:"Your server has 100 points. Is it safe now?",options:["No, points are useless","Yes, until the next update","No. The score shows that known mistakes are gone, not that no one can get in","Yes, for ever"],correct:2,explanation:"A checklist is a good beginning. Updates, monitoring, backups and people who think are still needed.",promptHtml:"Your server has 100 points. Is it safe now?",optionsHtml:["No, points are useless","Yes, until the next update","No. The score shows that known mistakes are gone, not that no one can get in","Yes, for ever"],explHtml:"A checklist is a good beginning. Updates, monitoring, backups and people who think are still needed."}],groups:[{title:"Measure first",checks:["score"]},{title:"Close what nobody needs",checks:["clear","telnet","cups"]},{title:"Take away rights",checks:["suid","nosuid","ww","fixww"]},{title:"The front door",checks:["ssh","banner","pw"]},{title:"Watch and block",checks:["audit","caught","f2b","unban","final"]}],walk:`<ol>
<li><code>sudo lynis audit system</code>: 40</li>
<li><code>sudo ss -tlnp</code>: telnetd on port 23</li>
<li><code>sudo systemctl disable --now telnetd</code></li>
<li><code>sudo systemctl mask --now cups</code></li>
<li><code>find / -perm -4000 -type f 2&gt;/dev/null</code>: /usr/local/bin/disk-helper</li>
<li><code>sudo chmod u-s /usr/local/bin/disk-helper</code></li>
<li><code>find /etc /opt /usr/local -type f -perm -o+w</code>: /opt/harbour/deploy.sh</li>
<li><code>sudo chmod 755 /opt/harbour/deploy.sh</code></li>
<li>In a new file <code>/etc/ssh/sshd_config.d/10-harbour.conf</code>: <code>PermitRootLogin no</code> and <code>Banner /etc/issue.net</code>. Then <code>sudo sshd -t</code> and <code>sudo systemctl reload ssh</code></li>
<li><code>echo &quot;Authorised use only. All activity is recorded.&quot; | sudo tee /etc/issue.net</code></li>
<li>In <code>/etc/security/pwquality.conf</code>: <code>minlen = 14</code></li>
<li><code>echo &quot;-w /etc/shadow -p wa -k accounts&quot; | sudo tee /etc/audit/rules.d/harbour.rules</code>, <code>sudo augenrules --load</code></li>
<li><code>sudo useradd probe</code>, <code>sudo ausearch -k accounts -i</code></li>
<li><code>/etc/fail2ban/jail.local</code> as shown above, then <code>sudo systemctl enable --now fail2ban</code></li>
<li><code>sudo fail2ban-client status sshd</code>, <code>sudo fail2ban-client set sshd unbanip 10.20.4.31</code></li>
<li><code>sudo lynis audit system</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to measure how safe a server is</li>
<li>How to find services, programs and files that are a risk</li>
<li>How to record who changes important files</li>
<li>How to block people who guess passwords</li>
</ul>
<h2 id="s-what-hardening-means">What hardening means</h2>
<p>A fresh server wants to be useful to everybody. <strong>Hardening</strong> means taking away everything that <em>this</em> server does not need. Every service, every right and every account that is gone is one thing less to attack. Together they are called the <strong>attack surface</strong>.</p>
<p>Work in this order: measure, change one thing, test it, measure again. And write down what you changed, because somebody will ask.</p>
<p>Nobody has to invent the rules. The <strong>CIS Benchmarks</strong> are long checklists for every system, and tools like <strong>lynis</strong> check them for you. <code>sudo lynis audit system</code> only looks, it changes nothing.</p>
<h2 id="s-services-that-nobody-needs">Services that nobody needs</h2>
<p><code>sudo ss -tlnp</code> shows what listens. For every line, ask: who needs this? If nobody knows, find out, then switch it off.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo systemctl disable --now NAME</code></td>
<td>Stop it, and do not start it at boot</td>
</tr>
<tr>
<td><code>sudo systemctl mask --now NAME</code></td>
<td>Nothing can start it any more</td>
</tr>
<tr>
<td><code>sudo apt purge NAME</code></td>
<td>Remove the program as well</td>
</tr>
</tbody></table></div>
<p>Some old services are always a mistake, because they send everything unencrypted: <strong>telnet</strong> (port 23), <strong>ftp</strong> (21), <strong>rsh</strong> (514). SSH replaces them all.</p>
<h2 id="s-programs-with-too-many-rights">Programs with too many rights</h2>
<p>A program with the <strong>SUID bit</strong> runs with the rights of its owner. <code>passwd</code> needs that, because it has to change a file of root. An unknown one is a gift for an attacker.</p>
<pre><code>find / -perm -4000 -type f 2&gt;/dev/null
</code></pre>
<p>Everything in <code>/usr/bin</code> and <code>/usr/lib</code> came with the system. Look closely at <code>/usr/local</code>, <code>/opt</code>, <code>/tmp</code> and home folders. <code>sudo chmod u-s FILE</code> takes the bit away.</p>
<h2 id="s-files-that-everybody-can-change">Files that everybody can change</h2>
<pre><code>find /etc /opt /usr/local -type f -perm -o+w
</code></pre>
<p>If root runs a script that everybody can write to, then everybody is root: write one line into it, and wait. Such a file should have the mode 755 or stricter.</p>
<h2 id="s-the-login">The login</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting in sshd_config</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td><code>PermitRootLogin no</code></td>
<td>Everybody knows the name root. And with sudo, you see who did what</td>
</tr>
<tr>
<td><code>PasswordAuthentication no</code></td>
<td>Keys cannot be guessed. First check that all keys work</td>
</tr>
<tr>
<td><code>MaxAuthTries 3</code></td>
<td>Fewer attempts for each connection</td>
</tr>
<tr>
<td><code>Banner /etc/issue.net</code></td>
<td>A legal notice before the login</td>
</tr>
</tbody></table></div>
<p>The banner does not stop an attacker. But in court, nobody can say &quot;I did not know that I was not allowed&quot;. It should not name the system or its version.</p>
<p><strong>Passwords</strong>: length helps more than special characters. <code>minlen</code> in <code>/etc/security/pwquality.conf</code> sets the minimum for new ones.</p>
<h2 id="s-who-changed-that-auditd">Who changed that? auditd</h2>
<p><strong>auditd</strong> works inside the kernel. It records who touched a file, with which program, and when. A rule looks like this:</p>
<pre><code>-w /etc/shadow -p wa -k accounts
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>-w /etc/shadow</code></td>
<td>Watch this file or folder</td>
</tr>
<tr>
<td><code>-p wa</code></td>
<td>Writing, and changes of the attributes. <code>r</code> is reading, <code>x</code> is running</td>
</tr>
<tr>
<td><code>-k accounts</code></td>
<td>A name, so that you find it again</td>
</tr>
</tbody></table></div>
<p>Rules live in <code>/etc/audit/rules.d/</code>, in files that end in <code>.rules</code>. <code>sudo augenrules --load</code> loads them, <code>sudo auditctl -l</code> lists them, and <code>sudo ausearch -k accounts -i</code> searches. The field <strong>auid</strong> is the best one: it is the user who logged in, even after <code>sudo</code>.</p>
<h2 id="s-block-those-who-guess-fail2ban">Block those who guess: fail2ban</h2>
<p><strong>fail2ban</strong> reads the logs. If an address fails too often, it adds a firewall rule against it for a while. Never change <code>jail.conf</code>. Write your settings into <code>/etc/fail2ban/jail.local</code>:</p>
<pre><code>[sshd]
enabled  = true
maxretry = 3
bantime  = 1h
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo fail2ban-client status</code></td>
<td>Which jails are active?</td>
</tr>
<tr>
<td><code>sudo fail2ban-client status sshd</code></td>
<td>Who is blocked?</td>
</tr>
<tr>
<td><code>sudo fail2ban-client set sshd unbanip ADDRESS</code></td>
<td>Let somebody in again</td>
</tr>
</tbody></table></div>
<h2 id="s-even-more">Even more</h2>
<ul>
<li>Mount <code>/tmp</code> with <code>noexec,nosuid</code></li>
<li>Install security updates by themselves, with <code>unattended-upgrades</code></li>
<li>Keep AppArmor switched on: <code>sudo aa-status</code>. It is a second lock around each program</li>
<li>Lock services in: <code>NoNewPrivileges=yes</code>, <code>ProtectSystem=strict</code> in the unit file</li>
<li>Send the logs to another server, so that an attacker cannot delete them</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/123/final" target="_blank" rel="noopener noreferrer">NIST SP 800-123, Guide to General Server Security</a></li>
<li><a href="https://www.cisecurity.org/cis-benchmarks" target="_blank" rel="noopener noreferrer">CIS Benchmarks</a></li>
<li><a href="https://cisofy.com/lynis/" target="_blank" rel="noopener noreferrer">Lynis</a></li>
</ul>
`,module:"03-linux-administration",rabbits:[{id:"hunter2",title:"All I see is stars",story:"The most famous chat joke of the old internet: someone claims that the chat turns every password into stars, and types his own to prove it. It worked, he says, I see only stars. Everybody else saw hunter2.",clue:"There is a password that looks like ******* to everybody else. Type it, it ends with a 2.",when:"tried(/hunter2/i)",link:["The whole joke, explained","https://knowyourmeme.com/memes/hunter2"],clueHtml:"There is a password that looks like ******* to everybody else. Type it, it ends with a 2."},{id:"fishtank",title:"Hacked by an aquarium",story:"A casino had good security, and a smart thermometer in the fish tank of the lobby. Attackers came in through the thermometer, found the list of rich guests, and carried it out the same way. Everything with a cable needs hardening.",clue:"Somebody left a note about the fish in your home folder.",when:"read(/home/learner/aquarium.txt)",link:["The fish tank that leaked","https://www.washingtonpost.com/news/innovations/wp/2017/07/21/how-a-fish-tank-helped-hack-a-casino/"],clueHtml:"Somebody left a note about the fish in your home folder."},{id:"mirai",title:"Sixty passwords against the internet",story:"In 2016, the Mirai worm knocked at telnet ports all over the world, and tried about 60 default passwords, like admin and 1234. It caught hundreds of thousands of cameras and routers. Together they knocked Twitter, Netflix and Reddit offline.",clue:"Try to log in with the old service on port 23.",when:"tried(/^(telnet|nc)\\b/)",link:["The Mirai story","https://en.wikipedia.org/wiki/Mirai_(malware)"],clueHtml:"Try to log in with the old service on port 23."}]},{schema_version:1,id:"12-backups",title:"Backups that really work",summary:"A contract has disappeared, and only the backup can help. Bring it back, then build a backup with history, encryption and a copy outside the house.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["linux","backup","rsync","tar","gpg","restore"],objectives:["Make an archive and prove that it is complete","Bring back a file from an older version","Keep many versions in little space","Automate a backup","Encrypt a copy and send it away"],standards:{mitre_attack:["T1490","T1485","T1486"],nist:["SP 800-34r1","SP 800-209"],cis:["Control 11"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0},apps:["terminal","planner","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"Ticket 2360: a contract is missing",body:"From Paige: the contract of the east terminal is not in /srv/share/contracts any more. The lawyers need it today! We do have backups in /srv/archive, don't we?",icon:"report"},disks:[{name:"vdc",size:"50G",kb:52428800,parts:[{name:"vdc1",size:"50G",kb:52427776,fs:"ext4",label:"archive",uuid:"7be41c90-5d2f-4e0a-9c37-1a6f80d2e4b1",used:184320}]}],mounts:{vdc1:"/srv/archive"},remotes:{vault:{ip:"10.20.4.60",files:[{path:"/backup/files01",dir:!0,owner:"learner"},{path:"/backup/README",owner:"root",content:`This server stands in another building.
It accepts new files. It has no connection to the internet.
`,age:100}]}},files:[{path:"/srv/share/contracts/terminal-east.txt",owner:"paige",group:"analysts",content:`CONTRACT, TERMINAL EAST
Between Harbourline Logistics and the port authority
Berths 4 to 9, from 2026-01-01 to 2031-12-31
Signed: P. Riley
`,age:300},{path:"/srv/share/contracts/terminal-north.txt",owner:"paige",group:"analysts",content:`CONTRACT, TERMINAL NORTH
Berths 1 to 3, from 2024-01-01 to 2028-12-31
Signed: P. Riley
`,age:600},{path:"/usr/local/sbin/backup.sh",owner:"root",mode:"644",content:`#!/bin/bash
# Nightly backup of files01. Started by ops, never finished.
today=$(date +%F)
last=$(ls -d /srv/archive/daily/* | tail -1)

# TODO: copy /srv/share/ to /srv/archive/daily/$today, and link unchanged files to $last

logger -t backup "backup $today finished"
`,age:30}],copies:[{from:"/srv/share",to:["/srv/archive/daily/2026-11-09","/srv/archive/daily/2026-11-10","/srv/archive/daily/2026-11-11","/srv/archive/daily/2026-11-12","/srv/archive/daily/2026-11-13","/srv/archive/daily/2026-11-14","/srv/archive/daily/2026-11-15","/srv/archive/daily/2026-11-16","/srv/archive/daily/2026-11-17"]}],removed:["/srv/share/contracts/terminal-east.txt","/srv/archive/daily/2026-11-15/contracts/terminal-east.txt","/srv/archive/daily/2026-11-16/contracts/terminal-east.txt","/srv/archive/daily/2026-11-17/contracts/terminal-east.txt"]},checks:[{id:"when",title:"The archive has a folder for every day. Which is the newest one that still has the contract of the east terminal?",type:"answer_submitted",prompt:"2026-11-...",accept:["2026-11-14","14","/srv/archive/daily/2026-11-14","2026-11-14/"],see:{t:"A copy, a mirror and a history",id:"s-a-copy-a-mirror-and-a-history"},near:[{k:"ans",v:"2026-11-15",html:"Somebody deleted it before that backup ran. Go one day back."},{k:"ans",v:"2026-11-17",html:"Yesterday&#39;s backup does not have it any more. Go back in time."}],hints:["A star can stand for the name of any folder: <code>/srv/archive/daily/*/contracts</code>.","<code>ls /srv/archive/daily/*/contracts/terminal-east.txt</code> shows every day that has the file.","The last one in the list is <strong>2026-11-14</strong>."],learnHtml:"Nobody noticed when the file disappeared, so yesterday&#39;s backup does not have it either. That is why one copy is not enough. Here you have a folder for every day, and can look back in time.",answer:{v:"2026-11-14"},titleHtml:"The archive has a folder for every day. Which is the newest one that still has the contract of the east terminal?"},{id:"back",title:"Bring it back to `/srv/share/contracts`. It must still belong to paige",type:"simulated_state",condition:"has(/srv/share/contracts/terminal-east.txt, /Berths 4 to 9/) && owner(/srv/share/contracts/terminal-east.txt, paige)",see:{t:"A copy, a mirror and a history",id:"s-a-copy-a-mirror-and-a-history"},near:[{k:"if",cond:"exists(/srv/share/contracts/terminal-east.txt) && !owner(/srv/share/contracts/terminal-east.txt, paige)",html:"The file is back, but it does not belong to paige. Use <code>sudo cp -a</code>, or repair it with <code>sudo chown paige:analysts</code>."}],hints:["The option is <code>-a</code>, for &quot;archive&quot;.","From the folder of the 14th to <code>/srv/share/contracts/</code>. You need root rights to keep the owner.","<code>sudo cp -a /srv/archive/daily/2026-11-14/contracts/terminal-east.txt /srv/share/contracts/</code>"],learnHtml:"Now copy it back. A normal copy made with <code>sudo</code> would belong to root, and Paige could not change her own contract. One option of <code>cp</code> keeps the owner, the permissions and the time.",answer:{cmds:["sudo cp -a /srv/archive/daily/2026-11-14/contracts/terminal-east.txt /srv/share/contracts/"]},titleHtml:"Bring it back to <code>/srv/share/contracts</code>. It must still belong to paige"},{id:"links",title:"Nine full copies need hardly more space than one. Look at `ls -l` of one `shipments.csv` in the archive: how many names does the file have?",type:"answer_submitted",prompt:"Number",accept:["9","nine"],see:{t:"Many versions, little space",id:"s-many-versions-little-space"},near:[{k:"ans",v:"1",html:"Look at a file inside <code>/srv/archive/daily</code>, not in <code>/srv/share</code>."}],hints:["<code>ls -l /srv/archive/daily/2026-11-17/shipments.csv</code>","It is the small number directly after the permissions.","There are <strong>9</strong> names, one for each day."],learnHtml:"Every folder looks like a full copy. But a file that did not change is stored only once, and has several <strong>names</strong>. These are hard links. <code>ls -l</code> shows the number of names between the permissions and the owner.",answer:{v:"9"},titleHtml:"Nine full copies need hardly more space than one. Look at <code>ls -l</code> of one <code>shipments.csv</code> in the archive: how many names does the file have?"},{id:"snap",title:"Make the folder for today, `/srv/archive/daily/2026-11-18`. Link everything that did not change since yesterday",type:"simulated_state",condition:"exists(/srv/archive/daily/2026-11-18/shipments.csv) && exists(/srv/archive/daily/2026-11-18/contracts/terminal-east.txt) && rsync-linked",see:{t:"Many versions, little space",id:"s-many-versions-little-space"},near:[{k:"if",cond:"exists(/srv/archive/daily/2026-11-18/share)",html:"The slash after <code>/srv/share/</code> was missing, so there is a folder too many. Delete today&#39;s folder, and try again with the slash."},{k:"if",cond:"exists(/srv/archive/daily/2026-11-18/shipments.csv) && !rsync-linked",html:"A full copy, without links. Delete today&#39;s folder with <code>sudo rm -r</code>, and use <code>--link-dest</code>."}],hints:["The parts are: <code>sudo rsync -a</code>, the option with yesterday&#39;s folder, the source, and the new folder.","<code>--link-dest=/srv/archive/daily/2026-11-17</code>, from <code>/srv/share/</code>, to <code>/srv/archive/daily/2026-11-18</code>.","<code>sudo rsync -a --link-dest=/srv/archive/daily/2026-11-17 /srv/share/ /srv/archive/daily/2026-11-18</code>"],learnHtml:"<strong>rsync</strong> can compare with an older folder while it copies. What is the same becomes a link, and what is new is copied. The option is <code>--link-dest</code>, and it needs the folder of yesterday. Mind the slash at the end of <code>/srv/share/</code>.",answer:{cmds:["sudo rsync -a --link-dest=/srv/archive/daily/2026-11-17 /srv/share/ /srv/archive/daily/2026-11-18"]},titleHtml:"Make the folder for today, <code>/srv/archive/daily/2026-11-18</code>. Link everything that did not change since yesterday"},{id:"keep",title:"Keep only the newest 7 folders, and delete the older ones",type:"simulated_state",condition:"gone(/srv/archive/daily/2026-11-09) && gone(/srv/archive/daily/2026-11-10) && gone(/srv/archive/daily/2026-11-11) && exists(/srv/archive/daily/2026-11-12) && exists(/srv/archive/daily/2026-11-17) && exists(/srv/archive/daily/2026-11-18)",see:{t:"How long to keep it?",id:"s-how-long-to-keep-it"},near:[{k:"if",cond:"gone(/srv/archive/daily/2026-11-17)",html:"You deleted the newest ones! On a real server, this would hurt. Use &quot;Reset&quot;, and look at the list first."},{k:"if",cond:"gone(/srv/archive/daily/2026-11-12) && exists(/srv/archive/daily/2026-11-17)",html:"That was one too many. The 7 newest are the 12th to the 18th. Use &quot;Reset&quot; and try again."}],hints:["First only look: <code>ls -d /srv/archive/daily/* | head -n -7</code>.","The three oldest should be in the list. Now give it to <code>xargs</code>, with <code>rm -r</code>, as root.","<code>ls -d /srv/archive/daily/* | head -n -7 | sudo xargs rm -r</code>"],learnHtml:"Old folders can go. The data stays as long as one name is left. The names of the folders are dates, so <code>ls</code> already sorts them. <code>head -n -7</code> means: everything except the last 7 lines. Always look at such a list before you delete.",answer:{cmds:["ls -d /srv/archive/daily/* | head -n -7 | sudo xargs rm -r"]},titleHtml:"Keep only the newest 7 folders, and delete the older ones"},{id:"script",title:"Finish the script `/usr/local/sbin/backup.sh`, make it executable, and run it once as root",type:"simulated_state",condition:'has(/usr/local/sbin/backup.sh, /^\\s*rsync .*--link-dest.*\\/srv\\/share\\/?"? .*\\/srv\\/archive\\/daily\\/"?\\$\\{?today/m) && journal(/backup.*finished/) && perm(/usr/local/sbin/backup.sh, rwxr-xr-x)',see:{t:"Many versions, little space",id:"s-many-versions-little-space"},near:[{k:"if",cond:"has(/usr/local/sbin/backup.sh, /^\\s*rsync .*--link-dest/m) && !perm(/usr/local/sbin/backup.sh, rwxr-xr-x)",html:"The line is there. Now make the file executable: <code>sudo chmod 755 /usr/local/sbin/backup.sh</code>."},{k:"if",cond:"has(/usr/local/sbin/backup.sh, /^\\s*rsync .*--link-dest/m) && perm(/usr/local/sbin/backup.sh, rwxr-xr-x)",html:"Good. Now run it once as root, to see that it works."},{k:"if",cond:"has(/usr/local/sbin/backup.sh, /^\\s*rsync (?!.*link-dest)/m)",html:"It would copy everything again, every night. Add <code>--link-dest=&quot;$last&quot;</code>."}],hints:["Open it with <code>sudo nano /usr/local/sbin/backup.sh</code>, and write the rsync line under the TODO.","<code>rsync -a --link-dest=&quot;$last&quot; /srv/share/ &quot;/srv/archive/daily/$today&quot;</code>. Inside the script, you need no <code>sudo</code>.","After saving: <code>sudo chmod 755 /usr/local/sbin/backup.sh</code>, then <code>sudo /usr/local/sbin/backup.sh</code>. It writes a line into the journal."],learnHtml:"A backup that somebody has to remember will be forgotten. Ops began a script, but the most important line is missing. The variables <code>$today</code> and <code>$last</code> are ready to use. It must do the same as your command before.",answer:{cmds:[`sudo sed -i '/^# TODO/a rsync -a --link-dest="$last" /srv/share/ "/srv/archive/daily/$today"' /usr/local/sbin/backup.sh`,"sudo chmod 755 /usr/local/sbin/backup.sh","sudo /usr/local/sbin/backup.sh"]},titleHtml:"Finish the script <code>/usr/local/sbin/backup.sh</code>, make it executable, and run it once as root"},{id:"cron",title:"Let it run every night at 01:15, as root",type:"simulated_state",condition:"crontab(root, /^15 0?1 \\* \\* \\* .*\\/usr\\/local\\/sbin\\/backup\\.sh/m) || has(/etc/cron.d/backup, /^15 0?1 \\* \\* \\* root .*\\/usr\\/local\\/sbin\\/backup\\.sh/m)",see:{t:"Many versions, little space",id:"s-many-versions-little-space"},near:[{k:"if",cond:"crontab(learner, /backup\\.sh/)",html:"That is your own table, and you may not read everything. Use <code>sudo crontab -e</code>."},{k:"if",cond:"crontab(root, /^1 15 .*backup/m)",html:"That is 15:01, in the afternoon. The minute comes first."}],hints:["<code>sudo crontab -e</code> opens the table of root.","First the minute, then the hour: <code>15 1</code>. Then three stars, then the path of the script.","<code>15 1 * * * /usr/local/sbin/backup.sh</code>"],learnHtml:"The night is a good time: nobody changes files, and the server has nothing to do. You know cron from the lab about schedules. The table of root starts programs with root rights.",answer:{cmds:['(sudo crontab -l 2>/dev/null; echo "15 1 * * * /usr/local/sbin/backup.sh") | sudo crontab -']},titleHtml:"Let it run every night at 01:15, as root"},{id:"pack",title:"For the copy outside: pack `/srv/share` into one file, `/srv/archive/share-2026-11-18.tar.gz`",type:"simulated_state",condition:"exists(/srv/archive/share-2026-11-18.tar.gz)",see:{t:"One file for the journey: tar",id:"s-one-file-for-the-journey-tar"},near:[{k:"cmd",re:"^tar -?c",fl:"",html:"The archive folder belongs to root. You need <code>sudo</code>."}],hints:["You need the letters c for create, z for gzip, and f for the file name.","The name of the new file comes directly after <code>-czf</code>. The things to pack come last.","<code>sudo tar -czf /srv/archive/share-2026-11-18.tar.gz -C /srv share</code>"],learnHtml:"For a journey, one file is easier than thousands. <code>tar</code> packs a folder. The option <code>-C /srv</code> means &quot;go to /srv first&quot;, so the names inside begin with <code>share</code>, and not with the whole path. As root, tar can read everything.",answer:{cmds:["sudo tar -czf /srv/archive/share-2026-11-18.tar.gz -C /srv share"]},titleHtml:"For the copy outside: pack <code>/srv/share</code> into one file, <code>/srv/archive/share-2026-11-18.tar.gz</code>"},{id:"list",title:"Look into the archive, without unpacking it",type:"simulated_state",condition:"typed(/^(sudo )?tar (-?\\w*t\\w*|--list)\\b.*share-2026-11-18/)",see:{t:"One file for the journey: tar",id:"s-one-file-for-the-journey-tar"},near:[],hints:["One letter changes: instead of c for create, use t for list.","<code>tar -tzf</code> and the path of the file.","<code>tar -tzf /srv/archive/share-2026-11-18.tar.gz</code>"],learnHtml:"Always look into an archive. Is everything there? Do the names begin where you expect them? You do not have to unpack it for that.",answer:{cmds:["tar -tzf /srv/archive/share-2026-11-18.tar.gz"]},titleHtml:"Look into the archive, without unpacking it"},{id:"sum",title:"Write its SHA-256 fingerprint into `/srv/archive/SHA256SUMS`, and check it",type:"simulated_state",condition:"has(/srv/archive/SHA256SUMS, /^[0-9a-f]{64}\\s+\\*?\\S*share-2026-11-18\\.tar\\.gz/m) && typed(/sha256sum .*(-c|--check)/)",see:{t:"Is it still the same file?",id:"s-is-it-still-the-same-file"},near:[{k:"if",cond:"has(/srv/archive/SHA256SUMS, /share-2026/)",html:"The fingerprint is saved. Now check it: <code>sha256sum -c /srv/archive/SHA256SUMS</code>."},{k:"cmd",re:"^sha256sum .*> *\\/srv\\/archive",fl:"",html:"The arrow is done by your own shell, without root rights. Use <code>| sudo tee</code>."}],hints:["<code>sha256sum FILE</code> prints the fingerprint. It has to go into <code>/srv/archive/SHA256SUMS</code>, where only root may write.","Use <code>| sudo tee /srv/archive/SHA256SUMS</code>. For checking, the option is <code>-c</code>.","<code>sha256sum /srv/archive/share-2026-11-18.tar.gz | sudo tee /srv/archive/SHA256SUMS</code>, then <code>sha256sum -c /srv/archive/SHA256SUMS</code>."],learnHtml:"A copy can break on the way, or slowly on an old disk. A fingerprint shows it. You save it now, and can check it at any time later.",answer:{cmds:["sha256sum /srv/archive/share-2026-11-18.tar.gz | sudo tee /srv/archive/SHA256SUMS","sha256sum -c /srv/archive/SHA256SUMS"]},titleHtml:"Write its SHA-256 fingerprint into <code>/srv/archive/SHA256SUMS</code>, and check it"},{id:"test",title:"Unpack it into `/tmp/restore`, and compare the result with `/srv/share`",type:"simulated_state",condition:"(exists(/tmp/restore/share/shipments.csv) || exists(/tmp/restore/srv/share/shipments.csv)) && typed(/^(sudo )?diff .*-\\w*r\\w* .*\\/tmp\\/restore|^(sudo )?diff .*\\/tmp\\/restore.* -\\w*r/)",see:{t:"Test, test, test",id:"s-test-test-test"},near:[{k:"if",cond:"exists(/tmp/restore/share/shipments.csv)",html:"It is unpacked. Now compare: <code>sudo diff -r /srv/share /tmp/restore/share</code>."},{k:"if",cond:"exists(/tmp/restore/srv/share/shipments.csv)",html:"It is unpacked. The names inside begin with srv, so compare with <code>/tmp/restore/srv/share</code>."}],hints:["First <code>mkdir /tmp/restore</code>. Then <code>tar</code> with x for extract, and <code>-C</code> for the target folder.","<code>sudo tar -xzf /srv/archive/share-2026-11-18.tar.gz -C /tmp/restore</code>. Then compare two folders with <code>sudo diff -r</code>.","The last command is <code>sudo diff -r /srv/share /tmp/restore/share</code>. No output is the best answer."],learnHtml:"Now the most important step, the one that most people skip. Unpack everything into an empty folder, and let <code>diff -r</code> compare each file with the original. If diff says nothing, everything is the same.",answer:{cmds:["mkdir -p /tmp/restore","sudo tar -xzf /srv/archive/share-2026-11-18.tar.gz -C /tmp/restore","sudo diff -r /srv/share /tmp/restore/share"]},titleHtml:"Unpack it into <code>/tmp/restore</code>, and compare the result with <code>/srv/share</code>"},{id:"gpg",title:"Encrypt the archive with a passphrase, into your home folder",detail:"`~/share-2026-11-18.tar.gz.gpg`",type:"simulated_state",condition:"exists(/home/learner/share-2026-11-18.tar.gz.gpg) && gpg",see:{t:"Encrypt before it leaves",id:"s-encrypt-before-it-leaves"},near:[{k:"cmd",re:"^gpg -c \\/srv",fl:"",html:"gpg wants to write next to the original, where you may not write. Use <code>-o ~/share-2026-11-18.tar.gz.gpg</code>."},{k:"if",cond:"exists(/srv/archive/share-2026-11-18.tar.gz.gpg)",html:"It is encrypted, but in the archive folder. For the next step, you need it in your home folder: use <code>-o</code>."}],hints:["<code>gpg</code> with <code>-o</code> and the new name, then <code>-c</code> and the file to encrypt.","You are asked for a passphrase two times. Choose one that you can type again in a minute.","<code>gpg -o ~/share-2026-11-18.tar.gz.gpg -c /srv/archive/share-2026-11-18.tar.gz</code>"],learnHtml:"This file contains all contracts and customers. If somebody steals it on the way, it must be useless. <code>gpg -c</code> encrypts with a passphrase. The option <code>-o</code> says where the result goes.",answer:{cmds:["gpg -o ~/share-2026-11-18.tar.gz.gpg -c /srv/archive/share-2026-11-18.tar.gz"]},titleHtml:"Encrypt the archive with a passphrase, into your home folder",detailHtml:"<code>~/share-2026-11-18.tar.gz.gpg</code>"},{id:"away",title:"Send the encrypted file to the server `vault`, into `/backup/files01`",detail:"Your password there is `shellschool`.",type:"simulated_state",condition:"on(vault, exists(/backup/files01/share-2026-11-18.tar.gz.gpg))",see:{t:"Test, test, test",id:"s-test-test-test"},near:[{k:"if",cond:"on(vault, exists(/backup/files01/share-2026-11-18.tar.gz))",html:"Stop! That is the file without encryption. Send the one that ends in .gpg."}],hints:["<code>scp FILE SERVER:FOLDER</code>","The target is <code>vault:/backup/files01/</code>. The first time, you are asked whether you trust the server.","<code>scp ~/share-2026-11-18.tar.gz.gpg vault:/backup/files01/</code>"],learnHtml:"The server <code>vault</code> stands in another building. If this one burns down, the copy there survives. You know <code>scp</code> from the lab about SSH.",answer:{cmds:["scp ~/share-2026-11-18.tar.gz.gpg vault:/backup/files01/"]},titleHtml:"Send the encrypted file to the server <code>vault</code>, into <code>/backup/files01</code>",detailHtml:"Your password there is <code>shellschool</code>."},{id:"open",title:"Prove that you can still open it: decrypt it into `/tmp/test.tar.gz`. It must be the same as the original",type:"simulated_state",condition:"same(/tmp/test.tar.gz, /srv/archive/share-2026-11-18.tar.gz)",see:{t:"Encrypt before it leaves",id:"s-encrypt-before-it-leaves"},near:[],hints:["The letter for decrypting is d. <code>-o</code> says again where the result goes.","<code>gpg -o /tmp/test.tar.gz -d</code> and the encrypted file.","<code>gpg -o /tmp/test.tar.gz -d ~/share-2026-11-18.tar.gz.gpg</code>, with the same passphrase as before."],learnHtml:"An encrypted backup that nobody can open is lost data. So try it now, while you still remember the passphrase. Then write it on paper, and put it into a safe.",answer:{cmds:["gpg -o /tmp/test.tar.gz -d ~/share-2026-11-18.tar.gz.gpg"]},titleHtml:"Prove that you can still open it: decrypt it into <code>/tmp/test.tar.gz</code>. It must be the same as the original"}],flags:[],quiz:[{id:"q1",prompt:"What does the 3-2-1 rule mean?",options:["3 disks, 2 passwords, 1 key","3 years, 2 months, 1 day","3 copies, on 2 kinds of storage, 1 of them in another place","3 backups a day, 2 admins, 1 server"],correct:2,explanation:"Fire, theft and ransomware usually hit everything in one place.",promptHtml:"What does the 3-2-1 rule mean?",optionsHtml:["3 disks, 2 passwords, 1 key","3 years, 2 months, 1 day","3 copies, on 2 kinds of storage, 1 of them in another place","3 backups a day, 2 admins, 1 server"],explHtml:"Fire, theft and ransomware usually hit everything in one place."},{id:"q2",prompt:"Ransomware encrypts /srv/share at midnight. The backup runs at 01:15. What saves you?",options:["Nothing can","The older versions, as long as the attacker cannot reach them","A faster disk","The checksum"],correct:1,explanation:"Attackers look for backups first (T1490). Keep one copy offline, or on a server that accepts files but never deletes.",promptHtml:"Ransomware encrypts /srv/share at midnight. The backup runs at 01:15. What saves you?",optionsHtml:["Nothing can","The older versions, as long as the attacker cannot reach them","A faster disk","The checksum"],explHtml:"Attackers look for backups first (T1490). Keep one copy offline, or on a server that accepts files but never deletes."},{id:"q3",prompt:"You lose at most the work of one day. What is this called?",options:["RPO, the recovery point objective","RTO","RAID","RAM"],correct:0,explanation:"RPO: how much work may be lost? RTO: how long may the repair take?",promptHtml:"You lose at most the work of one day. What is this called?",optionsHtml:["RPO, the recovery point objective","RTO","RAID","RAM"],explHtml:"RPO: how much work may be lost? RTO: how long may the repair take?"},{id:"q4",prompt:"Is RAID a backup?",options:["Yes, if it is large","Yes, there are two disks","No. It protects against a broken disk, but a deleted file is deleted on both disks","Only on servers"],correct:2,explanation:"RAID keeps the server running. A backup brings back the past.",promptHtml:"Is RAID a backup?",optionsHtml:["Yes, if it is large","Yes, there are two disks","No. It protects against a broken disk, but a deleted file is deleted on both disks","Only on servers"],explHtml:"RAID keeps the server running. A backup brings back the past."}],groups:[{title:"Bring something back",checks:["when","back"]},{title:"Build a history",checks:["links","snap","keep"]},{title:"Let the computer do it",checks:["script","cron"]},{title:"One copy for outside",checks:["pack","list","sum","test","gpg","away","open"]}],walk:`<ol>
<li><code>ls /srv/archive/daily/*/contracts/terminal-east.txt</code>: the last one is 2026-11-14</li>
<li><code>sudo cp -a /srv/archive/daily/2026-11-14/contracts/terminal-east.txt /srv/share/contracts/</code></li>
<li><code>ls -l /srv/archive/daily/2026-11-17/shipments.csv</code>: 9</li>
<li>The rsync command from above</li>
<li><code>ls -d /srv/archive/daily/* | head -n -7 | sudo xargs rm -r</code></li>
<li>In the script: <code>rsync -a --link-dest=&quot;$last&quot; /srv/share/ &quot;/srv/archive/daily/$today&quot;</code>. Then <code>sudo chmod 755 /usr/local/sbin/backup.sh</code>, <code>sudo /usr/local/sbin/backup.sh</code></li>
<li><code>sudo crontab -e</code>: <code>15 1 * * * /usr/local/sbin/backup.sh</code></li>
<li><code>sudo tar -czf /srv/archive/share-2026-11-18.tar.gz -C /srv share</code></li>
<li><code>tar -tzf /srv/archive/share-2026-11-18.tar.gz</code></li>
<li><code>sha256sum /srv/archive/share-2026-11-18.tar.gz | sudo tee /srv/archive/SHA256SUMS</code>, <code>sha256sum -c /srv/archive/SHA256SUMS</code></li>
<li><code>mkdir /tmp/restore</code>, <code>sudo tar -xzf /srv/archive/share-2026-11-18.tar.gz -C /tmp/restore</code>, <code>sudo diff -r /srv/share /tmp/restore/share</code></li>
<li><code>gpg -o ~/share-2026-11-18.tar.gz.gpg -c /srv/archive/share-2026-11-18.tar.gz</code></li>
<li><code>scp ~/share-2026-11-18.tar.gz.gpg vault:/backup/files01/</code></li>
<li><code>gpg -o /tmp/test.tar.gz -d ~/share-2026-11-18.tar.gz.gpg</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to bring back a file from an older day</li>
<li>How to keep many versions without filling the disk</li>
<li>How to check that a backup is complete</li>
<li>How to encrypt a copy and store it in another place</li>
</ul>
<h2 id="s-two-questions-before-you-begin">Two questions before you begin</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Name</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>How much work may we lose?</td>
<td><strong>RPO</strong>, recovery point objective</td>
<td>One day: a backup every night</td>
</tr>
<tr>
<td>How long may the repair take?</td>
<td><strong>RTO</strong>, recovery time objective</td>
<td>Four hours</td>
</tr>
</tbody></table></div>
<p>The boss answers them, not the administrator. They decide what the backup has to look like, and what it may cost.</p>
<p>Also ask: what belongs in it? Data, of course. But also <code>/etc</code>, the list of packages, databases (with a proper export, not as open files), and the passphrase for the backup itself.</p>
<h2 id="s-a-copy-a-mirror-and-a-history">A copy, a mirror and a history</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>How</th>
<th>Protects against</th>
</tr>
</thead>
<tbody><tr>
<td>RAID</td>
<td>Two disks with the same content</td>
<td>A broken disk</td>
</tr>
<tr>
<td>Mirror</td>
<td><code>rsync -a --delete</code></td>
<td>A broken server</td>
</tr>
<tr>
<td>History</td>
<td>A folder for each day</td>
<td>Mistakes, ransomware, somebody notices only after a week</td>
</tr>
</tbody></table></div>
<p>You need the history. Most accidents are noticed late.</p>
<h2 id="s-many-versions-little-space">Many versions, little space</h2>
<p>Nine full copies would need nine times the space. Unless unchanged files are <strong>hard links</strong>: several names for the same data on the disk. Every folder looks complete, but only new files need space.</p>
<pre><code>sudo rsync -a --link-dest=/srv/archive/daily/2026-11-17 /srv/share/ /srv/archive/daily/2026-11-18
</code></pre>
<p>&quot;Copy the share into today&#39;s folder. If a file is the same as yesterday, make a link.&quot; The slash after <code>share/</code> means: the content, not the folder itself.</p>
<p><code>ls -l</code> shows the number of names in the second column. The data is deleted only when the last name is gone, so you can remove old folders at any time.</p>
<h2 id="s-how-long-to-keep-it">How long to keep it?</h2>
<p>A common plan: 7 days, 4 weeks, 12 months. To list all folders except the newest 7:</p>
<pre><code>ls -d /srv/archive/daily/* | head -n -7
</code></pre>
<p>The names are dates, written as year-month-day, so they sort themselves. <strong>Look at the list first.</strong> Only then give it to <code>sudo xargs rm -r</code>.</p>
<h2 id="s-one-file-for-the-journey-tar">One file for the journey: tar</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>tar -czf FILE.tar.gz -C /srv share</code></td>
<td><strong>c</strong>reate, with g<strong>z</strong>ip, into this <strong>f</strong>ile. <code>-C</code> goes into a folder first</td>
</tr>
<tr>
<td><code>tar -tzf FILE.tar.gz</code></td>
<td>Lis<strong>t</strong> the content</td>
</tr>
<tr>
<td><code>tar -xzf FILE.tar.gz -C /tmp/restore</code></td>
<td>E<strong>x</strong>tract into a folder</td>
</tr>
</tbody></table></div>
<p>As root, tar keeps owners and permissions.</p>
<h2 id="s-is-it-still-the-same-file">Is it still the same file?</h2>
<p><code>sha256sum FILE</code> calculates a fingerprint. If one bit changes, the fingerprint is completely different.</p>
<pre><code>sha256sum *.tar.gz &gt; SHA256SUMS
sha256sum -c SHA256SUMS
</code></pre>
<p>Checksums find broken disks and broken copies. Against an attacker, keep them in another place, or he will change both.</p>
<h2 id="s-encrypt-before-it-leaves">Encrypt before it leaves</h2>
<p>A backup contains everything: contracts, passwords, customers. Outside your building, it must be encrypted. <code>gpg -c FILE</code> asks for a passphrase, and writes <code>FILE.gpg</code>. <code>gpg -d</code> opens it again.</p>
<p>Without the passphrase, nobody can help you, not even you. So keep it in a safe, on paper, and tell two people.</p>
<h2 id="s-test-test-test">Test, test, test</h2>
<p>A backup that was never restored is only a hope. Once a month: take a file from it, or better, build the whole server again, and stop the time. Then you know your real RTO.</p>
<p>Attackers know this too. Ransomware groups delete backups first. So the last copy should be <strong>offline</strong> or <strong>immutable</strong>: a server that accepts new files, but never lets anyone change or delete them.</p>
<h2 id="s-tools-for-later">Tools for later</h2>
<p><code>restic</code> and <code>borg</code> do all of this in one program: history, encryption, checks, and every block is stored only once. Now you know what they do inside.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-34r1, Contingency Planning Guide</a></li>
<li><a href="https://www.cisa.gov/stopransomware/ransomware-guide" target="_blank" rel="noopener noreferrer">CISA: StopRansomware Guide</a></li>
</ul>
`,module:"03-linux-administration",rabbits:[{id:"moontapes",title:"The moon landing, erased",story:"The best recording of the first steps on the moon is gone. In the 1970s and 80s, NASA was short of magnetic tapes, so old ones were erased and used again. The original tapes of Apollo 11 were probably among them. Nobody had written on them: keep.",clue:"Make space by throwing away the oldest backups.",when:"gone(/srv/archive/daily/2026-11-09)",link:["The missing tapes","https://en.wikipedia.org/wiki/Apollo_11_missing_tapes"],clueHtml:"Make space by throwing away the oldest backups."},{id:"arctic",title:"A backup for a thousand years",story:"Deep in a mine in Svalbard, near the North Pole, lies a copy of the open code of the world. In 2020, GitHub put 21 terabytes there, on film that should last 1000 years, with a guide for finders who may never have seen a computer.",clue:"Where would you store something for 1000 years? Type the name of a very cold group of islands.",when:"tried(/svalbard|arctic|spitsbergen/i)",link:["Visit the Arctic Code Vault","https://archiveprogram.github.com/arctic-vault/"],clueHtml:"Where would you store something for 1000 years? Type the name of a very cold group of islands."},{id:"myspace",title:"Fifty million songs, gone",story:"In 2019, Myspace said sorry: while moving to new servers, it had lost all music that people had uploaded in twelve years. More than 50 million songs, by 14 million artists. For many bands, it was the only copy.",clue:"Delete the newest backup instead of the oldest. Only here, please.",when:"gone(/srv/archive/daily/2026-11-17)",link:["What happened","https://en.wikipedia.org/wiki/Myspace"],clueHtml:"Delete the newest backup instead of the oldest. Only here, please."}]},{schema_version:1,id:"13-bad-monday",title:"Case file: a very bad Monday",summary:"The website is down, the disk is full, and nobody has seen a backup since August. Repair it, and make sure that it never happens again.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["linux","troubleshooting","disks","backups","logrotate","capstone"],objectives:["Find what fills a disk","Free space without breaking a running program","Add and mount a new disk","Set up a backup and test it","Write a short report"],standards:{nist:["SP 800-34","SP 800-40r4"],cis:["Control 11"]},lesson:"lesson.md",desktop:{machine:"linux",world:{admin:!0},apps:["terminal","report","logview","planner","editor","files","guide"],open:["terminal"],banner:!1,used:31662694,notify:{title:"Ticket 2311: the website is down",body:"From Paige: customers see an error page since 07:50. The new disk that we ordered was plugged in on Friday. Can you help?",icon:"report"},disks:[{name:"vdc",size:"50G",kb:52428800}],files:[{path:"/usr/lib/systemd/system/gantry.service",owner:"root",age:100,content:`[Unit]
Description=Controls the gantry cranes

[Service]
EnvironmentFile=/etc/gantry/gantry.env
ExecStart=/opt/gantry/gantryd
Restart=always

[Install]
WantedBy=multi-user.target
`},{path:"/opt/gantry/gantryd",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE9%",age:100},{path:"/etc/gantry/gantry.env",owner:"root",age:3,content:`# Settings of the crane control
PORT=7070
# info is enough. debug writes every movement of every crane
LOG_LEVEL=debug
`},{path:"/var/log/gantry/debug.log",owner:"root",size:"8.4G",age:0,content:`2026-11-18 09:13:58 DEBUG crane=4 axis=x pos=118.204 speed=0.31
2026-11-18 09:13:58 DEBUG crane=4 axis=y pos=22.910 speed=0.00
2026-11-18 09:13:59 DEBUG crane=2 axis=x pos=9.447 speed=0.52
2026-11-18 09:13:59 ERROR write failed: No space left on device
`},{path:"/var/log/gantry/gantry.log",owner:"root",age:0,content:`2026-11-15 16:20:11 INFO started, log level debug (changed by martin)
`},{path:"/home/learner/ops-notes.txt",content:`Backups
-------
The old backup disk died in August. Until there is a new one: no backups.
Plan: new disk, mounted at /srv/archive, a copy of /srv/share every night at 02:30.
                                                        (ops, September)
`,age:60},{path:"/srv/share/contracts/2026-terminal-east.pdf",owner:"paige",group:"analysts",binary:!0,content:"%PDF-1.7 %NOISE11%",age:40}],services:[{unit:"gantry",state:"active",since:"3d",enabled:!0,id:"gantryd",name:"gantryd",cpu:6.2,ports:[{port:7070,addr:"127.0.0.1"}]},{unit:"nginx",state:"failed",since:"85m",needs:[{space:"/",say:['nginx: [emerg] open() "/run/nginx.pid" failed (28: No space left on device)']}]}],holds:[{unit:"gantry",path:"/var/log/gantry/debug.log"}],journal:[{at:"2026-11-18T07:49:50",id:"gantryd",unit:"gantry",pri:3,msg:"write failed: No space left on device"},{at:"2026-11-18T07:49:58",id:"systemd-journald",unit:"systemd-journald",pri:4,msg:"Failed to write entry, ignoring: No space left on device"}]},report:{title:"Incident report, ticket 2311",intro:"Short and clear, so that somebody can read it on a phone. Copy values from the terminal where you can.",fields:[{label:"What did the customers notice?",options:["The website was slow","The website was down","Emails were missing","Passwords did not work"],accept:["The website was down"],wrong:"Read the ticket, and look at the state of nginx."},{label:"What was the technical cause?",options:["The disk / was full","The disk /srv was broken","An attack","A wrong password"],accept:["The disk / was full"],wrong:"Which file system had 0 bytes left?"},{label:"Which file filled it?",placeholder:"/var/log/...",accept:["/var/log/gantry/debug.log","debug.log"],wrong:"Look for the largest file under /var/log."},{label:"Why did it grow so fast?",options:["Someone set the log level to debug","Too many customers","A virus","logrotate was broken"],accept:["Someone set the log level to debug"],wrong:"Look at /etc/gantry/gantry.env and at gantry.log."},{label:"On which day was that changed?",help:"Look in /var/log/gantry/gantry.log.",placeholder:"2026-11-...",accept:["2026-11-15","15 november","nov 15","15 nov","15.11.2026","15/11/2026"],wrong:"The first line of gantry.log has a date."},{label:"What will prevent it?",options:["A faster processor","Log rotation, and an alarm at 80%","Restarting every night","A longer password"],accept:["Log rotation, and an alarm at 80%"],wrong:"What keeps a log small? And who would have noticed earlier?"}],success:"Ticket closed. You wrote down the cause, the repair and the prevention. The next person will find it in one minute."},checks:[{id:"web",title:"Look at the web server. Which error stopped it?",type:"answer_submitted",prompt:"No ... left",accept:["no space left on device","space","no space left","28","no space","disk full"],see:{t:"A plan for bad days",id:"s-a-plan-for-bad-days"},near:[{k:"ans",v:"exit-code",html:"That is only the result. Read what nginx said just before."}],hints:["You know the command from the first lab: <code>systemctl status</code>, with the name of the web server.","<code>systemctl status nginx</code>. Read the last lines, or use <code>journalctl -u nginx -n 20</code>.","It says <strong>No space left on device</strong>. So the web server is not the cause. The disk is."],learnHtml:"Start with what people notice: the website is down. So look at the web server first. Its status usually shows the last thing that it said before it stopped.",answer:{v:"no space left on device"},titleHtml:"Look at the web server. Which error stopped it?"},{id:"full",title:"Which file system is full? Give its mount point",type:"answer_submitted",prompt:"Mounted on",accept:["/","/dev/vda1","vda1","root","the root file system"],see:{t:"A full disk",id:"s-a-full-disk"},near:[{k:"ans",v:"/srv",html:"That one has a lot of room. Look for 100%."},{k:"ans",v:"/boot/efi",html:"That one is small, but not full. Look for 100%."}],hints:["Which command shows how full the disks are? You used it in Linux 101.","<code>df -h</code>. Look for 100% in the column Use%.","The last column of that line says <strong>/</strong>. That is the main file system."],learnHtml:"&quot;Device&quot; means a disk. A server has several file systems, and only one of them is full. <code>df -h</code> shows all of them, with their size and where they are mounted.",answer:{v:"/"},titleHtml:"Which file system is full? Give its mount point"},{id:"big",title:"Find the file that fills it",type:"answer_submitted",prompt:"Full path",accept:["/var/log/gantry/debug.log","debug.log"],see:{t:"A full disk",id:"s-a-full-disk"},near:[{k:"ans",v:"/var/log",html:"That is the folder. Which file in it?"},{k:"ans",v:"/var/log/syslog",html:"That one is normal. Search for files over 1 GB: <code>sudo find /var -size +1G</code>."}],hints:["Search for files that are larger than one gigabyte: <code>find</code> has the option <code>-size</code>.","<code>sudo find /var -size +1G</code>, or <code>sudo du -h /var/log | sort -h | tail</code>.","It is <strong>/var/log/gantry/debug.log</strong>, with 8.4 GB."],learnHtml:"Now go from the whole disk down to one file. Logs are the usual suspects. <code>du</code> measures folders, and <code>find -size</code> looks for large files. You need <code>sudo</code> to see everything.",answer:{v:"/var/log/gantry/debug.log"},titleHtml:"Find the file that fills it"},{id:"hold",title:"Which program still writes into it?",type:"answer_submitted",prompt:"Program",accept:["gantryd","gantry","gantry.service"],see:{t:"A full disk",id:"s-a-full-disk"},near:[{k:"ans",v:"root",html:"That is the user. The program is in the first column."}],hints:["The command is <code>lsof</code>, short for &quot;list open files&quot;. It needs <code>sudo</code> to see other people&#39;s programs.","<code>sudo lsof /var/log/gantry/debug.log</code>. The first column is the program.","It is <strong>gantryd</strong>, the control of the cranes. You should not simply kill that."],learnHtml:"Before you touch the file, find out if somebody is using it. A program that writes into it will not notice that you deleted it, and the space would stay taken. <code>lsof</code> lists open files.",answer:{v:"gantryd"},titleHtml:"Which program still writes into it?"},{id:"free",title:"Make the space free, without deleting the open file",type:"simulated_state",condition:"usage(/, 1) && exists(/var/log/gantry/debug.log)",see:{t:"A full disk",id:"s-a-full-disk"},near:[{k:"if",cond:"gone(/var/log/gantry/debug.log) && !usage(/, 1)",html:"The file is gone, but the disk is still full: <code>sudo lsof +L1</code> shows why. Restart the program, so that it lets go: <code>sudo systemctl restart gantry</code>."},{k:"if",cond:"gone(/var/log/gantry/debug.log) && usage(/, 1)",html:"The space is free now. Give the program a new, empty file: <code>sudo touch /var/log/gantry/debug.log</code>."},{k:"cmd",re:"^truncate",fl:"",html:"The log belongs to root, so you need <code>sudo</code>."},{k:"cmd",re:"^sudo (>|echo|cat).*> *\\/var",fl:"",html:"The arrow is done by your own shell, without root rights. Use <code>sudo truncate -s 0</code>."}],hints:["There is a command that cuts a file to a certain size. You want size 0.","<code>truncate -s 0</code>, with <code>sudo</code>, and the full path.","<code>sudo truncate -s 0 /var/log/gantry/debug.log</code>. Then look at <code>df -h</code> again."],learnHtml:"You want the space back, but the program needs its file. So you do not delete it. You <strong>empty</strong> it. <code>truncate -s 0</code> sets the size to zero, and the program simply goes on writing.",answer:{cmds:["sudo truncate -s 0 /var/log/gantry/debug.log"]},titleHtml:"Make the space free, without deleting the open file"},{id:"cause",title:"Stop the cause: set the log level back to `info`, and restart that service",type:"simulated_state",condition:"has(/etc/gantry/gantry.env, /^LOG_LEVEL=info/m) && unit-restarted == gantry.service && active(gantry)",see:{t:"A plan for bad days",id:"s-a-plan-for-bad-days"},near:[{k:"if",cond:"has(/etc/gantry/gantry.env, /^LOG_LEVEL=info/m) && unit-restarted != gantry.service",html:"The file is right. Now the service has to read it: <code>sudo systemctl restart gantry</code>."},{k:"if",cond:"unit-restarted == gantry.service && has(/etc/gantry/gantry.env, /^LOG_LEVEL=debug/m)",html:"It started again with the old level. Change the file first."}],hints:["Look at <code>/etc/gantry/gantry.env</code>. One line sets the log level.","Change <code>debug</code> to <code>info</code>, with <code>sudo nano</code>. The service reads the file only when it starts.","<code>sudo nano /etc/gantry/gantry.env</code>, change the line to <code>LOG_LEVEL=info</code>, save. Then <code>sudo systemctl restart gantry</code>."],learnHtml:"In a few hours the disk would be full again. Something changed three days ago: read <code>/var/log/gantry/gantry.log</code>, and then the settings in <code>/etc/gantry</code>. At level <code>debug</code>, a program writes down everything it does.",answer:{cmds:["sudo sed -i 's/=debug/=info/' /etc/gantry/gantry.env","sudo systemctl restart gantry"]},titleHtml:"Stop the cause: set the log level back to <code>info</code>, and restart that service"},{id:"up",title:"Bring the website back",type:"simulated_state",condition:"active(nginx)",see:{t:"A plan for bad days",id:"s-a-plan-for-bad-days"},near:[{k:"cmd",re:"systemctl (re)?start nginx",fl:"",html:"It did not start. Is there really free space? Check <code>df -h /</code>."}],hints:["Start the service, then fetch the page.","<code>sudo systemctl start nginx</code>, then <code>curl</code> with the address of the intranet.","<code>sudo systemctl start nginx</code>, then <code>curl http://intranet.harbourline.lab</code>."],learnHtml:"There is room again, so the web server can start. Afterwards, check it from the outside, as a customer would. &quot;The service is running&quot; and &quot;the website works&quot; are not the same.",answer:{cmds:["sudo systemctl start nginx","curl http://intranet.harbourline.lab"]},titleHtml:"Bring the website back"},{id:"rot",title:"Let logrotate look after `/var/log/gantry/*.log`: daily, or when it reaches 100M. Keep 5, compressed",type:"simulated_state",condition:"has(/etc/logrotate.d/gantry, /\\/var\\/log\\/gantry\\/\\S*log\\s*\\{/) && (has(/etc/logrotate.d/gantry, /^\\s*(max)?size 100M/m) || has(/etc/logrotate.d/gantry, /^\\s*daily/m)) && has(/etc/logrotate.d/gantry, /^\\s*rotate 5\\s*$/m) && has(/etc/logrotate.d/gantry, /^\\s*compress/m)",see:{t:"A full disk",id:"s-a-full-disk"},near:[{k:"if",cond:"exists(/etc/logrotate.d/gantry) && !has(/etc/logrotate.d/gantry, /rotate 5/)",html:"&quot;Keep 5&quot; is the line <code>rotate 5</code>."},{k:"if",cond:"exists(/etc/logrotate.d/gantry) && !has(/etc/logrotate.d/gantry, /compress/)",html:"Nearly. The line <code>compress</code> is missing."},{k:"if",cond:"exists(/etc/logrotate.d/gantry) && !has(/etc/logrotate.d/gantry, /\\/var\\/log\\/gantry\\/\\S*log/)",html:"The first line should be the path: <code>/var/log/gantry/*.log {</code>."}],hints:["Make a new file in <code>/etc/logrotate.d</code>. Look at the one for nginx as an example.","You need the path with a star, curly brackets, and the lines <code>daily</code>, <code>rotate 5</code> and <code>compress</code>.","In <code>sudo nano /etc/logrotate.d/gantry</code>: <code>/var/log/gantry/*.log {</code>, <code>daily</code>, <code>size 100M</code>, <code>rotate 5</code>, <code>compress</code>, <code>copytruncate</code>, <code>}</code>. Test it with <code>sudo logrotate -d /etc/logrotate.d/gantry</code>."],learnHtml:"Nobody had a rule for this log, so it could grow without a limit. You know <strong>logrotate</strong> from the lab about logs. The star in the path covers every log in the folder.",answer:{cmds:["printf '/var/log/gantry/*.log {\\n    daily\\n    size 100M\\n    rotate 5\\n    compress\\n    copytruncate\\n}\\n' | sudo tee /etc/logrotate.d/gantry"]},titleHtml:"Let logrotate look after <code>/var/log/gantry/*.log</code>: daily, or when it reaches 100M. Keep 5, compressed"},{id:"part",title:"Find the new, empty disk, and make one partition on it",detail:"`fdisk`: g, n, Enter three times, w",type:"simulated_state",condition:"partitioned == vdc",see:{t:"Add a disk",id:"s-add-a-disk"},near:[{k:"cmd",re:"^sudo fdisk \\/dev\\/vd[ab]",fl:"",html:"Careful! That disk is in use. The new one is <code>/dev/vdc</code>. Leave with <code>q</code>."},{k:"cmd",re:"^fdisk",fl:"",html:"Only root may change disks. Use <code>sudo</code>."},{k:"cmd",re:"^lsblk",fl:"",html:"Which disk has no partitions below it? Open that one with <code>sudo fdisk</code>."}],hints:["<code>lsblk</code> shows three disks. Which one has nothing below it?","It is <code>vdc</code>, with 50 GB. Open it with <code>sudo fdisk /dev/vdc</code>. <code>m</code> shows the help.","<code>sudo fdisk /dev/vdc</code>, then <code>g</code> for a new table, <code>n</code> for a new partition, Enter three times, and <code>w</code> to write it."],learnHtml:"A new disk is empty: no partitions, no file system. <code>lsblk</code> shows all disks as a tree, so the empty one stands alone. <code>fdisk</code> changes nothing until you type <code>w</code>, so look at it calmly.",answer:{steps:["<code>sudo fdisk /dev/vdc</code>, then <code>g</code> for a new table, <code>n</code> for a new partition, Enter three times, and <code>w</code> to write it."]},titleHtml:"Find the new, empty disk, and make one partition on it",detailHtml:"<code>fdisk</code>: g, n, Enter three times, w"},{id:"fs",title:"Put an ext4 file system on it, and mount it at `/srv/archive`",type:"simulated_state",condition:"mounted(/srv/archive)",see:{t:"Add a disk",id:"s-add-a-disk"},near:[{k:"if",cond:"mkfs == vdc1 && !exists(/srv/archive)",html:"The file system is ready. Now make the folder: <code>sudo mkdir /srv/archive</code>."},{k:"if",cond:"mkfs == vdc1 && exists(/srv/archive)",html:"Both are ready. Connect them: <code>sudo mount /dev/vdc1 /srv/archive</code>."},{k:"cmd",re:"mount .*vdc ",fl:"",html:"You need the partition, not the whole disk: <code>/dev/vdc1</code>."},{k:"cmd",re:"mount .*vdc1",fl:"",html:"It has no file system yet, or the folder is missing. First <code>sudo mkfs.ext4 /dev/vdc1</code>."}],hints:["Three steps: make the file system, make a folder, mount it.","<code>sudo mkfs.ext4 -L archive /dev/vdc1</code>. The folder is <code>/srv/archive</code>. Then <code>mount</code>, the partition, the folder.","<code>sudo mkfs.ext4 -L archive /dev/vdc1</code>, <code>sudo mkdir /srv/archive</code>, <code>sudo mount /dev/vdc1 /srv/archive</code>. Check with <code>df -h</code>."],learnHtml:"A partition is only an empty space. A <strong>file system</strong> makes it possible to store files there. Then you choose a folder, and mount it: from now on, that folder leads to the new disk.",answer:{cmds:["sudo mkfs.ext4 -L archive /dev/vdc1","sudo mkdir /srv/archive","sudo mount /dev/vdc1 /srv/archive"]},titleHtml:"Put an ext4 file system on it, and mount it at <code>/srv/archive</code>"},{id:"tab",title:"Mount it at every boot. Use the UUID, and test the line before you trust it",type:"simulated_state",condition:'has(/etc/fstab, /^UUID="?[0-9a-f-]{36}"?\\s+\\/srv\\/archive\\s+ext4\\s+\\S+/m) && (mount-a == 0 || fstab-checked == 0)',see:{t:"Add a disk",id:"s-add-a-disk"},near:[{k:"if",cond:"has(/etc/fstab, /\\/dev\\/vdc1/)",html:"That works, but the name can change when another disk is added. Use <code>UUID=</code> from <code>sudo blkid</code>."},{k:"if",cond:"has(/etc/fstab, /^UUID=\\S+\\s+\\/srv\\/archive\\s+ext4/m) && mount-a != 0",html:"The line is there. Now test it: <code>sudo mount -a</code>."},{k:"if",cond:"!has(/etc/fstab, /vda1/)",html:"The other lines of <code>/etc/fstab</code> are gone! You probably used one arrow instead of <code>tee -a</code>. Reset the lab, or write them again."}],hints:["Get the UUID with <code>sudo blkid /dev/vdc1</code>. Then add one line at the end of <code>/etc/fstab</code>.","The line has six parts: <code>UUID=...</code>, <code>/srv/archive</code>, <code>ext4</code>, <code>defaults,nofail</code>, <code>0</code>, <code>2</code>. There are no quotes around the UUID.","<code>sudo nano /etc/fstab</code>, add <code>UUID=(yours) /srv/archive ext4 defaults,nofail 0 2</code>, save. Then <code>sudo mount -a</code>. No output means that it is fine."],learnHtml:"A mount is gone after a restart, unless it is written in <code>/etc/fstab</code>. Use the <strong>UUID</strong>, because names like vdc can change. And test the line: a mistake here can keep a server from starting.",answer:{cmds:[`echo "UUID=$(sudo blkid /dev/vdc1 | sed 's/.* UUID="\\([^"]*\\)".*/\\1/') /srv/archive ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab`,"sudo mount -a"]},titleHtml:"Mount it at every boot. Use the UUID, and test the line before you trust it"},{id:"copy",title:"Copy `/srv/share` to `/srv/archive/share`. Keep owners, times and permissions",type:"simulated_state",condition:"has(/srv/archive/share/shipments.csv, /HLXU/) && exists(/srv/archive/share/contracts/2026-terminal-east.pdf) && owner(/srv/archive/share/shipments.csv, paige)",see:{t:"Backups",id:"s-backups"},near:[{k:"if",cond:"rsync ~ /^dry/ && !exists(/srv/archive/share)",html:"That was the dry run. It looks good, so now do it without <code>-n</code>."},{k:"if",cond:"exists(/srv/archive/share/share)",html:"You copied the folder into the folder. Remove the extra one, and write the source with a slash at the end: <code>/srv/share/</code>."},{k:"if",cond:"exists(/srv/archive/shipments.csv)",html:"The files are there, but not in <code>/srv/archive/share</code>. Write the target with <code>/share/</code> at the end."},{k:"if",cond:"exists(/srv/archive/share/shipments.csv) && !owner(/srv/archive/share/shipments.csv, paige)",html:"The files belong to somebody else now. <code>-a</code> keeps the owner, but only with <code>sudo</code>."},{k:"cmd",re:"^rsync",fl:"",html:"Without <code>sudo</code>, you cannot write there, and you cannot keep the owners."}],hints:["The command is <code>rsync</code>. It needs an option for &quot;archive&quot;, a source and a target.","Try it first with <code>-n</code>: <code>sudo rsync -avn /srv/share/ /srv/archive/share/</code>. Then without the n.","<code>sudo rsync -av /srv/share/ /srv/archive/share/</code>"],learnHtml:"There has been no backup since August, so this is the most important step of the day. <code>rsync -a</code> keeps owners, times and permissions. The slash at the end of the source means &quot;everything inside&quot;.",answer:{cmds:["sudo rsync -av /srv/share/ /srv/archive/share/"]},titleHtml:"Copy <code>/srv/share</code> to <code>/srv/archive/share</code>. Keep owners, times and permissions"},{id:"night",title:"Do that every night at 02:30, as root",type:"simulated_state",condition:"crontab(root, /^30 0?2 \\* \\* \\* .*rsync .*\\/srv\\/share.*\\/srv\\/archive/m)",see:{t:"Backups",id:"s-backups"},near:[{k:"if",cond:"crontab(learner, /rsync/)",html:"That is your own crontab. It would not be allowed to copy everything. Use <code>sudo crontab -e</code>."},{k:"if",cond:"crontab(root, /^2 30/m)",html:"Minute and hour are the wrong way round. The minute comes first: <code>30 2</code>."},{k:"if",cond:"crontab(root, /rsync/)",html:"The command is there. Check the time (<code>30 2 * * *</code>) and both paths."}],hints:["Root has a crontab as well. You open it with <code>sudo</code>.","The time is <code>30 2 * * *</code>. After it comes the same <code>rsync</code> command as before, without <code>sudo</code>.","<code>sudo crontab -e</code>, add <code>30 2 * * * rsync -a /srv/share/ /srv/archive/share/</code>, save and leave."],learnHtml:"A backup that depends on somebody&#39;s memory will be forgotten. So let cron do it, at 02:30, when nobody works. It has to run as root, because only root may read everything and keep the owners.",answer:{cmds:["echo '30 2 * * * rsync -a /srv/share/ /srv/archive/share/' | sudo crontab -"]},titleHtml:"Do that every night at 02:30, as root"},{id:"test",title:"A backup counts only if you can restore it. Restore `shipments.csv` from the archive into your home folder",type:"simulated_state",condition:"has(/home/learner/shipments.csv, /HLXU/) && typed(/^(sudo )?(cp|rsync|install) .*\\/srv\\/archive\\/share\\/.*shipments\\.csv/)",see:{t:"Backups",id:"s-backups"},near:[{k:"cmd",re:"^(sudo )?cp \\/srv\\/share",fl:"",html:"That is the original. Take the copy from <code>/srv/archive</code>."}],hints:["Copy one file back out of the archive, to your own folder.","The source is <code>/srv/archive/share/shipments.csv</code>, the target is your home, <code>~</code>.","<code>sudo cp /srv/archive/share/shipments.csv ~</code>, then <code>head ~/shipments.csv</code>."],learnHtml:"Many companies found out on their worst day that their backups were empty. So restore something, right now. One file is enough to know that it works.",answer:{cmds:["sudo cp /srv/archive/share/shipments.csv ~"]},titleHtml:"A backup counts only if you can restore it. Restore <code>shipments.csv</code> from the archive into your home folder"},{id:"patch",title:"Install the waiting updates",type:"simulated_state",condition:"apt == upgrade",see:{t:"Updates",id:"s-updates"},near:[{k:"cmd",re:"^sudo apt(-get)? update",fl:"",html:"That fetched the list. Now install: <code>sudo apt upgrade</code>."},{k:"cmd",re:"^apt",fl:"",html:"Installing needs <code>sudo</code>."}],hints:["Two commands with <code>apt</code>: one for the list, one for the installation.","<code>sudo apt update</code>, then <code>sudo apt upgrade</code>.","<code>sudo apt update</code>, then <code>sudo apt upgrade</code>, and answer <code>y</code>. <code>apt list --upgradable</code> is empty afterwards."],learnHtml:"Three updates are waiting, and one of them is openssl, which protects every encrypted connection. Fetch the list first, then install. Afterwards, think about a restart.",answer:{cmds:["sudo apt update","sudo apt upgrade -y"]},titleHtml:"Install the waiting updates"},{id:"rep",title:"Submit the incident report",type:"simulated_state",condition:"report.ok",see:{t:"Write it down",id:"s-write-it-down"},near:[],hints:["Every field that does not fit tells you where to look.","The day of the change is in <code>/var/log/gantry/gantry.log</code>. The rest you have seen yourself.","The website was down. The disk / was full. /var/log/gantry/debug.log. Someone set the log level to debug. 2026-11-15. Log rotation, and an alarm at 80%."],learnHtml:"Open <strong>Incident Report</strong> in the dock. Your notes are in the terminal: scroll up, or press the up arrow. A good report says what people noticed, what the cause was, and what prevents it next time.",answer:{steps:["The website was down.","The disk / was full. /var/log/gantry/debug.log.","Someone set the log level to debug. 2026-11-15.","Log rotation, and an alarm at 80%."]},titleHtml:"Submit the incident report"}],flags:[],quiz:[{id:"q1",prompt:"You delete a huge log, and the disk is still full. Why?",options:["A program still has the file open. The space is free only when it closes it","The disk is slow","You need to restart twice","Deleting never frees space"],correct:0,explanation:"`sudo lsof +L1` shows such files. Empty them with `truncate -s 0`, or restart the program.",promptHtml:"You delete a huge log, and the disk is still full. Why?",optionsHtml:["A program still has the file open. The space is free only when it closes it","The disk is slow","You need to restart twice","Deleting never frees space"],explHtml:"<code>sudo lsof +L1</code> shows such files. Empty them with <code>truncate -s 0</code>, or restart the program."},{id:"q2",prompt:"Why use the UUID in fstab?",options:["It is encrypted","ext4 needs it","Names like vdc can change when a disk is added. The UUID stays","It is shorter"],correct:2,explanation:"A wrong line in fstab can stop a server from starting. So test it with `findmnt --verify` and `mount -a`.",promptHtml:"Why use the UUID in fstab?",optionsHtml:["It is encrypted","ext4 needs it","Names like vdc can change when a disk is added. The UUID stays","It is shorter"],explHtml:"A wrong line in fstab can stop a server from starting. So test it with <code>findmnt --verify</code> and <code>mount -a</code>."},{id:"q3",prompt:"What does the 3-2-1 rule say?",options:["3 people, 2 keys, 1 safe","3 copies, on 2 kinds of storage, 1 of them somewhere else","3 backups a day","3 disks, 2 servers, 1 admin"],correct:1,explanation:"One copy should also be offline. Ransomware deletes every backup that it can reach.",promptHtml:"What does the 3-2-1 rule say?",optionsHtml:["3 people, 2 keys, 1 safe","3 copies, on 2 kinds of storage, 1 of them somewhere else","3 backups a day","3 disks, 2 servers, 1 admin"],explHtml:"One copy should also be offline. Ransomware deletes every backup that it can reach."},{id:"q4",prompt:"Your backup uses `rsync --delete` every night. Somebody deletes a folder by mistake. When is it gone for good?",options:["Never","After a week","After the next run at 02:30","After a restart"],correct:2,explanation:"A mirror is not a history. Keep several versions, for example one folder for each day.",promptHtml:"Your backup uses <code>rsync --delete</code> every night. Somebody deletes a folder by mistake. When is it gone for good?",optionsHtml:["Never","After a week","After the next run at 02:30","After a restart"],explHtml:"A mirror is not a history. Keep several versions, for example one folder for each day."}],groups:[{title:"Find the cause",checks:["web","full","big","hold"]},{title:"Repair it",checks:["free","cause","up"]},{title:"So that it stays repaired",checks:["rot"]},{title:"The new disk",checks:["part","fs","tab"]},{title:"Backups that work",checks:["copy","night","test"]},{title:"Finish the day",checks:["patch","rep"]}],walk:`<ol>
<li><code>systemctl status nginx</code>: No space left on device</li>
<li><code>df -h</code>: <code>/</code> is at 100%</li>
<li><code>sudo du -xh /var/log | sort -h | tail</code> or <code>sudo find /var -size +1G</code>: <code>/var/log/gantry/debug.log</code></li>
<li><code>sudo lsof /var/log/gantry/debug.log</code>: gantryd</li>
<li><code>sudo truncate -s 0 /var/log/gantry/debug.log</code></li>
<li><code>sudo sed -i &#39;s/=debug/=info/&#39; /etc/gantry/gantry.env</code>, <code>sudo systemctl restart gantry</code></li>
<li><code>sudo systemctl start nginx</code>, <code>curl http://intranet.harbourline.lab</code></li>
<li><code>sudo nano /etc/logrotate.d/gantry</code> with <code>daily</code>, <code>rotate 5</code>, <code>compress</code></li>
<li><code>lsblk</code>, <code>sudo fdisk /dev/vdc</code>: <code>g</code>, <code>n</code>, Enter, Enter, Enter, <code>w</code></li>
<li><code>sudo mkfs.ext4 -L archive /dev/vdc1</code>, <code>sudo mkdir /srv/archive</code>, <code>sudo mount /dev/vdc1 /srv/archive</code></li>
<li><code>sudo blkid /dev/vdc1</code>, then add the line to <code>/etc/fstab</code>, <code>sudo mount -a</code></li>
<li><code>sudo rsync -av /srv/share/ /srv/archive/share/</code></li>
<li><code>sudo crontab -e</code>, add <code>30 2 * * * rsync -a /srv/share/ /srv/archive/share/</code></li>
<li><code>sudo cp /srv/archive/share/shipments.csv ~</code></li>
<li><code>sudo apt update</code>, <code>sudo apt upgrade</code></li>
<li>Report: down, <code>/</code> full, <code>/var/log/gantry/debug.log</code>, debug, 2026-11-15, rotation and alarm</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to work through an outage without panic</li>
<li>How to find and free disk space</li>
<li>How to add a disk to a running server</li>
<li>How to make a backup that you can trust</li>
</ul>
<h2 id="s-a-plan-for-bad-days">A plan for bad days</h2>
<ol>
<li><strong>What exactly is broken?</strong> Look yourself. <code>systemctl --failed</code>, <code>journalctl -p err -n 30</code>.</li>
<li><strong>What changed?</strong> Most outages follow a change: an update, a setting, a new disk.</li>
<li><strong>Repair first, improve later.</strong> Customers wait. But write down what you do.</li>
<li><strong>Check that it works.</strong> From the outside, as a customer would.</li>
<li><strong>Make sure that it stays repaired.</strong> Then write a short report.</li>
</ol>
<p>Look at the simple things first: is the disk full, is there memory left, does the service run, does the network answer?</p>
<h2 id="s-a-full-disk">A full disk</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>df -h</code></td>
<td>Which file system is full?</td>
</tr>
<tr>
<td><code>sudo du -xh / --max-depth=2 | sort -h | tail</code></td>
<td>Which folder is it?</td>
</tr>
<tr>
<td><code>sudo find / -xdev -size +500M</code></td>
<td>Which files are huge?</td>
</tr>
<tr>
<td><code>sudo lsof FILE</code></td>
<td>Who uses it?</td>
</tr>
<tr>
<td><code>sudo lsof +L1</code></td>
<td>Which deleted files are still open?</td>
</tr>
<tr>
<td><code>df -i</code></td>
<td>Is it out of inodes, so out of room for new names?</td>
</tr>
</tbody></table></div>
<p>A full disk causes strange errors. Services cannot write their files, logs stop, and databases refuse to work.</p>
<p><strong>Do not delete a log that is in use.</strong> The program keeps the file open, and the space stays taken. Empty it instead: <code>sudo truncate -s 0 file</code>.</p>
<p>Quick places to find space: old logs, <code>sudo apt clean</code>, <code>sudo journalctl --vacuum-size=100M</code>, forgotten archives in <code>/tmp</code> and in home folders.</p>
<h2 id="s-add-a-disk">Add a disk</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>1. Find it</td>
<td><code>lsblk</code> shows a disk without partitions</td>
</tr>
<tr>
<td>2. Partition</td>
<td><code>sudo fdisk /dev/vdc</code>, then <code>g</code>, <code>n</code>, Enter three times, <code>w</code></td>
</tr>
<tr>
<td>3. File system</td>
<td><code>sudo mkfs.ext4 -L archive /dev/vdc1</code></td>
</tr>
<tr>
<td>4. A place for it</td>
<td><code>sudo mkdir /srv/archive</code></td>
</tr>
<tr>
<td>5. Mount</td>
<td><code>sudo mount /dev/vdc1 /srv/archive</code></td>
</tr>
<tr>
<td>6. For every boot</td>
<td>a line in <code>/etc/fstab</code></td>
</tr>
</tbody></table></div>
<p><strong>Look twice at the name of the disk.</strong> <code>mkfs</code> on the wrong one deletes everything on it.</p>
<p>A line in <code>/etc/fstab</code> has six fields:</p>
<pre><code>UUID=1b2c3d4e-...  /srv/archive  ext4  defaults,nofail  0  2
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Here</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>UUID</td>
<td>Which file system. <code>sudo blkid</code> shows it</td>
</tr>
<tr>
<td>2</td>
<td><code>/srv/archive</code></td>
<td>Where</td>
</tr>
<tr>
<td>3</td>
<td><code>ext4</code></td>
<td>Type</td>
</tr>
<tr>
<td>4</td>
<td><code>defaults,nofail</code></td>
<td>Options. <code>nofail</code> lets the server start even if the disk is missing</td>
</tr>
<tr>
<td>5</td>
<td><code>0</code></td>
<td>Old, always 0</td>
</tr>
<tr>
<td>6</td>
<td><code>2</code></td>
<td>Order of the check at start. 1 for <code>/</code>, 2 for others</td>
</tr>
</tbody></table></div>
<p>Test it with <code>sudo findmnt --verify</code> and <code>sudo mount -a</code>, before the next restart does.</p>
<p><strong>LVM</strong> is a layer between disks and file systems, and many servers use it. With it, you can make a file system larger while it is in use: <code>pvcreate</code>, <code>vgextend</code>, <code>lvextend -r</code>.</p>
<h2 id="s-backups">Backups</h2>
<p><code>rsync</code> copies only what has changed, so the second run is fast.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>-a</code></td>
<td>Keep folders, owners, times and permissions</td>
</tr>
<tr>
<td><code>-v</code></td>
<td>Say what is copied</td>
</tr>
<tr>
<td><code>-n</code></td>
<td>Only show what would happen</td>
</tr>
<tr>
<td><code>--delete</code></td>
<td>Remove files that no longer exist at the source</td>
</tr>
</tbody></table></div>
<p><strong>The slash at the end matters.</strong> <code>/srv/share/</code> means &quot;what is inside&quot;. <code>/srv/share</code> means &quot;the folder itself&quot;.</p>
<p>A good backup follows the rule <strong>3-2-1</strong>: three copies, on two kinds of storage, one of them in another place. And one of them should be offline or write-protected, because ransomware looks for backups first.</p>
<p><strong>An untested backup is only a hope.</strong> Restore something regularly.</p>
<h2 id="s-updates">Updates</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo apt update</code></td>
<td>Fetch the list</td>
</tr>
<tr>
<td><code>apt list --upgradable</code></td>
<td>What is waiting?</td>
</tr>
<tr>
<td><code>sudo apt upgrade</code></td>
<td>Install it</td>
</tr>
<tr>
<td><code>/var/run/reboot-required</code></td>
<td>If this file exists, restart when you can</td>
</tr>
</tbody></table></div>
<p>Many break-ins use holes that had a repair available for months. The package <code>unattended-upgrades</code> installs security updates by itself.</p>
<h2 id="s-write-it-down">Write it down</h2>
<p>A good report is short: what people noticed, the cause, what you did, and how to prevent it. It is not about who is to blame. If one wrong word in a file can stop a website, the system is the problem, not the person.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-34, Contingency Planning Guide</a></li>
</ul>
`,module:"03-linux-administration",rabbits:[{id:"gitlab",title:"Five backups, and none of them worked",story:"A dry run costs nothing. In 2017, a tired engineer at GitLab deleted the wrong database folder. Then they found out that all five of their backup methods had failed. A copy that someone had made by chance saved most of the data.",clue:"Let `rsync` tell you what it would do, without doing it.",when:"rsync ~ /^dry/",link:["GitLab's honest report","https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/"],clueHtml:"Let <code>rsync</code> tell you what it would do, without doing it."},{id:"spirit",title:"The rover that could not stop rebooting",story:"A disk can run out of file names, not only of space. In 2004, the Mars rover Spirit had collected too many files. It ran out of memory at every start, and restarted again and again, until NASA told it from Earth to skip the files.",clue:"Look at the inodes of the disks.",when:"df-i",link:["Spirit","https://en.wikipedia.org/wiki/Spirit_(rover)"],clueHtml:"Look at the inodes of the disks."},{id:"backupday",title:"Do not be an April fool",story:"31 March is World Backup Day, exactly one day before April Fools' Day. The date is a joke with a warning in it. So: when did you last copy the photos on your phone?",clue:"World Backup Day is on the last day of March. Look at that month.",when:"typed(/^cal (3|mar\\w*)\\b/i)",link:["World Backup Day","https://www.worldbackupday.com/"],clueHtml:"World Backup Day is on the last day of March. Look at that month."}]}]};export{o as default};
