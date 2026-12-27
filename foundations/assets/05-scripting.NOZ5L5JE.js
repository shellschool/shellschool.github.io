import"./chunk.73S35ZUP.js";var o={id:"05-scripting",number:5,title:"Bash and PowerShell scripting",tagline:"Let the computer do the boring part, and do it safely.",skills:["Bash scripts","Strict mode","Expansion","Tests and loops","Arrays","Functions","getopts and trap","ShellCheck","PowerShell scripts","Advanced functions","Error handling","Automation"],summary:"Every security job has the same chores, and a good script does them the same way every time. You write scripts in bash and PowerShell that check their input, stop on errors, clean up after themselves and produce reports that others can trust.",qc:[20,18,18,14,9,9,5],rabbits:[{id:"bash-birthday",title:"Born again",story:"bash stands for Bourne Again SHell, a pun on the Bourne shell that came before it. Brian Fox wrote it for the GNU project and released it in 1989. The version in front of you is 5.2.",clue:"Ask bash which version it is.",when:"tried(/^bash --version|\\$\\{?BASH_VERSION/)",link:["A short history of bash","https://en.wikipedia.org/wiki/Bash_(Unix_shell)"],clueHtml:"Ask bash which version it is."}],labs:[{schema_version:1,id:"01-scripts-that-behave",title:"Scripts that behave",summary:"Run scripts the right way, read their exit codes, and turn a script that lies about success into one you can trust.",track:"core",difficulty:"beginner",estimated_minutes:35,tags:["bash","scripting","exit codes","strict mode","shellcheck"],objectives:["Run a script in the three usual ways and know the difference","Read exit codes and what they mean","Make a script stop at the first error","Find mistakes before a script runs"],standards:{mitre_attack:["T1059.004"],nist:["NICE K0068","SP 800-53 SI-10"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","editor","files","guide"],open:["terminal"],world:{missing:["shellcheck"]},files:[{path:"/home/learner/scripts/report.sh",mode:"644",content:`#!/bin/bash
# A short report about this server
host=\`hostname\`
disk=$(df -h /srv | tail -1)
echo Report for $host
echo $disk
`,age:3},{path:"/home/learner/scripts/settings.sh",mode:"644",content:`# Settings for the berth 4 jobs. Load them, do not run them.
SITE=berth4
LOGDIR=/var/log
`,age:3},{path:"/home/learner/scripts/args.sh",mode:"755",content:`#!/bin/bash
echo "This is $0"
echo "You gave me $# arguments"
for a in "$@"; do
  echo "  [$a]"
done
`,age:3},{path:"/home/learner/scripts/backup.sh",mode:"755",content:`#!/bin/bash
# Copy today's manifest to the backup share
cp /srv/manifests/today.csv /srv/backup/
echo "Backup finished"
`,age:12},{path:"/home/learner/scripts/broken.sh",mode:"755",content:`#!/bin/bash
# Warn when the crane log grows too long
size=$(wc -l < /var/log/crane.log)
if [ "$size" -gt 3 ]; then
  echo "crane.log has $size lines"
  echo "Time to rotate it"
echo "checked"
`,age:2},{path:"/home/learner/scripts/greet.sh",mode:"755",content:`#!/bin/bash
NAME="\${1:-crew}"
echo "Good morning, $NAEM"
`,age:1},{path:"/srv/manifests/today.csv",owner:"root",mode:"644",content:`container,berth,weight_t
HLXU 448120,4,21.4
HLXU 448133,4,19.8
MSKU 902114,2,24.0
`,age:0},{path:"/srv/backup",dir:!0,owner:"root",mode:"755",age:30},{path:"/var/log/crane.log",owner:"root",mode:"644",content:`06:02 crane 2 start
06:40 crane 2 lift HLXU 448120
07:15 crane 2 lift HLXU 448133
07:52 crane 2 pause wind 14 m/s
08:30 crane 2 resume
`,age:0}]},checks:[{id:"perm",title:"Run `./scripts/report.sh`. It does not start. Which exit code does it leave in `$?`?",type:"answer_submitted",prompt:"Exit code",accept:["126"],see:{t:"Running a script",id:"s-running-a-script"},near:[{k:"ans",v:"127",html:"That one means not found. This file exists, it just may not run. Read <code>$?</code> right after the failed start."},{k:"ans",v:"1",html:"Close, but the shell has a special code for &quot;found, not executable&quot;. Run <code>echo $?</code> straight after the script."},{k:"ans",v:"0",html:"0 means success, and the script did not start. Run <code>./scripts/report.sh</code> first, then <code>echo $?</code>."}],hints:["Run the script first. Then ask for the exit code straight away, before any other command.","The code is in <code>$?</code>. Read it with <code>echo $?</code>. It is the code for &quot;found, but not allowed to run&quot;.","<code>./scripts/report.sh</code>, then <code>echo $?</code>. It prints <strong>126</strong>."],learnHtml:"To run a file as a program, Linux needs two things: a first line that names the interpreter, and the <strong>x</strong> permission. Without the permission the shell finds the file but refuses to start it, and says so with a special exit code.",answer:{v:"126"},titleHtml:"Run <code>./scripts/report.sh</code>. It does not start. Which exit code does it leave in <code>$?</code>?"},{id:"run",title:"Make `report.sh` runnable and run it",detail:"One command changes the permissions, the next one runs it.",type:"simulated_state",condition:"mode(/home/learner/scripts/report.sh, 755) && typed(/(^|\\/|\\s)report\\.sh\\s*$/)",see:{t:"Running a script",id:"s-running-a-script"},near:[{k:"cmd",re:"^chmod 777",fl:"",html:"That works, but it also lets everybody change the script. <code>chmod +x</code> or <code>chmod 755</code> is enough."},{k:"cmd",re:"^bash \\S*report\\.sh",fl:"",html:"That runs it without the permission. The task is to make the file itself runnable."},{k:"if",cond:"mode(/home/learner/scripts/report.sh, 755)",html:"It is runnable now. Start it with <code>./scripts/report.sh</code>."}],hints:["Change the permission with <code>chmod</code>, then start it the same way as before.","<code>chmod +x scripts/report.sh</code>","<code>chmod +x scripts/report.sh</code>, then <code>./scripts/report.sh</code>."],learnHtml:"<code>chmod +x</code> gives the file the execute permission. <code>ls -l</code> shows it as an <strong>x</strong> in the first column. After that, <code>./</code> in front of the name tells the shell to look for it in this folder.",answer:{cmds:["chmod +x scripts/report.sh","./scripts/report.sh"]},titleHtml:"Make <code>report.sh</code> runnable and run it",detailHtml:"One command changes the permissions, the next one runs it."},{id:"nf",title:"Run a program that does not exist, like `crane-status`. Which exit code means not found?",type:"answer_submitted",prompt:"Exit code",accept:["127"],see:{t:"Exit codes",id:"s-exit-codes"},near:[{k:"ans",v:"126",html:"That is &quot;found but not allowed&quot;. This program does not exist at all."},{k:"ans",v:"1",html:"Run the missing program and read <code>$?</code> straight after it."}],hints:["Type a name that is not a program, then <code>echo $?</code>.","Try <code>crane-status</code>, then read <code>$?</code> on the next line.","<code>crane-status; echo $?</code> prints <strong>127</strong>."],learnHtml:"When the shell cannot find a command anywhere in your PATH, it prints &quot;command not found&quot; and sets its own exit code for that case. Scripts check for it to see whether a tool is installed.",answer:{v:"127"},titleHtml:"Run a program that does not exist, like <code>crane-status</code>. Which exit code means not found?"},{id:"src",title:"Run `settings.sh` once with `bash` and once with `source`. After which one does `echo $SITE` print berth4?",type:"answer_submitted",prompt:"bash or source",accept:["source",".","source settings.sh","with source"],see:{t:"Running a script",id:"s-running-a-script"},near:[{k:"ans",v:"bash",html:"After <code>bash scripts/settings.sh</code> the variable lived in another shell that ended. Try <code>echo $SITE</code> after each one."},{k:"ans",v:"./settings.sh",html:"That starts a new shell too, and it needs the x permission. Try <code>source</code>."}],hints:["Run <code>bash scripts/settings.sh</code>, then <code>echo $SITE</code>. Then try the other way.","After <code>bash</code>, the variable was set in a shell that has already ended.","With <strong>source</strong>: <code>source scripts/settings.sh</code>, then <code>echo $SITE</code> prints berth4."],learnHtml:"<code>bash file</code> and <code>./file</code> start a <strong>new</strong> shell. It reads the file and forgets everything when it ends. <code>source file</code>, or its short form <code>. file</code>, runs the lines in <strong>your</strong> shell, so the variables stay.",answer:{v:"source"},titleHtml:"Run <code>settings.sh</code> once with <code>bash</code> and once with <code>source</code>. After which one does <code>echo $SITE</code> print berth4?"},{id:"args",title:'Run `scripts/args.sh "berth 4" crane`, with the quotes. How many arguments does it count?',type:"answer_submitted",prompt:"Arguments",accept:["2","two"],see:{t:"Arguments",id:"s-arguments"},near:[{k:"ans",v:"3",html:"That is what happens without the quotes. Type them: <code>&quot;berth 4&quot;</code>."}],hints:["Run it exactly as written, quotes included, and read the second line.","The quotes turn <code>berth 4</code> into one argument.","<code>scripts/args.sh &quot;berth 4&quot; crane</code> prints &quot;You gave me <strong>2</strong> arguments&quot;."],learnHtml:"Inside a script, <code>$#</code> is the number of arguments and <code>&quot;$@&quot;</code> is all of them, each one kept whole. What counts as one argument is decided when you type the command: quotes hold words together.",answer:{v:"2"},titleHtml:"Run <code>scripts/args.sh &quot;berth 4&quot; crane</code>, with the quotes. How many arguments does it count?"},{id:"lie",title:"Run `scripts/backup.sh`. It says it finished. What is its exit code?",type:"answer_submitted",prompt:"Exit code",accept:["0"],see:{t:"Exit codes",id:"s-exit-codes"},near:[{k:"ans",v:"1",html:"That would be honest. Run it and read <code>$?</code>: the last command was an echo that worked."}],hints:["Run <code>scripts/backup.sh</code>, then <code>echo $?</code>. Read the error above the message too.","The copy failed, but <code>echo</code> worked, and that was the last command.","<code>scripts/backup.sh; echo $?</code> prints <strong>0</strong>. The script lies."],learnHtml:"A script ends with the exit code of its <strong>last</strong> command, unless it calls <code>exit</code> itself. When the last line is an <code>echo</code>, the code says success, whatever happened before.",answer:{v:"0"},titleHtml:"Run <code>scripts/backup.sh</code>. It says it finished. What is its exit code?"},{id:"strict",title:"Make `backup.sh` stop at the first failure, then run it again",detail:"Add `set -euo pipefail` as the second line, right under the shebang.",type:"simulated_state",condition:"has(/home/learner/scripts/backup.sh, /^set -[a-z]*e/m) && said(/backup\\.sh/, /^(?![\\s\\S]*Backup finished)[\\s\\S]*cannot create/)",see:{t:"Strict mode",id:"s-strict-mode"},near:[{k:"if",cond:"has(/home/learner/scripts/backup.sh, /^set -[a-z]*e/m)",html:"The line is in the file. Run <code>./scripts/backup.sh</code> again and look at the last line it prints."},{k:"cmd",re:"^set -e",fl:"",html:"That changes your own shell, not the script. Write the line into <code>backup.sh</code>."}],hints:["Add one line under <code>#!/bin/bash</code>, save, and run the script again.","The line is <code>set -euo pipefail</code>. You can edit the file in the Text Editor or with nano.","Put <code>set -euo pipefail</code> on line 2 of <code>scripts/backup.sh</code>, then run <code>./scripts/backup.sh</code>. It now stops after the cp error."],learnHtml:"<code>set -e</code> stops a script at the first command that fails. Together with <code>-u</code> for unset variables and <code>-o pipefail</code> for pipelines, it is called strict mode, and it belongs under the shebang of almost every script.",answer:{cmds:["sed -i '2i set -euo pipefail' scripts/backup.sh","./scripts/backup.sh"]},titleHtml:"Make <code>backup.sh</code> stop at the first failure, then run it again",detailHtml:"Add <code>set -euo pipefail</code> as the second line, right under the shebang."},{id:"now",title:"Now `backup.sh` admits the problem. Which exit code does it give this time?",type:"answer_submitted",prompt:"Exit code",accept:["1"],see:{t:"Exit codes",id:"s-exit-codes"},near:[{k:"ans",v:"0",html:"That was before the fix. Run it again with <code>set -e</code> in the file."}],hints:["Run the script again and read <code>$?</code> right after it.","It is the code that cp gave when it failed.","<code>./scripts/backup.sh; echo $?</code> prints <strong>1</strong>."],learnHtml:"With <code>set -e</code>, a script that stops early hands on the exit code of the command that failed. <code>cp</code> uses 1 for &quot;could not copy&quot;.",answer:{v:"1"},titleHtml:"Now <code>backup.sh</code> admits the problem. Which exit code does it give this time?"},{id:"syn",title:"Check `broken.sh` without running it. On which line does bash give up?",type:"answer_submitted",prompt:"Line",accept:["8","line 8"],see:{t:"Checking before running",id:"s-checking-before-running"},near:[{k:"ans",v:"4",html:"That is where the <code>if</code> starts. bash only notices the problem at the end of the file. Read the message."},{k:"ans",v:"7",html:"Read the message of <code>bash -n scripts/broken.sh</code>: it names the line after the last one."}],hints:["Use bash with the option that only reads.","<code>bash -n scripts/broken.sh</code>, and read the number after &quot;line&quot;.","It complains about <strong>line 8</strong>: unexpected end of file. An <code>if</code> is still open."],learnHtml:"<code>bash -n</code> reads a script and checks the grammar without running a single line. It reports the line where bash noticed the problem. For a missing closing word, that is often the end of the file.",answer:{v:"line 8"},titleHtml:"Check <code>broken.sh</code> without running it. On which line does bash give up?"},{id:"fix",title:"Repair `broken.sh` so that `bash -n` is silent, then run it",detail:"An `if` needs a closing word.",type:"simulated_state",condition:"typed(/^bash -n \\S*broken\\.sh/) && said(/broken\\.sh/, /Time to rotate it[\\s\\S]*checked/)",see:{t:"Checking before running",id:"s-checking-before-running"},near:[{k:"if",cond:"has(/home/learner/scripts/broken.sh, /^fi/m)",html:"The <code>fi</code> is there. Check with <code>bash -n scripts/broken.sh</code>, then run it."}],hints:["Find the <code>if</code> and decide which lines belong inside it.","Add a line with <code>fi</code> after the second echo, before <code>echo &quot;checked&quot;</code>.","Add <code>fi</code> on its own line after <code>echo &quot;Time to rotate it&quot;</code>. Then <code>bash -n scripts/broken.sh</code> prints nothing, and <code>./scripts/broken.sh</code> runs."],learnHtml:"Every <code>if</code> ends with <code>fi</code>, every <code>do</code> with <code>done</code>, every <code>case</code> with <code>esac</code>. Indentation shows where a block should end, but bash only reads the words.",answer:{cmds:["sed -i '6a fi' scripts/broken.sh","bash -n scripts/broken.sh","./scripts/broken.sh"]},titleHtml:"Repair <code>broken.sh</code> so that <code>bash -n</code> is silent, then run it",detailHtml:"An <code>if</code> needs a closing word."},{id:"trace",title:"`greet.sh` greets nobody. Watch it with `bash -x`, then compare with the script. Which variable name is wrong?",type:"answer_submitted",prompt:"Variable",accept:["NAEM","$NAEM"],see:{t:"Checking before running",id:"s-checking-before-running"},near:[{k:"ans",v:"NAME",html:"That is the one it sets. Look closely at the one it prints."}],hints:["Run <code>bash -x scripts/greet.sh</code> and look at the line that starts with <code>+ echo</code>. Then <code>cat scripts/greet.sh</code>.","The script sets one name and prints another.","It sets NAME, but prints <strong>NAEM</strong>."],learnHtml:"<code>bash -x</code> prints every command before it runs, with the variables already replaced by their values. When a value is empty where it should not be, compare that line with the script.",answer:{v:"NAEM"},titleHtml:"<code>greet.sh</code> greets nobody. Watch it with <code>bash -x</code>, then compare with the script. Which variable name is wrong?"},{id:"nounset",title:"Add `set -u` to `greet.sh`, so that a typo like this stops the script with an error",type:"simulated_state",condition:"has(/home/learner/scripts/greet.sh, /^set -[a-z]*u/m) && said(/greet\\.sh/, /NAEM: unbound variable/)",see:{t:"Strict mode",id:"s-strict-mode"},near:[{k:"if",cond:"has(/home/learner/scripts/greet.sh, /^set -[a-z]*u/m)",html:"The option is in. Run <code>./scripts/greet.sh</code> to see what it does with the typo."}],hints:["Add the option under the shebang and run the script.","<code>set -u</code> on line 2, or the full <code>set -euo pipefail</code>.","Put <code>set -euo pipefail</code> on line 2 of <code>scripts/greet.sh</code>, then run <code>./scripts/greet.sh</code>. It stops with &quot;NAEM: unbound variable&quot;."],learnHtml:"<code>set -u</code> turns an unset variable into an error. Instead of printing an empty greeting, the script stops and names the variable it could not find. Default values like <code>${1:-crew}</code> still work.",answer:{cmds:["sed -i '2i set -euo pipefail' scripts/greet.sh","./scripts/greet.sh"]},titleHtml:"Add <code>set -u</code> to <code>greet.sh</code>, so that a typo like this stops the script with an error"},{id:"lint",title:"Install `shellcheck` and let it read `report.sh`",detail:"The sudo password is shellschool.",type:"simulated_state",condition:"shellcheck ~ /report\\.sh/",see:{t:"Linting",id:"s-linting"},near:[{k:"cmd",re:"^apt install",fl:"",html:"Installing needs root. Put <code>sudo</code> in front."},{k:"cmd",re:"^shellcheck",fl:"",html:"Read what it says. Every finding has a code that you can look up."}],hints:["Install it with apt, which needs sudo. Then give it the script.","<code>sudo apt install shellcheck</code>, password shellschool.","<code>sudo apt install -y shellcheck</code>, then <code>shellcheck scripts/report.sh</code>."],learnHtml:"<strong>ShellCheck</strong> reads a script and lists the problems it sees, each with a code and an explanation. It is a package, so install it first with apt.",answer:{cmds:["sudo apt install -y shellcheck","shellcheck scripts/report.sh"]},titleHtml:"Install <code>shellcheck</code> and let it read <code>report.sh</code>",detailHtml:"The sudo password is shellschool."},{id:"clean",title:"Fix `report.sh` until `shellcheck` finds nothing at all",type:"simulated_state",condition:"typed(/^shellcheck \\S*report\\.sh\\s*$/)",see:{t:"Linting",id:"s-linting"},near:[{k:"if",cond:"has(/home/learner/scripts/report.sh, /`/)",html:"The backticks are still there. Use <code>$(hostname)</code>."},{k:"if",cond:'has(/home/learner/scripts/report.sh, /echo [^"]*\\$/)',html:"One <code>echo</code> still has an unquoted variable."}],hints:["Change the line with the backticks first, then add quotes where ShellCheck points.","<code>host=$(hostname)</code>, <code>echo &quot;Report for $host&quot;</code> and <code>echo &quot;$disk&quot;</code>.","The script becomes: <code>host=$(hostname)</code>, <code>disk=$(df -h /srv | tail -1)</code>, <code>echo &quot;Report for $host&quot;</code>, <code>echo &quot;$disk&quot;</code>. Then <code>shellcheck scripts/report.sh</code> prints nothing."],learnHtml:"ShellCheck asks for two changes here. Backticks become <code>$( )</code>, which is easier to read and can be nested. Variables get double quotes, so that spaces and stars in their values stay as they are.",answer:{cmds:[`printf '#!/bin/bash\\n# A short report about this server\\nhost=$(hostname)\\ndisk=$(df -h /srv | tail -1)\\necho "Report for $host"\\necho "$disk"\\n' > scripts/report.sh`,"shellcheck scripts/report.sh"]},titleHtml:"Fix <code>report.sh</code> until <code>shellcheck</code> finds nothing at all"}],flags:[],quiz:[{id:"q1",prompt:"What is the difference between `bash settings.sh` and `source settings.sh`?",options:["bash starts a new shell that forgets everything when it ends; source runs the lines in your own shell","source is faster","bash needs the file to be executable","None"],correct:0,explanation:"That is why files with settings are sourced, and real programs are run. A script that you source can also change your folder and your variables.",promptHtml:"What is the difference between <code>bash settings.sh</code> and <code>source settings.sh</code>?",optionsHtml:["bash starts a new shell that forgets everything when it ends; source runs the lines in your own shell","source is faster","bash needs the file to be executable","None"],explHtml:"That is why files with settings are sourced, and real programs are run. A script that you source can also change your folder and your variables."},{id:"q2",prompt:'A script prints "Backup finished" and exits with 0, but the copy failed. Why?',options:["cp does not report errors","Exit code 0 means failure","The disk is full","A script returns the code of its last command, and echo worked"],correct:3,explanation:"Without `set -e` the script carries on after the failure. Whoever runs it, a person or cron, sees success.",promptHtml:"A script prints &quot;Backup finished&quot; and exits with 0, but the copy failed. Why?",optionsHtml:["cp does not report errors","Exit code 0 means failure","The disk is full","A script returns the code of its last command, and echo worked"],explHtml:"Without <code>set -e</code> the script carries on after the failure. Whoever runs it, a person or cron, sees success."},{id:"q3",prompt:"What does `set -u` do?",options:["Prints every line","Updates the shell","Turns an unset variable into an error instead of empty text","Runs the script as another user"],correct:2,explanation:"A typo in a variable name is one of the most common bugs in scripts. With `-u` it stops the script, and the message names the variable.",promptHtml:"What does <code>set -u</code> do?",optionsHtml:["Prints every line","Updates the shell","Turns an unset variable into an error instead of empty text","Runs the script as another user"],explHtml:"A typo in a variable name is one of the most common bugs in scripts. With <code>-u</code> it stops the script, and the message names the variable."},{id:"q4",prompt:"Exit code 126 or 127: which one means that the command was found but could not be started?",options:["Neither, it is always 1","Both","127","126"],correct:3,explanation:"126 is found but not executable, for example without the x permission. 127 is not found at all.",promptHtml:"Exit code 126 or 127: which one means that the command was found but could not be started?",optionsHtml:["Neither, it is always 1","Both","127","126"],explHtml:"126 is found but not executable, for example without the x permission. 127 is not found at all."},{id:"q5",prompt:"Why run `shellcheck` on a script that already works?",options:["It is required by Linux","It encrypts the script","It makes the script faster","It finds bugs that only appear with other input, like names with spaces"],correct:3,explanation:"Most findings are about input you have not tried yet. A file name with a space or an empty variable is exactly what an attacker or a busy Monday brings.",promptHtml:"Why run <code>shellcheck</code> on a script that already works?",optionsHtml:["It is required by Linux","It encrypts the script","It makes the script faster","It finds bugs that only appear with other input, like names with spaces"],explHtml:"Most findings are about input you have not tried yet. A file name with a space or an empty variable is exactly what an attacker or a busy Monday brings."}],groups:[{title:"Run it right",checks:["perm","run","nf","src","args","lie","strict","now"]},{title:"Find mistakes early",checks:["syn","fix","trace","nounset"]},{title:"A second pair of eyes",checks:["lint","clean"]}],walk:`<ol>
<li><code>./scripts/report.sh</code> says Permission denied, and <code>echo $?</code> prints 126. <code>chmod +x scripts/report.sh</code> fixes it.</li>
<li><code>crane-status; echo $?</code> prints 127.</li>
<li><code>bash scripts/settings.sh; echo $SITE</code> prints nothing. <code>source scripts/settings.sh; echo $SITE</code> prints berth4.</li>
<li><code>scripts/args.sh &quot;berth 4&quot; crane</code> counts 2 arguments.</li>
<li><code>scripts/backup.sh; echo $?</code> shows the cp error, Backup finished, and 0. After <code>set -euo pipefail</code> it stops after the error and exits with 1.</li>
<li><code>bash -n scripts/broken.sh</code> complains about line 8. Add <code>fi</code> after the second <code>echo</code> inside the <code>if</code>.</li>
<li><code>greet.sh</code> sets NAME but prints NAEM. With <code>set -u</code> the script stops with &quot;NAEM: unbound variable&quot;. Fix the name.</li>
<li><code>sudo apt install shellcheck</code>, then <code>shellcheck scripts/report.sh</code>. Replace the backticks with <code>$(hostname)</code> and quote both variables.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Three ways to run a script, and why they behave differently</li>
<li>What exit codes say, and how a script can lie with one</li>
<li>Strict mode: stop at the first error and at the first typo</li>
<li>How to find mistakes before a script runs</li>
</ul>
<h2 id="s-running-a-script">Running a script</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>What happens</th>
</tr>
</thead>
<tbody><tr>
<td><code>./backup.sh</code></td>
<td>Runs it as a program. Needs the x permission and a shebang</td>
</tr>
<tr>
<td><code>bash backup.sh</code></td>
<td>A new bash reads the file. No x permission needed</td>
</tr>
<tr>
<td><code>source settings.sh</code> or <code>. settings.sh</code></td>
<td>Your own shell runs the lines. Variables and <code>cd</code> stay</td>
</tr>
</tbody></table></div>
<p>The first line, <code>#!/bin/bash</code>, is the <strong>shebang</strong>. It tells Linux which program reads the rest. <code>#!/usr/bin/env bash</code> does the same, but looks for bash in your <code>PATH</code>, which helps on systems where bash lives elsewhere.</p>
<p>A script that is run gets its own copy of the shell. Whatever it sets disappears when it ends. That is why settings files are <strong>sourced</strong>, and real programs are <strong>run</strong>.</p>
<h2 id="s-exit-codes">Exit codes</h2>
<p>Every command ends with a number in <code>$?</code>. Zero means success. Anything from 1 to 255 means some kind of failure.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>Usually means</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>Success</td>
</tr>
<tr>
<td>1</td>
<td>General failure</td>
</tr>
<tr>
<td>2</td>
<td>Wrong use, like a bad option or a syntax error</td>
</tr>
<tr>
<td>126</td>
<td>Found, but cannot be started, for example no x permission</td>
</tr>
<tr>
<td>127</td>
<td>Command not found</td>
</tr>
<tr>
<td>130</td>
<td>Stopped with Ctrl+C (128 + signal 2)</td>
</tr>
</tbody></table></div>
<p>A script returns the code of the <strong>last</strong> command it ran, unless it calls <code>exit</code> with a number. If the last line is an <code>echo</code>, the script reports success even when everything before it failed. Cron, other scripts and your colleagues all believe that code.</p>
<p><code>cmd &amp;&amp; echo ok || echo failed</code> reacts to the code on the same line.</p>
<h2 id="s-arguments">Arguments</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Inside a script</th>
<th>Is</th>
</tr>
</thead>
<tbody><tr>
<td><code>$0</code></td>
<td>The name the script was started with</td>
</tr>
<tr>
<td><code>$1</code> to <code>$9</code>, <code>\${10}</code></td>
<td>The arguments</td>
</tr>
<tr>
<td><code>$#</code></td>
<td>How many there are</td>
</tr>
<tr>
<td><code>&quot;$@&quot;</code></td>
<td>All of them, each one kept whole</td>
</tr>
<tr>
<td><code>$*</code></td>
<td>All of them as one text</td>
</tr>
</tbody></table></div>
<p>Quotes on the command line decide what one argument is: <code>./args.sh &quot;berth 4&quot; crane</code> gives two, without the quotes it gives three. Inside the script, always write <code>&quot;$@&quot;</code> with quotes.</p>
<h2 id="s-strict-mode">Strict mode</h2>
<pre><code class="language-bash">#!/bin/bash
set -euo pipefail
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>-e</code></td>
<td>Stop as soon as a command fails</td>
</tr>
<tr>
<td><code>-u</code></td>
<td>Treat an unset variable as an error, not as empty text</td>
</tr>
<tr>
<td><code>-o pipefail</code></td>
<td>A pipeline fails when any part of it fails, not only the last</td>
</tr>
<tr>
<td><code>-x</code></td>
<td>Print every command before it runs (for debugging)</td>
</tr>
</tbody></table></div>
<p><code>-e</code> ignores failures that the script tests on purpose: in <code>if</code>, after <code>||</code> and <code>&amp;&amp;</code>, and with <code>!</code>. Write <code>cmd || true</code> when a failure is fine.</p>
<h2 id="s-checking-before-running">Checking before running</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>bash -n script.sh</code></td>
<td>Reads the script for syntax errors and runs nothing</td>
</tr>
<tr>
<td><code>bash -x script.sh</code></td>
<td>Runs it and shows each line, with the values filled in</td>
</tr>
<tr>
<td><code>set -x</code> and <code>set +x</code></td>
<td>Trace only part of a script</td>
</tr>
</tbody></table></div>
<p><code>bash -n</code> reports the line where bash noticed the problem. For a missing <code>fi</code> or <code>done</code> that is often the end of the file, so look upwards from there.</p>
<h2 id="s-linting">Linting</h2>
<p><strong>ShellCheck</strong> reads a script and explains what can go wrong, with a code like SC2086 for each finding and a page about it on its wiki. It is not installed here yet: <code>sudo apt install shellcheck</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Common finding</th>
<th>Fix</th>
</tr>
</thead>
<tbody><tr>
<td>SC2086, quote to prevent word splitting</td>
<td><code>&quot;$var&quot;</code> instead of <code>$var</code></td>
</tr>
<tr>
<td>SC2006, legacy backticks</td>
<td><code>$(cmd)</code> instead of <code>\`cmd\`</code></td>
</tr>
<tr>
<td>SC2164, cd may fail</td>
<td><code>cd /dir || exit</code></td>
</tr>
<tr>
<td>SC2034, variable appears unused</td>
<td>Remove it, or fix the typo where you meant it</td>
</tr>
<tr>
<td>SC2154, referenced but not assigned</td>
<td>Usually a typo in a name</td>
</tr>
</tbody></table></div>
<p>Run it on every script before you trust it, the same way you would let a colleague read it.</p>
`,module:"05-scripting",rabbits:[{id:"magic-bytes",title:"Two bytes that start a program",story:"The kernel does not care about the name of a file. It reads the first two bytes. When they are 23 and 21 in hex, the characters #!, the rest of the line names the program that should read the file. Dennis Ritchie added this to Unix in 1980.",clue:"Look at the very first bytes of a script in hex.",when:"tried(/(xxd|hexdump|od)\\b.*\\.sh/)",link:["The shebang","https://en.wikipedia.org/wiki/Shebang_(Unix)"],clueHtml:"Look at the very first bytes of a script in hex."},{id:"exit-256",title:"The failure that looks like success",story:"An exit code is a single byte. A script that ends with exit 256 reports 0, which means success, and exit -1 becomes 255. Code that adds up error counts and exits with the total can report success after exactly 256 errors.",clue:"Ask a script to exit with a number above 255, then read `$?`.",when:"tried(/exit\\s+(2[5-9]\\d|[3-9]\\d\\d|\\d{4,}|-\\d)/)",link:["Exit codes with special meanings","https://tldp.org/LDP/abs/html/exitcodes.html"],clueHtml:"Ask a script to exit with a number above 255, then read <code>$?</code>."},{id:"bumblebee",title:"One space, one lost /usr",story:"In 2011 the install script of a graphics driver project contained rm -rf /usr /lib/nvidia-current. One extra space turned one folder into two, and the first one was all of /usr. The bug report became famous for its comments.",clue:"Ask `rm` to remove `/usr` with a space too many. Do not worry, nothing here is real.",when:"tried(/\\brm\\s+-\\w*r\\w*\\s+(\\S+\\s+)*\\/usr(\\s|$)/)",link:["The bug report","https://github.com/MrMEEE/bumblebee-Old-and-abbandoned/issues/123"],clueHtml:"Ask <code>rm</code> to remove <code>/usr</code> with a space too many. Do not worry, nothing here is real."}]},{schema_version:1,id:"02-variables-and-expansion",title:"Variables, quotes and expansion",summary:"Store values, quote them so they survive spaces, do sums, and cut, trim and rewrite text with nothing but bash itself.",track:"core",difficulty:"intermediate",estimated_minutes:40,tags:["bash","variables","quoting","parameter expansion","arithmetic","environment"],objectives:["Assign variables and quote them correctly","Explain word splitting and avoid the bug it causes","Use command substitution and integer arithmetic","Trim and rewrite text with parameter expansion","Tell shell variables from environment variables"],standards:{mitre_attack:["T1059.004"],nist:["NICE K0068","SP 800-53 SI-10"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","editor","files","guide"],open:["terminal"],files:[{path:"/home/learner/scripts/lines.sh",mode:"755",content:`#!/bin/bash
# Count the lines of a report
report=$1
wc -l $report
`,age:6},{path:"/home/learner/scripts/nextmonth.sh",mode:"755",content:`#!/bin/bash
# Which month comes after the date in $1? Names the next archive folder.
d=$1
m=\${d:5:2}
next=$(( $m % 12 + 1 ))
echo "next month: $next"
`,age:9},{path:"/home/learner/scripts/site.sh",mode:"755",content:`#!/bin/bash
# Which site do the berth jobs think they are on?
echo "site is \${HARBOUR_SITE:-unknown}"
`,age:4},{path:"/srv/reports/berth 4 summary.txt",owner:"root",mode:"644",content:`Berth 4 summary, 2 December 2026
Ships handled: 3
Containers moved: 412
Crane hours: 19
Delays: wind, 40 minutes
Signed: duty officer
`,age:1},{path:"/home/learner/logs/crane-2026-12-01.log",mode:"644",content:`06:01 crane 2 start
06:38 crane 2 lift HLXU 448120
09:12 crane 2 stop
`,age:2},{path:"/home/learner/logs/crane-2026-12-02.log",mode:"644",content:`06:02 crane 2 start
06:40 crane 2 lift HLXU 448133
07:15 crane 2 lift MSKU 902114
07:52 crane 2 pause wind 14 m/s
08:30 crane 2 resume
09:05 crane 2 lift HLXU 448190
10:44 crane 2 stop
`,age:1},{path:"/home/learner/logs/gate-2026-12-02.log",mode:"644",content:`05:52 gate 3 open
05:58 gate 3 truck 7781 in
06:20 gate 3 truck 7781 out
`,age:1}]},checks:[{id:"assign",title:"Store `berth 4` in a variable called `place`, then print `Ship goes to berth 4` with it",detail:"No spaces around the `=`, and quotes around the value.",type:"simulated_state",condition:"said(/^echo\\b.*\\$\\{?place\\b/, /^Ship goes to berth 4\\s*$/m)",see:{t:"Variables and assignment",id:"s-variables-and-assignment"},near:[{k:"cmd",re:"^place\\s+=",fl:"",html:"With spaces around <code>=</code>, bash runs a command called place. Write <code>place=&quot;berth 4&quot;</code> as one word."},{k:"cmd",re:"^place=berth 4",fl:"",html:"Without quotes the assignment ends at the space, and bash tries to run <code>4</code>. Put quotes around the value."},{k:"cmd",re:"^echo\\s+'[^']*\\$place",fl:"",html:"Single quotes print <code>$place</code> as it is. Use double quotes."}],hints:["First store the value, then print a sentence that uses it.","<code>place=&quot;berth 4&quot;</code>. Then <code>echo</code> a sentence with <code>$place</code> inside double quotes.","<code>place=&quot;berth 4&quot;</code>, then <code>echo &quot;Ship goes to $place&quot;</code>."],learnHtml:"An assignment is one word: name, <code>=</code>, value, with no spaces. A value with a space in it needs quotes, or bash ends the assignment at the space and runs the rest as a command. Double quotes around the <code>$</code> keep the value whole when you use it.",answer:{cmds:['place="berth 4"','echo "Ship goes to $place"']},titleHtml:"Store <code>berth 4</code> in a variable called <code>place</code>, then print <code>Ship goes to berth 4</code> with it",detailHtml:"No spaces around the <code>=</code>, and quotes around the value."},{id:"single",title:"Run `echo \"Hello $USER\"` and then `echo 'Hello $USER'`. What does the second one print?",type:"answer_submitted",prompt:"Output",accept:["Hello $USER"],see:{t:"Quotes",id:"s-quotes"},near:[{k:"ans",v:"Hello learner",html:"That is what the double quotes print. Look at the line from the single quotes."},{k:"ans",v:"Hello",html:"Run <code>echo &#39;Hello $USER&#39;</code> and copy the whole line it prints."}],hints:["Run both commands and compare. One of them replaces <code>$USER</code> with your name.","Single quotes leave everything as typed.","<code>echo &#39;Hello $USER&#39;</code> prints <strong>Hello $USER</strong>."],learnHtml:"Double quotes let bash replace variables and <code>$( )</code>, but keep spaces. Single quotes switch off every kind of expansion: what you type is exactly what you get. Use them for text with a <code>$</code> that must stay a <code>$</code>, like prices or regex patterns.",answer:{v:"Hello $USER"},titleHtml:"Run <code>echo &quot;Hello $USER&quot;</code> and then <code>echo &#39;Hello $USER&#39;</code>. What does the second one print?"},{id:"count",title:'Run `scripts/lines.sh "/srv/reports/berth 4 summary.txt"`. How many different names does `wc` say it cannot find?',type:"answer_submitted",prompt:"Names",accept:["3","three"],see:{t:"Word splitting",id:"s-word-splitting"},near:[{k:"ans",v:"1",html:"You gave the script one argument, but the script splits it again. Count the &quot;No such file&quot; lines."},{k:"ans",v:"2",html:"Count the pieces between the spaces once more, the first one included."},{k:"ans",v:"0",html:"Run <code>scripts/lines.sh &quot;/srv/reports/berth 4 summary.txt&quot;</code> and read what wc prints."}],hints:["Run the command with the quotes, exactly as written, and count the lines that say No such file.","The path has two spaces in it. How many pieces does that make?","<code>/srv/reports/berth</code>, <code>4</code> and <code>summary.txt</code>: <strong>3</strong> names."],learnHtml:"The script uses <code>$report</code> without quotes. bash replaces it with the value and then splits that value at every space, so <code>wc</code> receives several file names instead of one. Each one that does not exist gets its own error.",answer:{v:"3"},titleHtml:"Run <code>scripts/lines.sh &quot;/srv/reports/berth 4 summary.txt&quot;</code>. How many different names does <code>wc</code> say it cannot find?"},{id:"quotefix",title:"Fix `lines.sh` so that it counts the lines of that report, then run it again",detail:"One pair of quotes is enough.",type:"simulated_state",condition:'has(/home/learner/scripts/lines.sh, /wc -l "\\$\\{?(report|1)\\}?"/) && said(/lines\\.sh/, /^6 \\/srv\\/reports\\/berth 4 summary\\.txt$/m)',see:{t:"Word splitting",id:"s-word-splitting"},near:[{k:"if",cond:'has(/home/learner/scripts/lines.sh, /wc -l "\\$\\{?report\\}?"/)',html:"The quotes are in. Run it again with the same path."},{k:"if",cond:'has(/home/learner/scripts/lines.sh, /report="\\$1"/)',html:"Quoting the assignment does not help here: an assignment never splits. Quote the <code>$report</code> on the <code>wc</code> line."},{k:"cmd",re:"^\\S*lines\\.sh\\s+\\/srv\\/reports\\/berth 4",fl:"",html:"Without quotes on the command line the path is three arguments already. Keep <code>&quot;...&quot;</code> around it."}],hints:["The quotes on the command line were right. The problem is inside the script.","Change <code>wc -l $report</code> to <code>wc -l &quot;$report&quot;</code>.","Make the last line <code>wc -l &quot;$report&quot;</code>, save, then run <code>scripts/lines.sh &quot;/srv/reports/berth 4 summary.txt&quot;</code>. It prints 6 and the name."],learnHtml:"Quotes around the variable stop the splitting: <code>&quot;$report&quot;</code> stays one word, spaces and all. ShellCheck reports the unquoted form as SC2086. Quoting every <code>$</code> is the habit that prevents a whole family of bugs.",answer:{cmds:[`sed -i 's/ \\$report$/ "$report"/' scripts/lines.sh`,'./scripts/lines.sh "/srv/reports/berth 4 summary.txt"']},titleHtml:"Fix <code>lines.sh</code> so that it counts the lines of that report, then run it again",detailHtml:"One pair of quotes is enough."},{id:"subst",title:"Put the number of lines of `logs/crane-2026-12-02.log` into a variable `n` with `$( )`, then print `$n`. Only the number should appear.",type:"simulated_state",condition:"typed(/^n=\\$\\(/) && said(/^echo\\b.*\\$\\{?n\\b/, /^\\s*7\\s*$/)",see:{t:"Command substitution",id:"s-command-substitution"},near:[{k:"cmd",re:"^n=\\$\\(\\s*wc -l [^<]",fl:"",html:"With a file name, wc prints the name as well. Write <code>wc -l &lt; logs/crane-2026-12-02.log</code> to get only the number."},{k:"cmd",re:"^n=\\s*wc",fl:"",html:"That runs wc with n set for it. Wrap the command: <code>n=$(wc -l &lt; logs/crane-2026-12-02.log)</code>."},{k:"cmd",re:"^n=`",fl:"",html:"Backticks work, but the task asks for <code>$( )</code>, which is easier to read and nest."}],hints:["Store the output of a <code>wc -l</code> in <code>n</code> with <code>n=$( ... )</code>, then <code>echo &quot;$n&quot;</code>.","If the name comes out too, give wc the file with <code>&lt;</code> instead of as an argument.","<code>n=$(wc -l &lt; logs/crane-2026-12-02.log)</code>, then <code>echo &quot;$n&quot;</code> prints 7."],learnHtml:"<code>$( )</code> runs a command and gives you its output as text, ready to store in a variable. Many tools print extra things around the value. <code>wc -l file</code> adds the file name, but with <code>&lt; file</code> it reads its input and prints the number alone.",answer:{cmds:["n=$(wc -l < logs/crane-2026-12-02.log)",'echo "$n"']},titleHtml:"Put the number of lines of <code>logs/crane-2026-12-02.log</code> into a variable <code>n</code> with <code>$( )</code>, then print <code>$n</code>. Only the number should appear."},{id:"math",title:"Crane 2 lifted boxes of 21, 19 and 24 tonnes. What does `echo $(( (21 + 19 + 24) / 3 ))` print?",type:"answer_submitted",prompt:"Output",accept:["21"],see:{t:"Arithmetic",id:"s-arithmetic"},near:[{k:"ans",v:"21.33",html:"bash has no decimals. Run the command and see."},{k:"ans",v:"21.3",html:"bash has no decimals. Run the command and see."},{k:"ans",v:"22",html:"bash does not round up, it cuts off. Run the command."},{k:"ans",v:"64",html:"That is the sum. The division by 3 comes after it."}],hints:["Work it out in your head first, then let bash do it.","21 + 19 + 24 is 64, and 64 / 3 is not a whole number. bash cuts off the part after the point.","<code>echo $(( (21 + 19 + 24) / 3 ))</code> prints <strong>21</strong>."],learnHtml:"<code>$(( ))</code> does the sum and gives the result as text. bash only knows whole numbers: a division drops whatever is left over, without rounding. The rest is available with <code>%</code>.",answer:{v:"21"},titleHtml:"Crane 2 lifted boxes of 21, 19 and 24 tonnes. What does <code>echo $(( (21 + 19 + 24) / 3 ))</code> print?"},{id:"octal",title:"`scripts/nextmonth.sh 2026-08-15` should print `next month: 9`, but bash complains. Fix the script and run it with that date again.",detail:"bash reads a number with a leading 0 as octal. Tell it the base.",type:"simulated_state",condition:"has(/home/learner/scripts/nextmonth.sh, /10#/) && said(/nextmonth\\.sh\\s+2026-08-\\d\\d/, /^next month: 9$/m)",see:{t:"Arithmetic",id:"s-arithmetic"},near:[{k:"if",cond:"has(/home/learner/scripts/nextmonth.sh, /10#/)",html:"The base is set. Run <code>scripts/nextmonth.sh 2026-08-15</code> again."},{k:"cmd",re:"nextmonth\\.sh\\s+2026-0?[1-7]-",fl:"",html:"Months before August work by luck. Try 2026-08-15, where the 08 is a problem."}],hints:["Run the script with the date and read the error. Then look at the line with <code>$((</code>.","Put <code>10#</code> straight in front of <code>$m</code> inside the <code>$(( ))</code>.","The line becomes <code>next=$(( 10#$m % 12 + 1 ))</code>. Then <code>scripts/nextmonth.sh 2026-08-15</code> prints next month: 9."],learnHtml:"For bash, a number that starts with 0 is octal, base 8, where 8 and 9 do not exist. Months and days like 08 and 09 then break the sum. <code>10#$m</code> says that the number is base 10, whatever it starts with.",answer:{cmds:["sed -i 's/\\$(( \\$m/$(( 10#$m/' scripts/nextmonth.sh","./scripts/nextmonth.sh 2026-08-15"]},titleHtml:"<code>scripts/nextmonth.sh 2026-08-15</code> should print <code>next month: 9</code>, but bash complains. Fix the script and run it with that date again.",detailHtml:"bash reads a number with a leading 0 as octal. Tell it the base."},{id:"strip",title:"Set `f=crane-2026-12-02.log`. What does `echo ${f%%-*}` print?",type:"answer_submitted",prompt:"Output",accept:["crane"],see:{t:"Removing patterns",id:"s-removing-patterns"},near:[{k:"ans",v:"crane-2026-12",html:"That is <code>${f%-*}</code> with one <code>%</code>, the shortest match. Two signs take the longest."},{k:"ans",v:"2026-12-02.log",html:"That would be <code>${f#*-}</code>, cutting the front. <code>%</code> cuts the end."},{k:"ans",v:"crane-2026-12-02",html:"That is <code>${f%.log}</code>. Run the command with <code>%%-*</code>."}],hints:["Set the variable, then run the <code>echo</code>.","<code>%%</code> removes the longest match from the end. Where does the longest &quot;-anything&quot; begin?","It begins at the first dash, so <strong>crane</strong> is left."],learnHtml:"<code>%</code> removes a pattern from the end of the value, <code>#</code> from the start. One sign takes the shortest match, two signs the longest. With <code>%%-*</code> the longest match of &quot;a dash and anything after it&quot; starts at the first dash.",answer:{v:"crane"},titleHtml:"Set <code>f=crane-2026-12-02.log</code>. What does <code>echo ${f%%-*}</code> print?"},{id:"rename",title:"In `~/logs`, rename `gate-2026-12-02.log` to `gate-2026-12-02.txt` with `mv`, using `${f%.log}` for the new name",detail:"Put the old name in a variable first. Typing the new name by hand does not count.",type:"simulated_state",condition:"exists(/home/learner/logs/gate-2026-12-02.txt) && gone(/home/learner/logs/gate-2026-12-02.log) && typed(/^mv\\b.*\\$\\{\\w+%\\.?(log|\\*)\\}/)",see:{t:"Removing patterns",id:"s-removing-patterns"},near:[{k:"cmd",re:"^mv\\s+\\S+\\s+\\S*gate-2026-12-02\\.txt",fl:"",html:"That works, but the point is to build the new name from the old one with <code>${f%.log}</code>."},{k:"if",cond:"exists(/home/learner/logs/gate-2026-12-02.txt)",html:"The file has its new name. Do it with <code>mv &quot;$f&quot; &quot;${f%.log}.txt&quot;</code> so the task counts. Rename it back first."}],hints:["Store the old name in <code>f</code>, then <code>mv</code> it to a name built from <code>$f</code>.","The new name is <code>&quot;${f%.log}.txt&quot;</code>. From your home folder the old one is <code>logs/gate-2026-12-02.log</code>.","<code>f=logs/gate-2026-12-02.log</code>, then <code>mv &quot;$f&quot; &quot;${f%.log}.txt&quot;</code>."],learnHtml:"<code>${f%.log}</code> is the name without its extension, so <code>&quot;${f%.log}.txt&quot;</code> is the new name. No <code>sed</code>, no <code>basename</code>, no typing mistakes, and with quotes it works for names with spaces too.",answer:{cmds:["f=logs/gate-2026-12-02.log",'mv "$f" "${f%.log}.txt"']},titleHtml:"In <code>~/logs</code>, rename <code>gate-2026-12-02.log</code> to <code>gate-2026-12-02.txt</code> with <code>mv</code>, using <code>${f%.log}</code> for the new name",detailHtml:"Put the old name in a variable first. Typing the new name by hand does not count."},{id:"where",title:"Write `scripts/where.sh`. For `/srv/manifests/2026/today.csv` it prints `folder: /srv/manifests/2026` and then `file: today.csv`. No `basename` or `dirname` allowed.",type:"simulated_state",condition:"exists(/home/learner/scripts/where.sh) && !has(/home/learner/scripts/where.sh, /basename|dirname/) && said(/where\\.sh\\s+\\/srv\\/manifests\\/2026\\/today\\.csv/, /folder: \\/srv\\/manifests\\/2026\\s*\\nfile: today\\.csv/)",see:{t:"Removing patterns",id:"s-removing-patterns"},near:[{k:"if",cond:"has(/home/learner/scripts/where.sh, /basename|dirname/)",html:"The task is to do it without those programs. Use <code>${1%/*}</code> and <code>${1##*/}</code>."},{k:"cmd",re:"^\\.?\\/?scripts\\/where\\.sh",fl:"",html:"If it says Permission denied, run it with <code>bash scripts/where.sh ...</code> or <code>chmod +x</code> it first."},{k:"if",cond:"has(/home/learner/scripts/where.sh, /\\$\\{1#\\*\\/\\}/)",html:"One <code>#</code> removes only up to the first slash. Use <code>##</code> for the longest match."}],hints:["Create the file with two <code>echo</code> lines, one for the folder and one for the name. <code>$1</code> is the path.","The folder is <code>${1%/*}</code>, the name is <code>${1##*/}</code>.","Write <code>#!/bin/bash</code>, <code>echo &quot;folder: ${1%/*}&quot;</code> and <code>echo &quot;file: ${1##*/}&quot;</code> into <code>scripts/where.sh</code>, then run <code>bash scripts/where.sh /srv/manifests/2026/today.csv</code>."],learnHtml:"<code>${1%/*}</code> cuts the last slash and everything after it, which leaves the folder. <code>${1##*/}</code> cuts everything up to the last slash, which leaves the file name. Both run inside bash, so they are fast even in a loop over thousands of paths.",answer:{cmds:['printf \'#!/bin/bash\\necho "folder: ${1%%/*}"\\necho "file: ${1##*/}"\\n\' > scripts/where.sh',"bash scripts/where.sh /srv/manifests/2026/today.csv"]},titleHtml:"Write <code>scripts/where.sh</code>. For <code>/srv/manifests/2026/today.csv</code> it prints <code>folder: /srv/manifests/2026</code> and then <code>file: today.csv</code>. No <code>basename</code> or <code>dirname</code> allowed."},{id:"code",title:'Write `scripts/code.sh`. `scripts/code.sh "hlxu 448120"` prints `HLXU448120 owner=HLXU serial=448120`, and without an argument it stops with a usage message from `${1:?...}`.',detail:"Run it both ways to prove it.",type:"simulated_state",condition:`has(/home/learner/scripts/code.sh, /\\$\\{1:\\?/) && said(/code\\.sh\\s+["']hlxu 448120["']/, /^HLXU448120 owner=HLXU serial=448120\\s*$/m) && said(/code\\.sh\\s*$/, /line \\d+: 1: /)`,see:{t:"Default values",id:"s-default-values"},near:[{k:"cmd",re:"code\\.sh\\s+hlxu 448120",fl:"",html:"Without quotes the code is two arguments, and <code>$1</code> is only hlxu. Write <code>&quot;hlxu 448120&quot;</code>."},{k:"if",cond:"has(/home/learner/scripts/code.sh, /\\$\\{1:-/)",html:"<code>:-</code> gives a default and carries on. <code>:?</code> is the one that stops with a message."},{k:"if",cond:"exists(/home/learner/scripts/code.sh) && !has(/home/learner/scripts/code.sh, /\\$\\{1:\\?/)",html:"The script also needs <code>${1:?...}</code>, so that it refuses to run without a code."}],hints:["Start with <code>code=${1:?usage: code.sh CONTAINER}</code>. Then change <code>code</code> step by step: capitals, no spaces.","<code>code=${code^^}</code> and <code>code=${code// /}</code>. Then the owner is <code>${code:0:4}</code> and the serial <code>${code:4}</code>.","Lines: <code>#!/bin/bash</code>, <code>code=${1:?usage: code.sh CONTAINER}</code>, <code>code=${code^^}</code>, <code>code=${code// /}</code>, <code>echo &quot;$code owner=${code:0:4} serial=${code:4}&quot;</code>. Run <code>bash scripts/code.sh &quot;hlxu 448120&quot;</code> and <code>bash scripts/code.sh</code>."],learnHtml:"<code>${1:?message}</code> stops a script that got no argument, with the name and your message, before it does anything wrong. <code>^^</code> turns the code to capitals, <code>${code// /}</code> removes every space, and substrings cut out the owner (4 letters) and the serial number.",answer:{cmds:["printf '#!/bin/bash\\ncode=${1:?usage: code.sh CONTAINER}\\ncode=${code^^}\\ncode=${code// /}\\necho \"$code owner=${code:0:4} serial=${code:4}\"\\n' > scripts/code.sh",'bash scripts/code.sh "hlxu 448120"',"bash scripts/code.sh"]},titleHtml:"Write <code>scripts/code.sh</code>. <code>scripts/code.sh &quot;hlxu 448120&quot;</code> prints <code>HLXU448120 owner=HLXU serial=448120</code>, and without an argument it stops with a usage message from <code>${1:?...}</code>.",detailHtml:"Run it both ways to prove it."},{id:"export",title:"Set `HARBOUR_SITE=berth4` and run `scripts/site.sh`. It still says unknown. Make the script see the value.",type:"simulated_state",condition:"said(/site\\.sh/, /site is unknown/) && said(/site\\.sh/, /site is berth4/)",see:{t:"Environment and export",id:"s-environment-and-export"},near:[{k:"cmd",re:"^source\\s+\\S*site\\.sh|^\\.\\s+\\S*site\\.sh",fl:"",html:"Sourcing runs it in your own shell, so it sees everything. The task is to hand the value to a child process: use <code>export</code>."},{k:"cmd",re:"^export\\s+\\$",fl:"",html:"<code>export</code> wants the name, without the <code>$</code>: <code>export HARBOUR_SITE</code>."}],hints:["Set the variable and run the script first, to see it fail.","One word in front of the assignment puts the variable into the environment.","<code>HARBOUR_SITE=berth4</code>, <code>scripts/site.sh</code> (unknown), then <code>export HARBOUR_SITE</code>, and <code>scripts/site.sh</code> prints site is berth4."],learnHtml:"A plain assignment makes a shell variable, which stays in your shell. A script is a new process and only gets a copy of the <strong>environment</strong>. <code>export</code> moves the variable there. Note that the script itself uses <code>${HARBOUR_SITE:-unknown}</code> as a default.",answer:{cmds:["HARBOUR_SITE=berth4","./scripts/site.sh","export HARBOUR_SITE","./scripts/site.sh"]},titleHtml:"Set <code>HARBOUR_SITE=berth4</code> and run <code>scripts/site.sh</code>. It still says unknown. Make the script see the value."},{id:"printfv",title:"Use `printf -v` to store `BERTH-04` in a variable called `label`, built from the number `4`, then print `$label`",type:"simulated_state",condition:"typed(/^printf -v label\\b.*%0?2d/) && said(/^echo\\b.*\\$\\{?label\\b/, /^BERTH-04\\s*$/)",see:{t:"declare, readonly and printf -v",id:"s-declare-readonly-and-printf-v"},near:[{k:"cmd",re:"^label=\\$\\(printf",fl:"",html:"That works too, but it starts a subshell. The task asks for <code>printf -v label ...</code>."},{k:"cmd",re:"^printf\\s+'BERTH",fl:"",html:"That prints it. Put <code>-v label</code> before the format to store it instead."}],hints:["The format is <code>&#39;BERTH-%02d&#39;</code> and the number is 4.","<code>printf -v label &#39;BERTH-%02d&#39; 4</code>, then <code>echo &quot;$label&quot;</code>.","<code>printf -v label &#39;BERTH-%02d&#39; 4</code> stores it. <code>echo &quot;$label&quot;</code> prints BERTH-04."],learnHtml:"<code>printf -v name</code> stores the formatted text in a variable instead of printing it. <code>%02d</code> pads a number to two digits with zeros, which is how you build file names that sort well, like BERTH-04 before BERTH-10.",answer:{cmds:["printf -v label 'BERTH-%02d' 4",'echo "$label"']},titleHtml:"Use <code>printf -v</code> to store <code>BERTH-04</code> in a variable called <code>label</code>, built from the number <code>4</code>, then print <code>$label</code>"},{id:"ro",title:"Make `PORT=4` read-only, then try `PORT=5`. What does the error message end with?",type:"answer_submitted",prompt:"End of the message",accept:["readonly variable","/^(bash: )?(port: )?readonly variable$/"],see:{t:"declare, readonly and printf -v",id:"s-declare-readonly-and-printf-v"},near:[{k:"ans",v:"PORT",html:"That is the name in the middle. What comes after it?"},{k:"ans",v:"5",html:"The new value was refused. Copy the end of the message."},{k:"ans",v:"4",html:"That is the value it keeps. The task asks for the message."}],hints:["<code>readonly PORT=4</code>, then try to assign a new value.","Read the end of the error line, after the name.","<code>readonly PORT=4; PORT=5</code> prints bash: PORT: <strong>readonly variable</strong>."],learnHtml:"<code>readonly</code> locks a variable: no new value, no <code>unset</code>, until the shell ends. Scripts use it for settings that must not change halfway, like the port or the folder a cleanup is allowed to touch.",answer:{v:"readonly variable"},titleHtml:"Make <code>PORT=4</code> read-only, then try <code>PORT=5</code>. What does the error message end with?"}],flags:[],quiz:[{id:"q1",prompt:"Why does `place = berth4` fail?",options:["berth4 needs quotes","Assignments need the word let","Variable names must be upper case","With spaces, bash runs a command called place with two arguments"],correct:3,explanation:"An assignment is one word with no spaces around the `=`. Anything else is read as a command and its arguments.",promptHtml:"Why does <code>place = berth4</code> fail?",optionsHtml:["berth4 needs quotes","Assignments need the word let","Variable names must be upper case","With spaces, bash runs a command called place with two arguments"],explHtml:"An assignment is one word with no spaces around the <code>=</code>. Anything else is read as a command and its arguments."},{id:"q2",prompt:'`f="berth 4.log"` and then `rm $f`. What does rm try to delete?',options:["Two files, berth and 4.log","Nothing, it refuses","Every file in the folder","The file berth 4.log"],correct:0,explanation:'Without quotes the value is split at the space into two words. With `rm "$f"` it stays one name, which is why variables are almost always quoted.',promptHtml:"<code>f=&quot;berth 4.log&quot;</code> and then <code>rm $f</code>. What does rm try to delete?",optionsHtml:["Two files, berth and 4.log","Nothing, it refuses","Every file in the folder","The file berth 4.log"],explHtml:"Without quotes the value is split at the space into two words. With <code>rm &quot;$f&quot;</code> it stays one name, which is why variables are almost always quoted."},{id:"q3",prompt:"Which expansion turns `/srv/manifests/today.csv` into `today.csv`?",options:["`${p##*/}`","`${p%/*}`","`${p%%/*}`","`${p#*/}`"],correct:0,explanation:"`##` removes the longest match from the front, here everything up to the last slash. `${p%/*}` removes the end and gives the folder.",promptHtml:"Which expansion turns <code>/srv/manifests/today.csv</code> into <code>today.csv</code>?",optionsHtml:["<code>${p##*/}</code>","<code>${p%/*}</code>","<code>${p%%/*}</code>","<code>${p#*/}</code>"],explHtml:"<code>##</code> removes the longest match from the front, here everything up to the last slash. <code>${p%/*}</code> removes the end and gives the folder."},{id:"q4",prompt:"What does `echo $(( 7 / 2 ))` print in bash?",options:["3.5","4","3","An error"],correct:2,explanation:"bash only does whole numbers and drops what is left after a division. For decimals use a program like `awk` or `bc`.",promptHtml:"What does <code>echo $(( 7 / 2 ))</code> print in bash?",optionsHtml:["3.5","4","3","An error"],explHtml:"bash only does whole numbers and drops what is left after a division. For decimals use a program like <code>awk</code> or <code>bc</code>."},{id:"q5",prompt:"You set `SITE=berth4` and run a script that prints `$SITE`. It prints nothing. Why?",options:["SITE is a reserved name","Scripts cannot read variables","The script needs sudo","SITE is a shell variable; only exported variables go to child processes"],correct:3,explanation:"`export SITE` puts it into the environment, which every program you start gets a copy of. `SITE=berth4 ./script.sh` does the same for one command.",promptHtml:"You set <code>SITE=berth4</code> and run a script that prints <code>$SITE</code>. It prints nothing. Why?",optionsHtml:["SITE is a reserved name","Scripts cannot read variables","The script needs sudo","SITE is a shell variable; only exported variables go to child processes"],explHtml:"<code>export SITE</code> puts it into the environment, which every program you start gets a copy of. <code>SITE=berth4 ./script.sh</code> does the same for one command."}],groups:[{title:"Quotes decide",checks:["assign","single","count","quotefix","subst","math","octal","strip","rename","where","code","export","printfv","ro"]}],walk:`<ol>
<li><code>place=&quot;berth 4&quot;</code>, then <code>echo &quot;Ship goes to $place&quot;</code>.</li>
<li><code>echo &#39;Hello $USER&#39;</code> prints Hello $USER, untouched.</li>
<li><code>scripts/lines.sh &quot;/srv/reports/berth 4 summary.txt&quot;</code>: wc cannot find 3 names. Change the last line to <code>wc -l &quot;$report&quot;</code> and it prints 6.</li>
<li><code>n=$(wc -l &lt; logs/crane-2026-12-02.log)</code>, then <code>echo &quot;$n&quot;</code> prints 7.</li>
<li><code>$(( (21 + 19 + 24) / 3 ))</code> is 21: 64 / 3 without the rest.</li>
<li>In <code>nextmonth.sh</code>, write <code>$(( 10#$m % 12 + 1 ))</code>. Then <code>scripts/nextmonth.sh 2026-08-15</code> prints next month: 9.</li>
<li><code>f=crane-2026-12-02.log; echo \${f%%-*}</code> prints crane.</li>
<li><code>f=logs/gate-2026-12-02.log; mv &quot;$f&quot; &quot;\${f%.log}.txt&quot;</code>.</li>
<li><code>where.sh</code>: <code>echo &quot;folder: \${1%/*}&quot;</code> and <code>echo &quot;file: \${1##*/}&quot;</code>.</li>
<li><code>code.sh</code>: <code>code=\${1:?usage: code.sh CONTAINER}</code>, <code>code=\${code^^}</code>, <code>code=\${code// /}</code>, <code>echo &quot;$code owner=\${code:0:4} serial=\${code:4}&quot;</code>.</li>
<li><code>export HARBOUR_SITE=berth4</code>, then <code>scripts/site.sh</code> prints site is berth4.</li>
<li><code>printf -v label &#39;BERTH-%02d&#39; 4; echo &quot;$label&quot;</code>.</li>
<li><code>readonly PORT=4; PORT=5</code> prints bash: PORT: readonly variable.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to assign variables, and the one rule about spaces</li>
<li>What single quotes, double quotes and no quotes do, and the bug that word splitting causes</li>
<li>Command substitution and whole-number arithmetic</li>
<li>Parameter expansion: defaults, length, substrings, trimming, replacing and case</li>
<li><code>declare</code>, <code>readonly</code>, <code>printf -v</code>, and the difference between shell and environment variables</li>
</ul>
<h2 id="s-variables-and-assignment">Variables and assignment</h2>
<pre><code class="language-bash">site=berth4         # no spaces
place=&quot;berth 4&quot;     # keeps the space
echo &quot;$site&quot;        # use it with $
echo &quot;\${site}_old&quot;  # name ends at }
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You type</th>
<th>bash understands</th>
</tr>
</thead>
<tbody><tr>
<td><code>site=berth4</code></td>
<td>Store berth4 in site</td>
</tr>
<tr>
<td><code>site = berth4</code></td>
<td>Run a command called <code>site</code> with the arguments <code>=</code> and <code>berth4</code></td>
</tr>
<tr>
<td><code>site=berth 4</code></td>
<td>Run the command <code>4</code> with site=berth set just for it</td>
</tr>
<tr>
<td><code>echo $site_old</code></td>
<td>The variable <code>site_old</code>, which is empty</td>
</tr>
</tbody></table></div>
<p>Names are letters, digits and <code>_</code>, and they cannot start with a digit. Upper case is the custom for environment variables (<code>PATH</code>, <code>HOME</code>), lower case for your own, so that you never overwrite one by accident.</p>
<h2 id="s-quotes">Quotes</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th><code>$var</code> and <code>$( )</code> inside</th>
<th>Spaces and <code>*</code></th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>&#39;single&#39;</code></td>
<td>Not expanded, printed as typed</td>
<td>Kept</td>
<td><code>&#39;Cost: $5&#39;</code></td>
</tr>
<tr>
<td><code>&quot;double&quot;</code></td>
<td>Expanded</td>
<td>Kept</td>
<td><code>&quot;Ship goes to $place&quot;</code></td>
</tr>
<tr>
<td>no quotes</td>
<td>Expanded</td>
<td>Split into words, <code>*</code> becomes file names</td>
<td><code>$place</code></td>
</tr>
<tr>
<td><code>$&#39;...&#39;</code></td>
<td>Not expanded, but <code>\\n</code>, <code>\\t</code>, <code>\\e</code> become real characters</td>
<td>Kept</td>
<td><code>$&#39;a\\tb&#39;</code></td>
</tr>
</tbody></table></div>
<p>Inside double quotes, <code>\\$</code>, <code>\\&quot;</code> and <code>\\\\</code> stand for the character itself. To put a single quote inside single quotes, close them first: <code>&#39;it&#39;\\&#39;&#39;s&#39;</code>, or use <code>&quot;it&#39;s&quot;</code>.</p>
<h2 id="s-word-splitting">Word splitting</h2>
<p>After bash replaces <code>$var</code> with its value, it splits that value at spaces, tabs and new lines (the characters in <code>IFS</code>), and then expands <code>*</code> and <code>?</code> into file names. Quotes stop both.</p>
<pre><code class="language-bash">report=&quot;/srv/reports/berth 4 summary.txt&quot;
wc -l $report     # 3 names for wc
wc -l &quot;$report&quot;   # 1 name
</code></pre>
<p>The rule that saves you most bugs: <strong>put double quotes around every <code>$</code></strong>, unless you want splitting on purpose. That includes <code>&quot;$@&quot;</code> and <code>&quot;$(cmd)&quot;</code>. An attacker who can choose a file name can choose one with spaces or a <code>*</code> in it.</p>
<h2 id="s-command-substitution">Command substitution</h2>
<p><code>$(command)</code> runs the command and puts its output in place, with the last new lines removed.</p>
<pre><code class="language-bash">today=$(date +%F)       # 2026-12-02
n=$(wc -l &lt; crane.log)  # only the number
echo &quot;Report of $(hostname) on $today&quot;
</code></pre>
<p><code>wc -l file</code> prints the number and the name. With <code>&lt; file</code> wc reads from its input, does not know the name and prints only the number. The old form with backticks does the same, but cannot be nested without escapes, so prefer <code>$( )</code>.</p>
<h2 id="s-arithmetic">Arithmetic</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th>Does</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>$(( expr ))</code></td>
<td>Calculates and puts the result in place</td>
<td><code>echo $(( 7 / 2 ))</code> gives 3</td>
</tr>
<tr>
<td><code>(( expr ))</code></td>
<td>Calculates, no output, exit code 0 unless the result is 0</td>
<td><code>(( n++ ))</code></td>
</tr>
<tr>
<td><code>let n=n+1</code></td>
<td>The old form of <code>(( ))</code></td>
<td></td>
</tr>
<tr>
<td><code>declare -i n</code></td>
<td>Every assignment to n is calculated</td>
<td><code>n=&quot;3+4&quot;</code> stores 7</td>
</tr>
</tbody></table></div>
<p>Operators: <code>+ - * / % **</code>, <code>++ --</code>, <code>+= -=</code>, comparisons and <code>? :</code>. Inside <code>(( ))</code> you can leave out the <code>$</code> of variable names.</p>
<ul>
<li><strong>Whole numbers only.</strong> <code>7 / 2</code> is 3, <code>$(( 7.5 * 2 ))</code> is a syntax error. Use <code>awk</code> or <code>bc</code> for decimals.</li>
<li><strong>64 bits.</strong> The largest number is 9223372036854775807. One more, and real bash wraps round to the most negative number without a warning.</li>
<li><strong>A leading 0 means octal.</strong> <code>$(( 08 + 1 ))</code> fails with &quot;value too great for base&quot;, which bites with months and days from <code>date</code>. Write <code>10#08</code> to say base 10. <code>16#ff</code> and <code>2#101</code> work the same way, and <code>0x1f</code> is hex.</li>
<li><code>n=$a+1</code> does no maths at all: it stores the text <code>5+1</code>.</li>
</ul>
<h2 id="s-default-values">Default values</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th>When <code>v</code> is unset or empty</th>
</tr>
</thead>
<tbody><tr>
<td><code>\${v:-text}</code></td>
<td>Use text, leave v as it is</td>
</tr>
<tr>
<td><code>\${v:=text}</code></td>
<td>Use text and also store it in v</td>
</tr>
<tr>
<td><code>\${v:?message}</code></td>
<td>Print <code>name: message</code> and stop the script</td>
</tr>
<tr>
<td><code>\${v:+text}</code></td>
<td>The opposite: text only when v <strong>has</strong> a value</td>
</tr>
</tbody></table></div>
<p>Without the colon (<code>\${v-text}</code>), only an unset variable counts, not an empty one. <code>\${1:?usage: code.sh CONTAINER}</code> is the shortest way to make a script refuse to run without its argument, and it works together with <code>set -u</code>.</p>
<h2 id="s-length-and-substrings">Length and substrings</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th><code>f=crane-2026-12-02.log</code> gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>\${#f}</code></td>
<td>20, the length</td>
</tr>
<tr>
<td><code>\${f:0:5}</code></td>
<td><code>crane</code>, 5 characters from position 0</td>
</tr>
<tr>
<td><code>\${f:6:10}</code></td>
<td><code>2026-12-02</code></td>
</tr>
<tr>
<td><code>\${f:6}</code></td>
<td><code>2026-12-02.log</code>, from 6 to the end</td>
</tr>
<tr>
<td><code>\${f: -3}</code></td>
<td><code>log</code>, the last 3. The space keeps it apart from <code>:-</code></td>
</tr>
<tr>
<td><code>\${f:(-6):2}</code></td>
<td><code>02</code>, 2 characters from 6 before the end</td>
</tr>
</tbody></table></div>
<p>Positions start at 0.</p>
<h2 id="s-removing-patterns">Removing patterns</h2>
<p>The patterns are the same as for file names: <code>*</code> any text, <code>?</code> one character, <code>[0-9]</code> one of a set.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th>Removes</th>
<th><code>p=/srv/manifests/2026/today.csv</code> gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>\${p#*/}</code></td>
<td>The shortest match at the start</td>
<td><code>srv/manifests/2026/today.csv</code></td>
</tr>
<tr>
<td><code>\${p##*/}</code></td>
<td>The longest match at the start</td>
<td><code>today.csv</code>, like <code>basename</code></td>
</tr>
<tr>
<td><code>\${p%/*}</code></td>
<td>The shortest match at the end</td>
<td><code>/srv/manifests/2026</code>, like <code>dirname</code></td>
</tr>
<tr>
<td><code>\${p%%.*}</code></td>
<td>The longest match at the end</td>
<td><code>/srv/manifests/2026/today</code></td>
</tr>
</tbody></table></div>
<p><code>#</code> is on the left of <code>$</code> on a US keyboard and cuts the front, <code>%</code> is on the right and cuts the end. One sign is shortest, two are longest. With these, renaming needs no extra program:</p>
<pre><code class="language-bash">f=gate-2026-12-02.log
mv &quot;$f&quot; &quot;\${f%.log}.txt&quot;   # gate-2026-12-02.txt
</code></pre>
<p>For a name without any slash, <code>\${p%/*}</code> returns the name unchanged, where <code>dirname</code> would say <code>.</code>. Check for that case when it matters.</p>
<h2 id="s-search-and-replace">Search and replace</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th><code>v=&quot;HLXU 448120 HLXU&quot;</code> gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>\${v/HLXU/MSKU}</code></td>
<td>The first match: <code>MSKU 448120 HLXU</code></td>
</tr>
<tr>
<td><code>\${v//HLXU/MSKU}</code></td>
<td>Every match: <code>MSKU 448120 MSKU</code></td>
</tr>
<tr>
<td><code>\${v// /}</code></td>
<td>Every space removed: <code>HLXU448120HLXU</code></td>
</tr>
<tr>
<td><code>\${v/#HLXU/X}</code></td>
<td>Only at the start</td>
</tr>
<tr>
<td><code>\${v/%HLXU/X}</code></td>
<td>Only at the end</td>
</tr>
</tbody></table></div>
<h2 id="s-upper-and-lower-case">Upper and lower case</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th><code>v=hlxu</code> gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>\${v^^}</code></td>
<td><code>HLXU</code>, all upper</td>
</tr>
<tr>
<td><code>\${v^}</code></td>
<td><code>Hlxu</code>, the first letter</td>
</tr>
<tr>
<td><code>\${v,,}</code></td>
<td>all lower</td>
</tr>
<tr>
<td><code>declare -u v</code> / <code>declare -l v</code></td>
<td>Every value stored in v is turned to upper or lower case</td>
</tr>
</tbody></table></div>
<h2 id="s-more-forms">More forms</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>\${!ref}</code></td>
<td>Indirect: the value of the variable whose <strong>name</strong> is in ref. With <code>ref=place</code>, <code>\${!ref}</code> is the value of place</td>
</tr>
<tr>
<td><code>\${v@Q}</code></td>
<td>The value quoted so that it can be pasted back into bash</td>
</tr>
<tr>
<td><code>$&#39;tab\\there&#39;</code></td>
<td>A real tab. Also <code>\\n</code>, <code>\\e</code> (escape for colours) and <code>\\x41</code></td>
</tr>
</tbody></table></div>
<h2 id="s-declare-readonly-and-printf-v">declare, readonly and printf -v</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>declare -p v</code></td>
<td>Shows how v is defined, with its flags</td>
</tr>
<tr>
<td><code>declare -i n</code></td>
<td>Integer: assignments are calculated</td>
</tr>
<tr>
<td><code>readonly PORT=4</code> or <code>declare -r PORT=4</code></td>
<td>Cannot be changed or unset any more. Trying gives &quot;PORT: readonly variable&quot;</td>
</tr>
<tr>
<td><code>printf -v label &#39;BERTH-%02d&#39; 4</code></td>
<td>Stores the formatted text in label instead of printing it</td>
</tr>
<tr>
<td><code>unset v</code></td>
<td>Removes the variable</td>
</tr>
</tbody></table></div>
<p><code>printf -v</code> is quicker than <code>label=$(printf ...)</code> because no subshell is started, and it keeps trailing new lines. <code>%02d</code> pads a number with zeros to 2 digits, <code>%-8s</code> pads text on the right to 8 characters.</p>
<h2 id="s-environment-and-export">Environment and export</h2>
<p>A <strong>shell variable</strong> lives only in your shell. An <strong>environment variable</strong> is copied into every program that the shell starts, scripts included.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>HARBOUR_SITE=berth4</code></td>
<td>A shell variable. Child programs do not see it</td>
</tr>
<tr>
<td><code>export HARBOUR_SITE</code></td>
<td>Puts it into the environment</td>
</tr>
<tr>
<td><code>export HARBOUR_SITE=berth4</code></td>
<td>Both in one go</td>
</tr>
<tr>
<td><code>HARBOUR_SITE=berth4 ./site.sh</code></td>
<td>Only for this one command</td>
</tr>
<tr>
<td><code>env</code> or <code>printenv</code></td>
<td>Lists the environment</td>
</tr>
<tr>
<td><code>declare -x</code></td>
<td>Lists exported variables, in bash&#39;s own format</td>
</tr>
</tbody></table></div>
<p>A child gets a <strong>copy</strong>. Whatever a script changes in its environment is gone when it ends, and the parent never sees it. That is why settings are loaded with <code>source</code>.</p>
`,module:"05-scripting",rabbits:[{id:"l02-gangnam",title:"The video that outgrew its counter",story:"2,147,483,647 is the largest number a signed 32-bit counter can hold. In December 2014 the Gangnam Style video got close to that many views, and YouTube moved its counter to 64 bits. bash uses 64 bits for $(( )) too, so it can count to 9,223,372,036,854,775,807.",clue:"Ask bash for the largest number that fits in 31 bits: `$(( 2**31 - 1 ))`.",when:"tried(/2147483647|2\\s*\\*\\*\\s*31\\b/)",link:["The 32-bit limit","https://en.wikipedia.org/wiki/2,147,483,647"],clueHtml:"Ask bash for the largest number that fits in 31 bits: <code>$(( 2**31 - 1 ))</code>."},{id:"l02-shellshock",title:"A function in the environment",story:"In September 2014 Stephane Chazelas found that bash ran any commands written after a function definition in an environment variable. Web servers put request headers into environment variables for CGI scripts, so one request could run commands on the server. It was named Shellshock. Your bash is patched.",clue:"Give a new bash an environment variable whose value starts like a function, with `'() {'`.",when:"tried(/\\w+='\\(\\)\\s*\\{/)",link:["Shellshock","https://en.wikipedia.org/wiki/Shellshock_(software_bug)"],clueHtml:"Give a new bash an environment variable whose value starts like a function, with <code>&#39;() {&#39;</code>."},{id:"l02-vt100",title:"Colours from 1978",story:"`$'\\e[31m'` makes the text red because of the DEC VT100, a terminal from 1978. It followed the ANSI standard for escape codes, and it sold so well that every terminal program since, the one in front of you included, still understands the same codes.",clue:"Print something in red with `$'\\e[31m'` and switch back with `$'\\e[0m'`.",when:"tried(/\\\\e\\[\\d|\\\\033\\[\\d|\\\\x1b\\[\\d/)",link:["The VT100","https://en.wikipedia.org/wiki/VT100"],clueHtml:"Print something in red with <code>$&#39;\\e[31m&#39;</code> and switch back with <code>$&#39;\\e[0m&#39;</code>."}]},{schema_version:1,id:"03-tests-and-decisions",title:"Tests and decisions",summary:"Let scripts decide. Test strings, numbers and files, match patterns and regular expressions, and pick the right branch with if and case.",track:"core",difficulty:"intermediate",estimated_minutes:40,tags:["bash","if","test","conditions","regex","case"],objectives:["Use exit codes as true and false","Choose between test and [[ ]] and explain why [[ ]] is safer","Compare strings and numbers and test files","Match patterns and regular expressions and read BASH_REMATCH","Avoid the trap in a && b || c","Dispatch with case"],standards:{mitre_attack:["T1059.004"],nist:["NICE K0068","SP 800-53 SI-10"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","editor","files","guide"],open:["terminal"],files:[{path:"/home/learner/scripts/check-target.sh",mode:"755",content:`#!/bin/bash
# Refuse to back up when nobody said where to
target=$BACKUP_TARGET
if [ $target = "" ]; then
  echo "BACKUP_TARGET is not set"
  exit 1
fi
echo "Backing up to $target"
`,age:5},{path:"/home/learner/scripts/hosts.txt",mode:"644",content:`10.20.4.17
198.51.100.23
10.200.1.5
10.20.0.1
203.0.113.50
`,age:3},{path:"/home/learner/scripts/zone.sh",mode:"755",content:`#!/bin/bash
# Sort the hosts in hosts.txt into internal and external.
# Internal means 10.20.x.x, the Harbourline network.
while read -r host; do
  # TODO: print "internal $host" or "external $host"
  echo "unknown $host"
done < /home/learner/scripts/hosts.txt
`,age:3},{path:"/srv/drop/manifest.csv",owner:"root",mode:"644",content:`container,berth,weight_t
HLXU 448120,4,21.4
HLXU 448133,4,19.8
CSQU 300271,2,24.0
`,age:0},{path:"/srv/drop/upload.csv",owner:"root",mode:"644",content:"",age:0},{path:"/srv/drop/customs.csv",owner:"root",mode:"600",content:`container,declared_value_eur
HLXU 448120,182000
`,age:0},{path:"/srv/backup/manifest.csv",owner:"root",mode:"644",content:`container,berth,weight_t
HLXU 448120,4,21.4
`,age:3},{path:"/var/log/harbour/gate.log",owner:"root",mode:"644",content:`gate3 [02/Dec/2026:05:41:07] OPEN truck 7702 HLXU 448120
gate3 [02/Dec/2026:05:47:19] OPEN truck 7745 HLXU 448133
gate3 [02/Dec/2026:05:52:40] DENY truck 7781 no booking
gate3 [02/Dec/2026:06:03:55] OPEN truck 7790 CSQU 300271
gate3 [02/Dec/2026:06:31:12] DENY truck 7781 no booking
`,age:0}]},checks:[{id:"truth",title:"`(( ))` counts a result of 0 as false. Which exit code does `(( 3 - 3 ))` leave in `$?`?",type:"answer_submitted",prompt:"Exit code",accept:["1"],see:{t:"Exit codes as truth",id:"s-exit-codes-as-truth"},near:[{k:"ans",v:"0",html:"0 is the result of the sum. The exit code is the opposite: run <code>(( 3 - 3 )); echo $?</code>."},{k:"ans",v:"2",html:"2 means a syntax error. Type it exactly: <code>(( 3 - 3 ))</code>, then <code>echo $?</code>."}],hints:["Run the sum, then read <code>$?</code> straight away.","3 - 3 is 0, and for <code>(( ))</code> a result of 0 is false. False is not 0 in <code>$?</code>.","<code>(( 3 - 3 )); echo $?</code> prints <strong>1</strong>."],learnHtml:"<code>(( ))</code> does a sum and turns the result into an exit code: a result that is not 0 gives exit code 0 (true), and a result of 0 gives exit code 1 (false). That is why <code>(( count ))</code> reads as &quot;if count is not zero&quot;.",answer:{v:"1"},titleHtml:"<code>(( ))</code> counts a result of 0 as false. Which exit code does <code>(( 3 - 3 ))</code> leave in <code>$?</code>?"},{id:"load",title:"Write `scripts/load.sh`. It prints `heavy` for a load over 30 tonnes, `normal` for over 10, and `light` for the rest. Prove it with 35, 12 and 4.",type:"simulated_state",condition:"said(/load\\.sh\\s+35\\s*$/, /^heavy\\s*$/) && said(/load\\.sh\\s+12\\s*$/, /^normal\\s*$/) && said(/load\\.sh\\s+4\\s*$/, /^light\\s*$/)",see:{t:"if, elif and else",id:"s-if-elif-and-else"},near:[{k:"if",cond:"printed(/^normal\\s*$/) && has(/home/learner/scripts/load.sh, /10[\\s\\S]*30/)",html:"If 35 says normal, the test for 10 comes first and wins. Put the test for over 30 at the top."},{k:"cmd",re:"^\\.?\\/?scripts\\/load\\.sh",fl:"",html:"If it says Permission denied, run it with <code>bash scripts/load.sh 35</code> or <code>chmod +x</code> it."},{k:"if",cond:"has(/home/learner/scripts/load.sh, /\\[ \\$1 > /)",html:"Inside <code>[ ]</code>, <code>&gt;</code> is a redirection that creates a file. Use <code>-gt</code>, or <code>(( $1 &gt; 30 ))</code>."}],hints:["Create <code>scripts/load.sh</code> with an <code>if</code>, one <code>elif</code> and an <code>else</code>. The load is <code>$1</code>.","<code>if (( $1 &gt; 30 )); then echo heavy; elif (( $1 &gt; 10 )); then echo normal; else echo light; fi</code>","Write <code>#!/bin/bash</code> and that <code>if</code> into <code>scripts/load.sh</code>, then run <code>bash scripts/load.sh 35</code>, <code>bash scripts/load.sh 12</code> and <code>bash scripts/load.sh 4</code>."],learnHtml:"<code>elif</code> adds a second test that only runs when the first one was false, and <code>else</code> catches everything left. The order matters: test for over 30 before over 10, or every heavy load would also count as normal.",answer:{cmds:["printf '#!/bin/bash\\nif (( $1 > 30 )); then\\n  echo heavy\\nelif (( $1 > 10 )); then\\n  echo normal\\nelse\\n  echo light\\nfi\\n' > scripts/load.sh","bash scripts/load.sh 35","bash scripts/load.sh 12","bash scripts/load.sh 4"]},titleHtml:"Write <code>scripts/load.sh</code>. It prints <code>heavy</code> for a load over 30 tonnes, <code>normal</code> for over 10, and <code>light</code> for the rest. Prove it with 35, 12 and 4."},{id:"empty",title:"Run `scripts/check-target.sh` without setting anything. `[` complains. What does its message end with?",type:"answer_submitted",prompt:"End of the message",accept:["unary operator expected","/^(.*\\[: )?(=: )?unary operator expected$/"],see:{t:"test, [ ] and [[ ]]",id:"s-test-and"},near:[{k:"ans",v:"BACKUP_TARGET is not set",html:"That is what it should say. Look at the error just before it does something else."},{k:"ans",v:"Backing up to",html:"That is the line after the error. The task asks for the error from <code>[</code>."}],hints:["Run the script and read the line that starts with the script name.","The message has the form <code>[: =: ...</code>. Copy what comes after the last colon.","It ends with <strong>unary operator expected</strong>."],learnHtml:"<code>[</code> is a command, so <code>$target</code> without quotes goes through word splitting. When the variable is empty it vanishes completely, and <code>[</code> sees only <code>= &quot;&quot;</code>. It expects something before the <code>=</code>, and says so.",answer:{v:"unary operator expected"},titleHtml:"Run <code>scripts/check-target.sh</code> without setting anything. <code>[</code> complains. What does its message end with?"},{id:"emptyfix",title:"Fix `check-target.sh` so that it stops with `BACKUP_TARGET is not set`, and still works with `BACKUP_TARGET=/srv/backup scripts/check-target.sh`",type:"simulated_state",condition:"!has(/home/learner/scripts/check-target.sh, /\\[ \\$target/) && said(/^\\S*check-target\\.sh\\s*$/, /BACKUP_TARGET is not set/) && said(/BACKUP_TARGET=\\S+\\s+\\S*check-target\\.sh/, /Backing up to \\/srv\\/backup/)",see:{t:"test, [ ] and [[ ]]",id:"s-test-and"},near:[{k:"if",cond:"has(/home/learner/scripts/check-target.sh, /\\[ \\$target/)",html:"Line 4 still starts with <code>[ $target</code>. Use <code>[[ -z $target ]]</code> or quote it: <code>[ -z &quot;$target&quot; ]</code>."},{k:"if",cond:"!has(/home/learner/scripts/check-target.sh, /\\[ \\$target/)",html:"The test is fixed. Run it once without and once with <code>BACKUP_TARGET=/srv/backup</code> in front."}],hints:["Change only the test on line 4. Keep the rest of the script.","Replace <code>[ $target = &quot;&quot; ]</code> with <code>[[ -z $target ]]</code>.","Line 4 becomes <code>if [[ -z $target ]]; then</code>. Run <code>scripts/check-target.sh</code>, then <code>BACKUP_TARGET=/srv/backup scripts/check-target.sh</code>."],learnHtml:"After the error, <code>[</code> returned 2, which counts as false, so the script went on and tried to back up to an empty path. <code>[[ -z $target ]]</code> says exactly what is meant and has no problem with an empty value. Quotes, <code>[ -z &quot;$target&quot; ]</code>, would also work.",answer:{cmds:[`sed -i 's/\\[ \\$target = "" \\]/[[ -z $target ]]/' scripts/check-target.sh`,"./scripts/check-target.sh","BACKUP_TARGET=/srv/backup ./scripts/check-target.sh"]},titleHtml:"Fix <code>check-target.sh</code> so that it stops with <code>BACKUP_TARGET is not set</code>, and still works with <code>BACKUP_TARGET=/srv/backup scripts/check-target.sh</code>"},{id:"order",title:"Berth 10 or berth 9? What does `[[ 10 < 9 ]] && echo yes || echo no` print?",type:"answer_submitted",prompt:"Output",accept:["yes"],see:{t:"String tests",id:"s-string-tests"},near:[{k:"ans",v:"no",html:"That is the answer for numbers. Run it: <code>[[ ]]</code> with <code>&lt;</code> compares text."}],hints:["Run it. Then try <code>(( 10 &lt; 9 )) &amp;&amp; echo yes || echo no</code> for comparison.","<code>[[ ]]</code> compares the two values as text, like <code>sort</code> without <code>-n</code>.","It prints <strong>yes</strong>, because &quot;1&quot; sorts before &quot;9&quot;."],learnHtml:"Inside <code>[[ ]]</code>, <code>&lt;</code> and <code>&gt;</code> compare text in sort order, one character at a time. The first characters are 1 and 9, and 1 sorts first, so &quot;10&quot; is less than &quot;9&quot;. For numbers use <code>-lt</code> or <code>(( ))</code>.",answer:{v:"yes"},titleHtml:"Berth 10 or berth 9? What does <code>[[ 10 &lt; 9 ]] &amp;&amp; echo yes || echo no</code> print?"},{id:"ready",title:"Write `scripts/ready.sh FILE`. It prints `missing`, `empty`, `not readable` or `ready`. Prove all four with files in `/srv/drop`.",detail:"`/srv/drop/nope` does not exist, `upload.csv` is empty, `customs.csv` belongs to root alone, `manifest.csv` is fine.",type:"simulated_state",condition:"said(/ready\\.sh\\s+\\/srv\\/drop\\/nope\\s*$/, /^missing\\s*$/) && said(/ready\\.sh\\s+\\/srv\\/drop\\/upload\\.csv\\s*$/, /^empty\\s*$/) && said(/ready\\.sh\\s+\\/srv\\/drop\\/customs\\.csv\\s*$/, /^not readable\\s*$/) && said(/ready\\.sh\\s+\\/srv\\/drop\\/manifest\\.csv\\s*$/, /^ready\\s*$/)",see:{t:"File tests",id:"s-file-tests"},near:[{k:"cmd",re:"^sudo\\b.*ready\\.sh",fl:"",html:"As root everything is readable. Run it as yourself."},{k:"cmd",re:"ready\\.sh\\s+(upload|customs|manifest)\\.csv",fl:"",html:"Give the full path: <code>/srv/drop/upload.csv</code>."},{k:"if",cond:"printed(/^empty\\s*$/) && !printed(/^not readable\\s*$/)",html:"Check the order: a file that you cannot read should say not readable, and it is not empty."}],hints:["Use <code>if</code>, two <code>elif</code> and an <code>else</code>. Each test gets a <code>!</code> in front: &quot;not exists&quot;, &quot;not bigger than 0&quot;, &quot;not readable&quot;.","<code>[[ ! -e $1 ]]</code>, then <code>[[ ! -s $1 ]]</code>, then <code>[[ ! -r $1 ]]</code>.","<code>if [[ ! -e $1 ]]; then echo missing; elif [[ ! -s $1 ]]; then echo empty; elif [[ ! -r $1 ]]; then echo &quot;not readable&quot;; else echo ready; fi</code>. Run it for <code>/srv/drop/nope</code>, <code>upload.csv</code>, <code>customs.csv</code> and <code>manifest.csv</code>."],learnHtml:"Each file test asks one question. Put them in order from general to specific: a missing file is also empty and unreadable, so <code>-e</code> goes first. <code>-s</code> needs no read permission, but <code>-r</code> does, and it is about you, not about root.",answer:{cmds:[`printf '#!/bin/bash\\nif [[ ! -e $1 ]]; then\\n  echo missing\\nelif [[ ! -s $1 ]]; then\\n  echo empty\\nelif [[ ! -r $1 ]]; then\\n  echo "not readable"\\nelse\\n  echo ready\\nfi\\n' > scripts/ready.sh`,"bash scripts/ready.sh /srv/drop/nope","bash scripts/ready.sh /srv/drop/upload.csv","bash scripts/ready.sh /srv/drop/customs.csv","bash scripts/ready.sh /srv/drop/manifest.csv"]},titleHtml:"Write <code>scripts/ready.sh FILE</code>. It prints <code>missing</code>, <code>empty</code>, <code>not readable</code> or <code>ready</code>. Prove all four with files in <code>/srv/drop</code>.",detailHtml:"<code>/srv/drop/nope</code> does not exist, <code>upload.csv</code> is empty, <code>customs.csv</code> belongs to root alone, <code>manifest.csv</code> is fine."},{id:"newer",title:"There are two copies of `manifest.csv`, in `/srv/drop` and `/srv/backup`. Ask `[[ ]]` with `-nt`: which folder holds the newer one?",type:"answer_submitted",prompt:"Folder",accept:["/srv/drop","/srv/drop/","drop","/srv/drop/manifest.csv"],see:{t:"File tests",id:"s-file-tests"},near:[{k:"ans",v:"/srv/backup",html:"Run the test: <code>[[ /srv/drop/manifest.csv -nt /srv/backup/manifest.csv ]] &amp;&amp; echo drop || echo backup</code>."},{k:"ans",v:"backup",html:"Run the test once more, the drop copy on the left."}],hints:["Test the drop copy against the backup copy with <code>-nt</code> and print something either way.","<code>[[ /srv/drop/manifest.csv -nt /srv/backup/manifest.csv ]] &amp;&amp; echo drop || echo backup</code>","It prints drop: the newer one is in <strong>/srv/drop</strong>."],learnHtml:"<code>a -nt b</code> is true when a was changed more recently than b. Backup scripts use it to copy only what changed, and <code>make</code> works the same way. A file that does not exist counts as older than any file that does.",answer:{v:"/srv/drop"},titleHtml:"There are two copies of <code>manifest.csv</code>, in <code>/srv/drop</code> and <code>/srv/backup</code>. Ask <code>[[ ]]</code> with <code>-nt</code>: which folder holds the newer one?"},{id:"zone",title:"Finish `scripts/zone.sh`: each host in `hosts.txt` is `internal` when it is in 10.20.x.x and `external` otherwise. Run it.",detail:"Replace the TODO and the echo under it with an `if`.",type:"simulated_state",condition:"said(/zone\\.sh/, /internal 10\\.20\\.4\\.17\\s*\\nexternal 198\\.51\\.100\\.23\\s*\\nexternal 10\\.200\\.1\\.5\\s*\\ninternal 10\\.20\\.0\\.1\\s*\\nexternal 203\\.0\\.113\\.50/)",see:{t:"Patterns",id:"s-patterns"},near:[{k:"if",cond:"printed(/internal 10\\.200\\./)",html:"10.200.1.5 is not in 10.20.x.x. Put a dot after the 20: <code>10.20.*</code>."},{k:"if",cond:"printed(/^unknown /m)",html:"The old <code>echo &quot;unknown $host&quot;</code> still runs. Replace it with your <code>if</code>."},{k:"if",cond:'has(/home/learner/scripts/zone.sh, /== "10\\.20\\.\\*"/)',html:"With quotes the <code>*</code> is plain text. Leave the pattern unquoted: <code>== 10.20.*</code>."}],hints:["Inside the loop, replace the TODO and the <code>echo &quot;unknown $host&quot;</code> with an <code>if</code> that tests <code>$host</code>.","<code>if [[ $host == 10.20.* ]]; then echo &quot;internal $host&quot;; else echo &quot;external $host&quot;; fi</code>","Replace lines 5 and 6 of <code>scripts/zone.sh</code> with <code>if [[ $host == 10.20.* ]]; then echo &quot;internal $host&quot;; else echo &quot;external $host&quot;; fi</code>, then run <code>scripts/zone.sh</code>."],learnHtml:"On the right of <code>==</code> in <code>[[ ]]</code>, a <code>*</code> matches any text, like in file names. <code>10.20.*</code> means &quot;starts with 10.20 and a dot&quot;. Without the dot, 10.200.1.5 would count as internal, although it is another network.",answer:{cmds:["sed -i '6d' scripts/zone.sh",`sed -i '5c\\  if [[ $host == 10.20.* ]]; then echo "internal $host"; else echo "external $host"; fi' scripts/zone.sh`,"./scripts/zone.sh"]},titleHtml:"Finish <code>scripts/zone.sh</code>: each host in <code>hosts.txt</code> is <code>internal</code> when it is in 10.20.x.x and <code>external</code> otherwise. Run it.",detailHtml:"Replace the TODO and the echo under it with an <code>if</code>."},{id:"isip",title:"Write `scripts/isip.sh`. It prints `valid` for an IPv4 address with four parts from 0 to 255, and `invalid` for anything else. Prove it with `10.20.4.17`, `10.20.4.256` and `10.20.4`.",type:"simulated_state",condition:"has(/home/learner/scripts/isip.sh, /=~/) && has(/home/learner/scripts/isip.sh, /BASH_REMATCH/) && said(/isip\\.sh\\s+10\\.20\\.4\\.17\\s*$/, /^valid\\s*$/) && said(/isip\\.sh\\s+10\\.20\\.4\\.256\\s*$/, /^invalid\\s*$/) && said(/isip\\.sh\\s+10\\.20\\.4\\s*$/, /^invalid\\s*$/)",see:{t:"Regular expressions",id:"s-regular-expressions"},near:[{k:"if",cond:`has(/home/learner/scripts/isip.sh, /=~\\s*["']/)`,html:"A quoted regex is matched as plain text. Put it in a variable and write <code>=~ $re</code> without quotes."},{k:"if",cond:"printed(/^valid\\s*$/) && has(/home/learner/scripts/isip.sh, /=~/) && !has(/home/learner/scripts/isip.sh, /255/)",html:"The shape is right, but 256 is too big for one part. Check each <code>BASH_REMATCH</code> group with <code>(( ... &lt;= 255 ))</code>."},{k:"if",cond:"has(/home/learner/scripts/isip.sh, /\\{1,3\\}\\.\\(/)",html:"An unescaped <code>.</code> matches any character. Write <code>\\.</code> for a real dot."}],hints:["Keep the regex in a variable <code>re</code>, with a group around each number, and test <code>[[ $1 =~ $re ]]</code>. Then check each group.","<code>re=&#39;^([0-9]{1,3})\\.([0-9]{1,3})\\.([0-9]{1,3})\\.([0-9]{1,3})$&#39;</code>, then <code>(( BASH_REMATCH[1] &lt;= 255 &amp;&amp; ... ))</code> for all four.","Lines: <code>re=&#39;^([0-9]{1,3})\\.([0-9]{1,3})\\.([0-9]{1,3})\\.([0-9]{1,3})$&#39;</code> and <code>if [[ $1 =~ $re ]] &amp;&amp; (( BASH_REMATCH[1] &lt;= 255 &amp;&amp; BASH_REMATCH[2] &lt;= 255 &amp;&amp; BASH_REMATCH[3] &lt;= 255 &amp;&amp; BASH_REMATCH[4] &lt;= 255 )); then echo valid; else echo invalid; fi</code>."],learnHtml:"The regex checks the shape: four groups of 1 to 3 digits with dots between, anchored with <code>^</code> and <code>$</code>. It also lets 256 through, so the values of the groups in <code>BASH_REMATCH</code> are checked with <code>(( ))</code> afterwards.",answer:{cmds:[`printf '%s\\n' '#!/bin/bash' "re='^([0-9]{1,3})\\.([0-9]{1,3})\\.([0-9]{1,3})\\.([0-9]{1,3})\\$'" 'if [[ $1 =~ $re ]] && (( BASH_REMATCH[1] <= 255 && BASH_REMATCH[2] <= 255 && BASH_REMATCH[3] <= 255 && BASH_REMATCH[4] <= 255 )); then' '  echo valid' 'else' '  echo invalid' 'fi' > scripts/isip.sh`,"bash scripts/isip.sh 10.20.4.17","bash scripts/isip.sh 10.20.4.256","bash scripts/isip.sh 10.20.4"]},titleHtml:"Write <code>scripts/isip.sh</code>. It prints <code>valid</code> for an IPv4 address with four parts from 0 to 255, and <code>invalid</code> for anything else. Prove it with <code>10.20.4.17</code>, <code>10.20.4.256</code> and <code>10.20.4</code>."},{id:"deny",title:"Take the first DENY line of `/var/log/harbour/gate.log` and print its date and time as `02/Dec/2026 05:52`, cut out with `=~` and `BASH_REMATCH`",type:"simulated_state",condition:"said(/BASH_REMATCH/, /^02\\/Dec\\/2026 05:52\\s*$/m)",see:{t:"Regular expressions",id:"s-regular-expressions"},near:[{k:"cmd",re:"BASH_REMATCH\\[0\\]",fl:"",html:"Element 0 is the whole match. The groups start at 1."},{k:"cmd",re:"^grep\\b(?!.*-m)",fl:"",html:"Two lines have DENY. <code>grep -m1</code> stops after the first."},{k:"if",cond:"printed(/06:31/)",html:"That is the second DENY. Take the first one with <code>grep -m1 DENY</code>."}],hints:["First store the line: <code>line=$(grep -m1 DENY /var/log/harbour/gate.log)</code>. Then match it.","<code>re=&#39;\\[([^:]+):([0-9]{2}:[0-9]{2})&#39;</code>, then <code>[[ $line =~ $re ]]</code>.","<code>[[ $line =~ $re ]] &amp;&amp; echo &quot;${BASH_REMATCH[1]} ${BASH_REMATCH[2]}&quot;</code> prints 02/Dec/2026 05:52."],learnHtml:"A regex with groups is a precise knife for log lines. Here <code>\\[</code> is the bracket, <code>([^:]+)</code> takes everything up to the first colon, which is the date, and <code>([0-9]{2}:[0-9]{2})</code> takes hours and minutes. The groups land in <code>BASH_REMATCH[1]</code> and <code>[2]</code>.",answer:{cmds:["line=$(grep -m1 DENY /var/log/harbour/gate.log)","re='\\[([^:]+):([0-9]{2}:[0-9]{2})'",'[[ $line =~ $re ]] && echo "${BASH_REMATCH[1]} ${BASH_REMATCH[2]}"']},titleHtml:"Take the first DENY line of <code>/var/log/harbour/gate.log</code> and print its date and time as <code>02/Dec/2026 05:52</code>, cut out with <code>=~</code> and <code>BASH_REMATCH</code>"},{id:"chain",title:'The manifest exists. What does `[[ -f /srv/drop/manifest.csv ]] && grep -q MSKU /srv/drop/manifest.csv && echo "MSKU on board" || echo "no manifest"` print?',type:"answer_submitted",prompt:"Output",accept:["no manifest"],see:{t:"&& and ||",id:"s-and"},near:[{k:"ans",v:"MSKU on board",html:"Look inside <code>/srv/drop/manifest.csv</code>. There is no MSKU container."},{k:"ans",v:"nothing",html:"Something is always printed. Run the whole line."}],hints:["Read the manifest first: which containers are in it?","The first test is true. Then <code>grep -q MSKU</code> runs. Does it find anything?","There is no MSKU in it, so <code>grep</code> fails and <code>||</code> prints <strong>no manifest</strong>."],learnHtml:"<code>||</code> reacts to the last command before it. Here that is <code>grep -q</code>, not the file test. The file exists, but it contains no MSKU, so <code>grep</code> fails, and the &quot;else&quot; part runs with a message that is simply wrong.",answer:{v:"no manifest"},titleHtml:"The manifest exists. What does <code>[[ -f /srv/drop/manifest.csv ]] &amp;&amp; grep -q MSKU /srv/drop/manifest.csv &amp;&amp; echo &quot;MSKU on board&quot; || echo &quot;no manifest&quot;</code> print?"},{id:"dispatch",title:"Write `scripts/sort-inbox.sh` with a `case`. For a name it prints `NAME: manifest` for .csv, `NAME: log` for .log or .txt, `NAME: archive` for .tar.gz or .tgz, and `NAME: unknown` for the rest.",detail:"Prove it with `manifest-0412.csv`, `crane.log`, `photos.tar.gz`, `old.tgz` and `berth.jpg`.",type:"simulated_state",condition:"has(/home/learner/scripts/sort-inbox.sh, /\\bcase\\b[\\s\\S]*\\besac\\b/) && said(/sort-inbox\\.sh/, /manifest-0412\\.csv: manifest/) && said(/sort-inbox\\.sh/, /crane\\.log: log/) && said(/sort-inbox\\.sh/, /photos\\.tar\\.gz: archive/) && said(/sort-inbox\\.sh/, /old\\.tgz: archive/) && said(/sort-inbox\\.sh/, /berth\\.jpg: unknown/)",see:{t:"case",id:"s-case"},near:[{k:"if",cond:"printed(/\\.jpg",html:"(manifest|log|archive)/): A jpg should fall through to <code>*)</code>. Check that <code>*)</code> comes last."},{k:"if",cond:"printed(/\\.tgz",html:"unknown/): The archive branch needs both patterns: <code>*.tar.gz|*.tgz)</code>."},{k:"if",cond:"has(/home/learner/scripts/sort-inbox.sh, /\\bcase\\b/) && !has(/home/learner/scripts/sort-inbox.sh, /\\besac\\b/)",html:"A <code>case</code> ends with <code>esac</code>."}],hints:["Start with <code>case $1 in</code>, write one branch per type, and end with <code>esac</code>.","Branches: <code>*.csv) echo &quot;$1: manifest&quot; ;;</code>, <code>*.log|*.txt) echo &quot;$1: log&quot; ;;</code>, <code>*.tar.gz|*.tgz) echo &quot;$1: archive&quot; ;;</code>, <code>*) echo &quot;$1: unknown&quot; ;;</code>.","Put those branches between <code>case $1 in</code> and <code>esac</code> in <code>scripts/sort-inbox.sh</code>, then run it for <code>manifest-0412.csv</code>, <code>crane.log</code>, <code>photos.tar.gz</code>, <code>old.tgz</code> and <code>berth.jpg</code>."],learnHtml:"<code>case</code> takes one value and tries the patterns from the top. <code>*.tar.gz|*.tgz)</code> is one branch for two patterns, and <code>*)</code> at the end catches everything else. It reads better than a long <code>if</code>/<code>elif</code> chain and is the usual way to dispatch by file type or by option.",answer:{cmds:[`printf '#!/bin/bash\\ncase $1 in\\n  *.csv) echo "$1: manifest" ;;\\n  *.log|*.txt) echo "$1: log" ;;\\n  *.tar.gz|*.tgz) echo "$1: archive" ;;\\n  *) echo "$1: unknown" ;;\\nesac\\n' > scripts/sort-inbox.sh`,"bash scripts/sort-inbox.sh manifest-0412.csv","bash scripts/sort-inbox.sh crane.log","bash scripts/sort-inbox.sh photos.tar.gz","bash scripts/sort-inbox.sh old.tgz","bash scripts/sort-inbox.sh berth.jpg"]},titleHtml:"Write <code>scripts/sort-inbox.sh</code> with a <code>case</code>. For a name it prints <code>NAME: manifest</code> for .csv, <code>NAME: log</code> for .log or .txt, <code>NAME: archive</code> for .tar.gz or .tgz, and <code>NAME: unknown</code> for the rest.",detailHtml:"Prove it with <code>manifest-0412.csv</code>, <code>crane.log</code>, <code>photos.tar.gz</code>, <code>old.tgz</code> and <code>berth.jpg</code>."},{id:"nocase",title:"Write `scripts/confirm.sh`. It prints `deleting` when `$1` is y or yes in any case, like `YES` or `Y`, and `keeping` otherwise. Use `shopt -s nocasematch`.",detail:"Prove it with `YES` and with `no`.",type:"simulated_state",condition:"has(/home/learner/scripts/confirm.sh, /shopt -s nocasematch/) && said(/confirm\\.sh\\s+YES\\s*$/, /^deleting\\s*$/) && said(/confirm\\.sh\\s+no\\s*$/, /^keeping\\s*$/)",see:{t:"nocasematch",id:"s-nocasematch"},near:[{k:"if",cond:"printed(/^keeping\\s*$/) && !has(/home/learner/scripts/confirm.sh, /nocasematch/)",html:"Without the option, YES is not yes. Add <code>shopt -s nocasematch</code> before the test."},{k:"if",cond:"has(/home/learner/scripts/confirm.sh, /set -o nocasematch|shopt -s nocase\\b/)",html:"The option is set with <code>shopt -s nocasematch</code>, with the whole name."}],hints:["Turn the option on at the top of the script, then test <code>$1</code> against y and yes.","<code>shopt -s nocasematch</code>, then <code>if [[ $1 == y || $1 == yes ]]; then echo deleting; else echo keeping; fi</code>.","Write both lines under <code>#!/bin/bash</code> into <code>scripts/confirm.sh</code>, then run <code>bash scripts/confirm.sh YES</code> and <code>bash scripts/confirm.sh no</code>."],learnHtml:"<code>shopt -s nocasematch</code> makes <code>[[ == ]]</code> ignore case, so <code>YES</code>, <code>Yes</code> and <code>yes</code> all match <code>yes</code>. In a script it only changes that script, not your shell. Without it, <code>${1,,}</code> turns the answer to lower case before the test.",answer:{cmds:["printf '#!/bin/bash\\nshopt -s nocasematch\\nif [[ $1 == y || $1 == yes ]]; then\\n  echo deleting\\nelse\\n  echo keeping\\nfi\\n' > scripts/confirm.sh","bash scripts/confirm.sh YES","bash scripts/confirm.sh no"]},titleHtml:"Write <code>scripts/confirm.sh</code>. It prints <code>deleting</code> when <code>$1</code> is y or yes in any case, like <code>YES</code> or <code>Y</code>, and <code>keeping</code> otherwise. Use <code>shopt -s nocasematch</code>.",detailHtml:"Prove it with <code>YES</code> and with <code>no</code>."}],flags:[],quiz:[{id:"q1",prompt:"Why does `[ $v = yes ]` fail when v is empty, while `[[ $v = yes ]]` works?",options:["It does not fail, both work","[[ ]] is newer and faster","[ ] cannot compare text","In [ ] the empty value disappears, so [ sees only `= yes`; [[ ]] does not split or drop words"],correct:3,explanation:'`[` is a command, and its arguments go through word splitting like any other. Quote the variable, `[ "$v" = yes ]`, or use `[[ ]]`, which is part of the bash grammar.',promptHtml:"Why does <code>[ $v = yes ]</code> fail when v is empty, while <code>[[ $v = yes ]]</code> works?",optionsHtml:["It does not fail, both work","[[ ]] is newer and faster","[ ] cannot compare text","In [ ] the empty value disappears, so [ sees only <code>= yes</code>; [[ ]] does not split or drop words"],explHtml:"<code>[</code> is a command, and its arguments go through word splitting like any other. Quote the variable, <code>[ &quot;$v&quot; = yes ]</code>, or use <code>[[ ]]</code>, which is part of the bash grammar."},{id:"q2",prompt:"Which test is true when /srv/drop/upload.csv exists but has 0 bytes?",options:["`[[ -L /srv/drop/upload.csv ]]`","`[[ -z /srv/drop/upload.csv ]]`","`[[ ! -s /srv/drop/upload.csv ]]`","`[[ -s /srv/drop/upload.csv ]]`"],correct:2,explanation:"`-s` means exists and is not empty, so `! -s` catches the empty file. `-z` tests whether a string is empty, here the name itself, which is not.",promptHtml:"Which test is true when /srv/drop/upload.csv exists but has 0 bytes?",optionsHtml:["<code>[[ -L /srv/drop/upload.csv ]]</code>","<code>[[ -z /srv/drop/upload.csv ]]</code>","<code>[[ ! -s /srv/drop/upload.csv ]]</code>","<code>[[ -s /srv/drop/upload.csv ]]</code>"],explHtml:"<code>-s</code> means exists and is not empty, so <code>! -s</code> catches the empty file. <code>-z</code> tests whether a string is empty, here the name itself, which is not."},{id:"q3",prompt:"`[[ 10 < 9 ]]` is true. How do you compare them as numbers?",options:["`[ 10 < 9 ]`",'`[[ "10" < "9" ]]`',"`[[ 10 -lt 9 ]]` or `(( 10 < 9 ))`","There is no way"],correct:2,explanation:"Inside `[[ ]]`, `<` and `>` compare text in sort order, where 1 comes before 9. `-lt` and `(( ))` compare numbers. In `[ ]`, `<` is even a redirection.",promptHtml:"<code>[[ 10 &lt; 9 ]]</code> is true. How do you compare them as numbers?",optionsHtml:["<code>[ 10 &amp;lt; 9 ]</code>","<code>[[ &quot;10&quot; &amp;lt; &quot;9&quot; ]]</code>","<code>[[ 10 -lt 9 ]]</code> or <code>(( 10 &amp;lt; 9 ))</code>","There is no way"],explHtml:"Inside <code>[[ ]]</code>, <code>&lt;</code> and <code>&gt;</code> compare text in sort order, where 1 comes before 9. <code>-lt</code> and <code>(( ))</code> compare numbers. In <code>[ ]</code>, <code>&lt;</code> is even a redirection."},{id:"q4",prompt:"`check && echo ok || echo failed` prints both lines. How?",options:["check worked but `echo ok` failed, so the part after || ran too","|| always runs","It cannot","check failed, and then echo failed ran twice"],correct:0,explanation:"`||` reacts to the last command before it, which is `echo ok`, not `check`. It rarely fails, but when the middle part can fail (like `grep -q`), write a real `if`.",promptHtml:"<code>check &amp;&amp; echo ok || echo failed</code> prints both lines. How?",optionsHtml:["check worked but <code>echo ok</code> failed, so the part after || ran too","|| always runs","It cannot","check failed, and then echo failed ran twice"],explHtml:"<code>||</code> reacts to the last command before it, which is <code>echo ok</code>, not <code>check</code>. It rarely fails, but when the middle part can fail (like <code>grep -q</code>), write a real <code>if</code>."},{id:"q5",prompt:"In `[[ $ip =~ $re ]]`, why is `$re` not in quotes?",options:["Quotes are not allowed in [[ ]]","Because re is an array","A quoted pattern is matched as plain text, so dots and brackets lose their meaning","It saves typing"],correct:2,explanation:"Keep the regex in a variable and leave it unquoted on the right of `=~`. That also avoids trouble with spaces and backslashes inside `[[ ]]`.",promptHtml:"In <code>[[ $ip =~ $re ]]</code>, why is <code>$re</code> not in quotes?",optionsHtml:["Quotes are not allowed in [[ ]]","Because re is an array","A quoted pattern is matched as plain text, so dots and brackets lose their meaning","It saves typing"],explHtml:"Keep the regex in a variable and leave it unquoted on the right of <code>=~</code>. That also avoids trouble with spaces and backslashes inside <code>[[ ]]</code>."}],groups:[{title:"True, false and if",checks:["truth","load"]},{title:"Single or double brackets",checks:["empty","emptyfix","order"]},{title:"Files",checks:["ready","newer"]},{title:"Patterns and regular expressions",checks:["zone","isip","deny"]},{title:"Chains and case",checks:["chain","dispatch","nocase"]}],walk:`<ol>
<li><code>(( 3 - 3 )); echo $?</code> prints 1.</li>
<li><code>load.sh</code>: <code>if (( $1 &gt; 30 )); then echo heavy; elif (( $1 &gt; 10 )); then echo normal; else echo light; fi</code>.</li>
<li><code>scripts/check-target.sh</code> prints <code>[: =: unary operator expected</code> and then backs up to nowhere.</li>
<li>Change the test to <code>if [[ -z $target ]]; then</code>. Run it without and with <code>BACKUP_TARGET=/srv/backup</code>.</li>
<li><code>[[ 10 &lt; 9 ]]</code> compares text, so it prints yes.</li>
<li><code>ready.sh</code>: <code>if [[ ! -e $1 ]]; then echo missing; elif [[ ! -s $1 ]]; then echo empty; elif [[ ! -r $1 ]]; then echo &quot;not readable&quot;; else echo ready; fi</code>.</li>
<li><code>[[ /srv/drop/manifest.csv -nt /srv/backup/manifest.csv ]]</code> is true: /srv/drop.</li>
<li>In <code>zone.sh</code>: <code>if [[ $host == 10.20.* ]]; then echo &quot;internal $host&quot;; else echo &quot;external $host&quot;; fi</code>.</li>
<li><code>isip.sh</code>: the regex above, then <code>(( BASH_REMATCH[1] &lt;= 255 &amp;&amp; BASH_REMATCH[2] &lt;= 255 &amp;&amp; BASH_REMATCH[3] &lt;= 255 &amp;&amp; BASH_REMATCH[4] &lt;= 255 ))</code>.</li>
<li><code>line=$(grep -m1 DENY /var/log/harbour/gate.log)</code>, <code>re=&#39;\\[([^:]+):([0-9]{2}:[0-9]{2})&#39;</code>, <code>[[ $line =~ $re ]] &amp;&amp; echo &quot;\${BASH_REMATCH[1]} \${BASH_REMATCH[2]}&quot;</code>.</li>
<li>The manifest has no MSKU, so <code>grep -q</code> fails and it prints no manifest.</li>
<li><code>sort-inbox.sh</code>: the <code>case</code> above.</li>
<li><code>confirm.sh</code>: <code>shopt -s nocasematch</code>, then the <code>if</code> above with <code>$1</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why exit codes are bash&#39;s true and false</li>
<li><code>if</code>, <code>elif</code> and <code>else</code>, and the difference between <code>[ ]</code> and <code>[[ ]]</code></li>
<li>Tests for strings, numbers and files</li>
<li>Pattern matching, regular expressions and <code>BASH_REMATCH</code></li>
<li>The trap in <code>a &amp;&amp; b || c</code>, and <code>case</code> for many choices</li>
</ul>
<h2 id="s-exit-codes-as-truth">Exit codes as truth</h2>
<p>bash has no true or false values. <code>if</code> runs a command and looks at its exit code: <strong>0 is true</strong>, anything else is false. So any command can be a condition.</p>
<pre><code class="language-bash">if grep -q HLXU manifest.csv; then
  echo &quot;HLXU on board&quot;
fi
if ping -c1 -W1 10.20.0.1 &gt;/dev/null; then
  echo &quot;gateway up&quot;
fi
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Exit code</th>
</tr>
</thead>
<tbody><tr>
<td><code>true</code></td>
<td>0</td>
</tr>
<tr>
<td><code>false</code></td>
<td>1</td>
</tr>
<tr>
<td><code>[[ 5 -gt 3 ]]</code></td>
<td>0</td>
</tr>
<tr>
<td><code>(( 3 - 3 ))</code></td>
<td>1, because the result is 0</td>
</tr>
<tr>
<td><code>(( 7 ))</code></td>
<td>0, because the result is not 0</td>
</tr>
<tr>
<td><code>! cmd</code></td>
<td>The opposite of cmd</td>
</tr>
</tbody></table></div>
<p>Careful: inside <code>(( ))</code> the rule of mathematics holds (0 is false), but the exit code it leaves follows the shell rule (0 is success). They meet in the middle: a result of 0 gives exit code 1.</p>
<h2 id="s-if-elif-and-else">if, elif and else</h2>
<pre><code class="language-bash">if (( load &gt; 30 )); then
  echo heavy
elif (( load &gt; 10 )); then
  echo normal
else
  echo light
fi
</code></pre>
<p><code>then</code> must come after a <code>;</code> or on a new line. The tests are tried from the top, and the first true one wins, so put the narrowest one first. Every <code>if</code> ends with <code>fi</code>.</p>
<h2 id="s-test-and">test, [ ] and [[ ]]</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th>What it is</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><code>test -f x</code></td>
<td>A command</td>
<td>The oldest form</td>
</tr>
<tr>
<td><code>[ -f x ]</code></td>
<td>The same command under another name</td>
<td>The <code>]</code> must be its last argument, so spaces matter: <code>[ -f x ]</code></td>
</tr>
<tr>
<td><code>[[ -f x ]]</code></td>
<td>Part of bash&#39;s own grammar</td>
<td>No word splitting, no file names from <code>*</code>, has <code>==</code> patterns, <code>=~</code>, <code>&amp;&amp;</code>, <code>||</code></td>
</tr>
<tr>
<td><code>(( x &gt; 3 ))</code></td>
<td>Arithmetic</td>
<td>For numbers</td>
</tr>
</tbody></table></div>
<p>Because <code>[</code> is a command, its arguments go through word splitting first. An empty variable without quotes simply disappears:</p>
<pre><code class="language-bash">target=&quot;&quot;
[ $target = &quot;&quot; ]     # [ sees only: = &quot;&quot;
[ &quot;$target&quot; = &quot;&quot; ]   # works
[[ $target = &quot;&quot; ]]   # works
[[ -z $target ]]     # clearest
</code></pre>
<p>After the error, <code>[</code> returns 2, which counts as false, so the script carries on with the empty value. In bash scripts prefer <code>[[ ]]</code>. Use <code>[ ]</code> with quotes only when the script must also run in plain <code>sh</code>.</p>
<h2 id="s-string-tests">String tests</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Test</th>
<th>True when</th>
</tr>
</thead>
<tbody><tr>
<td><code>[[ -z $s ]]</code></td>
<td>s is empty</td>
</tr>
<tr>
<td><code>[[ -n $s ]]</code></td>
<td>s is not empty</td>
</tr>
<tr>
<td><code>[[ $a = $b ]]</code> or <code>==</code></td>
<td>Equal (with <code>[[ ]]</code>, the right side is a pattern unless quoted)</td>
</tr>
<tr>
<td><code>[[ $a != $b ]]</code></td>
<td>Not equal</td>
</tr>
<tr>
<td><code>[[ $a &lt; $b ]]</code></td>
<td>a sorts before b, as text</td>
</tr>
<tr>
<td><code>[[ -v name ]]</code></td>
<td>The variable is set, even when empty</td>
</tr>
</tbody></table></div>
<p><code>&lt;</code> and <code>&gt;</code> compare <strong>text</strong>, letter by letter, so <code>10</code> comes before <code>9</code>, just as &quot;ab&quot; comes before &quot;b&quot;. In <code>[ ]</code> they must be written <code>\\&lt;</code> and <code>\\&gt;</code>, or the shell sees a redirection: <code>[ 10 &gt; 9 ]</code> quietly creates a file called 9 and is always true.</p>
<h2 id="s-number-tests">Number tests</h2>
<div class="md-t"><table>
<thead>
<tr>
<th><code>[[ ]]</code></th>
<th><code>(( ))</code></th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>-eq</code></td>
<td><code>==</code></td>
<td>equal</td>
</tr>
<tr>
<td><code>-ne</code></td>
<td><code>!=</code></td>
<td>not equal</td>
</tr>
<tr>
<td><code>-lt</code></td>
<td><code>&lt;</code></td>
<td>less than</td>
</tr>
<tr>
<td><code>-le</code></td>
<td><code>&lt;=</code></td>
<td>less or equal</td>
</tr>
<tr>
<td><code>-gt</code></td>
<td><code>&gt;</code></td>
<td>greater than</td>
</tr>
<tr>
<td><code>-ge</code></td>
<td><code>&gt;=</code></td>
<td>greater or equal</td>
</tr>
</tbody></table></div>
<p><code>(( ))</code> reads better and allows sums: <code>(( used * 100 / total &gt; 90 ))</code>. With <code>-eq</code> in <code>[ ]</code>, a value that is not a number gives &quot;integer expression expected&quot;.</p>
<h2 id="s-file-tests">File tests</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Test</th>
<th>True when the path</th>
</tr>
</thead>
<tbody><tr>
<td><code>-e</code></td>
<td>exists, whatever it is</td>
</tr>
<tr>
<td><code>-f</code></td>
<td>is a regular file</td>
</tr>
<tr>
<td><code>-d</code></td>
<td>is a directory</td>
</tr>
<tr>
<td><code>-L</code></td>
<td>is a symbolic link</td>
</tr>
<tr>
<td><code>-s</code></td>
<td>exists and is not empty</td>
</tr>
<tr>
<td><code>-r</code> <code>-w</code> <code>-x</code></td>
<td>can be read, written, run (or entered, for a directory) by you</td>
</tr>
<tr>
<td><code>a -nt b</code></td>
<td>a is newer than b (by the time it was changed)</td>
</tr>
<tr>
<td><code>a -ot b</code></td>
<td>a is older than b</td>
</tr>
</tbody></table></div>
<p>Tests follow links, except <code>-L</code>. <code>-r</code> asks about <strong>you</strong>: a file can exist, be full and still be unreadable. Order the tests from general to specific: first does it exist, then is it empty, then can I read it.</p>
<h2 id="s-patterns">Patterns</h2>
<p>On the right of <code>==</code> inside <code>[[ ]]</code>, <code>*</code>, <code>?</code> and <code>[...]</code> work as in file names, and match the whole value.</p>
<pre><code class="language-bash">[[ $f == *.log ]]       # ends in .log
[[ $host == 10.20.* ]]  # in 10.20.x.x
[[ $f == &quot;*.log&quot; ]]     # the text *.log
</code></pre>
<p>Write patterns precisely. <code>10.20*</code> also matches 10.200.1.5, a different network. The dot in <code>10.20.*</code> is what makes the match end at a full number.</p>
<h2 id="s-regular-expressions">Regular expressions</h2>
<p><code>=~</code> matches an extended regular expression (the same kind as <code>grep -E</code>). It is true when the regex is found anywhere, so anchor it with <code>^</code> and <code>$</code> to match the whole value. Each group in <code>( )</code> lands in the array <code>BASH_REMATCH</code>.</p>
<pre><code class="language-bash">re=&#39;^([0-9]{1,3})\\.([0-9]{1,3})\\.([0-9]{1,3})\\.([0-9]{1,3})$&#39;
if [[ $ip =~ $re ]]; then
  echo &quot;first part: \${BASH_REMATCH[1]}&quot;
fi
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Element</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>\${BASH_REMATCH[0]}</code></td>
<td>The whole match</td>
</tr>
<tr>
<td><code>\${BASH_REMATCH[1]}</code></td>
<td>The first group</td>
</tr>
<tr>
<td><code>\${#BASH_REMATCH[@]}</code></td>
<td>Number of elements, groups plus one</td>
</tr>
</tbody></table></div>
<ul>
<li>Keep the regex in a variable and leave it <strong>unquoted</strong> after <code>=~</code>. Quoted, it is plain text.</li>
<li>A regex checks the shape, not the meaning. <code>[0-9]{1,3}</code> also accepts 999, so check the values afterwards with <code>(( ))</code>.</li>
<li>A part like <code>08</code> is octal inside <code>(( ))</code>. Write <code>10#\${BASH_REMATCH[1]}</code> when leading zeros are possible.</li>
</ul>
<h2 id="s-and">&amp;&amp; and ||</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Chain</th>
<th>Runs b when</th>
</tr>
</thead>
<tbody><tr>
<td><code>a &amp;&amp; b</code></td>
<td>a succeeded</td>
</tr>
<tr>
<td><code>a || b</code></td>
<td>a failed</td>
</tr>
<tr>
<td><code>a &amp;&amp; b || c</code></td>
<td>c runs when a failed <strong>or when b failed</strong></td>
</tr>
</tbody></table></div>
<p><code>a &amp;&amp; b || c</code> looks like if/then/else but is not one. <code>||</code> looks at the command right before it, which is b. When b can fail, like <code>grep -q</code>, the &quot;else&quot; part runs although a worked. Use a real <code>if</code> for anything but the simplest cases.</p>
<p>A common guard at the top of a script:</p>
<pre><code class="language-bash">[[ -f $f ]] || { echo &quot;no file&quot; &gt;&amp;2; exit 1; }
</code></pre>
<h2 id="s-case">case</h2>
<p><code>case</code> compares one value with patterns, from the top, and runs the first branch that matches. <code>|</code> separates alternatives, <code>;;</code> ends a branch, <code>*)</code> catches the rest.</p>
<pre><code class="language-bash">case $1 in
  *.csv)          echo &quot;$1: manifest&quot; ;;
  *.log|*.txt)    echo &quot;$1: log&quot; ;;
  *.tar.gz|*.tgz) echo &quot;$1: archive&quot; ;;
  *)              echo &quot;$1: unknown&quot; ;;
esac
</code></pre>
<p>The patterns are file name patterns, not regex. <code>case</code> is the usual way to build a menu or to run the right command for each kind of file or each option. The word <code>esac</code> is <code>case</code> backwards, like <code>fi</code> for <code>if</code>.</p>
<h2 id="s-nocasematch">nocasematch</h2>
<p><code>shopt -s nocasematch</code> makes <code>==</code>, <code>=~</code> and <code>case</code> ignore upper and lower case, until <code>shopt -u nocasematch</code>. Inside a script it only changes that script.</p>
<pre><code class="language-bash">shopt -s nocasematch
if [[ $answer == y || $answer == yes ]]; then echo deleting; fi
</code></pre>
<p>Without it, compare <code>\${answer,,}</code> instead, the value in lower case.</p>
`,module:"05-scripting",rabbits:[{id:"l03-algol",title:"Why if ends with fi",story:"Steve Bourne liked ALGOL 68, a language that closes if with fi and case with esac. His 1979 shell took the words over, and he even wrote its C source with macros that made C look like ALGOL. Two programmers who had to fix that code started the International Obfuscated C Code Contest in 1984.",clue:"Ask `rev` to read `esac` backwards.",when:`tried(/\\b(esac|fi)\\b.*\\|\\s*rev\\b|\\brev\\b.*<<<\\s*['"]?(esac|fi)\\b/)`,link:["How the contest began","https://en.wikipedia.org/wiki/International_Obfuscated_C_Code_Contest"],clueHtml:"Ask <code>rev</code> to read <code>esac</code> backwards."},{id:"l03-make",title:"Newer than its source",story:"Is this file newer than that one? That question is the heart of make, which Stuart Feldman wrote at Bell Labs in 1976 to rebuild only what changed. Its rule that commands start with a tab soon annoyed people, but Feldman kept it, because he already had about a dozen users.",clue:"Compare the age of two files with `-nt`.",when:"tried(/\\s-nt\\s/)",link:["The story of make","https://en.wikipedia.org/wiki/Make_(software)"],clueHtml:"Compare the age of two files with <code>-nt</code>."},{id:"l03-true",title:"The program that does nothing",story:"true does nothing and exits with 0. On early Unix it was an empty shell script, since a script without commands succeeds. One AT&T version of that file held nothing but a copyright notice, a favourite joke among Unix people. Today bash has it built in, and there is still a /usr/bin/true.",clue:"Ask `type` and `which` what `true` really is.",when:"tried(/^(type|which|command -v)\\s+(-\\w+\\s+)*(true|false)\\b/)",link:["true and false","https://en.wikipedia.org/wiki/True_and_false_(commands)"],clueHtml:"Ask <code>type</code> and <code>which</code> what <code>true</code> really is."}]},{schema_version:1,id:"04-loops-and-files",title:"Loops and reading files",summary:"Repeat a job for every file, every line and every server. Read files line by line without losing spaces or backslashes, and find out why a counter in a pipe stays at zero.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["bash","scripting","loops","while read","IFS","globs"],objectives:["Loop over words","ranges","numbers and files","Loop over file names with spaces safely","Read a file line by line and split it into fields","Avoid the lost variable of a pipe into while","Use break and continue to control a loop"],standards:{mitre_attack:["T1059.004","T1018"],nist:["NICE K0068","SP 800-53 SI-4"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","editor","files","guide"],open:["terminal"],files:[{path:"/home/learner/logs/crane 1.txt",age:1,content:`06:00 INFO crane 1 start
06:42 WARN wind 11 m/s
07:10 INFO lift HLXU 448120
07:55 ERROR spreader lock sensor timeout
08:30 INFO lift HLXU 448133
`},{path:"/home/learner/logs/crane 2.txt",age:1,content:`06:00 INFO crane 2 start
06:15 ERROR hydraulic pressure low
06:16 ERROR hydraulic pressure low
06:40 WARN operator break overdue
07:02 ERROR hoist brake fault
07:30 INFO crane 2 stop
`},{path:"/home/learner/logs/gate north.txt",age:1,content:`05:58 INFO gate north open
06:20 ERROR plate reader offline
06:21 WARN manual entry for truck 4417
06:50 ERROR plate reader offline
07:40 WARN manual entry for truck 4512
`},{path:"/home/learner/logs/reefer.txt",age:1,content:`06:00 INFO reefer row C check
06:30 INFO all 24 plugs at -18 C
07:00 WARN plug C14 at -15 C
`},{path:"/home/learner/inbox",dir:!0,age:2},{path:"/home/learner/archive",dir:!0,age:30},{path:"/home/learner/notes/shares.txt",age:5,content:`\\\\fs02\\berth4\\plans
  \\\\fs02\\gate\\cameras
`},{path:"/home/learner/manifests/north.csv",age:0,content:`container,berth,weight (kg),status
HLXU 448120,4,21400,loaded
HLXU 448133,4,19800,loaded
MSKU 902114,2,24000,held
HLXU 450071,4,8750,loaded
TGHU 118842,3,30120,loaded
HLXU 450102,4,12600,held
CMAU 770315,2,27480,loaded
HLXU 450118,3,16350,loaded
`},{path:"/home/learner/scripts/count-shells.sh",mode:"755",age:4,content:`#!/bin/bash
# Count the accounts that log in with bash
count=0
grep '/bin/bash$' /etc/passwd | while read -r line; do
  count=$((count + 1))
done
echo "$count users with bash"
`},{path:"/home/learner/servers.txt",age:3,content:`10.20.4.1
web01
10.20.4.8
10.20.4.33
backup01
db01
10.20.4.71
`}]},checks:[{id:"months",title:"Make one folder for every month of 2026 in `~/archive`, from `2026-01` to `2026-12`",detail:"Two digits each, so that they sort in the right order.",type:"simulated_state",condition:"exists(/home/learner/archive/2026-01) && exists(/home/learner/archive/2026-09) && exists(/home/learner/archive/2026-12)",see:{t:"Loops over a list",id:"s-loops-over-a-list"},near:[{k:"if",cond:"exists(/home/learner/archive/2026-9)",html:"Those names have one digit, like <code>2026-9</code>, and sort as 1, 10, 11, 12, 2. Write the range as <code>{01..12}</code> and remove the others with <code>rmdir archive/2026-?</code>."},{k:"cmd",re:"\\{1\\.\\.12\\}",fl:"",html:"<code>{1..12}</code> gives 1 to 12 without padding. Write <code>{01..12}</code>."},{k:"cmd",re:"\\{01\\.\\.\\$",fl:"",html:"Brace ranges cannot use variables. Write the numbers, or use a C-style loop."}],hints:["A <code>for</code> loop over a brace range does it, and so does a single <code>mkdir</code> with braces.","<code>for m in {01..12}; do mkdir -p &quot;archive/2026-$m&quot;; done</code>","<code>mkdir -p archive/2026-{01..12}</code>, then <code>ls archive</code> shows twelve folders."],learnHtml:"A brace range like <code>{01..12}</code> is filled in by the shell before anything runs. The leading zero tells bash to pad every number to the same width, which keeps the folders in the right order when you list them.",answer:{cmds:['for m in {01..12}; do mkdir -p "archive/2026-$m"; done',"ls archive"]},titleHtml:"Make one folder for every month of 2026 in <code>~/archive</code>, from <code>2026-01</code> to <code>2026-12</code>",detailHtml:"Two digits each, so that they sort in the right order."},{id:"shift",title:"A crane gets a safety check every 45 minutes, from minute 0 of an 8 hour shift (480 minutes) until the shift ends. Count the checks with a C-style `for` loop. How many are there?",type:"answer_submitted",prompt:"Checks",accept:["11"],see:{t:"Counting loops",id:"s-counting-loops"},near:[{k:"ans",v:"10",html:"480 divided by 45 is 10 and a bit, but the check at minute 0 counts too. Run the loop."},{k:"ans",v:"12",html:"Minute 495 is after the shift. Run the loop and count."}],hints:["Start at <code>m=0</code>, stop while <code>m&lt;480</code>, step with <code>m+=45</code>, and count the rounds.","<code>n=0; for (( m=0; m&lt;480; m+=45 )); do (( n++ )); done; echo $n</code>","The checks fall at 0, 45, 90 ... 450, which is <strong>11</strong> checks."],learnHtml:"A C-style <code>for</code> has three parts: where to start, when to stop and how to step. Here the step is 45, and the test <code>m&lt;480</code> stops it before the end of the shift.",answer:{v:"11"},titleHtml:"A crane gets a safety check every 45 minutes, from minute 0 of an 8 hour shift (480 minutes) until the shift ends. Count the checks with a C-style <code>for</code> loop. How many are there?"},{id:"words",title:'There are four logs in `~/logs`. Run `for f in $(ls logs); do echo "[$f]"; done`. How many lines does it print?',type:"answer_submitted",prompt:"Lines",accept:["7","seven"],see:{t:"Loops over files",id:"s-loops-over-files"},near:[{k:"ans",v:"4",html:"That is what a glob gives: <code>for f in logs/*</code>. With <code>$(ls)</code> the names are split at the spaces. Run it and count."},{k:"ans",v:"8",html:"Count again: <code>reefer.txt</code> has no space, so it stays one line."}],hints:["Run the loop exactly as written and count the lines in brackets.","Three of the four names have a space in them.","It prints <strong>7</strong> lines: <code>[crane]</code>, <code>[1.txt]</code>, <code>[crane]</code>, <code>[2.txt]</code>, <code>[gate]</code>, <code>[north.txt]</code> and <code>[reefer.txt]</code>."],learnHtml:"<code>$(ls)</code> hands the loop plain text, and the shell splits unquoted text at every space. A name like <code>crane 1.txt</code> becomes two rounds. The square brackets show where each round starts and ends.",answer:{v:"7"},titleHtml:"There are four logs in <code>~/logs</code>. Run <code>for f in $(ls logs); do echo &quot;[$f]&quot;; done</code>. How many lines does it print?"},{id:"rename",title:"Rename every `.txt` file in `~/logs` to `.log` with one loop, spaces and all",detail:"`crane 1.txt` becomes `crane 1.log`, and so on.",type:"simulated_state",condition:"exists(/home/learner/logs/crane 1.log) && exists(/home/learner/logs/crane 2.log) && exists(/home/learner/logs/gate north.log) && exists(/home/learner/logs/reefer.log) && gone(/home/learner/logs/crane 1.txt) && gone(/home/learner/logs/gate north.txt)",see:{t:"Loops over files",id:"s-loops-over-files"},near:[{k:"cmd",re:"\\$\\(ls",fl:"",html:"That splits the names at the spaces again, and mv gets <code>crane</code> and <code>1.txt</code>. Loop over <code>logs/*.txt</code>."},{k:"cmd",re:"mv\\s+(--\\s+)?\\$f",fl:"",html:"Without quotes, <code>$f</code> is split at the spaces. Write <code>&quot;$f&quot;</code>."},{k:"cmd",re:"for\\s+\\w+\\s+in\\s+\\*\\.txt",fl:"",html:"You are in your home folder. The files are in <code>logs/</code>, so loop over <code>logs/*.txt</code>."}],hints:["Loop over <code>logs/*.txt</code> and build the new name with <code>${f%.txt}.log</code>.","Use <code>mv -- &quot;$f&quot; &quot;${f%.txt}.log&quot;</code> inside the loop. The quotes keep the spaces.","<code>for f in logs/*.txt; do mv -- &quot;$f&quot; &quot;${f%.txt}.log&quot;; done</code>, then <code>ls logs</code>."],learnHtml:"A glob hands each name over whole. Quote <code>&quot;$f&quot;</code> everywhere you use it, or the spaces split it again. <code>${f%.txt}</code> cuts the old extension off the end, and <code>--</code> stops <code>mv</code> from reading a name as an option.",answer:{cmds:['for f in logs/*.txt; do mv -- "$f" "${f%.txt}.log"; done',"ls logs"]},titleHtml:"Rename every <code>.txt</code> file in <code>~/logs</code> to <code>.log</code> with one loop, spaces and all",detailHtml:"<code>crane 1.txt</code> becomes <code>crane 1.log</code>, and so on."},{id:"empty",title:'`~/inbox` is empty. Run `for f in inbox/*.csv; do echo "Processing $f"; done`. What is in `$f`?',type:"answer_submitted",prompt:"Value of $f",accept:["inbox/*.csv","*.csv","Processing inbox/*.csv"],see:{t:"Empty folders",id:"s-empty-folders"},near:[{k:"ans",v:"nothing",html:"That is what you would expect, but bash keeps a pattern that matches nothing. Run the loop."}],hints:["Run the loop and read what it prints after Processing.","There are no csv files, so nothing replaces the pattern.","It prints Processing <strong>inbox/*.csv</strong>: the pattern itself."],learnHtml:"When a pattern matches nothing, bash leaves it alone. The loop runs once, and the variable holds the pattern itself. Every command in the body then works on a file that does not exist.",answer:{v:"inbox/*.csv"},titleHtml:"<code>~/inbox</code> is empty. Run <code>for f in inbox/*.csv; do echo &quot;Processing $f&quot;; done</code>. What is in <code>$f</code>?"},{id:"guard",title:"Change that loop so that it prints nothing when the folder is empty",detail:"Skip a name that does not exist with `continue`.",type:"simulated_state",condition:"said(/\\bfor\\b[\\s\\S]*inbox\\/\\*[\\s\\S]*(-e|-f)\\b/, /^(?![\\s\\S]*inbox\\/\\*)/)",see:{t:"Empty folders",id:"s-empty-folders"},near:[{k:"cmd",re:"^\\s*shopt -s nullglob",fl:"",html:"That is a good habit in scripts. Here, test with <code>[ -e &quot;$f&quot; ] || continue</code> so that it works in every shell."},{k:"cmd",re:"\\[\\s*-e\\s+\\$f",fl:"",html:"Quote the variable: <code>[ -e &quot;$f&quot; ]</code>. A name with a space would break the test."}],hints:["Test for the file at the start of the body, and skip the round when it is missing.","<code>[ -e &quot;$f&quot; ] || continue</code> as the first command inside the loop.","<code>for f in inbox/*.csv; do [ -e &quot;$f&quot; ] || continue; echo &quot;Processing $f&quot;; done</code> prints nothing."],learnHtml:"<code>[ -e &quot;$f&quot; ]</code> asks whether the name exists. When it does not, <code>continue</code> starts the next round, and in an empty folder there is none. This works in every shell. <code>shopt -s nullglob</code> is the other way, see the lesson.",answer:{cmds:['for f in inbox/*.csv; do [ -e "$f" ] || continue; echo "Processing $f"; done']},titleHtml:"Change that loop so that it prints nothing when the folder is empty",detailHtml:"Skip a name that does not exist with <code>continue</code>."},{id:"nested",title:"Loop over the logs, and inside that over the words `ERROR` and `WARN`, and count each. Which log has more WARN lines than ERROR lines?",type:"answer_submitted",prompt:"Log",accept:["reefer","reefer.log","logs/reefer.log","reefer.txt","logs/reefer.txt"],see:{t:"Nested loops",id:"s-nested-loops"},near:[{k:"ans",v:"crane 2",html:"That one has the most errors, 3. The question is about more WARN than ERROR lines."},{k:"ans",v:"gate north",html:"gate north has 2 of each. Look for one with more WARN."}],hints:["The outer loop runs over <code>logs/*</code>, the inner one over <code>ERROR WARN</code>. Print the file, the word and <code>$(grep -c &quot;$level&quot; &quot;$f&quot;)</code>.","<code>for f in logs/*; do for level in ERROR WARN; do echo &quot;$f $level $(grep -c &quot;$level&quot; &quot;$f&quot;)&quot;; done; done</code>","Only <strong>reefer</strong> has more WARN (1) than ERROR (0). The other three have at least as many errors."],learnHtml:"A loop inside a loop runs the inner body for every pair: four logs times two words is eight counts. <code>grep -c</code> counts the matching lines in one file.",answer:{v:"reefer"},titleHtml:"Loop over the logs, and inside that over the words <code>ERROR</code> and <code>WARN</code>, and count each. Which log has more WARN lines than ERROR lines?"},{id:"raw",title:"Read `notes/shares.txt` with a plain `while read line` and print each line. How many backslashes are left in the first line?",type:"answer_submitted",prompt:"Backslashes",accept:["1","one"],see:{t:"Reading a file line by line",id:"s-reading-a-file-line-by-line"},near:[{k:"ans",v:"4",html:"That is what the file holds, and what <code>read -r</code> keeps. Try the plain <code>read</code> without <code>-r</code>."},{k:"ans",v:"2",html:"Only the double one at the start turns into a single backslash. The others vanish. Run the loop."}],hints:["<code>while read line; do echo &quot;$line&quot;; done &lt; notes/shares.txt</code>, and look at the first line.","Compare with <code>cat notes/shares.txt</code>. The file has four backslashes in the first line.","Plain <code>read</code> leaves <strong>1</strong> backslash: <code>\\fs02berth4plans</code>. With <code>IFS= read -r</code> all four stay."],learnHtml:"Without <code>-r</code>, <code>read</code> treats a backslash as an escape: <code>\\\\</code> becomes one backslash, and <code>\\b</code> becomes a plain b. Windows share paths are full of backslashes, so they come out wrong.",answer:{v:"1"},titleHtml:"Read <code>notes/shares.txt</code> with a plain <code>while read line</code> and print each line. How many backslashes are left in the first line?"},{id:"shells",title:"Read `/etc/passwd` with `IFS=: read -r` and print the name of every account whose shell is not `nologin`",detail:"These are the accounts that can open a shell. Expect six.",type:"simulated_state",condition:"said(/\\bread\\b[\\s\\S]*passwd|\\.sh\\b/, /^(?![\\s\\S]*\\b(daemon|sshd|www-data|nobody|syslog)\\b)[\\s\\S]*\\broot\\b[\\s\\S]*\\bmarcus\\b[\\s\\S]*\\bdeploy\\b/)",see:{t:"Splitting lines into fields",id:"s-splitting-lines-into-fields"},near:[{k:"cmd",re:"read -r user \\w+ \\w+\\s*;",fl:"",html:"With only a few names, the last one gets the rest of the line. Give <code>read</code> seven names, one per field."},{k:"cmd",re:"^(grep|cut|awk)\\b",fl:"",html:"That works too, but this task is about splitting with <code>read</code>. Try <code>while IFS=: read -r ...</code>."},{k:"cmd",re:"IFS=:\\s*$",fl:"",html:"That changes IFS for the whole shell. Put it in front of <code>read</code> instead: <code>while IFS=: read -r ...</code>."}],hints:["Read with <code>while IFS=: read -r user _ _ _ _ _ shell; do ... done &lt; /etc/passwd</code>.","Inside the loop: <code>[[ $shell == */nologin ]] &amp;&amp; continue</code>, then <code>echo &quot;$user&quot;</code>.","<code>while IFS=: read -r user _ _ _ _ _ shell; do [[ $shell == */nologin ]] &amp;&amp; continue; echo &quot;$user&quot;; done &lt; /etc/passwd</code> prints root, learner, ops, priya, marcus and deploy."],learnHtml:"<code>/etc/passwd</code> has seven fields split by colons. With <code>IFS=:</code> and seven names, <code>read</code> puts each field in its own variable. <code>_</code> takes the fields you do not need, and the last name gets the shell.",answer:{cmds:['while IFS=: read -r user _ _ _ _ _ shell; do [[ $shell == */nologin ]] && continue; echo "$user"; done < /etc/passwd']},titleHtml:"Read <code>/etc/passwd</code> with <code>IFS=: read -r</code> and print the name of every account whose shell is not <code>nologin</code>",detailHtml:"These are the accounts that can open a shell. Expect six."},{id:"total",title:"Add up the weights in `manifests/north.csv` with a `while IFS=, read -r` loop and print the total in kg",detail:"The first line is a header. Skip it.",type:"simulated_state",condition:"said(/\\bread\\b[\\s\\S]*north\\.csv|\\.sh\\b/, /\\b160500\\b/)",see:{t:"Splitting lines into fields",id:"s-splitting-lines-into-fields"},near:[{k:"if",cond:"printed(/(syntax error in expression|recursion level exceeded) \\(error token is/)",html:"The header line ended up in the sum: <code>weight (kg)</code> is not a number. Read the first line on its own before the loop, or use <code>tail -n +2</code>."},{k:"cmd",re:"IFS=,\\s+read -r \\w+ \\w+\\s*;",fl:"",html:"The second field is the berth. Give <code>read</code> a name for each of the four columns."}],hints:["Read the header once, then loop over the rest: <code>{ read -r; while IFS=, read -r ...; done; } &lt; manifests/north.csv</code>.","Name the four fields: <code>container berth weight status</code>, and add with <code>(( total += weight ))</code>.","<code>total=0; { read -r; while IFS=, read -r container berth weight status; do (( total += weight )); done; } &lt; manifests/north.csv; echo &quot;Total: $total kg&quot;</code> prints 160500."],learnHtml:"A CSV header is not a number. <code>read -r</code> once before the loop reads it and throws it away. Grouping with <code>{ }</code> lets both reads share one file, and <code>(( total += weight ))</code> adds whole numbers.",answer:{cmds:['total=0; { read -r; while IFS=, read -r container berth weight status; do (( total += weight )); done; } < manifests/north.csv; echo "Total: $total kg"']},titleHtml:"Add up the weights in <code>manifests/north.csv</code> with a <code>while IFS=, read -r</code> loop and print the total in kg",detailHtml:"The first line is a header. Skip it."},{id:"lost",title:"Run `scripts/count-shells.sh`. Which number does it print?",type:"answer_submitted",prompt:"Number",accept:["0","zero","0 users with bash"],see:{t:"Reading the output of a command",id:"s-reading-the-output-of-a-command"},near:[{k:"ans",v:"5",html:"That is the right count, but not what the script prints. Run <code>scripts/count-shells.sh</code>."},{k:"ans",v:"6",html:"Six accounts can log in, but marcus uses zsh. And the script prints something else anyway. Run it."}],hints:["Run the script and read the number at the start of its line.","Look at the script with <code>cat scripts/count-shells.sh</code>. Where is <code>count</code> set, and where is it read?","It prints <strong>0</strong> users with bash, although five accounts use bash."],learnHtml:"Each part of a pipe runs in its own subshell, a copy of your shell. The loop counts in the copy. When the pipe ends, the copy is gone, and the echo after it reads the old value.",answer:{v:"0"},titleHtml:"Run <code>scripts/count-shells.sh</code>. Which number does it print?"},{id:"fix",title:"Repair `count-shells.sh` so that the count survives the loop, and run it",detail:"Keep the `while` loop. Feed it with `< <(...)` instead of a pipe.",type:"simulated_state",condition:"has(/home/learner/scripts/count-shells.sh, /while\\b/) && !has(/home/learner/scripts/count-shells.sh, /\\|\\s*while\\b/) && said(/count-shells/, /^5 users with bash/m)",see:{t:"Reading the output of a command",id:"s-reading-the-output-of-a-command"},near:[{k:"if",cond:"has(/home/learner/scripts/count-shells.sh, /done\\s*<\\(/)",html:"Put a space between the two <code>&lt;</code>: <code>done &lt; &lt;(grep ...)</code>. Without it, bash reads <code>&lt;(</code> as something else."},{k:"if",cond:"has(/home/learner/scripts/count-shells.sh, /\\|\\s*while/)",html:"The pipe into <code>while</code> is still there. Move the grep behind <code>done</code>."},{k:"if",cond:"!has(/home/learner/scripts/count-shells.sh, /while\\b/)",html:"The count is right with <code>grep -c</code>, but keep the loop: this task is about loops that keep their variables."}],hints:["Take the grep away from the start, and put it after <code>done</code> as <code>&lt; &lt;(grep ...)</code>.","The loop becomes <code>while read -r line; do ... done &lt; &lt;(grep &#39;/bin/bash$&#39; /etc/passwd)</code>.","Rewrite the script with <code>printf</code> or in the editor so that the loop ends with <code>done &lt; &lt;(grep &#39;/bin/bash$&#39; /etc/passwd)</code>, then run <code>scripts/count-shells.sh</code>. It prints 5 users with bash."],learnHtml:"<code>done &lt; &lt;(cmd)</code> feeds the loop from a process substitution. The loop runs in your shell, not in a copy, so the counter keeps its value after <code>done</code>.",answer:{cmds:[`printf '%s\\n' '#!/bin/bash' '# Count the accounts that log in with bash' 'count=0' 'while read -r line; do' '  count=$((count + 1))' "done < <(grep '/bin/bash\\$' /etc/passwd)" 'echo "$count users with bash"' > scripts/count-shells.sh`,"scripts/count-shells.sh"]},titleHtml:"Repair <code>count-shells.sh</code> so that the count survives the loop, and run it",detailHtml:"Keep the <code>while</code> loop. Feed it with <code>&lt; &lt;(...)</code> instead of a pipe."},{id:"sweep",title:"Ping each server in `servers.txt` once and print a counter, the name and up or down, like `[1/7] 10.20.4.1 up`",detail:"`ping -c 1 -W 1` tries once and waits one second at most.",type:"simulated_state",condition:"said(/ping/, /^(?=[\\s\\S]*\\b7\\/7\\b)(?=[\\s\\S]*\\bweb01\\b[^\\n]*\\bup\\b)(?=[\\s\\S]*10\\.20\\.4\\.33\\b[^\\n]*\\bdown\\b)(?=[\\s\\S]*\\bdb01\\b[^\\n]*\\bdown\\b)/)",see:{t:"Progress counters",id:"s-progress-counters"},near:[{k:"cmd",re:"ping\\s+(?![\\s\\S]*-c)",fl:"",html:"Without <code>-c 1</code>, ping goes on forever. Press Ctrl+C and add <code>-c 1 -W 1</code>."},{k:"cmd",re:"wc -l servers\\.txt",fl:"",html:"<code>wc -l servers.txt</code> prints the name too. <code>wc -l &lt; servers.txt</code> prints only the number."}],hints:["Count the lines first with <code>total=$(wc -l &lt; servers.txt)</code>, then read the file with <code>while read -r h</code>.","Inside: <code>(( n++ ))</code>, then <code>if ping -c 1 -W 1 &quot;$h&quot; &gt;/dev/null 2&gt;&amp;1; then s=up; else s=down; fi</code>, then <code>printf &#39;[%d/%d] %s %s\\n&#39; &quot;$n&quot; &quot;$total&quot; &quot;$h&quot; &quot;$s&quot;</code>.","<code>total=$(wc -l &lt; servers.txt); n=0; while read -r h; do (( n++ )); if ping -c 1 -W 1 &quot;$h&quot; &gt;/dev/null 2&gt;&amp;1; then s=up; else s=down; fi; printf &#39;[%d/%d] %-12s %s\\n&#39; &quot;$n&quot; &quot;$total&quot; &quot;$h&quot; &quot;$s&quot;; done &lt; servers.txt</code>"],learnHtml:"<code>wc -l &lt; file</code> gives the number of lines for the counter. <code>ping -c 1</code> returns 0 when the host answers, so it can sit in an <code>if</code>. Its output goes to <code>/dev/null</code>, so that only your line is printed.",answer:{cmds:[`total=$(wc -l < servers.txt); n=0; while read -r h; do (( n++ )); if ping -c 1 -W 1 "$h" >/dev/null 2>&1; then s=up; else s=down; fi; printf '[%d/%d] %-12s %s\\n' "$n" "$total" "$h" "$s"; done < servers.txt`]},titleHtml:"Ping each server in <code>servers.txt</code> once and print a counter, the name and up or down, like <code>[1/7] 10.20.4.1 up</code>",detailHtml:"<code>ping -c 1 -W 1</code> tries once and waits one second at most."},{id:"first",title:"Make the loop stop at the first server that does not answer. Which one is it?",type:"answer_submitted",prompt:"Server",accept:["10.20.4.33"],see:{t:"break and continue",id:"s-break-and-continue"},near:[{k:"ans",v:"db01",html:"db01 is down too, but it comes later in the list. With <code>break</code>, the loop never gets that far."},{k:"ans",v:"10.20.4.71",html:"That one is last. Which down host comes first in the file?"}],hints:["Use <code>ping ... || { echo &quot;$h&quot;; break; }</code> inside the <code>while read</code> loop.","<code>while read -r h; do ping -c 1 -W 1 &quot;$h&quot; &gt;/dev/null 2&gt;&amp;1 || { echo &quot;$h&quot;; break; }; done &lt; servers.txt</code>","The loop stops at <strong>10.20.4.33</strong>, the fourth line."],learnHtml:"<code>break</code> leaves the loop at once. Put it in the branch that runs when ping fails, and the loop stops at the first host that is down. The rest of the list is never tried.",answer:{v:"10.20.4.33"},titleHtml:"Make the loop stop at the first server that does not answer. Which one is it?"}],flags:[],quiz:[{id:"q1",prompt:"Why is `for f in $(ls)` a bad way to loop over files?",options:["It only works in a script","ls does not list hidden files","The output of ls is split at every space, so a name with a space becomes two","It is slower than a glob"],correct:2,explanation:"`$(ls)` is text, and unquoted text is split into words. `for f in *` hands each name over whole, whatever it contains.",promptHtml:"Why is <code>for f in $(ls)</code> a bad way to loop over files?",optionsHtml:["It only works in a script","ls does not list hidden files","The output of ls is split at every space, so a name with a space becomes two","It is slower than a glob"],explHtml:"<code>$(ls)</code> is text, and unquoted text is split into words. <code>for f in *</code> hands each name over whole, whatever it contains."},{id:"q2",prompt:"What do `IFS=` and `-r` do in `while IFS= read -r line`?",options:["IFS= keeps spaces at the start and end of the line, -r keeps backslashes","They read the file in reverse","They make the loop faster","They skip empty lines"],correct:0,explanation:"Without them `read` trims the line and treats a backslash as an escape. With both, `$line` is exactly what is in the file.",promptHtml:"What do <code>IFS=</code> and <code>-r</code> do in <code>while IFS= read -r line</code>?",optionsHtml:["IFS= keeps spaces at the start and end of the line, -r keeps backslashes","They read the file in reverse","They make the loop faster","They skip empty lines"],explHtml:"Without them <code>read</code> trims the line and treats a backslash as an escape. With both, <code>$line</code> is exactly what is in the file."},{id:"q3",prompt:"`count=0; grep x f | while read -r l; do ((count++)); done; echo $count` prints 0. Why?",options:["((count++)) does not work in a loop","grep found nothing","Each part of a pipe runs in its own subshell, so the loop changes a copy of count","echo runs before the loop"],correct:2,explanation:"The copy disappears when the pipe ends. `done < <(grep x f)` keeps the loop in the main shell.",promptHtml:"<code>count=0; grep x f | while read -r l; do ((count++)); done; echo $count</code> prints 0. Why?",optionsHtml:["((count++)) does not work in a loop","grep found nothing","Each part of a pipe runs in its own subshell, so the loop changes a copy of count","echo runs before the loop"],explHtml:"The copy disappears when the pipe ends. <code>done &lt; &lt;(grep x f)</code> keeps the loop in the main shell."},{id:"q4",prompt:"A loop runs over `*.csv` in an empty folder. What happens without any protection?",options:["It runs once, with the pattern `*.csv` itself in the variable","bash stops with an error","It loops forever","The loop does not run"],correct:0,explanation:'A pattern that matches nothing stays as it is. Test with `[ -e "$f" ] || continue`, or switch on `shopt -s nullglob`.',promptHtml:"A loop runs over <code>*.csv</code> in an empty folder. What happens without any protection?",optionsHtml:["It runs once, with the pattern <code>*.csv</code> itself in the variable","bash stops with an error","It loops forever","The loop does not run"],explHtml:"A pattern that matches nothing stays as it is. Test with <code>[ -e &quot;$f&quot; ] || continue</code>, or switch on <code>shopt -s nullglob</code>."},{id:"q5",prompt:"What is the difference between `break` and `continue`?",options:["continue leaves the loop, break pauses it","break only works in while loops","None","break leaves the loop, continue jumps to the next round"],correct:3,explanation:"Use `continue` to skip a comment line or a missing file, and `break` to stop when you have found what you were looking for.",promptHtml:"What is the difference between <code>break</code> and <code>continue</code>?",optionsHtml:["continue leaves the loop, break pauses it","break only works in while loops","None","break leaves the loop, continue jumps to the next round"],explHtml:"Use <code>continue</code> to skip a comment line or a missing file, and <code>break</code> to stop when you have found what you were looking for."}],groups:[{title:"Loops that count",checks:["months","shift"]},{title:"Loops over files",checks:["words","rename","empty","guard","nested"]},{title:"Reading files",checks:["raw","shells","total","lost","fix"]},{title:"Checking servers",checks:["sweep","first"]}],walk:`<ol>
<li><code>mkdir -p archive/2026-{01..12}</code>, or <code>for m in {01..12}; do mkdir -p &quot;archive/2026-$m&quot;; done</code>.</li>
<li><code>n=0; for (( m=0; m&lt;480; m+=45 )); do (( n++ )); done; echo $n</code> prints 11.</li>
<li><code>for f in $(ls logs); do echo &quot;[$f]&quot;; done</code> prints 7 lines, because three names have a space.</li>
<li><code>for f in logs/*.txt; do mv -- &quot;$f&quot; &quot;\${f%.txt}.log&quot;; done</code>.</li>
<li>The empty loop prints <code>Processing inbox/*.csv</code>. Add <code>[ -e &quot;$f&quot; ] || continue</code> as the first line of the body.</li>
<li>Count ERROR and WARN in every log with two loops. Only <code>reefer.log</code> has more WARN (1) than ERROR (0).</li>
<li>Plain <code>read</code> leaves 1 backslash of the 4 in <code>\\\\fs02\\berth4\\plans</code>. <code>IFS= read -r</code> keeps all of them.</li>
<li><code>while IFS=: read -r user _ _ _ _ _ shell; do [[ $shell == */nologin ]] || echo &quot;$user&quot;; done &lt; /etc/passwd</code> lists root, learner, ops, priya, marcus and deploy.</li>
<li>Skip the header and add up the weight column of <code>north.csv</code>: 160500 kg.</li>
<li><code>count-shells.sh</code> prints 0. Replace the pipe with <code>done &lt; &lt;(grep &#39;/bin/bash$&#39; /etc/passwd)</code> and it prints 5.</li>
<li>The sweep loop shows 10.20.4.33, db01 and 10.20.4.71 as down. With <code>break</code>, it stops at 10.20.4.33.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The four loops of bash: <code>for</code> over a list, C-style <code>for</code>, <code>while</code> and <code>until</code></li>
<li>How to loop over files safely, also when names have spaces or nothing matches</li>
<li>How to read a file line by line, and split each line into fields</li>
<li>Why a variable changed inside <code>cmd | while</code> is gone afterwards, and how to keep it</li>
<li>How <code>break</code> and <code>continue</code> steer a loop, and how to show progress</li>
</ul>
<h2 id="s-loops-over-a-list">Loops over a list</h2>
<p><code>for</code> takes a list of words and runs the body once for each, with the word in the variable.</p>
<pre><code class="language-bash">for host in web01 backup01 files01; do
  echo &quot;Checking $host&quot;
done
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>List</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>alpha &quot;beta gamma&quot; delta</code></td>
<td>3 rounds: quotes keep <code>beta gamma</code> together</td>
</tr>
<tr>
<td><code>{1..5}</code></td>
<td>1 2 3 4 5</td>
</tr>
<tr>
<td><code>{01..12}</code></td>
<td>01 02 ... 12, padded to two digits</td>
</tr>
<tr>
<td><code>{10..0..5}</code></td>
<td>10 5 0, the third number is the step</td>
</tr>
<tr>
<td><code>{a..e}</code></td>
<td>a b c d e</td>
</tr>
<tr>
<td><code>*.log</code></td>
<td>Every matching file name, each one whole</td>
</tr>
<tr>
<td><code>&quot;$@&quot;</code></td>
<td>Every argument of the script, each one whole</td>
</tr>
</tbody></table></div>
<p>Brace ranges are filled in before the loop starts, so they cannot use variables: <code>{1..$n}</code> stays as it is. Use a C-style loop for that. Braces work outside loops too: <code>mkdir 2026-{01..12}</code> makes twelve folders.</p>
<h2 id="s-counting-loops">Counting loops</h2>
<p>The C-style <code>for</code> has a start, a test and a step, like C or JavaScript. Inside <code>(( ))</code> you can write variables without <code>$</code>.</p>
<pre><code class="language-bash">for (( i=0; i&lt;5; i++ )); do echo &quot;round $i&quot;; done
for (( m=0; m&lt;60; m+=15 )); do echo &quot;minute $m&quot;; done
</code></pre>
<p><code>while</code> runs as long as its command succeeds, <code>until</code> as long as it fails.</p>
<pre><code class="language-bash">n=1
while (( n &lt;= 3 )); do echo &quot;try $n&quot;; (( n++ )); done

tries=0
until ping -c 1 -W 1 backup01 &gt;/dev/null || (( ++tries == 5 )); do
  sleep 2
done
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Loop</th>
<th>Use it for</th>
</tr>
</thead>
<tbody><tr>
<td><code>for x in list</code></td>
<td>A known list: words, files, arguments</td>
</tr>
<tr>
<td><code>for (( ; ; ))</code></td>
<td>Counting with numbers you only know at run time</td>
</tr>
<tr>
<td><code>while cmd</code></td>
<td>Repeat while something is true, or read lines</td>
</tr>
<tr>
<td><code>until cmd</code></td>
<td>Wait for something, like a server that comes back</td>
</tr>
<tr>
<td><code>while true</code></td>
<td>Forever, until a <code>break</code></td>
</tr>
</tbody></table></div>
<p>Bash only counts in whole numbers. <code>$(( 7 / 2 ))</code> is 3, and <code>21.4</code> is a syntax error. Keep weights in kg, not tonnes.</p>
<h2 id="s-loops-over-files">Loops over files</h2>
<p>A glob like <code>*.log</code> is expanded by the shell into the matching names. Each name arrives whole, even with spaces, as long as you quote the variable when you use it.</p>
<pre><code class="language-bash">for f in logs/*.txt; do
  mv -- &quot;$f&quot; &quot;\${f%.txt}.log&quot;
done
</code></pre>
<p><code>\${f%.txt}</code> removes <code>.txt</code> from the end. The <code>--</code> tells <code>mv</code> that no options follow, which protects you from a file called <code>-rf</code>.</p>
<p>Never loop over <code>$(ls)</code>. Its output is plain text, and unquoted text is split at every space, tab and newline. A file called <code>crane 1.txt</code> turns into two rounds: <code>crane</code> and <code>1.txt</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Wrong</th>
<th>Right</th>
</tr>
</thead>
<tbody><tr>
<td><code>for f in $(ls logs)</code></td>
<td><code>for f in logs/*</code></td>
</tr>
<tr>
<td><code>for f in $(find . -name &#39;*.log&#39;)</code></td>
<td><code>for f in *.log</code> or <code>**/*.log</code> with <code>shopt -s globstar</code></td>
</tr>
<tr>
<td><code>mv $f $new</code></td>
<td><code>mv -- &quot;$f&quot; &quot;$new&quot;</code></td>
</tr>
</tbody></table></div>
<h2 id="s-empty-folders">Empty folders</h2>
<p>A pattern that matches nothing is not removed. It stays as it is, so the loop runs once with the text <code>inbox/*.csv</code> in <code>$f</code>. The next command then fails with &quot;No such file or directory&quot;, or worse, creates a file called <code>*.csv</code>.</p>
<p>Two ways to protect a loop:</p>
<pre><code class="language-bash">for f in inbox/*.csv; do
  [ -e &quot;$f&quot; ] || continue    # skip the pattern itself
  echo &quot;Processing $f&quot;
done
</code></pre>
<pre><code class="language-bash">shopt -s nullglob            # a pattern that matches nothing becomes nothing
for f in inbox/*.csv; do echo &quot;Processing $f&quot;; done
</code></pre>
<p>The first works in every shell. The second is shorter, but it changes every pattern after it in the script, also in <code>ls *.csv</code>, which then lists the whole folder.</p>
<h2 id="s-reading-a-file-line-by-line">Reading a file line by line</h2>
<p><code>while read</code> reads one line per round. The file goes in at the end, after <code>done</code>.</p>
<pre><code class="language-bash">while IFS= read -r line; do
  echo &quot;[$line]&quot;
done &lt; notes.txt
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td><code>read</code></td>
<td>Reads one line into the variable. Fails at the end of the file, which ends the loop</td>
</tr>
<tr>
<td><code>-r</code></td>
<td>Keeps backslashes. Without it <code>\\\\fs02</code> becomes <code>\\fs02</code> and <code>\\b</code> becomes <code>b</code></td>
</tr>
<tr>
<td><code>IFS=</code></td>
<td>Keeps spaces at the start and the end of the line</td>
</tr>
<tr>
<td><code>&lt; file</code></td>
<td>Feeds the whole loop from the file</td>
</tr>
</tbody></table></div>
<p>Forget <code>-r</code> and Windows paths lose their backslashes. Forget <code>IFS=</code> and indented lines lose their indent. ShellCheck warns about a missing <code>-r</code> (SC2162).</p>
<p>A last line without a newline at the end is skipped by <code>read</code>. <code>while IFS= read -r line || [[ -n $line ]]</code> catches it too.</p>
<h2 id="s-splitting-lines-into-fields">Splitting lines into fields</h2>
<p>Give <code>read</code> more than one name, and it splits the line at the characters in <code>IFS</code>. The last name gets the rest of the line. <code>_</code> is a name for the fields you do not need.</p>
<pre><code class="language-bash">while IFS=: read -r user _ uid _ _ home shell; do
  [[ $shell == */nologin ]] &amp;&amp; continue
  echo &quot;$user $uid $shell&quot;
done &lt; /etc/passwd
</code></pre>
<p><code>IFS=:</code> before <code>read</code> changes the separator for that one command only, so the rest of the script is not affected.</p>
<p>For a CSV file, split at the comma and skip the header line first:</p>
<pre><code class="language-bash">total=0
{
  read -r                       # the header, thrown away
  while IFS=, read -r container berth weight status; do
    (( total += weight ))
  done
} &lt; manifests/north.csv
echo &quot;Total: $total kg&quot;
</code></pre>
<p><code>tail -n +2 file</code> gives the same without the header. Plain splitting at commas breaks on quoted fields like <code>&quot;Smith, J&quot;</code>, so use it for simple exports only.</p>
<h2 id="s-reading-the-output-of-a-command">Reading the output of a command</h2>
<p>A pipe into <code>while</code> looks natural, but each part of a pipe runs in its own subshell. The loop changes a copy of the variable, and the copy disappears when the pipe ends.</p>
<pre><code class="language-bash">count=0
grep &#39;/bin/bash$&#39; /etc/passwd | while read -r line; do
  (( count++ ))
done
echo &quot;$count&quot;                   # prints 0
</code></pre>
<p>Feed the loop with <strong>process substitution</strong> instead. <code>&lt;(cmd)</code> looks like a file to the loop, and the loop itself runs in your shell.</p>
<pre><code class="language-bash">count=0
while read -r line; do
  (( count++ ))
done &lt; &lt;(grep &#39;/bin/bash$&#39; /etc/passwd)
echo &quot;$count&quot;                   # prints 5
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th>Loop runs in</th>
<th>Variables after the loop</th>
</tr>
</thead>
<tbody><tr>
<td><code>cmd | while read</code></td>
<td>A subshell</td>
<td>Lost</td>
</tr>
<tr>
<td><code>while read ... done &lt; file</code></td>
<td>Your shell</td>
<td>Kept</td>
</tr>
<tr>
<td><code>while read ... done &lt; &lt;(cmd)</code></td>
<td>Your shell</td>
<td>Kept</td>
</tr>
<tr>
<td><code>while read ... done &lt;&lt;&lt; &quot;$text&quot;</code></td>
<td>Your shell</td>
<td>Kept</td>
</tr>
</tbody></table></div>
<p>The space between the two <code>&lt;</code> matters: <code>&lt; &lt;(cmd)</code> is a redirect from a process substitution.</p>
<h2 id="s-break-and-continue">break and continue</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>continue</code></td>
<td>Skips the rest of this round and starts the next</td>
</tr>
<tr>
<td><code>break</code></td>
<td>Leaves the loop at once</td>
</tr>
<tr>
<td><code>break 2</code> or <code>continue 2</code></td>
<td>The same for the loop around this one</td>
</tr>
</tbody></table></div>
<pre><code class="language-bash">while read -r h; do
  [[ -z $h || $h == \\#* ]] &amp;&amp; continue     # skip empty lines and comments
  if ! ping -c 1 -W 1 &quot;$h&quot; &gt;/dev/null 2&gt;&amp;1; then
    echo &quot;First host down: $h&quot;
    break
  fi
done &lt; servers.txt
</code></pre>
<h2 id="s-nested-loops">Nested loops</h2>
<p>A loop inside a loop runs its body for every pair. Give each loop its own variable name.</p>
<pre><code class="language-bash">for f in logs/*.log; do
  for level in ERROR WARN; do
    printf &#39;%-20s %-5s %s\\n&#39; &quot;$f&quot; &quot;$level&quot; &quot;$(grep -c &quot;$level&quot; &quot;$f&quot;)&quot;
  done
done
</code></pre>
<h2 id="s-progress-counters">Progress counters</h2>
<p><code>printf</code> prints exactly what you ask for and pads columns. <code>%d</code> is a number, <code>%-12s</code> is text padded to 12 characters on the left, <code>%5s</code> on the right.</p>
<pre><code class="language-bash">total=$(wc -l &lt; servers.txt)
n=0
while read -r h; do
  (( n++ ))
  printf &#39;[%d/%d] %-12s\\n&#39; &quot;$n&quot; &quot;$total&quot; &quot;$h&quot;
done &lt; servers.txt
</code></pre>
<p>For a counter that updates on one line, start with <code>\\r</code> and no <code>\\n</code>: <code>printf &#39;\\r%d/%d&#39; &quot;$n&quot; &quot;$total&quot;</code>, then <code>echo</code> once at the end.</p>
<h2 id="s-commands-inside-a-while-read-loop">Commands inside a while read loop</h2>
<p>A command in the loop that reads from standard input eats the rest of the file. <code>ssh</code> is the usual one: the loop stops after the first host. Give such a command its own input with <code>ssh -n</code> or <code>&lt; /dev/null</code>, or read the file through another channel.</p>
`,module:"05-scripting",rabbits:[{id:"l04-zero-padding",title:"The zeros came late",story:"Brace ranges like {1..10} arrived in bash 3.0 in 2004. Padding with zeros, as in {01..12}, and a step, as in {0..100..5}, only came with bash 4.0 in 2009. Scripts that use them still fail on old systems that never got past bash 3.",clue:"Give a brace range a third number, the step.",when:"tried(/\\{-?\\d+\\.\\.-?\\d+\\.\\.-?\\d+\\}/)",link:["What changed in each bash version","https://tiswww.case.edu/php/chet/bash/NEWS"],clueHtml:"Give a brace range a third number, the step."},{id:"l04-newline-names",title:"A file name with a line break",story:"On Linux a file name may contain any byte except the slash and the zero byte, so a name can hold a newline, a tab or an escape code for the terminal. David A. Wheeler wrote a long essay asking for these names to be forbidden. They are still allowed.",clue:"Make a file whose name has a newline in it, with `touch $'a\\nb'`, and list the folder.",when:"tried(/touch\\s+\\$'[^']*\\\\n/)",link:["Fixing Unix and Linux file names","https://dwheeler.com/essays/fixing-unix-linux-filenames.html"],clueHtml:"Make a file whose name has a newline in it, with <code>touch $&#39;a\\nb&#39;</code>, and list the folder."},{id:"l04-faq-24",title:"Question number 24",story:"Why does a variable set in a pipe into while vanish? It is asked so often on the #bash help channel on IRC that its regulars gave it a number in their FAQ. In a script, shopt -s lastpipe since bash 4.2 runs the last part of a pipe in the main shell instead.",clue:"Ask bash about the option that runs the last part of a pipe in the main shell.",when:"tried(/lastpipe/)",link:["BashFAQ 24","https://mywiki.wooledge.org/BashFAQ/024"],clueHtml:"Ask bash about the option that runs the last part of a pipe in the main shell."},{id:"l04-carriage-return",title:"The return of the carriage",story:"Windows ends a line with two bytes, CR and LF, a habit from teleprinters: one moved the print head back, the other moved the paper up. Read such a file in bash and every line ends with an invisible \\r, which cat -A shows as ^M. tr -d '\\r' removes it.",clue:"Make a line that ends in `\\r\\n` with printf, read it, and look at it with `cat -A`.",when:"tried(/cat\\s+-\\w*[AvetE]/) && tried(/\\\\r/)",link:["Newline","https://en.wikipedia.org/wiki/Newline"],clueHtml:"Make a line that ends in <code>\\r\\n</code> with printf, read it, and look at it with <code>cat -A</code>."}]},{schema_version:1,id:"05-arrays",title:"Arrays and counting",summary:"Keep lists in arrays instead of in long strings, count things per key with associative arrays, and turn an auth log into a clear table of who tried to get in.",track:"core",difficulty:"intermediate",estimated_minutes:40,tags:["bash","scripting","arrays","associative arrays","mapfile","log analysis"],objectives:["Create","change and read indexed arrays","Load a file or a command into an array with mapfile","Count per key with an associative array","Pass an array to a function and print a neat table"],standards:{mitre_attack:["T1059.004","T1110.001"],nist:["NICE K0068","SP 800-53 AU-6"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","editor","files","guide"],open:["terminal"],files:[{path:"/home/learner/data/ships.txt",age:2,content:`Aurora
Nordic Tern
Kestrel
Maren Star
Halcyon
Grey Heron
Valda
Cormorant Bay
North Sound
`},{path:"/home/learner/data/calls.txt",age:0,content:`Kestrel
Aurora
Valda
Kestrel
Grey Heron
Aurora
Tidewater
Kestrel
Valda
Brightwater
Aurora
`},{path:"/home/learner/inventory/owners.txt",age:12,content:`web01 priya
backup01 ops
db01 marcus
files01 learner
mail01 deploy
`},{path:"/home/learner/inventory/alerts.txt",age:0,content:`web01
db01
cctv03
web01
files01
web01
cctv03
web01
mail01
`},{path:"/home/learner/scripts",dir:!0,age:5},{path:"/var/log/auth.log",owner:"syslog",group:"adm",mode:"640",age:0,content:`Nov 18 01:12:04 files01 sshd[41100]: Invalid user admin from 203.0.113.77 port 51234
Nov 18 01:12:04 files01 sshd[41100]: Failed password for invalid user admin from 203.0.113.77 port 51234 ssh2
Nov 18 01:12:09 files01 sshd[41103]: Invalid user admin from 203.0.113.77 port 51240
Nov 18 01:12:09 files01 sshd[41103]: Failed password for invalid user admin from 203.0.113.77 port 51240 ssh2
Nov 18 01:12:15 files01 sshd[41106]: Invalid user test from 203.0.113.77 port 51262
Nov 18 01:12:15 files01 sshd[41106]: Failed password for invalid user test from 203.0.113.77 port 51262 ssh2
Nov 18 01:12:22 files01 sshd[41109]: Failed password for root from 203.0.113.77 port 51288 ssh2
Nov 18 01:12:22 files01 sshd[41111]: Connection closed by authenticating user root 203.0.113.77 port 51288 [preauth]
Nov 18 01:40:51 files01 sshd[41112]: Invalid user oracle from 198.51.100.23 port 40112
Nov 18 01:40:51 files01 sshd[41112]: Failed password for invalid user oracle from 198.51.100.23 port 40112 ssh2
Nov 18 01:41:30 files01 sshd[41115]: Invalid user postgres from 198.51.100.23 port 40180
Nov 18 01:41:30 files01 sshd[41115]: Failed password for invalid user postgres from 198.51.100.23 port 40180 ssh2
Nov 18 02:17:01 files01 CRON[41190]: pam_unix(cron:session): session opened for user root(uid=0) by root(uid=0)
Nov 18 02:17:01 files01 CRON[41190]: pam_unix(cron:session): session closed for user root
Nov 18 02:58:13 files01 sshd[41118]: Failed password for root from 203.0.113.77 port 52011 ssh2
Nov 18 02:58:19 files01 sshd[41120]: Failed password for root from 203.0.113.77 port 52019 ssh2
Nov 18 02:58:26 files01 sshd[41122]: Invalid user ubuntu from 203.0.113.77 port 52031
Nov 18 02:58:26 files01 sshd[41122]: Failed password for invalid user ubuntu from 203.0.113.77 port 52031 ssh2
Nov 18 03:05:44 files01 sshd[41125]: Invalid user pi from 203.0.113.142 port 60440
Nov 18 03:05:44 files01 sshd[41125]: Failed password for invalid user pi from 203.0.113.142 port 60440 ssh2
Nov 18 03:22:10 files01 sshd[41128]: Failed password for root from 198.51.100.23 port 40977 ssh2
Nov 18 03:22:15 files01 sshd[41130]: Invalid user git from 198.51.100.23 port 40981
Nov 18 03:22:15 files01 sshd[41130]: Failed password for invalid user git from 198.51.100.23 port 40981 ssh2
Nov 18 04:46:02 files01 sshd[41133]: Failed password for deploy from 192.0.2.45 port 33810 ssh2
Nov 18 04:46:09 files01 sshd[41135]: Failed password for deploy from 192.0.2.45 port 33816 ssh2
Nov 18 04:46:17 files01 sshd[41137]: Failed password for deploy from 192.0.2.45 port 33822 ssh2
Nov 18 04:46:25 files01 sshd[41139]: Accepted password for deploy from 192.0.2.45 port 33830 ssh2
Nov 18 04:46:25 files01 sshd[41139]: pam_unix(sshd:session): session opened for user deploy(uid=1004) by (uid=0)
Nov 18 05:10:37 files01 sshd[41141]: Failed password for ubuntu from 203.0.113.142 port 60911 ssh2
Nov 18 05:31:02 files01 sshd[41143]: Invalid user admin from 203.0.113.77 port 53340
Nov 18 05:31:02 files01 sshd[41143]: Failed password for invalid user admin from 203.0.113.77 port 53340 ssh2
Nov 18 06:02:48 files01 sshd[41146]: Failed password for root from 198.51.100.23 port 41502 ssh2
Nov 18 07:58:40 files01 sshd[41148]: Accepted publickey for priya from 10.20.4.31 port 50122 ssh2: ED25519 SHA256:pR1yaSimulatedKeyFingerprint0000000000000
Nov 18 07:58:40 files01 sshd[41148]: pam_unix(sshd:session): session opened for user priya(uid=1002) by (uid=0)
Nov 18 08:14:19 files01 sshd[41150]: Invalid user support from 203.0.113.77 port 53987
Nov 18 08:14:19 files01 sshd[41150]: Failed password for invalid user support from 203.0.113.77 port 53987 ssh2
Nov 18 08:31:05 files01 sshd[41153]: Accepted password for ops from 10.20.6.44 port 49731 ssh2
Nov 18 08:31:05 files01 sshd[41153]: pam_unix(sshd:session): session opened for user ops(uid=1001) by (uid=0)
`}]},checks:[{id:"make",title:"Make an array `cranes` with `STS-1`, `STS-2` and `STS-3`, add `STS-4` to the end, and print how many elements it has",type:"simulated_state",condition:"said(/#cranes\\[[@*]\\]/, /^\\s*4\\s*$/m)",see:{t:"Indexed arrays",id:"s-indexed-arrays"},near:[{k:"cmd",re:"cranes\\+=[^(]",fl:"",html:"Without brackets, <code>+=</code> adds text to element 0, which is now <code>STS-1STS-4</code>. Start again with <code>cranes=(STS-1 STS-2 STS-3)</code> and add with <code>cranes+=(STS-4)</code>."},{k:"cmd",re:"\\$\\{#cranes\\}",fl:"",html:"<code>${#cranes}</code> is the length of the first element in characters. Count the elements with <code>${#cranes[@]}</code>."},{k:"cmd",re:"\\$cranes\\[",fl:"",html:"<code>$cranes[1]</code> is the first element followed by the text <code>[1]</code>. Use braces: <code>${cranes[1]}</code>."}],hints:["Create it with <code>cranes=(...)</code>, append with <code>cranes+=(...)</code>, then count with <code>${#cranes[@]}</code>.","<code>cranes=(STS-1 STS-2 STS-3)</code>, then <code>cranes+=(STS-4)</code>.","<code>cranes=(STS-1 STS-2 STS-3); cranes+=(STS-4); echo &quot;${#cranes[@]}&quot;</code> prints 4."],learnHtml:"Round brackets make an array, and <code>+=( )</code> adds to its end. <code>${#cranes[@]}</code> counts the elements. The brackets after <code>+=</code> matter: without them bash glues the text onto the first element.",answer:{cmds:['cranes=(STS-1 STS-2 STS-3); cranes+=(STS-4); echo "${#cranes[@]}"']},titleHtml:"Make an array <code>cranes</code> with <code>STS-1</code>, <code>STS-2</code> and <code>STS-3</code>, add <code>STS-4</code> to the end, and print how many elements it has"},{id:"index",title:"Load `data/ships.txt` into an array `ships` with `mapfile -t`. Which ship is `${ships[3]}`?",type:"answer_submitted",prompt:"Ship",accept:["Maren Star"],see:{t:"Loading lines with mapfile",id:"s-loading-lines-with-mapfile"},near:[{k:"ans",v:"Kestrel",html:"Kestrel is the third line, which is index 2. Counting starts at 0."},{k:"ans",v:"Halcyon",html:"That is index 4. Run <code>echo &quot;${ships[3]}&quot;</code>."}],hints:["<code>mapfile -t ships &lt; data/ships.txt</code>, then <code>echo &quot;${ships[3]}&quot;</code>.","Count from zero: index 0 is the first line of the file.","<code>${ships[3]}</code> is <strong>Maren Star</strong>, the fourth line."],learnHtml:"<code>mapfile -t</code> puts each line of the file into its own element and drops the newline. Indexes start at 0, so <code>${ships[3]}</code> is the fourth line, not the third.",answer:{v:"Maren Star"},titleHtml:"Load <code>data/ships.txt</code> into an array <code>ships</code> with <code>mapfile -t</code>. Which ship is <code>${ships[3]}</code>?"},{id:"split",title:"Run `n=0; for s in ${ships[@]}; do (( n++ )); done; echo $n`, without quotes around the array. How many rounds does the loop make?",type:"answer_submitted",prompt:"Rounds",accept:["14","fourteen"],see:{t:"All elements at once",id:"s-all-elements-at-once"},near:[{k:"ans",v:"9",html:"That is what <code>&quot;${ships[@]}&quot;</code> with quotes gives. Run the loop without the quotes."},{k:"ans",v:"13",html:"Count the two-word names again: Nordic Tern, Maren Star, Grey Heron, Cormorant Bay and North Sound."}],hints:["Run the loop as written, then once more with <code>&quot;${ships[@]}&quot;</code> in quotes, and compare.","Count the names with a space in them, and add them to the nine lines.","The unquoted loop runs <strong>14</strong> times: 9 ships, five of them with two words."],learnHtml:"Without quotes, <code>${ships[@]}</code> is split again at every space, like any unquoted text. A two-word name like <code>Grey Heron</code> becomes two rounds. With quotes, each element stays whole.",answer:{v:"14"},titleHtml:"Run <code>n=0; for s in ${ships[@]}; do (( n++ )); done; echo $n</code>, without quotes around the array. How many rounds does the loop make?"},{id:"gap",title:"Remove Kestrel with `unset 'ships[2]'`, then print every ship with `for (( i=0; i<${#ships[@]}; i++ ))`. Which ship is missing besides Kestrel?",type:"answer_submitted",prompt:"Ship",accept:["North Sound"],see:{t:"Gaps",id:"s-gaps"},near:[{k:"ans",v:"Cormorant Bay",html:"Cormorant Bay is index 7, and the loop still prints it. Look at the last line of <code>data/ships.txt</code>."},{k:"ans",v:"Kestrel",html:"Kestrel is the one you removed. The question is which other ship goes missing."}],hints:["Run the unset and the loop, then compare with <code>declare -p ships</code>, which shows every index that is left.","The loop goes from 0 to 7. Which index does it never reach?","It never reaches index 8, so <strong>North Sound</strong> is missing too."],learnHtml:"<code>unset</code> takes one element away, but the others keep their indexes. Now the length is 8 and the highest index is still 8. A loop from 0 to the length stops one short, and prints an empty line for the gap.",answer:{v:"North Sound"},titleHtml:"Remove Kestrel with <code>unset &#39;ships[2]&#39;</code>, then print every ship with <code>for (( i=0; i&lt;${#ships[@]}; i++ ))</code>. Which ship is missing besides Kestrel?"},{id:"unique",title:"Load the ships in `data/calls.txt` into an array, sorted and without duplicates, and print how many there are",detail:"Use `mapfile -t` with a process substitution.",type:"simulated_state",condition:"mapfile && tried(/sort/) && said(/#\\w+\\[[@*]\\]/, /^\\s*6\\s*$/m)",see:{t:"Sorting and removing duplicates",id:"s-sorting-and-removing-duplicates"},near:[{k:"cmd",re:"\\|\\s*mapfile",fl:"",html:"The end of a pipe runs in a subshell, so the array is gone afterwards. Write <code>mapfile -t calls &lt; &lt;(sort -u data/calls.txt)</code>."},{k:"cmd",re:"=\\(\\$\\(",fl:"",html:"<code>arr=($(...))</code> splits at the spaces, so Grey Heron becomes two elements. Use <code>mapfile -t</code>."}],hints:["<code>mapfile -t calls &lt; &lt;(sort -u data/calls.txt)</code>, then count the elements.","<code>echo &quot;${#calls[@]}&quot;</code> prints the number. <code>printf &#39;%s\\n&#39; &quot;${calls[@]}&quot;</code> shows them, one per line.","<code>mapfile -t calls &lt; &lt;(sort -u data/calls.txt); echo &quot;${#calls[@]}&quot;</code> prints 6."],learnHtml:"Bash cannot sort by itself. <code>sort -u</code> sorts the lines and drops repeats, and <code>mapfile</code> reads the result through <code>&lt; &lt;( )</code>. The loop and the array stay in your own shell.",answer:{cmds:['mapfile -t calls < <(sort -u data/calls.txt); echo "${#calls[@]}"']},titleHtml:"Load the ships in <code>data/calls.txt</code> into an array, sorted and without duplicates, and print how many there are",detailHtml:"Use <code>mapfile -t</code> with a process substitution."},{id:"count",title:"Write `scripts/fails.sh`: count the failed logins per IP in `/var/log/auth.log` with an associative array `fails`, print each IP with its count, and run it",detail:"Only lines with `Failed password` count.",type:"simulated_state",condition:"(typed(/declare\\s+-A/) || has(/home/learner/scripts/fails.sh, /declare\\s+-\\w*A/)) && said(/\\$\\{!\\w+\\[[@*]\\]\\}|\\.sh\\b/, /^(?=[\\s\\S]*(203\\.0\\.113\\.77\\D{1,20}9\\b|\\b9\\D{1,20}203\\.0\\.113\\.77\\b))(?=[\\s\\S]*(198\\.51\\.100\\.23\\D{1,20}5\\b|\\b5\\D{1,20}198\\.51\\.100\\.23\\b))/)",see:{t:"Counting per key",id:"s-counting-per-key"},near:[{k:"if",cond:'printed(/invalid arithmetic operator \\(error token is "\\.0\\./)',html:"bash took the IP for a sum, so the array is not declared. Put <code>declare -A fails</code> before the loop."},{k:"if",cond:"printed(/!\\w+",html:"event not found/): The terminal read <code>!fails</code> as a history command. Put the loop in <code>scripts/fails.sh</code>, where <code>!</code> has no special meaning, and run the script."},{k:"cmd",re:"grep -oE[\\s\\S]*auth\\.log(?![\\s\\S]*Failed)",fl:"",html:"Count only the <code>Failed password</code> lines. The Invalid user lines name the same IPs a second time."},{k:"if",cond:"has(/home/learner/scripts/fails.sh, /declare\\s+-A/)",html:"The script declares the array. Run it with <code>bash scripts/fails.sh</code> and compare the counts with the log."}],hints:["Write the script in the Text Editor. Start with <code>declare -A fails</code>, then <code>while read -r ip; do (( fails[$ip]++ )); done &lt; &lt;(...)</code>.","Inside <code>&lt; &lt;( )</code>: <code>grep &#39;Failed password&#39; /var/log/auth.log | grep -oE &#39;([0-9]{1,3}\\.){3}[0-9]{1,3}&#39;</code>. Then print with <code>for ip in &quot;${!fails[@]}&quot;; do echo &quot;$ip ${fails[$ip]}&quot;; done</code>.","<code>scripts/fails.sh</code> holds <code>declare -A fails</code>, the <code>while read -r ip; do (( fails[$ip]++ )); done &lt; &lt;(grep &#39;Failed password&#39; /var/log/auth.log | grep -oE &#39;([0-9]{1,3}\\.){3}[0-9]{1,3}&#39;)</code> loop and the <code>for ip in &quot;${!fails[@]}&quot;; do echo &quot;$ip ${fails[$ip]}&quot;; done</code> loop. Run it with <code>bash scripts/fails.sh</code>."],learnHtml:"An associative array uses text as keys. <code>(( fails[$ip]++ ))</code> adds one to the counter of that IP, and a key that is not there yet starts at 0. <code>grep -oE</code> cuts the IPs out of the Failed password lines, and <code>&quot;${!fails[@]}&quot;</code> lists the keys at the end.",answer:{cmds:[`printf '%s\\n' '#!/bin/bash' '# Failed logins per IP' 'declare -A fails' 'while read -r ip; do' '  (( fails[$ip]++ ))' "done < <(grep 'Failed password' /var/log/auth.log | grep -oE '([0-9]{1,3}\\.){3}[0-9]{1,3}')" 'for ip in "\${!fails[@]}"; do' '  echo "$ip \${fails[$ip]}"' 'done' > scripts/fails.sh`,"bash scripts/fails.sh"]},titleHtml:"Write <code>scripts/fails.sh</code>: count the failed logins per IP in <code>/var/log/auth.log</code> with an associative array <code>fails</code>, print each IP with its count, and run it",detailHtml:"Only lines with <code>Failed password</code> count."},{id:"distinct",title:"Load the script with `source scripts/fails.sh`, so that `fails` stays in your shell. How many different IPs failed at least once? Ask the array.",type:"answer_submitted",prompt:"IPs",accept:["4","four"],see:{t:"Associative arrays",id:"s-associative-arrays"},near:[{k:"ans",v:"19",html:"That is the number of failed passwords. The question is how many different IPs."},{k:"ans",v:"3",html:"Look at the list again, and count every IP with at least one failure."},{k:"ans",v:"0",html:"The array lived in the bash that ran the script. Load it with <code>source scripts/fails.sh</code> first."}],hints:["Run <code>source scripts/fails.sh</code>, then ask the array how many keys it has.","<code>echo &quot;${#fails[@]}&quot;</code>","It prints <strong>4</strong>: 203.0.113.77, 198.51.100.23, 192.0.2.45 and 203.0.113.142."],learnHtml:"A script that runs in its own bash forgets its arrays when it ends. <code>source</code> runs it in your shell, so <code>fails</code> is still there afterwards. <code>${#fails[@]}</code> then counts the keys, which are the different IPs.",answer:{v:"4"},titleHtml:"Load the script with <code>source scripts/fails.sh</code>, so that <code>fails</code> stays in your shell. How many different IPs failed at least once? Ask the array."},{id:"inside",title:"Go through the `Accepted` lines and test each IP with `[[ -v fails[$ip] ]]`. Which IP failed first and then got in?",type:"answer_submitted",prompt:"IP",accept:["192.0.2.45"],see:{t:"Associative arrays",id:"s-associative-arrays"},near:[{k:"ans",v:"203.0.113.77",html:"That IP failed most often, but it never got in. Test the Accepted IPs against the array."},{k:"ans",v:"10.20.4.31",html:"priya logged in from there with her key, and never failed. Test each Accepted IP with <code>[[ -v fails[$ip] ]]</code>."}],hints:["Loop over the IPs of the Accepted lines, with the same <code>grep -oE</code> as before, and test each with <code>[[ -v fails[$ip] ]]</code>.","<code>while read -r ip; do [[ -v fails[$ip] ]] &amp;&amp; echo &quot;$ip&quot;; done &lt; &lt;(grep Accepted /var/log/auth.log | grep -oE &#39;([0-9]{1,3}\\.){3}[0-9]{1,3}&#39;)</code>","It prints <strong>192.0.2.45</strong>: three wrong passwords for deploy, then a right one."],learnHtml:"<code>[[ -v fails[$ip] ]]</code> is true when the key exists. Looping over the Accepted lines and testing each IP finds the address that guessed wrong first and then got in, the classic sign of a guessed password.",answer:{v:"192.0.2.45"},titleHtml:"Go through the <code>Accepted</code> lines and test each IP with <code>[[ -v fails[$ip] ]]</code>. Which IP failed first and then got in?"},{id:"sorted",title:"Change `fails.sh` so that it prints the IPs sorted by IP, and run it again",detail:"The keys of an associative array come out in no fixed order.",type:"simulated_state",condition:"said(/sort|\\.sh\\b/, /192\\.0\\.2\\.45[^\\n]*\\n[^\\n]*198\\.51\\.100\\.23[^\\n]*\\n[^\\n]*203\\.0\\.113\\.(142|77)[^\\n]*\\n[^\\n]*203\\.0\\.113\\.(77|142)/)",see:{t:"Keys in order",id:"s-keys-in-order"},near:[{k:"if",cond:'has(/home/learner/scripts/fails.sh, /\\$\\{!fails\\[@\\]\\}"?\\s*\\|/)',html:"The pipe must come after <code>done</code>, so that it sorts the lines the loop prints."}],hints:["Change the last line of the script from <code>done</code> to <code>done | sort</code>.","The pipe must come after <code>done</code>, so that it sorts the lines the loop prints. <code>sort -V</code> would sort the numbers inside the IPs.","Make the last line <code>done | sort</code>, then <code>bash scripts/fails.sh</code>. It starts with 192.0.2.45."],learnHtml:"bash keeps the keys of an associative array in a hash table, so they come out in an order that means nothing. Send the lines of the printing loop through <code>sort</code>: put <code>| sort</code> after its <code>done</code>.",answer:{cmds:["sed -i 's/^done$/done | sort/' scripts/fails.sh","bash scripts/fails.sh"]},titleHtml:"Change <code>fails.sh</code> so that it prints the IPs sorted by IP, and run it again",detailHtml:"The keys of an associative array come out in no fixed order."},{id:"owners",title:"Load `inventory/owners.txt` into an associative array `owner`. Then print each host in `inventory/alerts.txt` with its owner, or `unknown` when it has none",detail:"Test with `[[ -v owner[$h] ]]`.",type:"simulated_state",condition:"tried(/-v\\s+\\w+\\[/) && said(/alerts/, /^(?=[\\s\\S]*cctv03[^\\n]*unknown)(?=[\\s\\S]*web01[^\\n]*priya)/)",see:{t:"Associative arrays",id:"s-associative-arrays"},near:[{k:"cmd",re:":-unknown",fl:"",html:"That prints the right thing too. This task is about testing for a key with <code>[[ -v owner[$h] ]]</code>."},{k:"cmd",re:"-v\\s+owner\\[\\$h\\]\\s*\\]\\]",fl:"",html:"Good. Check that the alerts file comes in after <code>done</code>: <code>done &lt; inventory/alerts.txt</code>."}],hints:["Build the map: <code>declare -A owner; while read -r host name; do owner[$host]=$name; done &lt; inventory/owners.txt</code>.","Then loop over <code>inventory/alerts.txt</code> and use <code>if [[ -v owner[$h] ]]; then ... else echo &quot;$h unknown&quot;; fi</code>.","<code>while read -r h; do if [[ -v owner[$h] ]]; then echo &quot;$h ${owner[$h]}&quot;; else echo &quot;$h unknown&quot;; fi; done &lt; inventory/alerts.txt</code>"],learnHtml:"Read the two columns with <code>while read -r host name</code>, and store each pair with <code>owner[$host]=$name</code>. Then <code>[[ -v owner[$h] ]]</code> tells a known host from an unknown one, without a grep for every line.",answer:{cmds:["declare -A owner; while read -r host name; do owner[$host]=$name; done < inventory/owners.txt",'while read -r h; do if [[ -v owner[$h] ]]; then echo "$h ${owner[$h]}"; else echo "$h unknown"; fi; done < inventory/alerts.txt']},titleHtml:"Load <code>inventory/owners.txt</code> into an associative array <code>owner</code>. Then print each host in <code>inventory/alerts.txt</code> with its owner, or <code>unknown</code> when it has none",detailHtml:"Test with <code>[[ -v owner[$h] ]]</code>."},{id:"busiest",title:"Which person owns the host with the most alerts?",type:"answer_submitted",prompt:"Owner",accept:["priya"],see:{t:"Counting per key",id:"s-counting-per-key"},near:[{k:"ans",v:"web01",html:"That is the host. The question asks for the person who owns it."},{k:"ans",v:"cctv03",html:"cctv03 has two alerts and no owner. Which host has more?"}],hints:["Count the alerts per host first, with <code>sort inventory/alerts.txt | uniq -c</code> or a second associative array.","web01 has four alerts. Who owns it in <code>owners.txt</code>?","web01 has 4 alerts, and <code>${owner[web01]}</code> is <strong>priya</strong>."],learnHtml:"Two arrays work together here: count the alerts per host, then look up the owner of the top host. <code>sort | uniq -c | sort -rn</code> gives the same count without an array.",answer:{v:"priya"},titleHtml:"Which person owns the host with the most alerts?"},{id:"func",title:'Write a function `longest` that prints the longest of its arguments, and call it with `longest "${ships[@]}"`',detail:'Inside, loop over `"$@"` and compare `${#name}`.',type:"simulated_state",condition:'said(/longest\\s+"\\$\\{\\w+\\[@\\]\\}"/, /^Cormorant Bay$/m)',see:{t:"Arrays and functions",id:"s-arrays-and-functions"},near:[{k:"cmd",re:"longest\\s+\\$\\{?ships",fl:"",html:"Without quotes, the names are split at the spaces before the function sees them. Call it with <code>longest &quot;${ships[@]}&quot;</code>."},{k:"cmd",re:'longest\\s+"\\$\\{ships\\[\\*\\]\\}"',fl:"",html:"<code>&quot;${ships[*]}&quot;</code> is one single text, so the function gets one argument. Use <code>&quot;${ships[@]}&quot;</code>."}],hints:["Define it with <code>longest() { ... }</code>, loop with <code>for name in &quot;$@&quot;</code>, and keep the longest in a variable.","Inside the loop: <code>(( ${#name} &gt; ${#best} )) &amp;&amp; best=$name</code>. After it: <code>echo &quot;$best&quot;</code>.","<code>longest() { local best=&#39;&#39; name; for name in &quot;$@&quot;; do (( ${#name} &gt; ${#best} )) &amp;&amp; best=$name; done; echo &quot;$best&quot;; }</code>, then <code>mapfile -t ships &lt; data/ships.txt; longest &quot;${ships[@]}&quot;</code>. It prints Cormorant Bay."],learnHtml:"A function gets its arguments in <code>&quot;$@&quot;</code>, so <code>longest &quot;${ships[@]}&quot;</code> hands it every ship as one argument each. <code>${#name}</code> is the length of a text, and <code>local</code> keeps the function&#39;s variables to itself.",answer:{cmds:['longest() { local best=\'\' name; for name in "$@"; do (( ${#name} > ${#best} )) && best=$name; done; echo "$best"; }',"mapfile -t ships < data/ships.txt",'longest "${ships[@]}"']},titleHtml:"Write a function <code>longest</code> that prints the longest of its arguments, and call it with <code>longest &quot;${ships[@]}&quot;</code>",detailHtml:"Inside, loop over <code>&quot;$@&quot;</code> and compare <code>${#name}</code>."},{id:"table",title:"Make `fails.sh` print a table with a header line `IP` and `FAILS`, the IPs padded with `printf` to one width, and run it",detail:"A format like `'%-16s %5s\\n'` lines the columns up.",type:"simulated_state",condition:`said(/printf\\s+['"][^'"]*%-\\d+s|\\.sh\\b/, /^(?=\\s*IP\\b)(?=[\\s\\S]*203\\.0\\.113\\.142 {2,}2\\b)(?=[\\s\\S]*192\\.0\\.2\\.45 {2,}3\\b)/)`,see:{t:"Neat tables with printf",id:"s-neat-tables-with-printf"},near:[{k:"if",cond:`has(/home/learner/scripts/fails.sh, /printf\\s+['"]%s\\s/)`,html:"Plain <code>%s</code> prints the IP as it is, so the columns wander. Give it a width: <code>%-16s</code>."},{k:"if",cond:"printed(/^(?!\\s*IP\\b)[\\s\\S]*203\\.0\\.113\\.142 {2,}2\\b/)",html:"The rows line up. Print the header line <code>IP FAILS</code> with the same format, before the loop."}],hints:["Add <code>printf &#39;%-16s %5s\\n&#39; IP FAILS</code> before the printing loop, and use the same format in the loop.","In the loop: <code>printf &#39;%-16s %5d\\n&#39; &quot;$ip&quot; &quot;${fails[$ip]}&quot;</code>. Keep <code>| sort</code> after <code>done</code>, or use <code>sort -k2,2nr</code> for the biggest first.","The end of the script becomes <code>printf &#39;%-16s %5s\\n&#39; IP FAILS</code>, <code>for ip in &quot;${!fails[@]}&quot;; do</code>, <code>  printf &#39;%-16s %5d\\n&#39; &quot;$ip&quot; &quot;${fails[$ip]}&quot;</code>, <code>done | sort -k2,2nr</code>. Then <code>bash scripts/fails.sh</code>."],learnHtml:"<code>%-16s</code> pads the IP to 16 characters, so the counts start in the same column on every line. Print the header once before the loop, then one <code>printf</code> per IP inside it.",answer:{cmds:[`printf '%s\\n' '#!/bin/bash' '# Failed logins per IP' 'declare -A fails' 'while read -r ip; do' '  (( fails[$ip]++ ))' "done < <(grep 'Failed password' /var/log/auth.log | grep -oE '([0-9]{1,3}\\.){3}[0-9]{1,3}')" "printf '%-16s %5s\\n' IP FAILS" 'for ip in "\${!fails[@]}"; do' "  printf '%-16s %5d\\n' \\"\\$ip\\" \\"\\\${fails[\\$ip]}\\"" 'done | sort -k2,2nr' > scripts/fails.sh`,"bash scripts/fails.sh"]},titleHtml:"Make <code>fails.sh</code> print a table with a header line <code>IP</code> and <code>FAILS</code>, the IPs padded with <code>printf</code> to one width, and run it",detailHtml:"A format like <code>&#39;%-16s %5s\\n&#39;</code> lines the columns up."}],flags:[],quiz:[{id:"q1",prompt:'`a=("Grey Heron" Valda)`. How many arguments does `printf \'[%s]\\n\' "${a[*]}"` get after the format?',options:["2","3","1","0"],correct:2,explanation:'`"${a[*]}"` joins all elements into one text, with the first character of IFS between them. `"${a[@]}"` would give two, each element whole.',promptHtml:"<code>a=(&quot;Grey Heron&quot; Valda)</code>. How many arguments does <code>printf &#39;[%s]\\n&#39; &quot;${a[*]}&quot;</code> get after the format?",optionsHtml:["2","3","1","0"],explHtml:"<code>&quot;${a[*]}&quot;</code> joins all elements into one text, with the first character of IFS between them. <code>&quot;${a[@]}&quot;</code> would give two, each element whole."},{id:"q2",prompt:"After `a=(x y z); unset 'a[1]'`, what does `echo ${!a[@]}` print?",options:["0 1","0 1 2","1","0 2"],correct:3,explanation:'unset leaves a gap. The indexes do not move up, so loop over `"${!a[@]}"` or `"${a[@]}"`, not from 0 to the length.',promptHtml:"After <code>a=(x y z); unset &#39;a[1]&#39;</code>, what does <code>echo ${!a[@]}</code> print?",optionsHtml:["0 1","0 1 2","1","0 2"],explHtml:"unset leaves a gap. The indexes do not move up, so loop over <code>&quot;${!a[@]}&quot;</code> or <code>&quot;${a[@]}&quot;</code>, not from 0 to the length."},{id:"q3",prompt:"What happens without `declare -A` in `fails[203.0.113.77]=1`?",options:["The key is saved as text","The same, bash guesses the type","bash makes an indexed array and works out 203.0.113.77 as arithmetic, which fails","Nothing is saved"],correct:2,explanation:"Without `declare -A` the brackets hold arithmetic. Text keys like hostnames end up as variable names worth 0, so all of them share index 0, and an IP is a syntax error.",promptHtml:"What happens without <code>declare -A</code> in <code>fails[203.0.113.77]=1</code>?",optionsHtml:["The key is saved as text","The same, bash guesses the type","bash makes an indexed array and works out 203.0.113.77 as arithmetic, which fails","Nothing is saved"],explHtml:"Without <code>declare -A</code> the brackets hold arithmetic. Text keys like hostnames end up as variable names worth 0, so all of them share index 0, and an IP is a syntax error."},{id:"q4",prompt:"Which command fills an array with the lines of a file, one element per line?",options:["mapfile -t arr < file","arr=$(cat file)","arr=(file)","read arr < file"],correct:0,explanation:"`mapfile` (also called `readarray`) keeps each line whole, spaces included. `-t` removes the newline at the end of each element.",promptHtml:"Which command fills an array with the lines of a file, one element per line?",optionsHtml:["mapfile -t arr &lt; file","arr=$(cat file)","arr=(file)","read arr &lt; file"],explHtml:"<code>mapfile</code> (also called <code>readarray</code>) keeps each line whole, spaces included. <code>-t</code> removes the newline at the end of each element."},{id:"q5",prompt:'In what order does `for k in "${!map[@]}"` give the keys of an associative array?',options:["Sorted","Reverse order","No fixed order","The order they were added"],correct:2,explanation:"bash keeps them in a hash table. Pipe the keys through `sort` when the order matters, as in a report.",promptHtml:"In what order does <code>for k in &quot;${!map[@]}&quot;</code> give the keys of an associative array?",optionsHtml:["Sorted","Reverse order","No fixed order","The order they were added"],explHtml:"bash keeps them in a hash table. Pipe the keys through <code>sort</code> when the order matters, as in a report."}],groups:[{title:"Lists in order",checks:["make","index","split","gap","unique"]},{title:"Counting with keys",checks:["count","distinct","inside","sorted","owners","busiest"]},{title:"Functions and reports",checks:["func","table"]}],walk:`<ol>
<li><code>cranes=(STS-1 STS-2 STS-3); cranes+=(STS-4); echo &quot;\${#cranes[@]}&quot;</code> prints 4.</li>
<li><code>mapfile -t ships &lt; data/ships.txt; echo &quot;\${ships[3]}&quot;</code> prints Maren Star, the fourth line.</li>
<li>Without quotes, the five two-word names are split, so the loop runs 14 times instead of 9.</li>
<li>After <code>unset &#39;ships[2]&#39;</code> the length is 8, so the C-style loop stops at index 7, prints an empty line for the gap and never reaches North Sound at index 8.</li>
<li><code>mapfile -t calls &lt; &lt;(sort -u data/calls.txt); echo &quot;\${#calls[@]}&quot;</code> prints 6.</li>
<li>Write <code>scripts/fails.sh</code> with <code>declare -A fails</code> and <code>(( fails[$ip]++ ))</code>, and run it: 203.0.113.77 has 9, 198.51.100.23 has 5, 192.0.2.45 has 3 and 203.0.113.142 has 2. After <code>source scripts/fails.sh</code>, <code>\${#fails[@]}</code> is 4.</li>
<li>Of the three Accepted IPs, only 192.0.2.45 is a key in <code>fails</code>: three wrong passwords for deploy, then a right one.</li>
<li>Change the last <code>done</code> of the script to <code>done | sort</code>.</li>
<li>Read <code>owners.txt</code> with <code>while read -r host name; do owner[$host]=$name; done</code>. cctv03 has no owner. web01 has the most alerts, 4, and belongs to priya.</li>
<li><code>longest &quot;\${ships[@]}&quot;</code> prints Cormorant Bay.</li>
<li>In the script, <code>printf &#39;%-16s %5s\\n&#39; IP FAILS</code> before the loop, then one <code>printf &#39;%-16s %5d\\n&#39;</code> per IP.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to make, change and read an indexed array, and why the quotes around it matter</li>
<li>How to load a file or the output of a command into an array with <code>mapfile</code></li>
<li>How to sort an array and remove duplicates</li>
<li>How to count per key with an associative array, and test whether a key exists</li>
<li>How to hand an array to a function and print a neat table</li>
</ul>
<h2 id="s-indexed-arrays">Indexed arrays</h2>
<p>An array holds a list of values, each one whole, even with spaces in it. A plain string can only pretend to be a list, and falls apart at the first space.</p>
<pre><code class="language-bash">cranes=(STS-1 STS-2 &quot;STS 3&quot;)
cranes+=(STS-4)                 # append, with brackets
echo &quot;\${cranes[0]}&quot;             # STS-1, counting starts at 0
echo &quot;\${cranes[-1]}&quot;            # STS-4, the last one
echo &quot;\${#cranes[@]}&quot;            # 4 elements
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>a=(x y z)</code></td>
<td>A new array with three elements</td>
</tr>
<tr>
<td><code>a+=(w)</code></td>
<td>Adds <code>w</code> at the end. Without brackets, <code>a+=w</code> glues <code>w</code> onto element 0</td>
</tr>
<tr>
<td><code>a[5]=v</code></td>
<td>Sets index 5, even when 3 and 4 do not exist</td>
</tr>
<tr>
<td><code>\${a[1]}</code></td>
<td>One element. The braces are needed: <code>$a[1]</code> is <code>\${a[0]}</code> followed by <code>[1]</code></td>
</tr>
<tr>
<td><code>\${a[-1]}</code></td>
<td>The last element</td>
</tr>
<tr>
<td><code>\${#a[@]}</code></td>
<td>The number of elements</td>
</tr>
<tr>
<td><code>\${#a[1]}</code></td>
<td>The length of element 1, in characters</td>
</tr>
<tr>
<td><code>\${!a[@]}</code></td>
<td>The indexes that exist</td>
</tr>
<tr>
<td><code>\${a[@]:1:2}</code></td>
<td>A slice: 2 elements, starting at index 1</td>
</tr>
<tr>
<td><code>$a</code></td>
<td>Only element 0. A common mistake</td>
</tr>
</tbody></table></div>
<h2 id="s-all-elements-at-once">All elements at once</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th>Becomes</th>
</tr>
</thead>
<tbody><tr>
<td><code>&quot;\${a[@]}&quot;</code></td>
<td>One word per element, each kept whole. This is the one you want</td>
</tr>
<tr>
<td><code>&quot;\${a[*]}&quot;</code></td>
<td>One single word, the elements joined by the first character of <code>IFS</code></td>
</tr>
<tr>
<td><code>\${a[@]}</code> without quotes</td>
<td>Split again at every space, like any unquoted text</td>
</tr>
</tbody></table></div>
<pre><code class="language-bash">ships=(&quot;Grey Heron&quot; Valda)
for s in &quot;\${ships[@]}&quot;; do echo &quot;[$s]&quot;; done   # [Grey Heron] [Valda]
for s in \${ships[@]}; do echo &quot;[$s]&quot;; done     # [Grey] [Heron] [Valda]
( IFS=,; echo &quot;\${ships[*]}&quot; )                  # Grey Heron,Valda
</code></pre>
<p><code>&quot;\${a[*]}&quot;</code> is useful to print a list with a separator. The parentheses run it in a subshell, so <code>IFS</code> is back to normal afterwards.</p>
<h2 id="s-gaps">Gaps</h2>
<p><code>unset &#39;a[2]&#39;</code> removes one element. The others keep their indexes, so the array now has a gap, and its length is one less than its highest index plus one.</p>
<pre><code class="language-bash">a=(zero one two three)
unset &#39;a[1]&#39;
echo &quot;\${!a[@]}&quot;                 # 0 2 3
echo &quot;\${#a[@]}&quot;                 # 3
</code></pre>
<p>A loop from 0 to the length misses the last element and prints an empty one for the gap. Loop over the values or over the indexes instead:</p>
<pre><code class="language-bash">for v in &quot;\${a[@]}&quot;; do echo &quot;$v&quot;; done
for i in &quot;\${!a[@]}&quot;; do echo &quot;$i: \${a[i]}&quot;; done
</code></pre>
<p>Put quotes around <code>&#39;a[2]&#39;</code> in <code>unset</code>. Without them, the shell may read <code>a[2]</code> as a glob pattern and match a file called <code>a2</code>.</p>
<h2 id="s-loading-lines-with-mapfile">Loading lines with mapfile</h2>
<p><code>mapfile</code> (also called <code>readarray</code>) reads lines into an array, one element per line. <code>-t</code> removes the newline at the end of each line.</p>
<pre><code class="language-bash">mapfile -t ships &lt; data/ships.txt               # from a file
mapfile -t users &lt; &lt;(cut -d: -f1 /etc/passwd)   # from a command
echo &quot;\${#ships[@]} ships, the first is \${ships[0]}&quot;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>-t</code></td>
<td>Removes the newline from each element. Almost always wanted</td>
</tr>
<tr>
<td><code>-n 5</code></td>
<td>Reads 5 lines at most</td>
</tr>
<tr>
<td><code>-s 1</code></td>
<td>Skips the first line, like a header</td>
</tr>
<tr>
<td><code>-d &#39;&#39;</code></td>
<td>Splits at zero bytes, for <code>find -print0</code></td>
</tr>
</tbody></table></div>
<p>Like <code>while read</code>, <code>mapfile</code> must not sit at the end of a pipe: <code>cmd | mapfile -t a</code> fills an array in a subshell that disappears. Use <code>&lt; &lt;(cmd)</code>.</p>
<p><code>arr=($(cat file))</code> looks similar, but splits at every space and expands <code>*</code> into file names. Use <code>mapfile</code>.</p>
<h2 id="s-sorting-and-removing-duplicates">Sorting and removing duplicates</h2>
<p>Bash has no sort of its own. Print the elements one per line, let <code>sort</code> do the work, and read the result back.</p>
<pre><code class="language-bash">mapfile -t sorted &lt; &lt;(printf &#39;%s\\n&#39; &quot;\${ships[@]}&quot; | sort)
mapfile -t unique &lt; &lt;(sort -u data/calls.txt)
mapfile -t biggest &lt; &lt;(printf &#39;%s\\n&#39; &quot;\${sizes[@]}&quot; | sort -rn)
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Want</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td>A to Z</td>
<td><code>sort</code></td>
</tr>
<tr>
<td>Numbers, small to big</td>
<td><code>sort -n</code></td>
</tr>
<tr>
<td>Biggest first</td>
<td><code>sort -rn</code></td>
</tr>
<tr>
<td>Without duplicates</td>
<td><code>sort -u</code></td>
</tr>
<tr>
<td>IP addresses or versions</td>
<td><code>sort -V</code></td>
</tr>
<tr>
<td>How often each line appears</td>
<td><code>sort | uniq -c | sort -rn</code></td>
</tr>
</tbody></table></div>
<p><code>printf &#39;%s\\n&#39; &quot;\${a[@]}&quot;</code> repeats its format for every argument, so it prints one element per line. <code>echo &quot;\${a[@]}&quot;</code> would put them all on one line.</p>
<h2 id="s-associative-arrays">Associative arrays</h2>
<p>An associative array uses text as keys instead of numbers, like a dictionary. It must be declared with <code>declare -A</code>, before the first use.</p>
<pre><code class="language-bash">declare -A owner=([web01]=priya [db01]=marcus)
owner[mail01]=deploy
echo &quot;\${owner[web01]}&quot;          # priya
echo &quot;\${#owner[@]}&quot;             # 3 keys
echo &quot;\${!owner[@]}&quot;             # the keys
unset &#39;owner[db01]&#39;
</code></pre>
<p>Without <code>declare -A</code>, bash makes an indexed array and reads the key as arithmetic: <code>a[web01]</code> becomes <code>a[0]</code>, and <code>a[203.0.113.77]</code> is a syntax error.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Test</th>
<th>True when</th>
</tr>
</thead>
<tbody><tr>
<td><code>[[ -v owner[$h] ]]</code></td>
<td>The key exists, even with an empty value</td>
</tr>
<tr>
<td><code>[[ -n \${owner[$h]} ]]</code></td>
<td>The key exists and its value is not empty</td>
</tr>
<tr>
<td><code>\${owner[$h]:-unknown}</code></td>
<td>Not a test: gives the value, or <code>unknown</code></td>
</tr>
</tbody></table></div>
<h2 id="s-counting-per-key">Counting per key</h2>
<p>To count how often each thing appears, use the thing as the key and add 1 to its value. A key that is not there yet counts as 0.</p>
<pre><code class="language-bash">declare -A fails
while read -r ip; do
  (( fails[$ip]++ ))
done &lt; &lt;(grep &#39;Failed password&#39; /var/log/auth.log | grep -oE &#39;([0-9]{1,3}\\.){3}[0-9]{1,3}&#39;)

for ip in &quot;\${!fails[@]}&quot;; do
  echo &quot;$ip \${fails[$ip]}&quot;
done
</code></pre>
<p><code>grep -oE</code> prints only the part that matches the pattern, here the IP address. Only <code>Failed password</code> lines count: the <code>Invalid user</code> line before each one names the same IP again.</p>
<p>Watch out with <code>set -e</code>: <code>(( x++ ))</code> returns the old value, and when that is 0 the command counts as failed and stops the script. Write <code>(( ++fails[$ip] ))</code> or <code>fails[$ip]=$(( \${fails[$ip]:-0} + 1 ))</code> in strict scripts.</p>
<h2 id="s-keys-in-order">Keys in order</h2>
<p>The keys of an associative array come out in no fixed order, and the order can change between bash versions. For a report, sort them:</p>
<pre><code class="language-bash">for ip in &quot;\${!fails[@]}&quot;; do echo &quot;$ip \${fails[$ip]}&quot;; done | sort          # by IP
for ip in &quot;\${!fails[@]}&quot;; do echo &quot;\${fails[$ip]} $ip&quot;; done | sort -rn      # most first
while read -r ip; do echo &quot;$ip \${fails[$ip]}&quot;; done &lt; &lt;(printf &#39;%s\\n&#39; &quot;\${!fails[@]}&quot; | sort -V)
</code></pre>
<p><code>sort</code> compares text, so <code>203.0.113.142</code> comes before <code>203.0.113.77</code>. <code>sort -V</code> compares the numbers inside, and puts 77 first.</p>
<h2 id="s-arrays-and-functions">Arrays and functions</h2>
<p>A function cannot receive an array as one thing. Hand it the elements with <code>&quot;\${a[@]}&quot;</code>, and inside the function they are its arguments, <code>&quot;$@&quot;</code>.</p>
<pre><code class="language-bash">longest() {
  local best=&#39;&#39; name
  for name in &quot;$@&quot;; do
    (( \${#name} &gt; \${#best} )) &amp;&amp; best=$name
  done
  echo &quot;$best&quot;
}
longest &quot;\${ships[@]}&quot;
</code></pre>
<p>To get a list back, print one item per line and read it with <code>mapfile -t result &lt; &lt;(func ...)</code>. For an associative array, pass its name and use <code>local -n ref=$1</code> inside, a reference to the array of the caller.</p>
<h2 id="s-neat-tables-with-printf">Neat tables with printf</h2>
<p><code>printf</code> pads every value to the width you give, so the columns line up however long each value is.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Format</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>%s</code></td>
<td>Text as it is</td>
</tr>
<tr>
<td><code>%-16s</code></td>
<td>Text, padded with spaces on the right to 16 characters (left aligned)</td>
</tr>
<tr>
<td><code>%5s</code></td>
<td>Text, padded on the left to 5 characters (right aligned)</td>
</tr>
<tr>
<td><code>%5d</code></td>
<td>A whole number, right aligned in 5 characters</td>
</tr>
<tr>
<td><code>%05d</code></td>
<td>A number padded with zeros: 00042</td>
</tr>
<tr>
<td><code>\\n</code></td>
<td>The end of the line. printf adds none by itself</td>
</tr>
</tbody></table></div>
<pre><code class="language-bash">printf &#39;%-16s %5s\\n&#39; IP FAILS
for ip in &quot;\${!fails[@]}&quot;; do
  printf &#39;%-16s %5d\\n&#39; &quot;$ip&quot; &quot;\${fails[$ip]}&quot;
done | sort -k2,2nr
</code></pre>
<p>The header is printed before the loop, so <code>sort</code> only sorts the rows. <code>-k2,2nr</code> sorts by the second column, as numbers, biggest first. <code>column -t</code> is another way: it lines up any text that has spaces between the columns.</p>
`,module:"05-scripting",rabbits:[{id:"l05-old-mac-bash",title:"Stuck at version 3.2",story:"Associative arrays came with bash 4.0 in 2009. Apple never shipped it: bash 4 moved to the GPLv3 licence, so every Mac kept bash 3.2, first released in 2006, where declare -A is an error. In 2019 macOS Catalina made zsh the default shell instead.",clue:"Declare an associative array, the thing an old Mac cannot do.",when:"tried(/declare\\s+-\\w*A/)",link:["Z shell","https://en.wikipedia.org/wiki/Z_shell"],clueHtml:"Declare an associative array, the thing an old Mac cannot do."},{id:"l05-linked-list",title:"An array that is really a chain",story:"Inside bash, an indexed array is not a block of memory but a linked list of elements, which is why gaps cost nothing and a[1000000000]=x uses no more room than a[0]=x. To make loops fast, bash remembers the element it touched last and starts the next search from there.",clue:"Set an element at an index with ten digits, then ask for the number of elements.",when:"tried(/\\w+\\[\\d{7,}\\]=/)",link:["array.c in the bash source","https://git.savannah.gnu.org/cgit/bash.git/tree/array.c"],clueHtml:"Set an element at an index with ten digits, then ask for the number of elements."},{id:"l05-fail2ban",title:"A script that grew up",story:"Counting failed logins per IP and blocking the worst ones is what fail2ban does all day. Cyril Jaquier started it in 2004. It reads logs like auth.log with patterns, counts per address, and adds a firewall rule once an IP passes a limit in a given time.",clue:"Ask for the tool that turns this count into a firewall rule.",when:"tried(/fail2ban/)",link:["Fail2ban","https://en.wikipedia.org/wiki/Fail2ban"],clueHtml:"Ask for the tool that turns this count into a firewall rule."}]},{schema_version:1,id:"06-functions",title:"Functions and libraries",summary:"Turn repeated lines into functions, keep their variables to themselves, separate status from data, and share helpers between scripts with a small library.",track:"core",difficulty:"intermediate",estimated_minutes:40,tags:["bash","scripting","functions","local","return codes","source","libraries"],objectives:["Define functions and pass them arguments","Keep variables inside a function with local","Use return for success or failure and output for data","Write log and die helpers that use stderr","Share functions between scripts with a library loaded by source"],standards:{mitre_attack:["T1059.004"],nist:["NICE K0068","NICE S0257"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","editor","files","guide"],open:["terminal"],files:[{path:"/home/learner/scripts/fn-args.sh",mode:"755",age:2,content:`#!/bin/bash
# Who sees which arguments?
show() {
  echo "function: \\$1=$1, \\$#=$#"
}
echo "script:   \\$1=$1, \\$#=$#"
show berth4 gate7 crane2
`},{path:"/home/learner/scripts/leak.sh",mode:"755",age:2,content:`#!/bin/bash
# The list has 10 containers. The helper counts names.
count=10
tally() {
  count=0
  for name in "$@"; do
    count=$((count + 1))
  done
  echo "tally saw $count names"
}
tally gate7 crane2
echo "containers to check: $count"
`},{path:"/home/learner/scripts/ret.sh",mode:"755",age:2,content:`#!/bin/bash
# Status or data?
half() {
  echo $(( $1 / 2 ))
}
too_heavy() {
  (( $1 > 30 ))
}
weight=$(half 64)
echo "half of 64 is $weight"
if too_heavy 42; then
  echo "42 t is too heavy for crane 2"
fi
odd() {
  return 300
}
odd
echo "odd returned $?"
`},{path:"/home/learner/scripts/walk.sh",mode:"755",age:2,content:`#!/bin/bash
# Print a folder and everything below it, one level deeper per indent
set -euo pipefail
walk() {
  local dir="$1" indent="$2"
  local entry
  for entry in "$dir"/*; do
    [[ -e $entry ]] || continue
    echo "\${indent}\${entry##*/}"
    if [[ -d $entry ]]; then
      walk "$entry" "$indent  "
    fi
  done
}
echo "\${1:?usage: walk.sh FOLDER}"
walk "$1" "  "
`},{path:"/home/learner/scripts/gate-check.sh",mode:"755",age:1,content:`#!/bin/bash
# Morning check of the gate log
set -euo pipefail
logfile=\${1:-/srv/gate/gate.log}
echo "Checking $logfile"
opened=$(grep -c ' OPEN ' "$logfile")
echo "Gate opened $opened times"
echo "Done"
`},{path:"/home/learner/scripts/sort-ips.sh",mode:"755",age:1,content:`#!/bin/bash
# Mark every visitor address as internal or external
set -euo pipefail
while IFS= read -r ip; do
  if is_internal_ip "$ip"; then
    echo "$ip internal"
  else
    echo "$ip external"
  fi
done < /srv/gate/visitors.txt
`},{path:"/home/learner/scripts/shell-helpers.sh",mode:"755",age:1,content:`#!/bin/bash
# Helpers for your own shell, not a program.
mkcd() {
  mkdir -p "$1" && cd "$1"
}
`},{path:"/srv/gate",dir:!0,owner:"root",mode:"755",age:40},{path:"/srv/gate/gate.log",owner:"root",mode:"644",age:0,content:`2026-11-18 05:58:12 gate7 OPEN truck HL-4471
2026-11-18 06:02:40 gate7 CLOSE
2026-11-18 06:15:03 gate7 OPEN truck HL-2208
2026-11-18 06:16:44 gate7 CLOSE
2026-11-18 06:40:19 gate7 OPEN staff badge 2231
2026-11-18 06:41:02 gate7 CLOSE
`},{path:"/srv/gate/visitors.txt",owner:"root",mode:"644",age:0,content:`10.20.4.52
203.0.113.45
192.168.7.20
198.51.100.23
172.20.1.9
10.20.9.14
203.0.113.200
192.0.2.61
`},{path:"/srv/gate/archive",dir:!0,owner:"root",mode:"755",age:30},{path:"/srv/gate/archive/2025",dir:!0,owner:"root",mode:"755",age:30},{path:"/srv/gate/archive/2025/gate-2025-12.log.gz",owner:"root",mode:"644",binary:!0,content:"\b\0%NOISE3%",age:30},{path:"/srv/gate/archive/2026",dir:!0,owner:"root",mode:"755",age:20},{path:"/srv/gate/archive/2026/10",dir:!0,owner:"root",mode:"755",age:18},{path:"/srv/gate/archive/2026/10/gate-2026-10-31.log",owner:"root",mode:"644",content:`2026-10-31 06:01:10 gate7 OPEN truck HL-1102
`,age:18},{path:"/srv/gate/archive/2026/11",dir:!0,owner:"root",mode:"755",age:6},{path:"/srv/gate/archive/2026/11/gate-2026-11-01.log",owner:"root",mode:"644",content:`2026-11-01 05:59:41 gate7 OPEN truck HL-3390
`,age:17},{path:"/srv/gate/archive/2026/11/week46",dir:!0,owner:"root",mode:"755",age:6},{path:"/srv/gate/archive/2026/11/week46/gate-2026-11-12.log",owner:"root",mode:"644",content:`2026-11-12 06:12:05 gate7 OPEN truck HL-4471
`,age:6}]},checks:[{id:"def",title:"Define a function `berth` in your shell that prints `Berth` and its first argument. Call it as `berth 4`",detail:"It should print Berth 4.",type:"simulated_state",condition:"said(/^berth\\s+4\\s*$/, /Berth 4/)",see:{t:"Defining a function",id:"s-defining-a-function"},near:[{k:"cmd",re:"^berth\\s*\\(\\)\\s*\\{[^}]*[^;\\s]\\s*\\}",fl:"",html:"bash needs a <code>;</code> or a new line before the closing <code>}</code>. Write <code>berth() { echo &quot;Berth $1&quot;; }</code>."},{k:"cmd",re:"^berth\\s*\\(\\)\\s*\\{\\S",fl:"",html:"bash needs a space after <code>{</code>."},{k:"cmd",re:"^berth\\s*$",fl:"",html:"The function printed no number, because you called it without an argument. Try <code>berth 4</code>."}],hints:["Start with the name, then <code>()</code>, then the commands in braces. <code>$1</code> is the first argument.","<code>berth() { echo &quot;Berth $1&quot;; }</code>","Type <code>berth() { echo &quot;Berth $1&quot;; }</code>, then <code>berth 4</code>. It prints Berth 4."],learnHtml:"A function is a small command that you name yourself. Define it once with <code>name() { ...; }</code>, then call it by name with arguments, like any program. On one line, the spaces inside the braces and the <code>;</code> before <code>}</code> are required.",answer:{cmds:['berth() { echo "Berth $1"; }',"berth 4"]},titleHtml:"Define a function <code>berth</code> in your shell that prints <code>Berth</code> and its first argument. Call it as <code>berth 4</code>",detailHtml:"It should print Berth 4."},{id:"args",title:"Run `scripts/fn-args.sh crane`. Inside the function, what is `$1`?",type:"answer_submitted",prompt:"Value of $1",accept:["berth4"],see:{t:"Arguments in a function",id:"s-arguments-in-a-function"},near:[{k:"ans",v:"crane",html:"That is the script&#39;s <code>$1</code>. Look at the line that starts with function."},{k:"ans",v:"3",html:"That is <code>$#</code> inside the function. The task asks for <code>$1</code>."}],hints:["Run the script with the argument <code>crane</code> and compare the two lines it prints.","The first line is the script&#39;s view, the second line the function&#39;s view.","The function was called as <code>show berth4 gate7 crane2</code>, so its <code>$1</code> is <strong>berth4</strong>."],learnHtml:"A function gets its own <code>$1</code>, <code>$2</code> and <code>$#</code>, filled by the call. While it runs, the script&#39;s arguments are out of sight. That is why the same <code>$1</code> means two things in one file.",answer:{v:"berth4"},titleHtml:"Run <code>scripts/fn-args.sh crane</code>. Inside the function, what is <code>$1</code>?"},{id:"leak",title:"Run `scripts/leak.sh`. How many containers does the last line say there are?",type:"answer_submitted",prompt:"Containers",accept:["2","two"],see:{t:"Local variables",id:"s-local-variables"},near:[{k:"ans",v:"10",html:"That is what it should say. Run it and read what it really prints."}],hints:["Run <code>scripts/leak.sh</code> and read the last line.","The script set <code>count=10</code> at the start, but <code>tally</code> set its own <code>count</code> on the way.","It says <strong>2</strong>: tally overwrote the script&#39;s 10."],learnHtml:"Variables in bash are global. A function that sets <code>count</code> without <code>local</code> writes into the same <code>count</code> that the rest of the script uses. Bugs like this hide well, because both parts look right on their own.",answer:{v:"2"},titleHtml:"Run <code>scripts/leak.sh</code>. How many containers does the last line say there are?"},{id:"local",title:"Fix `leak.sh` so that the helper keeps its counter to itself, then run it again",detail:"The last line must say 10 again.",type:"simulated_state",condition:"has(/home/learner/scripts/leak.sh, /\\blocal\\s+(-\\w+\\s+)?count\\b/) && said(/leak\\.sh/, /containers to check: 10/)",see:{t:"Local variables",id:"s-local-variables"},near:[{k:"if",cond:"has(/home/learner/scripts/leak.sh, /^local count=10/m)",html:"<code>local</code> only works inside a function. Put it on the <code>count=0</code> line in <code>tally</code>."},{k:"if",cond:"has(/home/learner/scripts/leak.sh, /\\blocal\\s+count\\b/)",html:"The local is in. Run <code>./scripts/leak.sh</code> to see the 10."}],hints:["Change the line <code>count=0</code> inside <code>tally</code>.","Put the word <code>local</code> in front of it: <code>local count=0</code>.","<code>sed -i &#39;s/^  count=0/  local count=0/&#39; scripts/leak.sh</code>, then <code>./scripts/leak.sh</code>. The last line says 10."],learnHtml:"<code>local count=0</code> makes a new variable that lives only while the function runs. The script&#39;s <code>count</code> stays untouched. Use <code>local</code> for every variable that a function needs for itself, and the loop variable too.",answer:{cmds:["sed -i 's/^  count=0/  local count=0/' scripts/leak.sh","./scripts/leak.sh"]},titleHtml:"Fix <code>leak.sh</code> so that the helper keeps its counter to itself, then run it again",detailHtml:"The last line must say 10 again."},{id:"ret",title:"Run `scripts/ret.sh`. The function `odd` asks for `return 300`. What does `$?` really give?",type:"answer_submitted",prompt:"Exit status",accept:["44"],see:{t:"Return codes and output",id:"s-return-codes-and-output"},near:[{k:"ans",v:"300",html:"A status cannot be bigger than 255. Run the script and read the last line."},{k:"ans",v:"255",html:"It does not stop at the top, it wraps around. Run the script."},{k:"ans",v:"0",html:"Read the last line of <code>scripts/ret.sh</code> once more."}],hints:["Run <code>scripts/ret.sh</code> and read the last line.","300 does not fit in one byte. bash keeps the rest after taking away 256.","It prints &quot;odd returned <strong>44</strong>&quot;."],learnHtml:"<code>return</code> sets the status of a function, like the exit code of a program. It is one byte, so it only goes from 0 to 255, and bigger numbers wrap around. Data never travels through <code>return</code>, only through output.",answer:{v:"44"},titleHtml:"Run <code>scripts/ret.sh</code>. The function <code>odd</code> asks for <code>return 300</code>. What does <code>$?</code> really give?"},{id:"walk",title:"`walk.sh` calls itself for every folder it meets. Run it on `/srv/gate`. Which file lies deepest?",type:"answer_submitted",prompt:"File name",accept:["gate-2026-11-12.log","/(^|\\/)gate-2026-11-12\\.log$/"],see:{t:"Recursion",id:"s-recursion"},near:[{k:"ans",v:"week46",html:"That is the folder. The task asks for the file inside it."},{k:"ans",v:"gate-2026-11-01.log",html:"That one lies one folder higher. Look inside week46."}],hints:["Run <code>scripts/walk.sh /srv/gate</code> and look for the line with the most spaces in front.","Follow archive, then 2026, then 11, then one more folder.","The deepest file is <strong>gate-2026-11-12.log</strong>, in <code>archive/2026/11/week46</code>."],learnHtml:"<code>walk</code> lists a folder and calls itself on every subfolder it finds, one indent deeper each time. Its variables are <code>local</code>, so an inner call cannot spoil the loop of the outer one. The most indented line is the deepest.",answer:{v:"gate-2026-11-12.log"},titleHtml:"<code>walk.sh</code> calls itself for every folder it meets. Run it on <code>/srv/gate</code>. Which file lies deepest?"},{id:"log",title:"Give `gate-check.sh` a `log` function that writes a time stamp and the message to stderr, and use it for the status lines",detail:"Only the result, Gate opened 3 times, stays on stdout. Prove it with `scripts/gate-check.sh 2>/dev/null`.",type:"simulated_state",condition:"has(/home/learner/scripts/gate-check.sh, /^\\s*(function\\s+)?log\\b/m) && said(/gate-check\\.sh\\s*$/, /\\d\\d:\\d\\d:\\d\\d[\\s\\S]*Gate opened 3 times/) && said(/gate-check\\.sh\\s+2>\\s*\\/dev\\/null/, /^Gate opened 3 times\\s*$/)",see:{t:"Logging and dying",id:"s-logging-and-dying"},near:[{k:"if",cond:"has(/home/learner/scripts/gate-check.sh, /^\\s*log\\b/m) && !has(/home/learner/scripts/gate-check.sh, />&2/)",html:"The log function needs <code>&gt;&amp;2</code> at the end of its printf, or its lines go to stdout with the data."},{k:"if",cond:'has(/home/learner/scripts/gate-check.sh, /log\\s+"?Gate opened/)',html:"The count is the result. Print it with <code>echo</code>, so it stays on stdout."},{k:"if",cond:"has(/home/learner/scripts/gate-check.sh, /^\\s*log\\b/m)",html:"Now prove it: run <code>./scripts/gate-check.sh</code>, then <code>./scripts/gate-check.sh 2&gt;/dev/null</code>."}],hints:["Write <code>log() { printf &#39;%s %s\\n&#39; &quot;$(date &#39;+%H:%M:%S&#39;)&quot; &quot;$*&quot; &gt;&amp;2; }</code> near the top, then use <code>log</code> instead of <code>echo</code> for Checking and Done.","Keep <code>echo &quot;Gate opened $opened times&quot;</code> as it is. That line is the result.","Rewrite the script as below, run <code>./scripts/gate-check.sh</code>, then <code>./scripts/gate-check.sh 2&gt;/dev/null</code>. The second run prints only Gate opened 3 times."],learnHtml:"A <code>log</code> function gives every message the same shape and sends it to stderr with <code>&gt;&amp;2</code>. stdout keeps only the result, so another program, a file or a pipe gets clean data while people still see what happens.",answer:{cmds:["cat > scripts/gate-check.sh <<'EOF'","#!/bin/bash","# Morning check of the gate log","set -euo pipefail","log() {",`  printf '%s %s\\n' "$(date '+%H:%M:%S')" "$*" >&2`,"}","logfile=${1:-/srv/gate/gate.log}",'log "Checking $logfile"',`opened=$(grep -c ' OPEN ' "$logfile")`,'echo "Gate opened $opened times"','log "Done"',"EOF","./scripts/gate-check.sh","./scripts/gate-check.sh 2>/dev/null"]},titleHtml:"Give <code>gate-check.sh</code> a <code>log</code> function that writes a time stamp and the message to stderr, and use it for the status lines",detailHtml:"Only the result, Gate opened 3 times, stays on stdout. Prove it with <code>scripts/gate-check.sh 2&gt;/dev/null</code>."},{id:"die",title:"Add a `die` function that logs an ERROR line and ends the script with exit code 1. Stop early when the log cannot be read",detail:"Try it with `scripts/gate-check.sh /srv/gate/nope.log`.",type:"simulated_state",condition:"has(/home/learner/scripts/gate-check.sh, /^\\s*(function\\s+)?die\\b/m) && has(/home/learner/scripts/gate-check.sh, /exit 1/) && said(/gate-check\\.sh\\s+\\S*nope\\.log/, /ERROR/)",see:{t:"Logging and dying",id:"s-logging-and-dying"},near:[{k:"cmd",re:"gate-check\\.sh\\s+\\S*nope",fl:"",html:"Read the last line. Without the check, grep complains instead of your script, and the message has no time stamp."},{k:"if",cond:"has(/home/learner/scripts/gate-check.sh, /^\\s*die\\b/m) && !has(/home/learner/scripts/gate-check.sh, /exit 1/)",html:"<code>die</code> must end the script with <code>exit 1</code>. A <code>return</code> would only leave the function."},{k:"if",cond:"has(/home/learner/scripts/gate-check.sh, /^\\s*die\\b/m)",html:"Now try it on a file that does not exist: <code>./scripts/gate-check.sh /srv/gate/nope.log</code>."}],hints:["Write <code>die() { log &quot;ERROR: $*&quot;; exit 1; }</code> under <code>log</code>.","Before the first <code>log</code>, add <code>[[ -r $logfile ]] || die &quot;cannot read $logfile&quot;</code>.","The full script is below. Then run <code>./scripts/gate-check.sh /srv/gate/nope.log</code>. It prints a time, ERROR: cannot read /srv/gate/nope.log, and <code>echo $?</code> gives 1."],learnHtml:"<code>die</code> logs the reason and ends the whole script with exit code 1, because <code>exit</code> inside a function leaves the script, not only the function. <code>[[ -r $logfile ]] || die &quot;...&quot;</code> checks the input before anything else runs.",answer:{cmds:["cat > scripts/gate-check.sh <<'EOF'","#!/bin/bash","# Morning check of the gate log","set -euo pipefail","log() {",`  printf '%s %s\\n' "$(date '+%H:%M:%S')" "$*" >&2`,"}","die() {",'  log "ERROR: $*"',"  exit 1","}","logfile=${1:-/srv/gate/gate.log}",'[[ -r $logfile ]] || die "cannot read $logfile"','log "Checking $logfile"',`opened=$(grep -c ' OPEN ' "$logfile")`,'echo "Gate opened $opened times"','log "Done"',"EOF","./scripts/gate-check.sh /srv/gate/nope.log"]},titleHtml:"Add a <code>die</code> function that logs an ERROR line and ends the script with exit code 1. Stop early when the log cannot be read",detailHtml:"Try it with <code>scripts/gate-check.sh /srv/gate/nope.log</code>."},{id:"ip",title:"`sort-ips.sh` calls `is_internal_ip`, which does not exist yet. Write it, so that private addresses return 0 and all others 1",detail:"Private means 10.x.x.x, 172.16.x.x to 172.31.x.x, and 192.168.x.x.",type:"simulated_state",condition:"has(/home/learner/scripts/sort-ips.sh, /is_internal_ip\\s*\\(\\)|function\\s+is_internal_ip/) && said(/sort-ips\\.sh/, /10\\.20\\.4\\.52 internal[\\s\\S]*203\\.0\\.113\\.45 external[\\s\\S]*172\\.20\\.1\\.9 internal/)",see:{t:"Return codes and output",id:"s-return-codes-and-output"},near:[{k:"cmd",re:"sort-ips\\.sh",fl:"",html:"Read the first line of the output: <code>command not found</code> means the function is missing or defined after the line that calls it."},{k:"if",cond:"has(/home/learner/scripts/sort-ips.sh, /is_internal_ip\\s*\\(\\)/) && !has(/home/learner/scripts/sort-ips.sh, /172/)",html:"10.x and 192.168.x are not the only private ranges. 172.16.0.0 to 172.31.255.255 is the third."},{k:"if",cond:"has(/home/learner/scripts/sort-ips.sh, /is_internal_ip\\s*\\(\\)[\\s\\S]*echo\\s+(0|1|true|yes)\\b/)",html:"A test function says yes or no with <code>return 0</code> or <code>return 1</code>, not with echo."}],hints:["Run the script first. bash cannot find the function, and the <code>if</code> takes that as no, so every address counts as external.","Define the function at the top of the script, before the loop. <code>case $1 in 10.*|192.168.*) return 0 ;; esac</code> is the start.","The ranges for 172 need three patterns: <code>172.1[6-9].*</code>, <code>172.2[0-9].*</code> and <code>172.3[01].*</code>. The full script is below. Then run <code>./scripts/sort-ips.sh</code>."],learnHtml:"A test function returns 0 for yes and 1 for no, and prints nothing. Then it reads like a question in <code>if is_internal_ip &quot;$ip&quot;; then</code>. A <code>case</code> with patterns is the clearest way to compare the address with the private ranges.",answer:{cmds:["cat > scripts/sort-ips.sh <<'EOF'","#!/bin/bash","# Mark every visitor address as internal or external","set -euo pipefail","is_internal_ip() {","  case $1 in","    10.*|192.168.*|172.1[6-9].*|172.2[0-9].*|172.3[01].*) return 0 ;;","    *) return 1 ;;","  esac","}","while IFS= read -r ip; do",'  if is_internal_ip "$ip"; then','    echo "$ip internal"',"  else",'    echo "$ip external"',"  fi","done < /srv/gate/visitors.txt","EOF","./scripts/sort-ips.sh"]},titleHtml:"<code>sort-ips.sh</code> calls <code>is_internal_ip</code>, which does not exist yet. Write it, so that private addresses return 0 and all others 1",detailHtml:"Private means 10.x.x.x, 172.16.x.x to 172.31.x.x, and 192.168.x.x."},{id:"count",title:"How many addresses in `visitors.txt` are internal?",type:"answer_submitted",prompt:"Addresses",accept:["4","four"],see:{t:"Return codes and output",id:"s-return-codes-and-output"},near:[{k:"ans",v:"3",html:"Did your function know 172.20.1.9? 172.16 to 172.31 is private too."},{k:"ans",v:"8",html:"Some of those are documentation addresses that look like the internet: 203.0.113, 198.51.100 and 192.0.2 are external."}],hints:["Run <code>./scripts/sort-ips.sh</code> and count the internal lines, or pipe it into <code>grep -c internal</code>.","Two start with 10, one with 192.168 and one with 172.20.","There are <strong>4</strong> internal addresses."],learnHtml:"With a function that answers yes or no, counting is a matter of the right pipe. <code>grep -c internal</code> counts the lines that the script printed with that word.",answer:{v:"4"},titleHtml:"How many addresses in <code>visitors.txt</code> are internal?"},{id:"lib",title:"Move `log`, `die` and `is_internal_ip` into `scripts/harbour-lib.sh`, and let both scripts load it with `source`",detail:"Delete the copies in the two scripts, then run both.",type:"simulated_state",condition:"has(/home/learner/scripts/harbour-lib.sh, /is_internal_ip/) && has(/home/learner/scripts/harbour-lib.sh, /^\\s*(function\\s+)?log\\b/m) && has(/home/learner/scripts/harbour-lib.sh, /^\\s*(function\\s+)?die\\b/m) && has(/home/learner/scripts/sort-ips.sh, /^\\s*(source|\\.)\\s.*harbour-lib\\.sh/m) && has(/home/learner/scripts/gate-check.sh, /^\\s*(source|\\.)\\s.*harbour-lib\\.sh/m) && !has(/home/learner/scripts/sort-ips.sh, /is_internal_ip\\s*\\(\\)|function\\s+is_internal_ip/) && !has(/home/learner/scripts/gate-check.sh, /^\\s*(function\\s+)?(log|die)\\s*(\\(\\)|\\{)/m) && sourced ~ /harbour-lib\\.sh/ && said(/sort-ips\\.sh/, /203\\.0\\.113\\.45 external/) && said(/gate-check\\.sh/, /Gate opened 3 times/)",see:{t:"Libraries and source",id:"s-libraries-and-source"},near:[{k:"if",cond:'has(/home/learner/scripts/sort-ips.sh, /source\\s+"?harbour-lib/)',html:"<code>source harbour-lib.sh</code> only works when you start the script from inside <code>scripts</code>. Use <code>source &quot;$(dirname &quot;$0&quot;)/harbour-lib.sh&quot;</code>."},{k:"if",cond:"has(/home/learner/scripts/sort-ips.sh, /is_internal_ip\\s*\\(\\)/)",html:"The script still has its own copy of <code>is_internal_ip</code>. Delete it, the library has one now."},{k:"if",cond:"!exists(/home/learner/scripts/harbour-lib.sh)",html:"Create the library first: <code>scripts/harbour-lib.sh</code>."}],hints:["Create <code>scripts/harbour-lib.sh</code> with the three functions. It needs no <code>set -euo pipefail</code>, because it only defines functions.","In each script, replace the functions with the line <code>source &quot;$(dirname &quot;$0&quot;)/harbour-lib.sh&quot;</code>, right under <code>set -euo pipefail</code>.","Use the commands below: they write the library and the two shorter scripts. Then run both scripts."],learnHtml:"A library is a file of functions that scripts load with <code>source</code>. Change a helper once, and every script that loads it gets the fix. <code>&quot;$(dirname &quot;$0&quot;)&quot;</code> finds the library next to the script, wherever you start it from.",answer:{cmds:["cat > scripts/harbour-lib.sh <<'EOF'","#!/bin/bash","# harbour-lib.sh: shared helpers. Load it with: source harbour-lib.sh","log() {",`  printf '%s %s\\n' "$(date '+%H:%M:%S')" "$*" >&2`,"}","die() {",'  log "ERROR: $*"',"  exit 1","}","is_internal_ip() {","  case $1 in","    10.*|192.168.*|172.1[6-9].*|172.2[0-9].*|172.3[01].*) return 0 ;;","    *) return 1 ;;","  esac","}","EOF","cat > scripts/sort-ips.sh <<'EOF'","#!/bin/bash","# Mark every visitor address as internal or external","set -euo pipefail",'source "$(dirname "$0")/harbour-lib.sh"',"while IFS= read -r ip; do",'  if is_internal_ip "$ip"; then','    echo "$ip internal"',"  else",'    echo "$ip external"',"  fi","done < /srv/gate/visitors.txt","EOF","cat > scripts/gate-check.sh <<'EOF'","#!/bin/bash","# Morning check of the gate log","set -euo pipefail",'source "$(dirname "$0")/harbour-lib.sh"',"logfile=${1:-/srv/gate/gate.log}",'[[ -r $logfile ]] || die "cannot read $logfile"','log "Checking $logfile"',`opened=$(grep -c ' OPEN ' "$logfile")`,'echo "Gate opened $opened times"','log "Done"',"EOF","./scripts/sort-ips.sh","./scripts/gate-check.sh"]},titleHtml:"Move <code>log</code>, <code>die</code> and <code>is_internal_ip</code> into <code>scripts/harbour-lib.sh</code>, and let both scripts load it with <code>source</code>",detailHtml:"Delete the copies in the two scripts, then run both."},{id:"type",title:"Load the library into your own shell. What does `type -t is_internal_ip` print?",type:"answer_submitted",prompt:"Answer",accept:["function"],see:{t:"Looking at functions",id:"s-looking-at-functions"},near:[{k:"ans",v:"file",html:"That would be a program on disk. Source the library first, then ask again."},{k:"ans",v:"builtin",html:"Builtins are part of bash itself. This name comes from your library."}],hints:["Load the library with <code>source scripts/harbour-lib.sh</code>. Then ask <code>type -t</code>.","<code>type -t is_internal_ip</code> prints one word.","It prints <strong>function</strong>."],learnHtml:"<code>type</code> tells you what a name really is: a function, an alias, a builtin or a program on disk. After <code>source</code>, the library&#39;s functions live in your own shell and you can call or inspect them there.",answer:{v:"function"},titleHtml:"Load the library into your own shell. What does <code>type -t is_internal_ip</code> print?"},{id:"guard",title:"Running `scripts/shell-helpers.sh` does nothing useful. Guard it, so that it refuses to run and says how to load it",detail:"Compare `${BASH_SOURCE[0]}` with `$0`, print a message to stderr and exit with 1.",type:"simulated_state",condition:"has(/home/learner/scripts/shell-helpers.sh, /BASH_SOURCE/) && said(/^(\\.\\/|bash\\s+|~\\/)?\\S*shell-helpers\\.sh\\s*$/, /source/)",see:{t:"Guarding a library",id:"s-guarding-a-library"},near:[{k:"if",cond:"has(/home/learner/scripts/shell-helpers.sh, /BASH_SOURCE/) && !has(/home/learner/scripts/shell-helpers.sh, /source/)",html:"Let the message say how to load the file, with the word source in it."},{k:"if",cond:"has(/home/learner/scripts/shell-helpers.sh, /BASH_SOURCE/)",html:"The guard is in. Run <code>./scripts/shell-helpers.sh</code> to see it work."}],hints:["First run <code>./scripts/shell-helpers.sh</code>. It ends without a word, and <code>mkcd</code> still does not exist in your shell.","At the end of the file add <code>if [[ &quot;${BASH_SOURCE[0]}&quot; == &quot;$0&quot; ]]; then</code>, an echo to <code>&gt;&amp;2</code>, <code>exit 1</code> and <code>fi</code>.","Append the guard with the command below, then run <code>./scripts/shell-helpers.sh</code>. It now says how to load it."],learnHtml:"When a file of functions is run as a program, it defines its functions in a new shell that ends at once, and nothing says so. A guard compares <code>${BASH_SOURCE[0]}</code>, the file bash is reading, with <code>$0</code>, the program that was started, and stops with a hint.",answer:{cmds:["cat >> scripts/shell-helpers.sh <<'EOF'",'if [[ "${BASH_SOURCE[0]}" == "$0" ]]; then','  echo "shell-helpers.sh holds functions. Load it with: source ~/scripts/shell-helpers.sh" >&2',"  exit 1","fi","EOF","./scripts/shell-helpers.sh"]},titleHtml:"Running <code>scripts/shell-helpers.sh</code> does nothing useful. Guard it, so that it refuses to run and says how to load it",detailHtml:"Compare <code>${BASH_SOURCE[0]}</code> with <code>$0</code>, print a message to stderr and exit with 1."},{id:"bashrc",title:"Load `shell-helpers.sh` from your `~/.bashrc`, reload it, and let `mkcd` make and enter `~/case/2026-11`",type:"simulated_state",condition:"has(/home/learner/.bashrc, /^\\s*(source|\\.)\\s+\\S*shell-helpers\\.sh/m) && typed(/^(source|\\.)\\s+\\S*\\.bashrc/) && typed(/^mkcd\\s/) && at(/home/learner/case/2026-11)",see:{t:"Functions in your shell",id:"s-functions-in-your-shell"},near:[{k:"cmd",re:"^mkcd",fl:"",html:"If bash says command not found, the shell has not read the helpers yet. Run <code>source ~/.bashrc</code> first."},{k:"cmd",re:"^echo [^>]*[^>]>\\s*~\\/\\.bashrc",fl:"",html:"One <code>&gt;</code> replaces the whole file. Use <code>&gt;&gt;</code> to add a line."},{k:"if",cond:"has(/home/learner/.bashrc, /shell-helpers/)",html:"The line is in <code>~/.bashrc</code>. Load it with <code>source ~/.bashrc</code>, then try <code>mkcd ~/case/2026-11</code>."}],hints:["Append <code>source ~/scripts/shell-helpers.sh</code> to <code>~/.bashrc</code>.","Then <code>source ~/.bashrc</code>, so the open shell reads it again.","<code>echo &#39;source ~/scripts/shell-helpers.sh&#39; &gt;&gt; ~/.bashrc</code>, <code>source ~/.bashrc</code>, then <code>mkcd ~/case/2026-11</code>. <code>pwd</code> shows the new folder."],learnHtml:"<code>~/.bashrc</code> runs in every new interactive shell. One <code>source</code> line there loads your helpers everywhere. <code>mkcd</code> has to be a function, because a script would change the folder of its own shell and leave yours where it was.",answer:{cmds:["echo 'source ~/scripts/shell-helpers.sh' >> ~/.bashrc","source ~/.bashrc","mkcd ~/case/2026-11"]},titleHtml:"Load <code>shell-helpers.sh</code> from your <code>~/.bashrc</code>, reload it, and let <code>mkcd</code> make and enter <code>~/case/2026-11</code>"}],flags:[],quiz:[{id:"q1",prompt:"A function sets `count=0` without `local`. What happens to a `count` that the script already had?",options:["It is overwritten, because variables in bash are global unless you say local","Nothing, functions have their own variables","Only arrays are shared","bash stops with an error"],correct:0,explanation:"Every variable is global by default. Put `local` in front of every variable a function uses for itself.",promptHtml:"A function sets <code>count=0</code> without <code>local</code>. What happens to a <code>count</code> that the script already had?",optionsHtml:["It is overwritten, because variables in bash are global unless you say local","Nothing, functions have their own variables","Only arrays are shared","bash stops with an error"],explHtml:"Every variable is global by default. Put <code>local</code> in front of every variable a function uses for itself."},{id:"q2",prompt:"Which line hands a result back from a function so that `x=$(f)` can catch it?",options:["echo 42","return 42","exit 42","local 42"],correct:0,explanation:"`$( )` captures what the function prints. `return` only sets the status in `$?`, a number from 0 to 255 that means success or failure.",promptHtml:"Which line hands a result back from a function so that <code>x=$(f)</code> can catch it?",optionsHtml:["echo 42","return 42","exit 42","local 42"],explHtml:"<code>$( )</code> captures what the function prints. <code>return</code> only sets the status in <code>$?</code>, a number from 0 to 255 that means success or failure."},{id:"q3",prompt:"Why do `log` and `die` write to stderr with `>&2`?",options:["So the messages are hidden","So the messages reach the person even when stdout goes into a file or a pipe","Because echo cannot write to stdout in a function","stderr is faster"],correct:1,explanation:"stdout is for data that other programs read. Messages for people go to stderr, so `> report.csv` keeps the file clean and the warnings still show.",promptHtml:"Why do <code>log</code> and <code>die</code> write to stderr with <code>&gt;&amp;2</code>?",optionsHtml:["So the messages are hidden","So the messages reach the person even when stdout goes into a file or a pipe","Because echo cannot write to stdout in a function","stderr is faster"],explHtml:"stdout is for data that other programs read. Messages for people go to stderr, so <code>&gt; report.csv</code> keeps the file clean and the warnings still show."},{id:"q4",prompt:"What does `source harbour-lib.sh` do that `bash harbour-lib.sh` does not?",options:["Runs the file in the current shell, so its functions stay defined afterwards","Makes the file executable","Copies the file","Checks the syntax"],correct:0,explanation:"`bash file` runs it in a new shell that ends at once and takes the functions with it. `source` defines them where you need them.",promptHtml:"What does <code>source harbour-lib.sh</code> do that <code>bash harbour-lib.sh</code> does not?",optionsHtml:["Runs the file in the current shell, so its functions stay defined afterwards","Makes the file executable","Copies the file","Checks the syntax"],explHtml:"<code>bash file</code> runs it in a new shell that ends at once and takes the functions with it. <code>source</code> defines them where you need them."},{id:"q5",prompt:"Why put `mkcd` in `~/.bashrc` as a function instead of writing a script `mkcd.sh`?",options:["A script runs in its own shell, so its cd would not change your folder","Scripts cannot take arguments","Functions are always faster than programs","Scripts cannot use mkdir"],correct:0,explanation:"A function runs inside your shell, so it can change the folder, set variables and define aliases there. A script can only change its own copy.",promptHtml:"Why put <code>mkcd</code> in <code>~/.bashrc</code> as a function instead of writing a script <code>mkcd.sh</code>?",optionsHtml:["A script runs in its own shell, so its cd would not change your folder","Scripts cannot take arguments","Functions are always faster than programs","Scripts cannot use mkdir"],explHtml:"A function runs inside your shell, so it can change the folder, set variables and define aliases there. A script can only change its own copy."}],groups:[{title:"Your first functions",checks:["def","args","leak","local","ret","walk"]},{title:"Helpers every script needs",checks:["log","die","ip","count"]},{title:"Share them",checks:["lib","type"]},{title:"Your own shell",checks:["guard","bashrc"]}],walk:`<ol>
<li><code>berth() { echo &quot;Berth $1&quot;; }</code>, then <code>berth 4</code>.</li>
<li><code>scripts/fn-args.sh crane</code> shows <code>$1=crane</code> for the script but <code>$1=berth4</code> inside the function.</li>
<li><code>scripts/leak.sh</code> ends with 2. Write <code>local count=0</code> in <code>tally</code>, and it says 10 again.</li>
<li><code>scripts/ret.sh</code> ends with &quot;odd returned 44&quot;, because 300 wraps around at 256.</li>
<li><code>scripts/walk.sh /srv/gate</code>: the deepest file is <code>gate-2026-11-12.log</code> in <code>archive/2026/11/week46</code>.</li>
<li>In <code>gate-check.sh</code>, add <code>log() { printf &#39;%s %s\\n&#39; &quot;$(date &#39;+%H:%M:%S&#39;)&quot; &quot;$*&quot; &gt;&amp;2; }</code> and use <code>log</code> for &quot;Checking&quot; and &quot;Done&quot;. With <code>2&gt;/dev/null</code> only &quot;Gate opened 3 times&quot; is left.</li>
<li>Add <code>die() { log &quot;ERROR: $*&quot;; exit 1; }</code> and <code>[[ -r $logfile ]] || die &quot;cannot read $logfile&quot;</code>.</li>
<li>In <code>sort-ips.sh</code>, define <code>is_internal_ip</code> with a <code>case</code> on <code>10.*</code>, <code>172.1[6-9].*</code>, <code>172.2[0-9].*</code>, <code>172.3[01].*</code> and <code>192.168.*</code>. Four addresses are internal.</li>
<li>Put the three functions in <code>scripts/harbour-lib.sh</code> and add <code>source &quot;$(dirname &quot;$0&quot;)/harbour-lib.sh&quot;</code> to both scripts.</li>
<li><code>source scripts/harbour-lib.sh; type -t is_internal_ip</code> prints <code>function</code>.</li>
<li>At the end of <code>shell-helpers.sh</code>, add the <code>BASH_SOURCE</code> guard. Then add <code>source ~/scripts/shell-helpers.sh</code> to <code>~/.bashrc</code>, run <code>source ~/.bashrc</code> and <code>mkcd ~/case/2026-11</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Two ways to define a function, and how it gets its arguments</li>
<li>Why every variable in a function needs <code>local</code></li>
<li>The difference between a return code and output, and how to use both</li>
<li><code>log</code> and <code>die</code>, the two helpers that almost every script needs</li>
<li>How to share functions between scripts with a library and <code>source</code></li>
<li>How to look at the functions your shell knows, and how to keep your own in <code>~/.bashrc</code></li>
</ul>
<h2 id="s-defining-a-function">Defining a function</h2>
<p>A function is a named group of commands. You define it once and then call it like any other command.</p>
<pre><code class="language-bash">berth() {
  echo &quot;Berth $1&quot;
}
berth 4          # prints: Berth 4
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th>Notes</th>
</tr>
</thead>
<tbody><tr>
<td><code>name() { ...; }</code></td>
<td>The POSIX form. Works in bash, dash and every sh. Use this one</td>
</tr>
<tr>
<td><code>function name { ...; }</code></td>
<td>bash and ksh only. Means the same in bash</td>
</tr>
<tr>
<td><code>name() { echo hi; }</code></td>
<td>On one line, the <code>;</code> before <code>}</code> and the spaces after <code>{</code> are required</td>
</tr>
</tbody></table></div>
<p>A function must be defined before the line that calls it runs. In a script, put the functions at the top and the real work at the bottom.</p>
<h2 id="s-arguments-in-a-function">Arguments in a function</h2>
<p>Inside a function, <code>$1</code>, <code>$2</code>, <code>$#</code> and <code>&quot;$@&quot;</code> are the arguments of the <strong>call</strong>, not of the script. The script&#39;s own arguments are hidden while the function runs.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Inside a function</th>
<th>Is</th>
</tr>
</thead>
<tbody><tr>
<td><code>$1</code>, <code>$2</code>, ...</td>
<td>Arguments of this call</td>
</tr>
<tr>
<td><code>$#</code></td>
<td>How many there are</td>
</tr>
<tr>
<td><code>&quot;$@&quot;</code></td>
<td>All of them, each kept whole</td>
</tr>
<tr>
<td><code>$0</code></td>
<td>Still the name of the script</td>
</tr>
<tr>
<td><code>\${FUNCNAME[0]}</code></td>
<td>The name of this function</td>
</tr>
<tr>
<td><code>\${FUNCNAME[1]}</code></td>
<td>The function that called it</td>
</tr>
</tbody></table></div>
<p>If a function needs the script&#39;s arguments, pass them on: <code>main &quot;$@&quot;</code>.</p>
<h2 id="s-local-variables">Local variables</h2>
<p>Every variable in bash is <strong>global</strong> unless you say otherwise. A function that sets <code>count=0</code> changes the <code>count</code> of the whole script.</p>
<pre><code class="language-bash">count=10
tally() { count=0; }    # overwrites the script&#39;s count
tally; echo $count      # 0

tally() { local count=0; }
tally; echo $count      # 10
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Keyword</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>local name=value</code></td>
<td>Exists only while this function (and the ones it calls) runs</td>
</tr>
<tr>
<td><code>local -i n=0</code></td>
<td>A local whole number</td>
</tr>
<tr>
<td><code>local -a list=()</code></td>
<td>A local array</td>
</tr>
<tr>
<td><code>declare</code> inside a function</td>
<td>Also local, unless you add <code>-g</code></td>
</tr>
</tbody></table></div>
<p>Make it a habit: the first lines of a function declare its variables with <code>local</code>. ShellCheck will remind you of one trap: <code>local x=$(cmd)</code> hides the exit code of <code>cmd</code>, so write <code>local x</code> and <code>x=$(cmd)</code> on two lines.</p>
<h2 id="s-return-codes-and-output">Return codes and output</h2>
<p>A function hands back two different things.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Channel</th>
<th>Use it for</th>
<th>How to read it</th>
</tr>
</thead>
<tbody><tr>
<td><code>return N</code></td>
<td>Success (0) or failure (1 to 255)</td>
<td><code>if f; then</code>, <code>f &amp;&amp; ...</code>, <code>$?</code></td>
</tr>
<tr>
<td><code>echo</code> / <code>printf</code></td>
<td>Data: a number, a name, a list</td>
<td><code>x=$(f)</code></td>
</tr>
</tbody></table></div>
<pre><code class="language-bash">half() { echo $(( $1 / 2 )); }      # data
too_heavy() { (( $1 &gt; 30 )); }       # status: the last command decides
w=$(half 64)                         # w=32
if too_heavy 42; then echo &quot;too heavy&quot;; fi
</code></pre>
<p>Without <code>return</code>, a function returns the status of its last command. <code>return</code> takes a number from 0 to 255. Bigger numbers wrap around, so <code>return 300</code> gives 44 (300 minus 256). Never use <code>return</code> to hand back data.</p>
<h2 id="s-logging-and-dying">Logging and dying</h2>
<p>Messages for people go to <strong>stderr</strong>, results go to <strong>stdout</strong>. Then <code>script &gt; report.txt</code> keeps the file clean and the messages still show.</p>
<pre><code class="language-bash">log() {
  printf &#39;%s %s\\n&#39; &quot;$(date &#39;+%H:%M:%S&#39;)&quot; &quot;$*&quot; &gt;&amp;2
}
die() {
  log &quot;ERROR: $*&quot;
  exit 1
}
[[ -r $logfile ]] || die &quot;cannot read $logfile&quot;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Piece</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td><code>&gt;&amp;2</code></td>
<td>Sends the line to stderr</td>
</tr>
<tr>
<td><code>&quot;$*&quot;</code></td>
<td>All arguments as one text, right for a message</td>
</tr>
<tr>
<td><code>exit 1</code> in <code>die</code></td>
<td>Ends the whole script, not just the function</td>
</tr>
<tr>
<td><code>cmd || die &quot;...&quot;</code></td>
<td>Reads well: do this, or stop with a reason</td>
</tr>
</tbody></table></div>
<h2 id="s-libraries-and-source">Libraries and source</h2>
<p>When two scripts need the same functions, put the functions in one file and load it with <code>source</code> (or its short form <code>.</code>). The file runs in the shell that loads it, so its functions stay defined.</p>
<pre><code class="language-bash">#!/bin/bash
set -euo pipefail
source &quot;$(dirname &quot;$0&quot;)/harbour-lib.sh&quot;
log &quot;starting&quot;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Finds the library</th>
</tr>
</thead>
<tbody><tr>
<td><code>source harbour-lib.sh</code></td>
<td>In the current folder or your PATH. Breaks when you start the script from elsewhere</td>
</tr>
<tr>
<td><code>source &quot;$(dirname &quot;$0&quot;)/harbour-lib.sh&quot;</code></td>
<td>Next to the script, wherever you start it from</td>
</tr>
<tr>
<td><code>source /usr/local/lib/harbour-lib.sh</code></td>
<td>In a fixed place, for libraries that many scripts use</td>
</tr>
</tbody></table></div>
<p>A library only defines functions and maybe a few constants. It does not run anything, and it does not call <code>exit</code> or <code>set -e</code> on its own, because it would change the shell that loads it.</p>
<h2 id="s-guarding-a-library">Guarding a library</h2>
<p>A file of functions is meant to be loaded, not run. If someone runs it, nothing useful happens and nothing says why. A guard at the end makes it say so.</p>
<pre><code class="language-bash">if [[ &quot;\${BASH_SOURCE[0]}&quot; == &quot;$0&quot; ]]; then
  echo &quot;This file holds functions. Load it with: source \${BASH_SOURCE[0]}&quot; &gt;&amp;2
  exit 1
fi
</code></pre>
<p><code>\${BASH_SOURCE[0]}</code> is the file that bash is reading right now. <code>$0</code> is the program that was started. They are the same only when the file was run directly. When it is sourced, <code>$0</code> is your shell or the script that loaded it.</p>
<p>Python programmers know the same idea as <code>if __name__ == &quot;__main__&quot;:</code>. The other way round also works: a script can end with <code>[[ &quot;\${BASH_SOURCE[0]}&quot; == &quot;$0&quot; ]] &amp;&amp; main &quot;$@&quot;</code>, so that its functions can be loaded for testing without running it.</p>
<h2 id="s-looking-at-functions">Looking at functions</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>declare -F</code></td>
<td>The names of all functions in this shell</td>
</tr>
<tr>
<td><code>declare -f name</code></td>
<td>The whole function, as bash stores it</td>
</tr>
<tr>
<td><code>type name</code></td>
<td>Whether a name is a function, alias, builtin or program</td>
</tr>
<tr>
<td><code>type -t name</code></td>
<td>Just one word: <code>function</code>, <code>alias</code>, <code>builtin</code>, <code>file</code> or <code>keyword</code></td>
</tr>
<tr>
<td><code>unset -f name</code></td>
<td>Forgets the function</td>
</tr>
</tbody></table></div>
<p><code>type</code> is the quick way to find out why a command behaves strangely: maybe it is an alias or a function with the same name as the program.</p>
<h2 id="s-recursion">Recursion</h2>
<p>A function may call itself. It needs a case where it stops, or it runs until bash runs out of memory.</p>
<pre><code class="language-bash">countdown() {
  local n=$1
  (( n == 0 )) &amp;&amp; { echo &quot;lift&quot;; return; }
  echo &quot;$n&quot;
  countdown $(( n - 1 ))
}
</code></pre>
<p>A folder walk is the classic use: list a folder, and for every subfolder, call yourself on it. Each call needs its own <code>local</code> variables, or the inner call overwrites the loop of the outer one. In real work <code>find</code> does this for you, but the pattern fits any tree, like JSON or a process tree.</p>
<h2 id="s-functions-in-your-shell">Functions in your shell</h2>
<p>Your interactive shell reads <code>~/.bashrc</code> when it starts. Functions defined there are there in every terminal.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Use a function when</th>
<th>Use a script when</th>
</tr>
</thead>
<tbody><tr>
<td>It must change your shell: <code>cd</code>, variables, aliases</td>
<td>It is a program on its own</td>
</tr>
<tr>
<td>It is short and personal</td>
<td>Others or cron run it too</td>
</tr>
<tr>
<td>Example: <code>mkcd</code> makes a folder and enters it</td>
<td>Example: a backup</td>
</tr>
</tbody></table></div>
<p>After you edit <code>~/.bashrc</code>, load it into the open shell with <code>source ~/.bashrc</code>. A larger set of helpers is easier to keep in its own file that <code>~/.bashrc</code> loads with one <code>source</code> line.</p>
`,module:"05-scripting",rabbits:[{id:"l06-bash-func",title:"A variable with a strange surname",story:"export -f hands a function to child shells inside an environment variable. Since the Shellshock fix of 2014, that variable is called BASH_FUNC_name%%, a name that no ordinary variable can have, so a web request can no longer smuggle a function in.",clue:"Export a function with `export -f`, then look for it in `env`.",when:"tried(/\\bexport\\s+-f\\b/)",link:["How exported functions are stored","https://unix.stackexchange.com/questions/233091/bash-functions-in-shell-variables"],clueHtml:"Export a function with <code>export -f</code>, then look for it in <code>env</code>."},{id:"l06-korn",title:"A keyword from New Jersey",story:"The word function in front of a name comes from the Korn shell, which David Korn wrote at Bell Labs in New Jersey in 1983. POSIX only took over name() { }, so dash, which is /bin/sh on Ubuntu and Debian, does not know the word function at all.",clue:"Define a function with the word `function` in front of its name.",when:"tried(/^\\s*function\\s+[A-Za-z_][\\w-]*\\s*(\\(\\s*\\))?\\s*\\{/)",link:["The KornShell","https://en.wikipedia.org/wiki/KornShell"],clueHtml:"Define a function with the word <code>function</code> in front of its name."},{id:"l06-dynamic",title:"Local, but not that local",story:"A local variable in bash is not hidden from the functions it calls. They see it and can even change it. This is called dynamic scope. Most languages, like C and Python, use lexical scope instead, and early Lisp worked like bash until Scheme changed it in 1975.",clue:"Ask for the names of every function this shell knows.",when:"tried(/^declare\\s+-F\\s*$/)",link:["Dynamic scope","https://en.wikipedia.org/wiki/Scope_(computer_science)#Dynamic_scope"],clueHtml:"Ask for the names of every function this shell knows."}]},{schema_version:1,id:"07-robust-scripts",title:"Options, errors and cleanup",summary:"Grow a draft into a tool that others can trust. It explains how to use it, takes options with getopts, checks its input, cleans up after itself, reports errors clearly and can safely run twice.",track:"core",difficulty:"advanced",estimated_minutes:45,tags:["bash","scripting","getopts","trap","mktemp","exit codes","idempotency","shellcheck"],objectives:["Show usage and exit with 2 on wrong use","Parse flags and values with getopts","Validate numbers and paths before doing any work","Clean up temporary files with trap on EXIT and INT","Report failures with an ERR trap","Avoid the traps of set -euo pipefail","Write scripts that are safe to run twice"],standards:{mitre_attack:["T1059.004"],nist:["NICE K0068","SP 800-53 SI-10","SP 800-53 AU-11"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","editor","files","guide"],open:["terminal"],world:{missing:["shellcheck"]},files:[{path:"/home/learner/scripts/rotate-logs.sh",mode:"755",age:1,content:`#!/bin/bash
# rotate-logs.sh: compress .log files that have not changed for some days
# Draft by Tomas. It only lists the files so far.
set -euo pipefail

folder=$1
days=7

mapfile -t old < <(find "$folder" -maxdepth 1 -name '*.log' -mtime +"$days" | sort)
for f in "\${old[@]}"; do
  echo "would compress $f"
done
`},{path:"/home/learner/scripts/opts-demo.sh",mode:"755",age:3,content:`#!/bin/bash
# Try getopts: -v, -n NAME and -o FILE, then the rest
verbose=0
name=crew
out=-
OPTIND=1   # start at the first argument, also when getopts ran before
while getopts ":vn:o:" opt; do
  case $opt in
    v) verbose=1 ;;
    n) name=$OPTARG ;;
    o) out=$OPTARG ;;
    \\?) echo "case \\?: unknown option -$OPTARG" >&2; exit 2 ;;
    :) echo "case :, option -$OPTARG needs a value" >&2; exit 2 ;;
  esac
done
echo "verbose=$verbose name=$name out=$out OPTIND=$OPTIND"
shift "$((OPTIND - 1))"
echo "left after the shift: $# ($*)"
`},{path:"/srv/gantry",dir:!0,owner:"root",mode:"755",age:90},{path:"/srv/gantry/logs",dir:!0,owner:"learner",mode:"755",age:90},{path:"/srv/gantry/logs/gantry-2026-10-28.log.gz",binary:!0,content:"\b\0%NOISE5%",age:21},{path:"/srv/gantry/logs/gantry-2026-11-01.log",content:`2026-11-01 06:00:02 gantry 3 start
2026-11-01 06:41:17 gantry 3 lift HLXU 448120
2026-11-01 18:02:55 gantry 3 stop
`,age:17},{path:"/srv/gantry/logs/gantry-2026-11-05.log",content:`2026-11-05 06:00:04 gantry 3 start
2026-11-05 09:12:40 gantry 3 pause wind 15 m/s
2026-11-05 18:00:31 gantry 3 stop
`,age:13},{path:"/srv/gantry/logs/gantry-2026-11-09.log",content:`2026-11-09 06:00:01 gantry 3 start
2026-11-09 18:01:12 gantry 3 stop
`,age:9},{path:"/srv/gantry/logs/gantry-2026-11-12.log",content:`2026-11-12 06:00:03 gantry 3 start
2026-11-12 18:00:48 gantry 3 stop
`,age:6},{path:"/srv/gantry/logs/gantry-2026-11-16.log",content:`2026-11-16 06:00:00 gantry 3 start
2026-11-16 18:03:20 gantry 3 stop
`,age:2},{path:"/srv/gantry/logs/gantry.log",content:`2026-11-18 06:00:05 gantry 3 start
2026-11-18 07:44:09 gantry 3 lift MSKU 902114
`,age:0},{path:"/srv/gantry/logs/notes.txt",content:`Keep the logs of the last week as plain text. Older ones may be compressed.
`,age:20},{path:"/srv/gantry/locked",dir:!0,owner:"learner",mode:"755",age:90},{path:"/srv/gantry/locked/audit.log",owner:"root",mode:"600",content:`2026-10-19 02:00:00 audit run
`,age:30}]},checks:[{id:"bare",title:"Run `scripts/rotate-logs.sh` without a folder. Which variable does bash call unbound?",type:"answer_submitted",prompt:"Variable",accept:["$1","1","/^\\$?1(: unbound variable)?$/"],see:{t:"Usage and wrong use",id:"s-usage-and-wrong-use"},near:[{k:"ans",v:"folder",html:"The script calls it folder later, but bash complains about the argument itself. Read the error once more."},{k:"ans",v:"$folder",html:"bash stops one step earlier, on the right side of <code>folder=$1</code>."}],hints:["Run the script with nothing after its name and read the last part of the error.","Inside a script, the first argument is called <code>$1</code>.","bash says <strong>$1</strong>: unbound variable."],learnHtml:"<code>set -u</code> stops a script that reads a variable nobody set. That protects the files, but the message is written for the author, not for the person who called the script. It does not say what was missing or how to call it.",answer:{v:"$1"},titleHtml:"Run <code>scripts/rotate-logs.sh</code> without a folder. Which variable does bash call unbound?"},{id:"usage",title:"Give `rotate-logs.sh` a `usage` function that prints how to call it to stderr and exits with 2. Call it when the number of arguments is wrong",detail:"Prove it by running the script without a folder.",type:"simulated_state",condition:"has(/home/learner/scripts/rotate-logs.sh, /^\\s*usage\\s*\\(\\)|function\\s+usage/m) && has(/home/learner/scripts/rotate-logs.sh, /exit 2/) && said(/^(\\.\\/|bash\\s+)?\\S*rotate-logs\\.sh\\s*$/, /^Usage/m)",see:{t:"Usage and wrong use",id:"s-usage-and-wrong-use"},near:[{k:"if",cond:"has(/home/learner/scripts/rotate-logs.sh, /usage\\s*\\(\\)/) && !has(/home/learner/scripts/rotate-logs.sh, /exit 2/)",html:"The usage function should end the script with <code>exit 2</code>, the code for wrong use."},{k:"if",cond:'has(/home/learner/scripts/rotate-logs.sh, /echo "?Usage[^>]*$/m)',html:"The usage line goes to stderr: add <code>&gt;&amp;2</code> at the end of the echo."},{k:"if",cond:"has(/home/learner/scripts/rotate-logs.sh, /usage\\s*\\(\\)/)",html:"Now run <code>./scripts/rotate-logs.sh</code> without a folder and look for the Usage line."}],hints:["Add a function that echoes a line starting with <code>Usage:</code> to <code>&gt;&amp;2</code> and then runs <code>exit 2</code>.","Before <code>folder=$1</code>, add <code>(( $# == 1 )) || usage</code>.","Write the version below, then run <code>./scripts/rotate-logs.sh</code> without a folder. It prints the usage line, and <code>echo $?</code> gives 2."],learnHtml:"A <code>usage</code> function prints how to call the script, to stderr, and exits with 2, the usual code for wrong use. Check the number of arguments before you read <code>$1</code>, so <code>set -u</code> never has to step in.",answer:{cmds:["cat > scripts/rotate-logs.sh <<'EOF'","#!/bin/bash","# rotate-logs.sh: compress .log files that have not changed for some days","set -euo pipefail","usage() {",'  echo "Usage: rotate-logs.sh [-d DAYS] [-n] FOLDER" >&2',"  exit 2","}","(( $# == 1 )) || usage","folder=$1","days=7",`mapfile -t old < <(find "$folder" -maxdepth 1 -name '*.log' -mtime +"$days" | sort)`,'for f in "${old[@]}"; do','  echo "would compress $f"',"done","EOF","./scripts/rotate-logs.sh"]},titleHtml:"Give <code>rotate-logs.sh</code> a <code>usage</code> function that prints how to call it to stderr and exits with 2. Call it when the number of arguments is wrong",detailHtml:"Prove it by running the script without a folder."},{id:"colon",title:"Run `scripts/opts-demo.sh -n` without a name. Which branch of the `case` answers, `\\?` or `:`?",type:"answer_submitted",prompt:"Branch",accept:[":","colon",":)","case :"],see:{t:"Options with getopts",id:"s-options-with-getopts"},near:[{k:"ans",v:"\\?",html:"That one is for options that getopts does not know. <code>-n</code> is known, its value is missing."},{k:"ans",v:"?",html:"That one is for options that getopts does not know. <code>-n</code> is known, its value is missing."}],hints:["Run <code>scripts/opts-demo.sh -n</code> and read which case printed the message.","<code>-n</code> needs a name, and none came after it.","The branch <strong>:</strong> answers: case :, option -n needs a value."],learnHtml:"A colon at the very start of the option string switches getopts to silent mode. It then reports problems to the script instead of printing them: <code>\\?</code> for an unknown option, <code>:</code> for an option whose value is missing. Either way the letter is in <code>$OPTARG</code>.",answer:{v:":"},titleHtml:"Run <code>scripts/opts-demo.sh -n</code> without a name. Which branch of the <code>case</code> answers, <code>\\?</code> or <code>:</code>?"},{id:"loud",title:'Remove the colon at the start of `":vn:o:"` in `opts-demo.sh` and run `scripts/opts-demo.sh -x`. What does getopts itself print after the script name?',type:"answer_submitted",prompt:"Message",accept:["illegal option -- x","/illegal option\\s*--\\s*x$/"],see:{t:"Options with getopts",id:"s-options-with-getopts"},near:[{k:"ans",v:"unknown option -x",html:"That is the script&#39;s own message from silent mode. Remove the colon first, then run it again."},{k:"ans",v:"case \\?",html:"unknown option -x: That is the script&#39;s message. Without the colon, getopts adds a line of its own above it."}],hints:["Edit the getopts line of <code>scripts/opts-demo.sh</code> so that the string reads <code>&quot;vn:o:&quot;</code>, then run it with <code>-x</code>.","<code>sed -i &#39;s/&quot;:vn:o:&quot;/&quot;vn:o:&quot;/&#39; scripts/opts-demo.sh</code>, then <code>scripts/opts-demo.sh -x</code>.","getopts prints the script name and <strong>illegal option -- x</strong>."],learnHtml:"Without the leading colon, getopts prints its own message to stderr and puts <code>?</code> into the variable, for every kind of problem. The message is short and in the style of the old Unix tools. Silent mode lets you write better ones.",answer:{v:"illegal option -- x"},titleHtml:"Remove the colon at the start of <code>&quot;:vn:o:&quot;</code> in <code>opts-demo.sh</code> and run <code>scripts/opts-demo.sh -x</code>. What does getopts itself print after the script name?"},{id:"shift",title:"Run `scripts/opts-demo.sh -v -n crane berth4 berth5`. How many arguments are left after the shift?",type:"answer_submitted",prompt:"Arguments",accept:["2","two"],see:{t:"Options with getopts",id:"s-options-with-getopts"},near:[{k:"ans",v:"5",html:"That is before the shift. The last line shows what is left after it."},{k:"ans",v:"4",html:"<code>-n crane</code> counts as two words, and both are gone after the shift."}],hints:["Run the command and read the last line.","Four words are options and their values: <code>-v</code>, <code>-n</code>, <code>crane</code>. What is left?","<strong>2</strong> arguments are left: berth4 and berth5."],learnHtml:"<code>OPTIND</code> holds the number of the next argument getopts would read. <code>shift &quot;$((OPTIND - 1))&quot;</code> drops all the options, so that <code>$1</code> is the first real argument and <code>$#</code> counts only those.",answer:{v:"2"},titleHtml:"Run <code>scripts/opts-demo.sh -v -n crane berth4 berth5</code>. How many arguments are left after the shift?"},{id:"opts",title:"Teach `rotate-logs.sh` the options `-d DAYS` and `-n` with getopts",detail:"`-n` sets a dry run that changes nothing. Prove `-d` with `scripts/rotate-logs.sh -d 10 /srv/gantry/logs`, which lists only two files, and run once with `-n` too.",type:"simulated_state",condition:"has(/home/learner/scripts/rotate-logs.sh, /getopts/) && has(/home/learner/scripts/rotate-logs.sh, /\\bn\\)/) && said(/rotate-logs\\.sh\\s(.*\\s)?-d\\s*10\\s/, /^(?![\\s\\S]*11-09)[\\s\\S]*gantry-2026-11-05\\.log/) && said(/rotate-logs\\.sh\\s(.*\\s)?-\\w*n\\b/, /would compress/)",see:{t:"Options with getopts",id:"s-options-with-getopts"},near:[{k:"cmd",re:"rotate-logs\\.sh\\s+\\S+\\s+-[dn]",fl:"",html:"getopts stops at the first word that is not an option. Put the options before the folder."},{k:"if",cond:"has(/home/learner/scripts/rotate-logs.sh, /getopts/) && !has(/home/learner/scripts/rotate-logs.sh, /shift/)",html:"After the loop, <code>shift &quot;$((OPTIND - 1))&quot;</code>, or <code>$1</code> is still the first option."},{k:"if",cond:`has(/home/learner/scripts/rotate-logs.sh, /getopts\\s+["']?:?d?n:?d?["']?\\s/) && !has(/home/learner/scripts/rotate-logs.sh, /getopts\\s+["']?:?(n?d:n?)["']?\\s/)`,html:"<code>-d</code> takes a value, so its letter needs a colon after it: <code>&quot;:d:n&quot;</code>."},{k:"if",cond:"has(/home/learner/scripts/rotate-logs.sh, /getopts/)",html:"Now prove it: <code>./scripts/rotate-logs.sh -d 10 /srv/gantry/logs</code> should list only two files."}],hints:["Set <code>days=7</code>, <code>dry=0</code> and <code>OPTIND=1</code> first. Then a <code>while getopts &quot;:d:n&quot; opt</code> loop with a <code>case</code> for <code>d</code>, <code>n</code>, <code>:</code> and <code>\\?</code>.","After the loop: <code>shift &quot;$((OPTIND - 1))&quot;</code>, then the check for one argument, then <code>folder=$1</code>.","Write the version below and run <code>./scripts/rotate-logs.sh -d 10 /srv/gantry/logs</code> and <code>./scripts/rotate-logs.sh -n /srv/gantry/logs</code>."],learnHtml:"The option string <code>&quot;:d:n&quot;</code> says: <code>-d</code> takes a value, <code>-n</code> is a flag, and getopts stays quiet. After the loop, the shift leaves only the folder. The values start as defaults, so the options are optional.",answer:{cmds:["cat > scripts/rotate-logs.sh <<'EOF'","#!/bin/bash","# rotate-logs.sh: compress .log files that have not changed for some days","set -euo pipefail","usage() {",'  echo "Usage: rotate-logs.sh [-d DAYS] [-n] FOLDER" >&2',"  exit 2","}","days=7","dry=0","OPTIND=1",'while getopts ":d:n" opt; do',"  case $opt in","    d) days=$OPTARG ;;","    n) dry=1 ;;",'    :) echo "option -$OPTARG needs a value" >&2; usage ;;','    \\?) echo "unknown option -$OPTARG" >&2; usage ;;',"  esac","done",'shift "$((OPTIND - 1))"',"(( $# == 1 )) || usage","folder=$1",`mapfile -t old < <(find "$folder" -maxdepth 1 -name '*.log' -mtime +"$days" | sort)`,'for f in "${old[@]}"; do','  echo "would compress $f"',"done","EOF","./scripts/rotate-logs.sh -d 10 /srv/gantry/logs","./scripts/rotate-logs.sh -n /srv/gantry/logs"]},titleHtml:"Teach <code>rotate-logs.sh</code> the options <code>-d DAYS</code> and <code>-n</code> with getopts",detailHtml:"<code>-n</code> sets a dry run that changes nothing. Prove <code>-d</code> with <code>scripts/rotate-logs.sh -d 10 /srv/gantry/logs</code>, which lists only two files, and run once with <code>-n</code> too."},{id:"valid",title:"Stop with a clear message when DAYS is not a whole number or the folder does not exist",detail:"Try `-d ten` and the folder `/srv/gantry/nope`. The messages should contain the words number and folder.",type:"simulated_state",condition:"has(/home/learner/scripts/rotate-logs.sh, /=~|\\[!0-9\\]|\\[\\^0-9\\]/) && said(/rotate-logs\\.sh\\s(.*\\s)?-d\\s*\\S*[^\\d\\s]/, /number/i) && said(/rotate-logs\\.sh\\s(.*\\s)?\\/srv\\/gantry\\/nope/, /folder/i)",see:{t:"Checking input",id:"s-checking-input"},near:[{k:"cmd",re:"rotate-logs\\.sh\\s.*-d\\s+ten",fl:"",html:"If find complains, the check is missing or comes too late. It belongs before the <code>mapfile</code> line."},{k:"if",cond:'has(/home/learner/scripts/rotate-logs.sh, /=~\\s*"\\^/)',html:"Do not quote the pattern after <code>=~</code>. With quotes, bash compares plain text."},{k:"if",cond:"has(/home/learner/scripts/rotate-logs.sh, /=~/)",html:"Now try both bad inputs: <code>-d ten</code>, and the folder <code>/srv/gantry/nope</code>."}],hints:["Add <code>log</code> and <code>die</code> functions that write to stderr, as in the lab about functions.","After <code>folder=$1</code>: <code>[[ $days =~ ^[0-9]+$ ]] || die &quot;DAYS must be a whole number, not &#39;$days&#39;&quot;</code> and <code>[[ -d $folder ]] || die &quot;not a folder: $folder&quot;</code>.","Write the version below and try <code>./scripts/rotate-logs.sh -d ten /srv/gantry/logs</code> and <code>./scripts/rotate-logs.sh /srv/gantry/nope</code>."],learnHtml:"Everything from outside is checked before any work starts. A pattern test like <code>[[ $days =~ ^[0-9]+$ ]]</code> makes sure DAYS is a whole number, and <code>[[ -d $folder ]]</code> that the folder exists. <code>die</code> gives each problem a clear sentence and exit code 1.",answer:{cmds:["cat > scripts/rotate-logs.sh <<'EOF'","#!/bin/bash","# rotate-logs.sh: compress .log files that have not changed for some days","set -euo pipefail","usage() {",'  echo "Usage: rotate-logs.sh [-d DAYS] [-n] FOLDER" >&2',"  exit 2","}","log() {",'  echo "rotate-logs: $*" >&2',"}","die() {",'  log "ERROR: $*"',"  exit 1","}","days=7","dry=0","OPTIND=1",'while getopts ":d:n" opt; do',"  case $opt in","    d) days=$OPTARG ;;","    n) dry=1 ;;",'    :) echo "option -$OPTARG needs a value" >&2; usage ;;','    \\?) echo "unknown option -$OPTARG" >&2; usage ;;',"  esac","done",'shift "$((OPTIND - 1))"',"(( $# == 1 )) || usage","folder=$1",`[[ $days =~ ^[0-9]+$ ]] || die "DAYS must be a whole number, not '$days'"`,'[[ -d $folder ]] || die "not a folder: $folder"',`mapfile -t old < <(find "$folder" -maxdepth 1 -name '*.log' -mtime +"$days" | sort)`,'for f in "${old[@]}"; do','  echo "would compress $f"',"done","EOF","./scripts/rotate-logs.sh -d ten /srv/gantry/logs","./scripts/rotate-logs.sh /srv/gantry/nope"]},titleHtml:"Stop with a clear message when DAYS is not a whole number or the folder does not exist",detailHtml:"Try <code>-d ten</code> and the folder <code>/srv/gantry/nope</code>. The messages should contain the words number and folder."},{id:"zero",title:"Count the files: `count=0` before the loop, `(( count++ ))` inside it, and the total on stderr after it. Run `scripts/rotate-logs.sh -n /srv/gantry/logs`. How many files does it list now?",type:"answer_submitted",prompt:"Files listed",accept:["1","one"],see:{t:"Pitfalls of strict mode",id:"s-pitfalls-of-strict-mode"},near:[{k:"ans",v:"3",html:"That is what it should list. Add <code>(( count++ ))</code> after the echo in the loop and run the dry run again."},{k:"ans",v:"4",html:"Only three files are old enough. Run <code>./scripts/rotate-logs.sh -n /srv/gantry/logs</code> with the counter in it."}],hints:["Add the three lines, run the dry run and count the would compress lines. Then <code>echo $?</code>.","The first time round, <code>count++</code> is worth 0.","It lists <strong>1</strong> file, then stops with exit code 1 and no message."],learnHtml:"<code>(( expr ))</code> returns 1 when the expression is worth 0. <code>count++</code> hands back the old value before it adds one, so the first time it is worth 0. To <code>set -e</code> that looks like a failed command, and the script stops without a word.",answer:{v:"1"},titleHtml:"Count the files: <code>count=0</code> before the loop, <code>(( count++ ))</code> inside it, and the total on stderr after it. Run <code>scripts/rotate-logs.sh -n /srv/gantry/logs</code>. How many files does it list now?"},{id:"fixcount",title:"Make the counter safe under `set -e`, so that the dry run lists all three files and reports 3",type:"simulated_state",condition:"has(/home/learner/scripts/rotate-logs.sh, /count/) && said(/rotate-logs\\.sh\\s(.*\\s)?-\\w*n\\b/, /would compress[^\\n]*11-01[\\s\\S]*would compress[^\\n]*11-05[\\s\\S]*would compress[^\\n]*11-09[\\s\\S]*\\b3\\b/)",see:{t:"Pitfalls of strict mode",id:"s-pitfalls-of-strict-mode"},near:[{k:"if",cond:"has(/home/learner/scripts/rotate-logs.sh, /\\(\\(\\s*count\\+\\+\\s*\\)\\)(?!\\s*\\|\\|)/)",html:"<code>(( count++ ))</code> is still there. Change it to <code>count=$((count + 1))</code>."},{k:"if",cond:"has(/home/learner/scripts/rotate-logs.sh, /count/)",html:"Run the dry run: <code>./scripts/rotate-logs.sh -n /srv/gantry/logs</code>."}],hints:["Replace <code>(( count++ ))</code> with an assignment.","<code>count=$((count + 1))</code>, then run the dry run again.","Write the version below, then <code>./scripts/rotate-logs.sh -n /srv/gantry/logs</code>. It lists three files and reports 3 old files."],learnHtml:"<code>count=$((count + 1))</code> is an assignment, and assignments always succeed. <code>(( ++count ))</code> also works, because it hands back the new value, which is 1 the first time. <code>(( count++ )) || true</code> hides the problem instead of fixing it.",answer:{cmds:["cat > scripts/rotate-logs.sh <<'EOF'","#!/bin/bash","# rotate-logs.sh: compress .log files that have not changed for some days","set -euo pipefail","usage() {",'  echo "Usage: rotate-logs.sh [-d DAYS] [-n] FOLDER" >&2',"  exit 2","}","log() {",'  echo "rotate-logs: $*" >&2',"}","die() {",'  log "ERROR: $*"',"  exit 1","}","days=7","dry=0","OPTIND=1",'while getopts ":d:n" opt; do',"  case $opt in","    d) days=$OPTARG ;;","    n) dry=1 ;;",'    :) echo "option -$OPTARG needs a value" >&2; usage ;;','    \\?) echo "unknown option -$OPTARG" >&2; usage ;;',"  esac","done",'shift "$((OPTIND - 1))"',"(( $# == 1 )) || usage","folder=$1",`[[ $days =~ ^[0-9]+$ ]] || die "DAYS must be a whole number, not '$days'"`,'[[ -d $folder ]] || die "not a folder: $folder"',`mapfile -t old < <(find "$folder" -maxdepth 1 -name '*.log' -mtime +"$days" | sort)`,"count=0",'for f in "${old[@]}"; do','  echo "would compress $f"',"  count=$((count + 1))","done",'log "$count old files"',"EOF","./scripts/rotate-logs.sh -n /srv/gantry/logs"]},titleHtml:"Make the counter safe under <code>set -e</code>, so that the dry run lists all three files and reports 3"},{id:"streams",title:"Save the plan of a dry run in `~/plan.txt`. The file must hold only the file names, while the count still shows on the screen",detail:"`scripts/rotate-logs.sh -n /srv/gantry/logs > ~/plan.txt`",type:"simulated_state",condition:"has(/home/learner/plan.txt, /would compress \\S*gantry-2026-11-01\\.log/) && !has(/home/learner/plan.txt, /old files|Usage|ERROR|rotate-logs:|\\b3\\b/) && said(/rotate-logs\\.sh.*>\\s*\\S*plan\\.txt/, /3/)",see:{t:"Messages and results",id:"s-messages-and-results"},near:[{k:"if",cond:"has(/home/learner/plan.txt, /old files|\\b3\\b/)",html:"The count ended up in the file. Print it with <code>log</code>, or add <code>&gt;&amp;2</code>, and run the command again."},{k:"cmd",re:"rotate-logs\\.sh.*2>",fl:"",html:"<code>2&gt;</code> sends stderr into the file. The task wants stdout in the file, so a plain <code>&gt;</code>."}],hints:["Run the dry run with <code>&gt; ~/plan.txt</code> at the end, then <code>cat ~/plan.txt</code>.","If the count ends up in the file, the line that prints it is missing <code>&gt;&amp;2</code>. <code>log</code> adds it for you.","<code>./scripts/rotate-logs.sh -n /srv/gantry/logs &gt; ~/plan.txt</code> shows rotate-logs: 3 old files on the screen, and the file holds the three would compress lines."],learnHtml:"stdout is for results, stderr for messages. A redirect with <code>&gt;</code> only catches stdout, so the plan lands in the file while <code>log</code> and <code>die</code> still talk to the person at the screen. That is what makes the output usable by other programs.",answer:{cmds:["./scripts/rotate-logs.sh -n /srv/gantry/logs > ~/plan.txt","cat ~/plan.txt"]},titleHtml:"Save the plan of a dry run in <code>~/plan.txt</code>. The file must hold only the file names, while the count still shows on the screen",detailHtml:"<code>scripts/rotate-logs.sh -n /srv/gantry/logs &gt; ~/plan.txt</code>"},{id:"real",title:"Now let it really compress: through a temporary file from `mktemp`, with a `trap` that removes it on EXIT and a trap for INT. Then run it on `/srv/gantry/logs`",detail:"Without `-n`. The three old logs become .gz files, the newer ones stay.",type:"simulated_state",condition:"has(/home/learner/scripts/rotate-logs.sh, /mktemp/) && has(/home/learner/scripts/rotate-logs.sh, /trap\\s.*\\bEXIT\\b/) && has(/home/learner/scripts/rotate-logs.sh, /trap\\s.*\\bINT\\b/) && exists(/srv/gantry/logs/gantry-2026-11-01.log.gz) && gone(/srv/gantry/logs/gantry-2026-11-01.log) && gone(/srv/gantry/logs/gantry-2026-11-09.log) && exists(/srv/gantry/logs/gantry-2026-11-12.log) && exists(/srv/gantry/logs/notes.txt) && said(/rotate-logs\\.sh\\s/, /compressed/) && trap-ran == EXIT",see:{t:"Temporary files and trap",id:"s-temporary-files-and-trap"},near:[{k:"if",cond:'has(/home/learner/scripts/rotate-logs.sh, /trap\\s+"[^"]*\\$tmp/)',html:"With double quotes, <code>$tmp</code> is filled in when the trap is set, while it is still empty. Use single quotes or a function."},{k:"if",cond:"exists(/srv/gantry/logs/gantry-2026-11-01.log.gz) && exists(/srv/gantry/logs/gantry-2026-11-01.log)",html:"The .gz is there, but the original is too. Remove <code>$f</code> after the move."},{k:"if",cond:"gone(/srv/gantry/logs/gantry-2026-11-12.log)",html:"A log that is only 6 days old was compressed. The script should only touch files older than DAYS."},{k:"if",cond:"has(/home/learner/scripts/rotate-logs.sh, /mktemp/) && has(/home/learner/scripts/rotate-logs.sh, /trap\\s.*EXIT/)",html:"Run it for real now, without <code>-n</code>: <code>./scripts/rotate-logs.sh /srv/gantry/logs</code>."}],hints:["Set <code>tmp=&quot;&quot;</code> and a <code>cleanup</code> function that removes <code>$tmp</code> if it exists, then <code>trap cleanup EXIT</code> and <code>trap &#39;exit 130&#39; INT</code>.","In the loop: if <code>dry</code> is 1, echo would compress. Otherwise <code>tmp=$(mktemp &quot;$f.gz.XXXXXX&quot;)</code>, <code>gzip -c &quot;$f&quot; &gt; &quot;$tmp&quot;</code>, <code>mv &quot;$tmp&quot; &quot;$f.gz&quot;</code>, <code>rm &quot;$f&quot;</code>. When the list is empty, log nothing to do and exit 0.","Write the version below and run <code>./scripts/rotate-logs.sh /srv/gantry/logs</code>."],learnHtml:"gzip writes into a temporary file first, and only a finished file is moved to its real name. If the script stops halfway, the EXIT trap removes the leftover. The INT trap turns Ctrl+C into <code>exit 130</code>, which runs the EXIT trap too.",answer:{cmds:["cat > scripts/rotate-logs.sh <<'EOF'","#!/bin/bash","# rotate-logs.sh: compress .log files that have not changed for some days","set -euo pipefail","usage() {",'  echo "Usage: rotate-logs.sh [-d DAYS] [-n] FOLDER" >&2',"  exit 2","}","log() {",'  echo "rotate-logs: $*" >&2',"}","die() {",'  log "ERROR: $*"',"  exit 1","}","days=7","dry=0","OPTIND=1",'while getopts ":d:n" opt; do',"  case $opt in","    d) days=$OPTARG ;;","    n) dry=1 ;;",'    :) echo "option -$OPTARG needs a value" >&2; usage ;;','    \\?) echo "unknown option -$OPTARG" >&2; usage ;;',"  esac","done",'shift "$((OPTIND - 1))"',"(( $# == 1 )) || usage","folder=$1",`[[ $days =~ ^[0-9]+$ ]] || die "DAYS must be a whole number, not '$days'"`,'[[ -d $folder ]] || die "not a folder: $folder"','tmp=""',"cleanup() {","  if [[ -n $tmp && -e $tmp ]]; then",'    rm -f "$tmp"',"  fi","}","trap cleanup EXIT","trap 'exit 130' INT",`mapfile -t old < <(find "$folder" -maxdepth 1 -name '*.log' -mtime +"$days" | sort)`,"if (( ${#old[@]} == 0 )); then",'  log "nothing to do"',"  exit 0","fi","count=0",'for f in "${old[@]}"; do',"  if (( dry )); then",'    echo "would compress $f"',"  else",'    tmp=$(mktemp "$f.gz.XXXXXX")','    gzip -c "$f" > "$tmp"','    mv "$tmp" "$f.gz"','    rm "$f"','    echo "compressed $f"',"  fi","  count=$((count + 1))","done",'log "$count old files"',"EOF","./scripts/rotate-logs.sh /srv/gantry/logs"]},titleHtml:"Now let it really compress: through a temporary file from <code>mktemp</code>, with a <code>trap</code> that removes it on EXIT and a trap for INT. Then run it on <code>/srv/gantry/logs</code>",detailHtml:"Without <code>-n</code>. The three old logs become .gz files, the newer ones stay."},{id:"err",title:"Add an ERR trap that says `failed with exit code` and the code. Run the script on `/srv/gantry/locked`, where one log belongs to root",type:"simulated_state",condition:"has(/home/learner/scripts/rotate-logs.sh, /trap\\s.*\\bERR\\b/) && said(/rotate-logs\\.sh\\s(.*\\s)?\\/srv\\/gantry\\/locked/, /Permission denied[\\s\\S]*exit code 1/i)",see:{t:"The ERR trap",id:"s-the-err-trap"},near:[{k:"cmd",re:"^sudo .*rotate-logs",fl:"",html:"With sudo it would work, but the task is to see the script fail well. Run it as yourself."},{k:"if",cond:'has(/home/learner/scripts/rotate-logs.sh, /trap\\s+"log/)',html:"With double quotes, <code>$?</code> is filled in when the trap is set. Use single quotes around the trap command."},{k:"if",cond:"has(/home/learner/scripts/rotate-logs.sh, /trap\\s.*ERR/)",html:"Now run it on the locked folder: <code>./scripts/rotate-logs.sh /srv/gantry/locked</code>."}],hints:["Add <code>trap &#39;log &quot;failed with exit code $?&quot;&#39; ERR</code> under the other traps.","Then run the script on <code>/srv/gantry/locked</code>. gzip cannot read the root log there.","<code>sed -i &quot;/^trap &#39;exit 130&#39; INT$/a trap &#39;log \\&quot;failed with exit code \\$?\\&quot;&#39; ERR&quot; scripts/rotate-logs.sh</code>, then <code>./scripts/rotate-logs.sh /srv/gantry/locked</code>. It shows Permission denied, then failed with exit code 1."],learnHtml:"The ERR trap runs whenever a command fails where <code>set -e</code> would stop. Inside it, <code>$?</code> still holds the code of the failed command. One line turns a silent stop into a message that says the script did not finish.",answer:{cmds:[`sed -i "/^trap 'exit 130' INT$/a trap 'log \\"failed with exit code \\$?\\"' ERR" scripts/rotate-logs.sh`,"./scripts/rotate-logs.sh /srv/gantry/locked"]},titleHtml:"Add an ERR trap that says <code>failed with exit code</code> and the code. Run the script on <code>/srv/gantry/locked</code>, where one log belongs to root"},{id:"again",title:"Run the real rotation on `/srv/gantry/logs` a second time. It must change nothing, say `nothing to do` and exit with 0",after:"real",type:"simulated_state",condition:"exists(/srv/gantry/logs/gantry-2026-11-01.log.gz) && said(/rotate-logs\\.sh\\s(?!.*-\\w*n\\b)(.*\\s)?\\/srv\\/gantry\\/logs\\/?\\s*$/, /nothing to do/i) && typed(/rotate-logs\\.sh\\s(?!.*-\\w*n\\b)(.*\\s)?\\/srv\\/gantry\\/logs\\/?\\s*$/)",see:{t:"Safe to run twice",id:"s-safe-to-run-twice"},near:[{k:"if",cond:"!has(/home/learner/scripts/rotate-logs.sh, /nothing to do/)",html:"Add the check for an empty list before the loop, with log &quot;nothing to do&quot; and <code>exit 0</code>."}],hints:["Run the same command as before, without <code>-n</code>, and read the last line. Then <code>echo $?</code>.","If it fails, stop before the loop when the list is empty: <code>(( ${#old[@]} == 0 ))</code>, then log nothing to do and <code>exit 0</code>.","<code>./scripts/rotate-logs.sh /srv/gantry/logs</code> prints rotate-logs: nothing to do, and <code>echo $?</code> gives 0."],learnHtml:"A second run finds no old .log files, because the first run turned them into .gz files. The script must notice that, say so and exit with 0: nothing to do is a success, not an error.",answer:{cmds:["./scripts/rotate-logs.sh /srv/gantry/logs"]},titleHtml:"Run the real rotation on <code>/srv/gantry/logs</code> a second time. It must change nothing, say <code>nothing to do</code> and exit with 0"},{id:"lint",title:"Install `shellcheck` and fix `rotate-logs.sh` until it finds nothing",detail:"The sudo password is shellschool.",type:"simulated_state",condition:"typed(/^shellcheck\\s+\\S*rotate-logs\\.sh\\s*$/) && shellcheck-found == 0",see:{t:"Linting",id:"s-linting"},near:[{k:"cmd",re:"^apt install",fl:"",html:"Installing needs root. Put <code>sudo</code> in front."},{k:"cmd",re:"^shellcheck",fl:"",html:"Every finding has a code like SC2086. The line under the code shows where."}],hints:["Install it with <code>sudo apt install shellcheck</code>, password shellschool. Then give it the script.","Read each finding, fix it in the script, and run <code>shellcheck</code> again.","<code>sudo apt install -y shellcheck</code>, then <code>shellcheck scripts/rotate-logs.sh</code> until it prints nothing."],learnHtml:"ShellCheck reads the finished tool and points at what is still fragile, like a missing quote or a variable that is set but never used. Aim for no findings at all, so that a new one stands out the day it appears.",answer:{cmds:["sudo apt install -y shellcheck","shellcheck scripts/rotate-logs.sh"]},titleHtml:"Install <code>shellcheck</code> and fix <code>rotate-logs.sh</code> until it finds nothing",detailHtml:"The sudo password is shellschool."}],flags:[],quiz:[{id:"q1",prompt:"Which exit code is the usual one for a script that was called the wrong way?",options:["1","127","2","0"],correct:2,explanation:"Most tools use 2 for wrong use, like a bad option or a missing argument, and 1 for a failure while working. A caller can tell the two apart.",promptHtml:"Which exit code is the usual one for a script that was called the wrong way?",optionsHtml:["1","127","2","0"],explHtml:"Most tools use 2 for wrong use, like a bad option or a missing argument, and 1 for a failure while working. A caller can tell the two apart."},{id:"q2",prompt:'What does the colon at the start of `getopts ":d:n" opt` change?',options:["getopts stays quiet and reports problems through `\\?` and `:`, so the script writes its own messages","Every option needs a value","Options may come after the folder","Nothing, it is a comment"],correct:0,explanation:"In silent mode an unknown option gives `\\?` with the letter in OPTARG, and a missing value gives `:`. Without the colon, getopts prints its own message.",promptHtml:"What does the colon at the start of <code>getopts &quot;:d:n&quot; opt</code> change?",optionsHtml:["getopts stays quiet and reports problems through <code>\\?</code> and <code>:</code>, so the script writes its own messages","Every option needs a value","Options may come after the folder","Nothing, it is a comment"],explHtml:"In silent mode an unknown option gives <code>\\?</code> with the letter in OPTARG, and a missing value gives <code>:</code>. Without the colon, getopts prints its own message."},{id:"q3",prompt:"Under `set -e`, why does `(( count++ ))` stop the script when count is 0?",options:["++ is not allowed in bash","count is read-only","The expression is worth 0, so (( )) returns 1, which set -e takes as a failure","It runs in a subshell"],correct:2,explanation:"`(( ))` returns 1 when the result is 0. Use `count=$((count + 1))`, or `(( ++count ))`, which is worth 1 already the first time.",promptHtml:"Under <code>set -e</code>, why does <code>(( count++ ))</code> stop the script when count is 0?",optionsHtml:["++ is not allowed in bash","count is read-only","The expression is worth 0, so (( )) returns 1, which set -e takes as a failure","It runs in a subshell"],explHtml:"<code>(( ))</code> returns 1 when the result is 0. Use <code>count=$((count + 1))</code>, or <code>(( ++count ))</code>, which is worth 1 already the first time."},{id:"q4",prompt:"Why remove a temporary file in a `trap ... EXIT` instead of on the last line of the script?",options:["rm does not work on the last line","The trap also runs when the script stops early, through exit, an error under set -e or Ctrl+C","It is faster","mktemp needs it"],correct:1,explanation:"The last line only runs when everything went well. The EXIT trap runs whichever way the script ends, so nothing is left behind.",promptHtml:"Why remove a temporary file in a <code>trap ... EXIT</code> instead of on the last line of the script?",optionsHtml:["rm does not work on the last line","The trap also runs when the script stops early, through exit, an error under set -e or Ctrl+C","It is faster","mktemp needs it"],explHtml:"The last line only runs when everything went well. The EXIT trap runs whichever way the script ends, so nothing is left behind."},{id:"q5",prompt:"A script is idempotent. What does that mean?",options:["Running it again after it worked changes nothing more and still succeeds","It never prints anything","It can only run once","It runs without root"],correct:0,explanation:"Cron jobs, deployment tools and colleagues will run your script twice one day. The second run should notice that the work is done and say so.",promptHtml:"A script is idempotent. What does that mean?",optionsHtml:["Running it again after it worked changes nothing more and still succeeds","It never prints anything","It can only run once","It runs without root"],explHtml:"Cron jobs, deployment tools and colleagues will run your script twice one day. The second run should notice that the work is done and say so."}],groups:[{title:"A tool that explains itself",checks:["bare","usage","colon","loud","shift","opts","valid"]},{title:"Strict mode without surprises",checks:["zero","fixcount","streams"]},{title:"Clean up, report, repeat",checks:["real","err","again","lint"]}],walk:`<ol>
<li>Without a folder, bash stops with <code>$1: unbound variable</code>. Add <code>usage()</code> and <code>(( $# == 1 )) || usage</code>.</li>
<li><code>scripts/opts-demo.sh -n</code> answers in the <code>:</code> branch. Without the leading colon, <code>-x</code> makes getopts print <code>illegal option -- x</code>. <code>-v -n crane berth4 berth5</code> leaves 2 arguments.</li>
<li>Add the getopts loop for <code>-d:</code> and <code>n</code>, then <code>shift &quot;$((OPTIND - 1))&quot;</code>. With <code>-d 10</code>, two files are left.</li>
<li>Check <code>[[ $days =~ ^[0-9]+$ ]]</code> and <code>[[ -d $folder ]]</code> with <code>die</code>.</li>
<li><code>(( count++ ))</code> stops the dry run after one file. <code>count=$((count + 1))</code> fixes it, and the count reaches 3.</li>
<li><code>scripts/rotate-logs.sh -n /srv/gantry/logs &gt; ~/plan.txt</code>: the file holds three lines, the count is on the screen.</li>
<li>For each file: <code>tmp=$(mktemp &quot;$f.gz.XXXXXX&quot;)</code>, <code>gzip -c &quot;$f&quot; &gt; &quot;$tmp&quot;</code>, <code>mv &quot;$tmp&quot; &quot;$f.gz&quot;</code>, <code>rm &quot;$f&quot;</code>, with <code>trap cleanup EXIT</code> and <code>trap &#39;exit 130&#39; INT</code>.</li>
<li><code>trap &#39;log &quot;failed with exit code $?&quot;&#39; ERR</code>. On <code>/srv/gantry/locked</code> gzip is denied and the trap reports code 1.</li>
<li>A second run finds no old .log files and says nothing to do. <code>shellcheck scripts/rotate-logs.sh</code> then prints nothing.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a script explains its own use, and why wrong use gets exit code 2</li>
<li><code>getopts</code> for flags and values, silent mode and <code>shift</code></li>
<li>Checking numbers and paths before any work starts</li>
<li><code>mktemp</code> and <code>trap</code>, so nothing is left behind, even after Ctrl+C</li>
<li>An ERR trap that says what went wrong</li>
<li>The places where <code>set -euo pipefail</code> surprises you</li>
<li>stdout for results, stderr for messages, exit codes as a promise</li>
<li>Scripts that are safe to run twice</li>
</ul>
<h2 id="s-usage-and-wrong-use">Usage and wrong use</h2>
<p>A script that others run starts by checking how it was called. When something is missing, it prints a short usage text to <strong>stderr</strong> and exits with <strong>2</strong>.</p>
<pre><code class="language-bash">usage() {
  echo &quot;Usage: rotate-logs.sh [-d DAYS] [-n] FOLDER&quot; &gt;&amp;2
  exit 2
}
(( $# == 1 )) || usage
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Check</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>(( $# == 1 ))</code></td>
<td>Exactly one argument</td>
</tr>
<tr>
<td><code>(( $# &gt;= 1 ))</code></td>
<td>At least one</td>
</tr>
<tr>
<td><code>[[ -n \${1:-} ]]</code></td>
<td>The first one is there and not empty</td>
</tr>
<tr>
<td><code>folder=\${1:?usage: rotate-logs.sh FOLDER}</code></td>
<td>Stops with that text if <code>$1</code> is missing. Quick, but the message looks like an error of bash</td>
</tr>
</tbody></table></div>
<p>Without a check, <code>set -u</code> still stops the script, but with <code>$1: unbound variable</code>, which tells the user nothing.</p>
<h2 id="s-exit-codes-as-a-contract">Exit codes as a contract</h2>
<p>An exit code is a promise to whoever calls the script: a person, cron, a CI pipeline or another script. Write the promise down in the usage text and keep it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>rotate-logs.sh promises</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>Done, or nothing to do</td>
</tr>
<tr>
<td>1</td>
<td>Something failed while working</td>
</tr>
<tr>
<td>2</td>
<td>Wrong use: bad option, missing folder, wrong number of arguments</td>
</tr>
<tr>
<td>130</td>
<td>Stopped with Ctrl+C (128 + signal 2)</td>
</tr>
</tbody></table></div>
<p><code>grep</code> is a famous example: 0 found, 1 not found, 2 error. A script that sometimes exits 0 after a failure breaks the promise for everyone who builds on it.</p>
<h2 id="s-options-with-getopts">Options with getopts</h2>
<p><code>getopts</code> reads options one at a time. The option string lists the letters. A letter followed by <code>:</code> takes a value, which arrives in <code>$OPTARG</code>.</p>
<pre><code class="language-bash">days=7 dry=0
OPTIND=1
while getopts &quot;:d:n&quot; opt; do
  case $opt in
    d) days=$OPTARG ;;
    n) dry=1 ;;
    :) echo &quot;option -$OPTARG needs a value&quot; &gt;&amp;2; usage ;;
    \\?) echo &quot;unknown option -$OPTARG&quot; &gt;&amp;2; usage ;;
  esac
done
shift &quot;$((OPTIND - 1))&quot;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Piece</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>&quot;d:n&quot;</code></td>
<td><code>-d</code> takes a value, <code>-n</code> is a flag</td>
</tr>
<tr>
<td>Leading <code>:</code> in <code>&quot;:d:n&quot;</code></td>
<td>Silent mode: getopts prints nothing and reports problems to you</td>
</tr>
<tr>
<td><code>\\?</code></td>
<td>Unknown option. Its letter is in <code>OPTARG</code></td>
</tr>
<tr>
<td><code>:</code></td>
<td>Option without its value. Its letter is in <code>OPTARG</code></td>
</tr>
<tr>
<td><code>OPTIND</code></td>
<td>Number of the next argument to read</td>
</tr>
<tr>
<td><code>OPTIND=1</code></td>
<td>Start at the first argument. Needed when getopts ran before in the same shell, for example in a function</td>
</tr>
<tr>
<td><code>shift &quot;$((OPTIND - 1))&quot;</code></td>
<td>Throws away the options, so <code>$1</code> is the first real argument</td>
</tr>
</tbody></table></div>
<p>Without the leading colon, getopts prints its own message, like <code>illegal option -- x</code>, and gives <code>?</code> for both kinds of problem. getopts understands <code>-nd 10</code> and <code>-n -d 10</code> alike, but no long options like <code>--dry-run</code>. It stops at the first argument that does not start with <code>-</code>, so options come before the folder.</p>
<h2 id="s-checking-input">Checking input</h2>
<p>Check everything that comes from outside before the first command that changes something.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Input</th>
<th>Test</th>
</tr>
</thead>
<tbody><tr>
<td>A whole number</td>
<td><code>[[ $days =~ ^[0-9]+$ ]]</code></td>
</tr>
<tr>
<td>A number with a range</td>
<td><code>[[ $n =~ ^[0-9]+$ ]] &amp;&amp; (( n &gt;= 1 &amp;&amp; n &lt;= 365 ))</code></td>
</tr>
<tr>
<td>A folder</td>
<td><code>[[ -d $folder ]]</code></td>
</tr>
<tr>
<td>A file you will read</td>
<td><code>[[ -f $file &amp;&amp; -r $file ]]</code></td>
</tr>
<tr>
<td>A word from a list</td>
<td><code>case $mode in fast|slow) ;; *) usage ;; esac</code></td>
</tr>
</tbody></table></div>
<pre><code class="language-bash">[[ $days =~ ^[0-9]+$ ]] || die &quot;DAYS must be a whole number, not &#39;$days&#39;&quot;
[[ -d $folder ]] || die &quot;not a folder: $folder&quot;
</code></pre>
<p>Test the number with a pattern first. <code>(( days &gt; 0 ))</code> on its own would treat a text like <code>ten</code> as a variable name, and some values even run code inside <code>(( ))</code>.</p>
<h2 id="s-temporary-files-and-trap">Temporary files and trap</h2>
<p><code>mktemp</code> makes a new file with a name nobody can guess and permissions for you alone. A fixed name like <code>/tmp/list.txt</code> can clash with another run, or be prepared by another user.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Makes</th>
</tr>
</thead>
<tbody><tr>
<td><code>mktemp</code></td>
<td><code>/tmp/tmp.Xa7Kq2Lm9w</code></td>
</tr>
<tr>
<td><code>mktemp -d</code></td>
<td>A temporary folder</td>
</tr>
<tr>
<td><code>mktemp &quot;$f.gz.XXXXXX&quot;</code></td>
<td>A file next to <code>$f</code>, the X become random letters</td>
</tr>
</tbody></table></div>
<p><code>trap</code> runs a command when the script receives a signal or ends.</p>
<pre><code class="language-bash">tmp=&quot;&quot;
cleanup() {
  if [[ -n $tmp &amp;&amp; -e $tmp ]]; then rm -f &quot;$tmp&quot;; fi
}
trap cleanup EXIT
trap &#39;exit 130&#39; INT
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Trap</th>
<th>Runs when</th>
</tr>
</thead>
<tbody><tr>
<td><code>EXIT</code></td>
<td>The script ends, in any way: last line, <code>exit</code>, an error under <code>set -e</code></td>
</tr>
<tr>
<td><code>INT</code></td>
<td>Ctrl+C. <code>exit 130</code> there ends the script, and the EXIT trap cleans up</td>
</tr>
<tr>
<td><code>TERM</code></td>
<td><code>kill</code> asked the script to stop</td>
</tr>
<tr>
<td><code>ERR</code></td>
<td>A command fails, in the same places where <code>set -e</code> would stop</td>
</tr>
</tbody></table></div>
<p>Use single quotes around the trap command, so that <code>$tmp</code> is read when the trap runs, not when it is set. Write the result into a temporary file first and move it into place with <code>mv</code> at the end: then a crash never leaves a half-written file that looks finished.</p>
<h2 id="s-the-err-trap">The ERR trap</h2>
<p>An ERR trap turns a silent stop into a message.</p>
<pre><code class="language-bash">trap &#39;log &quot;failed with exit code $?&quot;&#39; ERR
</code></pre>
<p>Inside the trap, <code>$?</code> is the exit code of the command that failed. Bash also has <code>$LINENO</code> and <code>$BASH_COMMAND</code> for the line and the command, which make the message even more useful in big scripts. The trap runs in the same places where <code>set -e</code> stops, so not inside <code>if</code> tests or after <code>||</code>.</p>
<h2 id="s-pitfalls-of-strict-mode">Pitfalls of strict mode</h2>
<p><code>set -euo pipefail</code> catches many bugs, but it has a few surprises.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Problem</th>
<th>Write instead</th>
</tr>
</thead>
<tbody><tr>
<td><code>(( count++ ))</code></td>
<td>When count is 0, the expression is worth 0, so <code>(( ))</code> returns 1 and the script stops</td>
<td><code>count=$((count + 1))</code> or <code>(( ++count ))</code></td>
</tr>
<tr>
<td><code>n=$(grep -c ERROR log)</code></td>
<td>grep finds nothing, exits 1, and the script stops</td>
<td><code>n=$(grep -c ERROR log || true)</code></td>
</tr>
<tr>
<td><code>grep x f | wc -l</code></td>
<td>With pipefail, a grep that finds nothing fails the pipeline</td>
<td><code>grep -c x f || true</code></td>
</tr>
<tr>
<td><code>[[ -f $f ]] &amp;&amp; echo found</code> as the last line</td>
<td>When the test is false, the script exits with 1</td>
<td><code>if [[ -f $f ]]; then echo found; fi</code></td>
</tr>
<tr>
<td><code>local x=$(cmd)</code></td>
<td><code>local</code> succeeds, so a failing <code>cmd</code> goes unnoticed</td>
<td><code>local x; x=$(cmd)</code></td>
</tr>
<tr>
<td><code>echo &quot;$UNSET_VAR&quot;</code></td>
<td>Stops with unbound variable</td>
<td><code>&quot;\${UNSET_VAR:-}&quot;</code> for optional ones</td>
</tr>
</tbody></table></div>
<h2 id="s-messages-and-results">Messages and results</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Goes to</th>
<th>What</th>
<th>How</th>
</tr>
</thead>
<tbody><tr>
<td>stdout</td>
<td>Results that other programs read: a list, a CSV, a plan</td>
<td><code>echo</code></td>
</tr>
<tr>
<td>stderr</td>
<td>Messages for people: progress, warnings, errors, usage</td>
<td><code>echo ... &gt;&amp;2</code>, a <code>log</code> function</td>
</tr>
</tbody></table></div>
<p>Then <code>rotate-logs.sh -n /srv/gantry/logs &gt; plan.txt</code> puts only the plan in the file, and the count still shows on the screen. A <code>-v</code> flag that makes the messages more detailed is a common next step.</p>
<h2 id="s-safe-to-run-twice">Safe to run twice</h2>
<p>A script is <strong>idempotent</strong> when running it again after it worked does no harm and changes nothing more. Cron jobs run twice by mistake, and people run scripts again when they are not sure whether it worked.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Instead of</th>
<th>Write</th>
</tr>
</thead>
<tbody><tr>
<td><code>mkdir /srv/x</code></td>
<td><code>mkdir -p /srv/x</code></td>
</tr>
<tr>
<td><code>gzip &quot;$f&quot;</code> without a check</td>
<td>Skip <code>$f</code> when <code>$f.gz</code> already exists</td>
</tr>
<tr>
<td><code>echo &quot;line&quot; &gt;&gt; config</code></td>
<td><code>grep -qxF &quot;line&quot; config || echo &quot;line&quot; &gt;&gt; config</code></td>
</tr>
<tr>
<td><code>ln -s target name</code></td>
<td><code>ln -sfn target name</code></td>
</tr>
<tr>
<td>A loop that fails on an empty list</td>
<td><code>(( \${#list[@]} )) || { log &quot;nothing to do&quot;; exit 0; }</code></td>
</tr>
</tbody></table></div>
<h2 id="s-linting">Linting</h2>
<p><code>shellcheck rotate-logs.sh</code> reads the finished script and points at what is still fragile. Aim for no findings at all, so a new finding stands out the day it appears. Disable a check only with a comment that says why: <code># shellcheck disable=SC2034  # read by the caller</code>.</p>
`,module:"05-scripting",rabbits:[{id:"l07-steam",title:"An empty variable and a slash",story:'In January 2015 a Steam for Linux user moved his Steam folder. The launcher script then ran rm -rf "$STEAMROOT/"* with an empty variable, which means /*, and deleted every file his account could reach, a mounted backup drive included. Writing ${STEAMROOT:?} would have stopped it.',clue:"Ask `rm` to delete everything inside a folder whose name is in a variable. Nothing here is real.",when:'tried(/\\brm\\s+-\\w*\\s+"?\\$\\{?\\w+\\}?"?\\/"?\\*/)',link:["The bug report","https://github.com/valvesoftware/steam-for-linux/issues/3671"],clueHtml:"Ask <code>rm</code> to delete everything inside a folder whose name is in a variable. Nothing here is real."},{id:"l07-faq105",title:"Page 105 of the Bash FAQ",story:"set -e has so many exceptions that the Bash FAQ on the wiki of Greg Wooledge gives it a page of its own, number 105, full of surprises like (( n++ )) stopping a script when n is 0. Its advice is blunt: understand every rule, or check the errors yourself.",clue:"Ask bash for help about its `set` builtin.",when:"tried(/^help\\s+set\\b/)",link:["Why doesn't set -e do what I expected?","https://mywiki.wooledge.org/BashFAQ/105"],clueHtml:"Ask bash for help about its <code>set</code> builtin."},{id:"l07-getopt",title:"getopts, or getopt?",story:"There are two. getopts is built into every POSIX shell and knows only short options. getopt is a separate program. The old one broke arguments with spaces apart, so util-linux wrote a new one that also reads long options like --dry-run. getopt -T exits with 4 when you have the new one.",clue:"Try the program `getopt`, without the s.",when:"tried(/(^|[;|&]\\s*)getopt\\s/)",link:["The manual of getopt","https://man7.org/linux/man-pages/man1/getopt.1.html"],clueHtml:"Try the program <code>getopt</code>, without the s."}]},{schema_version:1,id:"08-case-brute-force",title:"Case file: the brute-force report",summary:"The SOC wants a script for the morning shift. Build a tool that reads auth.log, counts failed logins per address, catches the one that got in, writes a CSV and tells cron with its exit code. Then use it on last night's log.",track:"core",difficulty:"advanced",estimated_minutes:50,tags:["bash","scripting","log-analysis","brute force","associative arrays","csv","capstone"],objectives:["Turn a manual log search into a reusable tool","Count events per address with an associative array","Link a successful login to earlier failures","Write a CSV report and a summary for people","Signal the result with an exit code","Report the incident from the evidence"],standards:{mitre_attack:["T1110.001","T1078","T1059.004"],nist:["SP 800-61r3","SP 800-92","NICE K0068"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","report","editor","files","guide"],open:["terminal"],banner:!1,world:{missing:["shellcheck"]},notify:{title:"Ticket 2311: a script for the morning shift",body:"From Priya: we grep auth.log by hand after every SSH alert. Can you build us a script? The details are in ticket-2311.txt in your home.",icon:"report"},files:[{path:"/home/learner/ticket-2311.txt",mode:"644",content:`Ticket 2311
From: Priya, SOC
To:   you

Every SSH alert ends with somebody grepping auth.log by hand at three in the morning.
Please write us a script, ~/scripts/bf-report.sh, for the morning shift:

- reads an auth log: /var/log/auth.log, unless we name another file
- counts the failed passwords of every address
- flags addresses with at least -t FAILURES failures (default 5)
- notes when an address logged in after it had failed, with the user and the time
- writes a CSV with -o FILE (default bf-report.csv), with exactly these columns,
  the most failures first:
    ip,failures,flagged,login_user,login_time
- prints a short summary, and a BREACH line for every flagged address that got in
- exit code 0 when nothing is flagged, 1 when something needs attention, 2 for wrong use
- shellcheck finds nothing

Then run it on last night's log and fill in the incident report.
`,age:.05},{path:"/home/learner/scripts",dir:!0,mode:"755",age:30},{path:"/var/log/auth.log",owner:"syslog",group:"adm",mode:"640",content:`Nov 18 00:17:01 files01 CRON[4101]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Nov 18 00:17:01 files01 CRON[4101]: pam_unix(cron:session): session closed for user root
Nov 18 01:02:11 files01 sshd[4105]: Failed password for root from 203.0.113.45 port 44905 ssh2
Nov 18 01:02:32 files01 sshd[4109]: Failed password for root from 203.0.113.45 port 39096 ssh2
Nov 18 01:02:42 files01 sshd[4112]: Invalid user admin from 203.0.113.45 port 37252
Nov 18 01:02:42 files01 sshd[4112]: Failed password for invalid user admin from 203.0.113.45 port 37252 ssh2
Nov 18 01:02:58 files01 sshd[4117]: Failed password for root from 203.0.113.45 port 45898 ssh2
Nov 18 01:03:07 files01 sshd[4126]: Invalid user oracle from 203.0.113.45 port 48739
Nov 18 01:03:07 files01 sshd[4126]: Failed password for invalid user oracle from 203.0.113.45 port 48739 ssh2
Nov 18 01:03:30 files01 sshd[4134]: Failed password for root from 203.0.113.45 port 48987 ssh2
Nov 18 01:03:57 files01 sshd[4139]: Invalid user ubuntu from 203.0.113.45 port 59982
Nov 18 01:03:57 files01 sshd[4139]: Failed password for invalid user ubuntu from 203.0.113.45 port 59982 ssh2
Nov 18 01:04:18 files01 sshd[4142]: Failed password for root from 203.0.113.45 port 48663 ssh2
Nov 18 01:04:34 files01 sshd[4144]: Invalid user test from 203.0.113.45 port 55743
Nov 18 01:04:34 files01 sshd[4144]: Failed password for invalid user test from 203.0.113.45 port 55743 ssh2
Nov 18 01:04:51 files01 sshd[4152]: Failed password for root from 203.0.113.45 port 48310 ssh2
Nov 18 01:05:12 files01 sshd[4155]: Invalid user postgres from 203.0.113.45 port 54491
Nov 18 01:05:12 files01 sshd[4155]: Failed password for invalid user postgres from 203.0.113.45 port 54491 ssh2
Nov 18 01:05:29 files01 sshd[4158]: Failed password for root from 203.0.113.45 port 59448 ssh2
Nov 18 01:05:40 files01 sshd[4166]: Invalid user admin from 203.0.113.45 port 53089
Nov 18 01:05:40 files01 sshd[4166]: Failed password for invalid user admin from 203.0.113.45 port 53089 ssh2
Nov 18 01:06:01 files01 sshd[4169]: Failed password for root from 203.0.113.45 port 54422 ssh2
Nov 18 01:06:11 files01 sshd[4176]: Invalid user git from 203.0.113.45 port 40449
Nov 18 01:06:11 files01 sshd[4176]: Failed password for invalid user git from 203.0.113.45 port 40449 ssh2
Nov 18 01:06:22 files01 sshd[4185]: Failed password for root from 203.0.113.45 port 54058 ssh2
Nov 18 01:06:47 files01 sshd[4185]: Connection closed by authenticating user root 203.0.113.45 port 39581 [preauth]
Nov 18 03:14:05 files01 sshd[4189]: Invalid user admin from 198.51.100.23 port 52648
Nov 18 03:14:05 files01 sshd[4189]: Failed password for invalid user admin from 198.51.100.23 port 52648 ssh2
Nov 18 03:14:27 files01 sshd[4191]: Invalid user test from 198.51.100.23 port 48780
Nov 18 03:14:27 files01 sshd[4191]: Failed password for invalid user test from 198.51.100.23 port 48780 ssh2
Nov 18 03:14:53 files01 sshd[4195]: Invalid user support from 198.51.100.23 port 60958
Nov 18 03:14:53 files01 sshd[4195]: Failed password for invalid user support from 198.51.100.23 port 60958 ssh2
Nov 18 03:15:31 files01 sshd[4204]: Failed password for marcus from 198.51.100.23 port 56653 ssh2
Nov 18 03:15:46 files01 sshd[4210]: Failed password for marcus from 198.51.100.23 port 51030 ssh2
Nov 18 03:15:59 files01 sshd[4218]: Failed password for marcus from 198.51.100.23 port 37190 ssh2
Nov 18 03:16:09 files01 sshd[4221]: Failed password for marcus from 198.51.100.23 port 50194 ssh2
Nov 18 03:16:22 files01 sshd[4228]: Failed password for marcus from 198.51.100.23 port 53867 ssh2
Nov 18 03:16:37 files01 sshd[4233]: Failed password for marcus from 198.51.100.23 port 42886 ssh2
Nov 18 03:16:47 files01 sshd[4240]: Failed password for marcus from 198.51.100.23 port 50093 ssh2
Nov 18 03:16:59 files01 sshd[4243]: Failed password for marcus from 198.51.100.23 port 59248 ssh2
Nov 18 03:17:10 files01 sshd[4250]: Failed password for marcus from 198.51.100.23 port 40759 ssh2
Nov 18 03:17:42 files01 sshd[4256]: Accepted password for marcus from 198.51.100.23 port 44015 ssh2
Nov 18 03:17:42 files01 sshd[4256]: pam_unix(sshd:session): session opened for user marcus(uid=1003) by (uid=0)
Nov 18 05:40:03 files01 sshd[4261]: Invalid user pi from 192.0.2.10 port 41511
Nov 18 05:40:03 files01 sshd[4261]: Failed password for invalid user pi from 192.0.2.10 port 41511 ssh2
Nov 18 05:40:34 files01 sshd[4269]: Invalid user pi from 192.0.2.10 port 41116
Nov 18 05:40:34 files01 sshd[4269]: Failed password for invalid user pi from 192.0.2.10 port 41116 ssh2
Nov 18 05:41:16 files01 sshd[4275]: Invalid user git from 192.0.2.10 port 60106
Nov 18 05:41:16 files01 sshd[4275]: Failed password for invalid user git from 192.0.2.10 port 60106 ssh2
Nov 18 05:41:59 files01 sshd[4279]: Invalid user pi from 192.0.2.10 port 54311
Nov 18 05:41:59 files01 sshd[4279]: Failed password for invalid user pi from 192.0.2.10 port 54311 ssh2
Nov 18 05:42:41 files01 sshd[4282]: Invalid user ftpuser from 192.0.2.10 port 38213
Nov 18 05:42:41 files01 sshd[4282]: Failed password for invalid user ftpuser from 192.0.2.10 port 38213 ssh2
Nov 18 05:43:11 files01 sshd[4287]: Invalid user pi from 192.0.2.10 port 57883
Nov 18 05:43:11 files01 sshd[4287]: Failed password for invalid user pi from 192.0.2.10 port 57883 ssh2
Nov 18 06:10:20 files01 sshd[4293]: Failed password for root from 203.0.113.200 port 36584 ssh2
Nov 18 06:11:00 files01 sshd[4301]: Failed password for root from 203.0.113.200 port 43968 ssh2
Nov 18 06:11:45 files01 sshd[4309]: Failed password for root from 203.0.113.200 port 40360 ssh2
Nov 18 06:12:29 files01 sshd[4317]: Failed password for root from 203.0.113.200 port 51249 ssh2
Nov 18 07:30:12 files01 sshd[4325]: Accepted publickey for priya from 10.20.4.52 port 46463 ssh2: ED25519 SHA256:9fV2mQ0s1Hk7tWcXbR4uYpLzNaE8dJgT3oKiMwSvCqA
Nov 18 07:30:12 files01 sshd[4325]: pam_unix(sshd:session): session opened for user priya(uid=1002) by (uid=0)
Nov 18 08:01:40 files01 sshd[4328]: Failed password for marcus from 10.20.4.66 port 52052 ssh2
Nov 18 08:01:52 files01 sshd[4331]: Failed password for marcus from 10.20.4.66 port 42229 ssh2
Nov 18 08:02:11 files01 sshd[4334]: Accepted password for marcus from 10.20.4.66 port 33883 ssh2
Nov 18 08:02:11 files01 sshd[4334]: pam_unix(sshd:session): session opened for user marcus(uid=1003) by (uid=0)
Nov 18 08:45:30 files01 sshd[4337]: Accepted publickey for ops from 10.20.4.71 port 54500 ssh2: ED25519 SHA256:Qm4XcA7TbL0pZr2NyVw8KsHd1EfJu5GiOo3aWl6tYnM
Nov 18 08:45:30 files01 sshd[4337]: pam_unix(sshd:session): session opened for user ops(uid=1001) by (uid=0)
Nov 18 09:00:01 files01 CRON[4340]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
`,age:.01}]},report:{title:"Incident report, ticket 2311",intro:"Answer from your script's report on last night's auth.log. Times are in UTC.",fields:[{label:"Address that got in",accept:["198.51.100.23"],wrong:"Look for the BREACH line: a flagged address that has a login_user in the CSV."},{label:"Account it logged in with",accept:["marcus"],wrong:"The login_user column of that address."},{label:"Failed passwords from that address",accept:["12"],wrong:"The failures column of the same row."},{label:"Time of the successful login",help:"Hours, minutes and seconds.",accept:["03:17:42","/^(nov 18 )?0?3:17(:42)?$/"],wrong:"The login_time column, or grep Accepted in the log."},{label:"Addresses that reached 5 failures",accept:["3","three"],wrong:"Count the rows with yes in the flagged column."},{label:"10.20.4.66 also failed and then logged in as marcus. What is it?",options:["An internal address with two typos, below the threshold","A second attacker who got in","A documentation address on the internet","The address of the SOC"],accept:["An internal address with two typos, below the threshold"],wrong:"Look at its row: 10.20 is the company network, and two failures are a typo."},{label:"What exit code 1 tells the morning shift",options:["At least one address reached the threshold and needs a look","The script crashed","The log could not be read","Nothing happened last night"],accept:["At least one address reached the threshold and needs a look"],wrong:"Read the exit codes in the ticket."},{label:"The next step",options:["Lock marcus, block 198.51.100.23 and check what the session did","Delete auth.log so it does not happen again","Raise the threshold to 20 so nothing is flagged","Nothing, the script found it"],accept:["Lock marcus, block 198.51.100.23 and check what the session did"],wrong:"Someone has the password of marcus. Close the door first, then find out what they did."}],success:"Your script turned a night of grepping into one command with a clear answer. The morning shift can run it again tomorrow, and cron can react to its exit code.",flag:"SHELLSCHOOL{bf_report_breach_found}"},checks:[{id:"ev",title:"Read `ticket-2311.txt`. Then copy `/var/log/auth.log` into a folder `~/case` and take its SHA-256 checksum",detail:"From now on, work on the copy.",type:"simulated_state",condition:"read(/home/learner/ticket-2311.txt) && same(/home/learner/case/auth.log, /var/log/auth.log) && ran(sha256sum)",see:{t:"A plan",id:"s-a-plan"},near:[{k:"if",cond:"exists(/home/learner/case/auth.log) && !read(/home/learner/ticket-2311.txt)",html:"Read the ticket too: <code>cat ticket-2311.txt</code>."},{k:"if",cond:"exists(/home/learner/case/auth.log)",html:"The copy is there. Now <code>sha256sum ~/case/auth.log</code>."},{k:"cmd",re:"^mv\\s",fl:"",html:"Moving the log takes it away from the system. Copy it with <code>cp</code>."}],hints:["<code>cat ticket-2311.txt</code> shows the requirements. Then make the folder.","<code>mkdir ~/case</code>, then copy the log into it. Your account is in the group adm, so it may read auth.log.","<code>cat ticket-2311.txt</code>, <code>mkdir ~/case</code>, <code>cp /var/log/auth.log ~/case/</code>, <code>sha256sum ~/case/auth.log</code>."],learnHtml:"Read the ticket first, so you know what the tool must do. Then copy the log and take its checksum. The script will be tested on the copy, and the checksum proves later that the evidence did not change.",answer:{cmds:["cat ticket-2311.txt","mkdir ~/case","cp /var/log/auth.log ~/case/","sha256sum ~/case/auth.log"]},titleHtml:"Read <code>ticket-2311.txt</code>. Then copy <code>/var/log/auth.log</code> into a folder <code>~/case</code> and take its SHA-256 checksum",detailHtml:"From now on, work on the copy."},{id:"fails",title:"How many lines of the log report a failed password?",type:"answer_submitted",prompt:"Lines",accept:["40","forty"],see:{t:"Brute force in auth.log",id:"s-brute-force-in-auth-log"},near:[{k:"ans",v:"68",html:"That is the whole log. Count only the lines with Failed password."},{k:"ans",v:"61",html:"That count includes the Invalid user lines. Every guess has exactly one Failed password line."}],hints:["grep can count the lines that match instead of printing them.","<code>grep -c &#39;Failed password&#39;</code> on the log or your copy.","<code>grep -c &#39;Failed password&#39; ~/case/auth.log</code> prints <strong>40</strong>."],learnHtml:"Before you write a parser, look at the lines by hand. Every wrong password writes one line with Failed password. Invalid user lines come in addition, so they are not counted.",answer:{v:"40"},titleHtml:"How many lines of the log report a failed password?"},{id:"skel",title:"Start `~/scripts/bf-report.sh`: strict mode, `usage`, `log`, `die`, getopts for `-t FAILURES` and `-o CSV`, and checks on the input",detail:"Prove it with `scripts/bf-report.sh -x`, which shows the usage, and `scripts/bf-report.sh -t many`, which complains about the number.",type:"simulated_state",condition:"has(/home/learner/scripts/bf-report.sh, /getopts/) && has(/home/learner/scripts/bf-report.sh, /set -[a-z]*e[a-z]*u|set -[a-z]*u[a-z]*e/) && said(/bf-report\\.sh\\s(.*\\s)?-t\\s*\\S*[^\\d\\s]/, /number/i) && said(/bf-report\\.sh\\s/, /^Usage/m)",see:{t:"A plan",id:"s-a-plan"},near:[{k:"cmd",re:"bf-report\\.sh",fl:"",html:"If it says Permission denied, run <code>chmod +x scripts/bf-report.sh</code> first."},{k:"if",cond:`has(/home/learner/scripts/bf-report.sh, /getopts\\s+["']?:?t:?o:?["']?\\s/) && !has(/home/learner/scripts/bf-report.sh, /getopts\\s+["']?:?t:o:["']?\\s/)`,html:"Both options take a value, so both letters need a colon: <code>&quot;:t:o:&quot;</code>."},{k:"if",cond:"has(/home/learner/scripts/bf-report.sh, /getopts/) && !has(/home/learner/scripts/bf-report.sh, /=~/)",html:"Check <code>-t</code> with a pattern: <code>[[ $threshold =~ ^[0-9]+$ ]] || die &quot;FAILURES must be a whole number&quot;</code>."}],hints:["Copy the frame of <code>rotate-logs.sh</code> from the last lab: usage, log, die, getopts, checks. Here the options are <code>-t:</code> and <code>-o:</code>, and the log is an optional argument.","<code>logfile=${1:-/var/log/auth.log}</code> gives the default. <code>[[ $threshold =~ ^[0-9]+$ ]] || die &quot;...&quot;</code> checks the number.","Write the version below, make it runnable, then try <code>scripts/bf-report.sh -x</code> and <code>scripts/bf-report.sh -t many</code>."],learnHtml:"Every tool starts with the same frame: strict mode, a <code>usage</code> for wrong use, <code>log</code> and <code>die</code> for messages, getopts for the options, and checks on the input. The real work comes last, so it can rely on clean input.",answer:{cmds:["cat > scripts/bf-report.sh <<'EOF'","#!/bin/bash","# bf-report.sh: find SSH password guessing in an auth log","# Exit codes: 0 nothing above the threshold, 1 needs attention, 2 wrong use","set -euo pipefail","usage() {",'  echo "Usage: bf-report.sh [-t FAILURES] [-o CSV] [LOG]" >&2','  echo "  -t FAILURES  flag addresses with at least this many failures (default 5)" >&2','  echo "  -o CSV       write the report here (default bf-report.csv)" >&2',"  exit 2","}","log() {",'  echo "bf-report: $*" >&2',"}","die() {",'  log "ERROR: $*"',"  exit 2","}","threshold=5","out=bf-report.csv","OPTIND=1",'while getopts ":t:o:" opt; do',"  case $opt in","    t) threshold=$OPTARG ;;","    o) out=$OPTARG ;;",'    :) log "option -$OPTARG needs a value"; usage ;;','    \\?) log "unknown option -$OPTARG"; usage ;;',"  esac","done",'shift "$((OPTIND - 1))"',"(( $# <= 1 )) || usage","logfile=${1:-/var/log/auth.log}",`[[ $threshold =~ ^[0-9]+$ ]] || die "FAILURES must be a whole number, not '$threshold'"`,'[[ -r $logfile ]] || die "cannot read $logfile"','log "reading $logfile, threshold $threshold, report to $out"',"EOF","chmod +x scripts/bf-report.sh","scripts/bf-report.sh -x","scripts/bf-report.sh -t many"]},titleHtml:"Start <code>~/scripts/bf-report.sh</code>: strict mode, <code>usage</code>, <code>log</code>, <code>die</code>, getopts for <code>-t FAILURES</code> and <code>-o CSV</code>, and checks on the input",detailHtml:"Prove it with <code>scripts/bf-report.sh -x</code>, which shows the usage, and <code>scripts/bf-report.sh -t many</code>, which complains about the number."},{id:"count",title:"Count the failed passwords per address with an associative array, and print one line per address, the most failures first",detail:"Run it on your copy: `scripts/bf-report.sh case/auth.log`.",type:"simulated_state",condition:"has(/home/learner/scripts/bf-report.sh, /declare\\s+-\\w*A/) && said(/bf-report\\.sh/, /203\\.0\\.113\\.45[ ,:\\t]+16\\b[\\s\\S]*198\\.51\\.100\\.23[ ,:\\t]+12\\b/)",see:{t:"Counting with an associative array",id:"s-counting-with-an-associative-array"},near:[{k:"if",cond:`has(/home/learner/scripts/bf-report.sh, /=~\\s*["']/)`,html:"Write the pattern into a variable and use <code>=~ $fail_re</code> without quotes. Quoted, bash compares plain text."},{k:"if",cond:"has(/home/learner/scripts/bf-report.sh, /\\(\\(\\s*fails\\[[^\\]]*\\]\\+\\+/)",html:"<code>(( fails[$ip]++ ))</code> is worth 0 the first time, and <code>set -e</code> stops the script. Use an assignment."},{k:"if",cond:"has(/home/learner/scripts/bf-report.sh, /declare -a\\b/)",html:"<code>-a</code> makes an indexed array with numbers as keys. For addresses as keys you need <code>-A</code>."},{k:"cmd",re:"bf-report\\.sh\\s*$",fl:"",html:"Without an argument, the script reads /var/log/auth.log. Test it on your copy: <code>scripts/bf-report.sh case/auth.log</code>."}],hints:["Match each line against <code>fail_re=&#39;Failed password for (invalid user )?([^ ]+) from ([0-9.]+) port&#39;</code>. The address is <code>${BASH_REMATCH[3]}</code>.","Count with <code>fails[&quot;$ip&quot;]=$(( ${fails[$ip]:-0} + 1 ))</code>, then print with <code>for ip in &quot;${!fails[@]}&quot;; do echo &quot;$ip ${fails[$ip]}&quot;; done | sort -k2,2nr</code>.","Write the version below and run <code>scripts/bf-report.sh case/auth.log</code>. 203.0.113.45 comes first with 16."],learnHtml:"<code>declare -A fails</code> makes an array with text keys. Each Failed password line adds one to the key of its address. At the end, one line per key goes through <code>sort</code> with the counts as numbers, highest first.",answer:{cmds:["cat > scripts/bf-report.sh <<'EOF'","#!/bin/bash","# bf-report.sh: find SSH password guessing in an auth log","# Exit codes: 0 nothing above the threshold, 1 needs attention, 2 wrong use","set -euo pipefail","usage() {",'  echo "Usage: bf-report.sh [-t FAILURES] [-o CSV] [LOG]" >&2','  echo "  -t FAILURES  flag addresses with at least this many failures (default 5)" >&2','  echo "  -o CSV       write the report here (default bf-report.csv)" >&2',"  exit 2","}","log() {",'  echo "bf-report: $*" >&2',"}","die() {",'  log "ERROR: $*"',"  exit 2","}","threshold=5","out=bf-report.csv","OPTIND=1",'while getopts ":t:o:" opt; do',"  case $opt in","    t) threshold=$OPTARG ;;","    o) out=$OPTARG ;;",'    :) log "option -$OPTARG needs a value"; usage ;;','    \\?) log "unknown option -$OPTARG"; usage ;;',"  esac","done",'shift "$((OPTIND - 1))"',"(( $# <= 1 )) || usage","logfile=${1:-/var/log/auth.log}",`[[ $threshold =~ ^[0-9]+$ ]] || die "FAILURES must be a whole number, not '$threshold'"`,'[[ -r $logfile ]] || die "cannot read $logfile"',"declare -A fails=()","fail_re='Failed password for (invalid user )?([^ ]+) from ([0-9.]+) port'",'mapfile -t lines < "$logfile"','for line in "${lines[@]}"; do',"  if [[ $line =~ $fail_re ]]; then","    ip=${BASH_REMATCH[3]}",'    fails["$ip"]=$(( ${fails[$ip]:-0} + 1 ))',"  fi","done",'for ip in "${!fails[@]}"; do','  echo "$ip ${fails[$ip]}"',"done | sort -k2,2nr","EOF","scripts/bf-report.sh case/auth.log"]},titleHtml:"Count the failed passwords per address with an associative array, and print one line per address, the most failures first",detailHtml:"Run it on your copy: <code>scripts/bf-report.sh case/auth.log</code>."},{id:"top",title:"Which address tried most often?",type:"answer_submitted",prompt:"Address",accept:["203.0.113.45"],see:{t:"Counting with an associative array",id:"s-counting-with-an-associative-array"},near:[{k:"ans",v:"198.51.100.23",html:"That one is second with 12, but watch it. Look at the first line."},{k:"ans",v:"16",html:"That is the number. The task asks for the address."}],hints:["Run <code>scripts/bf-report.sh case/auth.log</code> and read the first line.","It is an address from 203.0.113.0/24, a range for documentation.","<strong>203.0.113.45</strong>, with 16 failures."],learnHtml:"Your script now answers in one line what took a long pipe before. The first line of its output is the address with the most failed passwords.",answer:{v:"203.0.113.45"},titleHtml:"Which address tried most often?"},{id:"login",title:"Remember the first successful login of every address that failed before: the user and the time",detail:"Accepted password and Accepted publickey both count. Print them on each line.",type:"simulated_state",condition:"has(/home/learner/scripts/bf-report.sh, /Accepted/) && said(/bf-report\\.sh/, /198\\.51\\.100\\.23[^\\n]*marcus[^\\n]*03:17:42/)",see:{t:"Linking a success to the failures",id:"s-linking-a-success-to-the-failures"},near:[{k:"if",cond:"has(/home/learner/scripts/bf-report.sh, /Accepted password for/)",html:"<code>Accepted password</code> misses logins with keys. <code>Accepted [a-z]+</code> catches both."},{k:"if",cond:"has(/home/learner/scripts/bf-report.sh, /Accepted/)",html:"Print the user and the time with each address, then run it on <code>case/auth.log</code>."}],hints:["Add <code>ok_re=&#39;Accepted [a-z]+ for ([^ ]+) from ([0-9.]+) port&#39;</code> and an <code>elif</code> branch for it in the loop.","Store only when the address has failures and no login yet: <code>[[ -n ${fails[$ip]:-} &amp;&amp; -z ${user[$ip]:-} ]]</code>. The time is <code>${line:0:15}</code>.","Write the version below and run <code>scripts/bf-report.sh case/auth.log</code>. The line of 198.51.100.23 now ends with marcus Nov 18 03:17:42."],learnHtml:"The incident is the login that worked after the failures. A second pattern matches Accepted lines, and two more arrays keep the user and the time of the first success of every address that failed before.",answer:{cmds:["cat > scripts/bf-report.sh <<'EOF'","#!/bin/bash","# bf-report.sh: find SSH password guessing in an auth log","# Exit codes: 0 nothing above the threshold, 1 needs attention, 2 wrong use","set -euo pipefail","usage() {",'  echo "Usage: bf-report.sh [-t FAILURES] [-o CSV] [LOG]" >&2','  echo "  -t FAILURES  flag addresses with at least this many failures (default 5)" >&2','  echo "  -o CSV       write the report here (default bf-report.csv)" >&2',"  exit 2","}","log() {",'  echo "bf-report: $*" >&2',"}","die() {",'  log "ERROR: $*"',"  exit 2","}","threshold=5","out=bf-report.csv","OPTIND=1",'while getopts ":t:o:" opt; do',"  case $opt in","    t) threshold=$OPTARG ;;","    o) out=$OPTARG ;;",'    :) log "option -$OPTARG needs a value"; usage ;;','    \\?) log "unknown option -$OPTARG"; usage ;;',"  esac","done",'shift "$((OPTIND - 1))"',"(( $# <= 1 )) || usage","logfile=${1:-/var/log/auth.log}",`[[ $threshold =~ ^[0-9]+$ ]] || die "FAILURES must be a whole number, not '$threshold'"`,'[[ -r $logfile ]] || die "cannot read $logfile"',"declare -A fails=() user=() when=()","fail_re='Failed password for (invalid user )?([^ ]+) from ([0-9.]+) port'","ok_re='Accepted [a-z]+ for ([^ ]+) from ([0-9.]+) port'",'mapfile -t lines < "$logfile"','for line in "${lines[@]}"; do',"  if [[ $line =~ $fail_re ]]; then","    ip=${BASH_REMATCH[3]}",'    fails["$ip"]=$(( ${fails[$ip]:-0} + 1 ))',"  elif [[ $line =~ $ok_re ]]; then","    ip=${BASH_REMATCH[2]}","    if [[ -n ${fails[$ip]:-} && -z ${user[$ip]:-} ]]; then",'      user["$ip"]=${BASH_REMATCH[1]}','      when["$ip"]=${line:0:15}',"    fi","  fi","done",'for ip in "${!fails[@]}"; do','  echo "$ip ${fails[$ip]} ${user[$ip]:-} ${when[$ip]:-}"',"done | sort -k2,2nr","EOF","scripts/bf-report.sh case/auth.log"]},titleHtml:"Remember the first successful login of every address that failed before: the user and the time",detailHtml:"Accepted password and Accepted publickey both count. Print them on each line."},{id:"csv",title:"Write the CSV that the ticket asks for, and print a summary with a BREACH line",detail:"`scripts/bf-report.sh -o case/report.csv case/auth.log`",type:"simulated_state",condition:"has(/home/learner/case/report.csv, /^ip,failures,flagged,login_user,login_time\\n203\\.0\\.113\\.45,16,yes,,\\n198\\.51\\.100\\.23,12,yes,marcus,Nov 18 03:17:42\\n192\\.0\\.2\\.10,6,yes,,\\n203\\.0\\.113\\.200,4,no,,\\n10\\.20\\.4\\.66,2,no,marcus,Nov 18 08:02:11\\n?$/) && said(/bf-report\\.sh/, /BREACH[^\\n]*198\\.51\\.100\\.23/)",see:{t:"Writing the CSV",id:"s-writing-the-csv"},near:[{k:"if",cond:"has(/home/learner/case/report.csv, /, /)",html:"Leave out the spaces after the commas. <code>sort -t,</code> and <code>cut -d,</code> would count them as part of the value."},{k:"if",cond:"has(/home/learner/case/report.csv, /^(?!ip,failures)/)",html:"The first line must be the header: <code>ip,failures,flagged,login_user,login_time</code>."},{k:"if",cond:"has(/home/learner/case/report.csv, /^ip,failures/) && !has(/home/learner/case/report.csv, /^ip[^\\n]*\\n203\\.0\\.113\\.45/)",html:"The rows must be sorted by failures, highest first: <code>sort -t, -k2,2nr</code> on the loop only, not on the header."},{k:"if",cond:"exists(/home/learner/case/report.csv)",html:"Compare each row with the ticket, then look for the BREACH line in the output."}],hints:["Inside <code>{ ... } &gt; &quot;$out&quot;</code>: first the header line, then the loop piped into <code>sort -t, -k2,2nr</code>. flagged is yes when the count is at least the threshold.","After the file, count the flagged addresses and print <code>BREACH: ...</code> for each one that has a login. End with a line like <code>3 of 5 addresses reached 5 failures</code>.","Write the version below, then <code>scripts/bf-report.sh -o case/report.csv case/auth.log</code> and <code>cat case/report.csv</code>."],learnHtml:"The CSV is for programs and spreadsheets, so its columns are exactly the ones in the ticket and nothing else goes in. The summary and the BREACH line are for people and go to the screen. Braces around the header and the sorted loop give one redirect for both.",answer:{cmds:["cat > scripts/bf-report.sh <<'EOF'","#!/bin/bash","# bf-report.sh: find SSH password guessing in an auth log","# Exit codes: 0 nothing above the threshold, 1 needs attention, 2 wrong use","set -euo pipefail","usage() {",'  echo "Usage: bf-report.sh [-t FAILURES] [-o CSV] [LOG]" >&2','  echo "  -t FAILURES  flag addresses with at least this many failures (default 5)" >&2','  echo "  -o CSV       write the report here (default bf-report.csv)" >&2',"  exit 2","}","log() {",'  echo "bf-report: $*" >&2',"}","die() {",'  log "ERROR: $*"',"  exit 2","}","threshold=5","out=bf-report.csv","OPTIND=1",'while getopts ":t:o:" opt; do',"  case $opt in","    t) threshold=$OPTARG ;;","    o) out=$OPTARG ;;",'    :) log "option -$OPTARG needs a value"; usage ;;','    \\?) log "unknown option -$OPTARG"; usage ;;',"  esac","done",'shift "$((OPTIND - 1))"',"(( $# <= 1 )) || usage","logfile=${1:-/var/log/auth.log}",`[[ $threshold =~ ^[0-9]+$ ]] || die "FAILURES must be a whole number, not '$threshold'"`,'[[ -r $logfile ]] || die "cannot read $logfile"',"declare -A fails=() user=() when=()","fail_re='Failed password for (invalid user )?([^ ]+) from ([0-9.]+) port'","ok_re='Accepted [a-z]+ for ([^ ]+) from ([0-9.]+) port'",'mapfile -t lines < "$logfile"','for line in "${lines[@]}"; do',"  if [[ $line =~ $fail_re ]]; then","    ip=${BASH_REMATCH[3]}",'    fails["$ip"]=$(( ${fails[$ip]:-0} + 1 ))',"  elif [[ $line =~ $ok_re ]]; then","    ip=${BASH_REMATCH[2]}","    if [[ -n ${fails[$ip]:-} && -z ${user[$ip]:-} ]]; then",'      user["$ip"]=${BASH_REMATCH[1]}','      when["$ip"]=${line:0:15}',"    fi","  fi","done","{",'  echo "ip,failures,flagged,login_user,login_time"','  for ip in "${!fails[@]}"; do',"    flag=no","    if (( ${fails[$ip]} >= threshold )); then flag=yes; fi",'    echo "$ip,${fails[$ip]},$flag,${user[$ip]:-},${when[$ip]:-}"',"  done | sort -t, -k2,2nr",'} > "$out"',"flagged=0",'for ip in "${!fails[@]}"; do',"  if (( ${fails[$ip]} >= threshold )); then","    flagged=$((flagged + 1))","    if [[ -n ${user[$ip]:-} ]]; then",'      echo "BREACH: $ip logged in as ${user[$ip]} at ${when[$ip]} after ${fails[$ip]} failures"',"    fi","  fi","done",'echo "$flagged of ${#fails[@]} addresses reached $threshold failures. Report: $out"',"EOF","scripts/bf-report.sh -o case/report.csv case/auth.log","cat case/report.csv"]},titleHtml:"Write the CSV that the ticket asks for, and print a summary with a BREACH line",detailHtml:"<code>scripts/bf-report.sh -o case/report.csv case/auth.log</code>"},{id:"code",title:"Make the exit code keep the promise of the ticket: 1 when an address is flagged, 0 when none is",detail:"Check both with `; echo $?`: once as before, once with `-t 20`.",type:"simulated_state",condition:'has(/home/learner/scripts/bf-report.sh, /exit 1/) && said(/bf-report\\.sh[^;|]*;\\s*echo\\s+"?\\$\\?"?\\s*$/, /(^|\\n)1\\s*$/) && said(/bf-report\\.sh\\s(.*\\s)?-t\\s*(1[7-9]|[2-9]\\d|\\d{3,})\\b[^;|]*;\\s*echo\\s+"?\\$\\?"?\\s*$/, /(^|\\n)0\\s*$/)',see:{t:"Exit codes for cron",id:"s-exit-codes-for-cron"},near:[{k:"if",cond:"has(/home/learner/scripts/bf-report.sh, /\\(\\(\\s*flagged\\s*(>|!=)\\s*0\\s*\\)\\)\\s*&&\\s*exit 1\\s*$/)",html:"When nothing is flagged, that last line fails and the script ends with 1 anyway. Use an <code>if</code>."},{k:"if",cond:"has(/home/learner/scripts/bf-report.sh, /exit 1/)",html:"Now check both cases with <code>; echo $?</code> at the end: once as before, once with <code>-t 20</code>."}],hints:["Add <code>if (( flagged &gt; 0 )); then exit 1; fi</code> as the last lines.","Check with <code>scripts/bf-report.sh -o case/report.csv case/auth.log; echo $?</code> and the same with <code>-t 20</code>.","The last lines are added below. The first run ends with 1, the run with <code>-t 20</code> with 0."],learnHtml:"The summary is for people, the exit code is for cron. The ticket promises 1 when something needs attention, so the script ends with a check on the count. With a threshold above 16 nothing is flagged and it must end with 0.",answer:{cmds:["printf 'if (( flagged > 0 )); then\\n  exit 1\\nfi\\n' >> scripts/bf-report.sh","scripts/bf-report.sh -o case/report.csv case/auth.log; echo $?","scripts/bf-report.sh -t 20 -o case/report.csv case/auth.log; echo $?"]},titleHtml:"Make the exit code keep the promise of the ticket: 1 when an address is flagged, 0 when none is",detailHtml:"Check both with <code>; echo $?</code>: once as before, once with <code>-t 20</code>."},{id:"ten",title:"Run the script with `-t 10`. How many addresses does it flag?",type:"answer_submitted",prompt:"Addresses",accept:["2","two"],see:{t:"Exit codes for cron",id:"s-exit-codes-for-cron"},near:[{k:"ans",v:"3",html:"That is with the default of 5. Run it with <code>-t 10</code>."},{k:"ans",v:"1",html:"198.51.100.23 has 12 failures, so it is flagged too."}],hints:["Run <code>scripts/bf-report.sh -t 10 -o case/report.csv case/auth.log</code> and read the summary.","Or count the yes rows in the CSV after that run.","With <code>-t 10</code>, <strong>2</strong> addresses are flagged: 203.0.113.45 and 198.51.100.23."],learnHtml:"The threshold decides what is noise and what needs a look. A higher threshold flags fewer addresses. The attacker who got in failed 12 times, so a threshold above 12 would hide the real incident.",answer:{v:"2"},titleHtml:"Run the script with <code>-t 10</code>. How many addresses does it flag?"},{id:"lint",title:"Install `shellcheck` and fix `bf-report.sh` until it finds nothing",detail:"The sudo password is shellschool.",type:"simulated_state",condition:"typed(/^shellcheck\\s+\\S*bf-report\\.sh\\s*$/) && shellcheck-found == 0",see:{t:"Linting",id:"s-linting"},near:[{k:"cmd",re:"^apt install",fl:"",html:"Installing needs root. Put <code>sudo</code> in front."},{k:"cmd",re:"^shellcheck",fl:"",html:"Every finding has a code like SC2086 and points at the place with a caret."}],hints:["Install it with <code>sudo apt install shellcheck</code>, password shellschool. Then give it the script.","Read each finding and fix the line it points at, then run it again.","<code>sudo apt install -y shellcheck</code>, then <code>shellcheck scripts/bf-report.sh</code> until it prints nothing."],learnHtml:"ShellCheck is the last check before the SOC gets the script. It knows the usual traps, like an unquoted variable or a variable that is set but never used.",answer:{cmds:["sudo apt install -y shellcheck","shellcheck scripts/bf-report.sh"]},titleHtml:"Install <code>shellcheck</code> and fix <code>bf-report.sh</code> until it finds nothing",detailHtml:"The sudo password is shellschool."},{id:"rep",title:"Submit the incident report",type:"simulated_state",condition:"report.ok",see:{t:"Reporting",id:"s-reporting"},near:[],hints:["Open the report app. The CSV of the default run has most of the answers.","The BREACH line names the address, the account, the time and the number of failures.","198.51.100.23, marcus, 12, 03:17:42, 3 addresses. 10.20.4.66 is internal with two typos. Exit code 1 means at least one address needs a look. Next: lock marcus, block the address, check the session."],learnHtml:"The report turns the output of your tool into facts for people who decide. Each answer comes from the CSV or the summary. The next step comes first in a real incident: close the door, then find out what happened behind it.",answer:{steps:["198.51.100.23, marcus, 12, 03:17:42, 3 addresses. 10.20.4.66 is internal with two typos.","Exit code 1 means at least one address needs a look.","Next: lock marcus, block the address, check the session."]},titleHtml:"Submit the incident report"}],flags:[],quiz:[{id:"q1",prompt:"Why does the script count per address with `declare -A` instead of running grep once per address?",options:["grep cannot count","One pass over the log fills all counters at once, however many addresses there are","Associative arrays are sorted","declare -A makes the script run as root"],correct:1,explanation:"A key per address and one loop over the lines scale to logs with thousands of addresses. One grep per address reads the whole log again for each of them.",promptHtml:"Why does the script count per address with <code>declare -A</code> instead of running grep once per address?",optionsHtml:["grep cannot count","One pass over the log fills all counters at once, however many addresses there are","Associative arrays are sorted","declare -A makes the script run as root"],explHtml:"A key per address and one loop over the lines scale to logs with thousands of addresses. One grep per address reads the whole log again for each of them."},{id:"q2",prompt:"Hundreds of failed logins came from one address, and none worked. What is the right reading?",options:["The log is broken","Normal background noise on the internet, worth blocking but not an incident yet","Somebody in the office forgot a password","The server is hacked"],correct:1,explanation:"Every server on the internet sees guessing all day. The incident is the success after the failures, which is why the script looks for it.",promptHtml:"Hundreds of failed logins came from one address, and none worked. What is the right reading?",optionsHtml:["The log is broken","Normal background noise on the internet, worth blocking but not an incident yet","Somebody in the office forgot a password","The server is hacked"],explHtml:"Every server on the internet sees guessing all day. The incident is the success after the failures, which is why the script looks for it."},{id:"q3",prompt:"Why do the CSV and the summary go to different places?",options:["bash can only write one file","So that the summary is hidden","The CSV is for programs and spreadsheets, the summary for the person who runs the script","CSV files cannot hold text"],correct:2,explanation:"A clean CSV can be loaded, compared and archived. The summary tells the person at once whether to worry.",promptHtml:"Why do the CSV and the summary go to different places?",optionsHtml:["bash can only write one file","So that the summary is hidden","The CSV is for programs and spreadsheets, the summary for the person who runs the script","CSV files cannot hold text"],explHtml:"A clean CSV can be loaded, compared and archived. The summary tells the person at once whether to worry."},{id:"q4",prompt:"A cron job runs `bf-report.sh || mail -s 'SSH alert' soc@harbourline.example`. When is the mail sent?",options:["When the script exits with something other than 0, so when an address is flagged or the script was used wrongly","Only when shellcheck fails","Never","Every morning"],correct:0,explanation:"`||` runs the second command when the first fails. Exit codes are how a script talks to cron, CI and other scripts.",promptHtml:"A cron job runs <code>bf-report.sh || mail -s &#39;SSH alert&#39; soc@harbourline.example</code>. When is the mail sent?",optionsHtml:["When the script exits with something other than 0, so when an address is flagged or the script was used wrongly","Only when shellcheck fails","Never","Every morning"],explHtml:"<code>||</code> runs the second command when the first fails. Exit codes are how a script talks to cron, CI and other scripts."},{id:"q5",prompt:"What would have stopped this attack in the first place?",options:["Renaming auth.log","Keys only for SSH, or a limit that blocks an address after a few failures","A longer log","A faster server"],correct:1,explanation:"Without passwords there is nothing to guess, and a limit on attempts turns millions of guesses into a handful.",promptHtml:"What would have stopped this attack in the first place?",optionsHtml:["Renaming auth.log","Keys only for SSH, or a limit that blocks an address after a few failures","A longer log","A faster server"],explHtml:"Without passwords there is nothing to guess, and a limit on attempts turns millions of guesses into a handful."}],groups:[{title:"Look before you build",checks:["ev","fails"]},{title:"Build the tool",checks:["skel","count","top","login","csv","code","ten","lint"]},{title:"Close the case",checks:["rep"]}],walk:`<ol>
<li><code>cat ticket-2311.txt</code>, <code>mkdir ~/case</code>, <code>cp /var/log/auth.log ~/case/</code>, <code>sha256sum ~/case/auth.log</code>.</li>
<li><code>grep -c &#39;Failed password&#39; /var/log/auth.log</code> gives 40.</li>
<li>Write <code>~/scripts/bf-report.sh</code> with <code>set -euo pipefail</code>, <code>usage</code>, <code>log</code>, <code>die</code>, a getopts loop for <code>:t:o:</code>, and checks for the number and the log file. <code>-x</code> shows the usage, <code>-t many</code> complains.</li>
<li>Add <code>declare -A fails</code> and the loop with <code>fail_re</code>. 203.0.113.45 has 16 failures, the most.</li>
<li>Add <code>ok_re</code> and the arrays <code>user</code> and <code>when</code>. 198.51.100.23 logged in as marcus at 03:17:42.</li>
<li>Write the CSV with the header and <code>sort -t, -k2,2nr</code>, count the flagged addresses and print a BREACH line for each one that got in.</li>
<li>End with <code>if (( flagged &gt; 0 )); then exit 1; fi</code>. The default run gives 1, <code>-t 20</code> gives 0. With <code>-t 10</code>, two addresses are flagged.</li>
<li><code>sudo apt install shellcheck</code>, then <code>shellcheck scripts/bf-report.sh</code> until it is silent.</li>
<li>The report: 198.51.100.23, marcus, 12, 03:17:42, 3 addresses at the default threshold. 10.20.4.66 is a colleague with two typos. Lock marcus, block the address, check the session.</li>
</ol>
`,lessonHtml:`<h2 id="s-the-situation">The situation</h2>
<p>Every time the monitoring raises an SSH alert, somebody in the SOC opens <code>auth.log</code> and greps by hand. It is slow, and at three in the morning it goes wrong. Priya wants a script that the morning shift can run every day, and that cron can run too. Ticket 2311 lists what it must do.</p>
<p>This is the final lab of the bash part of the module. It uses options, checks, functions, arrays, regular expressions, exit codes and ShellCheck together.</p>
<h2 id="s-a-plan">A plan</h2>
<ol>
<li><strong>Preserve.</strong> Copy the log and take a checksum. Test the script on the copy.</li>
<li><strong>Look by hand first.</strong> One or two greps show what the lines look like.</li>
<li><strong>Build the frame.</strong> Strict mode, usage, <code>log</code>, <code>die</code>, options, input checks.</li>
<li><strong>Count.</strong> One pass over the log, one counter per address.</li>
<li><strong>Link.</strong> Did an address that failed later get in?</li>
<li><strong>Report.</strong> A CSV for programs, a summary for people, an exit code for cron.</li>
<li><strong>Lint and answer.</strong> ShellCheck, then the incident report.</li>
</ol>
<h2 id="s-brute-force-in-auth-log">Brute force in auth.log</h2>
<p>Guessing passwords by trying many is called <strong>brute force</strong> (MITRE ATT&amp;CK T1110.001). sshd writes one line per attempt.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Line in auth.log</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>Failed password for root from 203.0.113.45 port 44905 ssh2</code></td>
<td>A wrong password for an account that exists</td>
</tr>
<tr>
<td><code>Invalid user admin from 203.0.113.45 port 37252</code></td>
<td>The account does not exist. A Failed line follows</td>
</tr>
<tr>
<td><code>Failed password for invalid user admin from ...</code></td>
<td>The wrong password for that account</td>
</tr>
<tr>
<td><code>Accepted password for marcus from 198.51.100.23 port 44015 ssh2</code></td>
<td>A login that worked, with a password</td>
</tr>
<tr>
<td><code>Accepted publickey for priya from 10.20.4.52 ...</code></td>
<td>A login that worked, with a key</td>
</tr>
<tr>
<td><code>Connection closed by authenticating user root ... [preauth]</code></td>
<td>Gave up before logging in</td>
</tr>
</tbody></table></div>
<p>Count only the <code>Failed password</code> lines, or every invalid user is counted twice. The time is the first 15 characters: <code>\${line:0:15}</code> gives <code>Nov 18 03:17:42</code>.</p>
<p>A regular expression with groups takes a line apart. After a match, <code>BASH_REMATCH</code> holds the groups.</p>
<pre><code class="language-bash">fail_re=&#39;Failed password for (invalid user )?([^ ]+) from ([0-9.]+) port&#39;
if [[ $line =~ $fail_re ]]; then
  user=\${BASH_REMATCH[2]}
  ip=\${BASH_REMATCH[3]}
fi
</code></pre>
<p>Keep the pattern in a variable and write <code>=~ $fail_re</code> without quotes. Quotes would make bash compare plain text.</p>
<h2 id="s-counting-with-an-associative-array">Counting with an associative array</h2>
<p>An associative array uses text as keys. One loop over the lines fills a counter for every address, however many there are.</p>
<pre><code class="language-bash">declare -A fails=()
mapfile -t lines &lt; &quot;$logfile&quot;
for line in &quot;\${lines[@]}&quot;; do
  if [[ $line =~ $fail_re ]]; then
    ip=\${BASH_REMATCH[3]}
    fails[&quot;$ip&quot;]=$(( \${fails[$ip]:-0} + 1 ))
  fi
done
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Expression</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>\${fails[$ip]:-0}</code></td>
<td>The count, or 0 for a new address (safe under <code>set -u</code>)</td>
</tr>
<tr>
<td><code>&quot;\${!fails[@]}&quot;</code></td>
<td>All keys, the addresses</td>
</tr>
<tr>
<td><code>\${#fails[@]}</code></td>
<td>How many addresses</td>
</tr>
<tr>
<td><code>[[ -n \${user[$ip]:-} ]]</code></td>
<td>True when the address has an entry</td>
</tr>
</tbody></table></div>
<p>The keys come out in no fixed order. Pipe the lines into <code>sort -k2,2nr</code> (or <code>sort -t, -k2,2nr</code> for CSV) to put the most failures first. Remember the lesson about strict mode: <code>(( fails[$ip]++ ))</code> would stop the script on the first address, because its old value is 0.</p>
<h2 id="s-linking-a-success-to-the-failures">Linking a success to the failures</h2>
<p>Failures alone are background noise: every server on the internet sees them all day. The incident is the <strong>success after the failures</strong>. Keep a second and a third array for the user and the time of the first login that worked from an address that had failed before.</p>
<pre><code class="language-bash">elif [[ $line =~ $ok_re ]]; then
  ip=\${BASH_REMATCH[2]}
  if [[ -n \${fails[$ip]:-} &amp;&amp; -z \${user[$ip]:-} ]]; then
    user[&quot;$ip&quot;]=\${BASH_REMATCH[1]}
    when[&quot;$ip&quot;]=\${line:0:15}
  fi
fi
</code></pre>
<p>A success after a few failures from an internal address is usually a person with a typo. A success after many failures from the internet is an attacker who guessed right. The threshold separates the two.</p>
<h2 id="s-writing-the-csv">Writing the CSV</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Rule</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>One header line, exactly the columns the ticket names</td>
<td>Spreadsheets and other scripts find the columns by name</td>
</tr>
<tr>
<td>No spaces around the commas</td>
<td><code>cut -d,</code> and <code>sort -t,</code> work on it</td>
</tr>
<tr>
<td>Empty fields stay empty: <code>,,</code></td>
<td>A missing value is not the same as 0</td>
</tr>
<tr>
<td>The file goes where <code>-o</code> says, the summary to the screen</td>
<td>Results and messages stay apart</td>
</tr>
</tbody></table></div>
<pre><code class="language-bash">{
  echo &quot;ip,failures,flagged,login_user,login_time&quot;
  for ip in &quot;\${!fails[@]}&quot;; do
    echo &quot;$ip,\${fails[$ip]},$flag,\${user[$ip]:-},\${when[$ip]:-}&quot;
  done | sort -t, -k2,2nr
} &gt; &quot;$out&quot;
</code></pre>
<p>The braces collect the output of several commands into one redirect. The header stays on top, because only the loop goes through <code>sort</code>.</p>
<h2 id="s-exit-codes-for-cron">Exit codes for cron</h2>
<p>cron, CI pipelines and other scripts do not read summaries. They read the exit code.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>bf-report.sh means</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>Nothing reached the threshold</td>
</tr>
<tr>
<td>1</td>
<td>At least one address reached it: somebody should look</td>
</tr>
<tr>
<td>2</td>
<td>Wrong use, or the log could not be read</td>
</tr>
</tbody></table></div>
<pre><code class="language-bash">bf-report.sh -o /srv/soc/today.csv || mail -s &quot;SSH alert&quot; soc@harbourline.example &lt; /srv/soc/today.csv
</code></pre>
<p>A check that ends with <code>if (( flagged &gt; 0 )); then exit 1; fi</code> keeps the promise. Without it, the script would report 0 whatever it found.</p>
<h2 id="s-linting">Linting</h2>
<p>A tool that a whole team relies on gets a last look from ShellCheck. Fix every finding instead of hiding it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Common finding in a parser</th>
<th>Fix</th>
</tr>
</thead>
<tbody><tr>
<td>SC2086, quote to prevent word splitting</td>
<td><code>&quot;$ip&quot;</code> instead of <code>$ip</code></td>
</tr>
<tr>
<td>SC2034, appears unused</td>
<td>A typo in a name, or a leftover</td>
</tr>
<tr>
<td>SC2162, read without -r</td>
<td><code>read -r</code>, or <code>mapfile -t</code> for whole files</td>
</tr>
<tr>
<td>SC2068, quote array expansions</td>
<td><code>&quot;\${!fails[@]}&quot;</code> instead of <code>\${!fails[@]}</code></td>
</tr>
</tbody></table></div>
<h2 id="s-reporting">Reporting</h2>
<p>Answer from the CSV and the summary, and say how you know. In this case, the report needs the address that got in, the account, the number of failures, the time, and the next step. The next step comes first in a real incident: lock the account, block the address, and find out what the session did.</p>
`,module:"05-scripting",rabbits:[{id:"l08-testnet",title:"Addresses that nobody owns",story:"The attackers here come from 203.0.113.0/24, 198.51.100.0/24 and 192.0.2.0/24. RFC 5737 set these three ranges aside in 2010 as TEST-NET-1 to 3, for examples and manuals. They are never given to a real network, so no lab can accuse a real person.",clue:"Ask `whois` who owns one of the attacking addresses.",when:"tried(/\\bwhois\\s+(203\\.0\\.113|198\\.51\\.100|192\\.0\\.2)\\./)",link:["RFC 5737","https://www.rfc-editor.org/rfc/rfc5737"],clueHtml:"Ask <code>whois</code> who owns one of the attacking addresses."},{id:"l08-cowrie",title:"A fake server that takes notes",story:"Cowrie is a honeypot: it pretends to be an SSH server, lets guessers in after a few tries, and records every command they type in a fake shell. Researchers use the logs to see which passwords bots try first and what they do once inside. The answer is usually: download a miner.",clue:"Type the name of the honeypot that pretends to be an SSH server.",when:"tried(/\\bcowrie\\b/i)",link:["Cowrie","https://github.com/cowrie/cowrie"],clueHtml:"Type the name of the honeypot that pretends to be an SSH server."},{id:"l08-lastb",title:"Last, but bad",story:"Linux keeps a second record of failed logins, in the binary file /var/log/btmp. The command lastb reads it. Its name means last bad: it is the twin of last, which lists the logins that worked from /var/log/wtmp.",clue:"There is a command that lists failed logins from a binary file. Its name is one letter longer than `last`.",when:"tried(/^(sudo\\s+)?lastb\\b/)",link:["The manual of last and lastb","https://man7.org/linux/man-pages/man1/last.1.html"],clueHtml:"There is a command that lists failed logins from a binary file. Its name is one letter longer than <code>last</code>."}]},{schema_version:1,id:"09-powershell-scripts",title:"PowerShell scripts and parameters",summary:"Turn a colleague's script with hard-coded values into a real tool, with parameters, checked input, honest exit codes and output that can be saved. And learn why the execution policy stops you, and why it does not stop an attacker.",track:"core",difficulty:"intermediate",estimated_minutes:40,tags:["powershell","scripting","execution policy","parameters","exit codes"],objectives:["Explain the execution policy and its scopes and why it is no security boundary","Run scripts from the current folder from a path with spaces and by dot-sourcing","Give a script typed parameters with defaults switches and mandatory values","Reject bad input and report it with an exit code","Choose between Write-Output Write-Host and Write-Verbose"],standards:{mitre_attack:["T1059.001","T1553.005"],nist:["NICE K0068","SP 800-53 CM-7"]},lesson:"lesson.md",desktop:{machine:"win",term:"powershell",apps:["powershell","editor","files","guide"],open:["powershell"],volumes:{D:{label:"Data",size:536870912e3,used:493921239040}},files:[{path:"C:\\Users\\mira\\Scripts\\Get-DiskReport.ps1",owner:"mira",age:15,content:`# Get-DiskReport.ps1
# Shows how full the drives of this laptop are.
# Change the two values below before you run it. Empty $Drive means all drives.
$Drive = ''
$WarnPercent = 80

$volumes = Get-Volume | Where-Object DriveLetter
if ($Drive) { $volumes = $volumes | Where-Object DriveLetter -eq $Drive }
foreach ($v in $volumes) {
    $used = [math]::Round(($v.Size - $v.SizeRemaining) / $v.Size * 100)
    if ($used -ge $WarnPercent) { $state = 'WARN' } else { $state = 'OK' }
    Write-Output ('{0,-5} {1}:  {2,3} % used, {3,6:N1} GB free' -f $state, $v.DriveLetter, $used, ($v.SizeRemaining / 1GB))
}
`},{path:"C:\\Users\\mira\\Scripts\\Harbour.ps1",owner:"mira",age:40,content:`# Harbour.ps1: settings that all scripts of the berth office share.
# Load it with a dot in front. Running it on its own does nothing useful.
$Site      = 'Berth 4'
$ReportDir = 'C:\\Users\\mira\\Reports'
$Crane     = 'STS-07'
`},{path:"C:\\Users\\mira\\Port Tools\\Show-Tides.ps1",owner:"mira",age:9,content:`# Show-Tides.ps1: high and low water at the Harbourline terminal today
Write-Host 'Tide table for the Harbourline terminal' -ForegroundColor Cyan
Write-Host '06:42  high water  4.8 m'
Write-Host '12:55  low water   0.9 m'
Write-Host '19:08  high water  4.6 m'
`},{path:"C:\\Users\\mira\\Reports",dir:!0,owner:"mira",age:40}]},checks:[{id:"scope",title:"Run `Scripts\\Get-DiskReport.ps1`. PowerShell refuses. List the execution policy of every scope: which scope holds the setting that blocks it?",type:"answer_submitted",prompt:"Scope",accept:["LocalMachine","local machine"],see:{t:"The execution policy",id:"s-the-execution-policy"},near:[{k:"ans",v:"restricted",html:"That is the policy itself. The question asks for the scope, the left column."},{k:"ans",v:"currentuser",html:"CurrentUser is still Undefined here. Read the column on the right."},{k:"ans",v:"machinepolicy",html:"That one would come from Group Policy, and it is Undefined on this laptop."},{k:"ans",v:"process",html:"Process is Undefined until somebody starts PowerShell with <code>-ExecutionPolicy</code>."},{k:"cmd",re:"^get-diskreport",fl:"i",html:"Without a path PowerShell does not even look in the folder. Type <code>.\\Scripts\\Get-DiskReport.ps1</code>."}],hints:["Run it first: <code>.\\Scripts\\Get-DiskReport.ps1</code>. Read the red text. Then ask for the policies.","<code>Get-ExecutionPolicy -List</code> shows every scope. Only one line is not Undefined.","<code>Get-ExecutionPolicy -List</code>: the scope is <strong>LocalMachine</strong>, set to Restricted."],learnHtml:"Windows PowerShell loads no scripts until somebody allows it. Which setting applies comes from five scopes, read from top to bottom, and the first one that is not <code>Undefined</code> wins.",answer:{v:"LocalMachine"},titleHtml:"Run <code>Scripts\\Get-DiskReport.ps1</code>. PowerShell refuses. List the execution policy of every scope: which scope holds the setting that blocks it?"},{id:"bypass",title:"Run the report once in a new PowerShell with `-ExecutionPolicy Bypass`, without changing any setting",detail:"This is the line attackers type. Watch how little it takes.",type:"simulated_state",condition:"said(/^powershell(\\.exe)?\\s.*-(ex\\w*|ep)\\s+bypass\\s.*get-diskreport/i, /% used/) && !expol(CurrentUser, RemoteSigned)",see:{t:"A safety belt, not a lock",id:"s-a-safety-belt-not-a-lock"},near:[{k:"cmd",re:"^set-executionpolicy.*-scope\\s+process",fl:"i",html:"That works too, but only for this window, and it is a setting. The task wants the one-run way: <code>powershell -ExecutionPolicy Bypass -File .\\Scripts\\Get-DiskReport.ps1</code>."},{k:"cmd",re:"^set-executionpolicy",fl:"i",html:"That changes a setting, and the task is to change none. Start <code>powershell -ExecutionPolicy Bypass -File ...</code> instead."},{k:"cmd",re:"^powershell\\b(?!.*-file)(?=.*bypass)",fl:"i",html:"Give the script with <code>-File</code> in front of the path: <code>powershell -ExecutionPolicy Bypass -File .\\Scripts\\Get-DiskReport.ps1</code>."}],hints:["Start <code>powershell</code> with two options: the policy for this one run, and the file to run.","The options are <code>-ExecutionPolicy Bypass</code> and <code>-File</code>, followed by the path of the script.","<code>powershell -ExecutionPolicy Bypass -File .\\Scripts\\Get-DiskReport.ps1</code>. Then <code>Get-ExecutionPolicy</code> still says Restricted."],learnHtml:"<code>powershell</code> starts a new PowerShell inside this one. With <code>-ExecutionPolicy Bypass</code> it sets the Process scope of that new shell only, runs the file and ends. No setting is changed, no administrator is asked.",answer:{cmds:["powershell -ExecutionPolicy Bypass -File .\\Scripts\\Get-DiskReport.ps1"]},titleHtml:"Run the report once in a new PowerShell with <code>-ExecutionPolicy Bypass</code>, without changing any setting",detailHtml:"This is the line attackers type. Watch how little it takes."},{id:"rs",title:"Now allow local scripts properly, for Mira's account only: `RemoteSigned` in the scope `CurrentUser`",type:"simulated_state",condition:"expol(CurrentUser, RemoteSigned)",see:{t:"The execution policy",id:"s-the-execution-policy"},near:[{k:"cmd",re:"^set-executionpolicy\\s+(-executionpolicy\\s+)?remotesigned\\s*$",fl:"i",html:"Without <code>-Scope CurrentUser</code> it tries the whole computer. Add the scope."},{k:"cmd",re:"set-executionpolicy.*(unrestricted|bypass)",fl:"i",html:"That lets everything run, also from the internet. Choose <code>RemoteSigned</code>."}],hints:["The command is <code>Set-ExecutionPolicy</code>, with the scope and the policy.","Without a scope it tries LocalMachine, and that needs an administrator.","<code>Set-ExecutionPolicy -Scope CurrentUser RemoteSigned</code>"],learnHtml:"<code>RemoteSigned</code> for <code>CurrentUser</code> is the usual choice on a work laptop: your own scripts run, scripts with the mark of the web need a signature or <code>Unblock-File</code>. It needs no administrator, and it changes nothing for other accounts.",answer:{cmds:["Set-ExecutionPolicy -Scope CurrentUser RemoteSigned"]},titleHtml:"Now allow local scripts properly, for Mira&#39;s account only: <code>RemoteSigned</code> in the scope <code>CurrentUser</code>"},{id:"dot",title:"Go into the `Scripts` folder and type the name of the report alone. Then run it the way PowerShell suggests",type:"simulated_state",condition:"tried(/^get-diskreport(\\.ps1)?\\s*$/i) && said(/^\\.\\\\get-diskreport(\\.ps1)?\\s*$/i, /% used/)",see:{t:"Running a script",id:"s-running-a-script"},near:[{k:"if",cond:"tried(/^get-diskreport(\\.ps1)?\\s*$/i)",html:"That is the refusal the task wanted. Now as the Suggestion says: <code>.\\Get-DiskReport.ps1</code>."},{k:"cmd",re:"^\\.\\\\scripts\\\\get-diskreport",fl:"i",html:"That works from your home folder. The task wants it from inside the folder: <code>cd Scripts</code> first."}],hints:["<code>cd Scripts</code>, then type <code>Get-DiskReport.ps1</code> alone and read the last lines.","The Suggestion says to put <code>.\\</code> in front.","<code>cd Scripts</code>, <code>Get-DiskReport.ps1</code>, then <code>.\\Get-DiskReport.ps1</code>."],learnHtml:"PowerShell runs nothing from the current folder by its bare name, even when you stand right next to it. That keeps a planted file from posing as a real command. The error is followed by a Suggestion that tells you exactly what to type.",answer:{cmds:["cd Scripts","Get-DiskReport.ps1",".\\Get-DiskReport.ps1"]},titleHtml:"Go into the <code>Scripts</code> folder and type the name of the report alone. Then run it the way PowerShell suggests"},{id:"param",title:"Turn the two values at the top into parameters `-Drive` and `-WarnPercent` (default 80). Then check drive C only, with a warning from 50 percent",detail:"`param()` must be the first thing in the script, after the comments.",type:"simulated_state",condition:"wLike(C:\\Users\\mira\\Scripts\\Get-DiskReport.ps1, /^\\s*param\\s*\\(/im) && !wLike(C:\\Users\\mira\\Scripts\\Get-DiskReport.ps1, /^\\s*\\$(Drive|WarnPercent)\\s*=/im) && said(/get-diskreport/i, /^WARN\\s+C:(?![\\s\\S]*\\bD:)/)",see:{t:"Parameters",id:"s-parameters"},near:[{k:"if",cond:"said(/get-diskreport/i, /Missing variable name in the parameter list/)",html:"This simulator still trips over a default value that is followed by another parameter. Give the default only to the last one: <code>param([string]$Drive, [int]$WarnPercent = 80)</code>."},{k:"if",cond:"wLike(C:\\Users\\mira\\Scripts\\Get-DiskReport.ps1, /^\\s*\\$(Drive|WarnPercent)\\s*=/im) && wLike(C:\\Users\\mira\\Scripts\\Get-DiskReport.ps1, /param\\s*\\(/i)",html:"The old lines <code>$Drive = &#39;&#39;</code> and <code>$WarnPercent = 80</code> are still in the script, and they overwrite your parameters. Delete them."},{k:"cmd",re:"get-diskreport.*-warnpercent\\s+50(?!.*-d)",fl:"i",html:"That checks all drives. Add <code>-Drive C</code>."}],hints:["Open the script with <code>notepad Get-DiskReport.ps1</code>. Replace the lines <code>$Drive = &#39;&#39;</code> and <code>$WarnPercent = 80</code> with a <code>param()</code> block, and save.","The block is <code>param([string]$Drive, [int]$WarnPercent = 80)</code>. Then call it with <code>-Drive C -WarnPercent 50</code>.","Save the script with <code>param([string]$Drive, [int]$WarnPercent = 80)</code> at the top, then <code>.\\Get-DiskReport.ps1 -Drive C -WarnPercent 50</code>. C is 51 percent full, so it shows WARN."],learnHtml:"A <code>param()</code> block turns fixed values into parameters, with a type and, if you like, a default. It must come first in the script, after the comments only. Then the same file serves every drive and every limit.",answer:{cmds:["$f = 'C:\\Users\\mira\\Scripts\\Get-DiskReport.ps1'","(Get-Content $f) -replace '^\\$Drive = .*', 'param([string]$Drive,' -replace '^\\$WarnPercent = 80', '    [int]$WarnPercent = 80)' | Set-Content $f",".\\Get-DiskReport.ps1 -Drive C -WarnPercent 50"]},titleHtml:"Turn the two values at the top into parameters <code>-Drive</code> and <code>-WarnPercent</code> (default 80). Then check drive C only, with a warning from 50 percent",detailHtml:"<code>param()</code> must be the first thing in the script, after the comments."},{id:"def",title:"Run the report without any parameter. Which drive gets a WARN with the default of 80 percent?",type:"answer_submitted",prompt:"Drive letter",accept:["D","D:"],see:{t:"Parameters",id:"s-parameters"},near:[{k:"ans",v:"c",html:"C is 51 percent full, below the default of 80. Run it without parameters and look again."}],hints:["Run it with nothing after its name.","<code>.\\Get-DiskReport.ps1</code> and look for the line that starts with WARN.","With 80 percent, only drive <strong>D</strong> warns: it is 92 percent full."],learnHtml:"A default is what the script uses when the caller says nothing. An empty <code>$Drive</code> means all drives here, and 80 is the warning limit.",answer:{v:"D"},titleHtml:"Run the report without any parameter. Which drive gets a WARN with the default of 80 percent?"},{id:"vset",title:"This laptop only has C and D. Let `-Drive` accept nothing else, then ask for drive E. Which FullyQualifiedErrorId does the error end with?",type:"answer_submitted",prompt:"FullyQualifiedErrorId",accept:["ParameterArgumentValidationError","ParameterArgumentValidationError,Get-DiskReport.ps1"],see:{t:"Checking input",id:"s-checking-input"},near:[{k:"ans",v:"invaliddata",html:"That is the CategoryInfo, one line higher. Read the very last line."},{k:"ans",v:"parentcontainserrorrecordexception",html:"That is the type of the error. The question asks for the last line, FullyQualifiedErrorId."},{k:"cmd",re:"get-diskreport.*-d\\w*\\s+'?e\\b",fl:"i",html:"If nothing at all appears, the ValidateSet is not in the script yet. Check with <code>Get-Content .\\Get-DiskReport.ps1 -TotalCount 5</code>."}],hints:["Put <code>[ValidateSet(&#39;C&#39;,&#39;D&#39;)]</code> right in front of <code>[string]$Drive</code>, save, and run it with <code>-Drive E</code>.","The error ends with a line <code>FullyQualifiedErrorId : ...</code>. Take the part before the comma.","<code>param([ValidateSet(&#39;C&#39;,&#39;D&#39;)][string]$Drive, ...)</code>, then <code>.\\Get-DiskReport.ps1 -Drive E</code>. It is <strong>ParameterArgumentValidationError</strong>."],learnHtml:"<code>[ValidateSet()]</code> lists the values a parameter accepts. Anything else is refused before a single line of the script runs, and Tab learns to complete the allowed values.",answer:{v:"ParameterArgumentValidationError"},titleHtml:"This laptop only has C and D. Let <code>-Drive</code> accept nothing else, then ask for drive E. Which FullyQualifiedErrorId does the error end with?"},{id:"mand",title:"Write `Scripts\\Hello.ps1`. It prints `Good morning, ` and a name, and the name is mandatory. Run it without a name",detail:"Notepad is fine: `notepad Hello.ps1`. Or `Set-Content` with a here-string.",type:"simulated_state",condition:`wLike(C:\\Users\\mira\\Scripts\\Hello.ps1, /Mandatory/i) && said(/^(\\.\\\\|&\\s*\\S*)?\\S*hello(\\.ps1)?['"]?\\s*$/i, /Good morning, \\S/)`,see:{t:"Mandatory parameters and switches",id:"s-mandatory-parameters-and-switches"},near:[{k:"cmd",re:"^\\.\\\\hello(\\.ps1)?\\s+\\S",fl:"i",html:"With a name it cannot show what happens without one. Run <code>.\\Hello.ps1</code> alone."},{k:"if",cond:"wexists(C:\\Users\\mira\\Scripts\\Hello.ps1) && !wLike(C:\\Users\\mira\\Scripts\\Hello.ps1, /Mandatory/i)",html:"The script exists, but <code>$Name</code> is not mandatory yet. Put <code>[Parameter(Mandatory)]</code> in front of it."}],hints:["Write a <code>param()</code> block with one parameter, <code>$Name</code>, marked <code>[Parameter(Mandatory)]</code>. The script prints <code>&quot;Good morning, $Name&quot;</code>.","<code>notepad Hello.ps1</code>, or <code>Set-Content .\\Hello.ps1</code> with a here-string. Then run <code>.\\Hello.ps1</code> with nothing after it, and type a name when asked.","<code>param([Parameter(Mandatory)][string]$Name)</code> on the first line, <code>&quot;Good morning, $Name&quot;</code> on the second. Then <code>.\\Hello.ps1</code>."],learnHtml:"A mandatory parameter is never empty by accident: when it is missing, PowerShell stops and asks for it. A script that runs where nobody can answer then fails, instead of greeting nobody.",answer:{cmds:["Set-Content C:\\Users\\mira\\Scripts\\Hello.ps1 @'","param(","    [Parameter(Mandatory)]","    [string]$Name",")",'"Good morning, $Name"',"'@",".\\Hello.ps1"]},titleHtml:"Write <code>Scripts\\Hello.ps1</code>. It prints <code>Good morning, </code> and a name, and the name is mandatory. Run it without a name",detailHtml:"Notepad is fine: <code>notepad Hello.ps1</code>. Or <code>Set-Content</code> with a here-string."},{id:"shout",title:"Give `Hello.ps1` a switch `-Shout` that prints the greeting in capital letters, and use it",type:"simulated_state",condition:"wLike(C:\\Users\\mira\\Scripts\\Hello.ps1, /\\[switch\\]/i) && said(/hello.*-sh/i, /GOOD MORNING, [A-Z]/)",see:{t:"Mandatory parameters and switches",id:"s-mandatory-parameters-and-switches"},near:[{k:"if",cond:"said(/hello/i, /Missing variable name in the parameter list/)",html:"This simulator still trips over a default value that is followed by another parameter. Put the parameter with the default last."},{k:"cmd",re:"-shout\\s+\\$?true",fl:"i",html:"A switch takes no value. <code>-Shout</code> alone is enough."}],hints:["Add <code>[switch]$Shout</code> to the <code>param()</code> block, with a comma after <code>$Name</code>.","In the script: <code>$text = &quot;Good morning, $Name&quot;</code>, then <code>if ($Shout) { $text = $text.ToUpper() }</code>, then <code>Write-Output $text</code>.","Write those lines, then run <code>.\\Hello.ps1 -Name Ana -Shout</code>."],learnHtml:"A <code>[switch]</code> is a parameter without a value: present means <code>$true</code>, absent means <code>$false</code>. Inside the script you test it with <code>if</code>.",answer:{cmds:["Set-Content C:\\Users\\mira\\Scripts\\Hello.ps1 @'","param(","    [Parameter(Mandatory)]","    [string]$Name,","    [switch]$Shout",")",'$text = "Good morning, $Name"',"if ($Shout) { $text = $text.ToUpper() }","Write-Output $text","'@",".\\Hello.ps1 -Name Ana -Shout"]},titleHtml:"Give <code>Hello.ps1</code> a switch <code>-Shout</code> that prints the greeting in capital letters, and use it"},{id:"exit",title:"Write `Scripts\\Test-Berth.ps1` with a parameter `-Berth`. Berths 1 to 4 are fine; anything else ends the script with exit code 2. Prove it with `$LASTEXITCODE`",type:"simulated_state",condition:"wLike(C:\\Users\\mira\\Scripts\\Test-Berth.ps1, /exit\\s+2/i) && said(/^\\$LASTEXITCODE\\s*$/i, /^\\s*2\\s*$/)",see:{t:"Exit codes",id:"s-exit-codes"},near:[{k:"cmd",re:"^\\$\\?\\s*$",fl:"",html:"<code>$?</code> only says True or False. The number is in <code>$LASTEXITCODE</code>."},{k:"cmd",re:"^echo \\$\\?|^\\$\\?",fl:"i",html:"In PowerShell the exit code is in <code>$LASTEXITCODE</code>."},{k:"cmd",re:"^return\\s+2",fl:"i",html:"<code>return</code> leaves a function or script, but sets no exit code. Use <code>exit 2</code>."}],hints:["<code>param([int]$Berth)</code>, then <code>if ($Berth -lt 1 -or $Berth -gt 4) { ... exit 2 }</code>, then the normal line.","Run it with a bad berth, like <code>-Berth 7</code>, and type <code>$LASTEXITCODE</code> straight after.","Write the script, then <code>.\\Test-Berth.ps1 -Berth 7</code> and <code>$LASTEXITCODE</code>, which prints 2."],learnHtml:"<code>exit 2</code> ends the script at once and hands the number to whoever started it. Check the input first, say what is wrong with <code>Write-Warning</code>, then exit.",answer:{cmds:["Set-Content C:\\Users\\mira\\Scripts\\Test-Berth.ps1 @'","param([int]$Berth)","if ($Berth -lt 1 -or $Berth -gt 4) {",'    Write-Warning "There is no berth $Berth. Use 1 to 4."',"    exit 2","}",'"Berth $Berth is open"',"'@",".\\Test-Berth.ps1 -Berth 7","$LASTEXITCODE"]},titleHtml:"Write <code>Scripts\\Test-Berth.ps1</code> with a parameter <code>-Berth</code>. Berths 1 to 4 are fine; anything else ends the script with exit code 2. Prove it with <code>$LASTEXITCODE</code>"},{id:"last",title:"Now run `.\\Hello.ps1 -Name Ana`, which works, and read `$LASTEXITCODE` once more. What does it say?",type:"answer_submitted",prompt:"Number",accept:["2"],see:{t:"Exit codes",id:"s-exit-codes"},near:[{k:"ans",v:"0",html:"That would make sense, but a script without <code>exit</code> leaves the number alone. Run <code>$LASTEXITCODE</code> and look."},{k:"ans",v:"true",html:"That is <code>$?</code>. The question asks for <code>$LASTEXITCODE</code>."}],hints:["Run <code>.\\Hello.ps1 -Name Ana</code>. Then <code>$LASTEXITCODE</code>.","Hello.ps1 has no <code>exit</code>. So who set the number you see?","It still says <strong>2</strong>, from Test-Berth.ps1. <code>$?</code> would say True."],learnHtml:"<code>$LASTEXITCODE</code> is not &quot;the result of the last command&quot;. Only <code>exit</code> and real programs change it. A script that runs to its last line without <code>exit</code> leaves the old number standing.",answer:{v:"2"},titleHtml:"Now run <code>.\\Hello.ps1 -Name Ana</code>, which works, and read <code>$LASTEXITCODE</code> once more. What does it say?"},{id:"src",title:"`Scripts\\Harbour.ps1` holds settings for all scripts. Load it so that `$ReportDir` is set in your own window",type:"simulated_state",condition:"psvar(ReportDir, C:\\Users\\mira\\Reports) && typed(/^\\.\\s+\\S.*harbour\\.ps1/i)",see:{t:"Dot-sourcing",id:"s-dot-sourcing"},near:[{k:"cmd",re:"^\\.\\\\harbour(\\.ps1)?\\s*$",fl:"i",html:"That ran it in its own scope, which is gone now. Put a dot and a space in front: <code>. .\\Harbour.ps1</code>."},{k:"cmd",re:"^\\.\\.\\\\harbour",fl:"i",html:"Almost. The dot needs a space after it: <code>. .\\Harbour.ps1</code>."},{k:"cmd",re:"^\\$reportdir\\s*\\=",fl:"i",html:"That sets it by hand. The task is to load the settings file."}],hints:["First run it normally and type <code>$ReportDir</code>. Empty. Now load it the other way.","Put a dot and a space in front of the path: <code>. .\\Harbour.ps1</code>.","<code>. .\\Harbour.ps1</code>, then <code>$ReportDir</code> shows <code>C:\\Users\\mira\\Reports</code>."],learnHtml:"Run normally, a script gets its own scope, and its variables are gone when it ends. With a dot and a space in front, it runs in your scope, and everything it sets stays.",answer:{cmds:[". C:\\Users\\mira\\Scripts\\Harbour.ps1"]},titleHtml:"<code>Scripts\\Harbour.ps1</code> holds settings for all scripts. Load it so that <code>$ReportDir</code> is set in your own window"},{id:"amp",title:"`Show-Tides.ps1` lies in `C:\\Users\\mira\\Port Tools`, a folder with a space in its name. Run it by its full path. When is high water in the evening?",type:"answer_submitted",prompt:"Time",accept:["19:08","/^\\s*19[:.]08\\s*(h|hrs)?\\s*$/","/Tide table[\\s\\S]*19:08\\s+high/"],see:{t:"Paths with spaces",id:"s-paths-with-spaces"},near:[{k:"cmd",re:`^['"]c:\\\\users\\\\mira\\\\port tools`,fl:"i",html:"That only printed the text back. Put <code>&amp;</code> and a space in front of it."},{k:"cmd",re:"^c:\\\\users\\\\mira\\\\port tools",fl:"i",html:"The space splits the path in two. Put the path in quotes, and <code>&amp;</code> in front."},{k:"ans",v:"06:42",html:"That is the morning. Look at the last line."},{k:"ans",v:"4.6",html:"That is the height. The question asks for the time."}],hints:["Type the path in quotes, so the space does not split it. What happens?","Put <code>&amp;</code> and a space in front of the quoted path.","<code>&amp; &#39;C:\\Users\\mira\\Port Tools\\Show-Tides.ps1&#39;</code>. The evening high water is at <strong>19:08</strong>."],learnHtml:"In quotes, a path is only a string, and PowerShell prints it back. The call operator <code>&amp;</code> says: run this. You need it for every path with a space, and for paths in variables.",answer:{v:"19:08"},titleHtml:"<code>Show-Tides.ps1</code> lies in <code>C:\\Users\\mira\\Port Tools</code>, a folder with a space in its name. Run it by its full path. When is high water in the evening?"},{id:"host",title:"Save the three tide lines in `Reports\\tides.txt`, while the title keeps showing on the screen only",detail:"Redirect the output of the script into the file. Then make the script give the file what it needs.",type:"simulated_state",condition:"wLike(C:\\Users\\mira\\Reports\\tides.txt, /06:42[\\s\\S]*12:55[\\s\\S]*19:08/) && !wLike(C:\\Users\\mira\\Reports\\tides.txt, /Tide table/i) && wLike(C:\\Users\\mira\\Port Tools\\Show-Tides.ps1, /Write-Host\\s+'Tide table/i)",see:{t:"Three kinds of output",id:"s-three-kinds-of-output"},near:[{k:"if",cond:"wLike(C:\\Users\\mira\\Reports\\tides.txt, /Tide table/i)",html:"The title went into the file too. Leave the title line with <code>Write-Host</code>, so it stays on the screen."},{k:"if",cond:"wexists(C:\\Users\\mira\\Reports\\tides.txt) && !wLike(C:\\Users\\mira\\Reports\\tides.txt, /\\d\\d:\\d\\d/)",html:"The file is empty: <code>Write-Host</code> went past it. Change the three time lines to <code>Write-Output</code>."},{k:"cmd",re:"\\*>|6>",fl:"",html:"In Windows PowerShell 5.1 that would catch the host messages too, but it does not fix the script. Change the data lines to <code>Write-Output</code>."}],hints:["Try it first: <code>&amp; &#39;C:\\Users\\mira\\Port Tools\\Show-Tides.ps1&#39; &gt; C:\\Users\\mira\\Reports\\tides.txt</code>, then read the file. It is empty.","Change only the three lines with times from <code>Write-Host</code> to <code>Write-Output</code>. Keep the title line, then save the output again.","In Notepad, turn <code>Write-Host &#39;06:42 ...&#39;</code> and the two lines below it into <code>Write-Output</code>. Then <code>&amp; &#39;C:\\Users\\mira\\Port Tools\\Show-Tides.ps1&#39; &gt; C:\\Users\\mira\\Reports\\tides.txt</code>."],learnHtml:"<code>&gt;</code> saves the output of a script in a file. <code>Write-Host</code> writes past it, straight to the screen. Data must go to <code>Write-Output</code>; messages for the person at the screen may stay with <code>Write-Host</code>.",answer:{cmds:["$t = 'C:\\Users\\mira\\Port Tools\\Show-Tides.ps1'",`(Get-Content $t) -replace "^Write-Host ('\\d)", 'Write-Output $1' | Set-Content $t`,"& $t > C:\\Users\\mira\\Reports\\tides.txt"]},titleHtml:"Save the three tide lines in <code>Reports\\tides.txt</code>, while the title keeps showing on the screen only",detailHtml:"Redirect the output of the script into the file. Then make the script give the file what it needs."}],flags:[],quiz:[{id:"q1",prompt:"The execution policy is `Restricted`. What stops an attacker who can type commands on the laptop?",options:["The policy, because only an administrator can change it","Nothing from the policy: `powershell -ExecutionPolicy Bypass` or pasting the lines is enough","Windows asks for the password of the user","The script is deleted at once"],correct:1,explanation:"Microsoft says it plainly: the execution policy is not a security system. It stops accidents. Logging, AppLocker or WDAC and Defender stop attackers.",promptHtml:"The execution policy is <code>Restricted</code>. What stops an attacker who can type commands on the laptop?",optionsHtml:["The policy, because only an administrator can change it","Nothing from the policy: <code>powershell -ExecutionPolicy Bypass</code> or pasting the lines is enough","Windows asks for the password of the user","The script is deleted at once"],explHtml:"Microsoft says it plainly: the execution policy is not a security system. It stops accidents. Logging, AppLocker or WDAC and Defender stop attackers."},{id:"q2",prompt:"Why does PowerShell want `.\\Hello.ps1` and not just `Hello.ps1`, when you stand in the folder?",options:["PowerShell never runs commands from the current folder by name, so a planted file cannot pose as a real command","Without `.\\` it runs as administrator","`.\\` makes the script faster","It is a bug in Windows"],correct:0,explanation:"Unlike cmd.exe, PowerShell only finds commands in the PATH. A file called `Get-Process.ps1` in Downloads cannot take over when you type Get-Process.",promptHtml:"Why does PowerShell want <code>.\\Hello.ps1</code> and not just <code>Hello.ps1</code>, when you stand in the folder?",optionsHtml:["PowerShell never runs commands from the current folder by name, so a planted file cannot pose as a real command","Without <code>.\\</code> it runs as administrator","<code>.\\</code> makes the script faster","It is a bug in Windows"],explHtml:"Unlike cmd.exe, PowerShell only finds commands in the PATH. A file called <code>Get-Process.ps1</code> in Downloads cannot take over when you type Get-Process."},{id:"q3",prompt:"What is the difference between `.\\Harbour.ps1` and `. .\\Harbour.ps1`?",options:["The second one needs administrator rights","The dot makes PowerShell check the signature","The first runs it in its own scope that is thrown away at the end; the dot runs it in your scope, so its variables and functions stay","None"],correct:2,explanation:"That is dot-sourcing. Use it for files with settings and helper functions. Run real tools without the dot, so they cannot change your variables.",promptHtml:"What is the difference between <code>.\\Harbour.ps1</code> and <code>. .\\Harbour.ps1</code>?",optionsHtml:["The second one needs administrator rights","The dot makes PowerShell check the signature","The first runs it in its own scope that is thrown away at the end; the dot runs it in your scope, so its variables and functions stay","None"],explHtml:"That is dot-sourcing. Use it for files with settings and helper functions. Run real tools without the dot, so they cannot change your variables."},{id:"q4",prompt:"A script prints its results with `Write-Host`. You run `.\\report.ps1 > out.txt`. What is in the file?",options:["An error","Nothing: Write-Host writes to the screen, not to the output that is redirected","Only the first line","All the lines"],correct:1,explanation:"Data goes to Write-Output, or is simply left on a line by itself. Write-Host is for messages that a person should see and a program should not.",promptHtml:"A script prints its results with <code>Write-Host</code>. You run <code>.\\report.ps1 &gt; out.txt</code>. What is in the file?",optionsHtml:["An error","Nothing: Write-Host writes to the screen, not to the output that is redirected","Only the first line","All the lines"],explHtml:"Data goes to Write-Output, or is simply left on a line by itself. Write-Host is for messages that a person should see and a program should not."},{id:"q5",prompt:"A scheduled task runs a backup script that fails, and the task reports 0. What is the most likely mistake?",options:["The execution policy changed it","The script shows an error but never says `exit` with a code other than 0","The task is broken","Exit codes only exist in Linux"],correct:1,explanation:"Whoever starts a script only sees its exit code. Without `exit 1` (or any number but 0) on failure, the task, the monitoring and the next script all believe it worked.",promptHtml:"A scheduled task runs a backup script that fails, and the task reports 0. What is the most likely mistake?",optionsHtml:["The execution policy changed it","The script shows an error but never says <code>exit</code> with a code other than 0","The task is broken","Exit codes only exist in Linux"],explHtml:"Whoever starts a script only sees its exit code. Without <code>exit 1</code> (or any number but 0) on failure, the task, the monitoring and the next script all believe it worked."}],groups:[{title:"Why the script will not run",checks:["scope","bypass","rs"]},{title:"Running scripts",checks:["dot"]},{title:"Parameters",checks:["param","def","vset","mand","shout"]},{title:"Exit codes and scopes",checks:["exit","last","src"]},{title:"Output that can be used",checks:["amp","host"]}],walk:`<ol>
<li><code>.\\Scripts\\Get-DiskReport.ps1</code> is refused. <code>Get-ExecutionPolicy -List</code>: only <strong>LocalMachine</strong> says <code>Restricted</code>.</li>
<li><code>powershell -ExecutionPolicy Bypass -File .\\Scripts\\Get-DiskReport.ps1</code> runs it; <code>Get-ExecutionPolicy</code> still says Restricted.</li>
<li><code>Set-ExecutionPolicy -Scope CurrentUser RemoteSigned</code></li>
<li><code>cd Scripts</code>, <code>Get-DiskReport.ps1</code> (not found, with a Suggestion), then <code>.\\Get-DiskReport.ps1</code>.</li>
<li>Replace the two lines at the top with <code>param([string]$Drive, [int]$WarnPercent = 80)</code>, then <code>.\\Get-DiskReport.ps1 -Drive C -WarnPercent 50</code>.</li>
<li><code>.\\Get-DiskReport.ps1</code>: <strong>D</strong> is 92 percent full.</li>
<li>Add <code>[ValidateSet(&#39;C&#39;,&#39;D&#39;)]</code> in front of <code>[string]$Drive</code>, then <code>.\\Get-DiskReport.ps1 -Drive E</code>: <strong>ParameterArgumentValidationError</strong>.</li>
<li><code>Hello.ps1</code> with <code>param([Parameter(Mandatory)][string]$Name)</code> and <code>&quot;Good morning, $Name&quot;</code>. <code>.\\Hello.ps1</code> asks for the name.</li>
<li>Add <code>[switch]$Shout</code> and <code>if ($Shout) { $text = $text.ToUpper() }</code>. <code>.\\Hello.ps1 -Name Ana -Shout</code></li>
<li><code>Test-Berth.ps1</code> ends with <code>exit 2</code> when the berth is not 1 to 4. <code>.\\Test-Berth.ps1 -Berth 7</code>, then <code>$LASTEXITCODE</code> is 2.</li>
<li><code>.\\Hello.ps1 -Name Ana</code>, then <code>$LASTEXITCODE</code>: still <strong>2</strong>.</li>
<li><code>. .\\Harbour.ps1</code>, then <code>$ReportDir</code> is <code>C:\\Users\\mira\\Reports</code>.</li>
<li><code>&amp; &#39;C:\\Users\\mira\\Port Tools\\Show-Tides.ps1&#39;</code>: evening high water at <strong>19:08</strong>.</li>
<li>Change the three data lines from <code>Write-Host</code> to <code>Write-Output</code>, keep the title as it is, then <code>&amp; &#39;C:\\Users\\mira\\Port Tools\\Show-Tides.ps1&#39; &gt; C:\\Users\\mira\\Reports\\tides.txt</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a <code>.ps1</code> file is, and why Windows refuses to run it at first</li>
<li>What the execution policy really protects, and why attackers laugh at it</li>
<li>How to run a script from the current folder, from a path with spaces, and by dot-sourcing</li>
<li>How to give a script parameters with types, defaults, switches and mandatory values</li>
<li>How to reject bad input, and tell the caller with an exit code</li>
<li>Which of <code>Write-Output</code>, <code>Write-Host</code> and <code>Write-Verbose</code> to use, and why it matters</li>
</ul>
<h2 id="s-what-a-script-is">What a script is</h2>
<p>A PowerShell script is a plain text file whose name ends with <strong>.ps1</strong>. It holds the same lines you would type at the prompt, one after the other. Anything that works at the prompt works in a script, and the other way round.</p>
<pre><code># Get-Uptime.ps1: how long this laptop has been running
$boot = (Get-CimInstance Win32_OperatingSystem).LastBootUpTime
$days = ((Get-Date) - $boot).Days
Write-Output &quot;Up for $days days&quot;
</code></pre>
<p>Lines that start with <code>#</code> are comments. Name scripts like commands, <strong>Verb-Noun</strong> with an approved verb (<code>Get</code>, <code>Set</code>, <code>Test</code>, <code>New</code>...), so that colleagues can guess what they do.</p>
<p>The <code>1</code> in <code>.ps1</code> is not a version. PowerShell 2, 5.1 and 7 all use <code>.ps1</code>.</p>
<h2 id="s-the-execution-policy">The execution policy</h2>
<p>Double-click a <code>.ps1</code> file and it opens in Notepad. Type its path and you get this:</p>
<pre><code>.\\Get-Uptime.ps1 : File C:\\Users\\mira\\Get-Uptime.ps1 cannot be loaded because running
scripts is disabled on this system.
</code></pre>
<p>The <strong>execution policy</strong> decides which scripts PowerShell will load. On Windows 10 and 11 the default is <code>Restricted</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Policy</th>
<th>Runs</th>
</tr>
</thead>
<tbody><tr>
<td><code>Restricted</code></td>
<td>No scripts at all, only typed commands. Default on Windows clients</td>
</tr>
<tr>
<td><code>AllSigned</code></td>
<td>Only scripts signed by a publisher you trust</td>
</tr>
<tr>
<td><code>RemoteSigned</code></td>
<td>Your own scripts; files from the internet only when signed. Default on Windows Server</td>
</tr>
<tr>
<td><code>Unrestricted</code></td>
<td>Everything, with a warning for files from the internet</td>
</tr>
<tr>
<td><code>Bypass</code></td>
<td>Everything, without a warning</td>
</tr>
<tr>
<td><code>Undefined</code></td>
<td>Nothing set in this scope</td>
</tr>
</tbody></table></div>
<p>A policy can be set in five <strong>scopes</strong>. The first one that is not <code>Undefined</code> wins, from top to bottom:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Scope</th>
<th>Set by</th>
<th>Lives</th>
</tr>
</thead>
<tbody><tr>
<td><code>MachinePolicy</code>, <code>UserPolicy</code></td>
<td>Group Policy, usually from the domain admins</td>
<td>Until they change it</td>
</tr>
<tr>
<td><code>Process</code></td>
<td><code>-ExecutionPolicy</code> or <code>-Scope Process</code></td>
<td>Only in this PowerShell window</td>
</tr>
<tr>
<td><code>CurrentUser</code></td>
<td><code>Set-ExecutionPolicy -Scope CurrentUser</code></td>
<td>For this account, no admin needed</td>
</tr>
<tr>
<td><code>LocalMachine</code></td>
<td><code>Set-ExecutionPolicy</code>, as administrator</td>
<td>For everybody on this computer</td>
</tr>
</tbody></table></div>
<pre><code>Get-ExecutionPolicy -List                            every scope
Get-ExecutionPolicy                                  the one that wins
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned  your scripts run, for you only
</code></pre>
<p>&quot;From the internet&quot; means the file carries the <strong>mark of the web</strong>, the <code>Zone.Identifier</code> stream that browsers and mail programs add. You met it in module 4: read the script, then <code>Unblock-File</code>.</p>
<h2 id="s-a-safety-belt-not-a-lock">A safety belt, not a lock</h2>
<p>Microsoft says it in its own help: the execution policy is <strong>not a security system</strong>. It stops you from running a script by accident. It does not stop anyone who wants to run one:</p>
<pre><code>powershell -ExecutionPolicy Bypass -File .\\tool.ps1      one run, no setting changed
Set-ExecutionPolicy -Scope Process Bypass                this window only
Invoke-Expression (Get-Content .\\tool.ps1 -Raw)          the lines, as typed commands
</code></pre>
<p>That is why <code>-ExecutionPolicy Bypass</code> (often shortened to <code>-ep bypass</code> or <code>-exec bypass</code>), together with <code>-WindowStyle Hidden</code> and <code>-EncodedCommand</code>, is one of the most common sights in malicious command lines. To a defender these words are a reason to look closer, not a proof of evil: plenty of installers use them too. What really stops attackers is logging (script block logging, event 4104), application control such as AppLocker or WDAC, and Defender, which scans every script before it runs.</p>
<h2 id="s-running-a-script">Running a script</h2>
<p>PowerShell does <strong>not</strong> run programs or scripts from the current folder by name, even when you stand right next to them. You must say where the file is:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You type</th>
<th>What happens</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get-DiskReport.ps1</code></td>
<td>Not found, with a Suggestion to type <code>.\\Get-DiskReport.ps1</code></td>
</tr>
<tr>
<td><code>.\\Get-DiskReport.ps1</code></td>
<td>Runs. <code>.\\</code> means &quot;in this folder&quot;</td>
</tr>
<tr>
<td><code>.\\Get-DiskReport</code></td>
<td>Runs too; the <code>.ps1</code> may be left out</td>
</tr>
<tr>
<td><code>C:\\Users\\mira\\Scripts\\Get-DiskReport.ps1</code></td>
<td>Runs, from anywhere</td>
</tr>
</tbody></table></div>
<p>The reason is safety. cmd.exe looks in the current folder first, so a file called <code>ping.bat</code> in your Downloads would run instead of the real ping. In PowerShell, a planted <code>Get-Process.ps1</code> never takes over the name of a real command.</p>
<h2 id="s-paths-with-spaces">Paths with spaces</h2>
<p>A path with a space needs quotes. But a quoted path on its own is only a string, and PowerShell prints it back to you. The <strong>call operator</strong> <code>&amp;</code> turns the string into a command:</p>
<pre><code>&#39;C:\\Users\\mira\\Port Tools\\Show-Tides.ps1&#39;      prints the text
&amp; &#39;C:\\Users\\mira\\Port Tools\\Show-Tides.ps1&#39;    runs the script
&amp; $path -Name Ana                              also works with a variable, and with parameters
</code></pre>
<h2 id="s-dot-sourcing">Dot-sourcing</h2>
<p>A script normally runs in its own <strong>scope</strong>. Its variables and functions live while it runs and are thrown away at the end. That protects your window from whatever the script does.</p>
<p>Sometimes you want to keep them: a file of settings, or a library of helper functions. Then you <strong>dot-source</strong> it, with a dot and a space in front:</p>
<pre><code>.\\Harbour.ps1      runs, and $Site is gone again afterwards
. .\\Harbour.ps1    runs in your scope: $Site, $ReportDir and $Crane stay
</code></pre>
<p>Scripts dot-source their helpers too: <code>. &quot;$PSScriptRoot\\Harbour.ps1&quot;</code> loads a file from the folder of the script itself, wherever it was started from.</p>
<h2 id="s-parameters">Parameters</h2>
<p>Values that change from run to run should not be written into the script. A <code>param()</code> block turns them into parameters, just like the ones of a cmdlet. It must be the first statement of the script; only comments may stand before it.</p>
<pre><code>param(
    [string]$Drive,
    [int]$WarnPercent = 80
)
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>$Drive</code></td>
<td>The parameter is called <code>-Drive</code></td>
</tr>
<tr>
<td><code>[string]</code>, <code>[int]</code></td>
<td>The type. PowerShell converts the value or refuses it: <code>-WarnPercent abc</code> is an error</td>
</tr>
<tr>
<td><code>= 80</code></td>
<td>The default, when the caller does not give one</td>
</tr>
<tr>
<td>Order</td>
<td>Without names, values are taken by position: <code>.\\Get-DiskReport.ps1 C 50</code></td>
</tr>
</tbody></table></div>
<p>Callers may shorten the names as long as they stay unique: <code>-Dr C -W 50</code>. In scripts that others read, write them in full.</p>
<h2 id="s-mandatory-parameters-and-switches">Mandatory parameters and switches</h2>
<pre><code>param(
    [Parameter(Mandatory)]
    [string]$Name,

    [switch]$Shout
)
</code></pre>
<p>A <strong>mandatory</strong> parameter must be given. When it is missing, PowerShell does not run the script with an empty value; it stops and asks:</p>
<pre><code>cmdlet Hello.ps1 at command pipeline position 1
Supply values for the following parameters:
Name:
</code></pre>
<p>When nobody can answer, as in <code>powershell -NonInteractive</code>, the way many scheduled jobs run, the script fails instead of doing half a job. That is exactly what you want.</p>
<p>A <strong>switch</strong> is a parameter without a value. It is <code>$true</code> when the caller writes it and <code>$false</code> when not: <code>.\\Hello.ps1 -Name Ana -Shout</code>. Never give a switch a default of <code>$true</code>; nobody could switch it off.</p>
<h2 id="s-checking-input">Checking input</h2>
<p>Check what comes in before the script does anything with it. Validation attributes do it for you, with a clear error message:</p>
<pre><code>[ValidateSet(&#39;C&#39;,&#39;D&#39;)]
[string]$Drive
</code></pre>
<pre><code>Cannot validate argument on parameter &#39;Drive&#39;. The argument &quot;E&quot; does not belong to the set
&quot;C,D&quot; specified by the ValidateSet attribute.
</code></pre>
<p>Other attributes of the same family are <code>[ValidateRange(1,99)]</code>, <code>[ValidatePattern(&#39;^\\d{6}$&#39;)]</code> and <code>[ValidateNotNullOrEmpty()]</code>. A bonus of <code>ValidateSet</code>: Tab completes the allowed values.</p>
<p>When a rule is too special for an attribute, check it yourself with <code>if</code>, say what is wrong, and stop with an exit code.</p>
<h2 id="s-args">$args</h2>
<p>A script without a <code>param()</code> block still receives what you type after its name, in the automatic array <strong>$args</strong>:</p>
<pre><code># Show-Args.ps1
&quot;You gave me $($args.Count) values&quot;
foreach ($a in $args) { &quot;[$a]&quot; }
</code></pre>
<p><code>.\\Show-Args.ps1 &#39;berth 4&#39; crane</code> counts two: quotes hold words together, as in bash. <code>$args</code> has no names, types or checks, so use it only for quick throwaway scripts.</p>
<h2 id="s-exit-codes">Exit codes</h2>
<p>Like every program, a script ends with an <strong>exit code</strong>: 0 for success, anything else for a problem. Whoever started it reads it: a scheduled task shows it as Last Run Result, another script reads it from <code>$LASTEXITCODE</code>.</p>
<pre><code>if ($Berth -lt 1 -or $Berth -gt 4) {
    Write-Warning &quot;There is no berth $Berth. Use 1 to 4.&quot;
    exit 2
}
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You type</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>exit 2</code> in a script</td>
<td>Ends the script at once, with code 2</td>
</tr>
<tr>
<td><code>$LASTEXITCODE</code></td>
<td>The code of the last script that called <code>exit</code>, or of the last program like <code>ping.exe</code></td>
</tr>
<tr>
<td><code>$?</code></td>
<td><code>True</code> or <code>False</code>: did the last command work?</td>
</tr>
</tbody></table></div>
<p>Careful: <code>$LASTEXITCODE</code> only changes when a script says <code>exit</code> or a program ends. A script that simply runs to its last line leaves the old number in place. Scripts that others call should therefore end every path with a clear <code>exit</code>.</p>
<h2 id="s-three-kinds-of-output">Three kinds of output</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Goes to</th>
<th>Can be piped and saved</th>
</tr>
</thead>
<tbody><tr>
<td><code>Write-Output &#39;x&#39;</code>, or just <code>&#39;x&#39;</code> on a line</td>
<td>The output of the script</td>
<td>Yes</td>
</tr>
<tr>
<td><code>Write-Host &#39;x&#39;</code></td>
<td>The screen, with colours if you like</td>
<td>No</td>
</tr>
<tr>
<td><code>Write-Verbose &#39;x&#39;</code></td>
<td>Nowhere, unless verbose messages are switched on</td>
<td>No</td>
</tr>
<tr>
<td><code>Write-Warning &#39;x&#39;</code></td>
<td>The screen, as <code>WARNING: x</code></td>
<td>No</td>
</tr>
</tbody></table></div>
<p>Rule of thumb: <strong>data</strong> goes to the output, <strong>messages for a person</strong> go to the host. A report that uses <code>Write-Host</code> for its results cannot be saved with <code>&gt;</code>, filtered with <code>Where-Object</code> or read by another script.</p>
<p><code>Write-Verbose</code> is for details you only want while you look for a problem. Switch it on for your window with <code>$VerbosePreference = &#39;Continue&#39;</code>, and off again with <code>&#39;SilentlyContinue&#39;</code>. In advanced scripts, which start with <code>[CmdletBinding()]</code> above <code>param()</code>, the caller asks for them with <code>-Verbose</code>.</p>
<h2 id="s-writing-a-script">Writing a script</h2>
<p>Two ways are enough for this lab:</p>
<pre><code>notepad .\\Hello.ps1                 opens it in Notepad, or offers to create it
Set-Content .\\Hello.ps1 @&#39;
param([string]$Name)
&quot;Hello, $Name&quot;
&#39;@
</code></pre>
<p>The block between <code>@&#39;</code> and <code>&#39;@</code> is a <strong>here-string</strong>: many lines, taken exactly as they are, without expanding <code>$Name</code>. Each <code>@&#39;</code> must be the last thing on its line, and <code>&#39;@</code> the first thing on its own line. <code>Get-Content</code> shows what you wrote. Windows PowerShell 5.1 reads a script without a byte order mark as ANSI, so keep scripts in plain English letters, or save them as UTF-8 with BOM.</p>
`,module:"05-scripting",rabbits:[{id:"l09-fifteen-ways",title:"Fifteen ways around one setting",story:"Microsoft's own help says that the execution policy is not a security system. In 2014 the penetration tester Scott Sutherland listed fifteen ways around it, from pasting the lines to piping them into Invoke-Expression. Not one of them needs an administrator.",clue:"While the policy still says Restricted, hand the lines of a script to `Invoke-Expression`.",when:"tried(/invoke-expression|\\biex\\b/i)",link:["About execution policies","https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies"],clueHtml:"While the policy still says Restricted, hand the lines of a script to <code>Invoke-Expression</code>."},{id:"l09-ps1-forever",title:"Waiting for .ps2",story:"The 1 in .ps1 was meant to leave room: if a new PowerShell ever had to break old scripts, its files would get a new ending. Version 2 came in 2009, then 3, 4, 5.1 and 7. None broke enough, and they all still read .ps1.",clue:"Look for a script that ends with .ps2 or a higher number.",when:"tried(/\\.ps[2-9]\\b/i)",link:["PowerShell","https://en.wikipedia.org/wiki/PowerShell"],clueHtml:"Look for a script that ends with .ps2 or a higher number."},{id:"l09-notepad-log",title:"Notepad keeps a diary",story:"Write .LOG in capitals on the first line of a text file and save it. From then on, Windows Notepad adds the time and date at the end each time it opens that file. The trick is decades old, and F5 puts the same stamp anywhere you like.",clue:"Open one of your scripts in Notepad, and press F5 inside it.",when:"tried(/^notepad(\\.exe)?\\s+\\S*\\.ps1/i)",link:["Windows Notepad","https://en.wikipedia.org/wiki/Windows_Notepad"],clueHtml:"Open one of your scripts in Notepad, and press F5 inside it."}]},{schema_version:1,id:"10-powershell-logic",title:"PowerShell logic, loops and objects",summary:"Decide, repeat and count. Turn a gate log and a weighing list into tables, counts and reports that a colleague or another program can read.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["powershell","scripting","loops","hash tables","csv","json"],objectives:["Compare and filter with the right operator and know when case matters","Decide with if and switch and repeat with every kind of loop","Count with hash tables and build objects in a loop","Sort group and measure objects","Save results as CSV and JSON that others can trust"],standards:{mitre_attack:["T1059.001"],nist:["NICE K0068","SP 800-53 AU-6"]},lesson:"lesson.md",desktop:{machine:"win",term:"powershell",apps:["powershell","editor","files","guide"],open:["powershell"],files:[{path:"C:\\Users\\mira\\Documents\\arrivals.log",owner:"mira",age:0,content:`# Arrivals at the Harbourline terminal, typed in by the gate office
2026-11-16 04:40 Tug Kestrel     berth 1
2026-11-16 06:10 MV Solveig      berth 2
2026-11-16 09:25 Barge Tern 7    berth 4
2026-11-16 13:45 MV Aurelia      berth 1
2026-11-16 21:05 MV Brightwater  berth 3
2026-11-17 05:30 MV Northwind    berth 3
2026-11-17 07:50 TUG Osprey      berth 2
2026-11-17 11:15 MV Lindqvist    berth 2
2026-11-17 19:20 MV Corvina      berth 2
# night shift, gate office 2
2026-11-18 01:35 Pilot Gannet    berth 4
2026-11-18 04:55 MV Halcyon      berth 1
2026-11-18 10:40 Tug Kestrel     berth 1
2026-11-18 16:05 MV Saltmarsh    berth 2
2026-11-18 22:30 MV Aurelia      berth 4
`},{path:"C:\\Users\\mira\\Documents\\containers.csv",owner:"mira",age:0,content:`container,berth,declared_t,weighed_t
HLXU 448120,4,21.4,21.6
HLXU 448133,4,19.8,19.5
MSKU 902114,2,24.0,26.1
TGHU 310457,1,9.8,9.7
HLXU 451002,3,18.2,20.3
CMAU 778210,2,27.5,28.4
HLXU 448190,4,12.6,12.4
TCLU 662931,1,30.1,30.9
MSKU 903377,3,8.4,9.6
HLXU 452260,2,22.0,22.0
`},{path:"C:\\Users\\mira\\Reports",dir:!0,owner:"mira",age:40}]},checks:[{id:"filter",title:"`Documents\\arrivals.log` lists the arrivals of three days. How many went to berth 4? Filter the lines with one comparison operator",type:"answer_submitted",prompt:"Arrivals",accept:["3","three"],see:{t:"Operators on a collection",id:"s-operators-on-a-collection"},near:[{k:"ans",v:"4",html:"Did you count a line that only contains a 4 somewhere? Filter with <code>-like &#39;*berth 4&#39;</code>."},{k:"ans",v:"1",html:"<code>-like</code> without a star wants the whole line to be the pattern. Use <code>&#39;*berth 4&#39;</code>."},{k:"cmd",re:"-eq\\s+'?\\*?berth 4",fl:"i",html:"<code>-eq</code> compares the whole line. For a pattern use <code>-like &#39;*berth 4&#39;</code>."},{k:"cmd",re:"^\\(?\\$?\\w*\\s*-like\\s+'berth 4'",fl:"i",html:"Without a star, the line must be exactly &quot;berth 4&quot;. Write <code>&#39;*berth 4&#39;</code>."}],hints:["Read the log into a variable: <code>$lines = Get-Content Documents\\arrivals.log</code>. Every line ends with the berth.","<code>-like</code> with a star in front: <code>$lines -like &#39;*berth 4&#39;</code>.","<code>($lines -like &#39;*berth 4&#39;).Count</code> gives <strong>3</strong>."],learnHtml:"<code>Get-Content</code> gives the lines of a file as a collection. Put a collection on the left of a comparison, and it returns only the items that match. <code>.Count</code> then says how many.",answer:{v:"3"},titleHtml:"<code>Documents\\arrivals.log</code> lists the arrivals of three days. How many went to berth 4? Filter the lines with one comparison operator"},{id:"case",title:"Somebody typed one vessel type in capital letters. Find it with a case-sensitive operator. Which vessel is it?",type:"answer_submitted",prompt:"Vessel",accept:["Tug Osprey","osprey"],see:{t:"Large and small letters",id:"s-large-and-small-letters"},near:[{k:"ans",v:"tug kestrel",html:"Kestrel is written <code>Tug</code>, with small letters. Use <code>-cmatch &#39;TUG&#39;</code>."},{k:"cmd",re:"-match\\s+'TUG'",fl:"",html:"<code>-match</code> ignores case, so it finds all tugs. Put a <code>c</code> in front: <code>-cmatch</code>."}],hints:["With <code>-match &#39;TUG&#39;</code> you get every tug. Which operator cares about case?","<code>(Get-Content Documents\\arrivals.log) -cmatch &#39;TUG&#39;</code>","<code>-cmatch &#39;TUG&#39;</code> finds one line: <strong>TUG Osprey</strong>."],learnHtml:"All comparison operators ignore case unless you add a <strong>c</strong>: <code>-ceq</code>, <code>-clike</code>, <code>-cmatch</code>. That is how you find a typing mistake, a hash in the wrong case or a Linux file name.",answer:{v:"Tug Osprey"},titleHtml:"Somebody typed one vessel type in capital letters. Find it with a case-sensitive operator. Which vessel is it?"},{id:"shift",title:"Go through the log line by line. Skip the comment lines, and print every arrival with its shift: `night` before 06:00, `day` until 18:00, `evening` after that",detail:"Use `if`, `elseif` and `else`. The time is always at the same place in the line.",type:"simulated_state",condition:"said(/\\belseif\\b/i, /^(?![\\s\\S]*#)(?=[\\s\\S]*04:40[^\\n]*night)(?=[\\s\\S]*06:10[^\\n]*day)(?=[\\s\\S]*21:05[^\\n]*evening)(?=[\\s\\S]*22:30[^\\n]*evening)/i)",see:{t:"if, elseif and else",id:"s-if-elseif-and-else"},near:[{k:"if",cond:"said(/\\belseif\\b/i, /#/)",html:"The comment lines are still in the output. Skip them first: <code>if ($l -like &#39;#*&#39;) { continue }</code>."},{k:"cmd",re:"\\belse\\s*if\\b",fl:"i",html:"In PowerShell it is one word: <code>elseif</code>."},{k:"cmd",re:"\\$time\\s*<\\s*'?\\d",fl:"",html:"<code>&lt;</code> is not a comparison here. Write <code>-lt</code>."}],hints:["Loop with <code>foreach ($l in Get-Content Documents\\arrivals.log) { ... }</code>. The time is <code>$l.Substring(11, 5)</code>.","Start the loop with <code>if ($l -like &#39;#*&#39;) { continue }</code>. Then <code>if ($time -lt &#39;06:00&#39;) { ... } elseif ($time -lt &#39;18:00&#39;) { ... } else { ... }</code>, and print the line with the shift.","<code>foreach ($l in Get-Content Documents\\arrivals.log) { if ($l -like &#39;#*&#39;) { continue }; $time = $l.Substring(11, 5); if ($time -lt &#39;06:00&#39;) { $s = &#39;night&#39; } elseif ($time -lt &#39;18:00&#39;) { $s = &#39;day&#39; } else { $s = &#39;evening&#39; }; &quot;$l $s&quot; }</code>"],learnHtml:"<code>if</code> tests the conditions from the top and runs only the first block that is true. Times written as <code>HH:mm</code> compare correctly as text, so <code>&#39;05:30&#39; -lt &#39;06:00&#39;</code> is True. <code>continue</code> skips the comment lines.",answer:{cmds:["foreach ($l in Get-Content Documents\\arrivals.log) {","    if ($l -like '#*') { continue }","    $time = $l.Substring(11, 5)","    if ($time -lt '06:00') { $shift = 'night' }","    elseif ($time -lt '18:00') { $shift = 'day' }","    else { $shift = 'evening' }",'    "$time $($l.Substring(17, 16)) $shift"',"}"]},titleHtml:"Go through the log line by line. Skip the comment lines, and print every arrival with its shift: <code>night</code> before 06:00, <code>day</code> until 18:00, <code>evening</code> after that",detailHtml:"Use <code>if</code>, <code>elseif</code> and <code>else</code>. The time is always at the same place in the line."},{id:"night",title:"How many arrivals came in the night shift?",type:"answer_submitted",prompt:"Arrivals",accept:["4","four"],see:{t:"if, elseif and else",id:"s-if-elseif-and-else"},near:[{k:"ans",v:"5",html:"Did a comment line slip in? Skip lines that start with <code>#</code>."},{k:"ans",v:"3",html:"05:30 is also before 06:00. Count again."}],hints:["Count the lines that your loop marked <code>night</code>.","A counter: <code>$n = 0</code> before the loop, <code>$n++</code> in the night branch, <code>$n</code> at the end.","04:40, 05:30, 01:35 and 04:55: <strong>4</strong> arrivals."],learnHtml:"Once each line has its shift, counting is one more <code>if</code>. Or let <code>Where-Object</code> count for you.",answer:{v:"4"},titleHtml:"How many arrivals came in the night shift?"},{id:"kind",title:"Sort the vessels with `switch -Wildcard`: `MV` is a ship, `Tug` a tug. How many arrivals are neither?",type:"answer_submitted",prompt:"Arrivals",accept:["2","two"],see:{t:"switch",id:"s-switch"},near:[{k:"ans",v:"3",html:"<code>TUG Osprey</code> is a tug too: <code>-Wildcard</code> ignores case unless you add <code>-CaseSensitive</code>."},{k:"ans",v:"4",html:"The two comment lines landed in <code>default</code>. Skip lines that start with <code>#</code>."},{k:"ans",v:"0",html:"Did you switch on the whole line? It starts with the date. Use <code>$l.Substring(17)</code>."}],hints:["Inside the loop: <code>switch -Wildcard ($l.Substring(17)) { &#39;MV*&#39; { ... } &#39;Tug*&#39; { ... } default { ... } }</code>.","Count in the default branch: <code>$n = 0</code> before the loop, <code>default { $n++ }</code>. Skip the comment lines.","The barge Tern 7 and the pilot boat Gannet: <strong>2</strong>. <code>TUG Osprey</code> counts as a tug, because switch ignores case."],learnHtml:"<code>switch -Wildcard</code> compares with <code>*</code> patterns, like <code>-like</code>, and ignores case unless you add <code>-CaseSensitive</code>. <code>default</code> catches everything that no case took. The vessel starts at position 17 of the line.",answer:{v:"2"},titleHtml:"Sort the vessels with <code>switch -Wildcard</code>: <code>MV</code> is a ship, <code>Tug</code> a tug. How many arrivals are neither?"},{id:"count",title:"Count the arrivals per berth in a hash table. Print it sorted, one line per berth, like `berth 2: 5 arrivals`",type:"simulated_state",condition:"said(/getenumerator|\\.keys|foreach/i, /berth 1: 4 arrivals[\\s\\S]*berth 2: 5 arrivals[\\s\\S]*berth 3: 2 arrivals[\\s\\S]*berth 4: 3 arrivals/i)",see:{t:"Hash tables",id:"s-hash-tables"},near:[{k:"cmd",re:"^\\$count\\s*$",fl:"i",html:"That is the table itself, in no particular order. Sort its pairs: <code>$count.GetEnumerator() | Sort-Object Name</code>."},{k:"if",cond:"said(/getenumerator|foreach/i, /berth berth/i)",html:"The key already contains the word berth. Use <code>&#39;{0}: {1} arrivals&#39;</code>, or capture only the number."}],hints:["<code>$count = @{}</code>. In the loop, <code>if ($l -match &#39;berth (\\d)$&#39;) { $count[$Matches[1]]++ }</code>.","Then <code>$count.GetEnumerator() | Sort-Object Name | ForEach-Object { &#39;berth {0}: {1} arrivals&#39; -f $_.Key, $_.Value }</code>.","Run the loop, then the line above. Berth 2 is the busiest with 5."],learnHtml:"A hash table holds one counter per key. <code>$count[$b]++</code> creates the key the first time and adds one after that. <code>GetEnumerator()</code> hands out the pairs, so that you can sort them and print them with <code>-f</code>.",answer:{cmds:["$count = @{}","foreach ($l in Get-Content Documents\\arrivals.log) {","    if ($l -match 'berth (\\d)$') { $count[$Matches[1]]++ }","}","$count.GetEnumerator() | Sort-Object Name | ForEach-Object { 'berth {0}: {1} arrivals' -f $_.Key, $_.Value }"]},titleHtml:"Count the arrivals per berth in a hash table. Print it sorted, one line per berth, like <code>berth 2: 5 arrivals</code>"},{id:"rows",title:"Turn every arrival into an object with `Date`, `Time`, `Vessel` and `Berth` (only the number), and save them all as `Reports\\arrivals.csv` without a type line",type:"simulated_state",condition:'wLike(C:\\Users\\mira\\Reports\\arrivals.csv, /^"Date","Time","Vessel","Berth"\\r?\\n/) && wLike(C:\\Users\\mira\\Reports\\arrivals.csv, /"2026-11-18","22:30","MV Aurelia","4"/) && wLike(C:\\Users\\mira\\Reports\\arrivals.csv, /"Tug Kestrel","1"/) && !wLike(C:\\Users\\mira\\Reports\\arrivals.csv, /#TYPE|night shift|"Berth"[\\s\\S]*""/i)',see:{t:"Building objects",id:"s-building-objects"},near:[{k:"if",cond:"wLike(C:\\Users\\mira\\Reports\\arrivals.csv, /#TYPE/)",html:"The first line is <code>#TYPE ...</code>. Export again with <code>-NoTypeInformation</code>."},{k:"if",cond:"wLike(C:\\Users\\mira\\Reports\\arrivals.csv, /night shift|Arrivals at/i)",html:"A comment line became a row. Skip lines that start with <code>#</code>."},{k:"if",cond:'wLike(C:\\Users\\mira\\Reports\\arrivals.csv, /"berth \\d"/i)',html:"The berth should be only the number. Use <code>[int]$l.Substring(39)</code>, or capture the digit with <code>-match</code>."},{k:"cmd",re:"\\+=\\s*\\[pscustomobject\\]",fl:"i",html:"That works, but <code>+=</code> copies the whole array each round. Assign the loop instead: <code>$rows = foreach (...) { ... }</code>."}],hints:["In the loop, after skipping comments: <code>[pscustomobject]@{ Date = $l.Substring(0, 10); Time = $l.Substring(11, 5); Vessel = $l.Substring(17, 16).Trim(); Berth = [int]$l.Substring(39) }</code>.","<code>$rows = foreach ($l in Get-Content Documents\\arrivals.log) { ... }</code>, then <code>$rows | Export-Csv Reports\\arrivals.csv -NoTypeInformation</code>.","Build <code>$rows</code> as above, export it with <code>-NoTypeInformation</code>, and check with <code>Get-Content Reports\\arrivals.csv</code>."],learnHtml:"Assign a loop to a variable, and everything it leaves on the output is collected. <code>[pscustomobject]@{ ... }</code> makes one row with named columns, in the order you write them. <code>-NoTypeInformation</code> keeps the <code>#TYPE</code> line out of the file.",answer:{cmds:["$rows = foreach ($l in Get-Content Documents\\arrivals.log) {","    if ($l -like '#*') { continue }","    [pscustomobject]@{","        Date   = $l.Substring(0, 10)","        Time   = $l.Substring(11, 5)","        Vessel = $l.Substring(17, 16).Trim()","        Berth  = [int]$l.Substring(39)","    }","}","$rows | Export-Csv Reports\\arrivals.csv -NoTypeInformation"]},titleHtml:"Turn every arrival into an object with <code>Date</code>, <code>Time</code>, <code>Vessel</code> and <code>Berth</code> (only the number), and save them all as <code>Reports\\arrivals.csv</code> without a type line"},{id:"group",title:"Read your CSV back with `Import-Csv` and group it by vessel. How many different vessels came?",type:"answer_submitted",prompt:"Vessels",accept:["12","twelve"],see:{t:"Sorting, grouping and measuring",id:"s-sorting-grouping-and-measuring"},near:[{k:"ans",v:"14",html:"That is the number of arrivals. Two vessels came twice. Count the groups."},{k:"ans",v:"2",html:"That is how many came twice. The question asks for all different vessels."}],hints:["<code>Import-Csv Reports\\arrivals.csv | Group-Object Vessel</code>","Put it in brackets and ask for <code>.Count</code>.","<code>(Import-Csv Reports\\arrivals.csv | Group-Object Vessel).Count</code> gives <strong>12</strong>. Tug Kestrel and MV Aurelia came twice."],learnHtml:"<code>Import-Csv</code> turns each line back into an object, with the header as property names. <code>Group-Object</code> puts equal values together; the number of groups is the number of different values.",answer:{v:"12"},titleHtml:"Read your CSV back with <code>Import-Csv</code> and group it by vessel. How many different vessels came?"},{id:"svc",title:"The same tools work on Windows itself. Group the services of this laptop by their start type. How many start automatically?",type:"answer_submitted",prompt:"Services",accept:["19"],see:{t:"Sorting, grouping and measuring",id:"s-sorting-grouping-and-measuring"},near:[{k:"ans",v:"21",html:"That is the number of services running now. The task asks for the start type."},{k:"ans",v:"8",html:"That is Manual."}],hints:["<code>Get-Service | Group-Object StartType</code>","Read the Count of the group called Automatic.","There are <strong>19</strong> services with Automatic."],learnHtml:"<code>Get-Service</code> gives objects too, and <code>StartType</code> is one of their properties. Grouping by it shows how a computer starts in one look, and a list to compare with next month.",answer:{v:"19"},titleHtml:"The same tools work on Windows itself. Group the services of this laptop by their start type. How many start automatically?"},{id:"sort",title:"`Documents\\containers.csv` holds the weighing list of the cranes. Import it and sort it by `weighed_t`, heaviest first, as it comes. Which container ends up on top?",type:"answer_submitted",prompt:"Container",accept:["TGHU 310457","TGHU310457"],see:{t:"CSV and JSON",id:"s-csv-and-json"},near:[{k:"ans",v:"tclu 662931",html:"That is the right answer to a better question. Sort as it comes, without a conversion, and look again."},{k:"ans",v:"msku 903377",html:"That is the second. Look at the first row."}],hints:["<code>Import-Csv Documents\\containers.csv | Sort-Object weighed_t -Descending</code>","Read the first row, and its weight. Is it really the heaviest?","It is <strong>TGHU 310457</strong> with 9.7 t, the lightest but one. With <code>Sort-Object { [double]$_.weighed_t } -Descending</code> TCLU 662931 comes first, as it should."],learnHtml:"A CSV file has no types: every value that <code>Import-Csv</code> reads is text. Text is sorted letter by letter, so &quot;9.7&quot; comes after &quot;30.9&quot;, because 9 comes after 3.",answer:{v:"TGHU 310457"},titleHtml:"<code>Documents\\containers.csv</code> holds the weighing list of the cranes. Import it and sort it by <code>weighed_t</code>, heaviest first, as it comes. Which container ends up on top?"},{id:"first",title:"The port accepts up to 5 percent more than the declared weight. Walk through the list in its order and stop at the first container that weighs more. Which is it?",type:"answer_submitted",prompt:"Container",accept:["MSKU 902114","MSKU902114"],see:{t:"break and continue",id:"s-break-and-continue"},near:[{k:"ans",v:"hlxu 448120",html:"It weighs 0.2 t more, less than 5 percent. Compare with declared times 1.05."},{k:"ans",v:"hlxu 451002",html:"That one is overweight too, but it comes later in the file. Stop at the first."},{k:"ans",v:"cmau 778210",html:"28.4 against 27.5 is only 3 percent. Use 1.05, and compare numbers."}],hints:["<code>foreach ($c in Import-Csv Documents\\containers.csv) { ... }</code>, with an <code>if</code> inside.","The test: <code>[double]$c.weighed_t -gt [double]$c.declared_t * 1.05</code>. In the <code>if</code>: print <code>$c.container</code>, then <code>break</code>.","The first one in the file is <strong>MSKU 902114</strong>: 26.1 t instead of 24.0."],learnHtml:"<code>break</code> leaves a loop at once. With <code>[double]</code> the text from the CSV becomes a number, and the test is &quot;weighed more than declared times 1.05&quot;.",answer:{v:"MSKU 902114"},titleHtml:"The port accepts up to 5 percent more than the declared weight. Walk through the list in its order and stop at the first container that weighs more. Which is it?"},{id:"report",title:"Build an object for every overweight container, with `Container`, `Berth`, `Declared`, `Weighed` and `OverPct`, and save them as `Reports\\overweight.csv` without a type line",detail:"OverPct is how many percent too heavy it is, rounded to one decimal.",type:"simulated_state",condition:'wLike(C:\\Users\\mira\\Reports\\overweight.csv, /^"Container","Berth","Declared","Weighed","OverPct"\\r?\\n/) && wLike(C:\\Users\\mira\\Reports\\overweight.csv, /"MSKU 902114"[\\s\\S]*"HLXU 451002"[\\s\\S]*"MSKU 903377"/) && !wLike(C:\\Users\\mira\\Reports\\overweight.csv, /#TYPE|CMAU|TCLU|HLXU 448120/)',see:{t:"Building objects",id:"s-building-objects"},near:[{k:"if",cond:"wLike(C:\\Users\\mira\\Reports\\overweight.csv, /CMAU|TCLU/)",html:"Containers within 5 percent are in the file. Compare as numbers: <code>[double]$c.weighed_t -gt [double]$c.declared_t * 1.05</code>."},{k:"if",cond:"wLike(C:\\Users\\mira\\Reports\\overweight.csv, /#TYPE/)",html:"Export again with <code>-NoTypeInformation</code>."}],hints:["In a loop over the CSV: <code>$d = [double]$c.declared_t; $w = [double]$c.weighed_t</code>, and an <code>if ($w -gt $d * 1.05)</code>.","In the <code>if</code>: <code>[pscustomobject]@{ Container = $c.container; Berth = [int]$c.berth; Declared = $d; Weighed = $w; OverPct = [math]::Round(($w / $d - 1) * 100, 1) }</code>. Collect it in <code>$over</code>.","<code>$over = foreach (...) { ... }</code>, then <code>$over | Export-Csv Reports\\overweight.csv -NoTypeInformation</code>."],learnHtml:"A report has columns that a reader understands. Convert once, at the start of each round, and keep numbers as numbers: then sorting, JSON and Excel all work.",answer:{cmds:["$over = foreach ($c in Import-Csv Documents\\containers.csv) {","    $d = [double]$c.declared_t","    $w = [double]$c.weighed_t","    if ($w -gt $d * 1.05) {","        [pscustomobject]@{ Container = $c.container; Berth = [int]$c.berth; Declared = $d; Weighed = $w; OverPct = [math]::Round(($w / $d - 1) * 100, 1) }","    }","}","$over | Export-Csv Reports\\overweight.csv -NoTypeInformation"]},titleHtml:"Build an object for every overweight container, with <code>Container</code>, <code>Berth</code>, <code>Declared</code>, <code>Weighed</code> and <code>OverPct</code>, and save them as <code>Reports\\overweight.csv</code> without a type line",detailHtml:"OverPct is how many percent too heavy it is, rounded to one decimal."},{id:"json",title:"The planning system of the terminal reads JSON. Save the same objects as `Reports\\overweight.json`",type:"simulated_state",condition:'wLike(C:\\Users\\mira\\Reports\\overweight.json, /"Container"\\s*:\\s*"MSKU 903377"/) && wLike(C:\\Users\\mira\\Reports\\overweight.json, /"OverPct"\\s*:\\s*\\d/) && !wLike(C:\\Users\\mira\\Reports\\overweight.json, /CMAU|TCLU/)',see:{t:"CSV and JSON",id:"s-csv-and-json"},near:[{k:"cmd",re:"export-csv.*\\.json",fl:"i",html:"That writes CSV with a .json name. Use <code>ConvertTo-Json</code>, then <code>Set-Content</code>."},{k:"cmd",re:"convertto-json\\s*>\\s*",fl:"i",html:"That works too, in UTF-16 in Windows PowerShell 5.1. <code>Set-Content</code> writes plainer text."}],hints:["You already have the objects in <code>$over</code>. Pipe them to <code>ConvertTo-Json</code>.","<code>$over | ConvertTo-Json | Set-Content Reports\\overweight.json</code>","Run <code>$over | ConvertTo-Json | Set-Content Reports\\overweight.json</code>, then read the file."],learnHtml:"<code>ConvertTo-Json</code> turns objects into JSON text, the language of web services and most other programs. Unlike CSV, it keeps numbers as numbers. <code>Set-Content</code> writes the text to a file.",answer:{cmds:["$over | ConvertTo-Json | Set-Content Reports\\overweight.json"]},titleHtml:"The planning system of the terminal reads JSON. Save the same objects as <code>Reports\\overweight.json</code>"},{id:"total",title:"How many tonnes too much do the overweight containers weigh together? Let `Measure-Object` add it up",type:"answer_submitted",prompt:"Tonnes",accept:["5.4","/^5[.,]4(0+\\d*)?\\s*(t|tonnes?)?$/"],see:{t:"Sorting, grouping and measuring",id:"s-sorting-grouping-and-measuring"},near:[{k:"ans",v:"75.9",html:"That is how much they weigh altogether. The question asks for how much too much."},{k:"ans",v:"6.4",html:"Count again: 26.1 minus 24.0, 20.3 minus 18.2, and 9.6 minus 8.4."}],hints:["<code>$over | ForEach-Object { $_.Weighed - $_.Declared }</code> gives the three differences.","Add <code>| Measure-Object -Sum</code> and read Sum.","2.1 + 2.1 + 1.2 is <strong>5.4</strong> tonnes."],learnHtml:"<code>Measure-Object -Sum</code> adds up numbers that come down the pipeline. Work out the difference for each container first, with <code>ForEach-Object</code>.",answer:{v:"5.4"},titleHtml:"How many tonnes too much do the overweight containers weigh together? Let <code>Measure-Object</code> add it up"}],flags:[],quiz:[{id:"q1",prompt:"What does `'MV Solveig','Tug Kestrel','MV Corvina' -like 'MV*'` return?",options:["The two lines that match","True","False","An error, -like needs one value on the left"],correct:0,explanation:"With a collection on the left, a comparison operator becomes a filter and returns the items that match. With one value it returns True or False.",promptHtml:"What does <code>&#39;MV Solveig&#39;,&#39;Tug Kestrel&#39;,&#39;MV Corvina&#39; -like &#39;MV*&#39;</code> return?",optionsHtml:["The two lines that match","True","False","An error, -like needs one value on the left"],explHtml:"With a collection on the left, a comparison operator becomes a filter and returns the items that match. With one value it returns True or False."},{id:"q2",prompt:"`'HLXU' -eq 'hlxu'` gives True. What makes the comparison case-sensitive?",options:["`-strict`","`-eqc`","`-ieq`","`-ceq`"],correct:3,explanation:"Every comparison operator has a `c` version (`-ceq`, `-clike`, `-cmatch`, `-ccontains`) and an `i` version that says out loud that case does not matter.",promptHtml:"<code>&#39;HLXU&#39; -eq &#39;hlxu&#39;</code> gives True. What makes the comparison case-sensitive?",optionsHtml:["<code>-strict</code>","<code>-eqc</code>","<code>-ieq</code>","<code>-ceq</code>"],explHtml:"Every comparison operator has a <code>c</code> version (<code>-ceq</code>, <code>-clike</code>, <code>-cmatch</code>, <code>-ccontains</code>) and an <code>i</code> version that says out loud that case does not matter."},{id:"q3",prompt:"You sort an imported CSV by a weight column and 9.7 comes before 30.9. Why?",options:["Descending sorts the wrong way","The file is not saved as UTF-8","Import-Csv gives every value as text, and as text 9 comes after 3","Sort-Object is broken"],correct:2,explanation:"A CSV file has no types. Convert while sorting, `Sort-Object { [double]$_.weighed_t }`, or build objects with real numbers first.",promptHtml:"You sort an imported CSV by a weight column and 9.7 comes before 30.9. Why?",optionsHtml:["Descending sorts the wrong way","The file is not saved as UTF-8","Import-Csv gives every value as text, and as text 9 comes after 3","Sort-Object is broken"],explHtml:"A CSV file has no types. Convert while sorting, <code>Sort-Object { [double]$_.weighed_t }</code>, or build objects with real numbers first."},{id:"q4",prompt:"Why use `Export-Csv -NoTypeInformation` in Windows PowerShell 5.1?",options:["It makes the file smaller by half","It encrypts the file","Without it the first line is `#TYPE ...`, which Excel and most other programs do not expect","It is needed to write numbers"],correct:2,explanation:"PowerShell 7 leaves the type line out by default. In 5.1 you have to ask, or the first line of your report is noise.",promptHtml:"Why use <code>Export-Csv -NoTypeInformation</code> in Windows PowerShell 5.1?",optionsHtml:["It makes the file smaller by half","It encrypts the file","Without it the first line is <code>#TYPE ...</code>, which Excel and most other programs do not expect","It is needed to write numbers"],explHtml:"PowerShell 7 leaves the type line out by default. In 5.1 you have to ask, or the first line of your report is noise."},{id:"q5",prompt:"Which is the best way to count how often each berth appears in a log?",options:["Write the lines into a file and count them by hand","One variable per berth","A hash table with the berth as key and the count as value, or Group-Object","A for loop from 1 to 4 for each line"],correct:2,explanation:"`$count[$berth]++` creates the key the first time and adds one after that. `Group-Object` does the same in one line when you have objects.",promptHtml:"Which is the best way to count how often each berth appears in a log?",optionsHtml:["Write the lines into a file and count them by hand","One variable per berth","A hash table with the berth as key and the count as value, or Group-Object","A for loop from 1 to 4 for each line"],explHtml:"<code>$count[$berth]++</code> creates the key the first time and adds one after that. <code>Group-Object</code> does the same in one line when you have objects."}],groups:[{title:"Compare and decide",checks:["filter","case","shift","night","kind","count"]},{title:"Objects and reports",checks:["rows","group","svc"]},{title:"The weighing list",checks:["sort","first","report","json","total"]}],walk:`<ol>
<li><code>((Get-Content Documents\\arrivals.log) -like &#39;*berth 4&#39;).Count</code>: <strong>3</strong>.</li>
<li><code>(Get-Content Documents\\arrivals.log) -cmatch &#39;TUG&#39;</code>: <strong>TUG Osprey</strong>.</li>
<li><code>foreach ($l in Get-Content Documents\\arrivals.log) { if ($l -like &#39;#*&#39;) { continue }; $time = $l.Substring(11, 5); if ($time -lt &#39;06:00&#39;) { $s = &#39;night&#39; } elseif ($time -lt &#39;18:00&#39;) { $s = &#39;day&#39; } else { $s = &#39;evening&#39; }; &quot;$l $s&quot; }</code></li>
<li>Four of them are night: <strong>4</strong>.</li>
<li><code>switch -Wildcard ($l.Substring(17)) { &#39;MV*&#39; {} &#39;Tug*&#39; {} default { $n++ } }</code> in the same loop: <strong>2</strong> (the barge and the pilot boat).</li>
<li><code>$count = @{}</code>, then <code>foreach ($l in ...) { if ($l -match &#39;berth (\\d)$&#39;) { $count[$Matches[1]]++ } }</code>, then <code>$count.GetEnumerator() | Sort-Object Name | ForEach-Object { &#39;berth {0}: {1} arrivals&#39; -f $_.Key, $_.Value }</code>.</li>
<li>Build <code>[pscustomobject]@{ Date = ...; Time = ...; Vessel = ...; Berth = [int]... }</code> in a loop into <code>$rows</code>, then <code>$rows | Export-Csv Reports\\arrivals.csv -NoTypeInformation</code>.</li>
<li><code>(Import-Csv Reports\\arrivals.csv | Group-Object Vessel).Count</code>: <strong>12</strong>.</li>
<li><code>Get-Service | Group-Object StartType</code>: <strong>19</strong> Automatic.</li>
<li><code>Import-Csv Documents\\containers.csv | Sort-Object weighed_t -Descending</code>: <strong>TGHU 310457</strong> with 9.7 t, sorted as text.</li>
<li><code>foreach ($c in Import-Csv Documents\\containers.csv) { if ([double]$c.weighed_t -gt [double]$c.declared_t * 1.05) { $c.container; break } }</code>: <strong>MSKU 902114</strong>.</li>
<li>Build objects for the three overweight containers in <code>$over</code>, then <code>$over | Export-Csv Reports\\overweight.csv -NoTypeInformation</code>.</li>
<li><code>$over | ConvertTo-Json | Set-Content Reports\\overweight.json</code></li>
<li><code>$over | ForEach-Object { $_.Weighed - $_.Declared } | Measure-Object -Sum</code>: <strong>5.4</strong> tonnes.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which comparison operator to use, and when large and small letters matter</li>
<li>How one operator filters a whole collection</li>
<li>How to decide with <code>if</code> and <code>switch</code>, and repeat with every kind of loop</li>
<li>How to count with a hash table</li>
<li>How to build your own objects in a loop, then sort, group and measure them</li>
<li>How to save a report as CSV and JSON, and why a CSV forgets what a number is</li>
</ul>
<h2 id="s-comparison-operators">Comparison operators</h2>
<p>PowerShell does not use <code>=</code>, <code>&lt;</code> or <code>&gt;</code> to compare. <code>=</code> assigns, and <code>&gt;</code> redirects into a file. Comparisons are words with a dash:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Operator</th>
<th>True when</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>-eq</code>, <code>-ne</code></td>
<td>equal, not equal</td>
<td><code>$berth -eq 4</code></td>
</tr>
<tr>
<td><code>-gt</code>, <code>-ge</code>, <code>-lt</code>, <code>-le</code></td>
<td>greater, greater or equal, less, less or equal</td>
<td><code>$weight -gt 30</code></td>
</tr>
<tr>
<td><code>-like</code>, <code>-notlike</code></td>
<td>matches a wildcard pattern: <code>*</code> any text, <code>?</code> one character</td>
<td><code>$name -like &#39;MV*&#39;</code></td>
</tr>
<tr>
<td><code>-match</code>, <code>-notmatch</code></td>
<td>matches a regular expression; the parts land in <code>$Matches</code></td>
<td><code>$line -match &#39;berth (\\d)&#39;</code></td>
</tr>
<tr>
<td><code>-contains</code>, <code>-notcontains</code></td>
<td>the collection on the left holds the value on the right</td>
<td><code>$open -contains 3</code></td>
</tr>
<tr>
<td><code>-in</code>, <code>-notin</code></td>
<td>the value on the left is in the collection on the right</td>
<td><code>3 -in $open</code></td>
</tr>
</tbody></table></div>
<pre><code>&#39;HLXU 448120&#39; -match &#39;^(\\w{4}) (\\d{6})$&#39;    True
$Matches[1]                                 HLXU
$Matches[2]                                 448120
</code></pre>
<p>Strings are compared as text, letter by letter. That works for times written as <code>HH:mm</code>, because <code>&#39;05:30&#39; -lt &#39;06:00&#39;</code> compares the same way as the clock. It does not work for numbers stored as text: <code>&#39;9.7&#39; -gt &#39;30.9&#39;</code> is True.</p>
<h2 id="s-large-and-small-letters">Large and small letters</h2>
<p>By default every comparison ignores case: <code>&#39;Berth&#39; -eq &#39;berth&#39;</code> is True. Put a <strong>c</strong> after the dash to make it case-sensitive, or an <strong>i</strong> to say out loud that case does not matter.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Ignores case</th>
<th>Case-sensitive</th>
</tr>
</thead>
<tbody><tr>
<td><code>-eq</code>, <code>-ieq</code></td>
<td><code>-ceq</code></td>
</tr>
<tr>
<td><code>-like</code>, <code>-ilike</code></td>
<td><code>-clike</code></td>
</tr>
<tr>
<td><code>-match</code>, <code>-imatch</code></td>
<td><code>-cmatch</code></td>
</tr>
<tr>
<td><code>-contains</code></td>
<td><code>-ccontains</code></td>
</tr>
</tbody></table></div>
<p>Case matters for passwords and hashes, for Linux file names, and when you look for a typing mistake like <code>TUG</code> among <code>Tug</code>.</p>
<h2 id="s-operators-on-a-collection">Operators on a collection</h2>
<p>Put a collection on the left, and a comparison stops returning True or False. It returns the items that match. That makes it a filter without a loop:</p>
<pre><code>$lines = Get-Content arrivals.log
$lines -like &#39;*berth 4&#39;                 only the lines that end with berth 4
($lines -like &#39;*berth 4&#39;).Count         how many
1, 5, 9, 12 -gt 4                       5, 9, 12
$lines -notmatch &#39;^#&#39;                   everything but the comments
</code></pre>
<p>The same filter with a cmdlet is <code>$lines | Where-Object { $_ -like &#39;*berth 4&#39; }</code>. The operator is shorter and faster, <code>Where-Object</code> works on any property of any object.</p>
<h2 id="s-if-elseif-and-else">if, elseif and else</h2>
<pre><code>if ($time -lt &#39;06:00&#39;) {
    $shift = &#39;night&#39;
} elseif ($time -lt &#39;18:00&#39;) {
    $shift = &#39;day&#39;
} else {
    $shift = &#39;evening&#39;
}
</code></pre>
<p>PowerShell tests from the top and runs only the first block whose condition is true. Combine conditions with <code>-and</code>, <code>-or</code> and <code>-not</code> (or <code>!</code>): <code>if ($berth -lt 1 -or $berth -gt 4)</code>.</p>
<p>Values that count as false: <code>$false</code>, <code>0</code>, <code>&#39;&#39;</code>, <code>$null</code> and an empty collection. Everything else is true, also the string <code>&#39;False&#39;</code>.</p>
<h2 id="s-switch">switch</h2>
<p><code>switch</code> compares one value, or every item of a collection, with a list of cases:</p>
<pre><code>switch -Wildcard ($vessel) {
    &#39;MV*&#39;   { &#39;ship&#39; }
    &#39;Tug*&#39;  { &#39;tug&#39; }
    default { &#39;other&#39; }
}
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th>Compares with</th>
</tr>
</thead>
<tbody><tr>
<td><code>switch ($x)</code></td>
<td>equality, ignoring case</td>
</tr>
<tr>
<td><code>switch -Wildcard ($x)</code></td>
<td><code>*</code> and <code>?</code> patterns, like <code>-like</code></td>
</tr>
<tr>
<td><code>switch -Regex ($x)</code></td>
<td>regular expressions, with <code>$Matches</code>, like <code>-match</code></td>
</tr>
<tr>
<td><code>switch -CaseSensitive</code></td>
<td>add it to any of them</td>
</tr>
<tr>
<td><code>{ $_ -gt 30 }</code> as a case</td>
<td>any test you write; <code>$_</code> is the value</td>
</tr>
</tbody></table></div>
<p>Two things surprise people who know other languages. First, <strong>every</strong> matching case runs, not just the first one; end a case with <code>break</code> when one is enough. Second, give <code>switch</code> a collection, and it runs once for each item: <code>switch -Regex (Get-Content arrivals.log) { ... }</code> is a loop over the file.</p>
<h2 id="s-loops">Loops</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Loop</th>
<th>Use it for</th>
</tr>
</thead>
<tbody><tr>
<td><code>foreach ($l in $lines) { }</code></td>
<td>Each item of a collection you already have. The fastest</td>
</tr>
<tr>
<td><code>$lines | ForEach-Object { $_ }</code></td>
<td>Items that come down a pipeline, one by one, also from huge files</td>
</tr>
<tr>
<td><code>$lines.ForEach({ $_ })</code></td>
<td>A short form of the same, on a collection</td>
</tr>
<tr>
<td><code>for ($i = 0; $i -lt 10; $i++) { }</code></td>
<td>Counting, or when you need the position</td>
</tr>
<tr>
<td><code>while ($x -lt 10) { }</code></td>
<td>Repeat as long as a condition is true; maybe never</td>
</tr>
<tr>
<td><code>do { } until ($ok)</code></td>
<td>Run at least once, stop when the condition becomes true</td>
</tr>
<tr>
<td><code>do { } while ($more)</code></td>
<td>Run at least once, go on while the condition is true</td>
</tr>
</tbody></table></div>
<pre><code>foreach ($n in 1..3) { $n * 2 }          2 4 6
1..3 | ForEach-Object { $_ * 2 }         2 4 6
(1..3).ForEach({ $_ * 2 })               2 4 6
for ($i = 0; $i -lt $lines.Count; $i++) { &quot;{0}: {1}&quot; -f ($i + 1), $lines[$i] }
</code></pre>
<p>Do not confuse the statement <code>foreach</code> with <code>ForEach-Object</code>, whose short alias is also <code>foreach</code>. At the start of a line with <code>(... in ...)</code> it is the statement; after a <code>|</code> it is the cmdlet.</p>
<h2 id="s-break-and-continue">break and continue</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>In a loop</th>
<th>In a switch</th>
</tr>
</thead>
<tbody><tr>
<td><code>continue</code></td>
<td>Skip the rest of this round, go on with the next item</td>
<td>Skip to the next item of the switch</td>
</tr>
<tr>
<td><code>break</code></td>
<td>Leave the loop</td>
<td>Leave the switch</td>
</tr>
</tbody></table></div>
<pre><code>foreach ($l in Get-Content arrivals.log) {
    if ($l -like &#39;#*&#39;) { continue }       comment: skip it
    if ($l -like &#39;*berth 9&#39;) { break }    no such berth: stop reading
    $l
}
</code></pre>
<p>In <code>ForEach-Object</code> these words do not do what you expect: <code>break</code> stops the whole pipeline, and to skip one item you write <code>return</code>. Use the <code>foreach</code> statement when you need them.</p>
<h2 id="s-hash-tables">Hash tables</h2>
<p>A <strong>hash table</strong> stores pairs of a key and a value. It answers &quot;what belongs to this key?&quot; at once, however many pairs it holds.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You type</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>$count = @{}</code></td>
<td>An empty table</td>
</tr>
<tr>
<td><code>$agent = @{ &#39;MV Solveig&#39; = &#39;Nordkap Lines&#39;; &#39;MV Aurelia&#39; = &#39;Tidewell&#39; }</code></td>
<td>A table with two pairs</td>
</tr>
<tr>
<td><code>$count[&#39;2&#39;] = 1</code> or <code>$count.Add(&#39;2&#39;, 1)</code></td>
<td>A new pair. <code>.Add</code> refuses a key that exists</td>
</tr>
<tr>
<td><code>$count[&#39;2&#39;]++</code></td>
<td>Adds one. A missing key counts as 0 first</td>
</tr>
<tr>
<td><code>$count[&#39;2&#39;]</code> or <code>$count.&#39;2&#39;</code></td>
<td>The value</td>
</tr>
<tr>
<td><code>$count.ContainsKey(&#39;2&#39;)</code></td>
<td>True or False</td>
</tr>
<tr>
<td><code>$count.Remove(&#39;2&#39;)</code></td>
<td>Takes the pair out</td>
</tr>
<tr>
<td><code>$count.Keys</code>, <code>$count.Values</code>, <code>$count.Count</code></td>
<td>All keys, all values, how many pairs</td>
</tr>
</tbody></table></div>
<p>A table does not keep its order. To loop over it in order, take its pairs with <code>GetEnumerator()</code> and sort them:</p>
<pre><code>foreach ($e in $count.GetEnumerator() | Sort-Object Name) {
    &#39;berth {0}: {1} arrivals&#39; -f $e.Key, $e.Value
}
</code></pre>
<p><code>[ordered]@{ ... }</code> makes a table that keeps the order in which you added the keys.</p>
<h2 id="s-building-objects">Building objects</h2>
<p>For a report, a table of text lines is not enough. Build an <strong>object</strong> for each row, with named properties, and collect them all in one variable:</p>
<pre><code>$rows = foreach ($l in Get-Content arrivals.log) {
    if ($l -like &#39;#*&#39;) { continue }
    [pscustomobject]@{
        Date   = $l.Substring(0, 10)
        Time   = $l.Substring(11, 5)
        Vessel = $l.Substring(17, 16).Trim()
        Berth  = [int]$l.Substring(39)
    }
}
</code></pre>
<p>Whatever a loop leaves on the output is collected when you assign the loop to a variable. That is simpler and much faster than <code>$rows += ...</code> in every round, which copies the whole array each time. The properties appear in the order you write them, and <code>[int]</code> makes the berth a real number.</p>
<h2 id="s-sorting-grouping-and-measuring">Sorting, grouping and measuring</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You type</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>$rows | Sort-Object Berth, Time</code></td>
<td>Sorted by berth, then by time</td>
</tr>
<tr>
<td><code>$rows | Sort-Object Time -Descending</code></td>
<td>Last first</td>
</tr>
<tr>
<td><code>$rows | Sort-Object { [double]$_.Weight }</code></td>
<td>Sorted by a value you work out, here as a number</td>
</tr>
<tr>
<td><code>$rows | Group-Object Berth</code></td>
<td>One group per berth, with <code>Count</code>, <code>Name</code> and the rows in <code>Group</code></td>
</tr>
<tr>
<td><code>$rows | Group-Object Berth -NoElement</code></td>
<td>Only the counts</td>
</tr>
<tr>
<td><code>$rows | Measure-Object</code></td>
<td>How many</td>
</tr>
<tr>
<td><code>$rows | Measure-Object Weight -Sum -Average -Maximum</code></td>
<td>Totals of one property</td>
</tr>
<tr>
<td><code>$rows | Select-Object -First 3</code></td>
<td>The first three</td>
</tr>
</tbody></table></div>
<p><code>Get-Service | Group-Object StartType</code> is the same idea on Windows itself: how many services start automatically, by hand, or never.</p>
<h2 id="s-csv-and-json">CSV and JSON</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You type</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>$rows | Export-Csv report.csv -NoTypeInformation</code></td>
<td>One line per object, a header with the property names</td>
</tr>
<tr>
<td><code>Import-Csv report.csv</code></td>
<td>Objects again, one per line</td>
</tr>
<tr>
<td><code>$rows | ConvertTo-Json</code></td>
<td>JSON text, for programs and web services</td>
</tr>
<tr>
<td><code>$rows | ConvertTo-Json | Set-Content report.json</code></td>
<td>The same, in a file</td>
</tr>
<tr>
<td><code>Get-Content report.json -Raw | ConvertFrom-Json</code></td>
<td>Objects again</td>
</tr>
</tbody></table></div>
<p>Two traps. In Windows PowerShell 5.1, <code>Export-Csv</code> writes a first line <code>#TYPE System.Management.Automation.PSCustomObject</code> unless you add <code>-NoTypeInformation</code>. And a CSV file has no types: everything <code>Import-Csv</code> reads is <strong>text</strong>. Sort or compare such values as text and <code>9.7</code> comes after <code>30.9</code>. Convert them with <code>[int]</code> or <code>[double]</code> first.</p>
<p>JSON keeps numbers as numbers, and it can nest. <code>ConvertTo-Json</code> stops at a depth of 2 by default; give <code>-Depth 5</code> for deeper objects.</p>
<h2 id="s-formatting-text-with-f">Formatting text with -f</h2>
<p>The format operator <code>-f</code> puts values into a template. <code>{0}</code> is the first value, <code>{1}</code> the second:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Template</th>
<th>Values</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td><code>&#39;{0} is at berth {1}&#39;</code></td>
<td><code>&#39;MV Aurelia&#39;, 4</code></td>
<td><code>MV Aurelia is at berth 4</code></td>
</tr>
<tr>
<td><code>&#39;{0:N1} t&#39;</code></td>
<td><code>26.14</code></td>
<td><code>26.1 t</code></td>
</tr>
<tr>
<td><code>&#39;{0:P0}&#39;</code></td>
<td><code>0.875</code></td>
<td><code>88 %</code></td>
</tr>
<tr>
<td><code>&#39;{0,-12}|{1,5}&#39;</code></td>
<td><code>&#39;berth&#39;, 42</code></td>
<td><code>berth       |   42</code></td>
</tr>
<tr>
<td><code>&#39;{0:D3}&#39;</code></td>
<td><code>7</code></td>
<td><code>007</code></td>
</tr>
</tbody></table></div>
<p>After the comma comes a width (negative means left-aligned), after the colon a format: <code>N</code> with decimals, <code>P</code> percent, <code>D</code> digits.</p>
`,module:"05-scripting",rabbits:[{id:"l10-napoli",title:"The ship that weighed its cargo",story:"When the MSC Napoli was beached off Devon in 2007, investigators weighed the containers that came off her deck. About one in five was more than three tonnes away from its declared weight. Since 2016 a SOLAS rule says that every export container must be weighed before it is loaded.",clue:"Play a stricter port: compare with the declared weight times 1.03 instead of 1.05.",when:"tried(/\\*\\s*1\\.0[0-4]\\d*\\b/)",link:["MSC Napoli","https://en.wikipedia.org/wiki/MSC_Napoli"],clueHtml:"Play a stricter port: compare with the declared weight times 1.03 instead of 1.05."},{id:"l10-good-not-evil",title:"For good, not evil",story:"Douglas Crockford, who made JSON popular, put one extra line into the licence of his code: the software shall be used for good, not evil. Lawyers at IBM asked for an exception. He gave them one: IBM may use it for evil.",clue:"Read your JSON file back into objects.",when:"tried(/convertfrom-json/i)",link:["Douglas Crockford","https://en.wikipedia.org/wiki/Douglas_Crockford"],clueHtml:"Read your JSON file back into objects."},{id:"l10-csv-1972",title:"Older than the PC",story:"Values separated by commas were read by an IBM Fortran compiler in 1972, nine years before the IBM PC. A standard for the format only came in 2005, RFC 4180, and programs still differ on quotes, line ends and the separator.",clue:"Save a CSV with semicolons between the values, the way Excel expects it in much of Europe.",when:"tried(/-delimiter/i)",link:["Comma-separated values","https://en.wikipedia.org/wiki/Comma-separated_values"],clueHtml:"Save a CSV with semicolons between the values, the way Excel expects it in much of Europe."}]},{schema_version:1,id:"11-advanced-functions",title:"Advanced functions and errors",summary:"Turn a quick function into a tool that behaves like a real cmdlet, with checked parameters, pipeline input and objects, and handle errors so that one failure does not stop the whole job.",track:"core",difficulty:"advanced",estimated_minutes:45,tags:["powershell","scripting","functions","error handling","jobs"],objectives:["Build an advanced function with typed and checked parameters","Take input from the pipeline with begin process and end","Return objects that other commands can sort and filter","Tell terminating from non-terminating errors and catch them on purpose","Run slow work as a background job"],standards:{mitre_attack:["T1059.001","T1046","T1021.006"],nist:["NICE K0068","SP 800-53 SI-11"]},lesson:"lesson.md",desktop:{machine:"win",term:"powershell",apps:["powershell","psadmin","editor","files","guide"],open:["powershell"],policy:{exec:{LocalMachine:"RemoteSigned"}},users:{marcus:{full:"Marcus Webb",pw:"harbour2024",last:"412d",set:"700d",desc:"Left the company in October 2025"},jonas:{full:"Jonas Berg",pw:"Crane-Lift-31",last:"40d",set:"90d",desc:"Crane contractor"},oldkiosk:{full:"",pw:"Kiosk-Lobby-9",last:"300d",set:"500d",on:!1,desc:"Lobby kiosk",replaced:null}},files:[{path:"C:\\Scripts\\Tools.ps1",content:`# Tools for the Harbourline IT team.
# Write your functions here, save, then load them into PowerShell with:
#   . C:\\Scripts\\Tools.ps1
`,age:5,owner:"mira"},{path:"C:\\Scripts\\hosts.txt",content:`web01
files01
mail
printer2
dc01
`,age:5,owner:"mira"},{path:"C:\\Scripts\\evidence.txt",content:`C:\\Windows\\System32\\drivers\\etc\\hosts
C:\\Users\\mira\\Documents\\gate-log.txt
C:\\Users\\Public\\notes-old.txt
C:\\ProgramData\\Harbourline\\agent.log
C:\\Users\\mira\\Documents\\shift-notes.txt
`,age:1,owner:"mira"},{path:"C:\\Users\\mira\\Documents\\gate-log.txt",content:`06:02 north gate open
06:40 truck HLX-221 in
07:15 truck HLX-221 out
`,age:1},{path:"C:\\Users\\mira\\Documents\\shift-notes.txt",content:`Night shift: camera 3 offline 02:10 to 02:25. Ticket 2311.
`,age:1},{path:"C:\\ProgramData\\Harbourline\\agent.log",content:`2026-11-18 02:10 agent: camera 3 lost
2026-11-18 02:25 agent: camera 3 back
`,age:1,acl:["system:F","admins:F"]}]},checks:[{id:"plain",title:"Write a plain function `Test-Port` with two parameters, a computer and a port, that answers True or False. Ask it about web01 on port 443",detail:"`Test-NetConnection` with `-InformationLevel Quiet` gives just True or False.",type:"simulated_state",condition:"said(/^\\s*Test-Port\\b.*web01/i, /^\\s*True\\s*$/m)",see:{t:"From a plain function to an advanced one",id:"s-from-a-plain-function-to-an-advanced-one"},near:[{k:"cmd",re:"^function\\s+Test-Port",fl:"i",html:"The function exists now. Call it: <code>Test-Port web01 443</code>."},{k:"cmd",re:"^Test-Port\\s+web01\\s*$",fl:"i",html:"It needs the port as well: <code>Test-Port web01 443</code>."},{k:"cmd",re:"^function\\s+(Check|Scan|Probe)-",fl:"i",html:"That works, but it is not an approved verb. A function that answers True or False starts with <code>Test</code>."}],hints:["Start with <code>function Test-Port { param(...) ... }</code>. The two parameters are <code>$ComputerName</code> and <code>$Port</code>.","Inside: <code>Test-NetConnection $ComputerName -Port $Port -InformationLevel Quiet</code>.","<code>function Test-Port { param([string]$ComputerName, [int]$Port) Test-NetConnection $ComputerName -Port $Port -InformationLevel Quiet }</code>, then <code>Test-Port web01 443</code>. It prints True."],learnHtml:"A function gives a name to lines you type often. <code>param()</code> lists what it needs. <code>Test-NetConnection</code> already knows how to try a port; your function only makes it shorter and gives a plain True or False.",answer:{cmds:["function Test-Port { param([string]$ComputerName, $Port) Test-NetConnection $ComputerName -Port $Port -InformationLevel Quiet }","Test-Port web01 443"]},titleHtml:"Write a plain function <code>Test-Port</code> with two parameters, a computer and a port, that answers True or False. Ask it about web01 on port 443",detailHtml:"<code>Test-NetConnection</code> with <code>-InformationLevel Quiet</code> gives just True or False."},{id:"type",title:"Give `$Port` the type `[int]` and call `Test-Port web01 -Port https`. To which .NET type can PowerShell not convert https?",type:"answer_submitted",prompt:"Type",accept:["System.Int32","Int32","[System.Int32]"],see:{t:"Parameters",id:"s-parameters"},near:[{k:"ans",v:"int",html:"That is the short name you wrote. The error gives the full .NET name."},{k:"ans",v:"String",html:"That is what you gave it. Which type did it want?"},{k:"ans",v:"System.String",html:"That is the type of &quot;https&quot;. Read which type it could not convert to."}],hints:["Define the function again with <code>[int]$Port</code>, then call it with a word as the port.","<code>Test-Port web01 -Port https</code>, and read the part after &quot;to type&quot;.","It cannot convert &quot;https&quot; to type <strong>System.Int32</strong>, which is what <code>[int]</code> stands for."],learnHtml:"A type in front of a parameter is a check that costs nothing. PowerShell tries to convert the value, and when it cannot, it stops before your code runs and names the type it wanted.",answer:{v:"System.Int32"},titleHtml:"Give <code>$Port</code> the type <code>[int]</code> and call <code>Test-Port web01 -Port https</code>. To which .NET type can PowerShell not convert https?"},{id:"must",title:"Make it an advanced function with `[CmdletBinding()]`, and make `-ComputerName` mandatory. Call `Test-Port` with nothing at all",detail:"PowerShell should ask you for the computer instead of failing.",type:"simulated_state",condition:"said(/^\\s*Test-Port\\s*$/i, /Supply values for the following parameters/)",see:{t:"From a plain function to an advanced one",id:"s-from-a-plain-function-to-an-advanced-one"},near:[{k:"cmd",re:"Mandatory\\s*=\\s*\\$false",fl:"i",html:"That says the opposite. <code>[Parameter(Mandatory)]</code> alone means required."},{k:"cmd",re:"^Test-Port\\s+\\S",fl:"i",html:"Call it with nothing at all, so that PowerShell has to ask."}],hints:["Write <code>[CmdletBinding()]</code> just before <code>param(</code>, and <code>[Parameter(Mandatory)]</code> just before <code>[string]$ComputerName</code>.","Then call <code>Test-Port</code> alone. PowerShell asks: &quot;ComputerName:&quot;. Type web01 and press Enter.","<code>function Test-Port { [CmdletBinding()] param([Parameter(Mandatory)][string]$ComputerName, [int]$Port = 443) Test-NetConnection $ComputerName -Port $Port -InformationLevel Quiet }</code>, then <code>Test-Port</code>."],learnHtml:"<code>[CmdletBinding()]</code> makes the function advanced, and <code>[Parameter(Mandatory)]</code> makes a parameter required. A missing value is no longer an empty string that fails later: PowerShell asks for it right away.",answer:{cmds:["function Test-Port { [CmdletBinding()] param([Parameter(Mandatory)][string]$ComputerName, [int]$Port = 443) Test-NetConnection $ComputerName -Port $Port -InformationLevel Quiet }","Test-Port"]},titleHtml:"Make it an advanced function with <code>[CmdletBinding()]</code>, and make <code>-ComputerName</code> mandatory. Call <code>Test-Port</code> with nothing at all",detailHtml:"PowerShell should ask you for the computer instead of failing."},{id:"set",title:"Replace `-Port` with `-Service`, which only takes ssh, smb, http, https or rdp, and https by default. Prove that `-Service telnet` is refused",type:"simulated_state",condition:"said(/Test-Port.*-Service\\s+telnet/i, /does not belong to the set/) && said(/^\\s*Test-Port\\b(?!.*telnet)/i, /^\\s*(True|False)\\s*$/m)",see:{t:"Parameters",id:"s-parameters"},near:[{k:"if",cond:"said(/-Service\\s+telnet/i, /does not belong to the set/)",html:"telnet is refused. Now call it once with a service that is allowed, like <code>Test-Port web01 -Service ssh</code>."},{k:"cmd",re:"ValidateSet\\(\\s*ssh",fl:"i",html:"The values need quotes: <code>[ValidateSet(&#39;ssh&#39;, &#39;smb&#39;, &#39;http&#39;, &#39;https&#39;, &#39;rdp&#39;)]</code>."}],hints:["Replace <code>[int]$Port = 443</code> with <code>[ValidateSet(&#39;ssh&#39;, &#39;smb&#39;, &#39;http&#39;, &#39;https&#39;, &#39;rdp&#39;)][string]$Service = &#39;https&#39;</code>.","Inside, <code>$ports = @{ ssh = 22; smb = 445; http = 80; https = 443; rdp = 3389 }</code> and <code>$ports[$Service]</code> give the number. Call it once with a good service and once with telnet.","Define it, then <code>Test-Port web01 -Service ssh</code> (True) and <code>Test-Port web01 -Service telnet</code> (refused)."],learnHtml:"People do not remember port numbers, but they know the names. <code>[ValidateSet()]</code> lists the values you allow, so typos and strange ideas are refused at the door, and a hash table turns the name into the port.",answer:{cmds:["function Test-Port { [CmdletBinding()] param([Parameter(Mandatory)][string]$ComputerName, [ValidateSet('ssh', 'smb', 'http', 'https', 'rdp')][string]$Service = 'https') $ports = @{ ssh = 22; smb = 445; http = 80; https = 443; rdp = 3389 }; Test-NetConnection $ComputerName -Port $ports[$Service] -InformationLevel Quiet }","Test-Port web01 -Service ssh","Test-Port web01 -Service telnet"]},titleHtml:"Replace <code>-Port</code> with <code>-Service</code>, which only takes ssh, smb, http, https or rdp, and https by default. Prove that <code>-Service telnet</code> is refused"},{id:"pipe",title:"Let `-ComputerName` take values from the pipeline, but do not add a `process` block yet. Pipe `'web01','files01','mail'` into it. How many answers come back?",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"The pipeline: begin, process and end",id:"s-the-pipeline-begin-process-and-end"},near:[{k:"ans",v:"3",html:"That is what you would expect, and what a process block gives you. Without one, count again."},{k:"ans",v:"0",html:"Pipe the three names in and count the True and False lines."}],hints:["Change the attribute to <code>[Parameter(Mandatory, ValueFromPipeline)]</code> and leave the body as it is.","Then <code>&#39;web01&#39;,&#39;files01&#39;,&#39;mail&#39; | Test-Port</code>, and count the lines.","Only <strong>1</strong> answer comes back: the one for mail, the last name."],learnHtml:"<code>[Parameter(Mandatory, ValueFromPipeline)]</code> lets the parameter take objects from the pipeline. But a function body without blocks runs only once, after everything has arrived. See for yourself.",answer:{v:"1"},titleHtml:"Let <code>-ComputerName</code> take values from the pipeline, but do not add a <code>process</code> block yet. Pipe <code>&#39;web01&#39;,&#39;files01&#39;,&#39;mail&#39;</code> into it. How many answers come back?"},{id:"proc",title:"Put the work into a `process` block, and give back one object per computer with ComputerName, Service, Port and Open. Pipe the three names again",type:"simulated_state",condition:"said(/\\|\\s*Test-Port/i, /ComputerName[\\s\\S]*Open[\\s\\S]*web01[\\s\\S]*files01[\\s\\S]*mail/)",see:{t:"The pipeline: begin, process and end",id:"s-the-pipeline-begin-process-and-end"},near:[{k:"cmd",re:"^\\s*\\.\\s*\\S*Tools\\.ps1",fl:"i",html:"The file is loaded. Now pipe the three names into <code>Test-Port</code>."},{k:"cmd",re:"^C:\\\\Scripts\\\\Tools\\.ps1|^\\.\\\\Tools\\.ps1",fl:"i",html:"Without the dot and the space in front, the functions vanish when the script ends. Load it with <code>. C:\\Scripts\\Tools.ps1</code>."},{k:"if",cond:"said(/\\|\\s*Test-Port/i, /^\\s*(True|False)\\s*$/m)",html:"That is still True and False. Give back a <code>[pscustomobject]</code> with the four properties instead."}],hints:["<code>begin { $ports = @{ ... } }</code> and <code>process { ... }</code>. Inside process, make <code>[pscustomobject]@{ ComputerName = ...; Service = ...; Port = ...; Open = ... }</code>.","The lesson has the whole function under &quot;The pipeline: begin, process and end&quot;. Type it or write it into <code>C:\\Scripts\\Tools.ps1</code> and load it with <code>. C:\\Scripts\\Tools.ps1</code>.","Then <code>&#39;web01&#39;,&#39;files01&#39;,&#39;mail&#39; | Test-Port</code>. You get a table with three rows."],learnHtml:"Setting up goes into <code>begin</code>, the work for each object into <code>process</code>. A <code>[pscustomobject]</code> per computer turns the answers into rows that the next command can filter.",answer:{cmds:["function Test-Port {","[CmdletBinding()]","param([Parameter(Mandatory, ValueFromPipeline)][string]$ComputerName, [ValidateSet('ssh', 'smb', 'http', 'https', 'rdp')][string]$Service = 'https')","begin { $ports = @{ ssh = 22; smb = 445; http = 80; https = 443; rdp = 3389 } }","process {","$port = $ports[$Service]",'Write-Verbose "Trying $ComputerName on port $port"',"$open = Test-NetConnection $ComputerName -Port $port -InformationLevel Quiet","[pscustomobject]@{ ComputerName = $ComputerName; Service = $Service; Port = $port; Open = $open }","}","}","'web01','files01','mail' | Test-Port"]},titleHtml:"Put the work into a <code>process</code> block, and give back one object per computer with ComputerName, Service, Port and Open. Pipe the three names again"},{id:"rdp",title:"Feed it every name in `C:\\Scripts\\hosts.txt`, and keep only the open ones. Which computer answers on rdp?",type:"answer_submitted",prompt:"Computer",accept:["dc01","dc01.harbourline.lab"],see:{t:"Objects, not text",id:"s-objects-not-text"},near:[{k:"ans",v:"web01",html:"web01 has ssh, http and https open. Ask it about rdp."},{k:"ans",v:"files01",html:"files01 answers on ssh and smb. Ask about rdp."},{k:"cmd",re:"Where-Object\\s+Open\\s+-eq\\s+True\\b",fl:"i",html:"Without the <code>$</code> that is the word True, which is always true. Write <code>$true</code>, or just <code>Where-Object Open</code>."}],hints:["<code>Get-Content C:\\Scripts\\hosts.txt | Test-Port -Service rdp</code>","Add <code>| Where-Object Open</code> at the end. Ignore the yellow warnings for the closed ones.","Only <strong>dc01</strong> answers on rdp, port 3389. A domain controller with remote desktop open is worth a note in the ticket."],learnHtml:"Because your tool returns objects, the rest is ordinary PowerShell. <code>Get-Content</code> gives one line per host, the pipeline does the rest, and <code>Where-Object Open</code> keeps the rows where Open is true.",answer:{v:"dc01"},titleHtml:"Feed it every name in <code>C:\\Scripts\\hosts.txt</code>, and keep only the open ones. Which computer answers on rdp?"},{id:"splat",title:"Put the parameters for `Test-NetConnection` into a hash table and splat it: mail, port 587",type:"simulated_state",condition:"said(/^\\s*Test-NetConnection\\s+@\\w+/i, /TcpTestSucceeded\\s*:\\s*True/)",see:{t:"Splatting",id:"s-splatting"},near:[{k:"cmd",re:"^Test-NetConnection\\s+\\$\\w+",fl:"i",html:"With <code>$</code> the whole table is passed as the computer name. Use <code>@probe</code>."},{k:"cmd",re:"@\\{\\s*-?ComputerName\\s*=.*-Port",fl:"i",html:"Inside the table the keys have no dash and are separated by <code>;</code>: <code>@{ ComputerName = &#39;mail&#39;; Port = 587 }</code>."}],hints:["Build the table: <code>$probe = @{ ComputerName = &#39;mail&#39;; Port = 587 }</code>.","Then hand it over with <code>@probe</code>, not <code>$probe</code>.","<code>$probe = @{ ComputerName = &#39;mail&#39;; Port = 587 }</code>, then <code>Test-NetConnection @probe</code>. TcpTestSucceeded is True."],learnHtml:"When a call has many parameters, a hash table reads better than a long line. The keys are the parameter names; <code>@</code> instead of <code>$</code> spreads them over the call.",answer:{cmds:["$probe = @{ ComputerName = 'mail'; Port = 587 }","Test-NetConnection @probe"]},titleHtml:"Put the parameters for <code>Test-NetConnection</code> into a hash table and splat it: mail, port 587"},{id:"stale",title:"Write `Get-StaleAccount` with a `-Days` parameter, 90 by default, that returns enabled accounts whose last sign-in is older. Make it `throw` for less than 1. Which account does it find with the default?",type:"answer_submitted",prompt:"Account",accept:["marcus","WS-12\\marcus"],see:{t:"Scriptblocks are values",id:"s-scriptblocks-are-values"},near:[{k:"ans",v:"oldkiosk",html:"That account is old, but it is already disabled. The function keeps only enabled ones."},{k:"ans",v:"jonas",html:"Jonas signed in 40 days ago. Try the default of 90 days."},{k:"ans",v:"priya",html:"Priya signed in nine days ago. Who has been gone longest?"}],hints:["<code>Get-LocalUser</code> gives Enabled and LastLogon. <code>(Get-Date).AddDays(-$Days)</code> is the date to compare with.","<code>function Get-StaleAccount { param([int]$Days = 90) if ($Days -lt 1) { throw &quot;Days must be 1 or more, not $Days&quot; } Get-LocalUser | Where-Object { $_.Enabled -and $_.LastLogon -lt (Get-Date).AddDays(-$Days) } }</code>","<code>Get-StaleAccount</code> finds <strong>marcus</strong>. He left in October 2025 and his account still works. <code>Get-StaleAccount -Days 0</code> throws your message."],learnHtml:"Accounts of people who left are a favourite way in. Your function compares each last sign-in with a date <code>$Days</code> ago. <code>throw</code> stops it early with your own message when the number makes no sense.",answer:{v:"marcus"},titleHtml:"Write <code>Get-StaleAccount</code> with a <code>-Days</code> parameter, 90 by default, that returns enabled accounts whose last sign-in is older. Make it <code>throw</code> for less than 1. Which account does it find with the default?"},{id:"kind",title:"Run `try { Get-Item C:\\Evidence\\nope.txt } catch { 'caught' }`. It prints red text, not caught. Ask `$Error[0]` which exception type it was",type:"answer_submitted",prompt:"Type",accept:["System.Management.Automation.ItemNotFoundException","ItemNotFoundException"],see:{t:"Two kinds of errors",id:"s-two-kinds-of-errors"},near:[{k:"ans",v:"RuntimeException",html:"That is the type of an error made with <code>throw</code>. Run <code>Get-Item</code> on the missing file again, then ask <code>$Error[0]</code>."},{k:"ans",v:"ErrorRecord",html:"That is the wrapper around every error. Ask its <code>.Exception</code> for the type."},{k:"ans",v:"System.Management.Automation.ErrorRecord",html:"That is the wrapper. <code>$Error[0].Exception.GetType().FullName</code> gives the type inside."}],hints:["Run the line from the task, then ask the newest error for its type.","<code>$Error[0].Exception.GetType().FullName</code>","It is <strong>System.Management.Automation.ItemNotFoundException</strong>."],learnHtml:"<code>Get-Item</code> reports a missing file and carries on, so <code>try</code> sees nothing to catch. The error is kept anyway, in <code>$Error</code>, and it knows its own type. That type is what you write after <code>catch</code>.",answer:{v:"System.Management.Automation.ItemNotFoundException"},titleHtml:"Run <code>try { Get-Item C:\\Evidence\\nope.txt } catch { &#39;caught&#39; }</code>. It prints red text, not caught. Ask <code>$Error[0]</code> which exception type it was"},{id:"stop",title:"Make the error terminating, catch exactly that type, and print your own short line with `$_.Exception.Message`",type:"simulated_state",condition:`said(/catch\\s*\\[[\\w.]*ItemNotFoundException\\]/i, /^(?![\\s\\S]*At line:)[\\s\\S]*Cannot find path/) && (typed(/-ErrorAction\\s+Stop|-ea\\s+stop/i) || typed(/\\$ErrorActionPreference\\s*=\\s*['"]?stop/i))`,see:{t:"try, catch and finally",id:"s-try-catch-and-finally"},near:[{k:"cmd",re:"^try(?!.*(-ErrorAction|-ea)\\s+Stop)(?!.*ErrorActionPreference)",fl:"i",html:"Without <code>-ErrorAction Stop</code> the error is not terminating, and catch never sees it."},{k:"cmd",re:"catch\\s*\\[ItemNotFoundException\\]",fl:"i",html:"PowerShell needs the full name here: <code>[System.Management.Automation.ItemNotFoundException]</code>."},{k:"cmd",re:"\\$_\\.Message",fl:"i",html:"<code>$_</code> is the error record. The sentence is in <code>$_.Exception.Message</code>."}],hints:["Add <code>-ErrorAction Stop</code> to <code>Get-Item</code>, and write the type in brackets after <code>catch</code>.","Inside the catch block, <code>$_</code> is the error: <code>&quot;Missing: $($_.Exception.Message)&quot;</code>.","<code>try { Get-Item C:\\Evidence\\nope.txt -ErrorAction Stop } catch [System.Management.Automation.ItemNotFoundException] { &quot;Missing: $($_.Exception.Message)&quot; }</code>"],learnHtml:"<code>-ErrorAction Stop</code> turns this one error into a terminating one, so <code>catch</code> gets it. Name the type in square brackets to catch only that, and let anything else go to a plain <code>catch</code> or up to the caller.",answer:{cmds:['try { Get-Item C:\\Evidence\\nope.txt -ErrorAction Stop } catch [System.Management.Automation.ItemNotFoundException] { "Missing: $($_.Exception.Message)" }']},titleHtml:"Make the error terminating, catch exactly that type, and print your own short line with <code>$_.Exception.Message</code>"},{id:"copy",title:"Write `Copy-Evidence`: it copies each path from the pipeline into `-Destination`, and reports a failure as an object instead of stopping. Copy the list in `C:\\Scripts\\evidence.txt` to `C:\\Evidence\\2311`",detail:"Two of the five files will fail. The last one must still be copied.",type:"simulated_state",condition:"wexists(C:\\Evidence\\2311\\gate-log.txt) && wexists(C:\\Evidence\\2311\\shift-notes.txt) && said(/\\|\\s*Copy-Evidence/i, /False[\\s\\S]*False/)",see:{t:"Failing well",id:"s-failing-well"},near:[{k:"if",cond:"wexists(C:\\Evidence\\2311\\gate-log.txt) && !wexists(C:\\Evidence\\2311\\shift-notes.txt)",html:"It stopped at the first failure. The <code>try</code> and <code>catch</code> belong inside <code>process</code>, around each copy."},{k:"cmd",re:`\\$ErrorActionPreference\\s*=\\s*['"]?SilentlyContinue`,fl:"i",html:"That hides the failures. The ticket needs to know which files are missing."},{k:"cmd",re:"^\\[psadmin\\]|Start-Process.*-Verb\\s+RunAs",fl:"i",html:"As administrator agent.log would copy, but the task is a tool that reports what it could not do."}],hints:["Two parameters: <code>[Parameter(Mandatory, ValueFromPipeline)][string]$Path</code> and <code>[Parameter(Mandatory)][string]$Destination</code>. Make the folder in <code>begin</code>.","In <code>process</code>: <code>try { Copy-Item -Path $Path -Destination $Destination -ErrorAction Stop; [pscustomobject]@{ Path = $Path; Copied = $true; Problem = &#39;&#39; } } catch { [pscustomobject]@{ Path = $Path; Copied = $false; Problem = $_.Exception.Message } }</code>","Then <code>Get-Content C:\\Scripts\\evidence.txt | Copy-Evidence -Destination C:\\Evidence\\2311</code>. notes-old.txt is missing and agent.log is denied; the other three are copied."],learnHtml:"A copy job for a ticket must not stop at the first missing file, and it must not hide it either. Catch the error inside <code>process</code>, so that each path gets its own try, and return an object either way.",answer:{cmds:["function Copy-Evidence {","[CmdletBinding()]","param([Parameter(Mandatory, ValueFromPipeline)][string]$Path, [Parameter(Mandatory)][string]$Destination)","begin { New-Item $Destination -ItemType Directory -Force | Out-Null }","process {","try {","Copy-Item -Path $Path -Destination $Destination -ErrorAction Stop","[pscustomobject]@{ Path = $Path; Copied = $true; Problem = '' }","}","catch {","[pscustomobject]@{ Path = $Path; Copied = $false; Problem = $_.Exception.Message }","}","}","}","Get-Content C:\\Scripts\\evidence.txt | Copy-Evidence -Destination C:\\Evidence\\2311"]},titleHtml:"Write <code>Copy-Evidence</code>: it copies each path from the pipeline into <code>-Destination</code>, and reports a failure as an object instead of stopping. Copy the list in <code>C:\\Scripts\\evidence.txt</code> to <code>C:\\Evidence\\2311</code>",detailHtml:"Two of the five files will fail. The last one must still be copied."},{id:"job",title:"A scan of every host takes long. Put it into a scriptblock, try it once with `.Invoke()`, then run it as a background job, collect the results and remove the job",type:"simulated_state",condition:"typed(/\\$\\w+\\.Invoke\\(/) && said(/^\\s*Receive-Job\\b/i, /\\S/) && typed(/Remove-Job|-AutoRemoveJob/i)",see:{t:"Slow work in the background",id:"s-slow-work-in-the-background"},near:[{k:"cmd",re:"Start-Job.*Test-Port",fl:"i",html:"A job is a new PowerShell. It does not know the functions you loaded here. Put the plain commands into the scriptblock."},{k:"cmd",re:"^\\$\\w+\\.Invoke\\s*$",fl:"i",html:"Without brackets you only see the method. Write <code>.Invoke()</code>."},{k:"if",cond:"typed(/Start-Job/) && !typed(/Remove-Job|-AutoRemoveJob/i)",html:"The job is finished but still in the list. <code>Receive-Job $j -Wait</code>, then <code>Remove-Job $j</code>."}],hints:["<code>$scan = { Get-Content C:\\Scripts\\hosts.txt | ForEach-Object { [pscustomobject]@{ Host = $_; Smb = (Test-NetConnection $_ -Port 445 -InformationLevel Quiet) } } }</code>","<code>$scan.Invoke()</code> runs it once. Then <code>$j = Start-Job -ScriptBlock $scan</code>.","<code>Receive-Job $j -Wait</code> collects the rows, <code>Remove-Job $j</code> cleans up. <code>Get-Job</code> shows what is still there."],learnHtml:"A scriptblock is a value: keep the scan in a variable, try it once by hand, then give the same value to <code>Start-Job</code>. The job runs in its own PowerShell, so everything it needs must be inside the block.",answer:{cmds:["$scan = { Get-Content C:\\Scripts\\hosts.txt | ForEach-Object { [pscustomobject]@{ Host = $_; Smb = (Test-NetConnection $_ -Port 445 -InformationLevel Quiet) } } }","$scan.Invoke()","$j = Start-Job -ScriptBlock $scan","Receive-Job $j -Wait","Remove-Job $j"]},titleHtml:"A scan of every host takes long. Put it into a scriptblock, try it once with <code>.Invoke()</code>, then run it as a background job, collect the results and remove the job"},{id:"remote",title:"Run `Invoke-Command -ComputerName WS-14 -ScriptBlock { hostname }`. Which service does WS-14 not answer with?",type:"answer_submitted",prompt:"Service",accept:["WinRM","Windows Remote Management","WS-Management","Windows Remote Management (WS-Management)"],see:{t:"Other computers",id:"s-other-computers"},near:[{k:"ans",v:"firewall",html:"A firewall may be the reason, but the error names the service that must answer. Which one?"},{k:"ans",v:"RPC",html:"That is the older way to manage Windows. Invoke-Command talks to another service."},{k:"ans",v:"PowerShell",html:"PowerShell is there. Which service does it need to reach WS-14?"}],hints:["Run the line and read the middle of the error.","Look at the first sentence after &quot;failed with the following error message&quot;. It starts with a short name in capitals.","WS-14 does not answer with <strong>WinRM</strong>, the Windows Remote Management service. Catch <code>[System.Management.Automation.Remoting.PSRemotingTransportException]</code> to skip such a computer in a loop."],learnHtml:"Remoting needs a service on the other computer that listens for PowerShell. When it is not there, the error is long, but one word in it says what is missing.",answer:{v:"WinRM"},titleHtml:"Run <code>Invoke-Command -ComputerName WS-14 -ScriptBlock { hostname }</code>. Which service does WS-14 not answer with?"}],flags:[],quiz:[{id:"q1",prompt:"You pipe three names into a function that has no `process` block. What happens?",options:["Only the last name is handled, because the body runs once as the end block","It handles the first name only","PowerShell refuses to run it","It runs three times"],correct:0,explanation:"A function without begin, process and end puts everything into end. The pipeline variable then holds the last object that came in.",promptHtml:"You pipe three names into a function that has no <code>process</code> block. What happens?",optionsHtml:["Only the last name is handled, because the body runs once as the end block","It handles the first name only","PowerShell refuses to run it","It runs three times"],explHtml:"A function without begin, process and end puts everything into end. The pipeline variable then holds the last object that came in."},{id:"q2",prompt:"`Copy-Item` fails inside `try`, but `catch` never runs. Why?",options:["The error is non-terminating: the cmdlet reports it and carries on, so try sees nothing to catch","catch only works in scripts","try needs a finally block","Copy-Item cannot fail"],correct:0,explanation:"Add `-ErrorAction Stop`, or set `$ErrorActionPreference = 'Stop'`, and the same error becomes terminating and lands in catch.",promptHtml:"<code>Copy-Item</code> fails inside <code>try</code>, but <code>catch</code> never runs. Why?",optionsHtml:["The error is non-terminating: the cmdlet reports it and carries on, so try sees nothing to catch","catch only works in scripts","try needs a finally block","Copy-Item cannot fail"],explHtml:"Add <code>-ErrorAction Stop</code>, or set <code>$ErrorActionPreference = &#39;Stop&#39;</code>, and the same error becomes terminating and lands in catch."},{id:"q3",prompt:'Why should a function return objects instead of a line of text like "web01 is open"?',options:["Objects can be sorted, filtered, exported to CSV and counted without parsing","Objects use less memory","Text is slower","PowerShell cannot print text"],correct:0,explanation:"Whoever uses your tool decides how to show it. `Where-Object Open`, `Export-Csv` and `Sort-Object` all work on properties, never on sentences.",promptHtml:"Why should a function return objects instead of a line of text like &quot;web01 is open&quot;?",optionsHtml:["Objects can be sorted, filtered, exported to CSV and counted without parsing","Objects use less memory","Text is slower","PowerShell cannot print text"],explHtml:"Whoever uses your tool decides how to show it. <code>Where-Object Open</code>, <code>Export-Csv</code> and <code>Sort-Object</code> all work on properties, never on sentences."},{id:"q4",prompt:"What does `[ValidateSet('ssh','smb')]` give you?",options:["It converts the value to lower case","It hides the parameter","A list of default values","PowerShell refuses other values before your code runs, and Tab completes the allowed ones"],correct:3,explanation:"Checking input at the door is cheaper than checking it in the middle of the work. The error message even lists the allowed values.",promptHtml:"What does <code>[ValidateSet(&#39;ssh&#39;,&#39;smb&#39;)]</code> give you?",optionsHtml:["It converts the value to lower case","It hides the parameter","A list of default values","PowerShell refuses other values before your code runs, and Tab completes the allowed ones"],explHtml:"Checking input at the door is cheaper than checking it in the middle of the work. The error message even lists the allowed values."},{id:"q5",prompt:"`Invoke-Command -ComputerName WS-14` fails with a WinRM error. What is the most likely reason?",options:["WS-14 has no PowerShell","PowerShell remoting is not enabled or is blocked on WS-14","You typed the name in lower case","The scriptblock is too long"],correct:1,explanation:"Remoting needs the WinRM service and its firewall rule on the other computer. `Enable-PSRemoting` there, or ask whoever manages it. Attackers like it for the same reason admins do.",promptHtml:"<code>Invoke-Command -ComputerName WS-14</code> fails with a WinRM error. What is the most likely reason?",optionsHtml:["WS-14 has no PowerShell","PowerShell remoting is not enabled or is blocked on WS-14","You typed the name in lower case","The scriptblock is too long"],explHtml:"Remoting needs the WinRM service and its firewall rule on the other computer. <code>Enable-PSRemoting</code> there, or ask whoever manages it. Attackers like it for the same reason admins do."}],groups:[{title:"From a plain function to a tool",checks:["plain","type","must","set"]},{title:"The pipeline",checks:["pipe","proc","rdp","splat","stale"]},{title:"Errors that do not surprise you",checks:["kind","stop","copy"]},{title:"Slow work and other computers",checks:["job","remote"]}],walk:`<ol>
<li><code>function Test-Port { param([string]$ComputerName, [int]$Port) Test-NetConnection $ComputerName -Port $Port -InformationLevel Quiet }</code>, then <code>Test-Port web01 443</code>: True</li>
<li><code>Test-Port web01 -Port https</code>: Cannot convert value &quot;https&quot; to type &quot;System.Int32&quot;</li>
<li>Add <code>[CmdletBinding()]</code> and <code>[Parameter(Mandatory)]</code>, then <code>Test-Port</code>: PowerShell asks for ComputerName</li>
<li><code>[ValidateSet(&#39;ssh&#39;, &#39;smb&#39;, &#39;http&#39;, &#39;https&#39;, &#39;rdp&#39;)][string]$Service = &#39;https&#39;</code>; <code>Test-Port web01 -Service telnet</code> is refused</li>
<li><code>ValueFromPipeline</code> without <code>process</code>: <code>&#39;web01&#39;,&#39;files01&#39;,&#39;mail&#39; | Test-Port</code> gives 1 answer</li>
<li>The version with <code>begin</code> and <code>process</code> from the lesson: three objects</li>
<li><code>Get-Content C:\\Scripts\\hosts.txt | Test-Port -Service rdp | Where-Object Open</code>: dc01</li>
<li><code>$probe = @{ ComputerName = &#39;mail&#39;; Port = 587 }</code>, <code>Test-NetConnection @probe</code></li>
<li><code>Get-StaleAccount</code> with <code>Get-LocalUser</code> and <code>(Get-Date).AddDays(-$Days)</code>: marcus</li>
<li><code>$Error[0].Exception.GetType().FullName</code>: System.Management.Automation.ItemNotFoundException</li>
<li><code>try { Get-Item C:\\Evidence\\nope.txt -ErrorAction Stop } catch [System.Management.Automation.ItemNotFoundException] { &quot;Missing: $($_.Exception.Message)&quot; }</code></li>
<li><code>Copy-Evidence</code> with <code>try</code> and <code>catch</code> in <code>process</code>, then <code>Get-Content C:\\Scripts\\evidence.txt | Copy-Evidence -Destination C:\\Evidence\\2311</code>: two failures</li>
<li><code>$scan.Invoke()</code>, <code>$j = Start-Job -ScriptBlock $scan</code>, <code>Receive-Job $j -Wait</code>, <code>Remove-Job $j</code></li>
<li><code>Invoke-Command -ComputerName WS-14 ...</code>: WinRM</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a plain function becomes an advanced one that behaves like a cmdlet</li>
<li>How to type, require and check parameters before your code runs</li>
<li>How <code>begin</code>, <code>process</code> and <code>end</code> handle input from the pipeline</li>
<li>Why a tool should return objects, not sentences</li>
<li>Splatting, and scriptblocks as values</li>
<li>The two kinds of errors, and how to catch the one you mean</li>
<li>Background jobs for slow work, and what <code>Invoke-Command</code> needs on the other side</li>
</ul>
<h2 id="s-the-job">The job</h2>
<p>Priya from IT keeps typing the same lines: is this port open, who has not signed in for months, copy these files for a ticket. Today you turn those lines into tools in <code>C:\\Scripts\\Tools.ps1</code>, so that the whole team can load them with one line and trust what they do.</p>
<h2 id="s-from-a-plain-function-to-an-advanced-one">From a plain function to an advanced one</h2>
<p>A plain function is a name for a few lines:</p>
<pre><code>function Test-Port {
    param([string]$ComputerName, [int]$Port)
    Test-NetConnection $ComputerName -Port $Port -InformationLevel Quiet
}
Test-Port web01 443
</code></pre>
<p>Put <code>[CmdletBinding()]</code> in front of <code>param()</code> and it becomes an <strong>advanced function</strong>. It now accepts the common parameters of every cmdlet, and its parameters can carry attributes:</p>
<pre><code>function Test-Port {
    [CmdletBinding()]
    param([Parameter(Mandatory)][string]$ComputerName, [int]$Port = 443)
    Test-NetConnection $ComputerName -Port $Port -InformationLevel Quiet
}
</code></pre>
<p>Type functions straight into the console, or write them into a file and load the file with a dot and a space: <code>. C:\\Scripts\\Tools.ps1</code>. Without the dot, the functions vanish when the script ends.</p>
<h2 id="s-names-verb-noun">Names: Verb-Noun</h2>
<p>Cmdlets are called <strong>verb-noun</strong>, with a singular noun: <code>Get-Service</code>, <code>Stop-Process</code>. Your functions should follow the same rule, so that people can guess them. PowerShell has a list of approved verbs, and <code>Get-Verb</code> prints it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Verb</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get</code></td>
<td>Read something, change nothing</td>
</tr>
<tr>
<td><code>Test</code></td>
<td>Answer True or False</td>
</tr>
<tr>
<td><code>Set</code>, <code>New</code>, <code>Remove</code></td>
<td>Change, create, delete</td>
</tr>
<tr>
<td><code>Start</code>, <code>Stop</code></td>
<td>Begin or end something that runs</td>
</tr>
<tr>
<td><code>Copy</code>, <code>Export</code>, <code>Import</code></td>
<td>Move data around</td>
</tr>
<tr>
<td><code>Invoke</code></td>
<td>Run an action that fits no other verb</td>
</tr>
</tbody></table></div>
<p><code>Check-Port</code> works, but a module with such names makes <code>Import-Module</code> warn you. <code>Get-Command -Verb Test</code> lists everything that tests something.</p>
<h2 id="s-parameters">Parameters</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>[int]$Port</code></td>
<td>PowerShell converts the value to a number, or refuses it</td>
</tr>
<tr>
<td><code>[Parameter(Mandatory)]</code></td>
<td>PowerShell asks for the value when it is missing</td>
</tr>
<tr>
<td><code>[ValidateSet(&#39;ssh&#39;,&#39;smb&#39;)]</code></td>
<td>Only these values, checked before your code runs; Tab completes them</td>
</tr>
<tr>
<td><code>$Service = &#39;https&#39;</code></td>
<td>A default, used when nobody gives a value</td>
</tr>
<tr>
<td><code>[Parameter(ValueFromPipeline)]</code></td>
<td>The parameter takes objects from the pipeline</td>
</tr>
<tr>
<td><code>[switch]$Force</code></td>
<td>On or off, no value</td>
</tr>
</tbody></table></div>
<p>A type is the cheapest check there is. <code>Test-Port web01 -Port https</code> fails at the door, with a message that names the type, instead of somewhere in the middle of your code.</p>
<pre><code>param(
    [Parameter(Mandatory, ValueFromPipeline)][string]$ComputerName,
    [ValidateSet(&#39;ssh&#39;, &#39;smb&#39;, &#39;http&#39;, &#39;https&#39;, &#39;rdp&#39;)][string]$Service = &#39;https&#39;
)
</code></pre>
<h2 id="s-the-pipeline-begin-process-and-end">The pipeline: begin, process and end</h2>
<p>When objects come through the pipeline, a function runs in three parts:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Block</th>
<th>Runs</th>
<th>Use it for</th>
</tr>
</thead>
<tbody><tr>
<td><code>begin</code></td>
<td>Once, before the first object</td>
<td>Setting up: a table, a counter, a folder</td>
</tr>
<tr>
<td><code>process</code></td>
<td>Once <strong>per object</strong>, with it in the parameter and in <code>$_</code></td>
<td>The real work</td>
</tr>
<tr>
<td><code>end</code></td>
<td>Once, after the last object</td>
<td>A summary</td>
</tr>
</tbody></table></div>
<p>A function with none of the three puts everything into <code>end</code>. Pipe three names into it and it runs <strong>once</strong>, with the last name. That is the most common bug in a first pipeline function.</p>
<pre><code>function Test-Port {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory, ValueFromPipeline)][string]$ComputerName,
        [ValidateSet(&#39;ssh&#39;, &#39;smb&#39;, &#39;http&#39;, &#39;https&#39;, &#39;rdp&#39;)][string]$Service = &#39;https&#39;
    )
    begin { $ports = @{ ssh = 22; smb = 445; http = 80; https = 443; rdp = 3389 } }
    process {
        $port = $ports[$Service]
        Write-Verbose &quot;Trying $ComputerName on port $port&quot;
        $open = Test-NetConnection $ComputerName -Port $port -InformationLevel Quiet
        [pscustomobject]@{ ComputerName = $ComputerName; Service = $Service; Port = $port; Open = $open }
    }
}
Get-Content C:\\Scripts\\hosts.txt | Test-Port -Service ssh | Where-Object Open
</code></pre>
<h2 id="s-objects-not-text">Objects, not text</h2>
<p><code>&quot;web01 is open&quot;</code> is nice to read and useless to the next command. <code>[pscustomobject]@{ ... }</code> gives properties that <code>Where-Object</code>, <code>Sort-Object</code>, <code>Export-Csv</code> and <code>Measure-Object</code> understand. Let the person who calls your tool decide how to show it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Goes to</th>
</tr>
</thead>
<tbody><tr>
<td>An object or <code>Write-Output</code></td>
<td>The pipeline: the result</td>
</tr>
<tr>
<td><code>Write-Verbose</code></td>
<td>Only shown with <code>-Verbose</code></td>
</tr>
<tr>
<td><code>Write-Warning</code></td>
<td>Yellow, beside the results</td>
</tr>
<tr>
<td><code>Write-Error</code></td>
<td>A non-terminating error</td>
</tr>
<tr>
<td><code>Write-Host</code></td>
<td>The screen only. It cannot be piped or saved</td>
</tr>
</tbody></table></div>
<h2 id="s-the-common-parameters">The common parameters</h2>
<p><code>[CmdletBinding()]</code> gives your function the parameters that every cmdlet has:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Parameter</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>-Verbose</code></td>
<td>Shows the <code>Write-Verbose</code> lines for this one call</td>
</tr>
<tr>
<td><code>-ErrorAction Stop</code></td>
<td>Turns errors inside into terminating ones</td>
</tr>
<tr>
<td><code>-ErrorVariable name</code></td>
<td>Also keeps the errors in <code>$name</code></td>
</tr>
<tr>
<td><code>-WarningAction SilentlyContinue</code></td>
<td>Hides warnings</td>
</tr>
<tr>
<td><code>-WhatIf</code>, <code>-Confirm</code></td>
<td>Only when you also write <code>SupportsShouldProcess</code></td>
</tr>
</tbody></table></div>
<p><code>$VerbosePreference = &#39;Continue&#39;</code> shows verbose lines for the whole session instead.</p>
<h2 id="s-splatting">Splatting</h2>
<p>Long commands get hard to read. Put the parameters into a hash table and hand it over with <code>@</code> instead of <code>$</code>:</p>
<pre><code>$probe = @{ ComputerName = &#39;mail&#39;; Port = 587; InformationLevel = &#39;Detailed&#39; }
Test-NetConnection @probe
</code></pre>
<p>The keys are the parameter names. You can build the table step by step, with <code>if</code>, before the call.</p>
<h2 id="s-scriptblocks-are-values">Scriptblocks are values</h2>
<p>Anything in <code>{ }</code> is a <strong>scriptblock</strong>: code you can keep in a variable and run later.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>$rule = { param($u) $u.Enabled }</code></td>
<td>Keeps the code, runs nothing</td>
</tr>
<tr>
<td><code>$rule.Invoke($user)</code></td>
<td>Runs it now and returns the result</td>
</tr>
<tr>
<td><code>&amp; $rule $user</code></td>
<td>The same, with the call operator</td>
</tr>
<tr>
<td><code>Where-Object $rule</code>, <code>Start-Job $rule</code></td>
<td>Hands it to a cmdlet that runs it</td>
</tr>
</tbody></table></div>
<p><code>Where-Object { ... }</code> and <code>ForEach-Object { ... }</code> have used scriptblocks all along.</p>
<h2 id="s-two-kinds-of-errors">Two kinds of errors</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>What happens</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Non-terminating</strong></td>
<td>The cmdlet writes red text and carries on with the next item</td>
<td><code>Get-Item</code> with a missing path</td>
</tr>
<tr>
<td><strong>Terminating</strong></td>
<td>The whole statement stops; <code>try</code> can catch it</td>
<td><code>throw</code>, a wrong type, <code>-ErrorAction Stop</code></td>
</tr>
</tbody></table></div>
<p><code>try</code> only catches terminating errors. That is why <code>try { Get-Item C:\\nope } catch { &#39;caught&#39; }</code> prints red text and never says caught. Make the error terminating for that one call with <code>-ErrorAction Stop</code>, or for everything with <code>$ErrorActionPreference</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th><code>-ErrorAction</code> / <code>$ErrorActionPreference</code></th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Continue</code></td>
<td>Shows the error and carries on (the default)</td>
</tr>
<tr>
<td><code>SilentlyContinue</code></td>
<td>Hides the error and carries on. It is still kept in <code>$Error</code></td>
</tr>
<tr>
<td><code>Stop</code></td>
<td>Turns it into a terminating error</td>
</tr>
<tr>
<td><code>Inquire</code></td>
<td>Asks you</td>
</tr>
</tbody></table></div>
<h2 id="s-try-catch-and-finally">try, catch and finally</h2>
<pre><code>try {
    Get-Item C:\\Evidence\\nope.txt -ErrorAction Stop
}
catch [System.Management.Automation.ItemNotFoundException] {
    &quot;Missing: $($_.Exception.Message)&quot;
}
catch {
    &quot;Something else went wrong: $($_.Exception.Message)&quot;
}
finally {
    &#39;This line runs either way&#39;
}
</code></pre>
<ul>
<li>Catch blocks are tried from top to bottom. Put the specific types first and a plain <code>catch</code> last.</li>
<li>Inside <code>catch</code>, <code>$_</code> is the error. <code>$_.Exception.Message</code> is the sentence, <code>$_.Exception.GetType().FullName</code> the type, <code>$_.TargetObject</code> what it was about.</li>
<li><code>finally</code> runs even after an error: close files, remove temporary folders there.</li>
<li><code>throw &quot;Days must be 1 or more&quot;</code> makes your own terminating error.</li>
</ul>
<p>Every error of the session goes into <code>$Error</code>, newest first. <code>$Error[0]</code> is the last one, and <code>$Error[0].Exception.GetType().FullName</code> tells you what to write after <code>catch</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>Comes from</th>
</tr>
</thead>
<tbody><tr>
<td><code>System.Management.Automation.ItemNotFoundException</code></td>
<td>A path that does not exist</td>
</tr>
<tr>
<td><code>System.UnauthorizedAccessException</code></td>
<td>Access denied</td>
</tr>
<tr>
<td><code>System.Management.Automation.Remoting.PSRemotingTransportException</code></td>
<td>Remoting could not connect</td>
</tr>
<tr>
<td><code>System.Management.Automation.RuntimeException</code></td>
<td><code>throw</code> with a string</td>
</tr>
</tbody></table></div>
<h2 id="s-failing-well">Failing well</h2>
<p>A tool that works on a list should not stop at the first bad item, and it should not hide it either. Catch the error per item, and return an object that says what happened:</p>
<pre><code>process {
    try {
        Copy-Item -Path $Path -Destination $Destination -ErrorAction Stop
        [pscustomobject]@{ Path = $Path; Copied = $true; Problem = &#39;&#39; }
    }
    catch {
        [pscustomobject]@{ Path = $Path; Copied = $false; Problem = $_.Exception.Message }
    }
}
</code></pre>
<p>Now <code>Where-Object { -not $_.Copied }</code> lists every failure, and the ticket can say exactly which files are missing and why.</p>
<h2 id="s-slow-work-in-the-background">Slow work in the background</h2>
<p>A scan of many hosts can take minutes. A <strong>job</strong> runs it in the background while you keep working:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>$j = Start-Job -ScriptBlock $scan</code></td>
<td>Starts the job, returns at once</td>
</tr>
<tr>
<td><code>Get-Job</code></td>
<td>Lists jobs and their state</td>
</tr>
<tr>
<td><code>Wait-Job $j</code></td>
<td>Waits until it has finished</td>
</tr>
<tr>
<td><code>Receive-Job $j -Wait</code></td>
<td>Waits and hands over the results</td>
</tr>
<tr>
<td><code>Remove-Job $j</code></td>
<td>Throws the finished job away</td>
</tr>
</tbody></table></div>
<p>A job runs in a separate PowerShell. It does not know your variables or the functions you loaded, so give it everything it needs: the code inside the scriptblock, and values with <code>-ArgumentList</code>.</p>
<h2 id="s-other-computers">Other computers</h2>
<p><code>Invoke-Command -ComputerName WS-14 -ScriptBlock { hostname }</code> runs a scriptblock on another computer. That needs <strong>WinRM</strong>, the Windows Remote Management service, listening on the other side and allowed by its firewall. When it is missing, the error says so, and it is a terminating <code>PSRemotingTransportException</code>, so you can catch it and move on to the next computer.</p>
<p>Attackers use the same remoting to move from one computer to the next, which is why defenders log it and allow it only from admin machines.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_advanced" target="_blank" rel="noopener noreferrer">about_Functions_Advanced</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/scripting/developer/cmdlet/approved-verbs-for-windows-powershell-commands" target="_blank" rel="noopener noreferrer">Approved verbs for PowerShell commands</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/scripting/learn/deep-dives/everything-about-exceptions" target="_blank" rel="noopener noreferrer">Everything you wanted to know about exceptions</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_jobs" target="_blank" rel="noopener noreferrer">about_Jobs</a></li>
</ul>
`,module:"05-scripting",rabbits:[{id:"l11-unapproved-verb",title:"Verbs with a licence",story:"PowerShell keeps a list of about a hundred approved verbs, in groups like Common, Data, Lifecycle and Security. Load a module whose functions use another verb, like Check-Port, and Import-Module warns that some names include unapproved verbs that might make them less discoverable.",clue:"Ask PowerShell for its list of verbs, or name a function with a verb that is not on it.",when:"tried(/^Get-Verb\\b|function\\s+(Check|Scan|Probe|Verify|Create|Delete|Make)-\\w+/i)",link:["Approved verbs for PowerShell commands","https://learn.microsoft.com/en-us/powershell/scripting/developer/cmdlet/approved-verbs-for-windows-powershell-commands"],clueHtml:"Ask PowerShell for its list of verbs, or name a function with a verb that is not on it."},{id:"l11-ariane-501",title:"The exception nobody caught",story:"On 4 June 1996 the first Ariane 5 broke up 37 seconds after launch. Code taken over from Ariane 4 turned a 64-bit number into a 16-bit one, the value was too big, and that conversion had no protection. The backup computer ran the same code and had failed the same way a moment earlier.",clue:"Write a `try` with a `finally`, the part that runs whatever happens.",when:"tried(/\\bfinally\\s*\\{/i)",link:["Ariane flight V88","https://en.wikipedia.org/wiki/Ariane_flight_V88"],clueHtml:"Write a <code>try</code> with a <code>finally</code>, the part that runs whatever happens."},{id:"l11-resume-next",title:"On Error Resume Next",story:"Before PowerShell, Windows admins wrote VBScript. One line at the top, On Error Resume Next, made a script ignore every error that followed, and countless logon scripts started with it. Setting $ErrorActionPreference to SilentlyContinue for a whole script is the same habit with a new name.",clue:"Tell the whole session to stay quiet about every error.",when:`tried(/\\$ErrorActionPreference\\s*=\\s*['"]?SilentlyContinue/i)`,link:["VBScript","https://en.wikipedia.org/wiki/VBScript"],clueHtml:"Tell the whole session to stay quiet about every error."}]},{schema_version:1,id:"12-case-morning-audit",title:"Case file: the morning audit",summary:"IT never wants to find out by luck again. Write one PowerShell script that checks WS-12 every morning for the things that went wrong last month, reports objects and a CSV, keeps going when a check fails, and says with its exit code whether somebody has to look.",track:"core",difficulty:"advanced",estimated_minutes:50,tags:["powershell","scripting","automation","audit","incident response"],objectives:["Turn a list of manual checks into one script that others can run","Collect findings as objects and export them","Keep a script running when one check fails and say so","Signal the result with an exit code and run it on a schedule"],standards:{mitre_attack:["T1078.003","T1098","T1547.001","T1053.005","T1110","T1562.001"],nist:["SP 800-137","SP 800-53 CA-7"]},lesson:"lesson.md",desktop:{machine:"win",term:"powershell",apps:["powershell","psadmin","editor","files","taskschd","report","guide"],open:["powershell"],notify:{title:"Priya Raman",body:"Morning! After last month I never want to find out by luck again. Can you write one script, Invoke-MorningAudit.ps1, that checks WS-12 every morning and tells me what needs a look? Objects and a CSV for me, exit 1 when something is wrong.",icon:"report"},policy:{exec:{LocalMachine:"RemoteSigned"}},defender:{rt:!0,sig:9},users:{tmp_support:{full:"",pw:"Printer-Ticket-5",set:"2d",last:"2d",desc:"Temporary, for the printer ticket"}},groups:{Administrators:{members:["tmp_support"]}},services:[{name:"BITS",start:"Manual"},{name:"HLBackup",disp:"Harbourline Backup Agent",path:'"C:\\Program Files\\Harbourline\\Backup\\hlbackup.exe" -service',start:"Automatic",status:"Stopped",acct:"LocalSystem",pub:"Harbourline IT",desc:"Copies Documents to the backup share every night."}],registry:{"HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run":{PrintHelper:"C:\\Users\\mira\\AppData\\Local\\Temp\\prnhelp.exe /q"}},tasks:[{name:"Printer Status Check",exe:"C:\\Users\\Public\\prncheck.exe",args:"--quiet",user:"SYSTEM",level:"Highest",author:"WS-12\\tmp_support",desc:"",trig:[{type:"Daily",at:"07:30"}],made:"2d",last:"2h",res:0}],files:[{path:"C:\\Scripts\\Invoke-MorningAudit.ps1",content:`<#
Invoke-MorningAudit.ps1
Runs every morning on WS-12. Asked for by Priya Raman, IT.

Checks
  1. Members of the local Administrators group. Expected: Administrator, mira
  2. Services set to start automatically that are not running
  3. Programs that start by themselves: Run keys and scheduled tasks
  4. Failed sign-ins (event 4625) in the last day
  5. Microsoft Defender

Output: one object per finding, a CSV in C:\\Reports, exit code 1 when there are findings.
#>
`,age:0,owner:"mira"},{path:"C:\\Users\\Public\\prncheck.exe",exe:61,strings:["SHELLSCHOOL lab sample, harmless"],age:2},{path:"C:\\Users\\mira\\AppData\\Local\\Temp\\prnhelp.exe",exe:58,strings:["SHELLSCHOOL lab sample, harmless"],age:2},{path:"C:\\Program Files\\Harbourline\\Backup\\hlbackup.exe",exe:70,strings:["Harbourline Backup Agent"],age:60},{path:"C:\\Reports\\morning-audit-2026-11-17.csv",content:`"Check","Item","Detail"
"Admins","WS-12\\tmp_support","Not on the list of expected administrators"
"Services","Spooler","Print Spooler is set to Automatic but is Stopped"
"Autostart","PrintHelper","C:\\Users\\mira\\AppData\\Local\\Temp\\prnhelp.exe /q"
"Autostart","Printer Status Check","C:\\Users\\Public\\prncheck.exe --quiet"
"Defender","Signatures","8 days old"
`,age:1}],events:[{id:4625,at:"3d",data:{TargetUserName:"mira",LogonType:2,FailureReason:"Unknown user name or bad password.",Status:"0xC000006D",IpAddress:"127.0.0.1",WorkstationName:"WS-12"}},{id:4732,at:"2d",data:{SubjectUserName:"mira",SubjectDomainName:"WS-12",MemberName:"WS-12\\tmp_support",TargetUserName:"Administrators"}},{id:4625,at:"7h",repeat:17,step:23,data:{TargetUserName:"Administrator",LogonType:3,FailureReason:"Unknown user name or bad password.",Status:"0xC000006D",IpAddress:"10.20.4.71",WorkstationName:"KIOSK-3"}},{id:4625,at:"2h",data:{TargetUserName:"mira",LogonType:2,FailureReason:"Unknown user name or bad password.",Status:"0xC000006D",IpAddress:"127.0.0.1",WorkstationName:"WS-12"}}]},report:{title:"Morning audit, WS-12",intro:"For Priya. Answer from what your script found this morning, and from a closer look where it points.",fields:[{label:"Which account is an administrator but should not be?",placeholder:"Account",accept:["tmp_support","WS-12\\tmp_support"],wrong:"Compare Get-LocalGroupMember Administrators with the two that are expected."},{label:"Which service should be running but is not?",placeholder:"Service name",accept:["HLBackup","Harbourline Backup Agent"],wrong:"Automatic, but not Running. Look at the Services finding."},{label:"Which Run key entry starts a program from a Temp folder?",placeholder:"Value name",accept:["PrintHelper"],wrong:"Look at the Autostart findings that come from the registry."},{label:"Which scheduled task runs a program from the Public folder?",placeholder:"Task name",accept:["Printer Status Check","\\Printer Status Check"],wrong:"Look at the Autostart findings that come from Get-ScheduledTask."},{label:"Who is the author of that task?",placeholder:"Account",accept:["tmp_support","WS-12\\tmp_support"],wrong:"Get-ScheduledTask 'Printer Status Check' | Select-Object Author"},{label:"How many sign-ins failed in the last day?",placeholder:"Number",accept:["18"],wrong:"Run the audit in the administrator window. Only that one may read the Security log."},{label:"Which account did most of them try?",placeholder:"Account",accept:["Administrator","WS-12\\Administrator"],wrong:"Group the events by the account name in their message."},{label:"From which computer did they come?",placeholder:"Computer or address",accept:["KIOSK-3","10.20.4.71"],wrong:"The message of each event 4625 has a Workstation Name and a Source Network Address."},{label:"What is wrong with Defender?",options:["Real-time protection is off","Its signatures are 9 days old","It found a threat","Nothing"],accept:["Its signatures are 9 days old"],wrong:"Look at the Defender finding, or at Get-MpComputerStatus."},{label:"What did your script do when it could not read the Security log?",options:["It stopped with a red error","It reported a finding and carried on with the next check","It skipped the check without a word","It asked for a password"],accept:["It reported a finding and carried on with the next check"],wrong:"That is what try and catch around Get-WinEvent are for."}],success:'Priya reads it with her coffee. "tmp_support was meant to be gone two days ago, and somebody has been guessing the Administrator password from the lobby kiosk all night. Now I know before nine. Thank you."'},checks:[{id:"skel",title:"Start `C:\\Scripts\\Invoke-MorningAudit.ps1`: a `param()` for the CSV path, a list for the findings, and a function `Add-Finding` that adds one object to it. Run it once",detail:"It finds nothing yet, so it should print nothing and show no red.",type:"simulated_state",condition:"wLike(C:\\Scripts\\Invoke-MorningAudit.ps1, /function\\s+Add-Finding/i) && wLike(C:\\Scripts\\Invoke-MorningAudit.ps1, /param\\s*\\(/i) && script ~ /Invoke-MorningAudit\\.ps1$/i",see:{t:"The shape of the script",id:"s-the-shape-of-the-script"},near:[{k:"cmd",re:"^Invoke-MorningAudit(\\.ps1)?\\s*$",fl:"i",html:"PowerShell does not look in the current folder by itself. Use the full path, or <code>.\\Invoke-MorningAudit.ps1</code> in C:\\Scripts."},{k:"if",cond:"wexists(C:\\Scripts\\Invoke-MorningAudit.ps1) && !wLike(C:\\Scripts\\Invoke-MorningAudit.ps1, /function\\s+Add-Finding/i)",html:"The file has no <code>Add-Finding</code> yet. Did you save it?"},{k:"cmd",re:"^powershell(\\.exe)?\\s+.*-ExecutionPolicy\\s+Bypass",fl:"i",html:"There is no need to switch the policy off. RemoteSigned lets your own scripts run."}],hints:["Open the file with <code>notepad C:\\Scripts\\Invoke-MorningAudit.ps1</code>, and write under the comment. Or add lines from the console with <code>Add-Content</code>.","The lesson has the whole beginning under &quot;The shape of the script&quot;: <code>param()</code>, <code>$findings = [System.Collections.Generic.List[object]]::new()</code> and <code>function Add-Finding { ... }</code>.","Save, then run it with <code>C:\\Scripts\\Invoke-MorningAudit.ps1</code>. It prints nothing yet, and that is right."],learnHtml:"A script that others rely on starts with its parameters, then a place to collect results. The helper <code>Add-Finding</code> makes every check one short line, and every finding the same kind of object.",answer:{cmds:["$b = @'",`param([string]$OutFile = "C:\\Reports\\morning-audit-$(Get-Date -Format 'yyyy-MM-dd').csv")`,"$findings = [System.Collections.Generic.List[object]]::new()","function Add-Finding {","param([string]$Check, [string]$Item, [string]$Detail)","$f = [pscustomobject]@{ Check = $Check; Item = $Item; Detail = $Detail }","$findings.Add($f)","$f","}","'@","Add-Content C:\\Scripts\\Invoke-MorningAudit.ps1 $b","C:\\Scripts\\Invoke-MorningAudit.ps1"]},titleHtml:"Start <code>C:\\Scripts\\Invoke-MorningAudit.ps1</code>: a <code>param()</code> for the CSV path, a list for the findings, and a function <code>Add-Finding</code> that adds one object to it. Run it once",detailHtml:"It finds nothing yet, so it should print nothing and show no red."},{id:"admins",title:"Check 1: every member of the local Administrators group who is not `Administrator` or `mira` is a finding",type:"simulated_state",condition:"wLike(C:\\Scripts\\Invoke-MorningAudit.ps1, /Get-LocalGroupMember/i) && said(/Invoke-MorningAudit/i, /^(?![\\s\\S]*WS-12\\\\mira\\b)[\\s\\S]*tmp_support/)",see:{t:"Check 1: administrators",id:"s-check-1-administrators"},near:[{k:"if",cond:"said(/Invoke-MorningAudit/i, /WS-12\\\\mira\\b/i)",html:"Mira is on the list of expected administrators. Write the names with <code>WS-12\\</code> in front, as <code>Get-LocalGroupMember</code> does."},{k:"cmd",re:"-notin\\s+\\$expected",fl:"i",html:"Run the script after saving, to see what it finds."}],hints:["<code>Get-LocalGroupMember Administrators</code> lists them. Their names start with <code>WS-12\\</code>.","<code>$expected = &#39;WS-12\\Administrator&#39;, &#39;WS-12\\mira&#39;</code>, then a <code>foreach</code> with <code>if ($m.Name -notin $expected)</code>.","Add the block from &quot;Check 1: administrators&quot; to the end of the script and run it. It finds <strong>tmp_support</strong>."],learnHtml:"Every administrator can undo every other check. So the first question is who they are. The list of who should be there is short, and everyone else is a finding.",answer:{cmds:["$b = @'","# 1. Administrators","$expected = 'WS-12\\Administrator', 'WS-12\\mira'","foreach ($m in Get-LocalGroupMember Administrators) {","if ($m.Name -notin $expected) { Add-Finding 'Admins' $m.Name 'Not on the list of expected administrators' }","}","'@","Add-Content C:\\Scripts\\Invoke-MorningAudit.ps1 $b","C:\\Scripts\\Invoke-MorningAudit.ps1"]},titleHtml:"Check 1: every member of the local Administrators group who is not <code>Administrator</code> or <code>mira</code> is a finding"},{id:"svcs",title:"Check 2: a service that is set to start automatically but is not running is a finding",type:"simulated_state",condition:"wLike(C:\\Scripts\\Invoke-MorningAudit.ps1, /StartType|StartMode/i) && said(/Invoke-MorningAudit/i, /HLBackup|Harbourline Backup Agent/)",see:{t:"Check 2: services",id:"s-check-2-services"},near:[{k:"cmd",re:"StartType\\s+-eq\\s+Auto\\b",fl:"i",html:"The value is spelt out: <code>&#39;Automatic&#39;</code>."}],hints:["<code>Get-Service</code> gives Name, DisplayName, Status and StartType.","<code>Where-Object { $_.StartType -eq &#39;Automatic&#39; -and $_.Status -ne &#39;Running&#39; }</code>, then <code>ForEach-Object { Add-Finding ... }</code>.","Add the block from &quot;Check 2: services&quot; and run the script. It finds HLBackup, the Harbourline Backup Agent."],learnHtml:"A service that is meant to start by itself but is not running is either broken or stopped on purpose. Both are worth a line in the morning.",answer:{cmds:["$b = @'","# 2. Services that should run","Get-Service | Where-Object { $_.StartType -eq 'Automatic' -and $_.Status -ne 'Running' } | ForEach-Object {",`Add-Finding 'Services' $_.Name "$($_.DisplayName) is set to Automatic but is $($_.Status)"`,"}","'@","Add-Content C:\\Scripts\\Invoke-MorningAudit.ps1 $b","C:\\Scripts\\Invoke-MorningAudit.ps1"]},titleHtml:"Check 2: a service that is set to start automatically but is not running is a finding"},{id:"auto",title:"Check 3: a Run key entry or a scheduled task outside `\\Microsoft\\` whose program is not under Program Files or Windows is a finding",detail:"Read both Run keys, HKLM and HKCU. Mailbox and Tidebrowser are fine and must not appear.",type:"simulated_state",condition:"said(/Invoke-MorningAudit/i, /^(?![\\s\\S]*(Mailbox|Tidebrowser))(?=[\\s\\S]*PrintHelper)[\\s\\S]*Printer Status Check/i)",see:{t:"Check 3: things that start by themselves",id:"s-check-3-things-that-start-by-themselves"},near:[{k:"if",cond:"said(/Invoke-MorningAudit/i, /Mailbox|Tidebrowser/i)",html:"Mailbox and Tidebrowser live in Program Files. Check your pattern: a backslash must be doubled, and some commands start with a quote, <code>^&quot;?</code>."},{k:"cmd",re:"Get-ItemProperty\\s.*Run",fl:"i",html:"<code>Get-ItemProperty</code> mixes the values with PSPath and friends. <code>(Get-Item $key).Property</code> gives only the names."}],hints:["<code>$k = Get-Item &#39;HKCU:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run&#39;</code>, then <code>$k.Property</code> gives the names and <code>$k.GetValue($name)</code> each command. Do the same for HKLM.","For tasks: <code>Get-ScheduledTask | Where-Object TaskPath -notlike &#39;\\Microsoft\\*&#39;</code>, and <code>$_.Actions[0].Execute</code> for the program.","Add the block from &quot;Check 3: things that start by themselves&quot;. It finds PrintHelper and Printer Status Check, and not Mailbox or Tidebrowser."],learnHtml:"Last month the attacker came back through a Run key and a scheduled task. Real programs live in Program Files or Windows; a command that starts anywhere else is worth a look.",answer:{cmds:["$b = @'","# 3. Programs that start by themselves",`$safe = '^"?(C:\\\\Program Files|C:\\\\Windows|%windir%|%ProgramFiles%)'`,"foreach ($key in 'HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run', 'HKCU:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run') {","$k = Get-Item $key","foreach ($name in $k.Property) {","$cmd = $k.GetValue($name)",`if ($cmd -notmatch $safe) { Add-Finding 'Autostart' $name "Run key: $cmd" }`,"}","}","Get-ScheduledTask | Where-Object TaskPath -notlike '\\Microsoft\\*' | ForEach-Object {","$exe = $_.Actions[0].Execute",`if ($exe -notmatch $safe) { Add-Finding 'Autostart' $_.TaskName "Task by $($_.Author): $exe" }`,"}","'@","Add-Content C:\\Scripts\\Invoke-MorningAudit.ps1 $b","C:\\Scripts\\Invoke-MorningAudit.ps1"]},titleHtml:"Check 3: a Run key entry or a scheduled task outside <code>\\Microsoft\\</code> whose program is not under Program Files or Windows is a finding",detailHtml:"Read both Run keys, HKLM and HKCU. Mailbox and Tidebrowser are fine and must not appear."},{id:"logon",title:"Check 4: five or more failed sign-ins (event 4625) in the last day are a finding. Run it as Mira: it must say that it could not read the log, without red text",type:"simulated_state",condition:"wLike(C:\\Scripts\\Invoke-MorningAudit.ps1, /4625/) && wLike(C:\\Scripts\\Invoke-MorningAudit.ps1, /catch/i) && said(/Invoke-MorningAudit/i, /^(?![\\s\\S]*At line:)(?![\\s\\S]*\\b18\\b)[\\s\\S]*(Security|unauthori[sz]ed|not read)/i)",see:{t:"Check 4: failed sign-ins",id:"s-check-4-failed-sign-ins"},near:[{k:"if",cond:"said(/Invoke-MorningAudit/i, /At line:/)",html:"There is still red text. Add <code>-ErrorAction Stop</code> to <code>Get-WinEvent</code>, and put it in <code>try</code> with a <code>catch</code>."},{k:"if",cond:"said(/Invoke-MorningAudit/i, /\\b18\\b/)",html:"That ran as administrator. Run it once in the normal window too, to see how it handles the missing right."},{k:"cmd",re:"catch\\s*\\{\\s*\\}",fl:"i",html:"An empty catch hides that the check did not run. Report it with <code>Add-Finding</code>."}],hints:["<code>Get-WinEvent -FilterHashtable @{ LogName = &#39;Security&#39;; Id = 4625; StartTime = (Get-Date).AddDays(-1) } -ErrorAction Stop</code>, inside <code>try</code>.","<code>catch [System.UnauthorizedAccessException] { Add-Finding &#39;Sign-ins&#39; &#39;Security log&#39; &#39;Could not read the Security log. Run the audit as administrator.&#39; }</code>","Add the block from &quot;Check 4: failed sign-ins&quot; and run it in the normal window. No red, one finding about the log."],learnHtml:"This check needs a right that Mira does not have. A good audit says so and carries on with the other checks. That is what <code>try</code> with <code>-ErrorAction Stop</code> and a <code>catch</code> for the exact type are for.",answer:{cmds:["$b = @'","# 4. Failed sign-ins in the last day","try {","$events = Get-WinEvent -FilterHashtable @{ LogName = 'Security'; Id = 4625; StartTime = (Get-Date).AddDays(-1) } -ErrorAction Stop",`if ($events.Count -ge 5) { Add-Finding 'Sign-ins' 'Security log' "$($events.Count) failed sign-ins in the last day" }`,"}","catch [System.UnauthorizedAccessException] {","Add-Finding 'Sign-ins' 'Security log' 'Could not read the Security log. Run the audit as administrator.'","}","catch {","if ($_.Exception.Message -notmatch 'No events were found') { Add-Finding 'Sign-ins' 'Security log' $_.Exception.Message }","}","'@","Add-Content C:\\Scripts\\Invoke-MorningAudit.ps1 $b","C:\\Scripts\\Invoke-MorningAudit.ps1"]},titleHtml:"Check 4: five or more failed sign-ins (event 4625) in the last day are a finding. Run it as Mira: it must say that it could not read the log, without red text"},{id:"admin",title:"Now run the audit in PowerShell (Admin). How many sign-ins failed in the last day?",type:"answer_submitted",prompt:"Number",accept:["18"],see:{t:"Check 4: failed sign-ins",id:"s-check-4-failed-sign-ins"},near:[{k:"ans",v:"17",html:"That is the guessing from one computer. The question is all failed sign-ins of the last day."},{k:"ans",v:"19",html:"One of the events is three days old. The check looks at the last day only."},{k:"ans",v:"1",html:"Run the audit in the administrator window, where it may read the log."}],hints:["Open PowerShell (Admin) and run <code>C:\\Scripts\\Invoke-MorningAudit.ps1</code> there.","Read the line with Sign-ins.","It says <strong>18</strong> failed sign-ins in the last day. 17 of them came within a few minutes."],learnHtml:"In the administrator window the same script may read the Security log. Now the check really runs, and the number is the finding.",answer:{v:"18"},titleHtml:"Now run the audit in PowerShell (Admin). How many sign-ins failed in the last day?"},{id:"mp",title:"Check 5: Defender with real-time protection off, or with signatures older than 3 days, is a finding",type:"simulated_state",condition:"wLike(C:\\Scripts\\Invoke-MorningAudit.ps1, /Get-MpComputerStatus/i) && said(/Invoke-MorningAudit/i, /Defender|Signature/i)",see:{t:"Check 5: Defender",id:"s-check-5-defender"},near:[{k:"cmd",re:"Update-MpSignature",fl:"i",html:"That fixes the laptop, and you should, after the report. The task is to let the script notice."}],hints:["<code>$mp = Get-MpComputerStatus</code>, then <code>$mp.RealTimeProtectionEnabled</code> and <code>$mp.AntivirusSignatureAge</code>.","Two <code>if</code> lines with <code>Add-Finding</code>, inside <code>try</code> and <code>catch</code> like check 4.","Add the block from &quot;Check 5: Defender&quot; and run the script. Its signatures are 9 days old."],learnHtml:"Last month Defender was told to look away. Two properties of <code>Get-MpComputerStatus</code> say whether it is watching and how fresh its knowledge is.",answer:{cmds:["$b = @'","# 5. Microsoft Defender","try {","$mp = Get-MpComputerStatus -ErrorAction Stop","if (-not $mp.RealTimeProtectionEnabled) { Add-Finding 'Defender' 'Real-time protection' 'Off' }",`if ($mp.AntivirusSignatureAge -gt 3) { Add-Finding 'Defender' 'Signatures' "$($mp.AntivirusSignatureAge) days old" }`,"}","catch {",`Add-Finding 'Defender' 'Status' "Could not ask Defender: $($_.Exception.Message)"`,"}","'@","Add-Content C:\\Scripts\\Invoke-MorningAudit.ps1 $b","C:\\Scripts\\Invoke-MorningAudit.ps1"]},titleHtml:"Check 5: Defender with real-time protection off, or with signatures older than 3 days, is a finding"},{id:"out",title:"At the end, export the findings to the CSV of the day, like `C:\\Reports\\morning-audit-2026-11-18.csv`, and leave with exit code 1 when there are any, 0 when there are none. Run it and read `$LASTEXITCODE`",type:"simulated_state",condition:"((wLike(C:\\Reports\\morning-audit-2026-11-18.csv, /tmp_support/) && wLike(C:\\Reports\\morning-audit-2026-11-18.csv, /HLBackup|Harbourline Backup/)) || (wLike(C:\\Reports\\morning-audit.csv, /tmp_support/) && wLike(C:\\Reports\\morning-audit.csv, /HLBackup|Harbourline Backup/))) && said(/^\\s*\\$LASTEXITCODE\\s*$/i, /^\\s*1\\s*$/m)",see:{t:"Results: a CSV and an exit code",id:"s-results-a-csv-and-an-exit-code"},near:[{k:"if",cond:"said(/^\\s*\\$LASTEXITCODE\\s*$/i, /^\\s*0\\s*$/m)",html:"0 means all clear, and there are findings. Is the <code>exit 1</code> there, after the export?"},{k:"cmd",re:"^\\$\\?\\s*$",fl:"i",html:"<code>$?</code> only says whether the last command worked. The code itself is in <code>$LASTEXITCODE</code>."},{k:"cmd",re:"Export-Csv(?!.*-NoTypeInformation)",fl:"i",html:"Without <code>-NoTypeInformation</code>, Windows PowerShell writes a #TYPE line at the top of the file."}],hints:["<code>$findings | Export-Csv $OutFile -NoTypeInformation</code>, and make the folder first with <code>New-Item ... -Force</code>.","<code>if ($findings.Count -gt 0) { exit 1 }</code>, then <code>exit 0</code>. Run the script, then <code>$LASTEXITCODE</code>.","Add the block from &quot;Results: a CSV and an exit code&quot;, run the script, then <code>$LASTEXITCODE</code> prints 1."],learnHtml:"Priya reads the CSV; Task Scheduler and her monitoring read the exit code. Both come from the same list. <code>exit</code> ends the whole script, so it is the very last line.",answer:{cmds:["$b = @'","# Results","New-Item (Split-Path $OutFile) -ItemType Directory -Force | Out-Null","$findings | Export-Csv $OutFile -NoTypeInformation","if ($findings.Count -gt 0) { exit 1 }","exit 0","'@","Add-Content C:\\Scripts\\Invoke-MorningAudit.ps1 $b","C:\\Scripts\\Invoke-MorningAudit.ps1","$LASTEXITCODE"]},titleHtml:"At the end, export the findings to the CSV of the day, like <code>C:\\Reports\\morning-audit-2026-11-18.csv</code>, and leave with exit code 1 when there are any, 0 when there are none. Run it and read <code>$LASTEXITCODE</code>"},{id:"diff",title:"Compare today's CSV with yesterday's, `C:\\Reports\\morning-audit-2026-11-17.csv`, on Check and Item. Which service was a finding yesterday and is fine today?",type:"answer_submitted",prompt:"Service",accept:["Spooler","Print Spooler"],see:{t:"Today and yesterday",id:"s-today-and-yesterday"},near:[{k:"ans",v:"HLBackup",html:"That one is new today. Which service was only in yesterday&#39;s file?"},{k:"ans",v:"BITS",html:"BITS starts by hand on this laptop. Look at the rows with <code>&lt;=</code>."},{k:"cmd",re:"Compare-Object\\s+\\$old\\s+\\$new\\s*$",fl:"i",html:"Without <code>-Property</code> the whole rows are compared as text. Compare on <code>Check, Item</code>."}],hints:["<code>$old = Import-Csv C:\\Reports\\morning-audit-2026-11-17.csv</code>, <code>$new = Import-Csv C:\\Reports\\morning-audit-2026-11-18.csv</code>.","<code>Compare-Object $old $new -Property Check, Item</code>. <code>&lt;=</code> means only yesterday.","Yesterday <strong>Spooler</strong>, the Print Spooler, was stopped. Today it runs. HLBackup and the sign-ins are new."],learnHtml:"A finding that was there yesterday is known work. What changed overnight is the news. <code>Compare-Object</code> shows the rows that are only on one side.",answer:{v:"Spooler"},titleHtml:"Compare today&#39;s CSV with yesterday&#39;s, <code>C:\\Reports\\morning-audit-2026-11-17.csv</code>, on Check and Item. Which service was a finding yesterday and is fine today?"},{id:"sched",title:"Let it run every morning at 6:30, as SYSTEM, as a task called `Morning audit`",detail:"Only the administrator window may make a task for SYSTEM.",type:"simulated_state",condition:"taskat(Morning audit, 06:30) && taskLike(Morning audit, /Invoke-MorningAudit\\.ps1/i) && task(Morning audit, SYSTEM)",see:{t:"Every morning",id:"s-every-morning"},near:[{k:"if",cond:"task(Morning audit) && !task(Morning audit, SYSTEM)",html:"The task runs as Mira. Make it again with <code>-Principal $p</code> for SYSTEM, and <code>-Force</code>."},{k:"if",cond:"task(Morning audit) && !taskat(Morning audit, 06:30)",html:"The task is there, but at another time. Make it again with <code>-At 6:30am</code> and <code>-Force</code>."},{k:"cmd",re:`-Argument\\s+['"]?C:\\\\Scripts`,fl:"i",html:"The program is powershell.exe. The script goes into its argument, after <code>-File</code>."}],hints:["In PowerShell (Admin): an action with <code>-Execute powershell.exe -Argument &#39;-NoProfile -File C:\\Scripts\\Invoke-MorningAudit.ps1&#39;</code>.","A trigger with <code>-Daily -At 6:30am</code>, and a principal with <code>-UserId SYSTEM -RunLevel Highest</code>.","Then <code>Register-ScheduledTask &#39;Morning audit&#39; -Action $a -Trigger $t -Principal $p</code>."],learnHtml:"A script nobody starts is a script nobody runs. As a task for SYSTEM it runs at 6:30 whether anybody is signed in or not, with the right to read every log.",answer:{cmds:["[psadmin] $a = New-ScheduledTaskAction -Execute powershell.exe -Argument '-NoProfile -File C:\\Scripts\\Invoke-MorningAudit.ps1'","[psadmin] $t = New-ScheduledTaskTrigger -Daily -At 6:30am","[psadmin] $p = New-ScheduledTaskPrincipal -UserId SYSTEM -RunLevel Highest","[psadmin] Register-ScheduledTask 'Morning audit' -Action $a -Trigger $t -Principal $p"]},titleHtml:"Let it run every morning at 6:30, as SYSTEM, as a task called <code>Morning audit</code>",detailHtml:"Only the administrator window may make a task for SYSTEM."},{id:"rep",title:"Write the morning report for Priya",type:"simulated_state",condition:"report.ok",see:{t:"The report",id:"s-the-report"},near:[],hints:["Open the Report window. The first five answers are in the output of the script and in the details of Printer Status Check.","For the sign-ins: <code>Get-WinEvent ... | ForEach-Object { if ($_.Message -match &#39;Workstation Name:\\s+(\\S+)&#39;) { $Matches[1] } } | Group-Object -NoElement</code>, and the same with the account name.","tmp_support, HLBackup, PrintHelper, Printer Status Check by tmp_support, 18, Administrator from KIOSK-3, signatures 9 days old, and the script reported the log and carried on."],learnHtml:"The script points, you look closer. Most answers are in today&#39;s findings. For the sign-ins, group the events by account and computer, as the lesson shows, in the administrator window.",answer:{steps:["tmp_support, HLBackup, PrintHelper, Printer Status Check by tmp_support, 18, Administrator from KIOSK-3, signatures 9 days old, and the script reported the log and carried on."]},titleHtml:"Write the morning report for Priya"}],flags:[],quiz:[{id:"q1",prompt:"Why does the audit collect findings as objects in a list, instead of printing sentences?",options:["Objects can be exported to CSV, counted for the exit code and compared with yesterday","PowerShell cannot print sentences in a script","Sentences are slower","Lists use less memory"],correct:0,explanation:"The same objects become the screen output, the CSV for Priya, the count behind the exit code and the input of Compare-Object.",promptHtml:"Why does the audit collect findings as objects in a list, instead of printing sentences?",optionsHtml:["Objects can be exported to CSV, counted for the exit code and compared with yesterday","PowerShell cannot print sentences in a script","Sentences are slower","Lists use less memory"],explHtml:"The same objects become the screen output, the CSV for Priya, the count behind the exit code and the input of Compare-Object."},{id:"q2",prompt:"Mira runs the audit and cannot read the Security log. What should a good audit script do?",options:["Stop at once","Report that check as a finding of its own and carry on with the others","Ignore it","Try her password again"],correct:1,explanation:"A check that could not run is something to know. Hiding it gives a false all clear; stopping loses every check after it.",promptHtml:"Mira runs the audit and cannot read the Security log. What should a good audit script do?",optionsHtml:["Stop at once","Report that check as a finding of its own and carry on with the others","Ignore it","Try her password again"],explHtml:"A check that could not run is something to know. Hiding it gives a false all clear; stopping loses every check after it."},{id:"q3",prompt:"What is the exit code for?",options:["Nothing, it is only for C programs","It is shown in the CSV","It decides how long the script runs","Whoever started the script, a task, a monitoring tool or another script, sees at once whether something needs attention"],correct:3,explanation:"Task Scheduler shows it as the last result, and other tools can raise an alert on anything but 0 without reading the CSV.",promptHtml:"What is the exit code for?",optionsHtml:["Nothing, it is only for C programs","It is shown in the CSV","It decides how long the script runs","Whoever started the script, a task, a monitoring tool or another script, sees at once whether something needs attention"],explHtml:"Task Scheduler shows it as the last result, and other tools can raise an alert on anything but 0 without reading the CSV."},{id:"q4",prompt:"Why compare today's findings with yesterday's?",options:["A new finding is news, an old one is known work; the change tells you what happened overnight","Because the CSV is deleted every day","It is required by Windows","To make the report longer"],correct:0,explanation:"A list of 30 findings every day gets ignored. Two lines that say what is new get read.",promptHtml:"Why compare today&#39;s findings with yesterday&#39;s?",optionsHtml:["A new finding is news, an old one is known work; the change tells you what happened overnight","Because the CSV is deleted every day","It is required by Windows","To make the report longer"],explHtml:"A list of 30 findings every day gets ignored. Two lines that say what is new get read."},{id:"q5",prompt:"The audit runs as SYSTEM from a script in C:\\Scripts. What must you protect?",options:["The colour of the console","The name of the task","Who may change the script, because whoever can edit it runs code as SYSTEM every morning","Nothing, SYSTEM is safe"],correct:2,explanation:"A scheduled script is only as safe as the folder it lives in. Only administrators should be able to write to it, and the task should not run a copy from a user folder.",promptHtml:"The audit runs as SYSTEM from a script in C:\\Scripts. What must you protect?",optionsHtml:["The colour of the console","The name of the task","Who may change the script, because whoever can edit it runs code as SYSTEM every morning","Nothing, SYSTEM is safe"],explHtml:"A scheduled script is only as safe as the folder it lives in. Only administrators should be able to write to it, and the task should not run a copy from a user folder."}],groups:[{title:"Build it",checks:["skel","admins","svcs","auto","logon"]},{title:"Run it for real",checks:["admin","mp","out","diff"]},{title:"Every morning",checks:["sched","rep"]}],walk:`<ol>
<li>Add the <code>param()</code>, the list and <code>Add-Finding</code> to <code>C:\\Scripts\\Invoke-MorningAudit.ps1</code>, run it: nothing</li>
<li>Check 1: tmp_support</li>
<li>Check 2: HLBackup, Harbourline Backup Agent</li>
<li>Check 3: PrintHelper from Temp, Printer Status Check from C:\\Users\\Public</li>
<li>Check 4 in <code>try</code> and <code>catch</code>; as Mira: &quot;Could not read the Security log&quot;</li>
<li>In PowerShell (Admin): 18 failed sign-ins</li>
<li>Check 5: signatures 9 days old</li>
<li><code>Export-Csv</code>, <code>exit 1</code>; <code>$LASTEXITCODE</code> is 1</li>
<li><code>Compare-Object $old $new -Property Check, Item</code>: Spooler is solved, HLBackup and the sign-ins are new</li>
<li><code>Register-ScheduledTask &#39;Morning audit&#39;</code> as SYSTEM at 6:30</li>
<li>The report: tmp_support, HLBackup, PrintHelper, Printer Status Check by tmp_support, 18, Administrator, KIOSK-3, signatures 9 days old, reported and carried on</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to turn a list of manual checks into one script that anyone can run</li>
<li>How to collect findings as objects, show them, export them and count them</li>
<li>How to keep a script going when one check fails, and report that too</li>
<li>How an exit code tells a task or a tool whether somebody has to look</li>
<li>How to compare today with yesterday, and run the whole thing every morning</li>
</ul>
<h2 id="s-the-call">The call</h2>
<p>Priya Raman runs IT at Harbourline. Last month WS-12 was broken into, and you found it because Mira called. Every way back in was something a script could have seen: a new administrator, a Run key, a scheduled task, Defender told to look away. Priya wants one script, <code>C:\\Scripts\\Invoke-MorningAudit.ps1</code>, that looks at all of that every morning and tells her what needs attention before she has finished her coffee.</p>
<p>The file is already there, with her list of checks at the top in a comment. Open it with <code>notepad C:\\Scripts\\Invoke-MorningAudit.ps1</code>, or type the parts into the console with <code>Add-Content</code>.</p>
<h2 id="s-what-the-script-checks">What the script checks</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Check</th>
<th>Command</th>
<th>A finding is</th>
</tr>
</thead>
<tbody><tr>
<td>Administrators</td>
<td><code>Get-LocalGroupMember Administrators</code></td>
<td>Anyone but Administrator and mira</td>
</tr>
<tr>
<td>Services</td>
<td><code>Get-Service</code></td>
<td>StartType Automatic, but not Running</td>
</tr>
<tr>
<td>Run keys</td>
<td><code>Get-Item HKLM:\\...\\Run</code>, <code>HKCU:\\...\\Run</code></td>
<td>A program outside Program Files and Windows</td>
</tr>
<tr>
<td>Scheduled tasks</td>
<td><code>Get-ScheduledTask</code></td>
<td>A task outside <code>\\Microsoft\\</code> with such a program</td>
</tr>
<tr>
<td>Failed sign-ins</td>
<td><code>Get-WinEvent</code>, event <strong>4625</strong></td>
<td>Five or more in the last day</td>
</tr>
<tr>
<td>Defender</td>
<td><code>Get-MpComputerStatus</code></td>
<td>Real-time protection off, or signatures older than 3 days</td>
</tr>
</tbody></table></div>
<p>These are known places, so they make a good <strong>baseline</strong>: what this laptop should look like. Anything else is a finding, and each finding is one object with three properties: which check, which item, and a sentence about it.</p>
<h2 id="s-the-shape-of-the-script">The shape of the script</h2>
<pre><code>param([string]$OutFile = &quot;C:\\Reports\\morning-audit-$(Get-Date -Format &#39;yyyy-MM-dd&#39;).csv&quot;)
$findings = [System.Collections.Generic.List[object]]::new()
function Add-Finding {
    param([string]$Check, [string]$Item, [string]$Detail)
    $f = [pscustomobject]@{ Check = $Check; Item = $Item; Detail = $Detail }
    $findings.Add($f)
    $f
}
</code></pre>
<ul>
<li><code>param()</code> comes first in a script. With a default, the script runs alone, and a test can still give it another path.</li>
<li>The list keeps every finding for the CSV and for the exit code at the end.</li>
<li><code>Add-Finding</code> both stores the object and outputs it, so the findings also appear on the screen as one table.</li>
<li>A function inside a script must be defined before the lines that call it.</li>
</ul>
<p>Run a script by its path: <code>C:\\Scripts\\Invoke-MorningAudit.ps1</code>, or <code>.\\Invoke-MorningAudit.ps1</code> in its folder. The execution policy of this laptop is RemoteSigned, so your own scripts may run.</p>
<h2 id="s-check-1-administrators">Check 1: administrators</h2>
<pre><code>$expected = &#39;WS-12\\Administrator&#39;, &#39;WS-12\\mira&#39;
foreach ($m in Get-LocalGroupMember Administrators) {
    if ($m.Name -notin $expected) { Add-Finding &#39;Admins&#39; $m.Name &#39;Not on the list of expected administrators&#39; }
}
</code></pre>
<p><code>-notin</code> asks whether a value is missing from a list. The names come with the computer in front, so the list must have it too.</p>
<h2 id="s-check-2-services">Check 2: services</h2>
<pre><code>Get-Service | Where-Object { $_.StartType -eq &#39;Automatic&#39; -and $_.Status -ne &#39;Running&#39; } | ForEach-Object {
    Add-Finding &#39;Services&#39; $_.Name &quot;$($_.DisplayName) is set to Automatic but is $($_.Status)&quot;
}
</code></pre>
<p>A backup agent that should run and does not is a quiet disaster: nobody notices until the day the backup is needed. <code>Get-CimInstance Win32_Service</code> gives the same with StartMode and State.</p>
<h2 id="s-check-3-things-that-start-by-themselves">Check 3: things that start by themselves</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>Read it with</th>
</tr>
</thead>
<tbody><tr>
<td><code>HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run</code></td>
<td><code>(Get-Item $key).Property</code> for the names, <code>.GetValue($name)</code> for each command</td>
</tr>
<tr>
<td><code>HKCU:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run</code></td>
<td>The same, for the signed-in user</td>
</tr>
<tr>
<td>Scheduled tasks</td>
<td><code>Get-ScheduledTask</code>, with <code>.Actions[0].Execute</code> and <code>.Author</code></td>
</tr>
</tbody></table></div>
<pre><code>$safe = &#39;^&quot;?(C:\\\\Program Files|C:\\\\Windows|%windir%|%ProgramFiles%)&#39;
foreach ($key in &#39;HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run&#39;, &#39;HKCU:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run&#39;) {
    $k = Get-Item $key
    foreach ($name in $k.Property) {
        $cmd = $k.GetValue($name)
        if ($cmd -notmatch $safe) { Add-Finding &#39;Autostart&#39; $name &quot;Run key: $cmd&quot; }
    }
}
Get-ScheduledTask | Where-Object TaskPath -notlike &#39;\\Microsoft\\*&#39; | ForEach-Object {
    $exe = $_.Actions[0].Execute
    if ($exe -notmatch $safe) { Add-Finding &#39;Autostart&#39; $_.TaskName &quot;Task by $($_.Author): $exe&quot; }
}
</code></pre>
<p>Programs belong in Program Files or Windows, where only administrators may write. A program in <code>Temp</code>, <code>AppData</code> or <code>C:\\Users\\Public</code> can be replaced by anyone who can write there. In a regular expression a backslash must be doubled, and <code>^&quot;?</code> allows the quote that many Run commands start with.</p>
<h2 id="s-check-4-failed-sign-ins">Check 4: failed sign-ins</h2>
<p>Event <strong>4625</strong> means that a sign-in failed. One is a typo. Many in a row, for one account, from one computer, is somebody guessing.</p>
<pre><code>try {
    $events = Get-WinEvent -FilterHashtable @{ LogName = &#39;Security&#39;; Id = 4625; StartTime = (Get-Date).AddDays(-1) } -ErrorAction Stop
    if ($events.Count -ge 5) { Add-Finding &#39;Sign-ins&#39; &#39;Security log&#39; &quot;$($events.Count) failed sign-ins in the last day&quot; }
}
catch [System.UnauthorizedAccessException] {
    Add-Finding &#39;Sign-ins&#39; &#39;Security log&#39; &#39;Could not read the Security log. Run the audit as administrator.&#39;
}
catch {
    if ($_.Exception.Message -notmatch &#39;No events were found&#39;) { Add-Finding &#39;Sign-ins&#39; &#39;Security log&#39; $_.Exception.Message }
}
</code></pre>
<p>Only administrators may read the Security log. Run as Mira, <code>Get-WinEvent</code> fails, and that failure is a finding of its own: the check <strong>did not run</strong>. Without <code>try</code>, Priya would see red text in a log nobody reads. With <code>catch</code> and nothing in it, she would see a false all clear.</p>
<p><code>Get-WinEvent</code> also reports an error when nothing matches, &quot;No events were found&quot;, and with <code>-ErrorAction Stop</code> it lands in <code>catch</code>. For this check that is good news, not a finding.</p>
<p>To look closer, read the account and the computer out of each message:</p>
<pre><code>Get-WinEvent -FilterHashtable @{ LogName = &#39;Security&#39;; Id = 4625; StartTime = (Get-Date).AddDays(-1) } |
    ForEach-Object { if ($_.Message -match &#39;Failed:[\\s\\S]*?Account Name:\\s+(\\S+)&#39;) { $Matches[1] } } | Group-Object -NoElement
</code></pre>
<p>Use <code>Workstation Name:</code> or <code>Source Network Address:</code> in the pattern for where they came from.</p>
<h2 id="s-check-5-defender">Check 5: Defender</h2>
<pre><code>try {
    $mp = Get-MpComputerStatus -ErrorAction Stop
    if (-not $mp.RealTimeProtectionEnabled) { Add-Finding &#39;Defender&#39; &#39;Real-time protection&#39; &#39;Off&#39; }
    if ($mp.AntivirusSignatureAge -gt 3) { Add-Finding &#39;Defender&#39; &#39;Signatures&#39; &quot;$($mp.AntivirusSignatureAge) days old&quot; }
}
catch {
    Add-Finding &#39;Defender&#39; &#39;Status&#39; &quot;Could not ask Defender: $($_.Exception.Message)&quot;
}
</code></pre>
<p>Signatures normally update several times a day. Old ones mean that updates are broken or blocked, and new malware gets through.</p>
<h2 id="s-results-a-csv-and-an-exit-code">Results: a CSV and an exit code</h2>
<pre><code>New-Item (Split-Path $OutFile) -ItemType Directory -Force | Out-Null
$findings | Export-Csv $OutFile -NoTypeInformation
if ($findings.Count -gt 0) { exit 1 }
exit 0
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Exit code</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>0</code></td>
<td>All clear</td>
</tr>
<tr>
<td><code>1</code></td>
<td>Findings: somebody should look</td>
</tr>
<tr>
<td>Anything else</td>
<td>Your choice, for example <code>2</code> when the audit itself could not run</td>
</tr>
</tbody></table></div>
<p>After a script ends, <code>$LASTEXITCODE</code> holds its code. Task Scheduler shows it as the Last Run Result, and a monitoring tool can raise an alert on anything but 0 without reading a single line.</p>
<p><code>exit</code> ends the whole script, so put it at the very end. Inside a function, use <code>return</code>.</p>
<h2 id="s-today-and-yesterday">Today and yesterday</h2>
<p>One file per day makes the past easy to ask:</p>
<pre><code>$old = Import-Csv C:\\Reports\\morning-audit-2026-11-17.csv
$new = Import-Csv C:\\Reports\\morning-audit-2026-11-18.csv
Compare-Object $old $new -Property Check, Item
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>SideIndicator</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>=&gt;</code></td>
<td>Only today: new</td>
</tr>
<tr>
<td><code>&lt;=</code></td>
<td>Only yesterday: solved, or the check did not run</td>
</tr>
</tbody></table></div>
<p>Compare on Check and Item, not on Detail: &quot;8 days old&quot; and &quot;9 days old&quot; are the same finding.</p>
<h2 id="s-every-morning">Every morning</h2>
<p>Register the script as a task that runs as <strong>SYSTEM</strong>, so that it may read everything and runs even when nobody is signed in. Only the administrator window may do that.</p>
<pre><code>$a = New-ScheduledTaskAction -Execute powershell.exe -Argument &#39;-NoProfile -File C:\\Scripts\\Invoke-MorningAudit.ps1&#39;
$t = New-ScheduledTaskTrigger -Daily -At 6:30am
$p = New-ScheduledTaskPrincipal -UserId SYSTEM -RunLevel Highest
Register-ScheduledTask &#39;Morning audit&#39; -Action $a -Trigger $t -Principal $p
</code></pre>
<p><code>-NoProfile</code> keeps a profile script from changing what the audit does. A script that runs as SYSTEM must live where only administrators can write, or whoever can edit it runs code as SYSTEM every morning. That is exactly the trick that Printer Status Check uses.</p>
<h2 id="s-the-report">The report</h2>
<p>The script points; you still look. Open the Report window and answer from the findings, and where a finding is only a number, from a closer look in the administrator window.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/137/final" target="_blank" rel="noopener noreferrer">NIST SP 800-137, continuous monitoring</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4625" target="_blank" rel="noopener noreferrer">Event 4625: an account failed to log on</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_scripts" target="_blank" rel="noopener noreferrer">about_Scripts</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/compare-object" target="_blank" rel="noopener noreferrer">Compare-Object</a></li>
</ul>
`,module:"05-scripting",rabbits:[{id:"l12-knight-capital",title:"Seven servers out of eight",story:"On 1 August 2012 Knight Capital lost about 440 million dollars in 45 minutes. New trading code had been copied to seven of its eight servers. The eighth still had old code, which a reused setting woke up. A daily check that compared the servers with each other would have shown the odd one out.",clue:"Ask PowerShell what is different between two lists.",when:"tried(/Compare-Object/i)",link:["Knight Capital Group","https://en.wikipedia.org/wiki/Knight_Capital_Group"],clueHtml:"Ask PowerShell what is different between two lists."},{id:"l12-csv-injection",title:"A report that attacks its reader",story:"A CSV file is plain text until someone opens it in a spreadsheet. There, a cell that begins with = is a formula. If an attacker can get a name like =HYPERLINK(...) into a log or a form, your own report can carry it to the person who reads it. OWASP calls this CSV injection.",clue:"Read a CSV back into PowerShell, as a spreadsheet would.",when:"tried(/Import-Csv/i)",link:["CSV injection","https://owasp.org/www-community/attacks/CSV_Injection"],clueHtml:"Read a CSV back into PowerShell, as a spreadsheet would."},{id:"l12-exploit-wednesday",title:"Exploit Wednesday",story:"Microsoft publishes its security updates on the second Tuesday of each month, Patch Tuesday. Attackers compare the patched files with the old ones to find the holes, so the next day became known as Exploit Wednesday. Every day without updates is a day for them.",clue:"Bring Defender's knowledge up to date.",when:"tried(/Update-MpSignature/i)",link:["Patch Tuesday","https://en.wikipedia.org/wiki/Patch_Tuesday"],clueHtml:"Bring Defender&#39;s knowledge up to date."}]}]};export{o as default};
