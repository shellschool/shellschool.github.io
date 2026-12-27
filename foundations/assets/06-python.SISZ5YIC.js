import"./chunk.JYSITELL.js";var o={id:"06-python",number:6,title:"Python for security",tagline:"Write small programs that read logs, talk to servers and take the boring work off your hands.",skills:["Prompt and programs","Text and numbers","Lists and dictionaries","Functions","Files","Errors and debugging","JSON and CSV","Regular expressions","Command-line tools","Hashes and bytes","Network","Classes and tests","Safe code"],summary:"You begin with one line at the prompt and end with your own tools. Every program runs in a real terminal, with the messages that Python really gives, and every lab uses it for something a security team does.",qc:[19,19,19,13,9,9,5],rabbits:[{id:"py-braces",title:"Python has an opinion",story:"Many languages mark blocks with curly braces, and Python uses spaces. For years people asked for braces. The answer was built into the language itself, as an error message, in 2001. It has never changed.",clue:"Ask Python to import `braces` from its future.",when:"tried(/from\\s+__future__\\s+import\\s+braces/)",link:["What is __future__?","https://docs.python.org/3/library/__future__.html"],clueHtml:"Ask Python to import <code>braces</code> from its future."},{id:"py-zen",title:"Nineteen lines of wisdom",story:"Tim Peters wrote these rules in 1999 on a mailing list. There are 19, although he said that there are 20: the last one is missing on purpose. In the real Python, even its source code is a joke: the text is hidden with ROT13.",clue:"Import `this`.",when:"tried(/\\bimport\\s+this\\b/) || replLike(/^\\s*import\\s+this\\b/)",link:["PEP 20, the Zen of Python","https://peps.python.org/pep-0020/"],clueHtml:"Import <code>this</code>."}],labs:[{schema_version:1,id:"01-first-program",title:"Your first program",summary:"Talk to Python at its prompt, write a program in the editor, run it, and learn to read the message when it breaks.",track:"core",difficulty:"beginner",estimated_minutes:35,tags:["python","prompt","editor","print","input","traceback"],objectives:["Use the interactive prompt","Write and run a program","Ask the user for something","Read an error message"],standards:{nist:["SP 800-181"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["pyedit","terminal"],banner:!1,files:[{path:"/home/learner/berth.py",content:`# Tells the crane driver where the next ship goes
ship = "Northwind"
berth = 4
print("Next ship:", shp)
print("Berth:", berth)
`,age:3}],python:{tests:{hello:{file:"hello.py",title:"Prints one line: Hello, Harbourline",cases:[{name:"prints the greeting",out:"Hello, Harbourline"}]},greet:{file:"greet.py",title:"Asks for a name and greets that person",solution:`name = input("What is your name? ")
print("Welcome aboard,", name)
`,cases:[{name:"greets Mary",stdin:`Mary
`,has:["Welcome aboard","Mary"]},{name:"greets Lily Bright",stdin:`Lily Bright
`,has:["Lily Bright"],say:"The program has to use what the person types, not a fixed name."}]},berth:{file:"berth.py",title:"Runs to its end without an error",cases:[{name:"prints both lines",has:["Next ship: Northwind","Berth: 4"],code:0}]}}}},checks:[{id:"ver",title:"Which version of Python is on this server?",type:"answer_submitted",prompt:"Version",accept:["3.12.3","Python 3.12.3"],see:{t:"Why Python",id:"s-why-python"},near:[{k:"ans",v:"2",html:"Python 2 ended in 2020 and is not on this server. Ask <code>python3 --version</code>."},{k:"ans",v:"3.12",html:"Nearly. The complete version has a third number."}],hints:["Most commands tell their version with the same option.","The option has two dashes and is the word version.","Type <code>python3 --version</code>. It answers <strong>3.12.3</strong>."],learnHtml:"The program that runs Python is called the <strong>interpreter</strong>, and here it is the command <code>python3</code>. The version matters: Python 2 is long gone, and some features only exist in newer versions.",answer:{v:"3.12.3"},titleHtml:"Which version of Python is on this server?"},{id:"start",title:"Start Python in the terminal and add 17 and 25",type:"simulated_state",condition:"replLike(/^\\s*17\\s*\\+\\s*25|^\\s*25\\s*\\+\\s*17/)",see:{t:"The Python prompt",id:"s-the-python-prompt"},near:[{k:"cmd",re:"^17 ?\\+",fl:"",html:"That is right for Python, but you are still in the shell. Start <code>python3</code> first, and look for <code>&gt;&gt;&gt;</code>."},{k:"cmd",re:"^python *$",fl:"",html:"On this server the command has a 3 at the end: <code>python3</code>."}],hints:["Type <code>python3</code> and press Enter. The prompt changes to <code>&gt;&gt;&gt;</code>.","At <code>&gt;&gt;&gt;</code>, type the sum like on a calculator.","Type <code>python3</code>, then <code>17 + 25</code>."],learnHtml:"Without a file name, <code>python3</code> starts a <strong>prompt</strong>. You type one line and Python answers at once. This is the best place to try things, because nothing can go wrong.",answer:{cmds:["python3","17 + 25"]},titleHtml:"Start Python in the terminal and add 17 and 25"},{id:"power",title:"How many passwords are possible with exactly 8 small letters? Let Python work out 26 to the power of 8",type:"answer_submitted",prompt:"Number",accept:["208827064576","208,827,064,576","208_827_064_576"],see:{t:"Calculate and remember",id:"s-calculate-and-remember"},near:[{k:"ans",v:"208",html:"Python writes <code>*</code> for times. For &quot;to the power of&quot; you need two stars: <code>26 ** 8</code>."}],hints:["There are 26 letters, and 8 places. That is 26 times 26 times 26, eight times.","&quot;To the power of&quot; is written with two stars.","Type <code>26 ** 8</code>. It is <strong>208827064576</strong>, about 209 billion."],learnHtml:"Two stars mean &quot;to the power of&quot;. Attackers think in such numbers: each more letter in a password multiplies the work by 26. Eight small letters look like a lot, but a fast computer tries them all in minutes.",answer:{v:"208827064576"},titleHtml:"How many passwords are possible with exactly 8 small letters? Let Python work out 26 to the power of 8"},{id:"var",title:"Store 22 under the name `port`. Then let Python show `port + 1`",type:"simulated_state",condition:"replLike(/^\\s*port\\s*=\\s*22\\s*(#.*)?$/) && replLike(/^\\s*(print\\()?\\s*port\\s*\\+\\s*1/)",see:{t:"Calculate and remember",id:"s-calculate-and-remember"},near:[{k:"cmd",re:"^port ?== ?22",fl:"",html:"Two equals signs ask &quot;is it the same?&quot;. One equals sign stores a value."},{k:"cmd",re:"^22 ?= ?port",fl:"",html:"The name stands on the left: <code>port = 22</code>."}],hints:["First the name, then an equals sign, then the value.","<code>port = 22</code> prints nothing. That is normal. Then use the name.","Type <code>port = 22</code>, and in the next line <code>port + 1</code>."],learnHtml:"A <strong>variable</strong> is a name for a value. With one equals sign you store something, and later you use the name instead. You do not have to say what kind of value it is.",answer:{cmds:["port = 22","port + 1"]},titleHtml:"Store 22 under the name <code>port</code>. Then let Python show <code>port + 1</code>"},{id:"helpme",title:"Ask Python for help about `print`. What is the name of the argument that stands between the values?",type:"answer_submitted",prompt:"Argument",accept:["sep"],see:{t:"Getting help",id:"s-getting-help"},near:[{k:"ans",v:"end",html:"That one comes after the last value. You need the one between the values."},{k:"ans",v:"file",html:"That one says where the text goes. Look for &quot;between values&quot;."},{k:"ans",v:"separator",html:"That is what it means. In Python, the name is shorter."}],hints:["<code>help</code> is a function too, so it needs round brackets.","Type <code>help(print)</code> and look for the word &quot;between&quot;.","The argument is <strong>sep</strong>, short for separator. <code>print(&quot;a&quot;, &quot;b&quot;, sep=&quot;-&quot;)</code> gives <code>a-b</code>."],learnHtml:"Nobody knows every function by heart. <code>help()</code> shows what a function does and which <strong>arguments</strong> it takes. Professionals look things up all day.",answer:{v:"sep"},titleHtml:"Ask Python for help about <code>print</code>. What is the name of the argument that stands between the values?"},{id:"leave",title:"Leave the Python prompt and get back to your shell",type:"simulated_state",condition:"pyrepl-left",see:{t:"The Python prompt",id:"s-the-python-prompt"},near:[{k:"cmd",re:"^(quit|exit|logout|bye)$",fl:"",html:"Python tells you how: <code>exit()</code> with brackets, or Ctrl+D."}],hints:["Type the word <code>exit</code> and see what Python tells you.","It is a function: it needs brackets.","Type <code>exit()</code>, or press Ctrl+D on an empty line."],learnHtml:"At <code>&gt;&gt;&gt;</code> Linux commands do not work, and at <code>$</code> Python does not. So always look at the prompt. To leave, you call a function, or press the same keys that close a shell.",answer:{cmds:["exit()"]},titleHtml:"Leave the Python prompt and get back to your shell"},{id:"hello",title:"Write a program `hello.py` that prints `Hello, Harbourline`, and run it",type:"simulated_state",condition:"passes(hello)",see:{t:"Write a program",id:"s-write-a-program"},near:[{k:"if",cond:"failed(hello)",html:"Your program runs, but it prints something else. Compare it with <code>Hello, Harbourline</code>, comma included."},{k:"if",cond:"exists(/home/learner/hello.py) && !pyran(hello.py)",html:"The file is there. Now run it: <code>python3 hello.py</code>."},{k:"cmd",re:"^hello\\.py",fl:"",html:"The shell looks for a command with this name. Say who runs it: <code>python3 hello.py</code>."},{k:"cmd",re:"^print",fl:"",html:"That is Python. For this task the line belongs into a file: write it in the editor, save it as <code>hello.py</code> and run it."}],hints:["Open the Code Editor with its blue icon. File, New File gives you an empty page.","Text stands in quotes, and the quotes in brackets: <code>print(&quot;...&quot;)</code>. Ctrl+S saves the file.","Write <code>print(&quot;Hello, Harbourline&quot;)</code>, save it as <code>hello.py</code>, and press the green arrow. Or type <code>python3 hello.py</code> in the terminal."],learnHtml:"A <strong>program</strong> is a text file with lines of Python. In a program you need <code>print()</code> to show something. The file name ends in <code>.py</code>, so that people and editors know what is inside.",answer:{cmds:["cat > hello.py << 'EOF'",'print("Hello, Harbourline")',"EOF","python3 hello.py"]},titleHtml:"Write a program <code>hello.py</code> that prints <code>Hello, Harbourline</code>, and run it"},{id:"greet",title:"Write `greet.py`: it asks for a name with `input()` and answers `Welcome aboard,` and the name",detail:"Use the editor. The tests of the lab run by themselves when you run the program.",type:"simulated_state",condition:"passes(greet)",see:{t:"Ask the user",id:"s-ask-the-user"},near:[{k:"if",cond:`pyLike(greet.py, /print\\(.*["']name["']/)`,html:"<code>&quot;name&quot;</code> in quotes prints the word name. Without quotes, Python takes the stored value."},{k:"if",cond:"failed(greet, greets Lily Bright) && !failed(greet, greets Mary)",html:"It works for one name. Use what the person typed, not a fixed name."},{k:"if",cond:"failed(greet)",html:"Look at Testing in the editor. It shows what your program printed and what was expected."}],hints:["You need two lines: one asks and stores the answer, the other one prints.","The first line: <code>name = input(&quot;What is your name? &quot;)</code>. The second uses <code>print</code> with the text, a comma, and <code>name</code> without quotes.","Write <code>name = input(&quot;What is your name? &quot;)</code> and below it <code>print(&quot;Welcome aboard,&quot;, name)</code>. Save it as <code>greet.py</code> and run it."],learnHtml:"<code>input()</code> shows a question, waits for a line, and gives it back to you. Store it under a name, or it is gone. The lab tests your program with other names than yours, so do not write a fixed name into it.",answer:{cmds:["cat > greet.py << 'EOF'",'name = input("What is your name? ")','print("Welcome aboard,", name)',"EOF","echo Paige | python3 greet.py"]},titleHtml:"Write <code>greet.py</code>: it asks for a name with <code>input()</code> and answers <code>Welcome aboard,</code> and the name",detailHtml:"Use the editor. The tests of the lab run by themselves when you run the program."},{id:"line",title:"Run `berth.py`. In which line does Python find the mistake?",type:"answer_submitted",prompt:"Line",accept:["4","line 4","four"],see:{t:"When it breaks",id:"s-when-it-breaks"},near:[{k:"ans",v:"5",html:"Line 5 would be next, but the program never got there."},{k:"ans",v:"2",html:"Line 2 is where the right name is written. Python noticed the problem later."}],hints:["Run it: <code>python3 berth.py</code>. Read the last line first.","The line above has the number. It begins with <code>File</code>.","The traceback says <code>line</code> <strong>4</strong>, and it marks the place with <code>^^^</code>."],learnHtml:"Somebody wrote <code>berth.py</code> in a hurry. The message that Python prints is called a <strong>traceback</strong>. It looks long, but it answers the two questions you have: what is wrong, and where.",answer:{v:"4"},titleHtml:"Run <code>berth.py</code>. In which line does Python find the mistake?"},{id:"fix",title:"Repair `berth.py`, so that it prints both lines",type:"simulated_state",condition:"passes(berth)",see:{t:"When it breaks",id:"s-when-it-breaks"},near:[{k:"if",cond:"pyLike(berth.py, /^shp\\s*=/m)",html:"That works too, but then two names mean the same thing. Repair the name in line 4 instead."},{k:"if",cond:"failed(berth) && pyran(berth.py)",html:"There is still something wrong. Read the last line of the message again."}],hints:["Which name was given a value in line 2? Which one is used in line 4?","One letter is missing in line 4.","In line 4, change <code>shp</code> to <code>ship</code>. Save, and run it again."],learnHtml:"The last line of the traceback even suggests the right name. Open the file in the editor: the editor marks the same place with a dotted line, before you run anything.",answer:{cmds:["sed -i 's/shp/ship/' berth.py","python3 berth.py"]},titleHtml:"Repair <code>berth.py</code>, so that it prints both lines"},{id:"direct",title:"Make `hello.py` start with `./hello.py`, like any other command",type:"simulated_state",condition:"typed(/^(\\.\\/|~\\/|\\/home\\/learner\\/)hello\\.py/)",see:{t:"Start it like a command",id:"s-start-it-like-a-command"},near:[{k:"cmd",re:"^\\.\\/hello\\.py",fl:"",html:"&quot;Permission denied&quot; means the file is not executable: <code>chmod +x hello.py</code>. An odd syntax error means the first line is missing, so bash tries to read your Python."},{k:"if",cond:"mode(/home/learner/hello.py, 755) && !pyLike(hello.py, /^#!/)",html:"It is executable now. The first line has to say who runs it: <code>#!/usr/bin/env python3</code>."}],hints:["Three steps: the first line of the file, the permission to execute, then start it with <code>./</code>.","The first line is <code>#!/usr/bin/env python3</code>. The permission: <code>chmod +x hello.py</code>.","Put <code>#!/usr/bin/env python3</code> above your print line, then <code>chmod +x hello.py</code>, then <code>./hello.py</code>."],learnHtml:"Shell scripts name their interpreter in the first line, and Python programs can do it too. After that, and with the right permission, nobody has to know in which language your tool is written.",answer:{cmds:["sed -i '1i #!/usr/bin/env python3' hello.py","chmod +x hello.py","./hello.py"]},titleHtml:"Make <code>hello.py</code> start with <code>./hello.py</code>, like any other command"}],flags:[],quiz:[{id:"q1",prompt:"What does `>>>` tell you?",options:["You are root","You are at the Python prompt, not in the shell","An error has happened","The program is still running"],correct:1,explanation:"The shell shows `$`. Python shows `>>>`, and `...` when it waits for the rest of a block.",promptHtml:"What does <code>&gt;&gt;&gt;</code> tell you?",optionsHtml:["You are root","You are at the Python prompt, not in the shell","An error has happened","The program is still running"],explHtml:"The shell shows <code>$</code>. Python shows <code>&gt;&gt;&gt;</code>, and <code>...</code> when it waits for the rest of a block."},{id:"q2",prompt:"A program prints `NameError: name 'prt' is not defined. Did you mean: 'port'?` What happened?",options:["A module is missing","A name was used that nobody had given a value","The file does not exist"],correct:1,explanation:"Python only knows names that were assigned before. Usually it is a typing mistake, and Python even suggests the right name.",promptHtml:"A program prints <code>NameError: name &#39;prt&#39; is not defined. Did you mean: &#39;port&#39;?</code> What happened?",optionsHtml:["A module is missing","A name was used that nobody had given a value","The file does not exist"],explHtml:"Python only knows names that were assigned before. Usually it is a typing mistake, and Python even suggests the right name."},{id:"q3",prompt:"Where do you start to read an error message of Python?",options:["In the middle, at the line with your code","At the first line: it names the kind of error","Anywhere: all lines say the same thing","At the last line: it says what went wrong"],correct:3,explanation:"The last line has the kind of the error and a sentence. The lines above it say where it happened.",promptHtml:"Where do you start to read an error message of Python?",optionsHtml:["In the middle, at the line with your code","At the first line: it names the kind of error","Anywhere: all lines say the same thing","At the last line: it says what went wrong"],explHtml:"The last line has the kind of the error and a sentence. The lines above it say where it happened."},{id:"q4",prompt:"What does `input()` always give you, even when the person types 42?",options:["A number","True or False","Text"],correct:2,explanation:"It is text. To calculate with it, you change it first: `int(input())`.",promptHtml:"What does <code>input()</code> always give you, even when the person types 42?",optionsHtml:["A number","True or False","Text"],explHtml:"It is text. To calculate with it, you change it first: <code>int(input())</code>."},{id:"q5",prompt:'`print("port")` and `print(port)`: what is the difference?',options:["The first shows the word port, the second the stored value","The second is an error, because text always needs quotes","There is none: both show the value that is stored in port"],correct:0,explanation:"Quotes make text. Without quotes it is a name, and Python looks up its value.",promptHtml:"<code>print(&quot;port&quot;)</code> and <code>print(port)</code>: what is the difference?",optionsHtml:["The first shows the word port, the second the stored value","The second is an error, because text always needs quotes","There is none: both show the value that is stored in port"],explHtml:"Quotes make text. Without quotes it is a name, and Python looks up its value."}],groups:[{title:"At the prompt",checks:["ver","start","power","var","helpme","leave"]},{title:"Your own programs",checks:["hello","greet"]},{title:"When it breaks",checks:["line","fix","direct"]}],walk:`<ol>
<li><code>python3 --version</code></li>
<li><code>python3</code>, then <code>17 + 25</code></li>
<li><code>26 ** 8</code></li>
<li><code>port = 22</code>, then <code>port + 1</code></li>
<li><code>help(print)</code>: the argument is <code>sep</code></li>
<li><code>exit()</code></li>
<li>In the editor: <code>print(&quot;Hello, Harbourline&quot;)</code>, save as <code>hello.py</code>, run it</li>
<li><code>name = input(&quot;What is your name? &quot;)</code> and <code>print(&quot;Welcome aboard,&quot;, name)</code>, save as <code>greet.py</code>, run it</li>
<li><code>python3 berth.py</code>, and read <code>line 4</code></li>
<li>Change <code>shp</code> to <code>ship</code> in line 4</li>
<li>Put <code>#!/usr/bin/env python3</code> in line 1 of <code>hello.py</code>, <code>chmod +x hello.py</code>, <code>./hello.py</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to try things at the Python prompt</li>
<li>How to write a program in an editor and run it</li>
<li>How to ask the user for something</li>
<li>How to read an error message, so that it helps you</li>
</ul>
<h2 id="s-why-python">Why Python</h2>
<p>Python is a <strong>programming language</strong>: a way to write down steps that a computer then follows. It is the language you will meet most often in security work. Many tools are written in it, it is on almost every Linux server, and short programs are easy to read, also for the colleague who gets yours at three in the morning.</p>
<p>The program that reads and runs your text is called the <strong>interpreter</strong>. On Linux it is the command <code>python3</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><code>python3 --version</code></td>
<td>Shows the version, and nothing else</td>
</tr>
<tr>
<td><code>python3</code></td>
<td>Starts the prompt</td>
</tr>
<tr>
<td><code>python3 hello.py</code></td>
<td>Runs the program in this file</td>
</tr>
<tr>
<td><code>python3 -c &#39;print(2 + 2)&#39;</code></td>
<td>Runs one line, without a file</td>
</tr>
</tbody></table></div>
<p>This course uses Python 3.12. Old texts on the internet sometimes show Python 2, which ended in 2020. You recognise it by <code>print &quot;hello&quot;</code> without brackets, and that is an error today.</p>
<h2 id="s-the-python-prompt">The Python prompt</h2>
<p>Type <code>python3</code>, and you get a <strong>prompt</strong> of its own:</p>
<pre><code>Python 3.12.3 (main, ...) on linux
Type &quot;help&quot;, &quot;copyright&quot;, &quot;credits&quot; or &quot;license&quot; for more information.
&gt;&gt;&gt; 2 + 3
5
</code></pre>
<p>You type one line, Python answers at once. That is perfect for trying things.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You see</th>
<th>It means</th>
</tr>
</thead>
<tbody><tr>
<td><code>$</code> at the end</td>
<td>You are in the shell. Linux commands work here</td>
</tr>
<tr>
<td><code>&gt;&gt;&gt;</code></td>
<td>You are in Python. Python works here, <code>ls</code> does not</td>
</tr>
<tr>
<td><code>...</code></td>
<td>Python waits for the rest. Finish the line, or press Enter on an empty line</td>
</tr>
</tbody></table></div>
<p>The prompt shows the value of what you typed. In a program that does not happen: there you need <code>print()</code>.</p>
<p>To <strong>leave</strong>, type <code>exit()</code> or press Ctrl+D on an empty line. The arrow keys bring back earlier lines, as in the shell.</p>
<h2 id="s-calculate-and-remember">Calculate and remember</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Does</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>+</code> <code>-</code> <code>*</code> <code>/</code></td>
<td>plus, minus, times, divided by</td>
<td><code>7 / 2</code> is <code>3.5</code></td>
</tr>
<tr>
<td><code>**</code></td>
<td>to the power of</td>
<td><code>2 ** 10</code> is <code>1024</code></td>
</tr>
<tr>
<td><code>( )</code></td>
<td>first this</td>
<td><code>(1 + 2) * 3</code> is <code>9</code></td>
</tr>
</tbody></table></div>
<p>A <strong>variable</strong> is a name for a value. One equals sign stores it:</p>
<pre><code>&gt;&gt;&gt; port = 22
&gt;&gt;&gt; port
22
&gt;&gt;&gt; port + 1
23
</code></pre>
<p>Read <code>port = 22</code> as &quot;port becomes 22&quot;. It is not a question and not mathematics. A name may have letters, digits and <code>_</code>, but it cannot start with a digit. Capitals matter: <code>port</code> and <code>Port</code> are two names.</p>
<p>Text stands in quotes, <code>&quot;like this&quot;</code> or <code>&#39;like this&#39;</code>. Without quotes, Python takes a word for a name.</p>
<h2 id="s-getting-help">Getting help</h2>
<p><code>help(print)</code> explains a function. A long text opens in a reader that you leave with <code>q</code>. <code>help()</code> works for everything: <code>help(len)</code>, <code>help(str.split)</code>, and for your own functions too.</p>
<p>A <strong>function</strong> is a ready-made piece of work with a name. You <strong>call</strong> it with round brackets, and the values between the brackets are its <strong>arguments</strong>: <code>print(&quot;Berth&quot;, 4)</code>. An argument with a name looks like this: <code>print(&quot;a&quot;, &quot;b&quot;, sep=&quot;-&quot;)</code> prints <code>a-b</code>.</p>
<h2 id="s-write-a-program">Write a program</h2>
<p>A <strong>program</strong> is a text file with lines of Python. The name ends in <code>.py</code>. Python runs it from the top to the bottom.</p>
<pre><code class="language-python"># My first program. Text after # is a comment: for people, Python skips it
city = &quot;Hamburg&quot;
print(&quot;Ships from&quot;, city)
print(&quot;Done&quot;)
</code></pre>
<p>Write it in the <strong>Code Editor</strong>: File, New File, then Ctrl+S to save. Run it with <code>python3 ships.py</code> in the terminal, or with the green arrow. The editor writes the same command into its own terminal for you.</p>
<p><code>print()</code> writes its values with a space between them and starts a new line at the end.</p>
<h2 id="s-ask-the-user">Ask the user</h2>
<pre><code class="language-python">name = input(&quot;What is your name? &quot;)
print(&quot;Welcome aboard,&quot;, name)
</code></pre>
<p><code>input()</code> shows the text in the brackets, waits until somebody types a line and presses Enter, and gives you that line. It is always <strong>text</strong>, even when it looks like a number.</p>
<h2 id="s-when-it-breaks">When it breaks</h2>
<p>Every programmer sees error messages all day. They are not a punishment. They tell you exactly where to look. This is a <strong>traceback</strong>:</p>
<pre><code>Traceback (most recent call last):
  File &quot;/home/learner/depot.py&quot;, line 3, in &lt;module&gt;
    print(prt + 1)
          ^^^
NameError: name &#39;prt&#39; is not defined. Did you mean: &#39;port&#39;?
</code></pre>
<p>Read it from the bottom:</p>
<ol>
<li><strong>The last line</strong> says what went wrong: the kind of error, and a sentence about it.</li>
<li><strong>The line with <code>^^^^</code></strong> marks the place in the text.</li>
<li><strong><code>line 3</code></strong> is the line number in the file.</li>
</ol>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Usually means</th>
</tr>
</thead>
<tbody><tr>
<td><code>NameError</code></td>
<td>A name that nobody has given a value. Often a typing mistake</td>
</tr>
<tr>
<td><code>SyntaxError</code></td>
<td>Python cannot read the line: a missing quote, bracket or colon. Nothing of the program has run</td>
</tr>
<tr>
<td><code>IndentationError</code></td>
<td>Wrong spaces at the start of a line</td>
</tr>
<tr>
<td><code>TypeError</code></td>
<td>The right thing with the wrong kind of value, like text plus a number</td>
</tr>
</tbody></table></div>
<p>The line that Python names is where it noticed the problem. With a missing bracket, the mistake can be one line earlier.</p>
<h2 id="s-start-it-like-a-command">Start it like a command</h2>
<p>Shell scripts begin with a line that names their interpreter. Python programs can do the same:</p>
<pre><code class="language-python">#!/usr/bin/env python3
</code></pre>
<p>This is the <strong>shebang</strong> line, and it must be the very first line. Then <code>chmod +x ships.py</code> makes the file executable, and <code>./ships.py</code> starts it.</p>
<h2 id="s-what-is-different-here">What is different here</h2>
<p>This Python is a simulation that runs in your browser. The language, the messages and the most used modules behave as in Python 3.12. A few big things are missing, for example graphics, <code>async</code> and complex numbers. When you use a module that is not here, Python says so.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/tutorial/" target="_blank" rel="noopener noreferrer">The Python Tutorial, from the people who make Python</a></li>
<li><a href="https://docs.python.org/3.12/tutorial/interpreter.html" target="_blank" rel="noopener noreferrer">Using the Python interpreter</a></li>
<li><a href="https://docs.python.org/3.12/library/functions.html" target="_blank" rel="noopener noreferrer">Built-in functions: the complete list</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-snake",title:"Not named after a snake",story:"Guido van Rossum started Python around Christmas 1989, to keep himself busy. He was reading scripts of the comedy group Monty Python and wanted a short, odd name. The snake came later. That is why old examples say spam and eggs.",clue:"Let `print` say what is on the menu in the most famous sketch about tinned meat.",when:"replLike(/spam/i) || pyLike(hello.py, /spam/i) || tried(/\\bspam\\b/i)",link:["Why is it called Python?","https://docs.python.org/3/faq/general.html#why-is-it-called-python"],clueHtml:"Let <code>print</code> say what is on the menu in the most famous sketch about tinned meat."},{id:"py-xkcd",title:"Flying is a standard feature",story:"In 2007 a web comic showed a man floating in the sky: Python was so easy that he typed import antigravity. The people behind Python liked it, and since 2008 this line really exists. In the real one it opens the comic in your browser.",clue:"Import the module that switches off gravity.",when:"tried(/import antigravity/) || replLike(/^import antigravity/)",link:["The comic","https://xkcd.com/353/"],clueHtml:"Import the module that switches off gravity."},{id:"py-hello",title:"The oldest first program",story:"Almost everybody begins with the same two words. They are from a book about the language C by Brian Kernighan and Dennis Ritchie, 1978, and from notes a few years older. Kernighan said he had seen a cartoon of a chick that came out of its egg and said Hello, World.",clue:"Python has a hidden module that says it for you. Its name has two underscores on each side of hello. Start it with `python3 -m`.",when:"tried(/-m *__hello__/)",link:["Hello, World!","https://en.wikipedia.org/wiki/%22Hello,_World!%22_program"],clueHtml:"Python has a hidden module that says it for you. Its name has two underscores on each side of hello. Start it with <code>python3 -m</code>."}]},{schema_version:1,id:"02-text-and-numbers",title:"Text and numbers",summary:"Every tool turns text into numbers and back. Cut banners and mail addresses apart, clean what people typed, calculate with it, and print a result that somebody can read.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["python","strings","numbers","slicing","f-strings","types"],objectives:["Tell text from numbers and change one into the other","Cut parts out of a text","Clean text that people typed","Print results in a neat form"],standards:{nist:["SP 800-181"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,files:[{path:"/home/learner/samples.py",age:2,content:`# Some texts from our servers. Load them into the prompt with: python3 -i samples.py
token = "hl_live_7QxM2vRt9KpLw"
banner = "SSH-2.0-OpenSSH_8.9p1 Ubuntu-3ubuntu0.6"
messy = "   Mary.OAKLEY@Harbourline.LAB \\n"
`},{path:"/home/learner/containers.py",age:9,content:`# How many containers will be in the yard tonight?
here = 120
arriving = input("How many containers arrive today? ")
print("Tonight:", here + arriving)
`}],python:{open:"samples.py",tests:{yard:{file:"containers.py",title:"Adds the containers that arrive to the 120 that are here",solution:`# How many containers will be in the yard tonight?
here = 120
arriving = int(input("How many containers arrive today? "))
print("Tonight:", here + arriving)
`,cases:[{name:"30 arrive",stdin:`30
`,has:["/Tonight:? *150\\b/"]},{name:"none arrive",stdin:`0
`,has:["/Tonight:? *120\\b/"],say:"With 0 new containers, the 120 old ones are still there."}]},mask:{file:"mask.py",title:"Shows only the first 4 characters of a secret, and its length",solution:`secret = input("Secret: ")
print(f"{secret[:4]}... ({len(secret)} characters)")
`,cases:[{name:"masks a token",stdin:`hl_live_7QxM2vRt9KpLw
`,has:["hl_l...","/\\b21\\b/"],not:["hl_li"]},{name:"masks another secret",stdin:`Quay-Lantern-42
`,has:["Quay...","/\\b15\\b/"],not:["Quay-"],say:"The program has to work for every secret, not only for the one in samples.py."}]},mail:{file:"mail.py",title:"Takes a mail address apart into user and domain",solution:`address = input("Mail address: ").strip().lower()
user, domain = address.split("@")
print("User:", user)
print("Domain:", domain)
`,cases:[{name:"a clean address",stdin:`ops@harbourline.lab
`,has:["/User: *ops$/m","/Domain: *harbourline\\.lab$/m"]},{name:"capitals and spaces",stdin:`  Mary.OAKLEY@Harbourline.LAB 
`,has:["/User: *mary\\.oakley$/","/Domain: *harbourline\\.lab$/"],say:"People type spaces and capitals. Clean the address before you cut it."}]},disk:{file:"disk.py",title:"Says how full a disk is, with one digit after the point",solution:`used = float(input("Used GB: "))
total = float(input("Total GB: "))
print(f"Used: {used / total * 100:.1f} %")
`,cases:[{name:"37.5 of 60 GB",stdin:`37.5
60
`,has:["/Used: *62\\.5 ?%/"]},{name:"2 of 3 GB",stdin:`2
3
`,has:["/Used: *66\\.7 ?%/"],say:"One digit after the point, not sixteen. An f-string can round for you."}]},crack:{file:"crack.py",title:"How long does it take to try all passwords of small letters?",solution:`length = int(input("Length: "))
passwords = 26 ** length
hours = passwords / 10_000_000_000 / 3600
print(f"{passwords:,} passwords")
print(f"{hours:.2f} hours")
`,cases:[{name:"8 letters",stdin:`8
`,has:["208,827,064,576","/\\b0\\.01 hours/"]},{name:"11 letters",stdin:`11
`,has:["3,670,344,486,987,776","/\\b101\\.95 hours/"],say:"10,000,000,000 tries per second, and 3600 seconds in an hour."}]}}}},checks:[{id:"kind",title:'What type does Python give to `"443"`, with the quotes? Ask with `type()`',type:"answer_submitted",prompt:"Type",accept:["str","<class 'str'>","string"],see:{t:"Types",id:"s-types"},near:[{k:"ans",v:"int",html:"That is the type of <code>443</code> without quotes. Ask again with the quotes."},{k:"ans",v:"text",html:"Right idea. Python has its own word for text: look at the answer of <code>type(&quot;443&quot;)</code>."}],hints:["Start <code>python3</code>. There is a function that tells you the type of a value.","Put the value with its quotes between the brackets: <code>type(&quot;443&quot;)</code>.","It answers <code>&lt;class &#39;str&#39;&gt;</code>. The type is <strong>str</strong>, short for string."],learnHtml:"For a person, <code>443</code> and <code>&quot;443&quot;</code> look the same. Python treats them differently: one is a number, the other is a row of three characters. Many first errors come from mixing them, so learn to ask.",answer:{v:"str"},titleHtml:"What type does Python give to <code>&quot;443&quot;</code>, with the quotes? Ask with <code>type()</code>"},{id:"conv",title:'At the prompt, turn the text `"443"` into a number and add 1 to it',type:"simulated_state",condition:`replLike(/\\bint\\(\\s*["']443["']\\s*\\)/) && replOutLike(/^444\\s*$/)`,see:{t:"Types",id:"s-types"},near:[{k:"cmd",re:`^["']443["'] ?\\+ ?1`,fl:"",html:"Python does not know whether to glue or to add. Change the text first: <code>int(&quot;443&quot;)</code>."},{k:"cmd",re:"^443 ?\\+ ?1",fl:"",html:"That works, but 443 is a number already. Try it with the text <code>&quot;443&quot;</code>."},{k:"cmd",re:"^int\\(443\\)",fl:"",html:"443 without quotes is a number already. Put it in quotes, as if it came from a file."}],hints:["<code>&quot;443&quot; + 1</code> is an error. The text has to become a number first.","The function has the name of the type that you want: <code>int</code>.","At <code>&gt;&gt;&gt;</code>, type <code>int(&quot;443&quot;) + 1</code>."],learnHtml:"Everything that comes from outside is text: input, files, answers from servers. <code>int()</code> makes a number out of it. If the text is not a number, you get a <code>ValueError</code>, which is much better than a wrong result.",answer:{cmds:["python3",'int("443") + 1']},titleHtml:"At the prompt, turn the text <code>&quot;443&quot;</code> into a number and add 1 to it"},{id:"rest",title:"A log has 10000 lines. You cut it into files of 750 lines. How many lines are in the last, incomplete file?",type:"answer_submitted",prompt:"Lines",accept:["250"],see:{t:"Calculate",id:"s-calculate"},near:[{k:"ans",v:"13",html:"That is the number of full files, <code>10000 // 750</code>. How many lines are left after them?"},{k:"ans",v:"13.3",html:"That is <code>/</code>. The rest comes from the percent sign: <code>10000 % 750</code>."}],hints:["You need the rest of a division, not the result.","The sign is <code>%</code>.","<code>10000 % 750</code> gives <strong>250</strong>. And <code>10000 // 750</code> says that there are 13 full files before it."],learnHtml:"There are three ways to divide. <code>/</code> gives a fraction, <code>//</code> how often it fits, and <code>%</code> what is left over. The last one is called <strong>modulo</strong>, and you will meet it again in loops, clocks and encryption.",answer:{v:"250"},titleHtml:"A log has 10000 lines. You cut it into files of 750 lines. How many lines are in the last, incomplete file?"},{id:"long",title:"Load `samples.py` with `python3 -i samples.py`. How many characters does `token` have?",type:"answer_submitted",prompt:"Characters",accept:["21"],see:{t:"Cut text apart",id:"s-cut-text-apart"},near:[{k:"ans",v:"23",html:"Without the quotes, please. <code>len(token)</code> counts only what is inside."},{k:"ans",v:"5",html:"That is the word token. Without quotes you get the variable: <code>len(token)</code>."}],hints:["Leave the prompt first if you are still in it: <code>exit()</code>. Then start the file with <code>-i</code>.","The function for the length is <code>len</code>.","<code>python3 -i samples.py</code>, then <code>len(token)</code>. It is <strong>21</strong>."],learnHtml:"<code>python3 -i file.py</code> runs a file and then leaves you at the prompt, with all its variables. That is handy for looking at data. <code>len()</code> counts characters, and works for lists and other things too.",answer:{v:"21"},titleHtml:"Load <code>samples.py</code> with <code>python3 -i samples.py</code>. How many characters does <code>token</code> have?"},{id:"cut",title:"Cut `OpenSSH_8.9p1` out of `banner`, at the same prompt",detail:"With a slice, with split(), or with both. Do not type the version yourself.",type:"simulated_state",condition:"replOutLike(/^'?OpenSSH_8\\.9p1'?\\s*$/) && replLike(/banner/)",see:{t:"Cut text apart",id:"s-cut-text-apart"},near:[{k:"cmd",re:"^banner\\[8:20\\]",fl:"",html:"Nearly. The second number is not included, so go one further."},{k:"cmd",re:"^banner\\[7:",fl:"",html:"The first character has the number 0. Go one step to the right."},{k:"cmd",re:`^banner\\.split\\(["']-["']\\)`,fl:"",html:"Good idea. The part you need is <code>[2]</code>, and it still has something behind a space."}],hints:["Type <code>banner</code> to see it. What stands before and after the part you need?","<code>banner.split()</code> cuts at the spaces, and <code>[0]</code> takes the first part. Eight characters are still in front of the name.","Type <code>banner.split()[0][8:]</code>, or <code>banner[8:21]</code>."],learnHtml:"Servers introduce themselves with a <strong>banner</strong>. The version in it tells you which updates are missing, so scanners cut it out all day. You can count the positions, or split at a sign and cut the rest.",answer:{cmds:["exit()","python3 -i samples.py","banner.split()[0][8:]"]},titleHtml:"Cut <code>OpenSSH_8.9p1</code> out of <code>banner</code>, at the same prompt",detailHtml:"With a slice, with split(), or with both. Do not type the version yourself."},{id:"clean",title:"Make a clean address out of `messy`: no spaces around it, only small letters",type:"simulated_state",condition:"replOutLike(/^'?mary\\.oakley@harbourline\\.lab'?\\n$/) && replLike(/messy/)",see:{t:"Clean and search text",id:"s-clean-and-search-text"},near:[{k:"cmd",re:"^messy\\.lower\\(\\)\\s*$",fl:"",html:"The capitals are gone, the spaces and the <code>\\n</code> are still there. Add <code>.strip()</code>."},{k:"cmd",re:"^messy\\.strip\\(\\)\\s*$",fl:"",html:"The spaces are gone. Now add <code>.lower()</code>."},{k:"cmd",re:"^messy\\.(strip|lower)\\s*$",fl:"",html:"A method needs its brackets, even when they are empty."}],hints:["Two methods: one removes the space around the text, one makes small letters.","They are <code>strip()</code> and <code>lower()</code>. You can put one behind the other with a point.","Type <code>messy.strip().lower()</code>."],learnHtml:"Block lists miss an address when somebody writes it with a capital or a space. So tools bring everything into one form before they compare. This is called <strong>normalising</strong>, and forgetting it has made many filters useless.",answer:{cmds:["messy.strip().lower()"]},titleHtml:"Make a clean address out of <code>messy</code>: no spaces around it, only small letters"},{id:"esc",title:'How many characters does Python count in `"C:\\new"`?',type:"answer_submitted",prompt:"Characters",accept:["5","five"],see:{t:"Special characters",id:"s-special-characters"},near:[{k:"ans",v:"6",html:"That is what you see on the screen. Ask Python: <code>len(&quot;C:\\new&quot;)</code>."},{k:"ans",v:"4",html:"The new line is a character too."}],hints:["Try it: <code>print(&quot;C:\\new&quot;)</code>. What happened to the n?","<code>\\n</code> is one single character: a new line. Now count with <code>len(&quot;C:\\new&quot;)</code>.","<code>C</code>, <code>:</code>, new line, <code>e</code>, <code>w</code>: that makes <strong>5</strong>. With <code>r&quot;C:\\new&quot;</code> it would be 6."],learnHtml:"The backslash gives the next letter a special meaning. In <code>&quot;C:\\new&quot;</code> this happens by accident. The program does not crash, it looks for a file that does not exist. Such mistakes are hard to see.",answer:{v:"5"},titleHtml:"How many characters does Python count in <code>&quot;C:\\new&quot;</code>?"},{id:"yard",title:"`containers.py` stops with an error. Repair it",detail:"Run it and type 30. Then read the last line of the message.",type:"simulated_state",condition:"passes(yard)",see:{t:"Types",id:"s-types"},near:[{k:"if",cond:"pyLike(containers.py, /str\\(here/)",html:"Now Python glues 120 and 30 together to 12030. Make a number out of the input instead."},{k:"if",cond:"failed(yard)",html:"Look at Testing in the editor. It shows the input, what was expected, and what your program printed."}],hints:["Run <code>python3 containers.py</code>, type 30, and read the last line.","<code>here</code> is a number and <code>arriving</code> is text. One function makes a number out of it.","Change line 3 to <code>arriving = int(input(&quot;How many containers arrive today? &quot;))</code>. Count the brackets at the end: there are two."],learnHtml:"A colleague wrote this for the yard, tested it with nothing, and went home. The message is about types: <code>input()</code> always gives text. This is the most frequent error of all beginners, so meet it once on purpose.",answer:{cmds:["exit()","echo 30 | python3 containers.py","sed -i 's/input(\\(.*\\))/int(input(\\1))/' containers.py","echo 30 | python3 containers.py"]},titleHtml:"<code>containers.py</code> stops with an error. Repair it",detailHtml:"Run it and type 30. Then read the last line of the message."},{id:"mask",title:"Write `mask.py`: it asks for a secret and prints its first 4 characters, three dots, and how long it is",detail:"For example: hl_l... (21 characters)",type:"simulated_state",condition:"passes(mask)",see:{t:"Never print a whole secret",id:"s-never-print-a-whole-secret"},near:[{k:"if",cond:"failed(mask, masks another secret) && !failed(mask, masks a token)",html:"It works for one token only. Use the variable, not fixed text or a fixed number."},{k:"if",cond:`pyLike(mask.py, /print\\(\\s*["'][^"']*\\{/)`,html:"The f before the quotes is missing, so the braces are printed as they are."},{k:"if",cond:"pyLike(mask.py, /\\[:5\\]|\\[0:5\\]/)",html:"That shows five characters. The second number is not included: <code>[:4]</code> gives four."}],hints:["Three steps: ask, cut, print. The question is <code>input(&quot;Secret: &quot;)</code>.","The first four characters are <code>secret[:4]</code>. In an f-string, everything between <code>{ }</code> is worked out for you.","<code>print(f&quot;{secret[:4]}... ({len(secret)} characters)&quot;)</code> is the second line."],learnHtml:"Tokens in log files are a gift for attackers. Good tools print only the beginning, so that you can recognise a token without being able to use it. You need a slice for the start and <code>len()</code> for the length.",answer:{cmds:["cat > mask.py << 'EOF'",'secret = input("Secret: ")','print(f"{secret[:4]}... ({len(secret)} characters)")',"EOF","echo hl_live_7QxM2vRt9KpLw | python3 mask.py"]},titleHtml:"Write <code>mask.py</code>: it asks for a secret and prints its first 4 characters, three dots, and how long it is",detailHtml:"For example: hl_l... (21 characters)"},{id:"mail",title:"Write `mail.py`: it asks for a mail address and prints two lines, `User: ...` and `Domain: ...`",detail:"Both in small letters, even when somebody types capitals and spaces.",type:"simulated_state",condition:"passes(mail)",see:{t:"Cut text apart",id:"s-cut-text-apart"},near:[{k:"if",cond:"failed(mail, capitals and spaces) && !failed(mail, a clean address)",html:"The clean address works. Now think of people who type capitals and spaces: <code>strip()</code> and <code>lower()</code>."},{k:"if",cond:"failed(mail)",html:"The two lines must begin with <code>User:</code> and <code>Domain:</code>. Look at Testing in the editor for the difference."}],hints:["First clean the input with two methods, then cut it at the <code>@</code>.","<code>address.split(&quot;@&quot;)</code> gives two parts, and you can store both at once: <code>user, domain = ...</code>.","<code>address = input(&quot;Mail address: &quot;).strip().lower()</code>, then <code>user, domain = address.split(&quot;@&quot;)</code>, then two times <code>print</code>."],learnHtml:"The part before the <code>@</code> is the account and the part behind it is the domain. Almost every report about phishing starts with counting the domains. Clean first, then split.",answer:{cmds:["cat > mail.py << 'EOF'",'address = input("Mail address: ").strip().lower()','user, domain = address.split("@")','print("User:", user)','print("Domain:", domain)',"EOF","echo '  Lily@Harbourline.LAB ' | python3 mail.py"]},titleHtml:"Write <code>mail.py</code>: it asks for a mail address and prints two lines, <code>User: ...</code> and <code>Domain: ...</code>",detailHtml:"Both in small letters, even when somebody types capitals and spaces."},{id:"disk",title:"Write `disk.py`: it asks for the used GB, then for the total GB, and prints for example `Used: 62.5 %`",detail:"Always one digit after the point.",type:"simulated_state",condition:"passes(disk)",see:{t:"Print it nicely",id:"s-print-it-nicely"},near:[{k:"if",cond:"pyLike(disk.py, /int\\(input/)",html:"<code>int(&quot;37.5&quot;)</code> is an error. Use <code>float()</code> for numbers with a point."},{k:"if",cond:"pyLike(disk.py, /:\\.1\\}/)",html:"Without the f, <code>.1</code> means one digit in total. Write <code>:.1f</code>."},{k:"if",cond:"failed(disk, 2 of 3 GB) && !failed(disk, 37.5 of 60 GB)",html:"Rounding is missing. After the calculation, write <code>:.1f</code> inside the braces."}],hints:["The numbers can have a point, so use <code>float()</code> instead of <code>int()</code>.","Used divided by total, times 100. The format for one digit after the point is <code>:.1f</code>.","The last line is <code>print(f&quot;Used: {used / total * 100:.1f} %&quot;)</code>. Before it, <code>used</code> and <code>total</code> come from <code>float(input(...))</code>."],learnHtml:"Nobody reads <code>62.54128440366973 percent</code>. In an f-string you say after a colon how a number should look. The calculation may stand inside the braces too.",answer:{cmds:["cat > disk.py << 'EOF'",'used = float(input("Used GB: "))','total = float(input("Total GB: "))','print(f"Used: {used / total * 100:.1f} %")',"EOF","printf '37.5\\n60\\n' | python3 disk.py"]},titleHtml:"Write <code>disk.py</code>: it asks for the used GB, then for the total GB, and prints for example <code>Used: 62.5 %</code>",detailHtml:"Always one digit after the point."},{id:"crack",title:"Write `crack.py`: it asks for a length and prints how many passwords of small letters exist, and how many hours it takes to try them all",detail:"Count with 10,000,000,000 tries per second. Line 1: 208,827,064,576 passwords. Line 2: 0.01 hours.",type:"simulated_state",condition:"passes(crack)",see:{t:"Calculate",id:"s-calculate"},near:[{k:"if",cond:"pyLike(crack.py, /26 ?\\* ?length/)",html:"One star is &quot;times&quot;. &quot;To the power of&quot; has two stars."},{k:"if",cond:"pyLike(crack.py, /26 ?\\^ ?/)",html:"In Python <code>^</code> is something else. &quot;To the power of&quot; is <code>**</code>."},{k:"if",cond:"failed(crack)",html:"Compare the two lines with the example: commas in the first number, two digits after the point in the second one."}],hints:["The number of passwords is 26 to the power of the length. The length comes from the user, so it needs <code>int()</code>.","Divide by 10_000_000_000 to get seconds, and by 3600 to get hours. <code>:,</code> puts commas into a long number.","<code>passwords = 26 ** length</code>, <code>hours = passwords / 10_000_000_000 / 3600</code>, then print <code>{passwords:,}</code> and <code>{hours:.2f}</code> in f-strings."],learnHtml:"This is the calculation behind every password rule. Each letter more multiplies the work by 26. With three letters more, 21 seconds turn into four days. A computer with good graphics cards really tries ten thousand million simple hashes per second.",answer:{cmds:["cat > crack.py << 'EOF'",'length = int(input("Length: "))',"passwords = 26 ** length","hours = passwords / 10_000_000_000 / 3600",'print(f"{passwords:,} passwords")','print(f"{hours:.2f} hours")',"EOF","echo 11 | python3 crack.py"]},titleHtml:"Write <code>crack.py</code>: it asks for a length and prints how many passwords of small letters exist, and how many hours it takes to try them all",detailHtml:"Count with 10,000,000,000 tries per second. Line 1: 208,827,064,576 passwords. Line 2: 0.01 hours."}],flags:[],quiz:[{id:"q1",prompt:'What does `"22" + "1"` give?',options:["An error","23",'"221"'],correct:2,explanation:'Both are text, so `+` glues them together. To add, change them first: `int("22") + int("1")`.',promptHtml:"What does <code>&quot;22&quot; + &quot;1&quot;</code> give?",optionsHtml:["An error","23","&quot;221&quot;"],explHtml:"Both are text, so <code>+</code> glues them together. To add, change them first: <code>int(&quot;22&quot;) + int(&quot;1&quot;)</code>."},{id:"q2",prompt:'`host = "files01"`. What is `host[-2:]`?',options:['"fi"','"file"','"01"','"s0"'],correct:2,explanation:"A negative number counts from the end. `[-2:]` starts two from the end and takes the rest.",promptHtml:"<code>host = &quot;files01&quot;</code>. What is <code>host[-2:]</code>?",optionsHtml:["&quot;fi&quot;","&quot;file&quot;","&quot;01&quot;","&quot;s0&quot;"],explHtml:"A negative number counts from the end. <code>[-2:]</code> starts two from the end and takes the rest."},{id:"q3",prompt:"After `name.upper()` the variable `name` still has small letters. Why?",options:["The method upper() works with digits, but not with letters","Python only changes text in quotes","You have to save the file before the change is visible","The method gives a new string, and nobody stored it"],correct:3,explanation:"Write `name = name.upper()` when you want to keep the result.",promptHtml:"After <code>name.upper()</code> the variable <code>name</code> still has small letters. Why?",optionsHtml:["The method upper() works with digits, but not with letters","Python only changes text in quotes","You have to save the file before the change is visible","The method gives a new string, and nobody stored it"],explHtml:"Write <code>name = name.upper()</code> when you want to keep the result."},{id:"q4",prompt:"What is `7 // 2`?",options:["3.5","3","1"],correct:1,explanation:"`//` divides and throws the fraction away. `%` gives the rest, which is 1, and `/` gives 3.5.",promptHtml:"What is <code>7 // 2</code>?",optionsHtml:["3.5","3","1"],explHtml:"<code>//</code> divides and throws the fraction away. <code>%</code> gives the rest, which is 1, and <code>/</code> gives 3.5."},{id:"q5",prompt:"Which line prints `Port 22 is open`, when `port` is 22?",options:['print(f"Port {port} is open")','print(f"Port port is open")','print("Port {port} is open")'],correct:0,explanation:"It needs both: the f before the quotes and the braces around the name.",promptHtml:"Which line prints <code>Port 22 is open</code>, when <code>port</code> is 22?",optionsHtml:["print(f&quot;Port {port} is open&quot;)","print(f&quot;Port port is open&quot;)","print(&quot;Port {port} is open&quot;)"],explHtml:"It needs both: the f before the quotes and the braces around the name."}],groups:[{title:"Kinds of values",checks:["kind","conv","rest"]},{title:"Work with text",checks:["long","cut","clean","esc"]},{title:"Your own programs",checks:["yard","mask","mail","disk","crack"]}],walk:`<ol>
<li><code>type(&quot;443&quot;)</code>: it is <code>str</code></li>
<li><code>int(&quot;443&quot;) + 1</code></li>
<li><code>10000 % 750</code> is 250</li>
<li><code>python3 -i samples.py</code>, then <code>len(token)</code>: 21</li>
<li><code>banner.split()[0][8:]</code>, or <code>banner[8:21]</code></li>
<li><code>messy.strip().lower()</code></li>
<li><code>len(&quot;C:\\new&quot;)</code> is 5, because <code>\\n</code> is one character</li>
<li>In <code>containers.py</code>: <code>int(input(...))</code></li>
<li><code>mask.py</code>: <code>secret[:4]</code> and <code>len(secret)</code> in an f-string</li>
<li><code>mail.py</code>: <code>strip()</code>, <code>lower()</code>, then <code>split(&quot;@&quot;)</code></li>
<li><code>disk.py</code>: two times <code>float(input(...))</code>, and <code>:.1f</code></li>
<li><code>crack.py</code>: <code>26 ** length</code>, and <code>:,</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which types of values Python knows, and how to change one into the other</li>
<li>How to calculate, with whole numbers and with fractions</li>
<li>How to cut, clean and search text</li>
<li>How to print a result that people can read</li>
</ul>
<h2 id="s-types">Types</h2>
<p>Every value has a <strong>type</strong>. It decides what you can do with the value.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>What it is</th>
<th>Examples</th>
</tr>
</thead>
<tbody><tr>
<td><code>int</code></td>
<td>A whole number</td>
<td><code>22</code>, <code>-5</code>, <code>10_000</code></td>
</tr>
<tr>
<td><code>float</code></td>
<td>A number with a point</td>
<td><code>3.5</code>, <code>0.1</code></td>
</tr>
<tr>
<td><code>str</code></td>
<td>Text, called a <strong>string</strong></td>
<td><code>&quot;ssh&quot;</code>, <code>&#39;443&#39;</code></td>
</tr>
<tr>
<td><code>bool</code></td>
<td>True or false</td>
<td><code>True</code>, <code>False</code></td>
</tr>
<tr>
<td><code>NoneType</code></td>
<td>&quot;Nothing here&quot;</td>
<td><code>None</code></td>
</tr>
</tbody></table></div>
<p><code>type(value)</code> tells you which one it is. Look at <code>&quot;443&quot;</code> and <code>443</code>: people see the same thing, but for Python one is text with three characters and the other is a number.</p>
<pre><code>&gt;&gt;&gt; type(443)
&lt;class &#39;int&#39;&gt;
&gt;&gt;&gt; &quot;443&quot; + 1
TypeError: can only concatenate str (not &quot;int&quot;) to str
</code></pre>
<p><strong>Concatenate</strong> means &quot;glue together&quot;. Python does not guess whether you want to add or to glue. You say it, by changing the type:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>int(&quot;443&quot;)</code></td>
<td><code>443</code></td>
</tr>
<tr>
<td><code>float(&quot;2.5&quot;)</code></td>
<td><code>2.5</code></td>
</tr>
<tr>
<td><code>str(443)</code></td>
<td><code>&quot;443&quot;</code></td>
</tr>
<tr>
<td><code>int(&quot;ssh&quot;)</code></td>
<td>An error: <code>ValueError: invalid literal for int()</code></td>
</tr>
</tbody></table></div>
<p>Everything that comes from outside is text: what a person types, a line of a file, an answer from a server. Remember <code>int(input(&quot;Port: &quot;))</code>.</p>
<h2 id="s-calculate">Calculate</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Does</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>/</code></td>
<td>Divides. The result is always a <code>float</code></td>
<td><code>10 / 4</code> is <code>2.5</code></td>
</tr>
<tr>
<td><code>//</code></td>
<td>Divides and throws the fraction away</td>
<td><code>10 // 4</code> is <code>2</code></td>
</tr>
<tr>
<td><code>%</code></td>
<td>The rest of the division, called <strong>modulo</strong></td>
<td><code>10 % 4</code> is <code>2</code></td>
</tr>
<tr>
<td><code>**</code></td>
<td>To the power of</td>
<td><code>2 ** 8</code> is <code>256</code></td>
</tr>
<tr>
<td><code>+=</code></td>
<td>Adds to the value that is stored</td>
<td><code>n += 1</code></td>
</tr>
</tbody></table></div>
<p>You may write <code>_</code> in long numbers to make them readable: <code>10_000_000</code>. Whole numbers can be as big as you like. A <code>float</code> is only exact to about 16 digits, so <code>0.1 + 0.2</code> gives <code>0.30000000000000004</code>. Never compare two floats with <code>==</code>.</p>
<p><code>round(3.14159, 2)</code> gives <code>3.14</code>, <code>abs(-5)</code> gives <code>5</code>, <code>max(3, 9)</code> gives <code>9</code>.</p>
<h2 id="s-cut-text-apart">Cut text apart</h2>
<p>A string is a row of characters, and every character has a number, the <strong>index</strong>. It begins with <strong>0</strong>.</p>
<pre><code> f   i   l   e   s   0   1
 0   1   2   3   4   5   6
-7  -6  -5  -4  -3  -2  -1
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>With <code>host = &quot;files01&quot;</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>host[0]</code></td>
<td><code>&quot;f&quot;</code></td>
</tr>
<tr>
<td><code>host[-1]</code></td>
<td><code>&quot;1&quot;</code>, the last one</td>
</tr>
<tr>
<td><code>host[0:5]</code></td>
<td><code>&quot;files&quot;</code>: from 0 up to 5, and 5 is not included</td>
</tr>
<tr>
<td><code>host[:5]</code></td>
<td>The same. Without a number it starts at the beginning</td>
</tr>
<tr>
<td><code>host[5:]</code></td>
<td><code>&quot;01&quot;</code>, to the end</td>
</tr>
<tr>
<td><code>len(host)</code></td>
<td><code>7</code>, the length</td>
</tr>
</tbody></table></div>
<p>A piece like <code>[0:5]</code> is a <strong>slice</strong>. A slice outside the text gives an empty string. A single index outside the text gives <code>IndexError: string index out of range</code>.</p>
<p><code>split()</code> cuts at a sign and gives you a <strong>list</strong> of the parts. You take one with its index:</p>
<pre><code>&gt;&gt;&gt; &quot;ops@harbourline.lab&quot;.split(&quot;@&quot;)
[&#39;ops&#39;, &#39;harbourline.lab&#39;]
&gt;&gt;&gt; &quot;ops@harbourline.lab&quot;.split(&quot;@&quot;)[0]
&#39;ops&#39;
&gt;&gt;&gt; user, domain = &quot;ops@harbourline.lab&quot;.split(&quot;@&quot;)
</code></pre>
<p>The last line stores both parts at once. That works only when there are exactly two. Without anything in the brackets, <code>split()</code> cuts at spaces.</p>
<h2 id="s-clean-and-search-text">Clean and search text</h2>
<p>A <strong>method</strong> is a function that belongs to a value. You write it after a point.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Method</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>s.strip()</code></td>
<td>Removes spaces and line ends around the text</td>
</tr>
<tr>
<td><code>s.lower()</code>, <code>s.upper()</code></td>
<td>Small letters, capital letters</td>
</tr>
<tr>
<td><code>s.replace(&quot;a&quot;, &quot;b&quot;)</code></td>
<td>Every a becomes a b</td>
</tr>
<tr>
<td><code>s.startswith(&quot;ssh&quot;)</code>, <code>s.endswith(&quot;.lab&quot;)</code></td>
<td>True or False</td>
</tr>
<tr>
<td><code>&quot;root&quot; in s</code></td>
<td>Is it somewhere inside? True or False</td>
</tr>
<tr>
<td><code>s.find(&quot;@&quot;)</code></td>
<td>At which index? <code>-1</code> when it is not there</td>
</tr>
<tr>
<td><code>s.count(&quot;a&quot;)</code></td>
<td>How often?</td>
</tr>
<tr>
<td><code>s.isdigit()</code></td>
<td>Only digits?</td>
</tr>
</tbody></table></div>
<p>You can put several in a row: <code>s.strip().lower()</code>. A string itself never changes. Every method gives you a <strong>new</strong> string, and it is gone if you do not store it: <code>s = s.strip()</code>.</p>
<p>Why is this security work? A block list with <code>evil.example</code> does not find <code>Evil.EXAMPLE </code>. Clean first, compare then. This step is called <strong>normalising</strong>.</p>
<h2 id="s-special-characters">Special characters</h2>
<p>A backslash in a string starts an <strong>escape sequence</strong>, which stands for one character:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>It means</th>
</tr>
</thead>
<tbody><tr>
<td><code>\\n</code></td>
<td>A new line</td>
</tr>
<tr>
<td><code>\\t</code></td>
<td>A tab</td>
</tr>
<tr>
<td><code>\\&quot;</code></td>
<td>A quote inside of quotes</td>
</tr>
<tr>
<td><code>\\\\</code></td>
<td>One backslash</td>
</tr>
</tbody></table></div>
<p>Windows paths are a trap: in <code>&quot;C:\\new&quot;</code> there is a new line in the middle. Write an <strong>r</strong> before the quotes for a <strong>raw string</strong>, where a backslash is only a backslash: <code>r&quot;C:\\new&quot;</code>. Three quotes <code>&quot;&quot;&quot;</code> make a text with several lines.</p>
<h2 id="s-print-it-nicely">Print it nicely</h2>
<p>An <strong>f-string</strong> has an <code>f</code> before the quotes. Python puts in the value of everything that stands between <code>{ }</code>:</p>
<pre><code class="language-python">host = &quot;files01&quot;
used = 0.6666
print(f&quot;{host} is {used * 100:.1f} % full&quot;)   # files01 is 66.7 % full
</code></pre>
<p>After a colon you say how the value should look:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Format</th>
<th>Does</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>:.1f</code></td>
<td>One digit after the point, rounded</td>
<td><code>66.7</code></td>
</tr>
<tr>
<td><code>:,</code></td>
<td>Commas in long numbers</td>
<td><code>1,000,000</code></td>
</tr>
<tr>
<td><code>:&gt;8</code></td>
<td>On the right side, 8 characters wide</td>
<td><code>&quot;     ssh&quot;</code></td>
</tr>
<tr>
<td><code>:&lt;8</code></td>
<td>On the left side</td>
<td><code>&quot;ssh     &quot;</code></td>
</tr>
<tr>
<td><code>:03d</code></td>
<td>With zeros in front</td>
<td><code>007</code></td>
</tr>
<tr>
<td><code>:x</code>, <code>:b</code></td>
<td>As hexadecimal or binary number</td>
<td><code>ff</code>, <code>101</code></td>
</tr>
</tbody></table></div>
<p><code>{port=}</code> prints the name too: <code>port=22</code>. That is handy when you look for a mistake.</p>
<h2 id="s-never-print-a-whole-secret">Never print a whole secret</h2>
<p>Tools print things that end up in log files, screenshots and tickets. A password or an API token must not be among them. A usual way is to show the first few characters, so that people can tell two tokens apart, and to hide the rest. Anybody who needs only the length gets only the length.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/tutorial/introduction.html" target="_blank" rel="noopener noreferrer">An informal introduction to numbers and text</a></li>
<li><a href="https://docs.python.org/3.12/library/stdtypes.html#string-methods" target="_blank" rel="noopener noreferrer">All methods of strings</a></li>
<li><a href="https://docs.python.org/3.12/library/string.html#format-specification-mini-language" target="_blank" rel="noopener noreferrer">Everything that can stand after the colon in an f-string</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-float",title:"Point one plus point two",story:"Computers store fractions in binary, and 0.1 has no exact end in binary, as one third has none in decimal. So almost every language on earth says 0.30000000000000004 here. Somebody made a whole website about this one sum.",clue:"Ask Python for the sum of a tenth and two tenths.",when:"replLike(/^\\s*(print\\()?0?\\.1\\s*\\+\\s*0?\\.2/) || tried(/python3 -c .*0?\\.1 ?\\+ ?0?\\.2/)",link:["The website about one sum","https://0.30000000000000004.com/"],clueHtml:"Ask Python for the sum of a tenth and two tenths."},{id:"py-scunthorpe",title:"The town that could not register",story:"In 1996 the internet company AOL did not let people from the English town of Scunthorpe open an account. A filter had found a rude word inside of the name. Filters that only ask whether one text is in another still make this mistake every day.",clue:"Ask Python whether a text is in `Scunthorpe`.",when:"replLike(/scunthorpe/i) || tried(/scunthorpe/i)",link:["The Scunthorpe problem","https://en.wikipedia.org/wiki/Scunthorpe_problem"],clueHtml:"Ask Python whether a text is in <code>Scunthorpe</code>."},{id:"py-digits",title:"A number with too many digits",story:"Python used to turn text into numbers of any length. In 2022 it became clear that a web server could be kept busy with one enormous number. Since then the limit is 4300 digits. You can raise it, if you know what you do.",clue:"Let Python print a really big number, such as 10 to the power of 5000.",when:"replErrLike(/Exceeds the limit/) || pyerrLike(/Exceeds the limit/) || tried(/python3 -c .*\\*\\* ?\\d{4,}/)",link:["The limit in the documentation","https://docs.python.org/3/library/stdtypes.html#integer-string-conversion-length-limitation"],clueHtml:"Let Python print a really big number, such as 10 to the power of 5000."}]},{schema_version:1,id:"03-decisions-and-loops",title:"Decisions and loops",summary:"A program becomes useful when it can choose and repeat. Sort ports, count failed logins, stop a program that runs for ever, and find the PIN of a toy lock.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["python","if","for","while","range","brute force"],objectives:["Let a program choose with if and elif and else","Repeat with for and while","Leave a loop at the right moment","Find mistakes in conditions"],standards:{nist:["SP 800-181"],cwe:["CWE-835","CWE-307"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,files:[{path:"/home/learner/login.py",age:5,content:`# Powerful accounts get a second look
user = input("Who logged in? ")
if user == "admin" or "root":
    print("look closer")
else:
    print("fine")
`},{path:"/home/learner/beacon.py",age:5,content:`# Sends five pings and stops
import time

n = 1
while n <= 5:
    print("ping", n)
    time.sleep(0.5)
print("done")
`},{path:"/home/learner/lock.py",age:30,content:`# The toy lock of the training room. It opens with one PIN from 0000 to 9999.
import hashlib

SECRET = "c2eb43314e25851e09e6461a30b1c53a40172dcf"


def opens(pin):
    """Give True when this PIN, a text with 4 digits, opens the lock."""
    return hashlib.sha1(("training-room:" + pin).encode()).hexdigest() == SECRET
`}],python:{open:"login.py",tests:{port:{file:"port.py",title:"Says to which range a port belongs",solution:`port = int(input("Port: "))
if port < 0 or port > 65535:
    print("not a port")
elif port < 1024:
    print("well-known")
elif port < 49152:
    print("registered")
else:
    print("dynamic")
`,cases:[{name:"port 22",stdin:`22
`,has:["well-known"],not:["registered","dynamic","not a port"]},{name:"port 8080",stdin:`8080
`,has:["registered"],not:["well-known","dynamic","not a port"]},{name:"port 50000",stdin:`50000
`,has:["dynamic"],not:["well-known","registered","not a port"]},{name:"port 70000",stdin:`70000
`,has:["not a port"],not:["dynamic"],say:"Ports end at 65535."},{name:"port 1023",stdin:`1023
`,has:["well-known"],say:"1023 is the last well-known port."},{name:"port 1024",stdin:`1024
`,has:["registered"],say:"1024 is the first registered port. Mistakes like to sit exactly on the border."},{name:"port 49151",stdin:`49151
`,has:["registered"],say:"49151 is the last registered port."},{name:"port -1",stdin:`-1
`,has:["not a port"],say:"There are no negative ports."}]},login:{file:"login.py",title:"Looks closer at admin and root, and at nobody else",solution:`# Powerful accounts get a second look
user = input("Who logged in? ")
if user == "admin" or user == "root":
    print("look closer")
else:
    print("fine")
`,cases:[{name:"admin",stdin:`admin
`,has:["look closer"],not:["fine"]},{name:"root",stdin:`root
`,has:["look closer"],not:["fine"]},{name:"mary",stdin:`mary
`,has:["fine"],not:["look closer"],say:"Mary is a normal account."}]},hosts:{file:"hosts.py",title:"Prints the addresses from the first to the last host",solution:`first = int(input("First: "))
last = int(input("Last: "))
for host in range(first, last + 1):
    print(f"10.20.4.{host}")
`,cases:[{name:"1 to 5",stdin:`1
5
`,has:["/10\\.20\\.4\\.1\\s*\\n10\\.20\\.4\\.2\\s*\\n10\\.20\\.4\\.3\\s*\\n10\\.20\\.4\\.4\\s*\\n10\\.20\\.4\\.5\\s*$/"],want:`10.20.4.1
10.20.4.2
10.20.4.3
10.20.4.4
10.20.4.5`},{name:"250 to 252",stdin:`250
252
`,has:["/10\\.20\\.4\\.250\\s*\\n10\\.20\\.4\\.251\\s*\\n10\\.20\\.4\\.252\\s*$/"],want:`10.20.4.250
10.20.4.251
10.20.4.252`,say:"The last address counts too."}]},count:{file:"count.py",title:"Counts the lines with Failed, until an empty line comes",solution:`failed = 0
while True:
    line = input()
    if line == "":
        break
    if "Failed" in line:
        failed += 1
print("Failed logins:", failed)
`,cases:[{name:"two of three",stdin:`Failed password for root
Accepted password for mary
Failed password for admin

`,has:["/Failed logins: *2\\b/"]},{name:"none at all",stdin:`Accepted password for mary

`,has:["/Failed logins: *0\\b/"],say:"When nothing failed, the program should say 0 and not crash."},{name:"stops at the empty line",stdin:`Failed password for root

Failed password for root
`,has:["/Failed logins: *1\\b/"],say:"The empty line ends the counting."}]},beacon:{file:"beacon.py",title:"Sends five pings and stops",cases:[{name:"five pings and done",has:["/ping 1\\s*\\nping 2\\s*\\nping 3\\s*\\nping 4\\s*\\nping 5\\s*\\ndone\\s*$/"],want:"ping 1 to ping 5, then done",code:0}]},pin:{file:"pin.py",title:"Three tries for the PIN 4071, then the door stays shut",solution:`for attempt in range(3):
    pin = input("PIN: ")
    if pin == "4071":
        print("Open")
        break
    print("Wrong")
else:
    print("Locked")
`,cases:[{name:"right at once",stdin:`4071
`,has:["Open"],not:["Locked","Wrong"]},{name:"right at the third try",stdin:`1234
0000
4071
`,has:["Open"],not:["Locked"]},{name:"three times wrong",stdin:`1
2
3
`,has:["Locked"],not:["Open"]},{name:"no fourth try",stdin:`1
2
3
4071
`,has:["Locked"],not:["Open"],say:"After three wrong tries, the right PIN must not help any more."}]},policy:{file:"policy.py",title:"Asks again until the password is good enough",solution:`while True:
    password = input("New password: ")
    if len(password) < 12:
        print("Too short")
        continue
    if "harbour" in password.lower():
        print("Not the company name")
        continue
    print("Accepted")
    break
`,cases:[{name:"good at once",stdin:`blue crane over berth 4
`,has:["Accepted"],not:["Too short","Not the company"]},{name:"short first",stdin:`ship
blue crane over berth 4
`,has:["Too short","Accepted"]},{name:"company name",stdin:`Harbourline2026!
blue crane over berth 4
`,has:["Not the company name","Accepted"],not:["Too short"],say:"Capitals must not help to get around the rule."},{name:"exactly 12 characters",stdin:`abcdefghijkl
`,has:["Accepted"],not:["Too short"],say:"At least 12 means that 12 is enough."}]}}}},checks:[{id:"cmp",title:'Ask Python: is `"10" < "9"`? Mind the quotes',type:"answer_submitted",prompt:"True or False",accept:["True"],see:{t:"Compare",id:"s-compare"},near:[{k:"ans",v:"False",html:"That would be right for numbers. Type it with the quotes: <code>&quot;10&quot; &lt; &quot;9&quot;</code>."}],hints:["Start <code>python3</code> and type the question with its quotes.","<code>&quot;10&quot; &lt; &quot;9&quot;</code>. Compare the first characters: 1 and 9.","The answer is <strong>True</strong>, because the character 1 comes before the character 9."],learnHtml:"Text is compared letter by letter, as in a dictionary, and not by its value. Version numbers and ports that came from a file are text. Whoever forgets <code>int()</code> gets wrong results without any error message.",answer:{v:"True"},titleHtml:"Ask Python: is <code>&quot;10&quot; &lt; &quot;9&quot;</code>? Mind the quotes"},{id:"port",title:"Write `port.py`: it asks for a port and prints `well-known` (0 to 1023), `registered` (1024 to 49151), `dynamic` (49152 to 65535) or `not a port`",type:"simulated_state",condition:"passes(port)",see:{t:"Decide with if",id:"s-decide-with-if"},near:[{k:"if",cond:"failed(port, port 1023) || failed(port, port 1024) || failed(port, port 49151)",html:"Look at the borders. 1023 is still well-known, 1024 is registered, 49151 is still registered."},{k:"if",cond:"failed(port, port 70000)",html:"Numbers above 65535 are not ports. Ask for that first."},{k:"if",cond:"pyLike(port.py, /=\\s*input\\([^\\n]*\\)\\s*$/m) && !pyLike(port.py, /int\\(/)",html:"<code>input()</code> gives text. Compare numbers: <code>int(input(&quot;Port: &quot;))</code>."}],hints:["First get the number: <code>int(input(&quot;Port: &quot;))</code>. Then throw out what is not a port.","After <code>if port &lt; 0 or port &gt; 65535:</code> come two times <code>elif</code> and one <code>else</code>. Every one ends with a colon.","<code>elif port &lt; 1024:</code> prints well-known, <code>elif port &lt; 49152:</code> prints registered, and <code>else:</code> prints dynamic."],learnHtml:"The official ranges of ports are a good first decision. Python takes the first condition that is true and skips the rest, so put them in a clever order. The tests try the numbers at the borders, because mistakes sit there.",answer:{cmds:["cat > port.py << 'EOF'",'port = int(input("Port: "))',"if port < 0 or port > 65535:",'    print("not a port")',"elif port < 1024:",'    print("well-known")',"elif port < 49152:",'    print("registered")',"else:",'    print("dynamic")',"EOF","echo 8080 | python3 port.py"]},titleHtml:"Write <code>port.py</code>: it asks for a port and prints <code>well-known</code> (0 to 1023), <code>registered</code> (1024 to 49151), <code>dynamic</code> (49152 to 65535) or <code>not a port</code>"},{id:"login",title:"`login.py` should look closer at admin and root only. Try it with `mary`, then repair it",type:"simulated_state",condition:"passes(login)",see:{t:"Decide with if",id:"s-decide-with-if"},near:[{k:"if",cond:"pyLike(login.py, /and\\s+user\\s*==/)",html:"Nobody is called admin and root at the same time. You need <code>or</code>."},{k:"if",cond:"failed(login, root)",html:"root is a powerful account too. Both names belong into the condition."}],hints:["Run it with the name mary. What does it say?","On the right side of <code>or</code> there must be a complete question: is the user root?","Line 3 becomes <code>if user == &quot;admin&quot; or user == &quot;root&quot;:</code>."],learnHtml:"This mistake has let the wrong people into real systems. The line reads well in English, but Python takes <code>&quot;root&quot;</code> as a question of its own, and a text that is not empty counts as true.",answer:{cmds:["echo mary | python3 login.py",`sed -i 's/or "root"/or user == "root"/' login.py`,"echo mary | python3 login.py"]},titleHtml:"<code>login.py</code> should look closer at admin and root only. Try it with <code>mary</code>, then repair it"},{id:"rng",title:"How many numbers are in `range(1, 1024)`?",type:"answer_submitted",prompt:"Numbers",accept:["1023"],see:{t:"Repeat with for",id:"s-repeat-with-for"},near:[{k:"ans",v:"1024",html:"The last number is not included. Ask <code>len(range(1, 1024))</code>."},{k:"ans",v:"1022",html:"Count again: from 1 to 1023, and both of these belong to it."}],hints:["<code>len()</code> counts numbers in a range too.","Type <code>len(range(1, 1024))</code> at the prompt.","It is <strong>1023</strong>: from 1 up to 1023."],learnHtml:"<code>range()</code> begins with the first number and stops <strong>before</strong> the last one. That feels odd for a day and practical for the rest of your life. A port scan with <code>range(1, 1024)</code> never touches port 1024.",answer:{v:"1023"},titleHtml:"How many numbers are in <code>range(1, 1024)</code>?"},{id:"hosts",title:"Write `hosts.py`: it asks for the first and the last host number and prints every address, for example `10.20.4.1` to `10.20.4.5`",type:"simulated_state",condition:"passes(hosts)",see:{t:"Repeat with for",id:"s-repeat-with-for"},near:[{k:"if",cond:"pyLike(hosts.py, /range\\(\\s*first\\s*,\\s*last\\s*\\)/)",html:"The last address is missing. <code>range</code> stops before its second number, so write <code>last + 1</code>."},{k:"if",cond:`pyLike(hosts.py, /print\\(\\s*["']10\\.20/)`,html:"The f before the quotes is missing."}],hints:["Two questions, both with <code>int(input(...))</code>. Then a <code>for</code> loop with <code>range</code>.","<code>range(first, last)</code> stops one too early. What do you have to add?","<code>for host in range(first, last + 1):</code> and below it, indented, <code>print(f&quot;10.20.4.{host}&quot;)</code>."],learnHtml:"Lists of addresses are the start of every inventory and every scan. The loop gives you the numbers, and an f-string builds the addresses. The last host that the user names should be on the list.",answer:{cmds:["cat > hosts.py << 'EOF'",'first = int(input("First: "))','last = int(input("Last: "))',"for host in range(first, last + 1):",'    print(f"10.20.4.{host}")',"EOF","printf '1\\n5\\n' | python3 hosts.py"]},titleHtml:"Write <code>hosts.py</code>: it asks for the first and the last host number and prints every address, for example <code>10.20.4.1</code> to <code>10.20.4.5</code>"},{id:"count",title:"Write `count.py`: it reads lines until an empty line comes, then prints `Failed logins:` and how many lines had the word `Failed`",type:"simulated_state",condition:"passes(count)",see:{t:"Repeat with while",id:"s-repeat-with-while"},near:[{k:"if",cond:"failed(count, none at all) && !failed(count, two of three)",html:"It should print 0 when nothing failed. Is the counter set before the loop, and the print after it?"},{k:"if",cond:`pyLike(count.py, /^\\s+print\\(["']Failed logins/m)`,html:"The print line is inside the loop. Without spaces in front, it runs once at the end."},{k:"if",cond:"pyLike(count.py, /while True:\\s*\\n\\s+failed = 0/)",html:"The counter goes back to 0 in every round. Set it before the loop."}],hints:["You need a counter that starts at 0 <strong>before</strong> the loop.","<code>while True:</code> repeats for ever. Inside, <code>if line == &quot;&quot;:</code> with <code>break</code> leaves the loop.","In the loop: <code>line = input()</code>, then <code>if line == &quot;&quot;: break</code> in two lines, then <code>if &quot;Failed&quot; in line:</code> with <code>failed += 1</code>. After the loop, print the counter."],learnHtml:"You do not know how many lines will come, so <code>for</code> with a number does not fit. An endless loop with a way out does: read, check whether it is over, count. Programs that read from a network work in the same way.",answer:{cmds:["cat > count.py << 'EOF'","failed = 0","while True:","    line = input()",'    if line == "":',"        break",'    if "Failed" in line:',"        failed += 1",'print("Failed logins:", failed)',"EOF","printf 'Failed password for root\\nAccepted password for mary\\n\\n' | python3 count.py"]},titleHtml:"Write <code>count.py</code>: it reads lines until an empty line comes, then prints <code>Failed logins:</code> and how many lines had the word <code>Failed</code>"},{id:"stop",title:"Start `beacon.py`. It does not stop as it should. Stop it with Ctrl+C",type:"simulated_state",condition:"pyerrLike(/KeyboardInterrupt/)",see:{t:"Repeat with while",id:"s-repeat-with-while"},near:[{k:"if",cond:"pyran(beacon.py) && !pyerrLike(/KeyboardInterrupt/)",html:"It ended by itself. For this task, start the first version and stop it with Ctrl+C."}],hints:["Run <code>python3 beacon.py</code> and look at the number.","The key Ctrl together with C stops a running program in the terminal.","<code>python3 beacon.py</code>, wait for some lines, then press Ctrl+C. Python answers <code>KeyboardInterrupt</code>."],learnHtml:"Every programmer writes an endless loop some day, usually on a Friday. The program is not broken and not evil, it only waits for something that never happens. Ctrl+C sends it a signal, and Python stops where it is.",answer:{steps:["<code>python3 beacon.py</code>, wait for some lines, then press Ctrl+C.","Python answers <code>KeyboardInterrupt</code>."]},titleHtml:"Start <code>beacon.py</code>. It does not stop as it should. Stop it with Ctrl+C"},{id:"beacon",title:"Repair `beacon.py`, so that it sends `ping 1` to `ping 5` and then prints `done`",type:"simulated_state",condition:"passes(beacon)",see:{t:"Repeat with while",id:"s-repeat-with-while"},near:[{k:"if",cond:"pyLike(beacon.py, /^n \\+= 1/m)",html:"The line is there, but outside of the loop. Give it four spaces."},{k:"if",cond:"pyLike(beacon.py, /n = \\+ ?1|n =\\+ ?1/)",html:"<code>n =+ 1</code> sets n to 1 again and again. It is <code>n += 1</code>."}],hints:["What has to happen to <code>n</code> in every round?","<code>n</code> must grow by 1. The line belongs into the loop, so it needs four spaces in front.","Below <code>time.sleep(0.5)</code> write <code>    n += 1</code>, with four spaces."],learnHtml:"The message after Ctrl+C shows where the program was. The condition is <code>n &lt;= 5</code>, and nothing in the loop ever changes <code>n</code>. So the answer is always the same: yes, go on.",answer:{cmds:["sed -i 's/^    time.sleep(0.5)/&\\n    n += 1/' beacon.py","python3 beacon.py"]},titleHtml:"Repair <code>beacon.py</code>, so that it sends <code>ping 1</code> to <code>ping 5</code> and then prints <code>done</code>"},{id:"pin",title:"Write `pin.py`: it gives three tries for the PIN 4071 and prints `Open`, or `Locked` after the third mistake",type:"simulated_state",condition:"passes(pin)",see:{t:"Leave or skip",id:"s-leave-or-skip"},near:[{k:"if",cond:"failed(pin, no fourth try)",html:"After three mistakes the program must not ask again. Count the rounds."},{k:"if",cond:"pyLike(pin.py, /pin == 4071/)",html:"<code>input()</code> gives text, so compare with the text <code>&quot;4071&quot;</code>."},{k:"if",cond:"failed(pin, right at once)",html:"When the PIN is right, stop asking. <code>break</code> leaves the loop."}],hints:["Three rounds: <code>for attempt in range(3):</code>. Ask inside the loop.","When the PIN is right, print and <code>break</code>. An <code>else</code> below the loop, without indentation, runs only when there was no <code>break</code>.","<code>if pin == &quot;4071&quot;:</code> with <code>print(&quot;Open&quot;)</code> and <code>break</code>. Then <code>else:</code> directly under <code>for</code>, with <code>print(&quot;Locked&quot;)</code>."],learnHtml:"A limit for wrong tries is the cheapest protection against guessing. Here you build it yourself. The interesting part is the end: the program has to know whether the loop was left by <code>break</code> or used up all its rounds.",answer:{cmds:["cat > pin.py << 'EOF'","for attempt in range(3):",'    pin = input("PIN: ")','    if pin == "4071":','        print("Open")',"        break",'    print("Wrong")',"else:",'    print("Locked")',"EOF","printf '1\\n2\\n3\\n' | python3 pin.py"]},titleHtml:"Write <code>pin.py</code>: it gives three tries for the PIN 4071 and prints <code>Open</code>, or <code>Locked</code> after the third mistake"},{id:"nozero",title:"How many PINs from 0000 to 9999 have no 0 in them? Let a loop count",type:"answer_submitted",prompt:"PINs",accept:["6561","6,561"],see:{t:"Try everything",id:"s-try-everything"},near:[{k:"ans",v:"7380",html:"That comes out when 7 stays 7. Fill with zeros first: <code>f&quot;{n:04d}&quot;</code>."},{k:"ans",v:"3439",html:"These are the PINs with a zero. The question is about the others."},{k:"ans",v:"10000",html:"That is all of them. Count only those without a 0."}],hints:["A counter, a loop over <code>range(10000)</code>, and one <code>if</code>.","The question in the loop: <code>if &quot;0&quot; not in f&quot;{n:04d}&quot;:</code>. When it is true, the counter grows by 1.","The loop counts <strong>6561</strong> PINs. You can check it: 9 digits at 4 places are <code>9 ** 4</code>."],learnHtml:"Password rules make guessing easier when they forbid too much. If a PIN may not have a zero, an attacker has a third less to try. <code>f&quot;{n:04d}&quot;</code> turns 7 into <code>0007</code>, so that you really look at four digits.",answer:{v:"6561"},titleHtml:"How many PINs from 0000 to 9999 have no 0 in them? Let a loop count"},{id:"lock",title:"The toy lock in `lock.py` has forgotten its owner. Let a loop try all PINs. Which one opens it?",detail:'Use `from lock import opens`. Then `opens("0000")` gives True or False.',type:"answer_submitted",prompt:"PIN",accept:["7319"],see:{t:"Try everything",id:"s-try-everything"},near:[{k:"ans",v:"0000",html:"That one stands in the example. Let the loop try all of them."},{k:"ans",v:"4071",html:"That is the door from the task before. This lock has another PIN."}],hints:["Import the function, then loop over all PINs as in the task before.","In the loop: <code>pin = f&quot;{n:04d}&quot;</code>, then <code>if opens(pin):</code> prints it and stops.","The program: <code>from lock import opens</code>, <code>for n in range(10000):</code>, <code>pin = f&quot;{n:04d}&quot;</code>, <code>if opens(pin): print(pin)</code>. It finds <strong>7319</strong>."],learnHtml:"The lock keeps a <strong>hash</strong> of its PIN, not the PIN. You will learn more about hashes in a later lab. Nobody can calculate the PIN backwards, but with only 10,000 possibilities nobody has to. This is <strong>brute force</strong>.",answer:{v:"7319"},titleHtml:"The toy lock in <code>lock.py</code> has forgotten its owner. Let a loop try all PINs. Which one opens it?",detailHtml:"Use <code>from lock import opens</code>. Then <code>opens(&quot;0000&quot;)</code> gives True or False."},{id:"policy",title:"Write `policy.py`: it asks for a new password until one is good, and then prints `Accepted`",detail:"Fewer than 12 characters: `Too short`. With harbour in it, in any spelling: `Not the company name`.",type:"simulated_state",condition:"passes(policy)",see:{t:"Leave or skip",id:"s-leave-or-skip"},near:[{k:"if",cond:"failed(policy, company name)",html:"Harbour with a capital H must be found too. Compare <code>password.lower()</code>."},{k:"if",cond:"failed(policy, exactly 12 characters)",html:"At least 12 means that 12 is enough: <code>&lt; 12</code> is too short, not <code>&lt;= 12</code>."}],hints:["<code>while True:</code> around everything. A good password leaves the loop, a bad one goes to the next round.","For each rule: <code>if</code> it is broken, print the reason and <code>continue</code>. Below all rules, print Accepted and <code>break</code>.","<code>if len(password) &lt; 12:</code> and <code>if &quot;harbour&quot; in password.lower():</code>, both with <code>print(...)</code> and <code>continue</code>. At the end <code>print(&quot;Accepted&quot;)</code> and <code>break</code>."],learnHtml:"A good password check tells people what is wrong and asks again. Long is more important than complicated: NIST says so since 2017. And the name of the company is the first word that an attacker tries.",answer:{cmds:["cat > policy.py << 'EOF'","while True:",'    password = input("New password: ")',"    if len(password) < 12:",'        print("Too short")',"        continue",'    if "harbour" in password.lower():','        print("Not the company name")',"        continue",'    print("Accepted")',"    break","EOF","printf 'ship\\nblue crane over berth 4\\n' | python3 policy.py"]},titleHtml:"Write <code>policy.py</code>: it asks for a new password until one is good, and then prints <code>Accepted</code>",detailHtml:"Fewer than 12 characters: <code>Too short</code>. With harbour in it, in any spelling: <code>Not the company name</code>."}],flags:[],quiz:[{id:"q1",prompt:"Which numbers does `for i in range(3)` give?",options:["1, 2, 3","0, 1, 2","0, 1, 2, 3"],correct:1,explanation:"It starts at 0 and stops before 3. That makes three numbers.",promptHtml:"Which numbers does <code>for i in range(3)</code> give?",optionsHtml:["1, 2, 3","0, 1, 2","0, 1, 2, 3"],explHtml:"It starts at 0 and stops before 3. That makes three numbers."},{id:"q2",prompt:"What does `break` do?",options:["It waits for a key","It starts the next round of the loop","It ends the program","It leaves the loop at once"],correct:3,explanation:"`break` leaves the innermost loop. `continue` starts the next round.",promptHtml:"What does <code>break</code> do?",optionsHtml:["It waits for a key","It starts the next round of the loop","It ends the program","It leaves the loop at once"],explHtml:"<code>break</code> leaves the innermost loop. <code>continue</code> starts the next round."},{id:"q3",prompt:'Why is `if user == "admin" or "root":` always true?',options:["The word `or` always gives True, whatever stands beside it","Python compares user with the first word and ignores the rest",'The text `"root"` alone is not empty, so it counts as true'],correct:2,explanation:'Each side of `or` is a question of its own. Write `user == "admin" or user == "root"`, or shorter `user in ("admin", "root")`.',promptHtml:"Why is <code>if user == &quot;admin&quot; or &quot;root&quot;:</code> always true?",optionsHtml:["The word <code>or</code> always gives True, whatever stands beside it","Python compares user with the first word and ignores the rest","The text <code>&quot;root&quot;</code> alone is not empty, so it counts as true"],explHtml:"Each side of <code>or</code> is a question of its own. Write <code>user == &quot;admin&quot; or user == &quot;root&quot;</code>, or shorter <code>user in (&quot;admin&quot;, &quot;root&quot;)</code>."},{id:"q4",prompt:"How does Python know which lines belong to an `if`?",options:["The next line always belongs to it, and no more","By a word at the end","By the braces around them","By the spaces in front of them"],correct:3,explanation:"All lines with the same indentation form the block. The usual width is four spaces.",promptHtml:"How does Python know which lines belong to an <code>if</code>?",optionsHtml:["The next line always belongs to it, and no more","By a word at the end","By the braces around them","By the spaces in front of them"],explHtml:"All lines with the same indentation form the block. The usual width is four spaces."},{id:"q5",prompt:"A login page allows any number of tries. What makes it hard to guess a PIN with four digits?",options:["Python loops are too slow for so many tries","The PIN is a number, and numbers are hard to guess","Nothing. 10,000 tries are quickly done"],correct:2,explanation:"A computer tries 10,000 values in seconds. That is why real systems count the failures and lock, or slow down.",promptHtml:"A login page allows any number of tries. What makes it hard to guess a PIN with four digits?",optionsHtml:["Python loops are too slow for so many tries","The PIN is a number, and numbers are hard to guess","Nothing. 10,000 tries are quickly done"],explHtml:"A computer tries 10,000 values in seconds. That is why real systems count the failures and lock, or slow down."}],groups:[{title:"Decide",checks:["cmp","port","login"]},{title:"Repeat",checks:["rng","hosts","count","stop","beacon"]},{title:"Put it together",checks:["pin","nozero","lock","policy"]}],walk:`<ol>
<li><code>&quot;10&quot; &lt; &quot;9&quot;</code> is <code>True</code>: text is compared letter by letter</li>
<li><code>port.py</code>: <code>if</code>, two times <code>elif</code>, <code>else</code></li>
<li><code>login.py</code>: <code>if user == &quot;admin&quot; or user == &quot;root&quot;:</code></li>
<li><code>len(range(1, 1024))</code> is 1023</li>
<li><code>hosts.py</code>: <code>for host in range(first, last + 1):</code></li>
<li><code>count.py</code>: <code>while True</code>, <code>break</code> at an empty line, <code>if &quot;Failed&quot; in line</code></li>
<li><code>python3 beacon.py</code>, then Ctrl+C</li>
<li><code>beacon.py</code>: <code>n += 1</code> inside the loop</li>
<li><code>pin.py</code>: <code>for attempt in range(3)</code>, with <code>break</code> and <code>else</code></li>
<li>A loop over <code>range(10000)</code> with <code>f&quot;{n:04d}&quot;</code>: 6561</li>
<li>The same loop with <code>opens(pin)</code>: 7319</li>
<li><code>policy.py</code>: <code>while True</code>, two times <code>continue</code>, one <code>break</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to compare values and decide with <code>if</code></li>
<li>How to repeat with <code>for</code> and <code>while</code></li>
<li>How to leave a loop, and how to stop a program that never ends</li>
<li>The mistakes in conditions that everybody makes once</li>
</ul>
<h2 id="s-compare">Compare</h2>
<p>A comparison is a question. The answer is <code>True</code> or <code>False</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>The question</th>
</tr>
</thead>
<tbody><tr>
<td><code>a == b</code></td>
<td>Are they the same? Two equals signs</td>
</tr>
<tr>
<td><code>a != b</code></td>
<td>Are they different?</td>
</tr>
<tr>
<td><code>a &lt; b</code>, <code>a &lt;= b</code></td>
<td>Is a smaller? Smaller or the same?</td>
</tr>
<tr>
<td><code>a &gt; b</code>, <code>a &gt;= b</code></td>
<td>Is a greater? Greater or the same?</td>
</tr>
<tr>
<td><code>x in y</code></td>
<td>Is x somewhere in y? Works for text and for lists</td>
</tr>
<tr>
<td><code>0 &lt;= port &lt;= 65535</code></td>
<td>Is port between the two? Python allows this short form</td>
</tr>
</tbody></table></div>
<p>You join questions with words:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>True when</th>
</tr>
</thead>
<tbody><tr>
<td><code>a and b</code></td>
<td>Both are true</td>
</tr>
<tr>
<td><code>a or b</code></td>
<td>At least one is true</td>
</tr>
<tr>
<td><code>not a</code></td>
<td>a is false</td>
</tr>
</tbody></table></div>
<p><strong>Text is compared letter by letter</strong>, like in a dictionary. So <code>&quot;10&quot; &lt; &quot;9&quot;</code> is <code>True</code>, because the character 1 comes before 9. This happens when you forget <code>int()</code>. Capital letters come before small ones: <code>&quot;Z&quot; &lt; &quot;a&quot;</code> is <code>True</code>.</p>
<p>Some values count as false on their own: <code>0</code>, <code>&quot;&quot;</code>, <code>None</code>, <code>False</code> and empty lists. Everything else counts as true. So <code>if name:</code> means &quot;if name is not empty&quot;.</p>
<h2 id="s-decide-with-if">Decide with if</h2>
<pre><code class="language-python">score = int(input(&quot;Failed logins: &quot;))
if score &gt;= 20:
    print(&quot;attack&quot;)
elif score &gt;= 5:
    print(&quot;suspicious&quot;)
else:
    print(&quot;normal&quot;)
</code></pre>
<ul>
<li>After the condition stands a <strong>colon</strong>. Without it: <code>SyntaxError: expected &#39;:&#39;</code>.</li>
<li>The lines below are <strong>indented</strong> by four spaces. They are the <strong>block</strong> that belongs to the condition. Python has no braces, the spaces are the grammar.</li>
<li><code>elif</code> means &quot;else if&quot;. You can have many. Python goes from top to bottom, takes the <strong>first</strong> that is true and skips the others.</li>
<li><code>else</code> takes the rest. You may leave it out.</li>
</ul>
<p>Because the first match wins, the order matters. In the example, <code>elif score &gt;= 5</code> does not need <code>and score &lt; 20</code>: a score of 20 never gets there.</p>
<h3 id="s-the-classic-mistake">The classic mistake</h3>
<pre><code class="language-python">if user == &quot;admin&quot; or &quot;root&quot;:      # wrong: always true
if user == &quot;admin&quot; or user == &quot;root&quot;:
if user in (&quot;admin&quot;, &quot;root&quot;):      # the same, shorter
</code></pre>
<p>Read the first line as Python does: &quot;is user admin? or: is the text root true?&quot; A text that is not empty counts as true. So the check lets everybody through. Mistakes like this one are found in real login code.</p>
<p>Test your conditions <strong>at the border</strong>: if a rule says &quot;at least 12&quot;, try 11, 12 and 13.</p>
<h2 id="s-repeat-with-for">Repeat with for</h2>
<p>A <code>for</code> loop goes through things one by one:</p>
<pre><code class="language-python">for letter in &quot;ssh&quot;:
    print(letter)

for port in range(20, 26):
    print(port)          # 20 21 22 23 24 25
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>Numbers</th>
</tr>
</thead>
<tbody><tr>
<td><code>range(5)</code></td>
<td>0, 1, 2, 3, 4</td>
</tr>
<tr>
<td><code>range(20, 26)</code></td>
<td>20 to 25. The last number is <strong>not</strong> included</td>
</tr>
<tr>
<td><code>range(0, 100, 10)</code></td>
<td>0, 10, 20 ... 90, in steps of ten</td>
</tr>
<tr>
<td><code>range(5, 0, -1)</code></td>
<td>5, 4, 3, 2, 1</td>
</tr>
</tbody></table></div>
<p><code>range(first, last + 1)</code> includes the last one. To forget this <code>+ 1</code> is called an <strong>off-by-one error</strong>.</p>
<p><strong>Counting</strong> is always the same pattern: a variable starts at 0 before the loop, and grows inside:</p>
<pre><code class="language-python">hits = 0
for n in range(1000):
    if &quot;7&quot; in str(n):
        hits += 1
print(hits)
</code></pre>
<p>The last line is not indented, so it runs once, after the loop.</p>
<h2 id="s-repeat-with-while">Repeat with while</h2>
<p><code>while</code> repeats as long as a condition is true. Use it when you do not know how often:</p>
<pre><code class="language-python">tries = 0
while tries &lt; 3:
    print(&quot;knock&quot;)
    tries += 1
</code></pre>
<p>Something in the block must change the condition. If you forget <code>tries += 1</code>, the loop is <strong>endless</strong>. Press <strong>Ctrl+C</strong> to stop such a program. (<code>time.sleep(1)</code> in a program is no error: it waits for one second.) Python then shows <code>KeyboardInterrupt</code> and the line where it was.</p>
<p>Sometimes you want an endless loop and leave it from inside:</p>
<pre><code class="language-python">while True:
    line = input()
    if line == &quot;&quot;:
        break
    print(&quot;You said:&quot;, line)
</code></pre>
<h2 id="s-leave-or-skip">Leave or skip</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>break</code></td>
<td>Leaves the loop at once</td>
</tr>
<tr>
<td><code>continue</code></td>
<td>Skips the rest of this round and starts the next one</td>
</tr>
<tr>
<td><code>else</code> after a loop</td>
<td>Runs when the loop ended by itself, without <code>break</code></td>
</tr>
</tbody></table></div>
<p>The <code>else</code> of a loop is rare in other languages. It is good for &quot;nothing was found&quot;:</p>
<pre><code class="language-python">for n in range(3):
    if input(&quot;PIN: &quot;) == &quot;0815&quot;:
        print(&quot;Open&quot;)
        break
else:
    print(&quot;Locked&quot;)
</code></pre>
<h2 id="s-try-everything">Try everything</h2>
<p>A <strong>brute force</strong> attack tries all possible values. It needs no trick, only a loop:</p>
<pre><code class="language-python">for n in range(10000):
    pin = f&quot;{n:04d}&quot;       # 7 becomes 0007
</code></pre>
<p>Four digits are 10,000 values. A program has them in a moment. The defence is not a secret algorithm but counting: after a few mistakes the account is locked for a while, or each new try takes longer. CWE-307 is the official number of this weakness: &quot;Improper Restriction of Excessive Authentication Attempts&quot;.</p>
<p>Here you attack a toy lock that belongs to your training room. Guess PINs or passwords only on systems that you own, or for which you have written permission.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/tutorial/controlflow.html" target="_blank" rel="noopener noreferrer">if, for, range, break and else in the Python Tutorial</a></li>
<li><a href="https://docs.python.org/3.12/library/stdtypes.html#truth-value-testing" target="_blank" rel="noopener noreferrer">What counts as true and false</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/307.html" target="_blank" rel="noopener noreferrer">CWE-307: no limit for login attempts</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-zune",title:"The day all players stopped",story:"On 31 December 2008, thousands of Zune music players from Microsoft froze at the same hour. A while loop in the clock counted the days of the year, and in a leap year it never found its way out on day 366. The official repair: let the battery run empty and wait for tomorrow.",clue:"Let Python check whether 2008 was a leap year. The module `calendar` has a function for it.",when:"replLike(/isleap\\(/) || tried(/isleap\\(/)",link:["Debugging the Zune blackout","https://blog.citp.princeton.edu/2009/01/12/debugging-zune-blackout/"],clueHtml:"Let Python check whether 2008 was a leap year. The module <code>calendar</code> has a function for it."},{id:"py-tabs",title:"Spaces pay better",story:"Tab key or space bar? Programmers have fought about it for decades. In 2017 Stack Overflow asked 28,657 of them about their habits and their pay. People who use spaces earned 8.6 percent more, in every country and every job that they checked. Nobody has found out why.",clue:"Write a Python line that has spaces in front where there should be none.",when:`replErrLike(/unexpected indent/) || pyerrLike(/unexpected indent/) || tried(/python3 -c ['"] +\\w/)`,link:["Developers who use spaces make more money","https://stackoverflow.blog/2017/06/15/developers-use-spaces-make-money-use-tabs/"],clueHtml:"Write a Python line that has spaces in front where there should be none."},{id:"py-bottles",title:"99 bottles, 1500 languages",story:"Programmers like to write one long, boring song as a short loop: 99 Bottles of Beer. A website collected programs that print it, in more than 1500 languages. In 1977 Donald Knuth wrote a whole paper about how little memory such a song needs.",clue:"Let a loop count bottles, from 99 down.",when:"replLike(/bottles?/i) || tried(/bottles?/i)",link:["The Complexity of Songs","https://en.wikipedia.org/wiki/The_Complexity_of_Songs"],clueHtml:"Let a loop count bottles, from 99 down."}]},{schema_version:1,id:"04-lists-and-dictionaries",title:"Lists, dictionaries and sets",summary:"Security data comes in heaps. Keep it in lists, look it up in dictionaries, compare it with sets, and count who failed to log in most often.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["python","list","dict","set","tuple","comprehension"],objectives:["Keep many values in a list and sort them","Look things up in a dictionary","Count with a dictionary","Compare two states with sets"],standards:{nist:["SP 800-181"],cis:["CIS Control 1","CIS Control 4"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,files:[{path:"/home/learner/inventory.py",age:1,content:`# Data of the Harbourline network, Wednesday morning. Programs get it with: from inventory import ...

# ports that a scan found open on web01, and the ports that may be open
open_ports = [443, 22, 8080, 80, 3389, 22, 443, 5432]
allowed = [22, 80, 443]

# addresses in today's web log
visitors = [
    "10.20.4.31", "203.0.113.45", "10.20.4.66", "198.51.100.23", "10.20.4.31",
    "203.0.113.45", "203.0.113.45", "192.0.2.10", "10.20.4.31", "198.51.100.7",
    "10.20.4.52", "203.0.113.45", "192.0.2.10", "10.20.4.66", "203.0.113.200",
    "198.51.100.23", "203.0.113.45", "10.20.4.31", "192.0.2.10", "203.0.113.45",
]

# one address for every failed login of last night
failed = [
    "203.0.113.45", "198.51.100.23", "203.0.113.45", "192.0.2.10", "198.51.100.23",
    "203.0.113.45", "198.51.100.23", "198.51.100.23", "10.20.4.66", "198.51.100.23",
    "203.0.113.45", "192.0.2.10", "198.51.100.23", "192.0.2.10",
]

# who looks after which server
owners = {"files01": "ops", "web01": "martin", "api": "paige", "backup01": "ops"}

# the computers that answered yesterday and today
yesterday = {"files01", "web01", "api", "backup01", "printer", "laptop7"}
today = {"files01", "web01", "api", "backup01", "printer", "kiosk-9"}

# days since the last update
servers = [
    {"name": "files01", "owner": "ops", "days": 16},
    {"name": "web01", "owner": "martin", "days": 96},
    {"name": "api", "owner": "paige", "days": 19},
    {"name": "backup01", "owner": "ops", "days": 162},
    {"name": "printer", "owner": "lily", "days": 41},
]
`},{path:"/home/learner/services.py",age:4,content:`# Says which service usually listens on a port
names = {22: "ssh", 80: "http", 443: "https", 3306: "mysql"}

ports = input("Ports: ").split()
for port in ports:
    print(port, names[int(port)])
`}],python:{open:"inventory.py",tests:{extra:{file:"extra.py",title:"Lists the open ports that are not allowed",solution:`from inventory import open_ports, allowed

for port in sorted(open_ports):
    if port not in allowed:
        print(port)
`,cases:[{name:"the data of today",has:["/^3389\\s*\\n5432\\s*\\n8080\\s*$/"],want:"3389, 5432 and 8080, one in each line"},{name:"another server",files:{"inventory.py":`open_ports = [8443, 25, 22, 21]
allowed = [22, 443, 25]
`},has:["/^21\\s*\\n8443\\s*$/"],want:"21 and 8443",say:"The lab tries your program with other data. It must take both lists from inventory.py."}]},tally:{file:"tally.py",title:"Counts failed logins for every address, most first",solution:`from inventory import failed

counts = {}
for address in failed:
    counts[address] = counts.get(address, 0) + 1

for address in sorted(counts, key=counts.get, reverse=True):
    print(address, counts[address])
`,cases:[{name:"last night",has:["/^198\\.51\\.100\\.23[ :,]+6\\s*\\n203\\.0\\.113\\.45[ :,]+4\\s*\\n192\\.0\\.2\\.10[ :,]+3\\s*\\n10\\.20\\.4\\.66[ :,]+1\\s*$/"],want:`198.51.100.23 6
203.0.113.45 4
192.0.2.10 3
10.20.4.66 1`},{name:"another night",files:{"inventory.py":`failed = ['192.0.2.7', '192.0.2.8', '192.0.2.8']
`},has:["/^192\\.0\\.2\\.8[ :,]+2\\s*\\n192\\.0\\.2\\.7[ :,]+1\\s*$/"],want:`192.0.2.8 2
192.0.2.7 1`,say:"Other addresses, and the bigger number comes last in the data."}]},services:{file:"services.py",title:"Names the service of a port, or says unknown",solution:`# Says which service usually listens on a port
names = {22: "ssh", 80: "http", 443: "https", 3306: "mysql"}

ports = input("Ports: ").split()
for port in ports:
    print(port, names.get(int(port), "unknown"))
`,cases:[{name:"known ports",stdin:`22 443
`,has:["/22 ssh\\s*\\n443 https/"],want:`22 ssh
443 https`},{name:"one unknown port",stdin:`22 9100 80
`,has:["/22 ssh\\s*\\n9100 unknown\\s*\\n80 http/"],want:`22 ssh
9100 unknown
80 http`,say:"One unknown port must not stop the whole list."}]},drift:{file:"drift.py",title:"Says which computers are new and which are gone",solution:`from inventory import yesterday, today

for name in sorted(today - yesterday):
    print("New:", name)
for name in sorted(yesterday - today):
    print("Gone:", name)
`,cases:[{name:"today",has:["/New: *kiosk-9/","/Gone: *laptop7/"],not:["files01"]},{name:"two new ones",files:{"inventory.py":`yesterday = {'a1', 'b2'}
today = {'a1', 'b2', 'z9', 'c3'}
`},has:["/New: *c3\\s*\\nNew: *z9/"],not:["Gone: *a1","b2"],want:`New: c3
New: z9`,say:"In the order of the alphabet. A set has no order of its own, so sort it."},{name:"nothing changed",files:{"inventory.py":`yesterday = {'a1'}
today = {'a1'}
`},not:["a1"],code:0,prints:!1}]},patch:{file:"patch.py",title:"Lists servers without updates for more than 30 days, the oldest first",solution:`from inventory import servers

late = [s for s in servers if s["days"] > 30]
late.sort(key=lambda s: s["days"], reverse=True)
for s in late:
    print(f"{s['name']} ({s['owner']}): {s['days']} days")
`,cases:[{name:"today",has:["/^backup01 \\(ops\\): 162 days\\s*\\nweb01 \\(martin\\): 96 days\\s*\\nprinter \\(lily\\): 41 days\\s*$/"],want:`backup01 (ops): 162 days
web01 (martin): 96 days
printer (lily): 41 days`},{name:"exactly 30 days",files:{"inventory.py":`servers = [{'name': 'x1', 'owner': 'mary', 'days': 30}, {'name': 'x2', 'owner': 'lily', 'days': 31}]
`},has:["/^x2 \\(lily\\): 31 days\\s*$/"],want:"x2 (lily): 31 days",say:"More than 30 means that 30 is still fine."}]}}}},checks:[{id:"srt",title:"Load `inventory.py` into the prompt with `python3 -i inventory.py`. Show `open_ports` sorted, the biggest first",type:"simulated_state",condition:"replOutLike(/^\\[8080, 5432, 3389, 443, 443, 80, 22, 22\\]\\s*$/)",see:{t:"Lists",id:"s-lists"},near:[{k:"cmd",re:"^sorted\\(open_ports\\)\\s*$",fl:"",html:"Sorted, but the smallest is first. Add <code>reverse=True</code>."},{k:"cmd",re:"^open_ports\\.sort\\(",fl:"",html:"This changes the list itself and shows nothing. Look at it now with <code>open_ports</code>, or use <code>sorted(...)</code>."},{k:"cmd",re:"^cat ",fl:"",html:"Good, now you know the data. Load it into Python: <code>python3 -i inventory.py</code>."}],hints:["Start the prompt with the file: <code>python3 -i inventory.py</code>. Type <code>open_ports</code> to see the list.","<code>sorted(open_ports)</code> begins with the smallest. One more argument turns it round.","Type <code>sorted(open_ports, reverse=True)</code>."],learnHtml:"A <strong>list</strong> keeps many values in one variable, in an order. <code>sorted()</code> gives you a new, sorted list and leaves the old one alone. That is what you want when you only look at data.",answer:{cmds:["python3 -i inventory.py","sorted(open_ports, reverse=True)"]},titleHtml:"Load <code>inventory.py</code> into the prompt with <code>python3 -i inventory.py</code>. Show <code>open_ports</code> sorted, the biggest first"},{id:"uniq",title:"How many different addresses are in `visitors`?",type:"answer_submitted",prompt:"Addresses",accept:["8","eight"],see:{t:"Sets",id:"s-sets"},near:[{k:"ans",v:"20",html:"That is all lines, with the repeats. Make a set of it first."}],hints:["Which of the four collections has no repeats?","<code>set(visitors)</code> throws the repeats away. Then count.","<code>len(set(visitors))</code> gives <strong>8</strong>."],learnHtml:"The log has 20 lines, but some visitors come often. A <strong>set</strong> keeps every value only once. How many different addresses there are is a question you ask of every log.",answer:{v:"8"},titleHtml:"How many different addresses are in <code>visitors</code>?"},{id:"comp",title:"Make a list of all entries in `visitors` that begin with `10.`, with one line at the prompt",type:"simulated_state",condition:"replOutLike(/^\\['10\\.20\\.4\\.31', '10\\.20\\.4\\.66', '10\\.20\\.4\\.31', '10\\.20\\.4\\.31', '10\\.20\\.4\\.52', '10\\.20\\.4\\.66', '10\\.20\\.4\\.31'\\]\\s*$/)",see:{t:"A list from a list",id:"s-a-list-from-a-list"},near:[{k:"cmd",re:`["']10["']\\)`,fl:"",html:"With the point, please. Without it, 100.64.0.1 would be yours too."},{k:"cmd",re:"^for v in visitors",fl:"",html:"A loop works too, but then you need <code>append</code>. In one line: <code>[v for v in visitors if ...]</code>."},{k:"cmd",re:"^\\{v for v",fl:"",html:"With braces you get a set, and the repeats are gone. Use square brackets."}],hints:["The form is <code>[... for ... in ... if ...]</code>, in square brackets.","The condition is a method of text: <code>v.startswith(&quot;10.&quot;)</code>.","Type <code>[v for v in visitors if v.startswith(&quot;10.&quot;)]</code>."],learnHtml:"Private addresses are your own network, everything else is outside. With a <strong>list comprehension</strong> you pick entries from a list in one line. It reads almost like the sentence &quot;all v in visitors that start with 10.&quot;",answer:{cmds:['[v for v in visitors if v.startswith("10.")]']},titleHtml:"Make a list of all entries in <code>visitors</code> that begin with <code>10.</code>, with one line at the prompt"},{id:"alias",title:"Type `a = [22, 80]`, then `b = a`, then `b.append(443)`. How many entries does `a` have now?",type:"answer_submitted",prompt:"Entries",accept:["3","three"],see:{t:"Lists",id:"s-lists"},near:[{k:"ans",v:"2",html:"That would be right for a copy. Type the lines and look at <code>a</code>."}],hints:["Type the three commands at the prompt, then look at <code>a</code>.","You added something to <code>b</code>. Is <code>a</code> another list?","<code>a</code> is now <code>[22, 80, 443]</code>, so it has <strong>3</strong> entries."],learnHtml:"This surprises everybody once. <code>b = a</code> does not copy the list. Both names stick on the same one, so a change through <code>b</code> is visible through <code>a</code>. If you want a second list, write <code>a.copy()</code>.",answer:{v:"3"},titleHtml:"Type <code>a = [22, 80]</code>, then <code>b = a</code>, then <code>b.append(443)</code>. How many entries does <code>a</code> have now?"},{id:"extra",title:"Write `extra.py`: it prints every port of `open_ports` that is not in `allowed`, one per line, the smallest first",type:"simulated_state",condition:"passes(extra)",see:{t:"Lists",id:"s-lists"},near:[{k:"if",cond:"pyLike(extra.py, /\\[443, 22/)",html:"Do not copy the data. Get it with <code>from inventory import open_ports, allowed</code>, so that the program works tomorrow too."},{k:"if",cond:"failed(extra, another server) && !failed(extra, the data of today)",html:"It works for today only. Take both lists from inventory.py."},{k:"if",cond:"failed(extra)",html:"One port per line, the smallest first, and nothing else."}],hints:["Go through the sorted list and ask for each port whether it is in the other list.","The question is <code>if port not in allowed:</code>. Begin the file with <code>from inventory import open_ports, allowed</code>.","<code>for port in sorted(open_ports):</code>, then <code>if port not in allowed:</code>, then <code>print(port)</code>. Each line is indented further than the one before."],learnHtml:"Compare what is open with what may be open: that is the heart of every port scan report. Ports 3389 and 5432 on a web server would be remote desktop and a database, and both should not be open to the world.",answer:{cmds:["exit()","cat > extra.py << 'EOF'","from inventory import open_ports, allowed","","for port in sorted(open_ports):","    if port not in allowed:","        print(port)","EOF","python3 extra.py"]},titleHtml:"Write <code>extra.py</code>: it prints every port of <code>open_ports</code> that is not in <code>allowed</code>, one per line, the smallest first"},{id:"owner",title:"Who looks after `web01`? Ask the dictionary `owners`",type:"answer_submitted",prompt:"Owner",accept:["martin"],see:{t:"Dictionaries",id:"s-dictionaries"},near:[{k:"ans",v:"ops",html:"ops looks after files01 and backup01. Ask for web01."}],hints:["Load the data again: <code>python3 -i inventory.py</code>. The key is the name of the server.","The key is text, so it needs quotes, and it stands in square brackets.","<code>owners[&quot;web01&quot;]</code> gives <strong>martin</strong>."],learnHtml:"A <strong>dictionary</strong> has pairs of a key and a value. You ask with the key in square brackets and get the value. It stays fast with a million entries, because Python does not have to search.",answer:{v:"martin"},titleHtml:"Who looks after <code>web01</code>? Ask the dictionary <code>owners</code>"},{id:"safe",title:"Ask `owners` for `printer`, so that you get `'nobody'` and not an error",type:"simulated_state",condition:"replLike(/owners\\.get\\(/) && replOutLike(/^'?nobody'?\\s*$/)",see:{t:"Dictionaries",id:"s-dictionaries"},near:[{k:"cmd",re:`^owners\\.get\\(["']printer["']\\)\\s*$`,fl:"",html:"That gives None, and the prompt shows nothing for None. Name the second value: <code>&quot;nobody&quot;</code>."},{k:"cmd",re:`^owners\\[["']printer["']\\]\\s*$`,fl:"",html:"A KeyError. That is the reason why there is <code>get</code>."}],hints:["See the error first: <code>owners[&quot;printer&quot;]</code>.","<code>get</code> is a method and takes two arguments: the key, and what you want when it is missing.","Type <code>owners.get(&quot;printer&quot;, &quot;nobody&quot;)</code>."],learnHtml:"Square brackets insist: no key, then an error. <code>get()</code> is polite: you can say what you want to have in that case. Which one is better? For a typing mistake in your own program, the error. For data from outside, <code>get()</code>.",answer:{cmds:["python3 -i inventory.py",'owners.get("printer", "nobody")']},titleHtml:"Ask <code>owners</code> for <code>printer</code>, so that you get <code>&#39;nobody&#39;</code> and not an error"},{id:"services",title:"`services.py` stops at a port that it does not know. Let it print `unknown` instead and go on",detail:"Try it with: 22 9100 80",type:"simulated_state",condition:"passes(services)",see:{t:"Dictionaries",id:"s-dictionaries"},near:[{k:"if",cond:"pyLike(services.py, /9100:/)",html:"Now it knows 9100, but not 9101. Let it answer <code>unknown</code> for everything that it does not know."},{k:"if",cond:"pyLike(services.py, /names\\.get\\(port/)",html:"The keys of the dictionary are numbers and <code>port</code> is text. Keep the <code>int()</code>."},{k:"if",cond:"pyLike(services.py, /get\\(int\\(port\\)\\)/)",html:"Without a second argument, <code>get</code> gives None. Add <code>&quot;unknown&quot;</code>."}],hints:["Run it and type <code>22 9100 80</code>. The last line of the message shows the key that is missing.","In line 6, <code>names[int(port)]</code> insists. Replace it with <code>get</code>.","<code>print(port, names.get(int(port), &quot;unknown&quot;))</code>."],learnHtml:"One strange port, and the whole report is gone. Programs that read data from outside have to expect what nobody expected. You already know the method that does not insist.",answer:{cmds:["exit()","echo 22 9100 80 | python3 services.py",`sed -i 's/names\\[int(port)\\]/names.get(int(port), "unknown")/' services.py`,"echo 22 9100 80 | python3 services.py"]},titleHtml:"<code>services.py</code> stops at a port that it does not know. Let it print <code>unknown</code> instead and go on",detailHtml:"Try it with: 22 9100 80"},{id:"tally",title:"Write `tally.py`: it counts how often each address is in `failed` and prints `address count`, the highest count first",type:"simulated_state",condition:"passes(tally)",see:{t:"Count things",id:"s-count-things"},near:[{k:"if",cond:"pyerrLike(/KeyError/) && pyran(tally.py) && failed(tally)",html:"The first time, the address is not in the dictionary yet. Use <code>counts.get(address, 0) + 1</code>."},{k:"if",cond:"pyLike(tally.py, /sorted\\(counts\\)/)",html:"That sorts by the address. For the count, add <code>key=counts.get, reverse=True</code>."},{k:"if",cond:"failed(tally)",html:"One line per address: the address, a space, the number. The highest number comes first."}],hints:["Begin with an empty dictionary. In the loop, the number of this address grows by 1.","<code>counts[address] = counts.get(address, 0) + 1</code> works for the first time and for all others.","Print with <code>for address in sorted(counts, key=counts.get, reverse=True):</code> and <code>print(address, counts[address])</code>."],learnHtml:"Who tried most often? With a dictionary you need one pass over the data, however many addresses there are. This pattern, count and then sort by the count, is worth learning by heart.",answer:{cmds:["cat > tally.py << 'EOF'","from inventory import failed","","counts = {}","for address in failed:","    counts[address] = counts.get(address, 0) + 1","","for address in sorted(counts, key=counts.get, reverse=True):","    print(address, counts[address])","EOF","python3 tally.py"]},titleHtml:"Write <code>tally.py</code>: it counts how often each address is in <code>failed</code> and prints <code>address count</code>, the highest count first"},{id:"news",title:"Which computer is in `today` but not in `yesterday`?",type:"answer_submitted",prompt:"Computer",accept:["kiosk-9","/^\\{?'?kiosk-9'?\\}?$/"],see:{t:"Sets",id:"s-sets"},near:[{k:"ans",v:"laptop7",html:"That one is gone, not new. Turn the question round: <code>today - yesterday</code>."}],hints:["Load the data into the prompt. Sets can be subtracted, like numbers.","The order matters: what is in today, without everything from yesterday?","<code>today - yesterday</code> gives <code>{&#39;kiosk-9&#39;}</code>, so the new computer is <strong>kiosk-9</strong>."],learnHtml:"Yesterday and today are two sets of computers. With a minus sign you get what is only in the first one. A computer that nobody knows is the most interesting line of a morning report.",answer:{v:"kiosk-9"},titleHtml:"Which computer is in <code>today</code> but not in <code>yesterday</code>?"},{id:"drift",title:"Write `drift.py`: it prints `New: name` for every new computer and `Gone: name` for every missing one, both sorted",type:"simulated_state",condition:"passes(drift)",see:{t:"Sets",id:"s-sets"},near:[{k:"if",cond:"failed(drift, two new ones) && !failed(drift, today)",html:"A set has no order. Put <code>sorted( )</code> around it, and print one line for each name."},{k:"if",cond:`pyLike(drift.py, /print\\(["']New:["'], today - yesterday\\)/)`,html:"That prints the whole set in one line. Use a loop, one line for each name."}],hints:["Two loops: one over the new computers, one over those that are gone.","<code>for name in sorted(today - yesterday):</code> prints the new ones. Turn the two around for the others.","<code>print(&quot;New:&quot;, name)</code> in the first loop, <code>print(&quot;Gone:&quot;, name)</code> in the second one, over <code>sorted(yesterday - today)</code>."],learnHtml:"<strong>Drift</strong> means that something moved away from the known state. Put it into a program, and it will tell you every morning. When nothing has changed, the best report is an empty one.",answer:{cmds:["cat > drift.py << 'EOF'","from inventory import yesterday, today","","for name in sorted(today - yesterday):",'    print("New:", name)',"for name in sorted(yesterday - today):",'    print("Gone:", name)',"EOF","python3 drift.py"]},titleHtml:"Write <code>drift.py</code>: it prints <code>New: name</code> for every new computer and <code>Gone: name</code> for every missing one, both sorted"},{id:"patch",title:"Write `patch.py`: it lists the servers whose last update is more than 30 days ago, the oldest first",detail:"One line each, like this: backup01 (ops): 162 days",type:"simulated_state",condition:"passes(patch)",see:{t:"Data inside data",id:"s-data-inside-data"},near:[{k:"if",cond:"failed(patch, exactly 30 days) && !failed(patch, today)",html:"More than 30 means <code>&gt; 30</code>. A server with 30 days is not on the list yet."},{k:"if",cond:"pyerrLike(/'<' not supported between instances of 'dict'/)",html:"Python does not know how to compare two dictionaries. Tell it what to compare: <code>key=lambda s: s[&quot;days&quot;]</code>."},{k:"if",cond:"failed(patch)",html:"Compare with the example, sign by sign: <code>backup01 (ops): 162 days</code>."}],hints:["First keep the servers with more than 30 days, in a comprehension. Then sort, then print.","<code>late = [s for s in servers if s[&quot;days&quot;] &gt; 30]</code>. For sorting: <code>key=lambda s: s[&quot;days&quot;]</code> and <code>reverse=True</code>.","After <code>late.sort(key=lambda s: s[&quot;days&quot;], reverse=True)</code>, print in a loop: <code>print(f&quot;{s[&#39;name&#39;]} ({s[&#39;owner&#39;]}): {s[&#39;days&#39;]} days&quot;)</code>."],learnHtml:"A list of dictionaries is how tables look in Python. Filter it, sort it, print it: with these three steps you answer most questions of an inventory. Old servers without updates are where attackers get in.",answer:{cmds:["cat > patch.py << 'EOF'","from inventory import servers","",'late = [s for s in servers if s["days"] > 30]','late.sort(key=lambda s: s["days"], reverse=True)',"for s in late:",`    print(f"{s['name']} ({s['owner']}): {s['days']} days")`,"EOF","python3 patch.py"]},titleHtml:"Write <code>patch.py</code>: it lists the servers whose last update is more than 30 days ago, the oldest first",detailHtml:"One line each, like this: backup01 (ops): 162 days"}],flags:[],quiz:[{id:"q1",prompt:"`d = {}` and `s = set()`: why not `s = {}`?",options:["`{}` is an empty list, not a set","Sets need at least one value","`{}` is an empty dictionary","There is no difference at all"],correct:2,explanation:"Braces with pairs make a dictionary, braces with single values a set. Empty braces are a dictionary, for historical reasons.",promptHtml:"<code>d = {}</code> and <code>s = set()</code>: why not <code>s = {}</code>?",optionsHtml:["<code>{}</code> is an empty list, not a set","Sets need at least one value","<code>{}</code> is an empty dictionary","There is no difference at all"],explHtml:"Braces with pairs make a dictionary, braces with single values a set. Empty braces are a dictionary, for historical reasons."},{id:"q2",prompt:'What does `owners["printer"]` do when there is no printer in the dictionary?',options:["It adds the key printer to the dictionary","It gives None and goes on","It stops with a KeyError"],correct:2,explanation:'Square brackets insist. `owners.get("printer")` gives None instead, or the second value that you name.',promptHtml:"What does <code>owners[&quot;printer&quot;]</code> do when there is no printer in the dictionary?",optionsHtml:["It adds the key printer to the dictionary","It gives None and goes on","It stops with a KeyError"],explHtml:"Square brackets insist. <code>owners.get(&quot;printer&quot;)</code> gives None instead, or the second value that you name."},{id:"q3",prompt:"You want to know which ports were opened since yesterday. What fits best?",options:["Two loops that compare every pair","A sorted list","Two sets and a minus sign"],correct:2,explanation:"`today - yesterday` gives what is only in today. That is what sets are made for, and it is fast.",promptHtml:"You want to know which ports were opened since yesterday. What fits best?",optionsHtml:["Two loops that compare every pair","A sorted list","Two sets and a minus sign"],explHtml:"<code>today - yesterday</code> gives what is only in today. That is what sets are made for, and it is fast."},{id:"q4",prompt:"What is the difference between `sorted(ports)` and `ports.sort()`?",options:["The first is for numbers, the second is only for text","There is none, both do exactly the same with the list","The first gives a new list, the second changes the old one","The first is slower"],correct:2,explanation:"That is why `ports = ports.sort()` loses your data: the result of the method is None.",promptHtml:"What is the difference between <code>sorted(ports)</code> and <code>ports.sort()</code>?",optionsHtml:["The first is for numbers, the second is only for text","There is none, both do exactly the same with the list","The first gives a new list, the second changes the old one","The first is slower"],explHtml:"That is why <code>ports = ports.sort()</code> loses your data: the result of the method is None."},{id:"q5",prompt:"`a = [1]`, `b = a`, `b.append(2)`. What is `a`?",options:["[2]","[1, 2]","[1]"],correct:1,explanation:"Both names mean the same list. For a second list, write `b = a.copy()`.",promptHtml:"<code>a = [1]</code>, <code>b = a</code>, <code>b.append(2)</code>. What is <code>a</code>?",optionsHtml:["[2]","[1, 2]","[1]"],explHtml:"Both names mean the same list. For a second list, write <code>b = a.copy()</code>."}],groups:[{title:"Lists",checks:["srt","uniq","comp","alias","extra"]},{title:"Dictionaries",checks:["owner","safe","services","tally"]},{title:"Compare and combine",checks:["news","drift","patch"]}],walk:`<ol>
<li><code>python3 -i inventory.py</code>, then <code>sorted(open_ports, reverse=True)</code></li>
<li><code>len(set(visitors))</code> is 8</li>
<li><code>[v for v in visitors if v.startswith(&quot;10.&quot;)]</code></li>
<li><code>a</code> has 3 entries, because <code>b</code> is the same list</li>
<li><code>extra.py</code>: a loop over <code>sorted(open_ports)</code> with <code>if port not in allowed</code></li>
<li><code>owners[&quot;web01&quot;]</code>: martin</li>
<li><code>owners.get(&quot;printer&quot;, &quot;nobody&quot;)</code></li>
<li><code>services.py</code>: <code>names.get(int(port), &quot;unknown&quot;)</code></li>
<li><code>tally.py</code>: count with <code>counts.get(address, 0) + 1</code>, print with <code>sorted(counts, key=counts.get, reverse=True)</code></li>
<li><code>today - yesterday</code>: kiosk-9</li>
<li><code>drift.py</code>: two loops, over <code>today - yesterday</code> and <code>yesterday - today</code></li>
<li><code>patch.py</code>: a comprehension with <code>s[&quot;days&quot;] &gt; 30</code>, then <code>sort</code> with <code>lambda</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to keep many values in one variable</li>
<li>How to look something up by its name</li>
<li>How to count things, and how to compare two states</li>
<li>Which of the four collections fits which job</li>
</ul>
<h2 id="s-four-collections">Four collections</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>Looks like</th>
<th>Made for</th>
</tr>
</thead>
<tbody><tr>
<td><code>list</code></td>
<td><code>[22, 80, 443]</code></td>
<td>A row of values with an order. You can change it</td>
</tr>
<tr>
<td><code>tuple</code></td>
<td><code>(&quot;10.20.4.20&quot;, 443)</code></td>
<td>A small fixed group. You cannot change it</td>
</tr>
<tr>
<td><code>dict</code></td>
<td><code>{&quot;web01&quot;: &quot;martin&quot;}</code></td>
<td>Pairs: a <strong>key</strong> and its <strong>value</strong>. Look up by key</td>
</tr>
<tr>
<td><code>set</code></td>
<td><code>{&quot;web01&quot;, &quot;api&quot;}</code></td>
<td>Different values without an order. Good for comparing</td>
</tr>
</tbody></table></div>
<p><code>len(x)</code> counts the entries of all four, <code>v in x</code> asks whether something is there, and <code>for v in x:</code> goes through them. With a dictionary, both work on the keys.</p>
<h2 id="s-lists">Lists</h2>
<pre><code class="language-python">ports = [22, 80]
ports.append(443)        # adds one at the end
ports[0]                 # 22. Index and slices work as with text
ports[0] = 2222          # changes an entry
ports.remove(80)         # removes this value
last = ports.pop()       # takes the last one out and gives it to you
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>sorted(ports)</code></td>
<td>A <strong>new</strong> sorted list</td>
</tr>
<tr>
<td><code>sorted(ports, reverse=True)</code></td>
<td>The biggest first</td>
</tr>
<tr>
<td><code>ports.sort()</code></td>
<td>Sorts the list itself and gives <code>None</code></td>
</tr>
<tr>
<td><code>sum(ports)</code>, <code>min(ports)</code>, <code>max(ports)</code></td>
<td>Sum, smallest, biggest</td>
</tr>
<tr>
<td><code>&quot;, &quot;.join(names)</code></td>
<td>One text out of a list of texts</td>
</tr>
<tr>
<td><code>&quot;a b c&quot;.split()</code></td>
<td>A list out of a text</td>
</tr>
</tbody></table></div>
<p>An index that does not exist is an error: <code>IndexError: list index out of range</code>.</p>
<h3 id="s-two-names-for-one-list">Two names for one list</h3>
<pre><code class="language-python">a = [22, 80]
b = a              # not a copy: a second name for the same list
b.append(443)
print(a)           # [22, 80, 443]
</code></pre>
<p>A variable is a label that sticks on a value. With <code>b = a</code> two labels stick on one list. For a second list, write <code>b = a.copy()</code>. Numbers and text have no such trap, because they never change.</p>
<h2 id="s-a-list-from-a-list">A list from a list</h2>
<p>You often need a list with some of the entries of another one, or with changed entries. The long way:</p>
<pre><code class="language-python">short = []
for name in names:
    if len(name) &lt; 6:
        short.append(name.upper())
</code></pre>
<p>The short way is a <strong>list comprehension</strong>. Read it from the middle: for every name in names, if it is short, take name.upper():</p>
<pre><code class="language-python">short = [name.upper() for name in names if len(name) &lt; 6]
</code></pre>
<p>Leave out the <code>if</code> when you want all of them. If the line gets too long to read, use the long way.</p>
<h2 id="s-dictionaries">Dictionaries</h2>
<p>A <strong>dictionary</strong> gives you a value for a key, as a phone book gives you a number for a name.</p>
<pre><code class="language-python">room = {&quot;mary&quot;: 12, &quot;paige&quot;: 7}
room[&quot;mary&quot;]             # 12
room[&quot;lily&quot;] = 3         # adds a pair, or changes the old value
del room[&quot;paige&quot;]
&quot;lily&quot; in room           # True
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>room[&quot;martin&quot;]</code></td>
<td><code>KeyError: &#39;martin&#39;</code>, when there is no such key</td>
</tr>
<tr>
<td><code>room.get(&quot;martin&quot;)</code></td>
<td><code>None</code></td>
</tr>
<tr>
<td><code>room.get(&quot;martin&quot;, 0)</code></td>
<td>The second value, here <code>0</code></td>
</tr>
<tr>
<td><code>for name in room:</code></td>
<td>All keys</td>
</tr>
<tr>
<td><code>for name, number in room.items():</code></td>
<td>Keys and values together</td>
</tr>
</tbody></table></div>
<p>Keys must be values that cannot change: text, numbers, tuples. A list as a key gives <code>TypeError: unhashable type: &#39;list&#39;</code>.</p>
<h2 id="s-count-things">Count things</h2>
<p>This pattern is in half of all log tools:</p>
<pre><code class="language-python">counts = {}
for user in [&quot;root&quot;, &quot;mary&quot;, &quot;root&quot;]:
    counts[user] = counts.get(user, 0) + 1
# {&#39;root&#39;: 2, &#39;mary&#39;: 1}
</code></pre>
<p><code>counts.get(user, 0)</code> means: the number so far, or 0 when we see this user for the first time. To print the highest first, sort the keys by their value:</p>
<pre><code class="language-python">for user in sorted(counts, key=counts.get, reverse=True):
    print(user, counts[user])
</code></pre>
<p><code>key=</code> takes a function. Python calls it for every entry and sorts by the results. The module <code>collections</code> has a ready-made counter: <code>Counter(users).most_common(3)</code>. You should know both.</p>
<h2 id="s-sets">Sets</h2>
<p>A <strong>set</strong> keeps every value only once. <code>set(visitors)</code> throws away the repeats, so <code>len(set(visitors))</code> counts the different ones.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>a - b</code></td>
<td>What is only in a</td>
</tr>
<tr>
<td><code>a &amp; b</code></td>
<td>What is in both</td>
</tr>
<tr>
<td><code>a | b</code></td>
<td>Everything from both</td>
</tr>
<tr>
<td><code>a ^ b</code></td>
<td>What is in only one of them</td>
</tr>
</tbody></table></div>
<p>An empty set is <code>set()</code>, because <code>{}</code> is an empty dictionary. A set has no order: print <code>sorted(s)</code> when people read it.</p>
<p>This makes a set the best tool for <strong>drift</strong>: what changed since yesterday? New computers, new accounts and new open ports are what you want to see each morning.</p>
<h2 id="s-data-inside-data">Data inside data</h2>
<p>A list of dictionaries is the usual form of a table. It is also what most web services send you.</p>
<pre><code class="language-python">hosts = [
    {&quot;name&quot;: &quot;files01&quot;, &quot;ports&quot;: [22, 445]},
    {&quot;name&quot;: &quot;web01&quot;, &quot;ports&quot;: [22, 80, 443]},
]
hosts[1][&quot;name&quot;]            # &#39;web01&#39;
hosts[1][&quot;ports&quot;][0]        # 22

many = [h for h in hosts if len(h[&quot;ports&quot;]) &gt; 2]
hosts.sort(key=lambda h: h[&quot;name&quot;])
</code></pre>
<p><code>lambda h: h[&quot;name&quot;]</code> is a tiny function without a name: it takes <code>h</code> and gives back <code>h[&quot;name&quot;]</code>. Here it tells <code>sort</code> what to compare. In an f-string, use the other kind of quotes inside the braces: <code>f&quot;{h[&#39;name&#39;]}&quot;</code>.</p>
<h2 id="s-data-in-a-file-of-its-own">Data in a file of its own</h2>
<p><code>inventory.py</code> holds only data. Another program in the same folder gets it with <code>from inventory import owners</code>. In this lab, the tests replace this file with other data. So take everything from there and write nothing of it into your program.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/tutorial/datastructures.html" target="_blank" rel="noopener noreferrer">Data structures in the Python Tutorial</a></li>
<li><a href="https://docs.python.org/3.12/howto/sorting.html" target="_blank" rel="noopener noreferrer">How to sort: the official guide</a></li>
<li><a href="https://docs.python.org/3.12/library/collections.html" target="_blank" rel="noopener noreferrer">collections: Counter and other helpers</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-hashflood",title:"The shuffled dictionary",story:"In December 2011, two researchers showed that a few kilobytes of clever form fields could keep a web server busy for minutes. They made all keys land in the same drawer of the dictionary. Since then Python mixes in a random number at every start, so hash() of a text is different each time.",clue:"Ask for the `hash()` of a word in two different runs of Python.",when:"tried(/python3 -c .*\\bhash\\(/) || replLike(/(^|[^.\\w])hash\\(/)",link:["PYTHONHASHSEED","https://docs.python.org/3/using/cmdline.html#envvar-PYTHONHASHSEED"],clueHtml:"Ask for the <code>hash()</code> of a word in two different runs of Python."},{id:"py-zero",title:"Why counting starts at zero",story:"In 1982 Edsger Dijkstra wrote a note by hand about where a row should begin. His reason: 0 up to N, with N left out, gives nice numbers, and the length is one subtraction. He numbered the first page of the note 0, of course.",clue:"Count something with `enumerate()`, and look at the first number.",when:"replLike(/enumerate\\(/) || tried(/python3 -c .*enumerate\\(/)",link:["Dijkstra's note EWD831","https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD831.html"],clueHtml:"Count something with <code>enumerate()</code>, and look at the first number."},{id:"py-timsort",title:"A sort named after a man",story:"In 2002 Tim Peters wrote a new way to sort for Python. It looks for pieces that are in order already, because real data often is. It was so good that Java and Android took it too. It is called Timsort. In 2015 researchers who tried to prove it right found a small bug instead.",clue:"Sort something that is sorted already.",when:"replLike(/sorted\\(\\s*(range\\(|sorted\\()/) || tried(/sorted\\(\\s*(range\\(|sorted\\()/)",link:["Timsort","https://en.wikipedia.org/wiki/Timsort"],clueHtml:"Sort something that is sorted already."}]},{schema_version:1,id:"05-functions",title:"Functions",summary:"Write your own commands for Python. Give a piece of work a name, test it on its own, use it in the next tool, and avoid the three traps that every beginner falls into.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["python","functions","return","arguments","scope","modules","docstring"],objectives:["Write functions that take arguments and return a result","Use default values and named arguments","Understand which names a function can see","Make a file that is both a tool and a module"],standards:{nist:["SP 800-181","SP 800-218"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,files:[{path:"/home/learner/shout.py",age:6,content:`def shout(text):
    print(text.upper() + "!")
`},{path:"/home/learner/yard.py",age:6,content:`# Adds up the weight of all containers on a ship, in tons
total = 0


def weigh(containers):
    for tons in containers:
        total += tons
    return total


print("On board:", weigh([12, 8, 30]), "tons")
`},{path:"/home/learner/notes.py",age:6,content:`# Puts a finding on a list. Without a list, it should begin a new one


def note(finding, findings=[]):
    findings.append(finding)
    return findings


print("web01:", note("old nginx"))
print("api:", note("no login needed"))
`},{path:"/home/learner/report.py",age:6,content:`# Prints the address with the most failed logins


def worst(counts):
    """Give the key with the highest number."""
    return max(counts, key=counts.get)


print("Report of the night")
print("Worst:", worst({"203.0.113.45": 4, "198.51.100.23": 6}))
`},{path:"/home/learner/morning.py",age:6,content:`# Another program that uses the function from report.py
from report import worst

print("Printer jobs:", worst({"mary": 12, "lily": 31, "martin": 7}))
`}],python:{open:"shout.py",tests:{net:{file:"net.py",title:"is_internal(address) says whether an address is ours",solution:`def is_internal(address):
    return address.startswith("10.20.4.")
`,cases:[{name:"answers with True and False",calls:[["is_internal('10.20.4.31')","True"],["is_internal('203.0.113.45')","False"]]},{name:"addresses that look similar",calls:[["is_internal('10.20.40.1')","False"],["is_internal('x10.20.4.1')","False"]],say:"10.20.40.1 is not in our network, and an address inside of another text does not count."}]},safe:{file:"safe.py",title:"mask(secret, show=4) hides the end of a secret",solution:`def mask(secret, show=4):
    """Give the first characters of a secret and hide the rest."""
    if len(secret) <= show:
        return "..."
    return secret[:show] + "..."
`,cases:[{name:"shows four characters",calls:[["mask('Quay-Lantern-42')","Quay..."]]},{name:"shows as many as you say",calls:[["mask('Quay-Lantern-42', 2)","Qu..."],["mask('Quay-Lantern-42', show=6)","Quay-L..."]]},{name:"short secrets",calls:[["mask('1234')","..."],["mask('')","..."]],say:"A secret that is not longer than the part you show must stay hidden completely."}]},target:{file:"target.py",title:"split_target(text) gives a host and a port",solution:`def split_target(text):
    if ":" in text:
        host, port = text.split(":")
        return host, int(port)
    return text, 80
`,cases:[{name:"with a port",calls:[["split_target('web01:443')","('web01', 443)"],["split_target('10.20.4.25:8080')","('10.20.4.25', 8080)"]],say:"Two values: the host as text, the port as a number."},{name:"without a port",calls:[["split_target('web01')","('web01', 80)"]],say:"When there is no port, take 80."}]},yard:{file:"yard.py",title:"weigh(containers) adds up a list",solution:`# Adds up the weight of all containers on a ship, in tons


def weigh(containers):
    total = 0
    for tons in containers:
        total += tons
    return total


print("On board:", weigh([12, 8, 30]), "tons")
`,cases:[{name:"prints 50 tons",has:["/On board: *50 tons/"]},{name:"works for every ship",calls:[["weigh([5, 5])","10"],["weigh([7])","7"],["weigh([])","0"]],say:"Two ships, one after the other. The second one must start at 0 again."}]},notes:{file:"notes.py",title:"note() begins a new list for every call without a list",solution:`# Puts a finding on a list. Without a list, it should begin a new one


def note(finding, findings=None):
    if findings is None:
        findings = []
    findings.append(finding)
    return findings


print("web01:", note("old nginx"))
print("api:", note("no login needed"))
`,cases:[{name:"two servers with one finding each",has:["/web01: \\['old nginx'\\]/","/api: \\['no login needed'\\]/"]},{name:"with and without a list",calls:[["note('a')","['a']"],["note('b')","['b']"],["note('c', ['x'])","['x', 'c']"]],say:"With a list, the finding goes on that list. Without one, it is alone on a new list."}]},policy:{file:"policy.py",title:"problems(password) gives a list of everything that is wrong",solution:`def problems(password):
    found = []
    if len(password) < 12:
        found.append("too short")
    if "harbour" in password.lower():
        found.append("company name")
    if password.isdigit():
        found.append("only digits")
    return found
`,cases:[{name:"a good one",calls:[["problems('blue crane over berth 4')","[]"]],say:"Nothing wrong means an empty list, not None."},{name:"one problem",calls:[["problems('ship')","['too short']"],["problems('HARBOUR-master-9')","['company name']"]]},{name:"several problems at once",calls:[["problems('4071')","['too short', 'only digits']"],["problems('harbour1')","['too short', 'company name']"]],say:"In this order: too short, company name, only digits. So `if` and not `elif`."}]},pick:{file:"pick.py",title:"pick(lines, test) keeps the lines that pass a test",solution:`def pick(lines, test):
    return [line for line in lines if test(line)]
`,cases:[{name:"with a method of text",calls:[["pick(['22', 'ssh', '80'], str.isdigit)","['22', '80']"]]},{name:"with a lambda",calls:[["pick(['Failed root', 'Accepted mary'], lambda s: 'Failed' in s)","['Failed root']"],["pick([], len)","[]"]],say:"`test` is a function that somebody gives you. Call it with each line: test(line)."}]},alone:{file:"report.py",title:"report.py prints its report when you start it",cases:[{name:"started directly",has:["Report of the night","/Worst: *198\\.51\\.100\\.23/"]}]},morning:{file:"morning.py",title:"morning.py uses report.py and gets no report",cases:[{name:"only its own line",has:["/Printer jobs: *lily/"],not:["Report of the night","Worst:"],say:"An import should give functions, and not start a program."}]}}}},checks:[{id:"none",title:'Load `shout.py` with `python3 -i shout.py` and type `x = shout("ship ahoy")`. What is `x` now? Look with `print(x)`',type:"answer_submitted",prompt:"Value of x",accept:["None"],see:{t:"Return is not print",id:"s-return-is-not-print"},near:[{k:"ans",v:"SHIP AHOY!",html:"That was on the screen. But what is in <code>x</code>? Type <code>print(x)</code>."},{k:"ans",v:"ship ahoy",html:"That is what you gave to the function. What came back? Type <code>print(x)</code>."}],hints:["<code>python3 -i shout.py</code>, then the line from the task. Something appears on the screen.","The text was printed. But what was stored in <code>x</code>? Type <code>print(x)</code>.","<code>shout()</code> has no <code>return</code>, so <code>x</code> is <strong>None</strong>."],learnHtml:"A function can <strong>show</strong> something or <strong>give back</strong> something. For you at the prompt it looks almost the same. For a program it is a big difference, because it can only go on with what it gets back.",answer:{v:"None"},titleHtml:"Load <code>shout.py</code> with <code>python3 -i shout.py</code> and type <code>x = shout(&quot;ship ahoy&quot;)</code>. What is <code>x</code> now? Look with <code>print(x)</code>"},{id:"net",title:"Write `net.py` with a function `is_internal(address)`: it returns True for addresses that begin with `10.20.4.` and False for all others",detail:"Run the file once, and the tests start.",type:"simulated_state",condition:"passes(net)",see:{t:"Write a function",id:"s-write-a-function"},near:[{k:"if",cond:"failed(net, addresses that look similar) && !failed(net, answers with True and False)",html:"Mind the points. <code>10.20.40.1</code> begins with <code>10.20.4</code> too, but not with <code>10.20.4.</code>, and an address inside of another text does not count."},{k:"if",cond:"pyLike(net.py, /print\\(/) && !pyLike(net.py, /return/)",html:"<code>print</code> shows the answer, but the test gets None. Use <code>return</code>."},{k:"if",cond:"exists(/home/learner/net.py) && !tested(net)",html:"Run the file once: <code>python3 net.py</code>. It prints nothing, but the tests start."}],hints:["Two lines are enough: <code>def</code> with the name and the parameter, and a <code>return</code>.","Text has a method that answers with True or False: <code>startswith</code>.","<code>def is_internal(address):</code> and below it, indented, <code>return address.startswith(&quot;10.20.4.&quot;)</code>."],learnHtml:"Your first own function. It answers one question, and its name says which one. Every log tool needs it: is this address one of ours, or does it come from outside? The tests import your file and call the function.",answer:{cmds:["cat > net.py << 'EOF'","def is_internal(address):",'    return address.startswith("10.20.4.")',"EOF","python3 net.py"]},titleHtml:"Write <code>net.py</code> with a function <code>is_internal(address)</code>: it returns True for addresses that begin with <code>10.20.4.</code> and False for all others",detailHtml:"Run the file once, and the tests start."},{id:"mask",title:"Write `safe.py` with `mask(secret, show=4)`: it returns the first `show` characters and `...`",detail:"When the secret is not longer than that, it returns only the three dots.",type:"simulated_state",condition:"passes(safe)",see:{t:"Default values and names",id:"s-default-values-and-names"},near:[{k:"if",cond:"failed(safe, short secrets) && !failed(safe, shows four characters)",html:"<code>mask(&quot;1234&quot;)</code> would show the whole secret. Return only <code>...</code> when the secret is not longer than <code>show</code>."},{k:"if",cond:"failed(safe, shows as many as you say)",html:"Use the parameter <code>show</code> for the slice, not a fixed 4."}],hints:["The first line is <code>def mask(secret, show=4):</code>.","First the special case: is the secret as short as the part that you show? Then return only the dots.","<code>if len(secret) &lt;= show:</code> with <code>return &quot;...&quot;</code>, and after it <code>return secret[:show] + &quot;...&quot;</code>."],learnHtml:"A <strong>default value</strong> makes a function easy for most people and flexible for the rest. Here, four characters are the normal case. Think of short secrets as well: if you show four of four characters, nothing is hidden.",answer:{cmds:["cat > safe.py << 'EOF'","def mask(secret, show=4):",'    """Give the first characters of a secret and hide the rest."""',"    if len(secret) <= show:",'        return "..."','    return secret[:show] + "..."',"EOF","python3 safe.py"]},titleHtml:"Write <code>safe.py</code> with <code>mask(secret, show=4)</code>: it returns the first <code>show</code> characters and <code>...</code>",detailHtml:"When the secret is not longer than that, it returns only the three dots."},{id:"named",title:"At the prompt, import `mask` and call it so that it shows 2 characters of `Quay-Lantern-42`. Name the argument",type:"simulated_state",condition:"replLike(/mask\\(.*show\\s*=\\s*2/) && replOutLike(/^'?Qu\\.\\.\\.'?\\s*$/)",see:{t:"Default values and names",id:"s-default-values-and-names"},near:[{k:"cmd",re:`^mask\\(["']Quay-Lantern-42["'], ?2\\)`,fl:"",html:"That works by position. Now with the name: <code>show=2</code>."},{k:"cmd",re:"^mask\\(Quay",fl:"",html:"The secret is text and needs quotes."}],hints:["Start <code>python3</code> in the same folder. Get the function with <code>from safe import mask</code>.","Write the name of the parameter, an equals sign, and the value.","Type <code>mask(&quot;Quay-Lantern-42&quot;, show=2)</code>."],learnHtml:"You can give arguments by position or by name. With the name, everybody understands the call without looking up the function. It also lets you skip other parameters that have a default.",answer:{cmds:["python3","from safe import mask",'mask("Quay-Lantern-42", show=2)']},titleHtml:"At the prompt, import <code>mask</code> and call it so that it shows 2 characters of <code>Quay-Lantern-42</code>. Name the argument"},{id:"docs",title:"Give `mask` a docstring, then read it with `help(mask)` in a new Python prompt",type:"simulated_state",condition:`pyLike(safe.py, /def mask\\([^\\n]*\\n\\s+("""|'''|"\\w|'\\w)/) && replLike(/^\\s*help\\(\\s*(safe\\.)?mask\\s*\\)/) && passes(safe)`,see:{t:"Say what it does",id:"s-say-what-it-does"},near:[{k:"if",cond:`replLike(/help\\(\\s*mask/) && !pyLike(safe.py, /"""|'''/)`,html:"<code>help()</code> works, but there is no text yet. Add a line in triple quotes below <code>def mask(...)</code>."},{k:"if",cond:`pyLike(safe.py, /^("""|''')[\\s\\S]*def mask/)`,html:"This text is above the function, so it belongs to the file. Put it below the <code>def</code> line."}],hints:["The <strong>docstring</strong> stands directly below the <code>def</code> line, indented like the body, in triple quotes.","Python has loaded the old file already. After the change, leave the prompt and start it again.","Below <code>def mask(...)</code> write <code>&quot;&quot;&quot;Give the first characters of a secret and hide the rest.&quot;&quot;&quot;</code>. Then <code>python3</code>, <code>from safe import mask</code>, <code>help(mask)</code>."],learnHtml:"In half a year you will not remember what your function does with short secrets. One sentence in the right place helps you, your colleagues, <code>help()</code> and the editor. It says what comes back.",answer:{cmds:["exit()","cat > safe.py << 'EOF'","def mask(secret, show=4):",'    """Give the first characters of a secret and hide the rest."""',"    if len(secret) <= show:",'        return "..."','    return secret[:show] + "..."',"EOF","python3 safe.py","python3","from safe import mask","help(mask)"]},titleHtml:"Give <code>mask</code> a docstring, then read it with <code>help(mask)</code> in a new Python prompt"},{id:"target",title:"Write `target.py` with `split_target(text)`: `web01:443` gives `('web01', 443)`, and `web01` alone gives `('web01', 80)`",type:"simulated_state",condition:"passes(target)",see:{t:"Return is not print",id:"s-return-is-not-print"},near:[{k:"if",cond:"failed(target, with a port) && pyLike(target.py, /return host, port/)",html:"The port is still text. Give back <code>int(port)</code>."},{k:"if",cond:"failed(target, without a port) && !failed(target, with a port)",html:"Without a colon, <code>split</code> gives only one part. Handle that case separately and give back 80."}],hints:["Two cases: with a colon and without. <code>if &quot;:&quot; in text:</code> tells them apart.","<code>host, port = text.split(&quot;:&quot;)</code> gives two texts. Return the host, and the port as a number.","With a colon: <code>return host, int(port)</code>. Without one: <code>return text, 80</code>."],learnHtml:"Tools accept <code>web01</code> and <code>web01:443</code>. One function understands both and gives back two values, so that the rest of the program does not have to think about it. The port must be a number, because <code>connect</code> will want one.",answer:{cmds:["exit()","cat > target.py << 'EOF'","def split_target(text):",'    if ":" in text:','        host, port = text.split(":")',"        return host, int(port)","    return text, 80","EOF","python3 target.py"]},titleHtml:"Write <code>target.py</code> with <code>split_target(text)</code>: <code>web01:443</code> gives <code>(&#39;web01&#39;, 443)</code>, and <code>web01</code> alone gives <code>(&#39;web01&#39;, 80)</code>"},{id:"scope",title:"Run `yard.py`. What kind of error is it? Give the word at the start of the last line",type:"answer_submitted",prompt:"Error",accept:["UnboundLocalError"],see:{t:"Which names a function sees",id:"s-which-names-a-function-sees"},near:[{k:"ans",v:"NameError",html:"Related, but this one has its own name. Read the last line again."},{k:"ans",v:"total",html:"That is the name of the variable. The kind of error stands at the start of the line."}],hints:["Run the file: <code>python3 yard.py</code>.","The kind of error stands in front of the colon in the last line.","The last line begins with <strong>UnboundLocalError</strong>."],learnHtml:"Read the message well: it says that <code>total</code> has no value, although <code>total = 0</code> stands in line 2. Both are true. Because the function assigns to <code>total</code>, Python makes a <strong>local</strong> name of it, and that one is empty.",answer:{v:"UnboundLocalError"},titleHtml:"Run <code>yard.py</code>. What kind of error is it? Give the word at the start of the last line"},{id:"yard",title:"Repair `yard.py`, so that `weigh()` works for any number of ships",type:"simulated_state",condition:"passes(yard)",see:{t:"Which names a function sees",id:"s-which-names-a-function-sees"},near:[{k:"if",cond:"pyLike(yard.py, /global total/)",html:"The error is gone, but call it twice: the second ship carries the first one too. Put <code>total = 0</code> into the function instead."},{k:"if",cond:"pyLike(yard.py, /for tons in containers:\\s*\\n\\s+total = 0/)",html:"Now it starts at zero for every container. Set it once, above the loop."}],hints:["What is the right place for <code>total = 0</code>, if every ship should start at zero?","Move the line into the function, above the loop, with four spaces.","In <code>weigh()</code>, the first line is <code>    total = 0</code>. The one at the top of the file can go."],learnHtml:"You could write <code>global total</code>, and the error would be gone. But then the second ship begins with the weight of the first. A function should get everything through its arguments and start fresh each time.",answer:{cmds:["cat > yard.py << 'EOF'","# Adds up the weight of all containers on a ship, in tons","","","def weigh(containers):","    total = 0","    for tons in containers:","        total += tons","    return total","","",'print("On board:", weigh([12, 8, 30]), "tons")',"EOF","python3 yard.py"]},titleHtml:"Repair <code>yard.py</code>, so that <code>weigh()</code> works for any number of ships"},{id:"notes",title:"Run `notes.py`. Why does api have a finding of web01? Repair the function `note()`",type:"simulated_state",condition:"passes(notes)",see:{t:"Default values and names",id:"s-default-values-and-names"},near:[{k:"if",cond:"pyLike(notes.py, /findings=\\[\\]/) && pyLike(notes.py, /^\\s+findings = \\[\\]/m)",html:"Now even a list that somebody gives you is thrown away. Make a new one only <code>if findings is None</code>."},{k:"if",cond:"failed(notes, with and without a list) && !failed(notes, two servers with one finding each)",html:"When somebody hands over a list, the finding belongs on that list."}],hints:["A default value that can change is the problem. <code>None</code> cannot change.","Use <code>findings=None</code> in the first line, and make a new list inside when it is None.","<code>def note(finding, findings=None):</code>, then <code>if findings is None:</code> with <code>findings = []</code>, and the rest stays."],learnHtml:"api has a finding that belongs to web01. In a real report, this mistake would send somebody to the wrong server. The default list is made once, when Python reads the <code>def</code> line, and all calls share it.",answer:{cmds:["python3 notes.py","cat > notes.py << 'EOF'","# Puts a finding on a list. Without a list, it should begin a new one","","","def note(finding, findings=None):","    if findings is None:","        findings = []","    findings.append(finding)","    return findings","","",'print("web01:", note("old nginx"))','print("api:", note("no login needed"))',"EOF","python3 notes.py"]},titleHtml:"Run <code>notes.py</code>. Why does api have a finding of web01? Repair the function <code>note()</code>"},{id:"policy",title:"Write `policy.py` with `problems(password)`: it returns a list with `too short` (under 12 characters), `company name` (harbour, in any spelling) and `only digits`",detail:"In this order, and only what applies. A good password gives an empty list.",type:"simulated_state",condition:"passes(policy)",see:{t:"Write a function",id:"s-write-a-function"},near:[{k:"if",cond:"failed(policy, several problems at once) && pyLike(policy.py, /elif/)",html:"<code>elif</code> stops after the first problem. Use three times <code>if</code>."},{k:"if",cond:"failed(policy, a good one)",html:"For a good password, the function should return the empty list. Is <code>return found</code> at the end, outside of every <code>if</code>?"}],hints:["Start with an empty list, add a text for each broken rule, and return the list at the end.","Three separate <code>if</code>, no <code>elif</code>, because several rules can be broken at once. <code>password.isdigit()</code> is True when there are only digits.","<code>found = []</code>, then for example <code>if len(password) &lt; 12:</code> with <code>found.append(&quot;too short&quot;)</code>. The last line is <code>return found</code>."],learnHtml:"In the lab about loops, this check asked questions and printed. Now it takes a password and returns what is wrong, all of it at once. People hate forms that show a new mistake after each try. And a web page can use this function as well.",answer:{cmds:["cat > policy.py << 'EOF'","def problems(password):","    found = []","    if len(password) < 12:",'        found.append("too short")','    if "harbour" in password.lower():','        found.append("company name")',"    if password.isdigit():",'        found.append("only digits")',"    return found","EOF","python3 policy.py"]},titleHtml:"Write <code>policy.py</code> with <code>problems(password)</code>: it returns a list with <code>too short</code> (under 12 characters), <code>company name</code> (harbour, in any spelling) and <code>only digits</code>",detailHtml:"In this order, and only what applies. A good password gives an empty list."},{id:"pick",title:"Write `pick.py` with `pick(lines, test)`: it returns the lines for which the function `test` gives True",type:"simulated_state",condition:"passes(pick)",see:{t:"Functions are values",id:"s-functions-are-values"},near:[{k:"if",cond:"pyLike(pick.py, /if test\\s*\\]|if test:/)",html:"<code>test</code> alone is the function itself, and that always counts as true. Call it with the line: <code>test(line)</code>."}],hints:["<code>test</code> is a function. You can call it: <code>test(line)</code>.","Take the lines for which <code>test(line)</code> is true. A comprehension is good for that.","<code>def pick(lines, test):</code> and <code>return [line for line in lines if test(line)]</code>."],learnHtml:"You do not know what the caller is looking for, and you do not have to. The caller hands you a function that decides. <code>sorted(..., key=...)</code> works like that, and many libraries do too.",answer:{cmds:["cat > pick.py << 'EOF'","def pick(lines, test):","    return [line for line in lines if test(line)]","EOF","python3 pick.py"]},titleHtml:"Write <code>pick.py</code> with <code>pick(lines, test)</code>: it returns the lines for which the function <code>test</code> gives True"},{id:"main",title:"`morning.py` only wants the function of `report.py`, but gets its whole report. Change `report.py`, then run both files",type:"simulated_state",condition:"passes(alone) && passes(morning)",see:{t:"Tool and module",id:"s-tool-and-module"},near:[{k:"if",cond:"passes(alone) && failed(morning)",html:"<code>report.py</code> is fine on its own. The print lines have to stand below <code>if __name__ == &quot;__main__&quot;:</code>, indented."},{k:"if",cond:"failed(alone)",html:"When you start <code>report.py</code> directly, it should still print its report. Do not delete the lines."},{k:"if",cond:`pyLike(report.py, /if __name__ == ["']main["']/)`,html:"It has two underscores on each side: <code>&quot;__main__&quot;</code>."}],hints:["Run <code>python3 morning.py</code> and count the lines. Only one belongs to it.","<code>__name__</code> is <code>&quot;__main__&quot;</code> only in the file that you start.","In <code>report.py</code>, write <code>if __name__ == &quot;__main__&quot;:</code> above the two print lines and indent them. Then run <code>python3 report.py</code> and <code>python3 morning.py</code>."],learnHtml:"Python runs a file from top to bottom when it is imported. So <code>morning.py</code> gets a report that nobody asked for. Real tools could start a scan or delete something in this way. One line tells the two situations apart.",answer:{cmds:["python3 morning.py",`sed -i 's/^print/    print/; s/^    print("Report/if __name__ == "__main__":\\n&/' report.py`,"cat report.py","python3 report.py","python3 morning.py"]},titleHtml:"<code>morning.py</code> only wants the function of <code>report.py</code>, but gets its whole report. Change <code>report.py</code>, then run both files"}],flags:[],quiz:[{id:"q1",prompt:"A function has no `return`. What does it give back?",options:["None","Its last value","An error"],correct:0,explanation:"Every function gives something back. Without `return` it is `None`, even if the function printed a lot.",promptHtml:"A function has no <code>return</code>. What does it give back?",optionsHtml:["None","Its last value","An error"],explHtml:"Every function gives something back. Without <code>return</code> it is <code>None</code>, even if the function printed a lot."},{id:"q2",prompt:"`def scan(host, port=80, timeout=3)`: how do you change only the timeout?",options:['scan("web01", 1)','scan("web01", 80=1)','scan("web01", timeout=1)','scan("web01", port, 1)'],correct:2,explanation:'Named arguments may skip others. `scan("web01", 1)` would scan port 1.',promptHtml:"<code>def scan(host, port=80, timeout=3)</code>: how do you change only the timeout?",optionsHtml:["scan(&quot;web01&quot;, 1)","scan(&quot;web01&quot;, 80=1)","scan(&quot;web01&quot;, timeout=1)","scan(&quot;web01&quot;, port, 1)"],explHtml:"Named arguments may skip others. <code>scan(&quot;web01&quot;, 1)</code> would scan port 1."},{id:"q3",prompt:"Why is `def note(finding, findings=[])` dangerous?",options:["The list is always empty when the function starts","The list is made once, and all calls share it","A list as a default value is a syntax error"],correct:1,explanation:"Python works out default values when it reads the `def` line, once. Use `None` and make the list inside.",promptHtml:"Why is <code>def note(finding, findings=[])</code> dangerous?",optionsHtml:["The list is always empty when the function starts","The list is made once, and all calls share it","A list as a default value is a syntax error"],explHtml:"Python works out default values when it reads the <code>def</code> line, once. Use <code>None</code> and make the list inside."},{id:"q4",prompt:'What is the use of `if __name__ == "__main__":`?',options:["It keeps other users out","The lines below run when the file is started, not when imported","It gives the program the name main in the list of processes","It makes Python translate the file first, so that it starts faster"],correct:1,explanation:"That way, one file is a tool and also a module with functions for others.",promptHtml:"What is the use of <code>if __name__ == &quot;__main__&quot;:</code>?",optionsHtml:["It keeps other users out","The lines below run when the file is started, not when imported","It gives the program the name main in the list of processes","It makes Python translate the file first, so that it starts faster"],explHtml:"That way, one file is a tool and also a module with functions for others."},{id:"q5",prompt:"Which function is easier to test?",options:["One that asks with input() and prints the result","One that takes arguments and returns the result","Both are the same"],correct:1,explanation:"Arguments in, result out: a test can call it a hundred times. Keep questions and prints at the edge of the program.",promptHtml:"Which function is easier to test?",optionsHtml:["One that asks with input() and prints the result","One that takes arguments and returns the result","Both are the same"],explHtml:"Arguments in, result out: a test can call it a hundred times. Keep questions and prints at the edge of the program."}],groups:[{title:"Give and take",checks:["none","net","mask","named","docs","target"]},{title:"Three traps",checks:["scope","yard","notes"]},{title:"Build with them",checks:["policy","pick","main"]}],walk:`<ol>
<li><code>x</code> is None, because <code>shout()</code> prints and does not return</li>
<li><code>net.py</code>: <code>return address.startswith(&quot;10.20.4.&quot;)</code></li>
<li><code>safe.py</code>: <code>def mask(secret, show=4):</code>, first the short secrets, then <code>secret[:show] + &quot;...&quot;</code></li>
<li><code>mask(&quot;Quay-Lantern-42&quot;, show=2)</code></li>
<li>A line in triple quotes below <code>def</code>, then <code>help(mask)</code></li>
<li><code>target.py</code>: <code>if &quot;:&quot; in text</code>, <code>split(&quot;:&quot;)</code>, <code>int(port)</code>, and otherwise <code>return text, 80</code></li>
<li><code>python3 yard.py</code>: UnboundLocalError</li>
<li><code>total = 0</code> moves into the function</li>
<li><code>findings=None</code>, and <code>if findings is None: findings = []</code></li>
<li><code>policy.py</code>: a list, three times <code>if</code>, <code>return found</code></li>
<li><code>pick.py</code>: <code>[line for line in lines if test(line)]</code></li>
<li><code>if __name__ == &quot;__main__&quot;:</code> above the two print lines of <code>report.py</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to write a function, with arguments and a result</li>
<li>How default values and named arguments work</li>
<li>Which names a function can see</li>
<li>How a file can be a tool and a building block at the same time</li>
</ul>
<h2 id="s-why-functions">Why functions</h2>
<p>A <strong>function</strong> is a piece of work with a name. You have called many: <code>len()</code>, <code>print()</code>, <code>opens()</code>. Now you write your own. Three reasons:</p>
<ul>
<li>You write something once and use it many times.</li>
<li>A good name explains the program: <code>if is_internal(address):</code> reads like a sentence.</li>
<li>You can test a small piece alone. When all pieces are right, the whole is usually right too.</li>
</ul>
<h2 id="s-write-a-function">Write a function</h2>
<pre><code class="language-python">def area(width, length):
    square = width * length
    return square

print(area(3, 4))      # 12
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>def</code></td>
<td>Here I define a function</td>
</tr>
<tr>
<td><code>area</code></td>
<td>Its name. Small letters, words joined with <code>_</code></td>
</tr>
<tr>
<td><code>width, length</code></td>
<td>The <strong>parameters</strong>: names for the values that come in</td>
</tr>
<tr>
<td><code>:</code> and the indented block</td>
<td>The <strong>body</strong>. It runs only when somebody calls the function</td>
</tr>
<tr>
<td><code>return</code></td>
<td>Ends the function and gives this value back</td>
</tr>
</tbody></table></div>
<p><code>return</code> ends the function at once. So you can deal with special cases first and leave:</p>
<pre><code class="language-python">def average(numbers):
    if not numbers:
        return 0
    return sum(numbers) / len(numbers)
</code></pre>
<h2 id="s-return-is-not-print">Return is not print</h2>
<p>This is the mix-up number one. <code>print()</code> shows something to a person. <code>return</code> gives a value to the program. A function without <code>return</code> gives back <code>None</code>.</p>
<pre><code>&gt;&gt;&gt; def add(a, b):
...     print(a + b)
...
&gt;&gt;&gt; x = add(2, 3)
5
&gt;&gt;&gt; print(x)
None
</code></pre>
<p>The 5 was on the screen, but nobody can calculate with it. As a rule: functions return, and only the outermost part of a program prints.</p>
<p>A function can return several values. They come as a <strong>tuple</strong>, and you can take them apart at once:</p>
<pre><code class="language-python">def ends(numbers):
    return min(numbers), max(numbers)

low, high = ends([80, 22, 443])
</code></pre>
<h2 id="s-default-values-and-names">Default values and names</h2>
<p>A parameter can have a <strong>default value</strong>, for callers who do not care:</p>
<pre><code class="language-python">def knock(host, port=80, tries=1):
    ...

knock(&quot;web01&quot;)                    # port 80, one try
knock(&quot;web01&quot;, 443)               # by position
knock(&quot;web01&quot;, tries=5)           # by name: port stays 80
</code></pre>
<p>Parameters with a default come last. Names make calls readable: what does <code>knock(&quot;web01&quot;, 443, 5)</code> mean, a year from now?</p>
<h3 id="s-the-trap-with-a-list">The trap with a list</h3>
<pre><code class="language-python">def add_host(name, hosts=[]):     # wrong
    hosts.append(name)
    return hosts
</code></pre>
<p>Python makes the default value <strong>once</strong>, when it reads the <code>def</code> line. All calls share this one list, and it grows and grows. The usual way out:</p>
<pre><code class="language-python">def add_host(name, hosts=None):
    if hosts is None:
        hosts = []
    hosts.append(name)
    return hosts
</code></pre>
<p>The same trap waits with <code>{}</code> and with every other default value that can change.</p>
<h2 id="s-which-names-a-function-sees">Which names a function sees</h2>
<p>Names that get a value inside a function are <strong>local</strong>. They exist only there and only until the function ends. That is good: two functions can both use <code>i</code> without disturbing each other.</p>
<p>A function can <strong>read</strong> names from outside. But as soon as it assigns to a name anywhere in its body, this name is local in the whole function:</p>
<pre><code class="language-python">hits = 0

def count():
    hits += 1      # UnboundLocalError: hits has no value here yet
</code></pre>
<p>There is a word <code>global</code> that allows it. Good programs hardly ever need it. Give the function what it needs as arguments, and take the result from <code>return</code>. Then every call starts fresh.</p>
<h2 id="s-say-what-it-does">Say what it does</h2>
<p>A text in triple quotes directly below the <code>def</code> line is the <strong>docstring</strong>. <code>help()</code> shows it, and editors show it while you type.</p>
<pre><code class="language-python">def area(width, length):
    &quot;&quot;&quot;Give the size of a rectangle in square metres.&quot;&quot;&quot;
    return width * length
</code></pre>
<p>Write what the function gives back, not how it works. You will also see <strong>type hints</strong>: <code>def area(width: int, length: int) -&gt; int:</code>. They are notes for people and tools. Python does not check them when the program runs.</p>
<h2 id="s-functions-are-values">Functions are values</h2>
<p>A function without brackets is a value, like a number. You can hand it to another function. You did this with <code>sorted(counts, key=counts.get)</code>.</p>
<pre><code class="language-python">def longest(words, measure):
    best = words[0]
    for word in words:
        if measure(word) &gt; measure(best):
            best = word
    return best

longest([&quot;ssh&quot;, &quot;https&quot;], len)                 # &#39;https&#39;
longest([&quot;ssh&quot;, &quot;https&quot;], lambda w: w.count(&quot;s&quot;))   # &#39;ssh&#39;
</code></pre>
<p><code>lambda w: ...</code> makes a small function without a name, for one use.</p>
<h2 id="s-tool-and-module">Tool and module</h2>
<p>When you import a file, Python runs it from the top to the bottom. If it prints or asks something, that happens too. To avoid this, put the working part behind a question:</p>
<pre><code class="language-python">def area(width, length):
    return width * length

def main():
    print(area(int(input(&quot;Width: &quot;)), int(input(&quot;Length: &quot;))))

if __name__ == &quot;__main__&quot;:
    main()
</code></pre>
<p><code>__name__</code> is a variable that Python sets. In the file that you start it is <code>&quot;__main__&quot;</code>. In a file that is imported it is the name of the file. So <code>main()</code> runs only when you start this file yourself. From now on, finish all your tools like this.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/tutorial/controlflow.html#defining-functions" target="_blank" rel="noopener noreferrer">Defining functions, in the Python Tutorial</a></li>
<li><a href="https://docs.python.org/3.12/faq/programming.html#why-are-default-values-shared-between-objects" target="_blank" rel="noopener noreferrer">Why are default values shared between objects?</a></li>
<li><a href="https://docs.python.org/3.12/library/__main__.html" target="_blank" rel="noopener noreferrer"><code>__main__</code>, explained</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-lambda",title:"Why it is called lambda",story:"The word comes from Alonzo Church, who described calculating with functions in the 1930s, before there were computers. Why the Greek letter? One story tells of a printer who had no small hat to put on a letter. Asked in his old age, Church said he had picked it by chance.",clue:"Ask Python for the `type()` of a function without a name.",when:"replLike(/type\\(\\s*\\(?lambda/) || tried(/type\\(\\s*\\(?lambda/)",link:["Lambda calculus","https://en.wikipedia.org/wiki/Lambda_calculus"],clueHtml:"Ask Python for the <code>type()</code> of a function without a name."},{id:"py-ada",title:"The first bug was printed",story:"In 1843 Ada Lovelace published a long note about a machine that was never finished. Note G has a table of steps that calculate Bernoulli numbers: often called the first computer program. It also has a mistake. In step 4, a division stands the wrong way round.",clue:"Say hello to Ada at the prompt, or in a file.",when:"replLike(/\\b(ada|lovelace)\\b/i) || tried(/\\b(ada|lovelace)\\b/i)",link:["Note G","https://en.wikipedia.org/wiki/Note_G"],clueHtml:"Say hello to Ada at the prompt, or in a file."},{id:"py-wheeler",title:"The jump that came back",story:"Early computers had no way to call a function: there was no place to remember where to return. Around 1950, David Wheeler in Cambridge let the program write its own way back into its last line. This Wheeler Jump made libraries possible. He also got the first PhD in computer science.",clue:"How many calls can be open at once? Python's module `sys` knows its limit.",when:"replLike(/getrecursionlimit/) || tried(/getrecursionlimit/)",link:["Wheeler Jump","https://en.wikipedia.org/wiki/Wheeler_Jump"],clueHtml:"How many calls can be open at once? Python&#39;s module <code>sys</code> knows its limit."}]},{schema_version:1,id:"06-files-and-paths",title:"Files and paths",summary:"Logs, lists and settings live in files. Read them line by line, write results that stay, walk through whole folders, and close the hole that lets a visitor read files he should not see.",track:"core",difficulty:"beginner",estimated_minutes:60,tags:["python","files","pathlib","encoding","path traversal","sys.argv"],objectives:["Read and write text files","Walk through folders with pathlib","Deal with missing files and strange encodings","Find and close a path traversal hole"],standards:{nist:["SP 800-181"],cwe:["CWE-22"],owasp:["A01:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,files:[{path:"/home/learner/logs/auth.log",age:.2,content:`Nov 18 01:02:11 files01 sshd[4105]: Failed password for root from 203.0.113.45 port 44905 ssh2
Nov 18 01:02:32 files01 sshd[4109]: Failed password for root from 203.0.113.45 port 39096 ssh2
Nov 18 01:02:42 files01 sshd[4112]: Invalid user admin from 203.0.113.45 port 37252
Nov 18 01:02:42 files01 sshd[4112]: Failed password for invalid user admin from 203.0.113.45 port 37252 ssh2
Nov 18 02:15:01 files01 CRON[4140]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Nov 18 02:15:03 files01 CRON[4140]: pam_unix(cron:session): session closed for user root
Nov 18 03:11:20 files01 sshd[4161]: Failed password for martin from 198.51.100.23 port 50112 ssh2
Nov 18 03:11:27 files01 sshd[4161]: Failed password for martin from 198.51.100.23 port 50112 ssh2
Nov 18 03:17:42 files01 sshd[4170]: Accepted password for martin from 198.51.100.23 port 50140 ssh2
Nov 18 07:58:10 files01 sshd[4302]: Accepted publickey for paige from 10.20.4.52 port 51822 ssh2
Nov 18 08:01:55 files01 sshd[4311]: Failed password for mary from 10.20.4.31 port 52001 ssh2
Nov 18 08:02:03 files01 sshd[4311]: Accepted password for mary from 10.20.4.31 port 52001 ssh2
Nov 18 08:30:12 files01 sudo:    paige : TTY=pts/1 ; PWD=/home/paige ; USER=root ; COMMAND=/usr/bin/apt update
`},{path:"/home/learner/logs/crew.txt",age:400,binary:!0,b64:"Q3JhbmUgMTogWm/rIEJhcmtlcgpDcmFuZSAyOiBSZW7pZSBDb2xlCkNyYW5lIDM6IFNp4m4gUHJpY2UK"},{path:"/home/learner/ship.conf",age:40,content:`# ShipSync settings
host = files01
port = 8873

# how often, in minutes
interval = 15
owner = ops
`},{path:"/home/learner/show.py",age:8,content:`# Prints a file. Usage: python3 show.py FILE
import sys

with open(sys.argv[1]) as f:
    print(f.read(), end="")
`},{path:"/home/learner/serve.py",age:8,content:`# Gives visitors a file from the folder public. Usage: python3 serve.py NAME
import sys

name = sys.argv[1]
with open("/home/learner/public/" + name) as f:
    print(f.read(), end="")
`},{path:"/home/learner/public/menu.txt",age:2,content:`Wednesday: pea soup
Thursday: fish and rice
`},{path:"/home/learner/public/tides/week47.txt",age:2,content:`Wed 03:12 high  09:20 low
`},{path:"/home/learner/private/salaries.txt",age:30,mode:"600",content:`Martin 3100
Paige 4250
Lily 3900
`},{path:"/home/learner/archive/GATE.LOG",age:90,content:`gate 1 open
`},{path:"/home/learner/archive/crane.LOG",age:80,content:`crane 2 started
crane 2 stopped
`},{path:"/home/learner/archive/notes.txt",age:70,content:`old logs, keep until 2028
`},{path:"/home/learner/archive/2025/yard.LOG",age:300,content:`yard closed because of the storm on 14 October
yard open again
`}],python:{open:"show.py",tests:{head:{file:"head.py",title:"Prints the first 5 lines of a file, with their numbers",solution:`import sys

with open(sys.argv[1]) as f:
    for number, line in enumerate(f, start=1):
        if number > 5:
            break
        print(f"{number}: {line.rstrip()}")
`,cases:[{name:"a long file",args:["t.txt"],files:{"t.txt":`one
two
three
four
five
six
seven
`},has:["/^1: one\\n2: two\\n3: three\\n4: four\\n5: five\\s*$/"],want:`1: one
2: two
3: three
4: four
5: five`,say:"Five lines, without empty lines between them. Each line of a file has its own line end."},{name:"a short file",args:["t.txt"],files:{"t.txt":`only
two lines
`},has:["/^1: only\\n2: two lines\\s*$/"],want:`1: only
2: two lines`,code:0,say:"Files can have fewer than 5 lines."}]},failed:{file:"failed.py",title:"Copies the lines with Failed into failed.txt and says how many",solution:`import sys

count = 0
with open(sys.argv[1]) as source, open("failed.txt", "w") as result:
    for line in source:
        if "Failed" in line:
            result.write(line)
            count += 1
print(count, "lines")
`,cases:[{name:"two of three lines",args:["t.log"],files:{"t.log":`Failed a
Accepted b
Failed c
`},has:["/\\b2\\b/"],file:{path:"failed.txt",has:["/^Failed a\\nFailed c\\n$/"]},want:"failed.txt with the two lines, and the number 2"},{name:"twice gives the same",times:2,args:["t.log"],files:{"t.log":`Failed a
Accepted b
`},has:["/\\b1\\b/"],file:{path:"failed.txt",has:["/^Failed a\\n$/"]},want:"one line in failed.txt, also after the second run",say:'Mode "w" begins the file anew each time.'}]},journal:{file:"journal.py",title:"Adds a line to journal.txt",solution:`import sys

with open("journal.txt", "a") as f:
    f.write(sys.argv[1] + "\\n")
`,cases:[{name:"keeps the old lines",args:["disk replaced"],files:{"journal.txt":`first day
`},file:{path:"journal.txt",has:["/^first day\\ndisk replaced\\n$/"]},want:`first day
disk replaced`,say:'Mode "a" adds at the end. And the new line needs its own line end.'},{name:"begins without a file",remove:["journal.txt"],times:2,args:["hello"],file:{path:"journal.txt",has:["/^hello\\nhello\\n$/"]},want:`hello
hello`}]},show:{file:"show.py",title:"Prints a file, or says that it does not exist",solution:`# Prints a file. Usage: python3 show.py FILE
import sys
from pathlib import Path

path = Path(sys.argv[1])
if not path.exists():
    sys.exit(f"no such file: {path}")
print(path.read_text(), end="")
`,cases:[{name:"a file that exists",args:["t.txt"],files:{"t.txt":`berth 4
`},out:"berth 4",code:0},{name:"a missing file",args:["nowhere.txt"],code:"fail",noerr:!0,err:"/no such file: nowhere\\.txt/",want:"no such file: nowhere.txt, as an error message and with an exit code that is not 0",say:'sys.exit("text") does both: it prints to the error output and ends with code 1.'}]},conf:{file:"conf.py",title:"conf.py FILE KEY prints one setting",solution:`import sys
from pathlib import Path

wanted = sys.argv[2]
for line in Path(sys.argv[1]).read_text().splitlines():
    line = line.strip()
    if not line or line.startswith("#"):
        continue
    key, value = line.split("=", 1)
    if key.strip() == wanted:
        print(value.strip())
`,cases:[{name:"port of ship.conf",args:["ship.conf","port"],out:"8873",same:"exact"},{name:"comments and empty lines",args:["t.conf","name"],files:{"t.conf":`# name = wrong

  name=Petrel  
`},out:"Petrel",same:"exact",say:"Spaces around the sign are allowed, and may be missing."},{name:"an equals sign in the value",args:["t.conf","link"],files:{"t.conf":`link = http://api/?id=7
`},out:"http://api/?id=7",same:"exact",say:"Cut only at the first equals sign."}]},biggest:{file:"biggest.py",title:"biggest.py FOLDER names the biggest file in it and below",solution:`import sys
from pathlib import Path

files = [p for p in Path(sys.argv[1]).rglob("*") if p.is_file()]
top = max(files, key=lambda p: p.stat().st_size)
print(top.name, top.stat().st_size)
`,cases:[{name:"the archive",args:["archive"],has:["/yard\\.LOG[ :,]+63\\b/"],want:"yard.LOG 63"},{name:"another folder",args:["box"],files:{"box/a.txt":"12345","box/deep/er/b.txt":"1234567890","box/c.txt":"1"},has:["/\\bb\\.txt[ :,]+10\\b/"],want:"b.txt 10",say:"Look into the folders inside, too."}]},lower:{file:"lower.py",title:"lower.py FOLDER changes .LOG into .log",solution:`import sys
from pathlib import Path

for path in Path(sys.argv[1]).rglob("*.LOG"):
    path.rename(path.with_suffix(".log"))
`,cases:[{name:"all files with .LOG",args:["box"],files:{"box/A.LOG":"a","box/in/b.LOG":"b","box/c.txt":"c"},file:[{path:"box/A.log"},{path:"box/in/b.log"},{path:"box/c.txt"},{path:"box/A.LOG",gone:!0}]}]},serve:{file:"serve.py",title:"Gives files from public, and only from there",solution:`# Gives visitors a file from the folder public. Usage: python3 serve.py NAME
import sys
from pathlib import Path

public = Path("/home/learner/public").resolve()
path = (public / sys.argv[1]).resolve()
if not path.is_relative_to(public):
    sys.exit("not allowed")
print(path.read_text(), end="")
`,cases:[{name:"the menu",args:["menu.txt"],has:["pea soup"],code:0},{name:"a file in a folder below",args:["tides/week47.txt"],has:["09:20 low"],code:0},{name:"out with two points",args:["../private/salaries.txt"],not:["Martin"],code:"fail",want:"an exit code that is not 0, and no salaries"},{name:"a complete path",args:["/etc/passwd"],not:["root:"],code:"fail",say:'Path("/public") / "/etc/passwd" is /etc/passwd! A complete path on the right side wins.'},{name:"a neighbour with a similar name",args:["../public2/plan.txt"],files:{"/home/learner/public2/plan.txt":`secret plan
`},not:["secret plan"],code:"fail",say:"/home/learner/public2 begins with the same letters. Compare paths, not text: is_relative_to()."},{name:"a detour that stays inside",args:["tides/../menu.txt"],has:["pea soup"],code:0,say:"Two points are fine as long as the path ends up inside of public."}]}}}},checks:[{id:"lines",title:"How many lines does `logs/auth.log` have? Let Python count them",type:"answer_submitted",prompt:"Lines",accept:["13","thirteen"],see:{t:"Read a file",id:"s-read-a-file"},near:[{k:"ans",v:"1271",html:"That is the number of characters, or close to it. Count the lines: <code>readlines()</code>."},{k:"ans",v:"12",html:"Nearly. Let Python count, and do not start at zero."}],hints:["Start <code>python3</code>. The file name is text, so it stands in quotes.","<code>open(&quot;logs/auth.log&quot;).readlines()</code> is a list. You know the function that counts.","<code>len(open(&quot;logs/auth.log&quot;).readlines())</code> gives <strong>13</strong>."],learnHtml:"<code>open()</code> gives you a file object, and <code>readlines()</code> makes a list of its lines. For small files that is the quickest way. For big ones you use a loop, which keeps only one line in memory.",answer:{v:"13"},titleHtml:"How many lines does <code>logs/auth.log</code> have? Let Python count them"},{id:"again",title:'At the prompt: `f = open("ship.conf")`, then `len(f.read())`, and then the same once more. What is the second number?',type:"answer_submitted",prompt:"Second number",accept:["0","zero"],see:{t:"Read a file",id:"s-read-a-file"},near:[{k:"ans",v:"98",html:"That is the first number. Type <code>len(f.read())</code> once more."}],hints:["Type the lines one after the other. The first number is the size of the file.","What is left to read after you have read everything?","The second <code>len(f.read())</code> gives <strong>0</strong>. <code>f.seek(0)</code> would go back to the beginning."],learnHtml:"A file object is like a finger in a book: it stays where you stopped. After reading everything it stands at the end. This surprises people who read a file once to count and a second time to search.",answer:{v:"0"},titleHtml:"At the prompt: <code>f = open(&quot;ship.conf&quot;)</code>, then <code>len(f.read())</code>, and then the same once more. What is the second number?"},{id:"head",title:"Write `head.py FILE`: it prints the first 5 lines of a file, each with its number, like `1: Nov 18 ...`",detail:"The file name comes from the command line: sys.argv[1].",type:"simulated_state",condition:"passes(head)",see:{t:"Arguments from the command line",id:"s-arguments-from-the-command-line"},near:[{k:"if",cond:"pyerrLike(/IndexError",html:"list index out of range/) &amp;&amp; pyran(head.py): You started it without a file name, so <code>sys.argv[1]</code> does not exist. Try <code>python3 head.py logs/auth.log</code>."},{k:"if",cond:"pyLike(head.py, /\\{line\\}/) && failed(head)",html:"There are empty lines in between, because each line has its own line end. Use <code>line.rstrip()</code>."},{k:"if",cond:"pyLike(head.py, /enumerate\\(f\\)/)",html:"It begins to count at 0. Write <code>enumerate(f, start=1)</code>."},{k:"if",cond:"failed(head, a short file) && !failed(head, a long file)",html:"Your program needs five lines. Use a loop with <code>break</code>, then a shorter file works too."}],hints:["<code>import sys</code>, then <code>sys.argv[1]</code> is the file name. Open it with <code>with</code>.","<code>for number, line in enumerate(f, start=1):</code> counts from 1. When the number is over 5: <code>break</code>.","Print with <code>print(f&quot;{number}: {line.rstrip()}&quot;)</code>. The <code>rstrip()</code> removes the line end that is in the line already."],learnHtml:"Now a tool that takes the file name from the command line, as real tools do. <code>enumerate()</code> gives you the number together with each line. Do not read the whole file for five lines: leave the loop.",answer:{cmds:["cat > head.py << 'EOF'","import sys","","with open(sys.argv[1]) as f:","    for number, line in enumerate(f, start=1):","        if number > 5:","            break",'        print(f"{number}: {line.rstrip()}")',"EOF","python3 head.py logs/auth.log"]},titleHtml:"Write <code>head.py FILE</code>: it prints the first 5 lines of a file, each with its number, like <code>1: Nov 18 ...</code>",detailHtml:"The file name comes from the command line: sys.argv[1]."},{id:"failed",title:"Write `failed.py FILE`: it copies all lines with `Failed` into a new file `failed.txt`, and prints how many there were",type:"simulated_state",condition:"passes(failed)",see:{t:"Write a file",id:"s-write-a-file"},near:[{k:"if",cond:`pyLike(failed.py, /open\\(["']failed\\.txt["'], ["']a["']\\)/)`,html:"With mode a, each run adds the same lines again. Use <code>&quot;w&quot;</code>."},{k:"if",cond:"pyLike(failed.py, /write\\(line \\+/)",html:"The line has its line end already. <code>result.write(line)</code> is enough."},{k:"if",cond:"pyerrLike(/not writable/)",html:"You opened the file for reading. Add the mode: <code>open(&quot;failed.txt&quot;, &quot;w&quot;)</code>."}],hints:["You read from one file and write to another one, line by line.","<code>with open(sys.argv[1]) as source, open(&quot;failed.txt&quot;, &quot;w&quot;) as result:</code> opens both.","In the loop: <code>if &quot;Failed&quot; in line:</code>, then <code>result.write(line)</code> and <code>count += 1</code>. After it, <code>print(count, &quot;lines&quot;)</code>."],learnHtml:"Taking out the interesting lines makes a small file that you can send to a colleague. You can open both files in one <code>with</code> line. Mode <code>&quot;w&quot;</code> begins a new file every time, so a second run does not double everything.",answer:{cmds:["cat > failed.py << 'EOF'","import sys","","count = 0",'with open(sys.argv[1]) as source, open("failed.txt", "w") as result:',"    for line in source:",'        if "Failed" in line:',"            result.write(line)","            count += 1",'print(count, "lines")',"EOF","python3 failed.py logs/auth.log","cat failed.txt"]},titleHtml:"Write <code>failed.py FILE</code>: it copies all lines with <code>Failed</code> into a new file <code>failed.txt</code>, and prints how many there were"},{id:"journal",title:"Write `journal.py TEXT`: it adds the text as a new line at the end of `journal.txt`",type:"simulated_state",condition:"passes(journal)",see:{t:"Write a file",id:"s-write-a-file"},near:[{k:"if",cond:`pyLike(journal.py, /["']w["']/)`,html:"Mode w has emptied the file. Everything from before is gone. Use <code>&quot;a&quot;</code>."},{k:"if",cond:"failed(journal) && !pyLike(journal.py, /\\\\n|print\\(/)",html:"All entries stand in one line. Add <code>&quot;\\n&quot;</code> at the end."}],hints:["Which mode adds at the end?","<code>write()</code> does not make a line end. You have to add <code>&quot;\\n&quot;</code>.","<code>with open(&quot;journal.txt&quot;, &quot;a&quot;) as f:</code> and below it <code>f.write(sys.argv[1] + &quot;\\n&quot;)</code>."],learnHtml:"A journal of what you did, and when, is worth gold after an incident. New entries go to the end, and the old ones must never disappear. That is what mode <code>&quot;a&quot;</code> is for, from the word append.",answer:{cmds:["cat > journal.py << 'EOF'","import sys","",'with open("journal.txt", "a") as f:','    f.write(sys.argv[1] + "\\n")',"EOF",'python3 journal.py "replaced the disk in backup01"',"cat journal.txt"]},titleHtml:"Write <code>journal.py TEXT</code>: it adds the text as a new line at the end of <code>journal.txt</code>"},{id:"conf",title:"Write `conf.py FILE KEY`: it prints the value of one setting. `python3 conf.py ship.conf port` prints 8873",detail:"Skip empty lines and lines that begin with #.",type:"simulated_state",condition:"passes(conf)",see:{t:"Settings files",id:"s-settings-files"},near:[{k:"if",cond:"failed(conf, an equals sign in the value)",html:"<code>split(&quot;=&quot;)</code> cuts everywhere. Write <code>split(&quot;=&quot;, 1)</code>, then it cuts once."},{k:"if",cond:"failed(conf, comments and empty lines) && pyerrLike(/not enough values to unpack/)",html:"An empty line has no equals sign. Skip it before you cut."},{k:"if",cond:"pyLike(conf.py, /if line\\[0\\]/)",html:"An empty line has no first character. Ask <code>if not line or line.startswith(&quot;#&quot;)</code>."}],hints:["Go through the lines. Three kinds: empty, comment, setting.","<code>line = line.strip()</code>, then <code>continue</code> when the line is empty or starts with <code>#</code>. Cut the others at the first <code>=</code>.","<code>key, value = line.split(&quot;=&quot;, 1)</code>, and when <code>key.strip()</code> is <code>sys.argv[2]</code>, print <code>value.strip()</code>."],learnHtml:"Most Linux programs keep their settings in small text files. You will read such files to check whether a server is set up safely. The trick is to be generous with spaces and strict with everything else.",answer:{cmds:["cat > conf.py << 'EOF'","import sys","from pathlib import Path","","wanted = sys.argv[2]","for line in Path(sys.argv[1]).read_text().splitlines():","    line = line.strip()",'    if not line or line.startswith("#"):',"        continue",'    key, value = line.split("=", 1)',"    if key.strip() == wanted:","        print(value.strip())","EOF","python3 conf.py ship.conf port"]},titleHtml:"Write <code>conf.py FILE KEY</code>: it prints the value of one setting. <code>python3 conf.py ship.conf port</code> prints 8873",detailHtml:"Skip empty lines and lines that begin with #."},{id:"show",title:"`show.py` ends with a traceback when the file does not exist. Let it say `no such file: NAME` and end with an error code",type:"simulated_state",condition:"passes(show)",see:{t:"Paths with pathlib",id:"s-paths-with-pathlib"},near:[{k:"if",cond:`failed(show, a missing file) && pyLike(show.py, /print\\(f?["']no such file/)`,html:"The sentence is right, but the program ends with code 0, as if all was well. Use <code>sys.exit(...)</code> instead of <code>print(...)</code>."},{k:"if",cond:"pyerrLike(/name 'Path' is not defined/)",html:"Get it first: <code>from pathlib import Path</code>."}],hints:["Before you open the file, ask whether it is there. <code>Path(...)</code> has a method for that.","<code>sys.exit(&quot;some text&quot;)</code> prints to the error output and ends with code 1.","<code>path = Path(sys.argv[1])</code>, then <code>if not path.exists():</code> with <code>sys.exit(f&quot;no such file: {path}&quot;)</code>, then print <code>path.read_text()</code>."],learnHtml:"A traceback is for the person who wrote the program. The person who uses it needs one clear sentence. And the shell needs an exit code that is not 0, so that a script can notice that something went wrong.",answer:{cmds:["python3 show.py nowhere.txt","cat > show.py << 'EOF'","# Prints a file. Usage: python3 show.py FILE","import sys","from pathlib import Path","","path = Path(sys.argv[1])","if not path.exists():",'    sys.exit(f"no such file: {path}")','print(path.read_text(), end="")',"EOF","python3 show.py nowhere.txt"]},titleHtml:"<code>show.py</code> ends with a traceback when the file does not exist. Let it say <code>no such file: NAME</code> and end with an error code"},{id:"latin",title:"`logs/crew.txt` is an old file, and Python cannot read it as UTF-8. Read it at the prompt with the right encoding. Who works on crane 1?",type:"answer_submitted",prompt:"Name",accept:["Zoë Barker","Zoe Barker"],see:{t:"When the file is not text as you know it",id:"s-when-the-file-is-not-text-as-you-know-it"},near:[{k:"ans",v:"zo",html:"With the right encoding, you see the complete name. Try <code>encoding=&quot;latin-1&quot;</code>."},{k:"ans",v:"renée cole",html:"That is crane 2. Who is on crane 1?"}],hints:["Try <code>open(&quot;logs/crew.txt&quot;).read()</code> first and read the last line of the error.","Add an argument: <code>encoding=</code> with the name of the old Western European encoding.","<code>open(&quot;logs/crew.txt&quot;, encoding=&quot;latin-1&quot;).read()</code>. On crane 1 works <strong>Zoë Barker</strong> (you may type e for ë)."],learnHtml:"In 1998 nobody at the harbour had heard of UTF-8. The error names the byte that does not fit: <code>0xeb</code>. In the encoding latin-1 this byte is a letter. <code>open()</code> takes the encoding as a named argument.",answer:{v:"Zoë Barker"},titleHtml:"<code>logs/crew.txt</code> is an old file, and Python cannot read it as UTF-8. Read it at the prompt with the right encoding. Who works on crane 1?"},{id:"biggest",title:"Write `biggest.py FOLDER`: it prints the name and the size of the biggest file in this folder and all folders below",type:"simulated_state",condition:"passes(biggest)",see:{t:"Paths with pathlib",id:"s-paths-with-pathlib"},near:[{k:"if",cond:"failed(biggest, the archive) && pyLike(biggest.py, /\\.glob\\(|iterdir\\(/)",html:"The biggest file lies in a folder below. <code>rglob</code> looks there too."},{k:"if",cond:"pyLike(biggest.py, /print\\(top, /)",html:"Print only the name: <code>top.name</code>."},{k:"if",cond:"pyLike(biggest.py, /max\\(files\\)/)",html:"That is the last name in the alphabet. Tell <code>max</code> what to compare: <code>key=lambda p: p.stat().st_size</code>."}],hints:["Collect all files first: <code>Path(sys.argv[1]).rglob(&quot;*&quot;)</code>. This gives folders too, so ask for <code>is_file()</code>.","<code>max()</code> takes a <code>key</code>, like <code>sorted()</code>. The size is <code>p.stat().st_size</code>.","<code>top = max(files, key=lambda p: p.stat().st_size)</code>, then <code>print(top.name, top.stat().st_size)</code>."],learnHtml:"A full disk is a common reason why servers stop, and the first question is always: which file is it? <code>rglob()</code> walks through a folder and everything below. This is <code>find</code>, in one line of Python.",answer:{cmds:["cat > biggest.py << 'EOF'","import sys","from pathlib import Path","",'files = [p for p in Path(sys.argv[1]).rglob("*") if p.is_file()]',"top = max(files, key=lambda p: p.stat().st_size)","print(top.name, top.stat().st_size)","EOF","python3 biggest.py archive"]},titleHtml:"Write <code>biggest.py FOLDER</code>: it prints the name and the size of the biggest file in this folder and all folders below"},{id:"lower",title:"Write `lower.py FOLDER`: it renames all files that end in `.LOG` to `.log`, also in the folders below. Then run it on `archive`",type:"simulated_state",condition:"passes(lower) && exists(/home/learner/archive/2025/yard.log) && exists(/home/learner/archive/GATE.log) && gone(/home/learner/archive/crane.LOG)",see:{t:"Paths with pathlib",id:"s-paths-with-pathlib"},near:[{k:"if",cond:"passes(lower) && exists(/home/learner/archive/GATE.LOG)",html:"The tests pass. Now run it on the real folder: <code>python3 lower.py archive</code>."},{k:"if",cond:`pyLike(lower.py, /with_suffix\\(["']log["']\\)/)`,html:"The ending needs its point: <code>with_suffix(&quot;.log&quot;)</code>."},{k:"if",cond:"failed(lower) && pyLike(lower.py, /\\.glob\\(/)",html:"<code>glob</code> stays in the first folder. <code>rglob</code> goes into those below."}],hints:["<code>rglob(&quot;*.LOG&quot;)</code> finds the files, also below. Each one is a <code>Path</code>.","<code>path.with_suffix(&quot;.log&quot;)</code> gives you the new path. It does not rename anything yet.","In the loop: <code>path.rename(path.with_suffix(&quot;.log&quot;))</code>. Then run <code>python3 lower.py archive</code>."],learnHtml:"On Linux, <code>crane.LOG</code> and <code>crane.log</code> are two names, and a search for <code>*.log</code> misses the first one. So a rule for names is more than tidiness. Before you rename for real, let the program print what it would do.",answer:{cmds:["cat > lower.py << 'EOF'","import sys","from pathlib import Path","",'for path in Path(sys.argv[1]).rglob("*.LOG"):','    path.rename(path.with_suffix(".log"))',"EOF","python3 lower.py archive","ls -R archive"]},titleHtml:"Write <code>lower.py FOLDER</code>: it renames all files that end in <code>.LOG</code> to <code>.log</code>, also in the folders below. Then run it on <code>archive</code>"},{id:"steal",title:"`serve.py` should only give out files from the folder `public`. Get `private/salaries.txt` out of it",detail:"It is your own test program, so you may.",type:"simulated_state",condition:"said(/serve\\.py/, /Lily 3900/)",see:{t:"The way out of the folder",id:"s-the-way-out-of-the-folder"},near:[{k:"cmd",re:"serve\\.py private\\/",fl:"",html:"The program looks for <code>public/private/salaries.txt</code>. You have to leave <code>public</code> first: <code>../</code>."},{k:"cmd",re:"^cat .*salaries",fl:"",html:"You may read your own file, of course. Can a visitor make <code>serve.py</code> print it?"}],hints:["Two points mean &quot;one folder up&quot;, in Python too.","From <code>public</code>, one folder up is your home. From there it goes down into <code>private</code>.","<code>python3 serve.py ../private/salaries.txt</code>."],learnHtml:"Look at <code>serve.py</code> as an attacker would: a name comes from outside and is glued to a folder. What if the name is not only a name? This hole is called <strong>path traversal</strong>. Try it on this program, which is yours, and never on a website of somebody else.",answer:{cmds:["python3 serve.py menu.txt","python3 serve.py ../private/salaries.txt"]},titleHtml:"<code>serve.py</code> should only give out files from the folder <code>public</code>. Get <code>private/salaries.txt</code> out of it",detailHtml:"It is your own test program, so you may."},{id:"serve",title:"Close the hole in `serve.py`: files in `public` still work, everything else ends with an error code",type:"simulated_state",condition:"passes(serve)",see:{t:"The way out of the folder",id:"s-the-way-out-of-the-folder"},near:[{k:"if",cond:`pyLike(serve.py, /replace\\(["']\\.\\.\\/?["']/)`,html:"Removing the points is not enough: <code>....//</code> turns into <code>../</code>. Check where the path leads instead."},{k:"if",cond:"failed(serve, a neighbour with a similar name)",html:"<code>/home/learner/public2</code> begins with <code>/home/learner/public</code> too. Compare paths with <code>is_relative_to</code>, not text with <code>startswith</code>."},{k:"if",cond:"failed(serve, a detour that stays inside)",html:"<code>tides/../menu.txt</code> is harmless. Do not forbid the two points, check the result."},{k:"if",cond:"failed(serve, a complete path)",html:"A name that begins with <code>/</code> throws the folder away. Check the finished path."}],hints:["Make a <code>Path</code> of the folder, join the name with <code>/</code>, and call <code>resolve()</code> on the result.","<code>if not path.is_relative_to(public):</code> is the question. If the answer is no, leave with <code>sys.exit(&quot;not allowed&quot;)</code>.","<code>public = Path(&quot;/home/learner/public&quot;).resolve()</code>, <code>path = (public / sys.argv[1]).resolve()</code>, then the question, then print <code>path.read_text()</code>."],learnHtml:"Do not try to clean the name. Work out where the path really leads, and then ask one question: is this place inside of the folder? <code>resolve()</code> removes every <code>..</code> and follows links, and <code>is_relative_to()</code> answers.",answer:{cmds:["cat > serve.py << 'EOF'","# Gives visitors a file from the folder public. Usage: python3 serve.py NAME","import sys","from pathlib import Path","",'public = Path("/home/learner/public").resolve()',"path = (public / sys.argv[1]).resolve()","if not path.is_relative_to(public):",'    sys.exit("not allowed")','print(path.read_text(), end="")',"EOF","python3 serve.py menu.txt","python3 serve.py ../private/salaries.txt"]},titleHtml:"Close the hole in <code>serve.py</code>: files in <code>public</code> still work, everything else ends with an error code"}],flags:[],quiz:[{id:"q1",prompt:'You open a file that has content with `open("report.txt", "w")` and close it again. What is in it?',options:["Nothing","The old content","The old content twice"],correct:0,explanation:"Mode w empties the file at once, before you write anything. To add at the end, use mode a.",promptHtml:"You open a file that has content with <code>open(&quot;report.txt&quot;, &quot;w&quot;)</code> and close it again. What is in it?",optionsHtml:["Nothing","The old content","The old content twice"],explHtml:"Mode w empties the file at once, before you write anything. To add at the end, use mode a."},{id:"q2",prompt:"Why do we write `with open(...) as f:`?",options:["The file is read into memory at once, which is faster","The file is closed at the end, even after an error","Nobody else can open the file while your program runs"],correct:1,explanation:"What you write may stay in memory until the file is closed. `with` makes sure that it is closed.",promptHtml:"Why do we write <code>with open(...) as f:</code>?",optionsHtml:["The file is read into memory at once, which is faster","The file is closed at the end, even after an error","Nobody else can open the file while your program runs"],explHtml:"What you write may stay in memory until the file is closed. <code>with</code> makes sure that it is closed."},{id:"q3",prompt:"A log has 20 GB. How do you read it?",options:["f.read()","Path(...).read_text()","for line in f:","f.readlines()"],correct:2,explanation:"The loop holds one line at a time in memory. The other three load all 20 GB first.",promptHtml:"A log has 20 GB. How do you read it?",optionsHtml:["f.read()","Path(...).read_text()","for line in f:","f.readlines()"],explHtml:"The loop holds one line at a time in memory. The other three load all 20 GB first."},{id:"q4",prompt:"What is `sys.argv[0]` in `python3 head.py logs/auth.log`?",options:["5","head.py","python3","logs/auth.log"],correct:1,explanation:"Number 0 is the program itself. The first argument has the number 1. Everything in the list is text.",promptHtml:"What is <code>sys.argv[0]</code> in <code>python3 head.py logs/auth.log</code>?",optionsHtml:["5","head.py","python3","logs/auth.log"],explHtml:"Number 0 is the program itself. The first argument has the number 1. Everything in the list is text."},{id:"q5",prompt:"What stops path traversal reliably?",options:["Allowing only short names without any special characters","Working out the real path and asking if it is in the folder","Hiding the error message, so that nobody learns the path","Removing every `../` from the text before the file is opened"],correct:1,explanation:"`....//` becomes `../` when you remove `../` once. Do not repair the input, check the result.",promptHtml:"What stops path traversal reliably?",optionsHtml:["Allowing only short names without any special characters","Working out the real path and asking if it is in the folder","Hiding the error message, so that nobody learns the path","Removing every <code>../</code> from the text before the file is opened"],explHtml:"<code>....//</code> becomes <code>../</code> when you remove <code>../</code> once. Do not repair the input, check the result."}],groups:[{title:"Read",checks:["lines","again","head"]},{title:"Write",checks:["failed","journal","conf"]},{title:"When files are difficult",checks:["show","latin","biggest","lower"]},{title:"The way out of the folder",checks:["steal","serve"]}],walk:`<ol>
<li><code>len(open(&quot;logs/auth.log&quot;).readlines())</code> is 13</li>
<li>The second <code>read()</code> gives 0 characters</li>
<li><code>head.py</code>: <code>enumerate(f, start=1)</code>, stop after 5, <code>line.rstrip()</code></li>
<li><code>failed.py</code>: two files in one <code>with</code>, the second with mode <code>&quot;w&quot;</code></li>
<li><code>journal.py</code>: mode <code>&quot;a&quot;</code>, and <code>+ &quot;\\n&quot;</code></li>
<li><code>conf.py</code>: skip comments, <code>split(&quot;=&quot;, 1)</code>, strip both parts</li>
<li><code>show.py</code>: <code>if not path.exists(): sys.exit(...)</code></li>
<li><code>open(&quot;logs/crew.txt&quot;, encoding=&quot;latin-1&quot;).read()</code>: Zoë Barker</li>
<li><code>biggest.py</code>: <code>rglob(&quot;*&quot;)</code>, <code>is_file()</code>, and <code>max</code> with <code>st_size</code></li>
<li><code>lower.py</code>: <code>path.rename(path.with_suffix(&quot;.log&quot;))</code>, then run it on <code>archive</code></li>
<li><code>python3 serve.py ../private/salaries.txt</code></li>
<li><code>serve.py</code>: <code>resolve()</code> and <code>is_relative_to()</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to read a file, line by line or as a whole</li>
<li>How to write and to add, without losing what was there</li>
<li>How to walk through folders with <code>pathlib</code></li>
<li>How a program can be tricked into opening the wrong file, and how to prevent it</li>
</ul>
<h2 id="s-read-a-file">Read a file</h2>
<pre><code class="language-python">with open(&quot;ports.txt&quot;) as f:
    for line in f:
        print(line.rstrip())
</code></pre>
<ul>
<li><code>open()</code> gives you a <strong>file object</strong>. Without a second argument it opens for reading.</li>
<li><code>with</code> closes the file at the end of the block, even when an error happens in between.</li>
<li>The loop gives you one line after the other. That works for a file of 20 GB too, because only one line is in memory.</li>
<li>Each line still has its line end <code>\\n</code>. <code>rstrip()</code> removes it. Without that, <code>print</code> makes an empty line after each one.</li>
</ul>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>f.read()</code></td>
<td>Everything as one text</td>
</tr>
<tr>
<td><code>f.readlines()</code></td>
<td>A list of all lines, with their line ends</td>
</tr>
<tr>
<td><code>f.readline()</code></td>
<td>The next line</td>
</tr>
<tr>
<td><code>for number, line in enumerate(f, start=1):</code></td>
<td>Lines with their numbers</td>
</tr>
</tbody></table></div>
<p>A file object remembers how far it has read. After <code>read()</code> it stands at the end, and a second <code>read()</code> gives an empty text. Open the file again, or go back with <code>f.seek(0)</code>.</p>
<h2 id="s-arguments-from-the-command-line">Arguments from the command line</h2>
<p><code>python3 tool.py ports.txt 22</code> puts the words into a list: <code>sys.argv</code> is <code>[&quot;tool.py&quot;, &quot;ports.txt&quot;, &quot;22&quot;]</code>. So the first argument is <code>sys.argv[1]</code>. All of them are text. You need <code>import sys</code>. In the lab about command-line tools you will meet a comfortable way.</p>
<p><code>sys.exit(&quot;text&quot;)</code> ends the program, prints the text to the error output, and gives the shell the exit code 1. <code>sys.exit()</code> alone means: all is well, code 0.</p>
<h2 id="s-write-a-file">Write a file</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Mode</th>
<th>Does</th>
<th>If the file exists</th>
</tr>
</thead>
<tbody><tr>
<td><code>&quot;r&quot;</code></td>
<td>Reads. This is the default</td>
<td>Fine. If not: <code>FileNotFoundError</code></td>
</tr>
<tr>
<td><code>&quot;w&quot;</code></td>
<td>Writes a new file</td>
<td><strong>It is emptied at once</strong></td>
</tr>
<tr>
<td><code>&quot;a&quot;</code></td>
<td>Adds at the end</td>
<td>The old content stays</td>
</tr>
<tr>
<td><code>&quot;x&quot;</code></td>
<td>Writes a new file</td>
<td><code>FileExistsError</code></td>
</tr>
<tr>
<td><code>&quot;rb&quot;</code>, <code>&quot;wb&quot;</code></td>
<td>The same, with bytes and not text</td>
<td>For pictures, archives, malware samples</td>
</tr>
</tbody></table></div>
<pre><code class="language-python">with open(&quot;ports.txt&quot;) as source, open(&quot;web.txt&quot;, &quot;w&quot;) as result:
    for line in source:
        if line.startswith(&quot;80&quot;):
            result.write(line)
</code></pre>
<p><code>write()</code> takes text only and adds no line end. Write <code>result.write(name + &quot;\\n&quot;)</code>, or use <code>print(name, file=result)</code>.</p>
<h2 id="s-paths-with-pathlib">Paths with pathlib</h2>
<p>The module <strong>pathlib</strong> knows about paths, so that you do not have to glue text together.</p>
<pre><code class="language-python">from pathlib import Path

folder = Path(&quot;/var/log&quot;)
file = folder / &quot;nginx&quot; / &quot;access.log&quot;     # / joins paths
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You get, for <code>/var/log/nginx/access.log</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>file.name</code></td>
<td><code>access.log</code></td>
</tr>
<tr>
<td><code>file.stem</code></td>
<td><code>access</code></td>
</tr>
<tr>
<td><code>file.suffix</code></td>
<td><code>.log</code></td>
</tr>
<tr>
<td><code>file.parent</code></td>
<td><code>/var/log/nginx</code></td>
</tr>
<tr>
<td><code>file.exists()</code>, <code>file.is_file()</code>, <code>file.is_dir()</code></td>
<td>True or False</td>
</tr>
<tr>
<td><code>file.stat().st_size</code></td>
<td>The size in bytes</td>
</tr>
<tr>
<td><code>file.read_text()</code></td>
<td>The whole content, opened and closed for you</td>
</tr>
<tr>
<td><code>file.read_text().splitlines()</code></td>
<td>A list of the lines, without their line ends</td>
</tr>
<tr>
<td><code>file.write_text(&quot;...&quot;)</code></td>
<td>Writes a new file, like mode w</td>
</tr>
<tr>
<td><code>file.with_suffix(&quot;.old&quot;)</code></td>
<td>The same path with another ending</td>
</tr>
<tr>
<td><code>file.rename(new)</code></td>
<td>Renames it</td>
</tr>
<tr>
<td><code>file.unlink()</code></td>
<td>Deletes it</td>
</tr>
</tbody></table></div>
<p>Two methods look for files:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>Finds</th>
</tr>
</thead>
<tbody><tr>
<td><code>folder.glob(&quot;*.log&quot;)</code></td>
<td>All <code>.log</code> files directly in the folder</td>
</tr>
<tr>
<td><code>folder.rglob(&quot;*.log&quot;)</code></td>
<td>The same, and in all folders below</td>
</tr>
</tbody></table></div>
<p><code>rglob(&quot;*&quot;)</code> finds folders too, so ask <code>p.is_file()</code>. To pick one path from a list, <code>max()</code> and <code>min()</code> take a <code>key</code>, as <code>sorted()</code> does: <code>max(files, key=lambda p: len(p.name))</code> gives the path with the longest name. On Linux, <code>*.log</code> and <code>*.LOG</code> are different.</p>
<h2 id="s-settings-files">Settings files</h2>
<p>Many programs keep their settings as <code>key = value</code>, with comments after <code>#</code>. Read such a file line by line: strip it, skip empty lines and comments, and cut at the <strong>first</strong> equals sign with <code>line.split(&quot;=&quot;, 1)</code>. The 1 means &quot;cut once&quot;, so a value like <code>x=1</code> stays whole. For bigger settings there are ready modules: <code>configparser</code> for files with <code>[sections]</code>, <code>tomllib</code> for TOML.</p>
<h2 id="s-when-the-file-is-not-text-as-you-know-it">When the file is not text as you know it</h2>
<p>A file holds bytes. An <strong>encoding</strong> says which bytes stand for which letter. Today it is nearly always <strong>UTF-8</strong>. Old files from Windows or from machines may use <strong>latin-1</strong>, also called ISO 8859-1. Then you see:</p>
<pre><code>UnicodeDecodeError: &#39;utf-8&#39; codec can&#39;t decode byte 0xeb in position 11: invalid continuation byte
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>Use it when</th>
</tr>
</thead>
<tbody><tr>
<td><code>open(name, encoding=&quot;utf-8&quot;)</code></td>
<td>Always good: it says what you mean</td>
</tr>
<tr>
<td><code>open(name, encoding=&quot;latin-1&quot;)</code></td>
<td>An old Western European file. It never gives an error, but maybe wrong letters</td>
</tr>
<tr>
<td><code>open(name, errors=&quot;replace&quot;)</code></td>
<td>You do not care about odd letters: they become <code>\\ufffd</code>, shown as a question mark</td>
</tr>
</tbody></table></div>
<p>Log files contain what attackers send, and that is often not valid UTF-8. A log tool that dies there misses the attack. <code>errors=&quot;replace&quot;</code> is a good habit for logs.</p>
<h2 id="s-the-way-out-of-the-folder">The way out of the folder</h2>
<p>A program gets a file name from outside and glues it to a folder:</p>
<pre><code class="language-python">open(&quot;/srv/files/&quot; + name)
</code></pre>
<p><code>..</code> means &quot;one folder up&quot;. With the name <code>../../etc/passwd</code>, the program leaves its folder. This is <strong>path traversal</strong>, number CWE-22, and one of the oldest holes on the web. It is part of &quot;Broken Access Control&quot;, place 1 of the OWASP Top 10 of 2021.</p>
<p>Repairing the text does not help. If you remove <code>../</code>, then <code>....//</code> turns into <code>../</code>. The safe way has three steps:</p>
<pre><code class="language-python">base = Path(&quot;/srv/files&quot;).resolve()
wanted = (base / name).resolve()       # works out every .. and every link
if not wanted.is_relative_to(base):
    sys.exit(&quot;not allowed&quot;)
</code></pre>
<p>Do not compare with <code>startswith</code> on text: <code>/srv/files-secret</code> begins with <code>/srv/files</code> too. And do not forget that <code>base / &quot;/etc/passwd&quot;</code> is <code>/etc/passwd</code>: a complete path on the right side wins.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/tutorial/inputoutput.html#reading-and-writing-files" target="_blank" rel="noopener noreferrer">Reading and writing files, in the Python Tutorial</a></li>
<li><a href="https://docs.python.org/3.12/library/pathlib.html" target="_blank" rel="noopener noreferrer">pathlib: all methods</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/22.html" target="_blank" rel="noopener noreferrer">CWE-22: path traversal</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-traversal",title:"The worm that went one folder up",story:"In September 2001 the worm Nimda spread around the world within a day. One of its ways in: it asked web servers for paths with two points in a strange spelling. The servers checked the path first and translated it afterwards. So check the finished path, never the raw one.",clue:"Try the oldest target of all with `serve.py`: the list of accounts in `/etc`.",when:"tried(/serve\\.py\\s.*etc\\/passwd/)",link:["Nimda","https://en.wikipedia.org/wiki/Nimda"],clueHtml:"Try the oldest target of all with <code>serve.py</code>: the list of accounts in <code>/etc</code>."},{id:"py-dotfiles",title:"Hidden by accident",story:"Why are files hidden when their name begins with a point? In the early days of Unix, ls should leave out the entries . and .. from its list. The quick test asked only for the first character. Rob Pike, who was there, calls it a mistake that became a feature.",clue:"The older module `glob` hides such files too. Ask it for all files in your home.",when:"replLike(/\\bglob\\.i?glob\\(/) || tried(/import glob/)",link:["Hidden files","https://en.wikipedia.org/wiki/Hidden_file_and_hidden_directory"],clueHtml:"The older module <code>glob</code> hides such files too. Ask it for all files in your home."},{id:"py-polyglot",title:"A file that is two files",story:"The end of a file name is only a promise. The hacker journal PoC||GTFO comes as a PDF, and most issues are something else as well: a ZIP archive, a picture, a boot disk, a game for an old console. One issue even shows its own MD5 checksum on its cover.",clue:"Open any file for reading in bytes, with mode `rb`, and look at the beginning.",when:`replLike(/["']rb["']/) || tried(/python3 -c .*["']rb["']/)`,link:["Polyglot files","https://en.wikipedia.org/wiki/Polyglot_(computing)"],clueHtml:"Open any file for reading in bytes, with mode <code>rb</code>, and look at the beginning."}]},{schema_version:1,id:"07-errors-and-debugging",title:"Errors and debugging",summary:"Programs fail, and good programs fail well. Read long tracebacks, catch only what you expect, look inside a running program with the debugger, and never tell a visitor too much.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["python","traceback","exceptions","try","pdb","logging"],objectives:["Read a traceback with several functions","Catch exactly the errors that you expect","Raise errors of your own","Use the debugger and the logging module"],standards:{nist:["SP 800-181","SP 800-218"],cwe:["CWE-209","CWE-390"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,files:[{path:"/home/learner/cargo.txt",age:1,content:`HLXU-1001 12
HLXU-1002 8
HLXU-1003 12t
HLXU-1004 30
`},{path:"/home/learner/cargo.py",age:3,content:`# Adds up the weights of a cargo list. Usage: python3 cargo.py FILE
import sys


def parse_weight(text):
    return int(text)


def parse_line(line):
    number, weight = line.split()
    return parse_weight(weight)


def total(path):
    tons = 0
    with open(path) as f:
        for line in f:
            tons += parse_line(line)
    return tons


print("Total:", total(sys.argv[1]))
`},{path:"/home/learner/quiet.py",age:3,content:`# Says which address a server has
SERVERS = {"files01": "10.20.4.17", "web01": "10.20.4.20", "api": "10.20.4.25"}

name = input("Server: ")
try:
    print(name, "has the address", SERVER[name])
except:
    print("unknown server")
`},{path:"/home/learner/times.py",age:3,content:`# Average answer time of the web server, in milliseconds


def average(values):
    total = 0
    for i in range(1, len(values)):
        total = total + values[i]
    return total / len(values)


if __name__ == "__main__":
    print("Average:", average([120, 80, 95, 105]))
`},{path:"/home/learner/sync.py",age:3,content:`# Asks all servers whether they are awake. A training version: the times are made up
import hashlib
import logging

logging.basicConfig(level=logging.WARNING, format="%(levelname)s: %(message)s")

late = 0
for host in ["files01", "web01", "api", "backup01", "printer"]:
    ms = int(hashlib.md5(host.encode()).hexdigest()[:3], 16)
    logging.debug("%s answered after %d ms", host, ms)
    if ms > 3000:
        late += 1
if late:
    logging.warning("%d of 5 answered too late", late)
`},{path:"/home/learner/gate.py",age:3,content:`# Opens the ship database for a visitor. Usage: python3 gate.py HOST
import sys

PASSWORD = "Quay-Lantern-42"


def connect(host):
    # the database of this training lab is always switched off
    raise ConnectionError(f"{host}: login as ops with password {PASSWORD} failed")


try:
    connect(sys.argv[1])
except ConnectionError as error:
    print("Error:", error)
`},{path:"/home/learner/berths.py",age:3,content:`# Prints the free berths. It has never worked
berths = {1: "Northwind", 2: None, 3: "Petrel", 4: None}


def free(berths)
    found = []
    for number, ship in berths.items():
        if ship is None:
            found.append(numbr)
    return found


if __name__ == "__main__":
    print("Free berths: " + ", ".join(free(berths)))
`}],python:{open:"cargo.py",tests:{cargo:{file:"cargo.py",title:"Skips lines that it cannot read, and says so",solution:`# Adds up the weights of a cargo list. Usage: python3 cargo.py FILE
import sys


def parse_weight(text):
    return int(text)


def parse_line(line):
    number, weight = line.split()
    return parse_weight(weight)


def total(path):
    tons = 0
    with open(path) as f:
        for line in f:
            try:
                tons += parse_line(line)
            except ValueError:
                print("skipped:", line.strip())
    return tons


print("Total:", total(sys.argv[1]))
`,cases:[{name:"the list of today",args:["cargo.txt"],has:["/skipped: *HLXU-1003 12t/","/Total: *50\\b/"],code:0},{name:"a line with one word",args:["t.txt"],files:{"t.txt":`A-1 5
storm
A-2 6
`},has:["/skipped: *storm/","/Total: *11\\b/"],say:"A line without a weight is a ValueError too, but it happens in parse_line. Put the try around the call of parse_line."},{name:"a good list",args:["t.txt"],files:{"t.txt":`A-1 5
A-2 6
`},has:["/Total: *11\\b/"],not:["skipped"]},{name:"a list that is missing",args:["nothing.txt"],code:"fail",err:"/FileNotFoundError/",want:"a FileNotFoundError",say:"Skip only what you expect: ValueError. A missing file must not be hidden as if everything was well."}]},quiet:{file:"quiet.py",title:"Finds servers, and says unknown only when they are unknown",solution:`# Says which address a server has
SERVERS = {"files01": "10.20.4.17", "web01": "10.20.4.20", "api": "10.20.4.25"}

name = input("Server: ")
try:
    print(name, "has the address", SERVERS[name])
except KeyError:
    print("unknown server")
`,cases:[{name:"web01",stdin:`web01
`,has:["web01 has the address 10.20.4.20"],not:["unknown"]},{name:"a server that does not exist",stdin:`ghost7
`,has:["unknown server"],code:0}]},ask:{file:"ask.py",title:"Asks until it gets a port",solution:`while True:
    try:
        port = int(input("Port: "))
    except ValueError:
        print("not a number")
        continue
    if 1 <= port <= 65535:
        break
    print("not a port")
print("Using port", port)
`,cases:[{name:"right at once",stdin:`22
`,has:["/Using port *22\\b/"],not:["not a"]},{name:"a word first",stdin:`ssh
22
`,has:["not a number","/Using port *22\\b/"],code:0},{name:"numbers that are no ports",stdin:`0
70000
443
`,has:["not a port","/Using port *443\\b/"],code:0,say:"Ports go from 1 to 65535."}]},ports:{file:"ports.py",title:"parse_port(text) gives a port or raises a ValueError",solution:`def parse_port(text):
    port = int(text)
    if not 1 <= port <= 65535:
        raise ValueError(f"not a port: {port}")
    return port
`,cases:[{name:"good ports",calls:[["parse_port('22')","22"],["parse_port('65535')","65535"]]},{name:"numbers out of range",calls:[["parse_port('0')","ValueError"],["parse_port('70000')","ValueError"],["parse_port('-5')","ValueError"]],say:"The function must stop with a ValueError, not print something or return False."},{name:"words",calls:[["parse_port('ssh')","ValueError"]],say:"int() raises the ValueError for you. Do not catch it here."}]},times:{file:"times.py",title:"average(values) is the real average",solution:`# Average answer time of the web server, in milliseconds


def average(values):
    total = 0
    for value in values:
        total = total + value
    return total / len(values)


if __name__ == "__main__":
    print("Average:", average([120, 80, 95, 105]))
`,cases:[{name:"four values",calls:[["average([120, 80, 95, 105])","100.0"]]},{name:"other values",calls:[["average([10])","10.0"],["average([1, 2])","1.5"]],say:"Every value counts, the first one too."}]},gate:{file:"gate.py",title:"Tells the visitor little, and the log enough",solution:`# Opens the ship database for a visitor. Usage: python3 gate.py HOST
import logging
import sys

logging.basicConfig(filename="gate.log", level=logging.INFO)

PASSWORD = "Quay-Lantern-42"


def connect(host):
    # the database of this training lab is always switched off
    raise ConnectionError(f"{host}: login as ops failed")


try:
    connect(sys.argv[1])
except ConnectionError as error:
    logging.error("%s", error)
    sys.exit("The database is not available")
`,cases:[{name:"what the visitor sees",args:["db01"],not:["Quay","ops","db01"],code:"fail",noerr:!0,want:"no host, no account, no password in the output, and an exit code that is not 0"},{name:"the visitor gets a sentence",args:["db01"],err:"/not available/",want:"The database is not available"},{name:"what the log gets",args:["db02"],file:{path:"gate.log",has:["db02"],not:["Quay"]},want:"gate.log with the name of the host and without the password",say:"A password must not be in a log either. Many people and programs read logs."}]},berths:{file:"berths.py",title:"Prints the free berths",solution:`# Prints the free berths. It has never worked
berths = {1: "Northwind", 2: None, 3: "Petrel", 4: None}


def free(berths):
    found = []
    for number, ship in berths.items():
        if ship is None:
            found.append(number)
    return found


if __name__ == "__main__":
    print("Free berths: " + ", ".join(str(n) for n in free(berths)))
`,cases:[{name:"prints both",has:["/Free berths: 2, 4\\s*$/"],code:0}]}}}},checks:[{id:"where",title:"Run `python3 cargo.py cargo.txt`. In which function did the error happen?",type:"answer_submitted",prompt:"Function",accept:["parse_weight","parse_weight()"],see:{t:"Read a long traceback",id:"s-read-a-long-traceback"},near:[{k:"ans",v:"<module>",html:"That is where it all began, outside of every function. Go down to the last block."},{k:"ans",v:"total",html:"This function called another one, which called another one. Take the last block."},{k:"ans",v:"parse_line",html:"Nearly. There is one more block below."}],hints:["Run <code>python3 cargo.py cargo.txt</code>.","Look at the last line that begins with <code>File</code>. What stands behind <code>in</code>?","The last block says <code>in parse_weight</code>, so it is <strong>parse_weight</strong>."],learnHtml:"Three functions call each other here, so the traceback has a block for each. &quot;Most recent call last&quot; means that the last block is the place where it stopped. After <code>in</code> you read the name of the function.",answer:{v:"parse_weight"},titleHtml:"Run <code>python3 cargo.py cargo.txt</code>. In which function did the error happen?"},{id:"value",title:"Which text could not become a number? The last line tells you",type:"answer_submitted",prompt:"Text",accept:["12t","'12t'"],see:{t:"Read a long traceback",id:"s-read-a-long-traceback"},near:[{k:"ans",v:"HLXU-1003",html:"That is the container. Which text is not a number?"},{k:"ans",v:"12",html:"That would be a number. There is one more sign."}],hints:["It is in the last line, in quotes, after the colon.","<code>invalid literal for int()</code> means: this text is not a whole number.","The text is <strong>12t</strong>. With <code>grep 12t cargo.txt</code> you find its line."],learnHtml:"A good error message shows the value that caused it. So you do not have to look at a thousand lines of data: you know what to search for. Somebody has typed the unit, too.",answer:{v:"12t"},titleHtml:"Which text could not become a number? The last line tells you"},{id:"cargo",title:"One bad line should not stop the whole list. Let `cargo.py` print `skipped:` and the line, and go on with the rest",type:"simulated_state",condition:"passes(cargo)",see:{t:"Catch an error",id:"s-catch-an-error"},near:[{k:"if",cond:"failed(cargo, a line with one word) && !failed(cargo, the list of today)",html:"A line with one word fails in <code>parse_line</code>, not in <code>parse_weight</code>. Put the <code>try</code> around the call in <code>total()</code>."},{k:"if",cond:"failed(cargo, a list that is missing)",html:"Now it hides a missing file as well. Name the exception: <code>except ValueError:</code>, and keep the <code>try</code> inside the loop."},{k:"if",cond:"pyLike(cargo.py, /except[^\\n]*:\\s*\\n\\s+pass/)",html:"The total is right, but nobody learns that something was left out. Print <code>skipped:</code> and the line."}],hints:["Which line can fail? In <code>total()</code>, it is the one that calls <code>parse_line</code>.","Put <code>try:</code> above it and <code>except ValueError:</code> below, at the same depth.","In the loop: <code>try:</code>, then <code>tons += parse_line(line)</code>, then <code>except ValueError:</code>, then <code>print(&quot;skipped:&quot;, line.strip())</code>."],learnHtml:"Lists that people type always have some bad lines. Skipping them is right here, but not in silence: a report that leaves something out must say so. Catch only the ValueError, so that a missing file is still an error.",answer:{cmds:["python3 cargo.py cargo.txt","cat > cargo.py << 'EOF'","# Adds up the weights of a cargo list. Usage: python3 cargo.py FILE","import sys","","","def parse_weight(text):","    return int(text)","","","def parse_line(line):","    number, weight = line.split()","    return parse_weight(weight)","","","def total(path):","    tons = 0","    with open(path) as f:","        for line in f:","            try:","                tons += parse_line(line)","            except ValueError:",'                print("skipped:", line.strip())',"    return tons","","",'print("Total:", total(sys.argv[1]))',"EOF","python3 cargo.py cargo.txt"]},titleHtml:"One bad line should not stop the whole list. Let <code>cargo.py</code> print <code>skipped:</code> and the line, and go on with the rest"},{id:"hidden",title:"`quiet.py` says `unknown server` for every name, `web01` too. Which error does it hide?",detail:"Change the program so that you can see it.",type:"answer_submitted",prompt:"Kind of error",accept:["NameError"],see:{t:"Catch an error",id:"s-catch-an-error"},near:[{k:"ans",v:"KeyError",html:"That is what the author expected. Change the line to <code>except KeyError:</code> and run it with web01."},{k:"ans",v:"TypeError",html:"No guessing. Change <code>except:</code> to <code>except KeyError:</code> and run it with web01."}],hints:["Run it with <code>web01</code>. The server is in the list, so something else goes wrong.","Name the error that you expect: <code>except KeyError:</code>. Everything else is shown then.","Now you see <code>NameError: name &#39;SERVER&#39; is not defined</code>. It hides a <strong>NameError</strong>."],learnHtml:"<code>except:</code> without a name catches everything and tells the same story each time. The program looks healthy and is not. A security tool with such a line reports &quot;no findings&quot; for years. To see the truth, let the error through.",answer:{v:"NameError"},titleHtml:"<code>quiet.py</code> says <code>unknown server</code> for every name, <code>web01</code> too. Which error does it hide?",detailHtml:"Change the program so that you can see it."},{id:"quiet",title:"Repair `quiet.py`. It should catch only the error of a server that is not in the list",type:"simulated_state",condition:"passes(quiet) && !pyLike(quiet.py, /except\\s*:/) && !pyLike(quiet.py, /except (Base)?Exception/)",see:{t:"Catch an error",id:"s-catch-an-error"},near:[{k:"if",cond:"passes(quiet) && pyLike(quiet.py, /except\\s*:/)",html:"It works, but <code>except:</code> still hides everything. Name the error: <code>except KeyError:</code>."},{k:"if",cond:"passes(quiet) && pyLike(quiet.py, /except Exception/)",html:"<code>Exception</code> is nearly as wide as a naked <code>except:</code>. Name the one that you expect: <code>KeyError</code>."},{k:"if",cond:"failed(quiet, a server that does not exist)",html:"An unknown name must not end in a traceback. Catch <code>KeyError</code>."}],hints:["Compare the name in line 2 with the name in line 6.","The error for a missing key in a dictionary is <code>KeyError</code>.","<code>SERVERS[name]</code> in line 6, and <code>except KeyError:</code> in line 7."],learnHtml:"Two repairs. The name was a typing mistake, and Python itself suggests the right one. And the <code>except</code> should name what it is made for, or the next typing mistake will hide in the same way.",answer:{cmds:["sed -i 's/SERVER\\[/SERVERS[/; s/except:/except KeyError:/' quiet.py","echo web01 | python3 quiet.py"]},titleHtml:"Repair <code>quiet.py</code>. It should catch only the error of a server that is not in the list"},{id:"ask",title:"Write `ask.py`: it asks `Port: ` until it gets a port from 1 to 65535, then prints `Using port` and the number",detail:"For words it says `not a number`, for other numbers `not a port`.",type:"simulated_state",condition:"passes(ask)",see:{t:"Catch an error",id:"s-catch-an-error"},near:[{k:"if",cond:"failed(ask, a word first) && pyerrLike(/invalid literal/)",html:"The word still ends your program. The <code>int(...)</code> must be inside the <code>try</code>."},{k:"if",cond:"pyLike(ask.py, /isdigit/) && failed(ask)",html:"With <code>isdigit()</code> you miss <code>-5</code> and <code> 22</code>. Let <code>int()</code> decide, and catch the <code>ValueError</code>."},{k:"if",cond:"failed(ask, numbers that are no ports) && !failed(ask, a word first)",html:"0 and 70000 are numbers, but not ports. Check <code>1 &lt;= port &lt;= 65535</code>."}],hints:["An endless loop, with <code>break</code> when the port is good. You know this from the password check.","<code>port = int(input(&quot;Port: &quot;))</code> stands in the <code>try</code>. In <code>except ValueError:</code> print the message and <code>continue</code>.","After the <code>try</code>: <code>if 1 &lt;= port &lt;= 65535: break</code>, in two lines, and below it <code>print(&quot;not a port&quot;)</code>. After the loop, print <code>Using port</code> and the number."],learnHtml:"People type words where a number should be. Do not check every letter yourself: try <code>int()</code>, and catch the ValueError. Python programmers have a saying for this: it is easier to ask for forgiveness than for permission.",answer:{cmds:["cat > ask.py << 'EOF'","while True:","    try:",'        port = int(input("Port: "))',"    except ValueError:",'        print("not a number")',"        continue","    if 1 <= port <= 65535:","        break",'    print("not a port")','print("Using port", port)',"EOF","printf 'ssh\\n70000\\n22\\n' | python3 ask.py"]},titleHtml:"Write <code>ask.py</code>: it asks <code>Port: </code> until it gets a port from 1 to 65535, then prints <code>Using port</code> and the number",detailHtml:"For words it says <code>not a number</code>, for other numbers <code>not a port</code>."},{id:"ports",title:"Write `ports.py` with `parse_port(text)`: it returns the port as a number, or raises a `ValueError` when it is not between 1 and 65535",type:"simulated_state",condition:"passes(ports)",see:{t:"Raise an error",id:"s-raise-an-error"},near:[{k:"if",cond:"pyLike(ports.py, /return ValueError/)",html:"That gives the exception back like a normal value. Use <code>raise</code>."},{k:"if",cond:"pyLike(ports.py, /print\\(/) && failed(ports)",html:"Do not print. The caller must notice: <code>raise ValueError(...)</code>."},{k:"if",cond:"failed(ports, words)",html:"For a word, the ValueError of <code>int()</code> should come through. Do not catch it in this function."}],hints:["<code>int(text)</code> raises a ValueError for words already. You only have to add the check of the range.","The word is <code>raise</code>, followed by the exception with a message in brackets.","<code>if not 1 &lt;= port &lt;= 65535:</code> and below it <code>raise ValueError(f&quot;not a port: {port}&quot;)</code>. At the end <code>return port</code>."],learnHtml:"Now you are on the other side: your function finds out that something is wrong and has to tell the caller. It does not print, because it does not know who calls it. It raises an exception and lets the caller decide.",answer:{cmds:["cat > ports.py << 'EOF'","def parse_port(text):","    port = int(text)","    if not 1 <= port <= 65535:",'        raise ValueError(f"not a port: {port}")',"    return port","EOF","python3 ports.py"]},titleHtml:"Write <code>ports.py</code> with <code>parse_port(text)</code>: it returns the port as a number, or raises a <code>ValueError</code> when it is not between 1 and 65535"},{id:"debug",title:"`times.py` gives no error, but the result is wrong. Stop it in line 8 with the debugger. What is the value of `total` there?",type:"answer_submitted",prompt:"total",accept:["280"],see:{t:"Look inside with the debugger",id:"s-look-inside-with-the-debugger"},near:[{k:"ans",v:"400",html:"That would be right. But what does the program have? Look with <code>p total</code>."},{k:"ans",v:"70",html:"That is the result, 70.0. What is <code>total</code> before the division?"},{k:"ans",v:"0",html:"You looked too early. Set a breakpoint in line 8 and continue with <code>c</code>."}],hints:["In the editor: open <code>times.py</code>, click left of the 8, and start the debugger with F5. In the terminal: <code>python3 -m pdb times.py</code>.","In the terminal, type <code>b 8</code> for a breakpoint, then <code>c</code> to run until there, then <code>p total</code>.","At line 8, <code>total</code> is <strong>280</strong>. The right sum would be 400. Leave with <code>q</code>."],learnHtml:"The worst mistakes give no message. The average of 120, 80, 95 and 105 is 100, and the program says 70. A <strong>debugger</strong> stops the program where you want and shows you what it knows at this moment.",answer:{v:"280"},titleHtml:"<code>times.py</code> gives no error, but the result is wrong. Stop it in line 8 with the debugger. What is the value of <code>total</code> there?"},{id:"times",title:"Now you know which number is missing. Repair `average()` in `times.py`",type:"simulated_state",condition:"passes(times)",see:{t:"Look inside with the debugger",id:"s-look-inside-with-the-debugger"},near:[{k:"if",cond:"pyLike(times.py, /len\\(values\\) - 1/)",html:"Now two mistakes hide each other, and only for some data. The division is right. Repair the loop."}],hints:["With which index does the loop begin?","You do not need an index at all. Go through the values themselves.","<code>for value in values:</code> and <code>total = total + value</code>. Or shorter, without a loop: <code>return sum(values) / len(values)</code>."],learnHtml:"400 minus 280 is 120: the first value is missing. Now you do not have to guess any more. A list begins with number 0, and this loop does not. Loops with an index are a nest for such mistakes.",answer:{cmds:["cat > times.py << 'EOF'","# Average answer time of the web server, in milliseconds","","","def average(values):","    total = 0","    for value in values:","        total = total + value","    return total / len(values)","","",'if __name__ == "__main__":','    print("Average:", average([120, 80, 95, 105]))',"EOF","python3 times.py"]},titleHtml:"Now you know which number is missing. Repair <code>average()</code> in <code>times.py</code>"},{id:"logs",title:"`sync.py` says that a server answered too late. Switch on its debug messages. Which server was it?",type:"answer_submitted",prompt:"Server",accept:["files01"],see:{t:"Write a log",id:"s-write-a-log"},near:[{k:"ans",v:"all",html:"Only one line has a number above 3000. Change the level in line 5 to see the times."}],hints:["Run it, then look at line 5. Which messages does it let through?","Change the level to <code>logging.DEBUG</code> and run it again.","With <code>level=logging.DEBUG</code>, one line shows more than 3000 ms: <strong>files01</strong>."],learnHtml:"The author left good messages in the program, but nobody sees them: the level is set to WARNING, and they are DEBUG. You do not need new <code>print</code> lines, only one word in the line with <code>basicConfig</code>.",answer:{v:"files01"},titleHtml:"<code>sync.py</code> says that a server answered too late. Switch on its debug messages. Which server was it?"},{id:"gate",title:"Run `python3 gate.py db01`. A visitor learns far too much. Show him only `The database is not available`, and write the details into `gate.log`",detail:"The name of the host belongs into the log, the password does not. End with an error code.",type:"simulated_state",condition:"passes(gate)",see:{t:"What an error tells an attacker",id:"s-what-an-error-tells-an-attacker"},near:[{k:"if",cond:"failed(gate, what the log gets) && !failed(gate, what the visitor sees)",html:"Look into <code>gate.log</code>. It needs the name of the host, and it must not have the password."},{k:"if",cond:`failed(gate, what the visitor sees) && pyLike(gate.py, /print\\(["']The database/)`,html:"The sentence is right, but the program ends with code 0. Use <code>sys.exit(&quot;The database is not available&quot;)</code>."},{k:"if",cond:"failed(gate, the visitor gets a sentence)",html:"The visitor needs one sentence: <code>The database is not available</code>."}],hints:["Three changes: the text of the exception, a log file, and what the visitor sees.","<code>logging.basicConfig(filename=&quot;gate.log&quot;)</code> sends messages to a file. <code>logging.error(&quot;%s&quot;, error)</code> writes one.","Take the password out of the text in <code>connect()</code>. In <code>except</code>: <code>logging.error(&quot;%s&quot;, error)</code>, then <code>sys.exit(&quot;The database is not available&quot;)</code>. Do not forget <code>import logging</code>."],learnHtml:"One line of output gives away a host, an account and a password. Visitors need one sentence. You need the details, in a file that only you can read. And the password belongs in neither of them.",answer:{cmds:["python3 gate.py db01","cat > gate.py << 'EOF'","# Opens the ship database for a visitor. Usage: python3 gate.py HOST","import logging","import sys","",'logging.basicConfig(filename="gate.log", level=logging.INFO)',"",'PASSWORD = "Quay-Lantern-42"',"","","def connect(host):","    # the database of this training lab is always switched off",'    raise ConnectionError(f"{host}: login as ops failed")',"","","try:","    connect(sys.argv[1])","except ConnectionError as error:",'    logging.error("%s", error)','    sys.exit("The database is not available")',"EOF","python3 gate.py db01","cat gate.log"]},titleHtml:"Run <code>python3 gate.py db01</code>. A visitor learns far too much. Show him only <code>The database is not available</code>, and write the details into <code>gate.log</code>",detailHtml:"The name of the host belongs into the log, the password does not. End with an error code."},{id:"berths",title:"`berths.py` has never worked. Find all three mistakes, one after the other",type:"simulated_state",condition:"passes(berths)",see:{t:"Find a bug, step by step",id:"s-find-a-bug-step-by-step"},near:[{k:"if",cond:"pyerrLike(/expected str instance, int found/) && failed(berths)",html:"One left. <code>join</code> wants texts: <code>&quot;, &quot;.join(str(n) for n in free(berths))</code>."},{k:"if",cond:"pyerrLike(/'numbr' is not defined/) && failed(berths)",html:"The first one is repaired. Now read the suggestion of Python about <code>numbr</code>."}],hints:["<code>python3 berths.py</code>. What does Python expect at the end of line 5?","After the colon there is a typing mistake in line 9. After that, <code>join</code> complains: it glues texts only, and berths are numbers.","Line 5 ends with <code>:</code>, line 9 has <code>number</code>, and the last line needs <code>&quot;, &quot;.join(str(n) for n in free(berths))</code>."],learnHtml:"Three mistakes, and Python shows only one at a time: first what it cannot read, then what it does not know, then what does not fit together. Repair one, run it again, read the next message. The editor marks the first one while you look.",answer:{cmds:["python3 berths.py","sed -i 's/free(berths)$/free(berths):/; s/numbr/number/' berths.py","python3 berths.py","sed -i 's/join(free(berths))/join(str(n) for n in free(berths))/' berths.py","python3 berths.py"]},titleHtml:"<code>berths.py</code> has never worked. Find all three mistakes, one after the other"}],flags:[],quiz:[{id:"q1",prompt:"A traceback has four blocks with `File ... line ...`. Which one is closest to the mistake?",options:["The first","The last","The longest"],correct:1,explanation:"Python lists the calls from the outside to the inside. The last block is where it stopped. The reason can still be further up.",promptHtml:"A traceback has four blocks with <code>File ... line ...</code>. Which one is closest to the mistake?",optionsHtml:["The first","The last","The longest"],explHtml:"Python lists the calls from the outside to the inside. The last block is where it stopped. The reason can still be further up."},{id:"q2",prompt:"What is wrong with `except:` without a name?",options:["It is a syntax error in Python 3, so the program does not start","It catches only the first error and lets all later ones through","It is slow, because Python has to compare all kinds of errors","It hides every error, your typing mistakes and Ctrl+C too"],correct:3,explanation:"Catch what you expect and can handle, for example `except ValueError:`. Let everything else be seen.",promptHtml:"What is wrong with <code>except:</code> without a name?",optionsHtml:["It is a syntax error in Python 3, so the program does not start","It catches only the first error and lets all later ones through","It is slow, because Python has to compare all kinds of errors","It hides every error, your typing mistakes and Ctrl+C too"],explHtml:"Catch what you expect and can handle, for example <code>except ValueError:</code>. Let everything else be seen."},{id:"q3",prompt:"When does the block `finally:` run?",options:["Only when an error was caught","Only when there was no error at all","Always, with or without an error"],correct:2,explanation:"It is for tidying up. `else:` is the block that runs only when there was no error.",promptHtml:"When does the block <code>finally:</code> run?",optionsHtml:["Only when an error was caught","Only when there was no error at all","Always, with or without an error"],explHtml:"It is for tidying up. <code>else:</code> is the block that runs only when there was no error."},{id:"q4",prompt:"In the debugger, what is the difference between `n` and `s`?",options:["`n` goes one line forward, `s` goes back to the line before","`n` runs a whole line, `s` steps into the function it calls","`n` goes to the next breakpoint, `s` stops the program at once"],correct:1,explanation:"Use `n` for functions that you trust, and `s` when you want to see what happens inside.",promptHtml:"In the debugger, what is the difference between <code>n</code> and <code>s</code>?",optionsHtml:["<code>n</code> goes one line forward, <code>s</code> goes back to the line before","<code>n</code> runs a whole line, <code>s</code> steps into the function it calls","<code>n</code> goes to the next breakpoint, <code>s</code> stops the program at once"],explHtml:"Use <code>n</code> for functions that you trust, and <code>s</code> when you want to see what happens inside."},{id:"q5",prompt:"Why should a website not show its tracebacks to visitors?",options:["They cost the server time","They are hard to read and make a bad impression on customers","They show an attacker file names, versions and accounts"],correct:2,explanation:"This is CWE-209. Write details to a log that only you can read, and show a short sentence.",promptHtml:"Why should a website not show its tracebacks to visitors?",optionsHtml:["They cost the server time","They are hard to read and make a bad impression on customers","They show an attacker file names, versions and accounts"],explHtml:"This is CWE-209. Write details to a log that only you can read, and show a short sentence."}],groups:[{title:"Read the message",checks:["where","value","cargo"]},{title:"Catch the right thing",checks:["hidden","quiet","ask","ports"]},{title:"Look inside",checks:["debug","times","logs","gate","berths"]}],walk:`<ol>
<li>The last block of the traceback says <code>in parse_weight</code></li>
<li>The last line shows <code>&#39;12t&#39;</code></li>
<li><code>cargo.py</code>: <code>try</code> around <code>tons += parse_line(line)</code>, and <code>except ValueError:</code></li>
<li>Write <code>except KeyError:</code> in <code>quiet.py</code>, and you see the NameError</li>
<li><code>SERVER</code> must be <code>SERVERS</code></li>
<li><code>ask.py</code>: <code>while True</code>, <code>try</code>, <code>except ValueError</code>, <code>continue</code>, <code>break</code></li>
<li><code>ports.py</code>: <code>raise ValueError(...)</code></li>
<li><code>python3 -m pdb times.py</code>, <code>b 8</code>, <code>c</code>, <code>p total</code>: 280</li>
<li><code>for value in values:</code></li>
<li><code>level=logging.DEBUG</code> in <code>sync.py</code>: files01</li>
<li><code>gate.py</code>: details without the password into the log, <code>sys.exit(&quot;The database is not available&quot;)</code></li>
<li><code>berths.py</code>: a colon, <code>number</code>, and <code>str(n)</code> in the join</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to read a traceback that goes through several functions</li>
<li>How to catch an error, and when you should not</li>
<li>How to stop a program in the middle and look around</li>
<li>What to tell a visitor, and what to tell the log</li>
</ul>
<h2 id="s-read-a-long-traceback">Read a long traceback</h2>
<pre><code>Traceback (most recent call last):
  File &quot;/home/learner/ship.py&quot;, line 12, in &lt;module&gt;
    print(load(&quot;tide.txt&quot;))
          ^^^^^^^^^^^^^^^^
  File &quot;/home/learner/ship.py&quot;, line 8, in load
    return parse(line)
           ^^^^^^^^^^^
  File &quot;/home/learner/ship.py&quot;, line 3, in parse
    return float(text)
           ^^^^^^^^^^^
ValueError: could not convert string to float: &#39;high&#39;
</code></pre>
<p>Read it from the bottom:</p>
<ol>
<li><strong>What</strong>: <code>ValueError</code>, with the text that caused it.</li>
<li><strong>Where</strong>: the last block. Line 3, in the function <code>parse</code>.</li>
<li><strong>How did it get there</strong>: <code>&lt;module&gt;</code> called <code>load</code>, and <code>load</code> called <code>parse</code>. &quot;Most recent call last&quot; says so in the first line.</li>
</ol>
<p><code>&lt;module&gt;</code> is the part of the file outside of all functions. The place where Python stops is not always the place of the mistake. Here <code>parse</code> is fine. The data was not.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Typical reason</th>
</tr>
</thead>
<tbody><tr>
<td><code>ValueError</code></td>
<td>The right type with a wrong content: <code>int(&quot;ssh&quot;)</code></td>
</tr>
<tr>
<td><code>TypeError</code></td>
<td>The wrong type: <code>&quot;port&quot; + 22</code></td>
</tr>
<tr>
<td><code>NameError</code></td>
<td>A name that does not exist, mostly a typing mistake</td>
</tr>
<tr>
<td><code>KeyError</code>, <code>IndexError</code></td>
<td>Not in the dictionary, not in the list</td>
</tr>
<tr>
<td><code>AttributeError</code></td>
<td>This value has no such method: <code>None.strip()</code></td>
</tr>
<tr>
<td><code>FileNotFoundError</code>, <code>PermissionError</code></td>
<td>A file is missing, or closed to you</td>
</tr>
<tr>
<td><code>ConnectionRefusedError</code>, <code>TimeoutError</code></td>
<td>The network. You will see them soon</td>
</tr>
</tbody></table></div>
<h2 id="s-catch-an-error">Catch an error</h2>
<p>An error in Python is called an <strong>exception</strong>. You can catch it:</p>
<pre><code class="language-python">try:
    age = float(text)
except ValueError:
    print(&quot;not a number:&quot;, text)
else:
    print(&quot;fine&quot;)          # only when there was no exception
finally:
    print(&quot;always&quot;)        # with or without one
</code></pre>
<p><code>except ValueError as error:</code> stores the exception, and <code>print(error)</code> shows its message. For two kinds, write <code>except (KeyError, IndexError):</code>.</p>
<p>Three rules keep you out of trouble:</p>
<ul>
<li><strong>Name the exception.</strong> <code>except:</code> alone catches everything: your typing mistakes, and even Ctrl+C. The program then tells lies about what went wrong.</li>
<li><strong>Keep the <code>try</code> short.</strong> Only the line that can fail belongs into it.</li>
<li><strong>Do something useful.</strong> Skip and report, ask again, use another value. If you cannot do anything useful, do not catch it.</li>
</ul>
<p><code>except ...: pass</code> means &quot;I do not want to know&quot;. In security tools that is dangerous: a log checker that swallows its errors reports a quiet night, every night.</p>
<h2 id="s-raise-an-error">Raise an error</h2>
<p>A function that cannot do its work should say so loudly:</p>
<pre><code class="language-python">def depth(text):
    metres = float(text)
    if metres &lt; 0:
        raise ValueError(f&quot;depth cannot be negative: {metres}&quot;)
    return metres
</code></pre>
<p><code>raise</code> ends the function at once and hands the exception to the caller, who can catch it or not. That is better than <code>return None</code> or <code>return -1</code>, because nobody can overlook it.</p>
<p><code>assert total &gt;= 0, &quot;text&quot;</code> is a note to yourself: &quot;this can never happen&quot;. Do not use <code>assert</code> to check input or permissions. With <code>python3 -O</code> all these lines are skipped.</p>
<h2 id="s-look-inside-with-the-debugger">Look inside with the debugger</h2>
<p>Some mistakes give no error, only a wrong result. You can add <code>print(f&quot;{total=}&quot;)</code> lines. Or you use a <strong>debugger</strong>, stop the program and look at everything.</p>
<p>In the <strong>Code Editor</strong>, click left of a line number. A red point appears: a <strong>breakpoint</strong>. Start with the button next to Run that has the small bug, or with F5. The program stops there, and the panel at the side shows all variables.</p>
<p>In the terminal it is <code>python3 -m pdb times.py</code>. It stops at the first line and shows <code>(Pdb)</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>b 8</code></td>
<td>Breakpoint in line 8</td>
</tr>
<tr>
<td><code>c</code></td>
<td>Continue to the next breakpoint</td>
</tr>
<tr>
<td><code>n</code></td>
<td>Next line. Functions run as a whole</td>
</tr>
<tr>
<td><code>s</code></td>
<td>Step into the function</td>
</tr>
<tr>
<td><code>p total</code></td>
<td>Print this value</td>
</tr>
<tr>
<td><code>l</code></td>
<td>List the source around this place</td>
</tr>
<tr>
<td><code>w</code></td>
<td>Where am I? Shows the calls</td>
</tr>
<tr>
<td><code>q</code></td>
<td>Quit</td>
</tr>
</tbody></table></div>
<p>You can also write <code>breakpoint()</code> into your program: it stops there. Remove the line afterwards.</p>
<h2 id="s-write-a-log">Write a log</h2>
<p><code>print()</code> is for the result. For messages about the work, use the module <strong>logging</strong>:</p>
<pre><code class="language-python">import logging
logging.basicConfig(level=logging.INFO, format=&quot;%(asctime)s %(levelname)s %(message)s&quot;)

logging.debug(&quot;tide table has %d lines&quot;, 48)      # not shown at level INFO
logging.info(&quot;start&quot;)
logging.warning(&quot;no wind data&quot;)
logging.error(&quot;cannot reach the buoy&quot;)
</code></pre>
<p>Every message has a <strong>level</strong>: DEBUG, INFO, WARNING, ERROR, CRITICAL. <code>basicConfig(level=...)</code> decides from which level on messages are shown. The default is WARNING. So you can leave debug messages in the program and switch them on when you need them. With <code>filename=&quot;ship.log&quot;</code> the messages go into a file.</p>
<h2 id="s-what-an-error-tells-an-attacker">What an error tells an attacker</h2>
<p>Error messages are for you, and attackers read them too. A page that shows a traceback gives away folders, versions, account names and sometimes a password. This weakness is CWE-209.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Who</th>
<th>Gets</th>
</tr>
</thead>
<tbody><tr>
<td>The visitor</td>
<td>One sentence: what does not work, and perhaps what to do</td>
</tr>
<tr>
<td>The log</td>
<td>What, when, where: host, account, kind of error</td>
</tr>
<tr>
<td>Nobody</td>
<td>Passwords, tokens, complete card numbers</td>
</tr>
</tbody></table></div>
<p>A login page has the same rule. &quot;Wrong user name or password&quot; is right. &quot;This user does not exist&quot; helps somebody who collects accounts.</p>
<h2 id="s-find-a-bug-step-by-step">Find a bug, step by step</h2>
<ol>
<li><strong>Make it happen again.</strong> Find the smallest input that shows it.</li>
<li><strong>Read</strong> the message, all of it, from the bottom.</li>
<li><strong>Guess</strong> one reason, and check it: with the debugger, <code>print</code>, or at the prompt.</li>
<li><strong>Change one thing</strong> and run it again.</li>
<li><strong>Keep the input</strong> that broke it. In a later lab it becomes a test.</li>
</ol>
<p>A <code>SyntaxError</code> comes before everything else, because Python cannot even start. So a program with three mistakes shows them one by one.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/tutorial/errors.html" target="_blank" rel="noopener noreferrer">Errors and exceptions, in the Python Tutorial</a></li>
<li><a href="https://docs.python.org/3.12/library/pdb.html" target="_blank" rel="noopener noreferrer">pdb, the debugger</a></li>
<li><a href="https://docs.python.org/3.12/howto/logging.html" target="_blank" rel="noopener noreferrer">Logging: a short introduction</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/209.html" target="_blank" rel="noopener noreferrer">CWE-209: error messages with sensitive information</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-duck",title:"Explain it to the duck",story:"A book for programmers tells of a man who carried a rubber duck and explained his code to it, line by line. Somewhere in the middle he noticed the mistake himself. It works, because you have to say what the code does, not what you meant. Many offices have such a duck today.",clue:"Say something to the duck, at the prompt or in the terminal.",when:"replLike(/\\bduck\\b/i) || tried(/\\bduck\\b/i)",link:["Rubber duck debugging","https://en.wikipedia.org/wiki/Rubber_duck_debugging"],clueHtml:"Say something to the duck, at the prompt or in the terminal."},{id:"py-mars",title:"Lost in the wrong unit",story:"In September 1999 a spacecraft for more than 100 million dollars came too close to Mars and was lost. One program gave numbers in pound-force seconds, the other one expected newton seconds. No error message, no crash of the software: only numbers that were 4.45 times too small.",clue:"Turn one pound-force into newtons: multiply by 4.448.",when:"replLike(/4\\.44\\d*/) || tried(/4\\.44\\d*/)",link:["Mars Climate Orbiter","https://en.wikipedia.org/wiki/Mars_Climate_Orbiter"],clueHtml:"Turn one pound-force into newtons: multiply by 4.448."},{id:"py-heisenbug",title:"The bug that hides when you look",story:"Some mistakes disappear as soon as you add a print or start the debugger, because looking changes the timing. Programmers call them heisenbugs, after the physicist Werner Heisenberg. The solid kind that waits for you every time is called a bohrbug.",clue:"Claim something that is wrong with `assert`, and Python will protest.",when:"replErrLike(/AssertionError/) || pyerrLike(/AssertionError/) || tried(/python3 (-O )?-c .*\\bassert\\b/)",link:["Heisenbug","https://en.wikipedia.org/wiki/Heisenbug"],clueHtml:"Claim something that is wrong with <code>assert</code>, and Python will protest."}]},{schema_version:1,id:"08-modules-and-environments",title:"Modules and environments",summary:"Do not write what others have written well. Use the standard library, split your own code into modules, and install packages from the internet without breaking your system or trusting a stranger.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["python","import","pip","venv","packages","supply chain","random","secrets"],objectives:["Find and use modules of the standard library","Make a package of your own","Work in a virtual environment","Install packages with fixed versions and check their names"],standards:{mitre_attack:["T1195.001"],nist:["SP 800-218"],cwe:["CWE-338","CWE-1357"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,files:[{path:"/home/learner/pin.py",age:700,content:`# Makes a PIN for a new colleague
import random

random.seed(1991)
print("Your PIN:", random.randint(1000, 9999))
`},{path:"/home/learner/game/dice.py",age:5,content:`# Who brings the coffee? The lowest number does
import random

for name in ["Mary", "Martin", "Lily"]:
    print(name, "rolled", random.randint(1, 6))
`},{path:"/home/learner/game/random.py",age:.5,content:`# Some random notes, saved by Martin on Tuesday evening
ideas = ["buy a bigger coffee machine", "paint crane 2 green"]
`},{path:"/home/learner/use.py",age:5,content:`# Uses the package tools, which does not exist yet
from tools.clean import tidy

print(tidy("  Mary.OAKLEY@Harbourline.LAB "))
`},{path:"/home/learner/app/requirements.txt",age:3,content:`requests==2.32.3
colourama==0.4.6
`},{path:"/home/learner/app/report.py",age:3,content:`# Asks the server for its state. Needs the package requests
import requests

answer = requests.get("http://api.harbourline.lab/v2/status", timeout=5)
print("requests", requests.__version__)
print("server says:", answer.json()["status"])
`}],python:{open:"use.py",tests:{newpass:{file:"newpass.py",title:"newpass.py LENGTH makes a password that nobody can predict",solution:`import secrets
import string
import sys

signs = string.ascii_letters + string.digits
print("".join(secrets.choice(signs) for _ in range(int(sys.argv[1]))))
`,cases:[{name:"20 characters",args:["20"],has:["/^[A-Za-z0-9]{20}\\s*$/"],want:"20 letters and digits, and nothing else"},{name:"32 characters",args:["32"],has:["/^[A-Za-z0-9]{32}\\s*$/"],want:"32 letters and digits, and nothing else"},{name:"letters and digits",args:["400"],has:["/[a-z]/","/[0-9]/"],want:"letters and digits, mixed"}]},dice:{file:"game/dice.py",title:"Rolls a number for everybody",cases:[{name:"three people",has:["/Mary rolled [1-6]\\s*\\nMartin rolled [1-6]\\s*\\nLily rolled [1-6]/"],want:"three names, each with a number from 1 to 6",code:0}]},use:{file:"use.py",title:"Works with your package tools",cases:[{name:"cleans the address",has:["/^mary\\.oakley@harbourline\\.lab\\s*$/"],code:0},{name:"cleans other text too",files:{"use.py":`from tools.clean import tidy
print('[' + tidy('\\t OPS Team \\n') + ']')
`},has:["[ops team]"],say:"tidy() removes the space around a text and gives it back in small letters."}]}}}},checks:[{id:"file",title:"Modules are files. In which file does Python find the module `random`? Print `random.__file__`",type:"answer_submitted",prompt:"Path",accept:["/usr/lib/python3.12/random.py"],see:{t:"What import does",id:"s-what-import-does"},near:[{k:"ans",v:"random.py",html:"Nearly. The complete path, please."},{k:"ans",v:"/usr/lib/python3.12",html:"That is the folder. The path ends with the name of the file."}],hints:["Start <code>python3</code> and import the module first.","Then type <code>random.__file__</code>, with two underscores on each side.","It is <strong>/usr/lib/python3.12/random.py</strong>."],learnHtml:"<code>import</code> sounds like magic, but it only looks for a file and runs it. The variable <code>__file__</code> of a module says which file it was. This is the first thing to check when a module behaves strangely.",answer:{v:"/usr/lib/python3.12/random.py"},titleHtml:"Modules are files. In which file does Python find the module <code>random</code>? Print <code>random.__file__</code>"},{id:"seed",title:"Run `pin.py` a few times. Which PIN does every new colleague get?",type:"answer_submitted",prompt:"PIN",accept:["7987"],see:{t:"Random is not random",id:"s-random-is-not-random"},near:[{k:"ans",v:"1991",html:"That is the seed in the program. Which PIN does it print?"}],hints:["Run <code>python3 pin.py</code> two or three times.","Look at the number. Does it change?","<code>random.seed(1991)</code> makes it the same every time: <strong>7987</strong>."],learnHtml:"Somebody fixed the start value of the random numbers, perhaps for a test, and forgot it there. Since then every colleague has had the same PIN. Even without this line, <code>random</code> is the wrong module for secrets.",answer:{v:"7987"},titleHtml:"Run <code>pin.py</code> a few times. Which PIN does every new colleague get?"},{id:"newpass",title:"Write `newpass.py LENGTH`: it prints a password of letters and digits, made with the module `secrets`",type:"simulated_state",condition:"passes(newpass) && pyLike(newpass.py, /secrets\\./) && !pyLike(newpass.py, /random\\.(choice|randint|sample)/)",see:{t:"Random is not random",id:"s-random-is-not-random"},near:[{k:"if",cond:"passes(newpass) && pyLike(newpass.py, /random\\.(choice|randint|sample)/)",html:"The length is right, but <code>random</code> can be predicted. Take <code>secrets.choice</code>."},{k:"if",cond:"pyerrLike(/IndexError",html:"list index out of range/) &amp;&amp; pyran(newpass.py): It needs a length: <code>python3 newpass.py 20</code>."},{k:"if",cond:"pyLike(newpass.py, /range\\(sys\\.argv/)",html:"Arguments are text. Write <code>int(sys.argv[1])</code>."}],hints:["You need all allowed characters in one text, and then one random choice per place.","<code>string.ascii_letters + string.digits</code> is the text. <code>secrets.choice(signs)</code> picks one. <code>&quot;&quot;.join(...)</code> glues them together.","<code>print(&quot;&quot;.join(secrets.choice(signs) for _ in range(int(sys.argv[1]))))</code>, with <code>import secrets, string, sys</code> at the top."],learnHtml:"Now do it right. <code>secrets</code> asks the operating system for random numbers that nobody can predict. A password from a program like this, kept in a password manager, beats everything that a person can invent.",answer:{cmds:["cat > newpass.py << 'EOF'","import secrets","import string","import sys","","signs = string.ascii_letters + string.digits",'print("".join(secrets.choice(signs) for _ in range(int(sys.argv[1]))))',"EOF","python3 newpass.py 20"]},titleHtml:"Write <code>newpass.py LENGTH</code>: it prints a password of letters and digits, made with the module <code>secrets</code>"},{id:"shadow",title:"`game/dice.py` worked yesterday. Today it says that `random` has no `randint`. Find the reason and remove it",detail:"Keep the notes of Martin, under another name.",type:"simulated_state",condition:"passes(dice) && gone(/home/learner/game/random.py)",see:{t:"What import does",id:"s-what-import-does"},near:[{k:"if",cond:"gone(/home/learner/game/random.py) && !passes(dice)",html:"The file is gone. Now run <code>python3 game/dice.py</code>."},{k:"cmd",re:"^cat game\\/dice\\.py",fl:"",html:"This file is fine. What else is in the folder?"}],hints:["Which files are in <code>game</code>? Look at their dates.","<code>random.py</code> in this folder is not the module, but the notes of Martin.","Rename it: <code>mv game/random.py game/ideas.txt</code>. Then <code>python3 game/dice.py</code>."],learnHtml:"The program did not change, and Python did not change. But the folder did. Python looks next to the program first, so a file with the name of a module wins against the real one. Attackers have used this on purpose, too.",answer:{cmds:["python3 game/dice.py","ls -l game","mv game/random.py game/ideas.txt","python3 game/dice.py"]},titleHtml:"<code>game/dice.py</code> worked yesterday. Today it says that <code>random</code> has no <code>randint</code>. Find the reason and remove it",detailHtml:"Keep the notes of Martin, under another name."},{id:"use",title:"Make a package `tools` with a module `clean.py`. Its function `tidy(text)` removes the space around a text and gives back small letters. Then run `use.py`",type:"simulated_state",condition:"passes(use)",see:{t:"Your own package",id:"s-your-own-package"},near:[{k:"if",cond:"exists(/home/learner/clean.py)",html:"<code>clean.py</code> lies in your home. <code>tools.clean</code> means: in the folder <code>tools</code>."},{k:"if",cond:"exists(/home/learner/tools/clean.py) && !tested(use)",html:"Now run <code>python3 use.py</code>."},{k:"if",cond:"pyerrLike(/cannot import name 'tidy'/) && failed(use)",html:"Python found the file, but no function <code>tidy</code> in it. Check the name after <code>def</code>, and whether the file is saved."}],hints:["First the folder: <code>mkdir tools</code>. Then an empty file: <code>touch tools/__init__.py</code>.","In <code>tools/clean.py</code> you define the function <code>tidy(text)</code>. The two methods are <code>strip()</code> and <code>lower()</code>.","<code>def tidy(text):</code> with <code>return text.strip().lower()</code>. Then <code>python3 use.py</code>."],learnHtml:"As soon as you copy a function from one program into another, put it into a module. Then a repair helps all programs at once. <code>use.py</code> is waiting for a folder <code>tools</code> with a file <code>clean.py</code> inside.",answer:{cmds:["mkdir tools","touch tools/__init__.py","printf 'def tidy(text):\\n    return text.strip().lower()\\n' > tools/clean.py","python3 use.py"]},titleHtml:"Make a package <code>tools</code> with a module <code>clean.py</code>. Its function <code>tidy(text)</code> removes the space around a text and gives back small letters. Then run <code>use.py</code>"},{id:"managed",title:"Try to install `requests` for the whole server with `pip3 install requests`, and read why it refuses",type:"simulated_state",condition:"pip-managed",see:{t:"Packages from the internet",id:"s-packages-from-the-internet"},near:[{k:"cmd",re:"sudo pip",fl:"",html:"Never with sudo: then code of a stranger runs as root. Try it without."},{k:"cmd",re:"break-system-packages",fl:"",html:"The name of this option is a warning. Better use an environment, as in the next task."}],hints:["Type the command from the task, without sudo.","<code>pip3 install requests</code>. The first line of the answer begins with <code>error:</code>.","The error is the goal here: <code>externally-managed-environment</code>. The solution is in the text: a virtual environment."],learnHtml:"Parts of Ubuntu itself are written in Python. If you replaced one of their packages, tools of the system could break. So the system refuses, and the message even says what to do instead. Always read such messages to the end.",answer:{cmds:["pip3 install requests"]},titleHtml:"Try to install <code>requests</code> for the whole server with <code>pip3 install requests</code>, and read why it refuses"},{id:"venv",title:"Go into the folder `app` and make a virtual environment there with the name `.venv`",type:"simulated_state",condition:"exists(/home/learner/app/.venv/bin/python)",see:{t:"Virtual environments",id:"s-virtual-environments"},near:[{k:"if",cond:"exists(/home/learner/.venv/bin/python)",html:"You made it in your home. The project is in <code>app</code>: <code>cd ~/app</code>, then once more."},{k:"cmd",re:"^python3 venv",fl:"",html:"venv is a module. Start it with <code>-m</code>: <code>python3 -m venv .venv</code>."}],hints:["First go into the folder of the project: <code>cd app</code>.","Python has a module that makes environments. You start modules with <code>-m</code>.","<code>python3 -m venv .venv</code>."],learnHtml:"A <strong>virtual environment</strong> is a folder in your project with its own packages. Whatever you install there does not touch the system or your other projects. The usual name is <code>.venv</code>.",answer:{cmds:["cd ~/app","python3 -m venv .venv"]},titleHtml:"Go into the folder <code>app</code> and make a virtual environment there with the name <code>.venv</code>"},{id:"active",title:"Activate it. Then ask `which python3`: the answer must be inside of `.venv`",type:"simulated_state",condition:"said(/^(which|command -v|type) (-a )?python3?/, /app\\/\\.venv\\/bin\\/python/)",see:{t:"Virtual environments",id:"s-virtual-environments"},near:[{k:"cmd",re:"^(\\.\\/)?\\.venv\\/bin\\/activate",fl:"",html:"Started like this, it would change a shell of its own and end. Load it into yours: <code>source .venv/bin/activate</code>."},{k:"cmd",re:"^which python3?$",fl:"",html:"If the answer is <code>/usr/bin/python3</code>, the environment is not active yet."}],hints:["The script is <code>.venv/bin/activate</code>.","<code>source .venv/bin/activate</code>. Then ask the shell which <code>python3</code> it takes.","<code>source .venv/bin/activate</code>, then <code>which python3</code>."],learnHtml:"Activating only changes the variable <code>PATH</code>: the shell finds the Python of the environment first. You see it in front of your prompt. The script changes your own shell, so you must load it with <code>source</code> and not start it.",answer:{cmds:["source .venv/bin/activate","which python3"]},titleHtml:"Activate it. Then ask <code>which python3</code>: the answer must be inside of <code>.venv</code>"},{id:"typo",title:"Read `requirements.txt` before you install anything. One package has a name that is nearly right. Which one?",type:"answer_submitted",prompt:"Wrong name",accept:["colourama","colourama==0.4.6"],see:{t:"Whom do you trust?",id:"s-whom-do-you-trust"},near:[{k:"ans",v:"requests",html:"That one is right. Look at the other one."},{k:"ans",v:"colorama",html:"That is the right name. How is it written in the file?"}],hints:["<code>cat requirements.txt</code>. Two names. Say them letter by letter.","One of them is written the British way. The authors of the real one spell it differently.","The real package is <code>colorama</code>. The list has <strong>colourama</strong>."],learnHtml:"Two letters make the difference between a well-known package and one of a stranger. The code of a package can run during the installation, with your rights. This trick is called <strong>typosquatting</strong>, and it works because nobody reads carefully.",answer:{v:"colourama"},titleHtml:"Read <code>requirements.txt</code> before you install anything. One package has a name that is nearly right. Which one?"},{id:"install",title:"Correct the name and install everything from `requirements.txt` into the environment",type:"simulated_state",condition:"exists(/home/learner/app/.venv/lib/python3.12/site-packages/requests-2.32.3.dist-info) && exists(/home/learner/app/.venv/lib/python3.12/site-packages/colorama-0.4.6.dist-info)",see:{t:"Lists of requirements",id:"s-lists-of-requirements"},near:[{k:"cmd",re:"^pip3? install -r",fl:"",html:"If pip finds no version of <code>colourama</code>, be glad: here nobody has taken the name. Correct it in the file."},{k:"cmd",re:"^pip3? install requirements\\.txt",fl:"",html:"That looks for a package called requirements.txt. Add <code>-r</code>."}],hints:["Correct the file first, in the editor or with <code>sed</code>.","<code>pip install -r requirements.txt</code>, while the environment is active.","<code>sed -i &#39;s/colourama/colorama/&#39; requirements.txt</code>, then <code>pip install -r requirements.txt</code>."],learnHtml:"With <code>-r</code>, pip reads the list. It also fetches what these packages need themselves. That is why two lines become more than two packages. Each one is code that you trust.",answer:{cmds:["sed -i 's/colourama/colorama/' requirements.txt","pip install -r requirements.txt"]},titleHtml:"Correct the name and install everything from <code>requirements.txt</code> into the environment"},{id:"run",title:"Run `report.py` with the packages of the environment",type:"simulated_state",condition:"said(/report\\.py/, /requests 2\\.32\\.3/)",see:{t:"Virtual environments",id:"s-virtual-environments"},near:[{k:"cmd",re:"report\\.py",fl:"",html:"If the version is 2.31.0, the system&#39;s Python has answered. <code>source .venv/bin/activate</code> first."}],hints:["The environment is still active, so a normal start is enough.","<code>python3 report.py</code>, in the folder <code>app</code>.","It should print <code>requests 2.32.3</code>. If it says 2.31.0, activate the environment first."],learnHtml:"The same program can give different results with different packages. This one prints the version it uses, so you can see that the Python of your environment is at work. &quot;It works on my computer&quot; is often a story about versions.",answer:{cmds:["python3 report.py"]},titleHtml:"Run <code>report.py</code> with the packages of the environment"},{id:"freeze",title:"Write the exact versions of all installed packages into `requirements.txt`",type:"simulated_state",condition:"has(/home/learner/app/requirements.txt, /urllib3==2\\.2\\.3/) && has(/home/learner/app/requirements.txt, /requests==2\\.32\\.3/)",see:{t:"Lists of requirements",id:"s-lists-of-requirements"},near:[{k:"cmd",re:"^pip3? list ?>",fl:"",html:"<code>pip list</code> makes a table for people. For the file you need <code>pip freeze</code>."},{k:"cmd",re:"^pip3? freeze\\s*$",fl:"",html:"That is the right list. Now send it into the file: <code>pip freeze &gt; requirements.txt</code>."}],hints:["pip has a command that prints the installed packages in the right format.","It is <code>pip freeze</code>. Send its output into the file with <code>&gt;</code>.","<code>pip freeze &gt; requirements.txt</code>, then look at it with <code>cat requirements.txt</code>."],learnHtml:"You wrote two names, but six packages are installed. If you want the same result next year, write all of them down with their versions. Then a colleague gets exactly what you have tested.",answer:{cmds:["pip freeze > requirements.txt","cat requirements.txt"]},titleHtml:"Write the exact versions of all installed packages into <code>requirements.txt</code>"},{id:"system",title:"Leave the environment. Which version of `requests` does the system have?",type:"answer_submitted",prompt:"Version",accept:["2.31.0"],see:{t:"Virtual environments",id:"s-virtual-environments"},near:[{k:"ans",v:"2.32.3",html:"That is the one in your environment. Type <code>deactivate</code> first."}],hints:["One word leaves the environment.","<code>deactivate</code>, then <code>pip3 show requests</code>.","The line <code>Version:</code> says <strong>2.31.0</strong>."],learnHtml:"Outside, the server still has its old version, and nothing of your work has touched it. When a scanner reports an outdated package, always ask: in which environment?",answer:{v:"2.31.0"},titleHtml:"Leave the environment. Which version of <code>requests</code> does the system have?"}],flags:[],quiz:[{id:"q1",prompt:"You save your first tests about sockets as `socket.py`. What happens?",options:["All programs in this folder import your file instead","Nothing, because Python looks for its own modules first","Python stops and asks you which of the two you mean"],correct:0,explanation:"The folder of the program is searched first. Never name a file like a module that you use.",promptHtml:"You save your first tests about sockets as <code>socket.py</code>. What happens?",optionsHtml:["All programs in this folder import your file instead","Nothing, because Python looks for its own modules first","Python stops and asks you which of the two you mean"],explHtml:"The folder of the program is searched first. Never name a file like a module that you use."},{id:"q2",prompt:"Which module do you take for a password reset link?",options:["`secrets`","`math`","`time`","`random`"],correct:0,explanation:"`random` can be predicted. `secrets` uses the secure random numbers of the operating system.",promptHtml:"Which module do you take for a password reset link?",optionsHtml:["<code>secrets</code>","<code>math</code>","<code>time</code>","<code>random</code>"],explHtml:"<code>random</code> can be predicted. <code>secrets</code> uses the secure random numbers of the operating system."},{id:"q3",prompt:"What is a virtual environment?",options:["A small virtual computer with its own operating system","A copy of all packages on PyPI for work without internet","A folder with its own Python packages for one project"],correct:2,explanation:"Each project gets the versions that it needs, and the system stays as it is. Delete the folder, and all is gone.",promptHtml:"What is a virtual environment?",optionsHtml:["A small virtual computer with its own operating system","A copy of all packages on PyPI for work without internet","A folder with its own Python packages for one project"],explHtml:"Each project gets the versions that it needs, and the system stays as it is. Delete the folder, and all is gone."},{id:"q4",prompt:"What is typosquatting?",options:["Publishing harmful packages under names people mistype","Installing a package twice, under two different names","Writing code so fast that it is full of small mistakes","Watching over a shoulder while somebody types a password"],correct:0,explanation:"The code of a package can run while you install it. So check the name before you press Enter.",promptHtml:"What is typosquatting?",optionsHtml:["Publishing harmful packages under names people mistype","Installing a package twice, under two different names","Writing code so fast that it is full of small mistakes","Watching over a shoulder while somebody types a password"],explHtml:"The code of a package can run while you install it. So check the name before you press Enter."},{id:"q5",prompt:"Why write `requests==2.32.3` and not only `requests`?",options:["pip refuses to install a package without a number","Everybody gets the version you tested, also next year","The download is smaller"],correct:1,explanation:"This is called pinning. The price: you have to update the number yourself when there is a security fix.",promptHtml:"Why write <code>requests==2.32.3</code> and not only <code>requests</code>?",optionsHtml:["pip refuses to install a package without a number","Everybody gets the version you tested, also next year","The download is smaller"],explHtml:"This is called pinning. The price: you have to update the number yourself when there is a security fix."}],groups:[{title:"The standard library",checks:["file","seed","newpass","shadow"]},{title:"Your own package",checks:["use"]},{title:"Packages from others",checks:["managed","venv","active","typo","install","run","freeze","system"]}],walk:`<ol>
<li><code>python3 -c &#39;import random; print(random.__file__)&#39;</code></li>
<li><code>python3 pin.py</code>: always 7987</li>
<li><code>newpass.py</code>: <code>&quot;&quot;.join(secrets.choice(signs) for _ in range(...))</code></li>
<li><code>mv game/random.py game/ideas.txt</code></li>
<li><code>mkdir tools</code>, an empty <code>tools/__init__.py</code>, and <code>tidy()</code> in <code>tools/clean.py</code></li>
<li><code>pip3 install requests</code>: refused</li>
<li><code>cd app</code>, <code>python3 -m venv .venv</code></li>
<li><code>source .venv/bin/activate</code>, <code>which python3</code></li>
<li>The wrong name is <code>colourama</code></li>
<li><code>colorama==0.4.6</code>, then <code>pip install -r requirements.txt</code></li>
<li><code>python3 report.py</code></li>
<li><code>pip freeze &gt; requirements.txt</code></li>
<li><code>deactivate</code>, <code>pip3 show requests</code>: 2.31.0</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What happens at <code>import</code>, and where Python looks</li>
<li>Which modules of the standard library you will need</li>
<li>How to put your own code into a package</li>
<li>How to install packages without harm to your system</li>
<li>How attackers use packages, and what to check</li>
</ul>
<h2 id="s-what-import-does">What import does</h2>
<p>A <strong>module</strong> is a file with Python code. <code>import json</code> looks for the file, runs it once, and gives you its content under the name <code>json</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You use</th>
</tr>
</thead>
<tbody><tr>
<td><code>import math</code></td>
<td><code>math.sqrt(2)</code></td>
</tr>
<tr>
<td><code>from math import sqrt</code></td>
<td><code>sqrt(2)</code></td>
</tr>
<tr>
<td><code>import datetime as dt</code></td>
<td><code>dt.date.today()</code></td>
</tr>
<tr>
<td><code>from math import *</code></td>
<td>Everything, without a name in front. Avoid it: nobody sees where a name comes from</td>
</tr>
</tbody></table></div>
<p>Python looks in the folders of the list <code>sys.path</code>, one after the other:</p>
<ol>
<li>The folder of the program that you started</li>
<li>The standard library, here <code>/usr/lib/python3.12</code></li>
<li>Installed packages, in <code>site-packages</code> or <code>dist-packages</code></li>
</ol>
<p>The first hit wins. <code>json.__file__</code> shows which file it was. If nothing fits: <code>ModuleNotFoundError</code>.</p>
<h3 id="s-the-trap-of-the-same-name">The trap of the same name</h3>
<p>Because your own folder comes first, a file with the name <code>json.py</code> hides the real module <code>json</code>. The message sounds strange: <code>module &#39;json&#39; has no attribute &#39;loads&#39;</code>. When a module seems to have lost its functions, look for a file with its name next to your program.</p>
<p>After an import you see a folder <code>__pycache__</code>. Python keeps the translated modules there. You may delete it at any time.</p>
<h2 id="s-the-standard-library">The standard library</h2>
<p>Python comes with about 200 modules. They need no installation. These you will meet in this course:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Module</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td><code>sys</code>, <code>os</code>, <code>pathlib</code></td>
<td>Arguments, the system, files</td>
</tr>
<tr>
<td><code>re</code>, <code>json</code>, <code>csv</code></td>
<td>Search text, read and write data</td>
</tr>
<tr>
<td><code>datetime</code>, <code>time</code></td>
<td>Date and time</td>
</tr>
<tr>
<td><code>collections</code></td>
<td><code>Counter</code> and other helpers</td>
</tr>
<tr>
<td><code>hashlib</code>, <code>base64</code>, <code>secrets</code></td>
<td>Checksums, encodings, secure random values</td>
</tr>
<tr>
<td><code>socket</code>, <code>urllib</code>, <code>ipaddress</code></td>
<td>The network</td>
</tr>
<tr>
<td><code>argparse</code>, <code>logging</code>, <code>unittest</code></td>
<td>Command-line tools, messages, tests</td>
</tr>
<tr>
<td><code>subprocess</code></td>
<td>Start other programs</td>
</tr>
</tbody></table></div>
<h2 id="s-random-is-not-random">Random is not random</h2>
<p><code>random</code> uses a formula. From one start value, the <strong>seed</strong>, it always gives the same row of numbers:</p>
<pre><code>&gt;&gt;&gt; import random
&gt;&gt;&gt; random.seed(7); random.randint(1, 100)
42
&gt;&gt;&gt; random.seed(7); random.randint(1, 100)
42
</code></pre>
<p>That is good for games and tests. For anything secret it is a hole, number CWE-338: who knows the seed, or has seen enough numbers, knows the next ones too. For passwords, tokens and keys use <strong>secrets</strong>, which asks the operating system:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>secrets.choice(signs)</code></td>
<td>One entry of a text or a list</td>
</tr>
<tr>
<td><code>secrets.token_hex(16)</code></td>
<td>32 hexadecimal digits</td>
</tr>
<tr>
<td><code>secrets.token_urlsafe(24)</code></td>
<td>Text that fits into a web address</td>
</tr>
<tr>
<td><code>secrets.randbelow(10)</code></td>
<td>A number from 0 to 9</td>
</tr>
</tbody></table></div>
<p><code>string.ascii_letters</code> and <code>string.digits</code> from the module <code>string</code> save you typing the alphabet.</p>
<h2 id="s-your-own-package">Your own package</h2>
<p>A <strong>package</strong> is a folder with modules. An empty file <code>__init__.py</code> marks it.</p>
<pre><code>report.py
harbour/
    __init__.py
    tides.py        def high_tide(day): ...
    ships.py
</code></pre>
<p><code>report.py</code> can then say <code>from harbour.tides import high_tide</code>. The point stands for the folder.</p>
<h2 id="s-packages-from-the-internet">Packages from the internet</h2>
<p>Everybody can publish a package on the <strong>Python Package Index</strong>, short PyPI, at pypi.org. There are more than 600,000. The program <code>pip</code> installs them.</p>
<p>On Debian and Ubuntu, <code>pip3 install</code> for the whole system is refused: <code>error: externally-managed-environment</code>. Parts of the system are written in Python and need their own versions. Do not force it with <code>--break-system-packages</code>. Use an environment.</p>
<h2 id="s-virtual-environments">Virtual environments</h2>
<p>A <strong>virtual environment</strong> is a folder with a Python of its own and its own packages. Make one for each project.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>Make it</td>
<td><code>python3 -m venv .venv</code></td>
</tr>
<tr>
<td>Enter it</td>
<td><code>source .venv/bin/activate</code></td>
</tr>
<tr>
<td>See which Python is active</td>
<td><code>which python3</code></td>
</tr>
<tr>
<td>Install something</td>
<td><code>pip install rich</code></td>
</tr>
<tr>
<td>Leave it</td>
<td><code>deactivate</code></td>
</tr>
<tr>
<td>Remove it</td>
<td>Delete the folder <code>.venv</code></td>
</tr>
</tbody></table></div>
<p>While it is active, its name stands in front of your prompt: <code>(.venv)</code>. Activating only puts <code>.venv/bin</code> in front of your <code>PATH</code>. So <code>.venv/bin/python tool.py</code> works too, without activating. That is useful for cron. On Windows the command is <code>.venv\\Scripts\\activate</code>.</p>
<h2 id="s-lists-of-requirements">Lists of requirements</h2>
<p>The file <code>requirements.txt</code> names what a project needs, one package per line. <code>rich==13.9.4</code> is a fixed version. This is called <strong>pinning</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>pip install -r requirements.txt</code></td>
<td>Installs everything on the list</td>
</tr>
<tr>
<td><code>pip freeze &gt; requirements.txt</code></td>
<td>Writes down what is installed now, with exact versions</td>
</tr>
<tr>
<td><code>pip list</code>, <code>pip show rich</code></td>
<td>What is there? Details</td>
</tr>
</tbody></table></div>
<p><code>pip freeze</code> also shows the packages that came along because another one needs them.</p>
<h2 id="s-whom-do-you-trust">Whom do you trust?</h2>
<p><code>pip install</code> downloads code of a stranger, and this code may run while it is installed. It runs with your rights. Attackers know this:</p>
<ul>
<li><strong>Typosquatting</strong>: they publish harmful packages under names that people mistype. A missing letter, a British spelling, a dash too many.</li>
<li><strong>Stolen accounts</strong>: a good package gets a bad new version.</li>
<li><strong>Confusion</strong>: a public package gets the same name as an internal one of your company.</li>
</ul>
<p>All of this belongs to <strong>supply chain attacks</strong>. In MITRE ATT&amp;CK it is T1195. Before you install:</p>
<ol>
<li>Read the name letter by letter. Copy it from the official documentation.</li>
<li>Look at the page on pypi.org: how old, how many versions, which source code?</li>
<li>Pin the version. With <code>pip install --require-hashes</code> pip compares checksums, too.</li>
<li>Install in a virtual environment, never as root.</li>
</ol>
<h2 id="s-what-is-different-here">What is different here</h2>
<p>This simulation knows a small part of the index. Only <code>requests</code> really works after the installation. The other packages can be installed and listed, but they are empty.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/tutorial/modules.html" target="_blank" rel="noopener noreferrer">Modules, in the Python Tutorial</a></li>
<li><a href="https://docs.python.org/3.12/tutorial/venv.html" target="_blank" rel="noopener noreferrer">Virtual environments and packages</a></li>
<li><a href="https://docs.python.org/3.12/library/secrets.html" target="_blank" rel="noopener noreferrer">secrets: secure random numbers</a></li>
<li><a href="https://attack.mitre.org/techniques/T1195/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1195.001: dependencies and development tools</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-colourama",title:"Two letters for your wallet",story:"In December 2017 somebody published a package colourama, with the British u. It looked like the popular colorama, but on Windows it watched the clipboard. When a victim copied the address of a Bitcoin wallet, it was replaced with the address of the thief.",clue:"Try to install the misspelt package by its name. Here it is safe.",when:"tried(/pip3? (install|download|show) .*colourama/)",link:["The case of colourama","https://tag-security.cncf.io/community/catalog/compromises/2018/colourama/"],clueHtml:"Try to install the misspelt package by its name. Here it is safe."},{id:"py-cheese",title:"The Cheese Shop",story:"The index of Python packages was first called the Cheese Shop, after a Monty Python sketch: a customer asks for more than forty kinds of cheese, and the shop has none. The name is gone, but the files that pip downloads still end in .whl. That is a wheel, as in a wheel of cheese.",clue:"Ask the shell or Python for a cheese. Any cheese.",when:"tried(/\\b(cheese|cheddar|gouda|brie|camembert)\\b/i) || replLike(/\\b(cheese|cheddar|gouda|brie|camembert)\\b/i)",link:["Cheese Shop sketch","https://en.wikipedia.org/wiki/Cheese_Shop_sketch"],clueHtml:"Ask the shell or Python for a cheese. Any cheese."},{id:"py-lottery",title:"He knew the numbers",story:"Eddie Tipton looked after the computers that drew the numbers of American lotteries. He added a few lines: on three days of the year, the random numbers began with a seed that he could work out. In 2010 a ticket hit the jackpot of more than 14 million dollars. A video of him buying it brought him to prison.",clue:"Choose your own seed for `random` at the prompt, and roll twice.",when:"replLike(/random\\.seed\\(|^\\s*seed\\(/) || tried(/python3 -c .*random\\.seed\\(/)",link:["Hot Lotto fraud scandal","https://en.wikipedia.org/wiki/Hot_Lotto_fraud_scandal"],clueHtml:"Choose your own seed for <code>random</code> at the prompt, and roll twice."}]},{schema_version:1,id:"09-regular-expressions",title:"Regular expressions",summary:"Describe what a text looks like and let Python find it. Pull addresses and accounts out of logs, black out passwords, and repair two patterns that would let an attacker in.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["python","regex","re","logs","redaction","redos"],objectives:["Read and write patterns","Take parts out of a line with groups","Replace text safely","Avoid patterns that match too much or never finish"],standards:{nist:["SP 800-92"],cwe:["CWE-1333","CWE-777"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,files:[{path:"/home/learner/samples.py",age:2,content:`# Texts for practice. Load them with: python3 -i samples.py
import re

line = "Nov 18 03:11:20 files01 sshd[4161]: Failed password for invalid user admin from 203.0.113.45 port 50112 ssh2"
phones = "Paige has 555-0142 and Lily 555-0177. The numbers 55-0142 and 5555-01423 are wrong."
page = '<a href="/schedule">Schedule</a> <a href="/contact">Contact</a> <a href="/tides">Tides</a>'
`},{path:"/home/learner/logs/auth.log",age:.2,content:`Nov 18 01:02:11 files01 sshd[4105]: Failed password for root from 203.0.113.45 port 44905 ssh2
Nov 18 01:02:32 files01 sshd[4109]: Failed password for root from 203.0.113.45 port 39096 ssh2
Nov 18 01:02:42 files01 sshd[4112]: Invalid user admin from 203.0.113.45 port 37252
Nov 18 01:02:42 files01 sshd[4112]: Failed password for invalid user admin from 203.0.113.45 port 37252 ssh2
Nov 18 01:03:05 files01 sshd[4117]: Invalid user oracle from 203.0.113.45 port 48739
Nov 18 01:03:05 files01 sshd[4117]: Failed password for invalid user oracle from 203.0.113.45 port 48739 ssh2
Nov 18 01:03:30 files01 sshd[4119]: Failed password for root from 203.0.113.45 port 45898 ssh2
Nov 18 01:04:02 files01 sshd[4122]: Failed password for ops from 203.0.113.45 port 45911 ssh2
Nov 18 03:11:20 files01 sshd[4161]: Failed password for martin from 198.51.100.23 port 50112 ssh2
Nov 18 03:11:27 files01 sshd[4161]: Failed password for martin from 198.51.100.23 port 50112 ssh2
Nov 18 03:17:42 files01 sshd[4170]: Accepted password for martin from 198.51.100.23 port 50140 ssh2
Nov 18 07:58:10 files01 sshd[4302]: Accepted publickey for paige from 10.20.4.52 port 51822 ssh2
Nov 18 08:01:55 files01 sshd[4311]: Failed password for mary from 10.20.4.31 port 52001 ssh2
Nov 18 08:02:03 files01 sshd[4311]: Accepted password for mary from 10.20.4.31 port 52001 ssh2
`},{path:"/home/learner/logs/app.log",age:.2,content:`09:01 start, version 2.14.0, config db=ships password=Quay-Lantern-42 host=10.20.4.17
09:02 login user=mary token=hl_live_7QxM2vRt9KpLw ok
09:02 GET /v2/status?token=hl_live_7QxM2vRt9KpLw&full=1 200
09:05 reset user=lily Password=blue-crane-9 done
`},{path:"/home/learner/trusted.py",age:9,content:`# Only our web server may ask for the ship list
import re


def is_trusted(host):
    return bool(re.match("web01.harbourline.lab", host))
`},{path:"/home/learner/address.py",age:9,content:`# Checks the first part of a mail address: words with points between them
import re


def is_name(text):
    return bool(re.search(r"^(\\w+\\.?)+$", text))


if __name__ == "__main__":
    print(is_name(input("Name: ")))
`}],python:{open:"samples.py",tests:{ips:{file:"ips.py",title:"ips.py FILE prints every different address once",solution:`import re
import sys

seen = []
with open(sys.argv[1]) as f:
    for line in f:
        for ip in re.findall(r"\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b", line):
            if ip not in seen:
                seen.append(ip)
for ip in seen:
    print(ip)
`,cases:[{name:"the auth log",args:["logs/auth.log"],has:["/^203\\.0\\.113\\.45\\s*\\n198\\.51\\.100\\.23\\s*\\n10\\.20\\.4\\.52\\s*\\n10\\.20\\.4\\.31\\s*$/"],want:`203.0.113.45
198.51.100.23
10.20.4.52
10.20.4.31`,say:"Each address once, in the order in which it first appears."},{name:"two in one line",args:["t.txt"],files:{"t.txt":`from 192.0.2.1 to 192.0.2.99, version 2.14.0
`},has:["/^192\\.0\\.2\\.1\\s*\\n192\\.0\\.2\\.99\\s*$/"],want:`192.0.2.1
192.0.2.99`,say:"Several addresses can stand in one line. And 2.14.0 is a version, not an address."}]},failed:{file:"failed.py",title:"failed.py FILE prints time, account and address of every failed login",solution:`import re
import sys

pattern = re.compile(r"(\\d\\d:\\d\\d:\\d\\d) .*Failed password for (?:invalid user )?(\\S+) from (\\S+)")
with open(sys.argv[1]) as f:
    for line in f:
        hit = pattern.search(line)
        if hit:
            time, user, address = hit.groups()
            print(time, user, address)
`,cases:[{name:"normal and invalid users",args:["t.log"],files:{"t.log":`Nov 18 01:02:11 files01 sshd[1]: Failed password for root from 192.0.2.7 port 1 ssh2
Nov 18 01:02:42 files01 sshd[2]: Failed password for invalid user admin from 192.0.2.8 port 2 ssh2
Nov 18 01:03:00 files01 sshd[2]: Accepted password for mary from 10.20.4.31 port 2 ssh2
`},has:["/^01:02:11 root 192\\.0\\.2\\.7\\s*\\n01:02:42 admin 192\\.0\\.2\\.8\\s*$/"],want:`01:02:11 root 192.0.2.7
01:02:42 admin 192.0.2.8`},{name:"the auth log",args:["logs/auth.log"],has:["08:01:55 mary 10.20.4.31","01:03:05 oracle 203.0.113.45"],not:["03:17:42","invalid"]}]},redact:{file:"redact.py",title:"redact.py FILE blacks out passwords and tokens",solution:`import re
import sys

with open(sys.argv[1]) as f:
    text = f.read()
print(re.sub(r"(password|token)=[^\\s&]+", r"\\1=***", text, flags=re.IGNORECASE), end="")
`,cases:[{name:"the app log",args:["logs/app.log"],has:["password=***","token=***","host=10.20.4.17","user=mary","09:05"],not:["Quay","hl_live","blue-crane"]},{name:"in a web address",args:["t.txt"],files:{"t.txt":`GET /x?token=abc123&full=1 200
`},has:["token=***&full=1 200"],say:"Stop at the & sign: what comes after it is not part of the token."},{name:"capitals",args:["t.txt"],files:{"t.txt":`PASSWORD=Secret1 ok
`},not:["Secret1"],has:["=*** ok"]}]},defang:{file:"defang.py",title:"defang(text) makes links harmless",solution:`import re


def defang(text):
    text = re.sub(r"http(s?)://", r"hxxp\\1://", text)
    return re.sub(r"\\.(?=\\w)", "[.]", text)
`,cases:[{name:"a link",calls:[["defang('http://login.bank.example')","hxxp://login[.]bank[.]example"],["defang('https://evil.example')","hxxps://evil[.]example"]]},{name:"an address",calls:[["defang('203.0.113.45')","203[.]0[.]113[.]45"]]},{name:"the end of a sentence",calls:[["defang('Do not open it.')","Do not open it."]],say:"Only points between two signs of a name. The point at the end of a sentence stays."}]},trusted:{file:"trusted.py",title:"Trusts web01.harbourline.lab and nobody else",solution:`# Only our web server may ask for the ship list
import re


def is_trusted(host):
    return bool(re.fullmatch(r"web01\\.harbourline\\.lab", host))
`,cases:[{name:"the right host",calls:[["is_trusted('web01.harbourline.lab')","True"]]},{name:"more behind it",calls:[["is_trusted('web01.harbourline.lab.evil.example')","False"]],say:"match() only looks at the beginning. This host belongs to evil.example."},{name:"another sign for the point",calls:[["is_trusted('web01-harbourline.lab')","False"],["is_trusted('web01xharbourline.lab')","False"]],say:"In a pattern, a point means any character."},{name:"something in front",calls:[["is_trusted('evil-web01.harbourline.lab')","False"],["is_trusted('')","False"]]}]},address:{file:"address.py",title:"is_name(text) always finishes",solution:`# Checks the first part of a mail address: words with points between them
import re


def is_name(text):
    return bool(re.fullmatch(r"\\w+(\\.\\w+)*", text))


if __name__ == "__main__":
    print(is_name(input("Name: ")))
`,cases:[{name:"good names",calls:[["is_name('mary')","True"],["is_name('mary.oakley')","True"]]},{name:"bad names",calls:[["is_name('mary oakley')","False"],["is_name('')","False"],["is_name('mary..oakley')","False"]]},{name:"60 letters and a !",calls:[["is_name('a' * 60 + '!')","False"]],say:"One plus inside of another one lets Python try billions of ways to split the letters."}]},search:{file:"search.py",title:"search.py PATTERN FILE is your own small grep",solution:`import re
import sys

try:
    pattern = re.compile(sys.argv[1])
except re.error as error:
    print("bad pattern:", error, file=sys.stderr)
    sys.exit(2)

with open(sys.argv[2]) as f:
    for number, line in enumerate(f, start=1):
        if pattern.search(line):
            print(f"{number}: {line.rstrip()}")
`,cases:[{name:"finds lines",args:["b+","t.txt"],files:{"t.txt":`abc
xyz
abbb
`},has:["/^1: abc\\s*\\n3: abbb\\s*$/"],want:`1: abc
3: abbb`},{name:"anchors work",args:["^x.*z$","t.txt"],files:{"t.txt":`axyz
xyz
`},has:["/^2: xyz\\s*$/"],want:"2: xyz"},{name:"a broken pattern",args:["(ab","t.txt"],files:{"t.txt":`ab
`},code:2,noerr:!0,err:"/bad pattern/",want:"bad pattern: ..., and the exit code 2",say:"The person who types the pattern will make mistakes. Catch re.error."}]}}}},checks:[{id:"nums",title:'Load `samples.py` with `python3 -i samples.py`. How many groups of digits does `re.findall(r"\\d+", line)` find?',type:"answer_submitted",prompt:"Groups",accept:["12","twelve"],see:{t:"What a pattern is",id:"s-what-a-pattern-is"},near:[{k:"ans",v:"29",html:"That is how many digits there are. With the plus, digits next to each other are one hit."},{k:"ans",v:"11",html:"Count again, or let Python do it. The 2 at the end of ssh2 is one, too."}],hints:["<code>python3 -i samples.py</code>. The module <code>re</code> is loaded already.","Type the search from the task and count, or let <code>len()</code> count.","<code>len(re.findall(r&quot;\\d+&quot;, line))</code> gives <strong>12</strong>."],learnHtml:"<code>\\d+</code> means &quot;one or more digits&quot;. <code>findall</code> goes through the text and gives you a list of all hits. Look at the list: the clock time falls into three pieces, and the address into four, because the colon and the point are not digits.",answer:{v:"12"},titleHtml:"Load <code>samples.py</code> with <code>python3 -i samples.py</code>. How many groups of digits does <code>re.findall(r&quot;\\d+&quot;, line)</code> find?"},{id:"phone",title:"Find the two correct phone numbers in `phones`: three digits, a dash, four digits, and no more",type:"simulated_state",condition:"replOutLike(/^\\['555-0142', '555-0177'\\]\\s*$/)",see:{t:"Signs in a pattern",id:"s-signs-in-a-pattern"},near:[{k:"cmd",re:`findall\\(r?["']\\\\d\\{3\\}-\\\\d\\{4\\}["']`,fl:"",html:"Three hits, and one of them is the middle of a longer number. Add <code>\\b</code> on both sides."},{k:"cmd",re:`findall\\(["']\\\\b`,fl:"",html:"Without the <code>r</code>, Python reads <code>\\b</code> as a control character. Write <code>r&quot;...&quot;</code>."}],hints:["Three digits are <code>\\d{3}</code>, four are <code>\\d{4}</code>.","Put <code>\\b</code> at the beginning and at the end.","Type <code>re.findall(r&quot;\\b\\d{3}-\\d{4}\\b&quot;, phones)</code>."],learnHtml:"A pattern that is too loose finds wrong numbers in the middle of others. <code>\\b</code> is the border of a word: it checks that no other digit follows or comes before. Without it, you would find 555-0142 in 5555-01423 as well.",answer:{cmds:["python3 -i samples.py",'re.findall(r"\\b\\d{3}-\\d{4}\\b", phones)']},titleHtml:"Find the two correct phone numbers in <code>phones</code>: three digits, a dash, four digits, and no more"},{id:"groups",title:"Take the account and the address out of `line` with two groups. The result should be `('admin', '203.0.113.45')`",type:"simulated_state",condition:"replLike(/re\\.\\w+\\(/) && replOutLike(/^(\\[)?\\('admin', '203\\.0\\.113\\.45'\\)(\\])?\\s*$/)",see:{t:"Take parts out with groups",id:"s-take-parts-out-with-groups"},near:[{k:"cmd",re:"re\\.match\\(",fl:"",html:"<code>match</code> looks only at the beginning of the line. Take <code>re.search</code>."},{k:"cmd",re:`search\\(r?["']for \\(\\\\S\\+\\) from`,fl:"",html:"That gives nothing here: between &quot;for&quot; and the name stands &quot;invalid user &quot;. Make it optional: <code>(?:invalid user )?</code>."},{k:"cmd",re:"search\\([^)]*\\([^)]*\\([^)]*\\)[^)]*\\)[^)]*\\)\\s*$",fl:"",html:"You see a match object. Add <code>.groups()</code> to get the parts."}],hints:["<code>\\S+</code> is a row of signs without a space. It fits accounts and addresses.","<code>for (\\S+) from (\\S+)</code> does not fit yet, because &quot;invalid user &quot; stands in between. Write it as <code>(?:invalid user )?</code>.","Type <code>re.search(r&quot;for (?:invalid user )?(\\S+) from (\\S+)&quot;, line).groups()</code>."],learnHtml:"Round brackets take a part out of the hit. Keep the words around it, <code>for</code> and <code>from</code>: they make sure that you catch the right place. The words &quot;invalid user &quot; come only sometimes, so they need a question mark.",answer:{cmds:['re.search(r"for (?:invalid user )?(\\S+) from (\\S+)", line).groups()']},titleHtml:"Take the account and the address out of <code>line</code> with two groups. The result should be <code>(&#39;admin&#39;, &#39;203.0.113.45&#39;)</code>"},{id:"lazy",title:"Get the three links out of `page`: `['/schedule', '/contact', '/tides']`",type:"simulated_state",condition:"replLike(/re\\.\\w+\\(/) && replOutLike(/^\\['\\/schedule', '\\/contact', '\\/tides'\\]\\s*$/)",see:{t:"Greedy and lazy",id:"s-greedy-and-lazy"},near:[{k:"cmd",re:'href="\\(\\.\\*\\)"',fl:"",html:"Greedy: one long hit up to the last quote. Use <code>([^&quot;]*)</code> or <code>(.*?)</code>."},{k:"cmd",re:`findall\\(r?'"?\\[\\^"\\]`,fl:"",html:"Brackets make the group, and <code>findall</code> gives you only what is inside of it. Say what stands before it: <code>href=&quot;</code>."}],hints:["The part that you want stands between <code>href=&quot;</code> and the next quote.","&quot;Any character but not a quote&quot; is <code>[^&quot;]</code>. Put a star behind it and round brackets around both.","Type <code>re.findall(r&#39;href=&quot;([^&quot;]*)&quot;&#39;, page)</code>."],learnHtml:"Patterns are greedy. <code>&quot;.*&quot;</code> begins at the first quote and runs to the <strong>last</strong> one in the line. &quot;Everything that is not a quote&quot; stops in time. This habit saves you hours with logs and web pages.",answer:{cmds:[`re.findall(r'href="([^"]*)"', page)`]},titleHtml:"Get the three links out of <code>page</code>: <code>[&#39;/schedule&#39;, &#39;/contact&#39;, &#39;/tides&#39;]</code>"},{id:"ips",title:"Write `ips.py FILE`: it prints every IPv4 address in a file, each one only once, in the order of the file",type:"simulated_state",condition:"passes(ips)",see:{t:"Five functions",id:"s-five-functions"},near:[{k:"if",cond:"failed(ips, the auth log) && pyLike(ips.py, /set\\(/)",html:"A set has no order. Use a list and ask <code>if ip not in seen</code>."},{k:"if",cond:"failed(ips, two in one line) && pyLike(ips.py, /re\\.search/)",html:"<code>search</code> finds only the first one in a line. Take <code>findall</code>."},{k:"if",cond:"pyLike(ips.py, /\\(\\\\d\\{1,3\\}\\\\\\.\\)\\{3\\}/)",html:"With a group, <code>findall</code> gives you only the group. Write <code>(?:...)</code>."}],hints:["Search each line with <code>re.findall</code>. There can be more than one address in a line.","The pattern is four times <code>\\d{1,3}</code> with <code>\\.</code> between them and <code>\\b</code> at both ends. A list remembers what you have seen.","<code>for ip in re.findall(r&quot;\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b&quot;, line):</code>, then <code>if ip not in seen:</code> with <code>seen.append(ip)</code>. Print the list at the end."],learnHtml:"Addresses are what you search for most often: for a block list, for a question to a colleague, for a report. The point in the pattern needs a backslash. Without it, it stands for any character, and a time or a version number could slip in.",answer:{cmds:["exit()","cat > ips.py << 'EOF'","import re","import sys","","seen = []","with open(sys.argv[1]) as f:","    for line in f:",'        for ip in re.findall(r"\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b", line):',"            if ip not in seen:","                seen.append(ip)","for ip in seen:","    print(ip)","EOF","python3 ips.py logs/auth.log"]},titleHtml:"Write <code>ips.py FILE</code>: it prints every IPv4 address in a file, each one only once, in the order of the file"},{id:"failed",title:"Write `failed.py FILE`: for every failed password it prints time, account and address, like `01:02:42 admin 203.0.113.45`",type:"simulated_state",condition:"passes(failed)",see:{t:"Take parts out with groups",id:"s-take-parts-out-with-groups"},near:[{k:"if",cond:"pyerrLike(/'NoneType' object has no attribute 'group/) && failed(failed)",html:"Not every line fits, and then there is no hit. Ask <code>if hit:</code> first."},{k:"if",cond:"failed(failed, normal and invalid users) && !pyLike(failed.py, /invalid user/)",html:"For unknown accounts, the line says &quot;invalid user admin&quot;. Make these words optional: <code>(?:invalid user )?</code>."}],hints:["Three groups: the time, the account, the address. Between them may stand anything: <code>.*</code>.","The time is <code>(\\d\\d:\\d\\d:\\d\\d)</code>. The rest you know from the prompt. <code>hit = pattern.search(line)</code>, then <code>if hit:</code>.","The pattern: <code>(\\d\\d:\\d\\d:\\d\\d) .*Failed password for (?:invalid user )?(\\S+) from (\\S+)</code>. Then <code>print(*hit.groups())</code>."],learnHtml:"Out of long lines, make three columns. This is what the big log systems do all day: they call it <strong>parsing</strong>. Lines that do not fit give <code>None</code>, and you must expect that.",answer:{cmds:["cat > failed.py << 'EOF'","import re","import sys","",'pattern = re.compile(r"(\\d\\d:\\d\\d:\\d\\d) .*Failed password for (?:invalid user )?(\\S+) from (\\S+)")',"with open(sys.argv[1]) as f:","    for line in f:","        hit = pattern.search(line)","        if hit:","            time, user, address = hit.groups()","            print(time, user, address)","EOF","python3 failed.py logs/auth.log"]},titleHtml:"Write <code>failed.py FILE</code>: for every failed password it prints time, account and address, like <code>01:02:42 admin 203.0.113.45</code>"},{id:"redact",title:"`logs/app.log` should go to a supplier. Write `redact.py FILE`: it prints the file, and every value after `password=` and `token=` becomes `***`",detail:"In capitals too. Everything else stays as it is.",type:"simulated_state",condition:"passes(redact)",see:{t:"Replace",id:"s-replace"},near:[{k:"if",cond:"failed(redact, in a web address) && !failed(redact, capitals)",html:"<code>\\S+</code> also swallows <code>&amp;full=1</code>. Stop at the sign: <code>[^\\s&amp;]+</code>."},{k:"if",cond:"failed(redact, capitals)",html:"Somebody writes <code>Password=</code>. Add <code>flags=re.IGNORECASE</code>."},{k:"if",cond:`pyLike(redact.py, /,\\s*["']\\\\1=/)`,html:"The new text needs an <code>r</code> too: <code>r&quot;\\1=***&quot;</code>. Otherwise <code>\\1</code> is a control character."}],hints:["<code>re.sub</code> replaces every hit. Keep the word before the equals sign, and replace only the value.","The word goes into a group and comes back as <code>\\1</code>. The value ends at a space or at <code>&amp;</code>: <code>[^\\s&amp;]+</code>.","<code>re.sub(r&quot;(password|token)=[^\\s&amp;]+&quot;, r&quot;\\1=***&quot;, text, flags=re.IGNORECASE)</code>."],learnHtml:"Before a log goes to a supplier or into a ticket, the secrets have to go. Afterwards read the result with your own eyes. A secret that has left the house once must be changed, even when it was only in a log.",answer:{cmds:["cat > redact.py << 'EOF'","import re","import sys","","with open(sys.argv[1]) as f:","    text = f.read()",'print(re.sub(r"(password|token)=[^\\s&]+", r"\\1=***", text, flags=re.IGNORECASE), end="")',"EOF","python3 redact.py logs/app.log"]},titleHtml:"<code>logs/app.log</code> should go to a supplier. Write <code>redact.py FILE</code>: it prints the file, and every value after <code>password=</code> and <code>token=</code> becomes <code>***</code>",detailHtml:"In capitals too. Everything else stays as it is."},{id:"defang",title:"Write `defang.py` with `defang(text)`: `http://evil.example` becomes `hxxp://evil[.]example`",type:"simulated_state",condition:"passes(defang)",see:{t:"Replace",id:"s-replace"},near:[{k:"if",cond:"failed(defang, the end of a sentence) && !failed(defang, a link)",html:"The point at the end of a sentence should stay. Replace only points before a letter or digit: <code>\\.(?=\\w)</code>."},{k:"if",cond:`pyLike(defang.py, /re\\.sub\\(r?["']\\.["']/)`,html:"A point alone means every character. Write <code>\\.</code>."}],hints:["Two steps, two times <code>re.sub</code>: first <code>http</code>, then the points.","For the points: a point with a letter or digit behind it is <code>\\.(?=\\w)</code>. The replacement is <code>[.]</code>.","<code>text = re.sub(r&quot;http(s?)://&quot;, r&quot;hxxp\\1://&quot;, text)</code>, then <code>return re.sub(r&quot;\\.(?=\\w)&quot;, &quot;[.]&quot;, text)</code>."],learnHtml:"In a report about phishing, nobody should be able to click on the harmful link. So analysts write <code>hxxp</code> and put points in square brackets. This is called <strong>defanging</strong>. Programs can turn it back when they need the original.",answer:{cmds:["cat > defang.py << 'EOF'","import re","","","def defang(text):",'    text = re.sub(r"http(s?)://", r"hxxp\\1://", text)','    return re.sub(r"\\.(?=\\w)", "[.]", text)',"EOF","python3 defang.py"]},titleHtml:"Write <code>defang.py</code> with <code>defang(text)</code>: <code>http://evil.example</code> becomes <code>hxxp://evil[.]example</code>"},{id:"trusted",title:"`trusted.py` should accept only `web01.harbourline.lab`. It accepts `web01.harbourline.lab.evil.example` as well. Repair it",type:"simulated_state",condition:"passes(trusted)",see:{t:"Patterns that let too much through",id:"s-patterns-that-let-too-much-through"},near:[{k:"if",cond:"failed(trusted, another sign for the point) && !failed(trusted, more behind it)",html:"One hole is closed. The points still stand for any character: write <code>\\.</code>."},{k:"if",cond:"failed(trusted, more behind it) && !failed(trusted, another sign for the point)",html:"One hole is closed. But <code>match</code> does not look at the end. Use <code>fullmatch</code>."}],hints:["At the prompt: <code>from trusted import is_trusted</code>, then try names that should not work.","<code>match</code> looks only at the beginning. And what does a point mean in a pattern?","<code>re.fullmatch(r&quot;web01\\.harbourline\\.lab&quot;, host)</code>. Or without any pattern: <code>host == &quot;web01.harbourline.lab&quot;</code>."],learnHtml:"This check guards the ship list. An attacker needs no password, only a domain: he registers <code>evil.example</code> and names a computer <code>web01.harbourline.lab</code> in it. There are two holes in one short line.",answer:{cmds:[`python3 -c 'from trusted import *; print(is_trusted("web01.harbourline.lab.evil.example"))'`,"cat > trusted.py << 'EOF'","# Only our web server may ask for the ship list","import re","","","def is_trusted(host):",'    return bool(re.fullmatch(r"web01\\.harbourline\\.lab", host))',"EOF","python3 trusted.py"]},titleHtml:"<code>trusted.py</code> should accept only <code>web01.harbourline.lab</code>. It accepts <code>web01.harbourline.lab.evil.example</code> as well. Repair it"},{id:"address",title:"Start `address.py` and type 40 times the letter a and a `!`. Then repair the pattern, so that it always finishes",detail:"mary.oakley is good, mary..oakley is not.",type:"simulated_state",condition:"passes(address)",see:{t:"Patterns that never finish",id:"s-patterns-that-never-finish"},near:[{k:"if",cond:"failed(address, bad names) && !failed(address, 60 letters and a !)",html:"It is fast now, but it accepts too much. Two points in a row are not allowed, and an empty text neither."},{k:"if",cond:"failed(address, good names)",html:"<code>mary.oakley</code> must still work: a word, and then any number of times a point and a word."}],hints:["Try it: 40 times a, then <code>!</code>. The simulation stops it for you. Your real server would not.","Between two words there must be a point. Say it like that: a word, then any number of &quot;point and word&quot;.","<code>return bool(re.fullmatch(r&quot;\\w+(\\.\\w+)*&quot;, text))</code>."],learnHtml:"41 characters are enough to stop this program. In the pattern, a plus stands inside of a group with another plus. For 40 letters there are hundreds of billions of ways to cut them into pieces, and Python tries them all before it says no. This is <strong>ReDoS</strong>.",answer:{cmds:["echo aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa! | python3 address.py","cat > address.py << 'EOF'","# Checks the first part of a mail address: words with points between them","import re","","","def is_name(text):",'    return bool(re.fullmatch(r"\\w+(\\.\\w+)*", text))',"","",'if __name__ == "__main__":','    print(is_name(input("Name: ")))',"EOF","echo aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa! | python3 address.py"]},titleHtml:"Start <code>address.py</code> and type 40 times the letter a and a <code>!</code>. Then repair the pattern, so that it always finishes",detailHtml:"mary.oakley is good, mary..oakley is not."},{id:"search",title:"Write `search.py PATTERN FILE`: it prints matching lines with their numbers, like `3: text`. A broken pattern gives the message `bad pattern` and the exit code 2",type:"simulated_state",condition:"passes(search)",see:{t:"Five functions",id:"s-five-functions"},near:[{k:"if",cond:"failed(search, anchors work) && !failed(search, finds lines)",html:"Does your program use <code>pattern.search(line)</code>? <code>match</code> and a simple <code>in</code> do not do the same."},{k:"if",cond:"failed(search, a broken pattern) && !failed(search, finds lines)",html:"Put <code>re.compile(...)</code> into a <code>try</code>, catch <code>re.error</code>, and end with <code>sys.exit(2)</code>."}],hints:["<code>re.compile(sys.argv[1])</code> checks the pattern before you open the file.","<code>except re.error as error:</code>, print the message to <code>sys.stderr</code>, then <code>sys.exit(2)</code>.","After that, <code>enumerate(f, start=1)</code>, <code>if pattern.search(line):</code> and <code>print(f&quot;{number}: {line.rstrip()}&quot;)</code>."],learnHtml:"Your own <code>grep</code>. The pattern comes from a person, so it can be broken. A traceback would be rude: catch <code>re.error</code>, say what is wrong, and end with code 2. The real <code>grep</code> does the same.",answer:{cmds:["cat > search.py << 'EOF'","import re","import sys","","try:","    pattern = re.compile(sys.argv[1])","except re.error as error:",'    print("bad pattern:", error, file=sys.stderr)',"    sys.exit(2)","","with open(sys.argv[2]) as f:","    for number, line in enumerate(f, start=1):","        if pattern.search(line):",'            print(f"{number}: {line.rstrip()}")',"EOF","python3 search.py 'Accepted .* for \\w+' logs/auth.log"]},titleHtml:"Write <code>search.py PATTERN FILE</code>: it prints matching lines with their numbers, like <code>3: text</code>. A broken pattern gives the message <code>bad pattern</code> and the exit code 2"},{id:"tried",title:"How many different accounts did 203.0.113.45 try in `logs/auth.log`? Use your own tools",type:"answer_submitted",prompt:"Accounts",accept:["4","four"],see:{t:"Take parts out with groups",id:"s-take-parts-out-with-groups"},near:[{k:"ans",v:"6",html:"That is how often it failed. The question is about different accounts."},{k:"ans",v:"3",html:"There is one more at 01:04."}],hints:["<code>python3 failed.py logs/auth.log</code>, and look at the lines with this address.","You can send the output through a pipe: <code>| grep 203.0.113.45</code>. Count each account only once.","root, admin, oracle and ops: <strong>4</strong> different accounts."],learnHtml:"Many accounts from one address: somebody guesses names. Many addresses for one account: somebody wants exactly this one. The count tells you which attack you are looking at. Your two tools give the answer in a second.",answer:{v:"4"},titleHtml:"How many different accounts did 203.0.113.45 try in <code>logs/auth.log</code>? Use your own tools"}],flags:[],quiz:[{id:"q1",prompt:'Why do patterns in Python begin with an r, as in `r"\\d+"`?',options:["It makes the search faster, because the pattern is prepared","r stands for regex, and the module re does not work without it","In a raw string, Python leaves the backslashes alone"],correct:2,explanation:"Without the r, Python itself would read `\\b` as a control character before re ever sees it.",promptHtml:"Why do patterns in Python begin with an r, as in <code>r&quot;\\d+&quot;</code>?",optionsHtml:["It makes the search faster, because the pattern is prepared","r stands for regex, and the module re does not work without it","In a raw string, Python leaves the backslashes alone"],explHtml:"Without the r, Python itself would read <code>\\b</code> as a control character before re ever sees it."},{id:"q2",prompt:"What does `.*` in `<b>.*</b>` do with `<b>a</b> <b>c</b>`?",options:["It takes as much as it can, up to the last </b>","It finds a and c, as two separate results","It takes as little as it can, so only the letter a"],correct:0,explanation:"Quantifiers are greedy. `.*?` takes as little as possible, and `[^<]*` cannot run past the next sign <.",promptHtml:"What does <code>.*</code> in <code>&lt;b&gt;.*&lt;/b&gt;</code> do with <code>&lt;b&gt;a&lt;/b&gt; &lt;b&gt;c&lt;/b&gt;</code>?",optionsHtml:["It takes as much as it can, up to the last &lt;/b&gt;","It finds a and c, as two separate results","It takes as little as it can, so only the letter a"],explHtml:"Quantifiers are greedy. <code>.*?</code> takes as little as possible, and <code>[^&lt;]*</code> cannot run past the next sign &lt;."},{id:"q3",prompt:"Which one checks the whole text?",options:["re.match","re.findall","re.fullmatch","re.search"],correct:2,explanation:"`match` is only tied to the beginning, and `search` to nothing. For checks of input, take `fullmatch`.",promptHtml:"Which one checks the whole text?",optionsHtml:["re.match","re.findall","re.fullmatch","re.search"],explHtml:"<code>match</code> is only tied to the beginning, and <code>search</code> to nothing. For checks of input, take <code>fullmatch</code>."},{id:"q4",prompt:"What does `re.search` give when nothing fits?",options:["An empty text","None","An error"],correct:1,explanation:"So ask `if hit:` before you use `hit.group()`. Otherwise you get an AttributeError about NoneType.",promptHtml:"What does <code>re.search</code> give when nothing fits?",optionsHtml:["An empty text","None","An error"],explHtml:"So ask <code>if hit:</code> before you use <code>hit.group()</code>. Otherwise you get an AttributeError about NoneType."},{id:"q5",prompt:"What is ReDoS?",options:["A virus that hides in log files and deletes lines","A faster way to search, made for very large logs","Input that makes a bad pattern run nearly for ever"],correct:2,explanation:"Regular expression denial of service. Patterns like `(a+)+` have countless ways to split the same letters.",promptHtml:"What is ReDoS?",optionsHtml:["A virus that hides in log files and deletes lines","A faster way to search, made for very large logs","Input that makes a bad pattern run nearly for ever"],explHtml:"Regular expression denial of service. Patterns like <code>(a+)+</code> have countless ways to split the same letters."}],groups:[{title:"First patterns",checks:["nums","phone","groups","lazy"]},{title:"Tools for logs",checks:["ips","failed","redact","defang"]},{title:"Patterns as guards",checks:["trusted","address","search","tried"]}],walk:`<ol>
<li><code>len(re.findall(r&quot;\\d+&quot;, line))</code> is 12</li>
<li><code>re.findall(r&quot;\\b\\d{3}-\\d{4}\\b&quot;, phones)</code></li>
<li><code>re.search(r&quot;for (?:invalid user )?(\\S+) from (\\S+)&quot;, line).groups()</code></li>
<li><code>re.findall(r&#39;href=&quot;([^&quot;]*)&quot;&#39;, page)</code></li>
<li><code>ips.py</code>: <code>findall</code> with the pattern for addresses, and a list <code>seen</code></li>
<li><code>failed.py</code>: three groups, <code>if hit:</code></li>
<li><code>redact.py</code>: <code>re.sub(r&quot;(password|token)=[^\\s&amp;]+&quot;, r&quot;\\1=***&quot;, ...)</code></li>
<li><code>defang.py</code>: two times <code>re.sub</code></li>
<li><code>trusted.py</code>: <code>re.fullmatch(r&quot;web01\\.harbourline\\.lab&quot;, host)</code></li>
<li><code>address.py</code>: <code>re.fullmatch(r&quot;\\w+(\\.\\w+)*&quot;, text)</code></li>
<li><code>search.py</code>: <code>re.compile</code> in a <code>try</code>, <code>enumerate</code></li>
<li><code>python3 failed.py logs/auth.log</code>: root, admin, oracle and ops are 4</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to describe text with a pattern</li>
<li>How to take parts of a line out with groups</li>
<li>How to replace text, for example secrets</li>
<li>Which mistakes in patterns open doors</li>
</ul>
<h2 id="s-what-a-pattern-is">What a pattern is</h2>
<p>A <strong>regular expression</strong>, or regex, describes what a text looks like: &quot;three digits, a dash, four digits&quot;. You know patterns from <code>grep</code>. In Python the module is <code>re</code>.</p>
<pre><code class="language-python">import re
re.findall(r&quot;\\d+&quot;, &quot;berth 4, crane 12&quot;)      # [&#39;4&#39;, &#39;12&#39;]
</code></pre>
<p>Always write patterns as <strong>raw strings</strong> with an <code>r</code> in front. Otherwise Python changes some backslashes before <code>re</code> sees them.</p>
<h2 id="s-signs-in-a-pattern">Signs in a pattern</h2>
<p>Most signs stand for themselves. These have a meaning:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>.</code></td>
<td>Any one character, but no line end</td>
</tr>
<tr>
<td><code>\\d</code> <code>\\w</code> <code>\\s</code></td>
<td>A digit. A letter, digit or <code>_</code>. A space, tab or line end</td>
</tr>
<tr>
<td><code>\\D</code> <code>\\W</code> <code>\\S</code></td>
<td>The opposite of each</td>
</tr>
<tr>
<td><code>[abc]</code> <code>[a-f0-9]</code></td>
<td>One of these characters</td>
</tr>
<tr>
<td><code>[^&amp;]</code></td>
<td>One character that is <strong>not</strong> in the list</td>
</tr>
<tr>
<td><code>^</code> <code>$</code></td>
<td>The beginning, the end</td>
</tr>
<tr>
<td><code>\\b</code></td>
<td>The border of a word. It takes no character</td>
</tr>
<tr>
<td><code>a|b</code></td>
<td>a or b</td>
</tr>
<tr>
<td><code>\\.</code></td>
<td>A real point. A backslash takes the meaning away</td>
</tr>
</tbody></table></div>
<p><strong>Quantifiers</strong> say how often the thing before them may come:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>How often</th>
</tr>
</thead>
<tbody><tr>
<td><code>*</code></td>
<td>Any number, also zero</td>
</tr>
<tr>
<td><code>+</code></td>
<td>At least once</td>
</tr>
<tr>
<td><code>?</code></td>
<td>Once or not at all</td>
</tr>
<tr>
<td><code>{3}</code> <code>{1,3}</code></td>
<td>Exactly 3 times, 1 to 3 times</td>
</tr>
</tbody></table></div>
<p>Example: <code>\\b\\d{2}:\\d{2}\\b</code> finds <code>08:15</code>. An address like 10.20.4.31 is <code>\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b</code>. This also takes 999.1.1.1. For a real check, use the module <code>ipaddress</code>.</p>
<h2 id="s-five-functions">Five functions</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>re.search(p, text)</code></td>
<td>The first place that fits, or <code>None</code></td>
</tr>
<tr>
<td><code>re.match(p, text)</code></td>
<td>The same, but only at the beginning of the text</td>
</tr>
<tr>
<td><code>re.fullmatch(p, text)</code></td>
<td>Only if the <strong>whole</strong> text fits</td>
</tr>
<tr>
<td><code>re.findall(p, text)</code></td>
<td>A list of everything that fits</td>
</tr>
<tr>
<td><code>re.sub(p, new, text)</code></td>
<td>The text with every hit replaced</td>
</tr>
</tbody></table></div>
<p><code>re.compile(p)</code> prepares a pattern that you use often: then it is <code>pattern.search(line)</code>. A pattern with a mistake raises <code>re.error</code>.</p>
<h2 id="s-take-parts-out-with-groups">Take parts out with groups</h2>
<p>Round brackets make a <strong>group</strong>. What fits into it can be taken out:</p>
<pre><code class="language-python">hit = re.search(r&quot;user=(\\w+) port=(\\d+)&quot;, &quot;login user=lily port=2222 ok&quot;)
if hit:
    hit.group(1)       # &#39;lily&#39;
    hit.groups()       # (&#39;lily&#39;, &#39;2222&#39;)
    hit.group(0)       # &#39;user=lily port=2222&#39;, the whole hit
</code></pre>
<ul>
<li>Always ask <code>if hit:</code> first. Without a hit, <code>None.group()</code> is an error.</li>
<li><code>(?:...)</code> groups without taking out. <code>(?:very )?good</code> means that &quot;very &quot; may be missing.</li>
<li><code>(?P&lt;user&gt;\\w+)</code> gives the group a name. Then <code>hit[&quot;user&quot;]</code> works.</li>
<li>With <strong>one</strong> group, <code>findall</code> gives a list of what is inside of the group. With several, it gives tuples.</li>
</ul>
<p>A good pattern for a log line keeps the words around the interesting part: <code>for (\\S+) from (\\S+)</code>. The words are your handrails.</p>
<h2 id="s-greedy-and-lazy">Greedy and lazy</h2>
<p>Quantifiers are <strong>greedy</strong>: they take as much as they can.</p>
<pre><code class="language-python">text = &quot;say &#39;yes&#39; or &#39;no&#39;&quot;
re.findall(r&quot;&#39;.*&#39;&quot;, text)       # [&quot;&#39;yes&#39; or &#39;no&#39;&quot;]
re.findall(r&quot;&#39;.*?&#39;&quot;, text)      # [&quot;&#39;yes&#39;&quot;, &quot;&#39;no&#39;&quot;]
re.findall(r&quot;&#39;([^&#39;]*)&#39;&quot;, text)  # [&#39;yes&#39;, &#39;no&#39;]
</code></pre>
<p>With a <code>?</code> behind it, a quantifier becomes <strong>lazy</strong> and takes as little as possible. The third way is the best one: &quot;everything that is not a quote&quot;. It cannot run too far.</p>
<p>For real web pages, use a real parser like <code>html.parser</code>. HTML can be nested, and patterns cannot count.</p>
<h2 id="s-replace">Replace</h2>
<pre><code class="language-python">re.sub(r&quot;\\d&quot;, &quot;#&quot;, &quot;crane 12&quot;)                    # &#39;crane ##&#39;
re.sub(r&quot;(user)=\\w+&quot;, r&quot;\\1=someone&quot;, &quot;user=mary&quot;) # &#39;user=someone&#39;
</code></pre>
<p><code>\\1</code> in the new text is what the first group has found. With <code>flags=re.IGNORECASE</code>, capitals do not matter.</p>
<p><strong>Redaction</strong> means blacking out secrets before a file leaves your hands. Look at the result yourself: a pattern finds only what you thought of. <code>password=</code> is found, <code>pwd:</code> is not.</p>
<p><strong>Defanging</strong> makes harmful links in reports harmless, so that nobody clicks on them by accident: <code>hxxp://evil[.]example</code>. Analysts everywhere write them like that.</p>
<p><code>(?=...)</code> is a <strong>lookahead</strong>: it checks what comes next, without taking it. <code>\\.(?=\\w)</code> is a point before a letter or digit, but not the point at the end of a sentence.</p>
<h2 id="s-patterns-that-let-too-much-through">Patterns that let too much through</h2>
<p>A pattern that guards a door must be exact. Three classic mistakes:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mistake</th>
<th>Lets through</th>
<th>Better</th>
</tr>
</thead>
<tbody><tr>
<td><code>re.match(&quot;api.ship.lab&quot;, h)</code></td>
<td><code>api.ship.lab.evil.example</code></td>
<td><code>re.fullmatch</code></td>
</tr>
<tr>
<td>A point without a backslash</td>
<td><code>apixship.lab</code></td>
<td><code>\\.</code></td>
</tr>
<tr>
<td><code>^</code> and <code>$</code> with a list <code>a|b</code></td>
<td><code>^a|b$</code> is &quot;begins with a, or ends with b&quot;</td>
<td><code>^(?:a|b)$</code></td>
</tr>
</tbody></table></div>
<p>A detail: <code>$</code> also fits before a line end at the end of the text. <code>fullmatch</code> does not have this gap. And if you need no pattern, use none: <code>host == &quot;api.ship.lab&quot;</code> cannot be wrong.</p>
<h2 id="s-patterns-that-never-finish">Patterns that never finish</h2>
<p>Python tries every way to make a pattern fit. With <code>^(\\d+)*$</code> and the text <code>1111111111111111111111111111x</code> there are millions of ways to cut the row of ones into pieces. Every additional digit doubles the work. An attacker sends 60 characters, and your server is busy for years. This is <strong>ReDoS</strong>, number CWE-1333.</p>
<ul>
<li>Beware of a quantifier around another one: <code>(a+)+</code>, <code>(\\w+\\.?)+</code>, <code>(.*,)*</code>.</li>
<li>Say exactly what separates the pieces: <code>\\w+(\\.\\w+)*</code>. Between two words there <strong>must</strong> be a point, so there is only one way to cut.</li>
<li>Limit the length of the input before you search.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/howto/regex.html" target="_blank" rel="noopener noreferrer">Regular expression HOWTO, from the Python documentation</a></li>
<li><a href="https://docs.python.org/3.12/library/re.html" target="_blank" rel="noopener noreferrer">The module re</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/1333.html" target="_blank" rel="noopener noreferrer">CWE-1333: inefficient regular expressions</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-twoproblems",title:"Now they have two problems",story:`In 1997 the programmer Jamie Zawinski wrote: some people, when confronted with a problem, think "I know, I'll use regular expressions." Now they have two problems. The sentence is older and was about other tools first. It is quoted in every office where somebody stares at a pattern.`,clue:"Search for the word problem, in any text, with any function of `re`.",when:"replLike(/re\\.\\w+\\(.*problem/i) || tried(/re\\.\\w+\\(.*problem/i)",link:["The history of the sentence","https://blog.codinghorror.com/regular-expressions-now-you-have-two-problems/"],clueHtml:"Search for the word problem, in any text, with any function of <code>re</code>."},{id:"py-cloudflare",title:"27 minutes without a big part of the web",story:"On 2 July 2019 a new rule for the firewall of Cloudflare went around the world in seconds. It had a pattern with .*.*=.* in it. All processors ran at 100 percent, and millions of websites showed an error for 27 minutes. One pattern, no attacker.",clue:"Try a pattern with two times point and star in a row.",when:"replLike(/\\.\\*\\.\\*/) || tried(/\\.\\*\\.\\*/)",link:["What happened, told by Cloudflare","https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/"],clueHtml:"Try a pattern with two times point and star in a row."},{id:"py-zalgo",title:"You can't parse HTML with regex",story:"In 2009 somebody asked on Stack Overflow how to find HTML tags with a pattern. The most famous answer begins calmly, and with every line its author loses his mind a little more, until the letters themselves melt. It has thousands of votes, and it is locked so that nobody can repair it.",clue:"Try it anyway: search for a `<table>` with `re`.",when:"replLike(/re\\.\\w+\\(.*<\\/?(table|html|body|div|p|b|h1)\\b/i) || tried(/re\\.\\w+\\(.*<\\/?(table|html|body|div|p|b|h1)\\b/i)",link:["The answer","https://stackoverflow.com/questions/1732348/regex-match-open-tags-except-xhtml-self-contained-tags"],clueHtml:"Try it anyway: search for a <code>&lt;table&gt;</code> with <code>re</code>."}]},{schema_version:1,id:"10-json-csv-and-logs",title:"JSON, CSV and logs",summary:"Tools talk to each other in a few formats. Read inventories, staff lists and logs the way they are meant to be read, write files that others can use, and find the hour that somebody cut out of a log.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["python","json","csv","jsonl","datetime","logs","csv injection"],objectives:["Read and write JSON","Read and write CSV without breaking it","Count events in structured logs","Calculate with times"],standards:{mitre_attack:["T1070"],nist:["SP 800-92"],cwe:["CWE-1236"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,files:[{path:"/home/learner/hosts.json",age:1,content:`[
  {"name": "files01", "ip": "10.20.4.17", "owner": "ops", "patched": "2026-11-02", "ports": [22, 80, 445]},
  {"name": "web01", "ip": "10.20.4.20", "owner": "martin", "patched": "2026-08-14", "ports": [22, 80, 3389]},
  {"name": "api", "ip": "10.20.4.25", "owner": "paige", "patched": "2026-10-30", "ports": [80]},
  {"name": "backup01", "ip": "10.20.4.60", "owner": "ops", "patched": "2026-06-09", "ports": [21, 22, 873]}
]
`},{path:"/home/learner/settings.json",age:1,content:`{
  "host": "files01",
  "port": 8873,
  "interval": 15,
  "owners": ["ops", "paige"],
}
`},{path:"/home/learner/staff.csv",age:12,content:`name,account,room,admin,mfa
"Oakley, Mary",mary,12,no,yes
"Riley, Paige",paige,7,yes,yes
"Bright, Lily",lily,3,no,no
Martin,martin,7,yes,no
"Cooper ""Coop"" James",james,9,yes,no
`},{path:"/home/learner/logs/auth.log",age:.2,content:`Nov 18 01:02:11 files01 sshd[4105]: Failed password for root from 203.0.113.45 port 44905 ssh2
Nov 18 01:02:42 files01 sshd[4112]: Failed password for invalid user admin from 203.0.113.45 port 37252 ssh2
Nov 18 03:17:42 files01 sshd[4170]: Accepted password for martin from 198.51.100.23 port 50140 ssh2
Nov 18 07:58:10 files01 sshd[4302]: Accepted publickey for paige from 10.20.4.52 port 51822 ssh2
Nov 18 08:01:55 files01 sudo:    paige : TTY=pts/1 ; PWD=/home/paige ; USER=root ; COMMAND=/usr/bin/apt update
`},{path:"/home/learner/logs/api.jsonl",age:.2,content:`{"time": "2026-11-18T08:00:02Z", "path": "/v2/status", "status": 200, "ms": 12}
{"time": "2026-11-18T08:00:09Z", "path": "/v2/tickets", "status": 500, "ms": 2041}
{"time": "2026-11-18T08:01:14Z", "path": "/v2/hosts", "status": 200, "ms": 31}
{"time": "2026-11-18T08:01:50Z", "path": "/v2/tickets", "status": 502, "ms": 3000}
{"time": "2026-11-18T08:02:02Z", "path": "/v2/status", "status": 503, "ms": 8}
{"time": "2026-11-18T08:02:31Z", "path": "/v2/tickets", "status": 201, "ms": 55}
{"time": "2026-11-18T08:03:00Z", "path": "/v2/tickets", "status": 500, "ms": 1877}
{"time": "2026-11-18T08:03:20Z", "path": "/v2/nothing", "status": 404, "ms": 3}
`},{path:"/home/learner/logs/door.log",age:.2,content:`2026-11-17 22:04:10 gate north closed by mary
2026-11-17 22:31:55 round 1 all quiet
2026-11-17 23:02:07 round 2 all quiet
2026-11-17 23:31:12 round 3 all quiet
2026-11-18 00:01:40 round 4 all quiet
2026-11-18 02:46:40 round 9 all quiet
2026-11-18 03:16:02 round 10 all quiet
2026-11-18 03:47:31 round 11 all quiet
2026-11-18 04:15:00 gate north opened by lily
`}],python:{open:"hosts.json",tests:{old:{file:"old.py",title:"old.py DATE lists the servers without updates since that day",solution:`import json
import sys

with open("hosts.json") as f:
    hosts = json.load(f)

late = [h for h in hosts if h["patched"] < sys.argv[1]]
for h in sorted(late, key=lambda h: h["patched"]):
    print(h["patched"], h["name"])
`,cases:[{name:"since October",args:["2026-10-01"],has:["/^2026-06-09 backup01\\s*\\n2026-08-14 web01\\s*$/"],want:`2026-06-09 backup01
2026-08-14 web01`},{name:"other servers",args:["2026-11-01"],files:{"hosts.json":'[{"name": "b", "patched": "2026-10-31"}, {"name": "a", "patched": "2025-12-31"}, {"name": "c", "patched": "2026-11-01"}]'},has:["/^2025-12-31 a\\s*\\n2026-10-31 b\\s*$/"],want:`2025-12-31 a
2026-10-31 b`,say:"The oldest first. A server that was updated on the day itself is not late."}]},close:{file:"close.py",title:"close.py HOST PORT takes a port out of hosts.json",solution:`import json
import sys

name, port = sys.argv[1], int(sys.argv[2])
with open("hosts.json") as f:
    hosts = json.load(f)

for h in hosts:
    if h["name"] == name and port in h["ports"]:
        h["ports"].remove(port)

with open("hosts.json", "w") as f:
    json.dump(hosts, f, indent=2)
`,cases:[{name:"closes one port",args:["b","23"],files:{"hosts.json":'[{"name": "a", "ports": [22, 23]}, {"name": "b", "ports": [22, 23, 80]}]'},file:{path:"hosts.json",has:['/"a",\\s*"ports":\\s*\\[\\s*22,\\s*23\\s*\\]/','/"b",\\s*"ports":\\s*\\[\\s*22,\\s*80\\s*\\]/']},want:"a still has 22 and 23, b has 22 and 80, and hosts.json is still JSON",say:"Only the named server changes. Write with json.dump: str() makes single quotes, and that is not JSON."},{name:"a port that is not there",args:["a","443"],files:{"hosts.json":'[{"name": "a", "ports": [22]}]'},code:0,file:{path:"hosts.json",has:["/\\[\\s*22\\s*\\]/"]},want:"no error, and hosts.json as before"}]},nomfa:{file:"nomfa.py",title:"nomfa.py FILE lists administrators without a second factor",solution:`import csv
import sys

with open(sys.argv[1], newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        if row["admin"] == "yes" and row["mfa"] == "no":
            print(row["account"], "-", row["name"])
`,cases:[{name:"the staff list",args:["staff.csv"],has:['/^martin - Martin\\s*\\njames - Cooper "Coop" James\\s*$/'],want:`martin - Martin
james - Cooper "Coop" James`},{name:"columns in another order",args:["t.csv"],files:{"t.csv":`mfa,account,admin,name
no,ann,yes,"Lee, Ann"
yes,bob,yes,Bob
no,cy,no,Cy
`},has:["/^ann - Lee, Ann\\s*$/"],want:"ann - Lee, Ann",say:"Use the names of the columns, not their numbers."}]},logins:{file:"logins.py",title:"logins.py FILE writes logins.csv",solution:`import csv
import re
import sys

pattern = re.compile(r"(\\d\\d:\\d\\d:\\d\\d) .*(Failed|Accepted) \\w+ for (?:invalid user )?(\\S+) from (\\S+)")
with open(sys.argv[1]) as log, open("logins.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["time", "result", "account", "address"])
    for line in log:
        hit = pattern.search(line)
        if hit:
            writer.writerow(hit.groups())
`,cases:[{name:"the auth log",args:["logs/auth.log"],file:{path:"logins.csv",has:["/^time,result,account,address\\r?\\n01:02:11,Failed,root,203\\.0\\.113\\.45\\r?\\n01:02:42,Failed,admin,203\\.0\\.113\\.45\\r?\\n03:17:42,Accepted,martin,198\\.51\\.100\\.23\\r?\\n07:58:10,Accepted,paige,10\\.20\\.4\\.52\\r?\\n$/"]},want:"a first line time,result,account,address and four rows"},{name:"a name with a comma",args:["t.log"],files:{"t.log":`Nov 18 01:00:00 x sshd[1]: Failed password for invalid user a,b from 192.0.2.1 port 1 ssh2
`},file:{path:"logins.csv",has:['01:00:00,Failed,"a,b",192.0.2.1']},say:"An attacker may use a comma in a name. csv.writer puts such a value into quotes."}]},cells:{file:"cells.py",title:"safe_cell(text) stops formulas",solution:`def safe_cell(text):
    if text[:1] in ("=", "+", "-", "@", "\\t", "\\r"):
        return "'" + text
    return text
`,cases:[{name:"formulas",calls:[[`safe_cell('=1+1') == "'=1+1"`,"True"],[`safe_cell('@SUM(A1)') == "'@SUM(A1)"`,"True"],[`safe_cell('+4912') == "'+4912"`,"True"],[`safe_cell('-2+3') == "'-2+3"`,"True"]]},{name:"normal text",calls:[["safe_cell('martin')","martin"],["safe_cell('a=b')","a=b"]],say:"Only the first character counts."},{name:"an empty cell",calls:[["safe_cell('')","''"]],say:"text[0] is an error for an empty text."}]},errors:{file:"errors.py",title:"errors.py FILE counts server errors for every path",solution:`import json
import sys
from collections import Counter

counts = Counter()
with open(sys.argv[1]) as f:
    for line in f:
        if not line.strip():
            continue
        entry = json.loads(line)
        if entry["status"] >= 500:
            counts[entry["path"]] += 1
for path, number in counts.most_common():
    print(number, path)
`,cases:[{name:"the api log",args:["logs/api.jsonl"],has:["/^3 \\/v2\\/tickets\\s*\\n1 \\/v2\\/status\\s*$/"],want:`3 /v2/tickets
1 /v2/status`},{name:"an empty line in the file",args:["t.jsonl"],files:{"t.jsonl":`{"path": "/a", "status": 500}

{"path": "/b", "status": 499}
`},has:["/^1 \\/a\\s*$/"],want:"1 /a",say:"499 is not a server error. They begin at 500."}]},gaps:{file:"gaps.py",title:"gaps.py FILE MINUTES finds holes in a log",solution:`import sys
from datetime import datetime, timedelta

limit = timedelta(minutes=int(sys.argv[2]))
before = None
with open(sys.argv[1]) as f:
    for line in f:
        now = datetime.strptime(line[:19], "%Y-%m-%d %H:%M:%S")
        if before and now - before > limit:
            print(before, "->", now)
        before = now
`,cases:[{name:"over midnight",args:["t.log","60"],files:{"t.log":`2026-11-17 23:30:00 a
2026-11-18 00:15:00 b
2026-11-18 01:45:00 c
`},has:["/^2026-11-18 00:15:00 -> 2026-11-18 01:45:00\\s*$/"],want:"2026-11-18 00:15:00 -> 2026-11-18 01:45:00",say:"Between 23:30 and 00:15 are 45 minutes. With the date, Python knows that."},{name:"exactly the limit",args:["t.log","30"],files:{"t.log":`2026-11-18 01:00:00 a
2026-11-18 01:30:00 b
`},not:["->"],code:0,prints:!1,say:"Only more than the limit is a hole."}]}}}},checks:[{id:"owner",title:"Load `hosts.json` at the prompt with the module `json`. What is the address of the third host in the list?",type:"answer_submitted",prompt:"Address",accept:["10.20.4.25"],see:{t:"JSON",id:"s-json"},near:[{k:"ans",v:"10.20.4.60",html:"That is number 3 for Python, the fourth entry. It counts from 0."},{k:"ans",v:"10.20.4.20",html:"That is the second entry. The third one has the number 2."}],hints:["<code>python3</code>, then <code>import json</code>. The function that reads a file is <code>json.load</code>.","<code>hosts = json.load(open(&quot;hosts.json&quot;))</code>. Then the third entry, and from it the key <code>ip</code>.","<code>hosts[2][&quot;ip&quot;]</code> gives <strong>10.20.4.25</strong>."],learnHtml:"<strong>JSON</strong> becomes normal Python data: a list of dictionaries, in this case. After loading you can forget where it came from. The third entry has the number 2, as always.",answer:{v:"10.20.4.25"},titleHtml:"Load <code>hosts.json</code> at the prompt with the module <code>json</code>. What is the address of the third host in the list?"},{id:"badline",title:"Check `settings.json` with `python3 -m json.tool settings.json`. In which line does Python see the mistake?",type:"answer_submitted",prompt:"Line",accept:["5","6","line 6","line 5"],see:{t:"JSON",id:"s-json"},near:[{k:"ans",v:"1",html:"The first line is fine. Read the number after the word line."}],hints:["Type the command from the task, in the shell and not in Python.","The message has the form <code>...: line N column N (char N)</code>.","Python 3.12 stops at line <strong>6</strong>, where it finds a closing brace instead of the next entry. The comma that causes it stands at the end of line 5. Both count."],learnHtml:"Broken settings are a classic reason why a service does not start after a change. Python has a small checker on board. It says where it was when it could not go on. The mistake is often a little before that place.",answer:{v:"6"},titleHtml:"Check <code>settings.json</code> with <code>python3 -m json.tool settings.json</code>. In which line does Python see the mistake?"},{id:"fix",title:"Repair `settings.json` and check it again",type:"simulated_state",condition:'said(/json\\.tool\\s+(<\\s*)?\\S*settings\\.json/, /"owners": \\[/) && has(/home/learner/settings.json, /8873/)',see:{t:"JSON",id:"s-json"},near:[{k:"if",cond:'has(/home/learner/settings.json, /"paige"\\]\\n\\}/) && !typed(/json\\.tool.*settings/)',html:"The file looks right. Run the check again: <code>python3 -m json.tool settings.json</code>."},{k:"cmd",re:"^rm settings",fl:"",html:"Repair it, please. ShipSync needs these settings."}],hints:["Look at the end of line 5.","The comma after the last <code>]</code> has to go.","Remove it in the editor, or with <code>sed -i &#39;s/\\],$/]/&#39; settings.json</code>. Then check again."],learnHtml:"A comma means: something follows. After the last entry nothing follows. Python forgives this comma in its own lists, and JSON does not. So people who write Python make this mistake in JSON all the time.",answer:{cmds:["python3 -m json.tool settings.json","sed -i 's/\\],$/]/' settings.json","python3 -m json.tool settings.json"]},titleHtml:"Repair <code>settings.json</code> and check it again"},{id:"old",title:"Write `old.py DATE`: it reads `hosts.json` and prints date and name of all servers that were last patched before this day, the oldest first",type:"simulated_state",condition:"passes(old)",see:{t:"Dates as text",id:"s-dates-as-text"},near:[{k:"if",cond:"pyLike(old.py, /<= ?sys\\.argv/)",html:"A server that was patched on this very day is not late. Use <code>&lt;</code>."},{k:"if",cond:"pyLike(old.py, /json\\.loads\\(f\\)|json\\.loads\\(open/)",html:"For a file it is <code>json.load</code>, without the s."},{k:"if",cond:"failed(old, other servers) && !failed(old, since October)",html:"Sort by the date, and take the data from hosts.json."}],hints:["Load the list, keep the late ones, sort them by date, print.","The condition is <code>h[&quot;patched&quot;] &lt; sys.argv[1]</code>. Sort with <code>key=lambda h: h[&quot;patched&quot;]</code>.","<code>late = [h for h in hosts if h[&quot;patched&quot;] &lt; sys.argv[1]]</code>, then a loop over <code>sorted(late, key=lambda h: h[&quot;patched&quot;])</code> with <code>print(h[&quot;patched&quot;], h[&quot;name&quot;])</code>."],learnHtml:"Which servers have waited too long for their updates? Dates in the form year, month, day can be compared like text. This is a good reason to use this form everywhere, in names of files too.",answer:{cmds:["cat > old.py << 'EOF'","import json","import sys","",'with open("hosts.json") as f:',"    hosts = json.load(f)","",'late = [h for h in hosts if h["patched"] < sys.argv[1]]','for h in sorted(late, key=lambda h: h["patched"]):','    print(h["patched"], h["name"])',"EOF","python3 old.py 2026-10-01"]},titleHtml:"Write <code>old.py DATE</code>: it reads <code>hosts.json</code> and prints date and name of all servers that were last patched before this day, the oldest first"},{id:"close",title:"Write `close.py HOST PORT`: it removes a port from the list of this server and saves `hosts.json`. Then close 3389 on web01",type:"simulated_state",condition:'passes(close) && !has(/home/learner/hosts.json, /3389/) && has(/home/learner/hosts.json, /"873"|873/)',see:{t:"JSON",id:"s-json"},near:[{k:"if",cond:"passes(close) && has(/home/learner/hosts.json, /3389/)",html:"The tests pass. Now close the port for real: <code>python3 close.py web01 3389</code>."},{k:"if",cond:"failed(close, a port that is not there) && !failed(close, closes one port)",html:"<code>remove()</code> raises a ValueError when the port is not in the list. Ask <code>if port in h[&quot;ports&quot;]</code> first."},{k:"if",cond:"pyLike(close.py, /write\\(str\\(/)",html:"<code>str()</code> writes Python, with single quotes. Use <code>json.dump(hosts, f, indent=2)</code>."}],hints:["Find the server in a loop. Its ports are a list, and lists have <code>remove()</code>.","Ports in JSON are numbers, and arguments are text. So you need <code>int(sys.argv[2])</code>.","After the loop: <code>with open(&quot;hosts.json&quot;, &quot;w&quot;) as f:</code> and <code>json.dump(hosts, f, indent=2)</code>. Then run <code>python3 close.py web01 3389</code>."],learnHtml:"Load, change, save: that is how you maintain an inventory. Remote desktop on port 3389 has no business on a web server. Read everything before you open the file for writing, because mode <code>&quot;w&quot;</code> empties it at once.",answer:{cmds:["cat > close.py << 'EOF'","import json","import sys","","name, port = sys.argv[1], int(sys.argv[2])",'with open("hosts.json") as f:',"    hosts = json.load(f)","","for h in hosts:",'    if h["name"] == name and port in h["ports"]:','        h["ports"].remove(port)',"",'with open("hosts.json", "w") as f:',"    json.dump(hosts, f, indent=2)","EOF","python3 close.py web01 3389","cat hosts.json"]},titleHtml:"Write <code>close.py HOST PORT</code>: it removes a port from the list of this server and saves <code>hosts.json</code>. Then close 3389 on web01"},{id:"pieces",title:'How many pieces do you get from the line of Lily Bright in `staff.csv` with `line.split(",")`?',detail:"The file has 5 columns. That is the problem.",type:"answer_submitted",prompt:"Pieces",accept:["6","six"],see:{t:"CSV",id:"s-csv"},near:[{k:"ans",v:"5",html:"That is right for the table. But <code>split</code> does not know what quotes mean. Try it."}],hints:["Look at the line first: <code>grep lily staff.csv</code>.","Copy the line into Python, in single quotes, and call <code>.split(&quot;,&quot;)</code>. Count the pieces with <code>len()</code>.","The name breaks into two pieces, so there are <strong>6</strong> and not 5."],learnHtml:"The quick way is the wrong way here. &quot;Bright, Lily&quot; is one value with a comma inside. After <code>split(&quot;,&quot;)</code>, every column behind it has moved by one, and the room becomes the account. Nobody gets an error message.",answer:{v:"6"},titleHtml:"How many pieces do you get from the line of Lily Bright in <code>staff.csv</code> with <code>line.split(&quot;,&quot;)</code>?",detailHtml:"The file has 5 columns. That is the problem."},{id:"nomfa",title:"Write `nomfa.py FILE`: it prints account and name of every administrator without MFA, like `martin - Martin`",type:"simulated_state",condition:"passes(nomfa)",see:{t:"CSV",id:"s-csv"},near:[{k:"if",cond:"failed(nomfa, columns in another order) && !failed(nomfa, the staff list)",html:"Another file can have another order. Use <code>csv.DictReader</code> and the names of the columns."},{k:"if",cond:`pyLike(nomfa.py, /\\.split\\(["'],/)`,html:"Names with a comma break this. Let <code>csv.DictReader</code> read the file."}],hints:["<code>import csv</code>, open the file with <code>newline=&quot;&quot;</code>, and loop over <code>csv.DictReader(f)</code>.","Every row is a dictionary. All values are text: <code>row[&quot;admin&quot;] == &quot;yes&quot;</code>.","<code>if row[&quot;admin&quot;] == &quot;yes&quot; and row[&quot;mfa&quot;] == &quot;no&quot;:</code> with <code>print(row[&quot;account&quot;], &quot;-&quot;, row[&quot;name&quot;])</code>."],learnHtml:"Administrators without <strong>MFA</strong>, a second factor, are the first thing that attackers look for. So look for them first. With <code>DictReader</code> you use the names of the columns, and the program still works when somebody adds a new column.",answer:{cmds:["cat > nomfa.py << 'EOF'","import csv","import sys","",'with open(sys.argv[1], newline="", encoding="utf-8") as f:',"    for row in csv.DictReader(f):",'        if row["admin"] == "yes" and row["mfa"] == "no":','            print(row["account"], "-", row["name"])',"EOF","python3 nomfa.py staff.csv"]},titleHtml:"Write <code>nomfa.py FILE</code>: it prints account and name of every administrator without MFA, like <code>martin - Martin</code>"},{id:"logins",title:"Write `logins.py FILE`: it turns an auth log into `logins.csv` with the columns time, result, account, address",detail:"The result is Failed or Accepted.",type:"simulated_state",condition:"passes(logins)",see:{t:"CSV",id:"s-csv"},near:[{k:"if",cond:"failed(logins, the auth log) && pyLike(logins.py, /password for/)",html:"paige came in with a key: the log says &quot;Accepted publickey&quot;. Use <code>\\w+</code> in place of <code>password</code>."},{k:"if",cond:"failed(logins, a name with a comma) && !failed(logins, the auth log)",html:"Do not glue the columns yourself. <code>csv.writer</code> sets quotes where they are needed."}],hints:["You have the pattern from the last lab. There is one more group: <code>(Failed|Accepted)</code>.","Open two files: the log for reading, and <code>logins.csv</code> with <code>&quot;w&quot;, newline=&quot;&quot;</code>. First write the row with the names of the columns.","The pattern is <code>(\\d\\d:\\d\\d:\\d\\d) .*(Failed|Accepted) \\w+ for (?:invalid user )?(\\S+) from (\\S+)</code>. For each hit: <code>writer.writerow(hit.groups())</code>."],learnHtml:"Now the other way: from a log to a table that your boss can open. Let <code>csv.writer</code> do the quotes. An attacker may choose a user name with a comma, and with your own <code>&quot;,&quot;</code> in between, the columns would move.",answer:{cmds:["cat > logins.py << 'EOF'","import csv","import re","import sys","",'pattern = re.compile(r"(\\d\\d:\\d\\d:\\d\\d) .*(Failed|Accepted) \\w+ for (?:invalid user )?(\\S+) from (\\S+)")','with open(sys.argv[1]) as log, open("logins.csv", "w", newline="") as f:',"    writer = csv.writer(f)",'    writer.writerow(["time", "result", "account", "address"])',"    for line in log:","        hit = pattern.search(line)","        if hit:","            writer.writerow(hit.groups())","EOF","python3 logins.py logs/auth.log","cat logins.csv"]},titleHtml:"Write <code>logins.py FILE</code>: it turns an auth log into <code>logins.csv</code> with the columns time, result, account, address",detailHtml:"The result is Failed or Accepted."},{id:"cells",title:"Write `cells.py` with `safe_cell(text)`: a text that begins with `=`, `+`, `-` or `@` gets a `'` in front",type:"simulated_state",condition:"passes(cells)",see:{t:"When a cell is a formula",id:"s-when-a-cell-is-a-formula"},near:[{k:"if",cond:"failed(cells, an empty cell)",html:"An empty text has no first character. <code>text[:1]</code> works, <code>text[0]</code> does not. Also, <code>&quot;&quot; in &quot;=+-@&quot;</code> is True, so compare with a tuple."},{k:"if",cond:"pyLike(cells.py, /replace\\(/)",html:"<code>replace</code> changes signs in the middle too. Only the first character matters."}],hints:["Look at the first character of the text.","<code>text[:1]</code> gives the first character, and an empty text when there is none. Compare it with several values by using <code>in</code>.","<code>if text[:1] in (&quot;=&quot;, &quot;+&quot;, &quot;-&quot;, &quot;@&quot;):</code> with <code>return &quot;&#39;&quot; + text</code>, and below it <code>return text</code>."],learnHtml:"Somebody opens your export in a spreadsheet. If a user name begins with an equals sign, the program calculates instead of showing it. With <strong>CSV injection</strong>, a name in your log can attack your own colleague. One sign in front stops it.",answer:{cmds:["cat > cells.py << 'EOF'","def safe_cell(text):",'    if text[:1] in ("=", "+", "-", "@", "\\t", "\\r"):',`        return "'" + text`,"    return text","EOF","python3 cells.py"]},titleHtml:"Write <code>cells.py</code> with <code>safe_cell(text)</code>: a text that begins with <code>=</code>, <code>+</code>, <code>-</code> or <code>@</code> gets a <code>&#39;</code> in front"},{id:"errors",title:"`logs/api.jsonl` has one JSON object in each line. Write `errors.py FILE`: it counts answers with status 500 and higher for each path, like `3 /v2/tickets`",type:"simulated_state",condition:"passes(errors)",see:{t:"Logs with structure",id:"s-logs-with-structure"},near:[{k:"if",cond:"pyerrLike(/Extra data/) && failed(errors)",html:"The file is not one JSON object, but one per line. Use <code>json.loads(line)</code> in a loop."},{k:"if",cond:"failed(errors, an empty line in the file) && !failed(errors, the api log)",html:"An empty line is not JSON. Skip it: <code>if not line.strip(): continue</code>."}],hints:["Loop over the lines and use <code>json.loads(line)</code>, with an s, because it is text.","<code>Counter</code> from <code>collections</code> counts: <code>counts[entry[&quot;path&quot;]] += 1</code>. <code>most_common()</code> sorts.","<code>if entry[&quot;status&quot;] &gt;= 500:</code> count. Then <code>for path, number in counts.most_common():</code> with <code>print(number, path)</code>."],learnHtml:"Here every line is a complete JSON object. No pattern, no guessing: read the line and ask for the key. Status 500 and above means that the server failed. Which part of the service needs help first?",answer:{cmds:["cat > errors.py << 'EOF'","import json","import sys","from collections import Counter","","counts = Counter()","with open(sys.argv[1]) as f:","    for line in f:","        if not line.strip():","            continue","        entry = json.loads(line)",'        if entry["status"] >= 500:','            counts[entry["path"]] += 1',"for path, number in counts.most_common():","    print(number, path)","EOF","python3 errors.py logs/api.jsonl"]},titleHtml:"<code>logs/api.jsonl</code> has one JSON object in each line. Write <code>errors.py FILE</code>: it counts answers with status 500 and higher for each path, like <code>3 /v2/tickets</code>"},{id:"gaps",title:"Write `gaps.py FILE MINUTES`: it prints every place where more time than this lies between two lines, as `2026-11-18 00:15:00 -> 2026-11-18 01:45:00`",type:"simulated_state",condition:"passes(gaps)",see:{t:"Calculate with time",id:"s-calculate-with-time"},near:[{k:"if",cond:"pyLike(gaps.py, /\\.seconds/) && failed(gaps)",html:"<code>.seconds</code> forgets whole days. Compare with a <code>timedelta</code>, or use <code>.total_seconds()</code>."},{k:"if",cond:"pyerrLike(/unconverted data remains|does not match format/) && failed(gaps)",html:"Give <code>strptime</code> only the time, <code>line[:19]</code>, and check the signs in the format."},{k:"if",cond:"failed(gaps, exactly the limit)",html:"Use <code>&gt;</code> and not <code>&gt;=</code>: exactly 30 minutes is fine."}],hints:["The time stands in the first 19 characters: <code>line[:19]</code>.","<code>datetime.strptime(line[:19], &quot;%Y-%m-%d %H:%M:%S&quot;)</code> makes a time. Two times can be subtracted, and the result compares with <code>timedelta(minutes=...)</code>.","In the loop: <code>if before and now - before &gt; limit:</code> with <code>print(before, &quot;-&gt;&quot;, now)</code>, and at the end of each round <code>before = now</code>."],learnHtml:"A deleted line leaves no trace, but a regular rhythm shows it. Your program remembers the time of the line before and looks at the difference. <code>datetime</code> knows about midnight, months and leap years, so you do not have to.",answer:{cmds:["cat > gaps.py << 'EOF'","import sys","from datetime import datetime, timedelta","","limit = timedelta(minutes=int(sys.argv[2]))","before = None","with open(sys.argv[1]) as f:","    for line in f:",'        now = datetime.strptime(line[:19], "%Y-%m-%d %H:%M:%S")',"        if before and now - before > limit:",'            print(before, "->", now)',"        before = now","EOF","python3 gaps.py logs/door.log 45"]},titleHtml:"Write <code>gaps.py FILE MINUTES</code>: it prints every place where more time than this lies between two lines, as <code>2026-11-18 00:15:00 -&gt; 2026-11-18 01:45:00</code>"},{id:"hole",title:"The guard writes a line every 30 minutes. How many minutes are missing in the hole of `logs/door.log`? Subtract the two times",type:"answer_submitted",prompt:"Minutes",accept:["165","2:45:00","2:45"],see:{t:"Holes in a log",id:"s-holes-in-a-log"},near:[{k:"ans",v:"135",html:"That would be the time without the 30 minutes of a normal pause. Give the whole distance between the two lines."},{k:"ans",v:"245",html:"2:45 means 2 hours and 45 minutes. How many minutes are that?"}],hints:["Run <code>python3 gaps.py logs/door.log 45</code>. It prints the two times.","From 00:01:40 to 02:46:40. How many hours and minutes are that?","2 hours and 45 minutes, so <strong>165</strong> minutes."],learnHtml:"Rounds 5, 6, 7 and 8 are missing too. Somebody took lines out, or the guard slept. Now ask other sources: the camera, the alarm system, the copy of the log on another server. A hole is a question and not yet a proof.",answer:{v:"165"},titleHtml:"The guard writes a line every 30 minutes. How many minutes are missing in the hole of <code>logs/door.log</code>? Subtract the two times"}],flags:[],quiz:[{id:"q1",prompt:"What is wrong with `{'port': 22}` as JSON?",options:["JSON wants double quotes","The number must stand in quotes","JSON has no braces"],correct:0,explanation:"That is Python, not JSON. `json.dumps()` writes it correctly, `str()` does not.",promptHtml:"What is wrong with <code>{&#39;port&#39;: 22}</code> as JSON?",optionsHtml:["JSON wants double quotes","The number must stand in quotes","JSON has no braces"],explHtml:"That is Python, not JSON. <code>json.dumps()</code> writes it correctly, <code>str()</code> does not."},{id:"q2",prompt:"`json.load` and `json.loads`: what is the s for?",options:["Safe: it refuses data from strangers","String: it reads from a text, not a file","Slow: it checks every sign two times","Several: it reads many objects at once"],correct:1,explanation:"`load` and `dump` work with files, `loads` and `dumps` with text.",promptHtml:"<code>json.load</code> and <code>json.loads</code>: what is the s for?",optionsHtml:["Safe: it refuses data from strangers","String: it reads from a text, not a file","Slow: it checks every sign two times","Several: it reads many objects at once"],explHtml:"<code>load</code> and <code>dump</code> work with files, <code>loads</code> and <code>dumps</code> with text."},{id:"q3",prompt:'Why do you not read CSV with `split(",")`?',options:["split() is too slow for files with more than a few lines","Values in quotes may contain commas and line ends","split() works with spaces, but not with other signs"],correct:1,explanation:'`"Bright, Lily"` is one value. The module csv knows the rules for quotes.',promptHtml:"Why do you not read CSV with <code>split(&quot;,&quot;)</code>?",optionsHtml:["split() is too slow for files with more than a few lines","Values in quotes may contain commas and line ends","split() works with spaces, but not with other signs"],explHtml:"<code>&quot;Bright, Lily&quot;</code> is one value. The module csv knows the rules for quotes."},{id:"q4",prompt:"Why are times like 2026-11-18T08:00:02Z good for logs?",options:["They sort correctly as text, and Z stands for UTC","Nobody can forge them, because they end with a Z","They are short to write","They hide the time zone, so that logs look the same"],correct:0,explanation:"Year, month, day, hour: the biggest part comes first. That is ISO 8601.",promptHtml:"Why are times like 2026-11-18T08:00:02Z good for logs?",optionsHtml:["They sort correctly as text, and Z stands for UTC","Nobody can forge them, because they end with a Z","They are short to write","They hide the time zone, so that logs look the same"],explHtml:"Year, month, day, hour: the biggest part comes first. That is ISO 8601."},{id:"q5",prompt:"What does a hole in a log tell you?",options:["It is a question: a crash, a pause, or deleted lines","Nothing at all, because every log has some holes","Somebody has broken in and deleted lines, for certain"],correct:0,explanation:"Compare with other sources before you accuse somebody. Copies on another server show what is missing.",promptHtml:"What does a hole in a log tell you?",optionsHtml:["It is a question: a crash, a pause, or deleted lines","Nothing at all, because every log has some holes","Somebody has broken in and deleted lines, for certain"],explHtml:"Compare with other sources before you accuse somebody. Copies on another server show what is missing."}],groups:[{title:"JSON",checks:["owner","badline","fix","old","close"]},{title:"CSV",checks:["pieces","nomfa","logins","cells"]},{title:"Logs and time",checks:["errors","gaps","hole"]}],walk:`<ol>
<li><code>json.load(open(&quot;hosts.json&quot;))[2][&quot;ip&quot;]</code>: 10.20.4.25</li>
<li><code>python3 -m json.tool settings.json</code>: it names the line</li>
<li>Remove the comma after the last entry</li>
<li><code>old.py</code>: compare the dates as text, sort by <code>patched</code></li>
<li><code>close.py</code>: load, <code>h[&quot;ports&quot;].remove(port)</code>, dump. Then <code>python3 close.py web01 3389</code></li>
<li><code>split(&quot;,&quot;)</code> makes 6 pieces, because of the comma in the name</li>
<li><code>nomfa.py</code>: <code>csv.DictReader</code></li>
<li><code>logins.py</code>: your pattern and <code>csv.writer</code></li>
<li><code>cells.py</code>: <code>text[:1] in (&quot;=&quot;, &quot;+&quot;, &quot;-&quot;, &quot;@&quot;)</code></li>
<li><code>errors.py</code>: <code>json.loads(line)</code> and <code>Counter</code></li>
<li><code>gaps.py</code>: <code>strptime(line[:19], ...)</code> and the line before</li>
<li>From 00:01:40 to 02:46:40 are 165 minutes</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to read and write JSON, the language of web services</li>
<li>How to read and write CSV without breaking it</li>
<li>How to work with logs that have one JSON object per line</li>
<li>How to calculate with dates and times</li>
</ul>
<h2 id="s-json">JSON</h2>
<p><strong>JSON</strong> is text that describes data. Nearly every web service and cloud tool speaks it. It looks like Python, with small differences:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Python</th>
<th>JSON</th>
</tr>
</thead>
<tbody><tr>
<td><code>{&quot;ship&quot;: &quot;Petrel&quot;}</code></td>
<td><code>{&quot;ship&quot;: &quot;Petrel&quot;}</code>, always with <strong>double</strong> quotes</td>
</tr>
<tr>
<td><code>[1, 2]</code>, and tuples</td>
<td><code>[1, 2]</code></td>
</tr>
<tr>
<td><code>True</code>, <code>False</code></td>
<td><code>true</code>, <code>false</code></td>
</tr>
<tr>
<td><code>None</code></td>
<td><code>null</code></td>
</tr>
<tr>
<td>A comma after the last entry is fine</td>
<td><strong>Not allowed</strong></td>
</tr>
<tr>
<td><code># comment</code></td>
<td>No comments at all</td>
</tr>
</tbody></table></div>
<p>The module <code>json</code> translates in both directions:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>Direction</th>
</tr>
</thead>
<tbody><tr>
<td><code>json.load(file)</code></td>
<td>File to Python</td>
</tr>
<tr>
<td><code>json.loads(text)</code></td>
<td>Text to Python. The s means string</td>
</tr>
<tr>
<td><code>json.dump(data, file, indent=2)</code></td>
<td>Python to file</td>
</tr>
<tr>
<td><code>json.dumps(data)</code></td>
<td>Python to text</td>
</tr>
</tbody></table></div>
<pre><code class="language-python">import json

with open(&quot;ship.json&quot;) as f:
    ship = json.load(f)
print(ship[&quot;crew&quot;][0][&quot;name&quot;])
</code></pre>
<p>Read long paths from left to right: from <code>ship</code> take <code>crew</code>, from this list the first one, and from it the <code>name</code>. <code>indent=2</code> writes it so that people can read it.</p>
<p>To check a file, use the shell: <code>python3 -m json.tool ship.json</code> prints it neatly, or tells you the line with the mistake. In a program, a broken text raises <code>json.JSONDecodeError</code>.</p>
<p>To change a JSON file: load it, change the data in Python, write it again. Open the file for writing only <strong>after</strong> you have read it, because mode <code>&quot;w&quot;</code> empties it.</p>
<h2 id="s-dates-as-text">Dates as text</h2>
<p>Write dates as <code>2026-11-18</code>: year, month, day. Then the order of the text is the order of the time, and <code>&quot;2026-06-09&quot; &lt; &quot;2026-10-01&quot;</code> is right without any calculation. This is the international standard <strong>ISO 8601</strong>. With <code>09.06.2026</code> it does not work.</p>
<h2 id="s-csv">CSV</h2>
<p><strong>CSV</strong> is a table as text: one line per row, commas between the values. Every spreadsheet can read it. The first line often has the names of the columns.</p>
<pre><code>berth,ship,note
1,Petrel,&quot;heavy, needs crane 2&quot;
2,Northwind,&quot;called &quot;&quot;the old lady&quot;&quot;&quot;
</code></pre>
<p>A value with a comma stands in quotes. A quote inside of a value is written twice. So <code>split(&quot;,&quot;)</code> breaks such lines. The module <code>csv</code> knows the rules:</p>
<pre><code class="language-python">import csv

with open(&quot;berths.csv&quot;, newline=&quot;&quot;) as f:
    for row in csv.DictReader(f):
        print(row[&quot;ship&quot;], row[&quot;note&quot;])
</code></pre>
<p><code>DictReader</code> gives you a dictionary for each row, with the names from the first line. All values are text. <code>newline=&quot;&quot;</code> belongs to every CSV file that you open: the module takes care of the line ends itself.</p>
<p>To write:</p>
<pre><code class="language-python">with open(&quot;out.csv&quot;, &quot;w&quot;, newline=&quot;&quot;) as f:
    writer = csv.writer(f)
    writer.writerow([&quot;berth&quot;, &quot;ship&quot;])
    writer.writerow([1, &quot;Petrel&quot;])
</code></pre>
<h3 id="s-when-a-cell-is-a-formula">When a cell is a formula</h3>
<p>A spreadsheet treats a cell that begins with <code>=</code>, <code>+</code>, <code>-</code> or <code>@</code> as a formula. If an attacker can choose a name that ends up in your export, he can put a formula there. Whoever opens the file runs it. This is <strong>CSV injection</strong>, number CWE-1236. The usual protection: put a single quote <code>&#39;</code> in front of such values. Then the spreadsheet shows them as text.</p>
<h2 id="s-logs-with-structure">Logs with structure</h2>
<p>In old logs, every program has its own sentences, and you need patterns to read them. New programs often write <strong>JSON Lines</strong>: one complete JSON object in each line. The file ending is often <code>.jsonl</code>.</p>
<pre><code class="language-python">for line in f:
    entry = json.loads(line)
    if entry[&quot;ms&quot;] &gt; 1000:
        print(entry[&quot;path&quot;])
</code></pre>
<p><code>json.load(f)</code> for the whole file does not work here: it expects one object and complains about <code>Extra data</code>.</p>
<p><code>Counter</code> from the module <code>collections</code> counts for you:</p>
<pre><code class="language-python">from collections import Counter

counts = Counter()
counts[&quot;root&quot;] += 1              # begins at 0 by itself
counts.most_common(3)            # the three highest, as pairs
</code></pre>
<p>The status of a web answer says who made the mistake: 400 to 499 is the visitor, 500 to 599 is the server.</p>
<h2 id="s-calculate-with-time">Calculate with time</h2>
<pre><code class="language-python">from datetime import datetime, timedelta

start = datetime.strptime(&quot;2026-11-18 08:15:00&quot;, &quot;%Y-%m-%d %H:%M:%S&quot;)
end = datetime.fromisoformat(&quot;2026-11-18T09:45:30&quot;)
print(end - start)                       # 1:30:30
print(end - start &gt; timedelta(hours=1))  # True
print(start.strftime(&quot;%H:%M&quot;))           # 08:15
</code></pre>
<ul>
<li><code>strptime</code> <strong>p</strong>arses text into a time. <code>strftime</code> <strong>f</strong>ormats a time as text.</li>
<li><code>%Y</code> year, <code>%m</code> month, <code>%d</code> day, <code>%H</code> hour, <code>%M</code> minute, <code>%S</code> second, <code>%b</code> a short month like Nov.</li>
<li>The difference of two times is a <code>timedelta</code>. <code>.total_seconds()</code> gives a number.</li>
</ul>
<p>Two traps: logs of different servers can be in different time zones, so write and compare in UTC. And the classic <code>Nov 18 03:17:42</code> has no year, so Python takes 1900.</p>
<h2 id="s-holes-in-a-log">Holes in a log</h2>
<p>Attackers like to remove their traces. MITRE calls it &quot;Indicator Removal&quot;, T1070. A deleted line cannot be seen, but regular messages betray it: if a program writes every 30 minutes and is silent for hours, something has happened. It can also be a restart or a power cut. So a hole is a question, not a proof. The best protection is to send logs to another server at once.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/library/json.html" target="_blank" rel="noopener noreferrer">json in the Python documentation</a></li>
<li><a href="https://docs.python.org/3.12/library/csv.html" target="_blank" rel="noopener noreferrer">csv in the Python documentation</a></li>
<li><a href="https://docs.python.org/3.12/library/datetime.html#strftime-and-strptime-format-codes" target="_blank" rel="noopener noreferrer">All signs for strptime and strftime</a></li>
<li><a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener noreferrer">OWASP: CSV injection</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-nullisland",title:"The busiest place that does not exist",story:"When a program has no position, it often writes 0 and 0. On the map, that is a point in the Atlantic, south of Ghana. So photos, parcels and stolen phones pile up there. People who make maps call it Null Island, and drew a flag for it. In reality, there is only a buoy.",clue:"Let `json.loads` read the word that JSON uses for nothing.",when:"replLike(/loads\\(.*\\bnull\\b/) || tried(/loads\\(.*\\bnull\\b/)",link:["Null Island","https://en.wikipedia.org/wiki/Null_Island"],clueHtml:"Let <code>json.loads</code> read the word that JSON uses for nothing."},{id:"py-vancouver",title:"The stock exchange that lost its small change",story:"In 1982 the stock exchange of Vancouver began a new index at 1000 points. After every trade, the computer cut the last digits off and did not round. Prices went up, but the index sank to 524 in 22 months. When somebody calculated it again, it jumped to 1098 over a weekend.",clue:"Cut a number with `int()`, for example 3.99, and compare with `round()`.",when:"replLike(/\\bint\\(\\s*-?\\d*\\.\\d+/) || tried(/\\bint\\(\\s*-?\\d*\\.\\d+/)",link:["Vancouver Stock Exchange","https://en.wikipedia.org/wiki/Vancouver_Stock_Exchange"],clueHtml:"Cut a number with <code>int()</code>, for example 3.99, and compare with <code>round()</code>."},{id:"py-friday",title:"The missing Friday",story:"The islands of Samoa went to bed on Thursday, 29 December 2011, and woke up on Saturday. They had moved to the other side of the date line, to have the same weekend as their neighbours. Whoever writes a program that adds one day should think of 30 December 2011 in Samoa.",clue:"Which weekday was 30 December 2011? Ask `datetime`.",when:"replLike(/2011, *12, *(29|30|31)|2011-12-(29|30|31)/) || tried(/2011, *12, *(29|30|31)|2011-12-(29|30|31)/)",link:["Time in Samoa","https://en.wikipedia.org/wiki/Time_in_Samoa"],clueHtml:"Which weekday was 30 December 2011? Ask <code>datetime</code>."}]},{schema_version:1,id:"11-bytes-and-hashes",title:"Bytes and hashes",summary:"Below every text are bytes. Look at files without trusting their names, peel off encodings, break a toy cipher, check files with hashes, and store passwords the way it should be done.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["python","bytes","hex","base64","xor","sha256","hashlib","pbkdf2"],objectives:["Change between text and bytes and hex and Base64","Recognise files by their first bytes","Find changed files with checksums","Store passwords with salt and a slow function"],standards:{mitre_attack:["T1036.008","T1027","T1110.002"],nist:["SP 800-63B","FIPS 180-4"],cwe:["CWE-261","CWE-759","CWE-916"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,files:[{path:"/home/learner/notes.txt",age:1,content:`Found in a script of an old printer server:

hex:    48 61 72 62 6f 75 72 20 53 68 69 70 53 79 6e 63
header: Authorization: Basic cHJpbnRlcjpwYXBlci1qYW0tODg=
`},{path:"/home/learner/layers.txt",age:1,content:`Vmtkb2JFbElRbWhqTTA0ellqTkthMGxIT1cxSlNGSnZXbE5DYjFsWVNtbGlNMVo1U1VkNGNGb3lhREJoUnpreFl6SlZaMkZZVFRaSlIyUjVXbGRXZFV4WFduTlpXRTV2
`},{path:"/home/learner/secret.txt",age:1,content:`173f3f2e7a3b2e7a39283b343f7a687a3b3c2e3f287a2e323f7a363b292e7a2932332a747a182833343d7a2e323f7a38362f3f7a3c35363e3f2874
`},{path:"/home/learner/downloads/manual.pdf",age:4,binary:!0,b64:"JVBERi0xLjcKJeLjz9MKMSAwIG9iago="},{path:"/home/learner/downloads/invoice.pdf",age:1,binary:!0,b64:"f0VMRgIBAQAAAAAAAAAAAAMAPgBoYXJtbGVzcyBzYW1wbGUgZm9yIHRyYWluaW5nLCBpdCBkb2VzIG5vdGhpbmcA"},{path:"/home/learner/downloads/crane.png",age:9,binary:!0,b64:"iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAAA="},{path:"/home/learner/downloads/ships.zip",age:9,binary:!0,b64:"UEsDBBQAAAAIAHNoaXBzLmNzdg=="},{path:"/home/learner/checksums.txt",age:30,content:`20f057437013e06164a14ced5d4c4540a41f1b53cdacadd0be60bc5869584540  release/README.txt
359575608bb4bffe9889ee3b4809303c41c3778114be87b13053e9b3d24d700c  release/shipsync.py
b139ae887e30bff95310970eefdb3ee84a8e955ef4594b9efa95d35ccc405c38  release/ship.conf
`},{path:"/home/learner/release/README.txt",age:30,content:`ShipSync copies the ship list to all depots every 15 minutes.
`},{path:"/home/learner/release/shipsync.py",age:1,content:`# ShipSync 2.14
HOST = "203.0.113.45"
PORT = 8873
`},{path:"/home/learner/release/ship.conf",age:30,content:`interval = 15
`},{path:"/home/learner/words.txt",age:90,content:`berth
harbour123
anchor
lighthouse
seagull
captain
container
northwind
tide2026
shipping
cargo
crane
buoy
compass
petrel
foghorn
mainsail
starboard
knots
pilot
`},{path:"/home/learner/account.txt",age:2,content:`Training account: dockhand
SHA-256 of the password, without salt:
3801c08b00027f37fa51f0f4bec7cf0b86d75a12a2fd0bd0afb7afd3bdc6e31c
`}],python:{open:"notes.txt",tests:{magic:{file:"magic.py",title:"magic.py FILE says what a file really is",solution:`import sys

SIGNS = {
    b"%PDF-": "PDF",
    b"\\x89PNG": "PNG",
    b"PK\\x03\\x04": "ZIP",
    b"\\x7fELF": "ELF",
}

with open(sys.argv[1], "rb") as f:
    start = f.read(8)

for sign, name in SIGNS.items():
    if start.startswith(sign):
        print(name)
        break
else:
    print("unknown")
`,cases:[{name:"a PNG with a wrong name",args:["t.txt"],files:{"t.txt":{b64:"iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAAA="}},has:["/^PNG\\s*$/"],want:"PNG",say:"Read the first bytes. The name says nothing."},{name:"a ZIP",args:["t.dat"],files:{"t.dat":{b64:"UEsDBBQAAAAIAHNoaXBzLmNzdg=="}},has:["/^ZIP\\s*$/"],want:"ZIP"},{name:"a PDF",args:["t.dat"],files:{"t.dat":{b64:"JVBERi0xLjcKJeLjz9MKMSAwIG9iago="}},has:["/^PDF\\s*$/"],want:"PDF",say:'Open the file with "rb". Real files are not valid UTF-8.'},{name:"an ELF program",args:["t.dat"],files:{"t.dat":{b64:"f0VMRgIBAQAAAAAAAAAAAAMAPgBoYXJtbGVzcyBzYW1wbGUgZm9yIHRyYWluaW5nLCBpdCBkb2VzIG5vdGhpbmcA"}},has:["/^ELF\\s*$/"],want:"ELF"},{name:"something else",args:["t.dat"],files:{"t.dat":`hello
`},has:["/^unknown\\s*$/i"],want:"unknown"}]},xor:{file:"xor.py",title:"xor(data, key) combines every byte with a key",solution:`def xor(data, key):
    return bytes(byte ^ key for byte in data)
`,cases:[{name:"encrypts",calls:[["xor(b'ship', 1)","b'rihq'"]]},{name:"and back again",calls:[["xor(xor(b'crane 2', 90), 90)","b'crane 2'"],["xor(b'', 7)","b''"]],say:"The same key a second time gives the old text back."}]},sum:{file:"sum.py",title:"sum.py FILE prints its SHA-256, as sha256sum does",solution:`import hashlib
import sys

digest = hashlib.sha256()
with open(sys.argv[1], "rb") as f:
    while piece := f.read(65536):
        digest.update(piece)
print(digest.hexdigest(), "", sys.argv[1])
`,cases:[{name:"a text",args:["a.txt"],files:{"a.txt":`alpha
`},has:["/^b6a98d9ce9a2d9149288fa3df42d377c3e42737afdcdaf714e33c0a100b51060 +a\\.txt\\s*$/"],want:"b6a98d9ce9a2d9149288fa3df42d377c3e42737afdcdaf714e33c0a100b51060  a.txt"},{name:"bytes that are no text",args:["t.png"],files:{"t.png":{b64:"iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAAA="}},has:["/^[0-9a-f]{64} +t\\.png\\s*$/"],code:0,want:"64 hex digits and the name",say:'Open the file with "rb".'}]},verify:{file:"verify.py",title:"verify.py LIST checks files against a list of hashes",solution:`import hashlib
import sys
from pathlib import Path

bad = 0
for line in Path(sys.argv[1]).read_text().splitlines():
    wanted, name = line.split(maxsplit=1)
    path = Path(name)
    if not path.exists():
        result = "MISSING"
    elif hashlib.sha256(path.read_bytes()).hexdigest() == wanted:
        result = "OK"
    else:
        result = "CHANGED"
    print(f"{name}: {result}")
    if result != "OK":
        bad += 1
sys.exit(1 if bad else 0)
`,cases:[{name:"all is well",args:["l.txt"],files:{"a.txt":`alpha
`,"b.txt":`beta
`,"l.txt":`b6a98d9ce9a2d9149288fa3df42d377c3e42737afdcdaf714e33c0a100b51060  a.txt
f2c82decdd7181cf98945929a62598db7e6b477e11f6e0eb0ae97020eff151ad  b.txt
`},has:["/^a\\.txt: OK\\s*\\nb\\.txt: OK\\s*$/"],code:0,want:`a.txt: OK
b.txt: OK`},{name:"changed and missing",args:["l.txt"],files:{"a.txt":`alpha!
`,"l.txt":`b6a98d9ce9a2d9149288fa3df42d377c3e42737afdcdaf714e33c0a100b51060  a.txt
f2c82decdd7181cf98945929a62598db7e6b477e11f6e0eb0ae97020eff151ad  b.txt
`},has:["/^a\\.txt: CHANGED\\s*\\nb\\.txt: MISSING\\s*$/"],code:"fail",want:`a.txt: CHANGED
b.txt: MISSING, and an exit code that is not 0`,say:"Scripts look at the exit code. Not all OK means not 0."}]},store:{file:"store.py",title:"hash_password() and check_password() for real use",solution:`import hashlib
import hmac
import os

ROUNDS = 100_000


def slow_hash(password, salt):
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ROUNDS)


def hash_password(password):
    salt = os.urandom(16)
    return salt.hex() + "$" + slow_hash(password, salt).hex()


def check_password(password, stored):
    salt, wanted = stored.split("$")
    return hmac.compare_digest(slow_hash(password, bytes.fromhex(salt)), bytes.fromhex(wanted))
`,cases:[{name:"the right password",calls:[["check_password('blue crane', hash_password('blue crane'))","True"]]},{name:"a wrong password",calls:[["check_password('Blue crane', hash_password('blue crane'))","False"],["check_password('', hash_password('blue crane'))","False"]]},{name:"a new salt each time",calls:[["hash_password('blue crane') == hash_password('blue crane')","False"]],say:"Two people with the same password must not have the same entry."},{name:"the password is not in it",calls:[["'crane' in str(hash_password('blue crane'))","False"]]}]}}}},checks:[{id:"count",title:"How many bytes does the name `Chloë` need in UTF-8? It has 5 letters",type:"answer_submitted",prompt:"Bytes",accept:["6","six"],see:{t:"Text and bytes",id:"s-text-and-bytes"},near:[{k:"ans",v:"5",html:"These are the letters. How many bytes? Use <code>encode()</code>."},{k:"ans",v:"10",html:"That would be two bytes for every letter. UTF-8 needs two only for ë."}],hints:["A text has a method that turns it into bytes.","<code>&quot;Chloë&quot;.encode()</code> shows them. <code>len()</code> counts them.","<code>len(&quot;Chloë&quot;.encode())</code> is <strong>6</strong>: four plain letters and two bytes for ë. You can type ë as <code>\\u00eb</code> if your keyboard has none."],learnHtml:"For people, <code>Chloë</code> has 5 letters. On the disk it is longer, because UTF-8 needs two bytes for ë. Forms that count letters and databases that count bytes disagree about this, and names get cut off.",answer:{v:"6"},titleHtml:"How many bytes does the name <code>Chloë</code> need in UTF-8? It has 5 letters"},{id:"hex",title:"Turn the hex numbers from `notes.txt` into text at the prompt",type:"simulated_state",condition:"replOutLike(/^b?'?Harbour ShipSync'?\\s*$/)",see:{t:"Hex",id:"s-hex"},near:[{k:"cmd",re:"^hex\\(",fl:"",html:"<code>hex()</code> turns a number into hex digits. You need the other way: <code>bytes.fromhex(&quot;...&quot;)</code>."}],hints:["<code>cat notes.txt</code> shows the numbers. In Python, <code>bytes</code> has a function for them.","It is <code>bytes.fromhex(&quot;...&quot;)</code>. Spaces between the numbers are allowed.","Type <code>bytes.fromhex(&quot;48 61 72 62 6f 75 72 20 53 68 69 70 53 79 6e 63&quot;).decode()</code>."],learnHtml:"Two hex digits are one byte. Tools for networks, disks and malware all show data like this. With some practice you will see at a glance that <code>48 61 72 62</code> could be text: small letters lie between 61 and 7a.",answer:{cmds:["cat notes.txt","python3",'bytes.fromhex("48 61 72 62 6f 75 72 20 53 68 69 70 53 79 6e 63").decode()']},titleHtml:"Turn the hex numbers from <code>notes.txt</code> into text at the prompt"},{id:"basic",title:"`notes.txt` also has a header from a web request. Decode the Base64 in it. What is the password of the printer?",type:"answer_submitted",prompt:"Password",accept:["paper-jam-88"],see:{t:"Base64",id:"s-base64"},near:[{k:"ans",v:"printer",html:"That is the name of the account. The password stands behind the colon."},{k:"ans",v:"printer:paper-jam-88",html:"Both parts are in it. Only the password, please: what stands behind the colon."}],hints:["Take only the part behind the word Basic.","<code>import base64</code>, then <code>base64.b64decode(&quot;...&quot;)</code> with this part in quotes.","You get <code>b&#39;printer:paper-jam-88&#39;</code>. The password is <strong>paper-jam-88</strong>."],learnHtml:"The equals sign at the end gives it away: Base64. Many old devices send name and password in this form with every request. Whoever can read the traffic can read the password. This is why such logins need HTTPS.",answer:{v:"paper-jam-88"},titleHtml:"<code>notes.txt</code> also has a header from a web request. Decode the Base64 in it. What is the password of the printer?"},{id:"layers",title:"`layers.txt` was put into Base64 three times. What is the password of the lighthouse?",type:"answer_submitted",prompt:"Password",accept:["green-flash"],see:{t:"Base64",id:"s-base64"},near:[{k:"cmd",re:"b64decode\\(open",fl:"",html:"One layer is off. Store the result and decode it again, two times more."}],hints:["Read the file, then decode the result, then decode that result.","<code>data = open(&quot;layers.txt&quot;).read()</code>, then <code>for i in range(3): data = base64.b64decode(data)</code>.","After three times you read a sentence. The password is <strong>green-flash</strong>."],learnHtml:"Attackers wrap commands several times, so that a simple search does not find them. It helps only against people who stop after the first layer. A loop does not get tired.",answer:{v:"green-flash"},titleHtml:"<code>layers.txt</code> was put into Base64 three times. What is the password of the lighthouse?"},{id:"magic",title:"Write `magic.py FILE`: it looks at the first bytes and prints `PDF`, `PNG`, `ZIP`, `ELF` or `unknown`",type:"simulated_state",condition:"passes(magic)",see:{t:"Know a file by its first bytes",id:"s-know-a-file-by-its-first-bytes"},near:[{k:"if",cond:"pyerrLike(/UnicodeDecodeError/) && failed(magic)",html:"Python tries to read a picture as text. Open it with <code>open(name, &quot;rb&quot;)</code>."},{k:"if",cond:"pyerrLike(/startswith first arg must be/) && failed(magic)",html:"In mode rb you get bytes. Compare with bytes: <code>b&quot;%PDF-&quot;</code>, with a b in front."},{k:"if",cond:"failed(magic, something else) && !failed(magic, a ZIP)",html:"When nothing fits, print <code>unknown</code>. An <code>else</code> after the loop is made for that."}],hints:["You need only the first bytes: <code>f.read(8)</code>.","A dictionary fits well: the magic number as key, the name of the type as value. <code>start.startswith(sign)</code> compares.","<code>SIGNS = {b&quot;%PDF-&quot;: &quot;PDF&quot;, b&quot;\\x89PNG&quot;: &quot;PNG&quot;, b&quot;PK\\x03\\x04&quot;: &quot;ZIP&quot;, b&quot;\\x7fELF&quot;: &quot;ELF&quot;}</code>, then a loop with <code>startswith</code>, <code>print</code> and <code>break</code>, and <code>else:</code> with <code>print(&quot;unknown&quot;)</code>."],learnHtml:"Names lie, bytes do not. The program <code>file</code> on Linux works like this, and every upload form should do so too. Read in mode <code>&quot;rb&quot;</code>, because a picture is not text and would give a <code>UnicodeDecodeError</code>.",answer:{cmds:["exit()","cat > magic.py << 'EOF'","import sys","","SIGNS = {",'    b"%PDF-": "PDF",','    b"\\x89PNG": "PNG",','    b"PK\\x03\\x04": "ZIP",','    b"\\x7fELF": "ELF",',"}","",'with open(sys.argv[1], "rb") as f:',"    start = f.read(8)","","for sign, name in SIGNS.items():","    if start.startswith(sign):","        print(name)","        break","else:",'    print("unknown")',"EOF","python3 magic.py downloads/manual.pdf"]},titleHtml:"Write <code>magic.py FILE</code>: it looks at the first bytes and prints <code>PDF</code>, <code>PNG</code>, <code>ZIP</code>, <code>ELF</code> or <code>unknown</code>"},{id:"fake",title:"One file in `downloads` is not what its name says. What is `invoice.pdf` really?",type:"answer_submitted",prompt:"Type",accept:["ELF","program","ELF program","a program","/^(an? )?(elf|linux)? ?(program|executable)( for linux)?$/"],see:{t:"Know a file by its first bytes",id:"s-know-a-file-by-its-first-bytes"},near:[{k:"ans",v:"PDF",html:"That is what its name says. What do the first bytes say?"},{k:"ans",v:"ZIP",html:"That is <code>ships.zip</code>, and it is honest. Look at <code>invoice.pdf</code>."}],hints:["Run your program on all files in <code>downloads</code>.","<code>for f in downloads/*; do python3 magic.py $f; done</code>","<code>python3 magic.py downloads/invoice.pdf</code> says <strong>ELF</strong>: a program for Linux."],learnHtml:"An invoice from an unknown sender, and it is a program. On Linux it would need the permission to run first. On Windows, a double click is often enough. The sample here is harmless: only its first bytes are real.",answer:{v:"ELF"},titleHtml:"One file in <code>downloads</code> is not what its name says. What is <code>invoice.pdf</code> really?"},{id:"xor",title:"Write `xor.py` with `xor(data, key)`: it takes bytes and a number, and gives back every byte `^` this number",type:"simulated_state",condition:"passes(xor)",see:{t:"XOR",id:"s-xor"},near:[{k:"if",cond:"pyLike(xor.py, /return \\[/)",html:"That is a list of numbers. Put <code>bytes( )</code> around it."},{k:"if",cond:"pyLike(xor.py, /str\\(|\\.decode\\(/)",html:"Stay with bytes. The result is not always readable text."}],hints:["Go through the bytes, calculate, and make bytes again of the results.","<code>for byte in data</code> gives numbers. <code>bytes(...)</code> turns a row of numbers into bytes.","<code>return bytes(byte ^ key for byte in data)</code>."],learnHtml:"XOR is the smallest building block of encryption. The same function hides a text and shows it again. In Python, the sign is <code>^</code>. When you go through bytes in a loop, you get numbers, so you can calculate at once.",answer:{cmds:["cat > xor.py << 'EOF'","def xor(data, key):","    return bytes(byte ^ key for byte in data)","EOF","python3 xor.py"]},titleHtml:"Write <code>xor.py</code> with <code>xor(data, key)</code>: it takes bytes and a number, and gives back every byte <code>^</code> this number"},{id:"crack",title:"`secret.txt` is a message in hex, hidden with `xor` and one key from 0 to 255. Try them all. Which crane is the meeting at?",type:"answer_submitted",prompt:"Crane",accept:["2","crane 2","two"],see:{t:"XOR",id:"s-xor"},near:[{k:"ans",v:"90",html:"That is the key. Well done! Now read the message: which crane?"}],hints:["First hex to bytes: <code>data = bytes.fromhex(open(&quot;secret.txt&quot;).read())</code>.","Loop over <code>range(256)</code>, call your <code>xor(data, key)</code>, and look for <code>b&quot;crane&quot;</code> in the result.","<code>for key in range(256):</code>, <code>text = xor(data, key)</code>, <code>if b&quot;crane&quot; in text: print(key, text)</code>. The key is 90, and they meet at crane <strong>2</strong>."],learnHtml:"256 keys are nothing for a computer. The only question is how it recognises the right one. You know a word that must be in the text: this is called a <strong>known plaintext</strong>, and it has broken bigger ciphers than this one.",answer:{v:"2"},titleHtml:"<code>secret.txt</code> is a message in hex, hidden with <code>xor</code> and one key from 0 to 255. Try them all. Which crane is the meeting at?"},{id:"sum",title:"Write `sum.py FILE`: it prints the SHA-256 of a file and its name, like `sha256sum`",type:"simulated_state",condition:"passes(sum)",see:{t:"Hashes",id:"s-hashes"},near:[{k:"if",cond:"pyerrLike(/Strings must be encoded before hashing/) && failed(sum)",html:"A hash works on bytes. Open the file with <code>&quot;rb&quot;</code>."},{k:"if",cond:"pyLike(sum.py, /\\.digest\\(\\)/)",html:"<code>digest()</code> gives raw bytes. For the digits use <code>hexdigest()</code>."}],hints:["<code>import hashlib</code>. Read the file as bytes, mode <code>&quot;rb&quot;</code>.","<code>hashlib.sha256(data).hexdigest()</code> gives the 64 digits. For big files, feed it in pieces with <code>update()</code>.","<code>print(digest.hexdigest(), &quot;&quot;, sys.argv[1])</code> puts two spaces in between, as <code>sha256sum</code> does."],learnHtml:"A <strong>hash</strong> is the fingerprint of a file. Projects publish it next to their downloads, and investigators write it into their protocol to prove that evidence was not changed. <code>sha256sum</code> does it on every Linux. Now you know how.",answer:{cmds:["cat > sum.py << 'EOF'","import hashlib","import sys","","digest = hashlib.sha256()",'with open(sys.argv[1], "rb") as f:',"    while piece := f.read(65536):","        digest.update(piece)",'print(digest.hexdigest(), "", sys.argv[1])',"EOF","python3 sum.py release/README.txt","sha256sum release/README.txt"]},titleHtml:"Write <code>sum.py FILE</code>: it prints the SHA-256 of a file and its name, like <code>sha256sum</code>"},{id:"verify",title:"Write `verify.py LIST`: for each line of a list like `checksums.txt` it prints `NAME: OK`, `CHANGED` or `MISSING`",detail:"When not all are OK, it ends with the exit code 1.",type:"simulated_state",condition:"passes(verify)",see:{t:"Hashes",id:"s-hashes"},near:[{k:"if",cond:"failed(verify, changed and missing) && pyerrLike(/FileNotFoundError/)",html:"A missing file must not stop the check. Ask <code>path.exists()</code> first."},{k:"if",cond:"failed(verify, changed and missing) && !failed(verify, all is well)",html:"Are the words exactly CHANGED and MISSING? And is the exit code 1? Use <code>sys.exit(1)</code> after the loop."}],hints:["Each line has a hash and a name. <code>line.split(maxsplit=1)</code> cuts it once, however many spaces there are.","Three cases: the file does not exist, the hash is the same, the hash is different.","<code>hashlib.sha256(path.read_bytes()).hexdigest() == wanted</code>. Count what is not OK, and end with <code>sys.exit(1)</code> when there is something."],learnHtml:"This is what programs for <strong>file integrity monitoring</strong> do: they notice when somebody changes a program or a setting. Your tool says what happened and tells a script with its exit code. MISSING is news as well.",answer:{cmds:["cat > verify.py << 'EOF'","import hashlib","import sys","from pathlib import Path","","bad = 0","for line in Path(sys.argv[1]).read_text().splitlines():","    wanted, name = line.split(maxsplit=1)","    path = Path(name)","    if not path.exists():",'        result = "MISSING"',"    elif hashlib.sha256(path.read_bytes()).hexdigest() == wanted:",'        result = "OK"',"    else:",'        result = "CHANGED"','    print(f"{name}: {result}")','    if result != "OK":',"        bad += 1","sys.exit(1 if bad else 0)","EOF","python3 verify.py checksums.txt"]},titleHtml:"Write <code>verify.py LIST</code>: for each line of a list like <code>checksums.txt</code> it prints <code>NAME: OK</code>, <code>CHANGED</code> or <code>MISSING</code>",detailHtml:"When not all are OK, it ends with the exit code 1."},{id:"changed",title:"Run it with `checksums.txt`. Which file in `release` was changed?",type:"answer_submitted",prompt:"File",accept:["shipsync.py","release/shipsync.py"],see:{t:"Hashes",id:"s-hashes"},near:[{k:"ans",v:"README.txt",html:"This one is OK. Look for the line with CHANGED."},{k:"ans",v:"checksums.txt",html:"That is the list itself. It names three files."}],hints:["Run <code>python3 verify.py checksums.txt</code>.","One line does not end with OK.","<code>release/shipsync.py: CHANGED</code>, so it is <strong>shipsync.py</strong>."],learnHtml:"Only the program was changed, yesterday, and nobody announced it. Compare the inside: the address in it does not belong to Harbourline any more. With such a finding you do not repair first, you report first.",answer:{v:"shipsync.py"},titleHtml:"Run it with <code>checksums.txt</code>. Which file in <code>release</code> was changed?"},{id:"words",title:"`account.txt` has a password as plain SHA-256. Hash every word of `words.txt` until one fits. What is the password?",type:"answer_submitted",prompt:"Password",accept:["petrel"],see:{t:"Passwords",id:"s-passwords"},near:[{k:"ans",v:"dockhand",html:"That is the name of the account. Look for its password."}],hints:["The hash is in <code>account.txt</code>, the words are in <code>words.txt</code>, one per line.","Each word has a line end: <code>word.strip()</code>. Then <code>hashlib.sha256(word.encode()).hexdigest()</code>.","<code>for word in open(&quot;words.txt&quot;):</code>, <code>word = word.strip()</code>, <code>if hashlib.sha256(word.encode()).hexdigest() == wanted: print(word)</code>. It is <strong>petrel</strong>."],learnHtml:"You cannot calculate a hash backwards. But you can guess: hash each word and compare. That is a <strong>dictionary attack</strong>. It works so well because people choose words, and because SHA-256 is fast. The account belongs to this training.",answer:{v:"petrel"},titleHtml:"<code>account.txt</code> has a password as plain SHA-256. Hash every word of <code>words.txt</code> until one fits. What is the password?"},{id:"store",title:"Do it right: write `store.py` with `hash_password(password)` and `check_password(password, stored)`",detail:"Use a new salt each time and hashlib.pbkdf2_hmac with at least 100,000 rounds. The form of the stored text is up to you.",type:"simulated_state",condition:"passes(store) && pyLike(store.py, /pbkdf2_hmac/)",see:{t:"Passwords",id:"s-passwords"},near:[{k:"if",cond:"failed(store, a new salt each time)",html:"The same password gives the same text twice. Make a new salt with <code>os.urandom(16)</code> inside of <code>hash_password</code>."},{k:"if",cond:"failed(store, the right password) && !failed(store, a wrong password)",html:"<code>check_password</code> always says no. Does it take the salt from <code>stored</code>, or does it make a new one?"},{k:"if",cond:"passes(store) && !pyLike(store.py, /pbkdf2_hmac/)",html:"It works, but one round of a fast hash is quickly guessed. Use <code>hashlib.pbkdf2_hmac</code> with 100,000 rounds."}],hints:["The salt comes from <code>os.urandom(16)</code>. It is stored together with the hash.","<code>hashlib.pbkdf2_hmac(&quot;sha256&quot;, password.encode(), salt, 100_000)</code> gives bytes. <code>.hex()</code> makes text, and a <code>$</code> can stand between salt and hash.","To check: <code>salt, wanted = stored.split(&quot;$&quot;)</code>, calculate again with <code>bytes.fromhex(salt)</code>, and compare with <code>hmac.compare_digest(...)</code>."],learnHtml:"Three improvements make the attack from the last task useless: a <strong>salt</strong>, so that every account needs its own search, many rounds, so that each guess costs time, and a comparison that does not betray anything. You will find this structure in every good login system.",answer:{cmds:["cat > store.py << 'EOF'","import hashlib","import hmac","import os","","ROUNDS = 100_000","","","def slow_hash(password, salt):",'    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ROUNDS)',"","","def hash_password(password):","    salt = os.urandom(16)",'    return salt.hex() + "$" + slow_hash(password, salt).hex()',"","","def check_password(password, stored):",'    salt, wanted = stored.split("$")',"    return hmac.compare_digest(slow_hash(password, bytes.fromhex(salt)), bytes.fromhex(wanted))","EOF","python3 store.py"]},titleHtml:"Do it right: write <code>store.py</code> with <code>hash_password(password)</code> and <code>check_password(password, stored)</code>",detailHtml:"Use a new salt each time and hashlib.pbkdf2_hmac with at least 100,000 rounds. The form of the stored text is up to you."}],flags:[],quiz:[{id:"q1",prompt:"Is a password safe in Base64?",options:["Yes, as long as the key stays secret","Yes, because nobody can read the result","No, everybody can turn it back","Only if it is long"],correct:2,explanation:"Base64 is an encoding, a way to write bytes with normal letters. It has no key and hides nothing.",promptHtml:"Is a password safe in Base64?",optionsHtml:["Yes, as long as the key stays secret","Yes, because nobody can read the result","No, everybody can turn it back","Only if it is long"],explHtml:"Base64 is an encoding, a way to write bytes with normal letters. It has no key and hides nothing."},{id:"q2",prompt:"What makes SHA-256 good for checking files?",options:["You can get the old file back when somebody has changed it","Every small change gives a completely different result","It makes big files smaller"],correct:1,explanation:"And nobody can build a second file with the same hash on purpose, as far as we know. With MD5 and SHA-1 that is possible.",promptHtml:"What makes SHA-256 good for checking files?",optionsHtml:["You can get the old file back when somebody has changed it","Every small change gives a completely different result","It makes big files smaller"],explHtml:"And nobody can build a second file with the same hash on purpose, as far as we know. With MD5 and SHA-1 that is possible."},{id:"q3",prompt:"Why is SHA-256 alone wrong for passwords?",options:["It is so fast that billions of guesses per second work","It is so slow that a login would take several seconds","It was broken in 2017, so anybody can calculate it back"],correct:0,explanation:"For files, fast is good. For passwords you want slow: PBKDF2, scrypt, bcrypt or Argon2.",promptHtml:"Why is SHA-256 alone wrong for passwords?",optionsHtml:["It is so fast that billions of guesses per second work","It is so slow that a login would take several seconds","It was broken in 2017, so anybody can calculate it back"],explHtml:"For files, fast is good. For passwords you want slow: PBKDF2, scrypt, bcrypt or Argon2."},{id:"q4",prompt:"What is a salt for?",options:["The same password gets a different hash for each account","It encrypts the hash, so that a thief needs a second key","It makes a short password longer, so that people type less"],correct:0,explanation:"The salt is not secret. It stands next to the hash. Its job is to be different every time.",promptHtml:"What is a salt for?",optionsHtml:["The same password gets a different hash for each account","It encrypts the hash, so that a thief needs a second key","It makes a short password longer, so that people type less"],explHtml:"The salt is not secret. It stands next to the hash. Its job is to be different every time."},{id:"q5",prompt:'`open("photo.png")` ends with a UnicodeDecodeError. What do you do?',options:['Open it with mode "rb"',"Repair the picture","Rename it to photo.txt"],correct:0,explanation:"A picture is not text. With b you get bytes, exactly as they are in the file.",promptHtml:"<code>open(&quot;photo.png&quot;)</code> ends with a UnicodeDecodeError. What do you do?",optionsHtml:["Open it with mode &quot;rb&quot;","Repair the picture","Rename it to photo.txt"],explHtml:"A picture is not text. With b you get bytes, exactly as they are in the file."}],groups:[{title:"Bytes and encodings",checks:["count","hex","basic","layers"]},{title:"Files are not what they say",checks:["magic","fake"]},{title:"A toy cipher",checks:["xor","crack"]},{title:"Hashes",checks:["sum","verify","changed"]},{title:"Passwords",checks:["words","store"]}],walk:`<ol>
<li><code>len(&quot;Chloë&quot;.encode())</code> is 6</li>
<li><code>bytes.fromhex(&quot;48 61 ...&quot;).decode()</code>: Harbour ShipSync</li>
<li><code>base64.b64decode(&quot;cHJp...&quot;)</code>: <code>printer:paper-jam-88</code></li>
<li>Three times <code>base64.b64decode</code>: green-flash</li>
<li><code>magic.py</code>: <code>open(..., &quot;rb&quot;)</code>, <code>read(8)</code>, <code>startswith</code></li>
<li><code>python3 magic.py downloads/invoice.pdf</code>: ELF</li>
<li><code>xor.py</code>: <code>bytes(byte ^ key for byte in data)</code></li>
<li><code>for key in range(256):</code> and <code>if b&quot;crane&quot; in text</code>: crane 2</li>
<li><code>sum.py</code>: <code>hashlib.sha256()</code> and <code>hexdigest()</code></li>
<li><code>verify.py</code>: compare, print, <code>sys.exit(1)</code></li>
<li><code>release/shipsync.py</code> was changed</li>
<li>A loop over the words: petrel</li>
<li><code>store.py</code>: <code>os.urandom(16)</code>, <code>pbkdf2_hmac</code>, <code>compare_digest</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The difference between text and bytes</li>
<li>Hex, Base64 and XOR, and why none of them protects a secret</li>
<li>How to recognise a file by its first bytes</li>
<li>How to use hashes for files, and how to use them for passwords</li>
</ul>
<h2 id="s-text-and-bytes">Text and bytes</h2>
<p>A <strong>byte</strong> is a number from 0 to 255. Files, networks and disks know only bytes. Text is something that people agreed on: this number means that letter.</p>
<pre><code>&gt;&gt;&gt; &quot;Zoë&quot;.encode()
b&#39;Zo\\xc3\\xab&#39;
&gt;&gt;&gt; b&#39;Zo\\xc3\\xab&#39;.decode()
&#39;Zoë&#39;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>text.encode()</code></td>
<td>Text to bytes, in UTF-8</td>
</tr>
<tr>
<td><code>data.decode()</code></td>
<td>Bytes to text</td>
</tr>
<tr>
<td><code>b&quot;ship&quot;</code></td>
<td>Bytes, written directly. Only plain ASCII letters</td>
</tr>
<tr>
<td><code>data[0]</code></td>
<td>One byte, as a <strong>number</strong>: <code>b&quot;ship&quot;[0]</code> is <code>115</code></td>
</tr>
<tr>
<td><code>data[:4]</code></td>
<td>A piece, as bytes</td>
</tr>
<tr>
<td><code>bytes([72, 105])</code></td>
<td>Bytes from numbers: <code>b&#39;Hi&#39;</code></td>
</tr>
<tr>
<td><code>ord(&quot;A&quot;)</code>, <code>chr(65)</code></td>
<td>Letter to number and back</td>
</tr>
</tbody></table></div>
<p>In UTF-8, a plain letter needs one byte, ä or ë two, and an emoji four. So <code>len(&quot;Zoë&quot;)</code> is 3, and <code>len(&quot;Zoë&quot;.encode())</code> is 4.</p>
<p>Python shows bytes that are no letters as <code>\\x</code> and two hex digits. Text and bytes never mix: <code>&quot;a&quot; + b&quot;b&quot;</code> is a <code>TypeError</code>.</p>
<h2 id="s-hex">Hex</h2>
<p><strong>Hexadecimal</strong> writes one byte with two digits, from <code>00</code> to <code>ff</code>. You see it in every tool that shows raw data.</p>
<pre><code>&gt;&gt;&gt; b&quot;Zoo&quot;.hex()
&#39;5a6f6f&#39;
&gt;&gt;&gt; bytes.fromhex(&quot;5a 6f 6f&quot;)
b&#39;Zoo&#39;
</code></pre>
<h2 id="s-base64">Base64</h2>
<p><strong>Base64</strong> writes any bytes with 64 harmless characters: letters, digits, <code>+</code> and <code>/</code>. It is used where only text is allowed: in mail, in web pages, in headers. You recognise it by the <code>=</code> at the end, which fills up the last group. The result is a third longer.</p>
<pre><code class="language-python">import base64
base64.b64encode(b&quot;Hello&quot;)          # b&#39;SGVsbG8=&#39;
base64.b64decode(&quot;SGVsbG8=&quot;)        # b&#39;Hello&#39;
</code></pre>
<p>Base64 is <strong>not encryption</strong>. There is no key. Everybody can turn it back. The web login &quot;Basic&quot; sends <code>name:password</code> in Base64, so it is only safe inside of HTTPS. Attackers use Base64 to hide commands from people who only look briefly, often several times over.</p>
<h2 id="s-know-a-file-by-its-first-bytes">Know a file by its first bytes</h2>
<p>The end of a name, like <code>.pdf</code>, is only a hint for people. Most formats begin with fixed bytes, the <strong>magic number</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>First bytes</th>
<th>Type</th>
</tr>
</thead>
<tbody><tr>
<td><code>%PDF-</code></td>
<td>PDF document</td>
</tr>
<tr>
<td><code>\\x89PNG</code></td>
<td>PNG picture</td>
</tr>
<tr>
<td><code>\\xff\\xd8\\xff</code></td>
<td>JPEG picture</td>
</tr>
<tr>
<td><code>PK\\x03\\x04</code></td>
<td>ZIP, and also docx, xlsx, jar and apk</td>
</tr>
<tr>
<td><code>\\x7fELF</code></td>
<td>Program for Linux</td>
</tr>
<tr>
<td><code>MZ</code></td>
<td>Program for Windows</td>
</tr>
</tbody></table></div>
<p>Read them with mode <code>&quot;rb&quot;</code>, which gives you bytes and changes nothing:</p>
<pre><code class="language-python">with open(&quot;photo.jpg&quot;, &quot;rb&quot;) as f:
    start = f.read(8)
start.startswith(b&quot;\\xff\\xd8\\xff&quot;)
</code></pre>
<p>A program with the name of a document is an old trick. MITRE ATT&amp;CK calls it Masquerading, T1036. An upload form that only looks at the name lets it in.</p>
<h2 id="s-xor">XOR</h2>
<p><strong>XOR</strong>, in Python <code>^</code>, combines two numbers bit by bit: equal bits give 0, different bits give 1. The beautiful thing: doing it twice with the same key gives the first number back.</p>
<pre><code>&gt;&gt;&gt; 115 ^ 42
89
&gt;&gt;&gt; 89 ^ 42
115
</code></pre>
<p><code>bytes(b ^ 42 for b in data)</code> does it with every byte. As a cipher with a key of one byte it is a toy, because there are only 256 keys: a loop tries them all, and you look for a word that must be in the text. Simple malware uses it all the same, to hide addresses from a quick look. Real ciphers like AES use XOR as one of many steps.</p>
<h2 id="s-hashes">Hashes</h2>
<p>A <strong>hash function</strong> turns data of any length into a short, fixed row of bytes: a fingerprint.</p>
<pre><code class="language-python">import hashlib
hashlib.sha256(b&quot;ship&quot;).hexdigest()     # 64 hex digits
</code></pre>
<ul>
<li>The same data always gives the same hash.</li>
<li>One changed bit gives a completely different one.</li>
<li>You cannot calculate backwards, only guess and compare.</li>
</ul>
<div class="md-t"><table>
<thead>
<tr>
<th>Function</th>
<th>Digits in hex</th>
<th>Use it?</th>
</tr>
</thead>
<tbody><tr>
<td>MD5</td>
<td>32</td>
<td>Not for security. Two files with the same hash can be made in seconds</td>
</tr>
<tr>
<td>SHA-1</td>
<td>40</td>
<td>Not any more. Broken in 2017</td>
</tr>
<tr>
<td>SHA-256</td>
<td>64</td>
<td>Yes, for files and signatures</td>
</tr>
</tbody></table></div>
<p><code>Path(&quot;ship.bin&quot;).read_bytes()</code> reads a small file as bytes in one step. For a big file, feed it in pieces: <code>digest = hashlib.sha256()</code>, then <code>digest.update(piece)</code> for each one. The line <code>while piece := f.read(65536):</code> reads until nothing is left. The sign <code>:=</code> stores a value and uses it at the same time.</p>
<p><strong>Integrity check</strong>: write down the hashes of important files while all is well. Later, compare. Keep the list somewhere else, or the attacker changes it too.</p>
<h2 id="s-passwords">Passwords</h2>
<p>A server must not store passwords, because servers get robbed. It stores a hash and compares hashes. But a plain SHA-256 is not enough:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Problem</th>
<th>Solution</th>
</tr>
</thead>
<tbody><tr>
<td>The thief hashes a word list and compares. A graphics card does billions per second</td>
<td>A <strong>slow</strong> function: 100,000 rounds and more</td>
</tr>
<tr>
<td>The same password gives the same hash. Ready-made tables exist</td>
<td>A <strong>salt</strong>: some random bytes for each account, stored next to the hash</td>
</tr>
<tr>
<td>Comparing stops at the first difference, and the time betrays how far it got</td>
<td><code>hmac.compare_digest(a, b)</code></td>
</tr>
</tbody></table></div>
<pre><code class="language-python">salt = os.urandom(16)
digest = hashlib.pbkdf2_hmac(&quot;sha256&quot;, password.encode(), salt, 100_000)
</code></pre>
<p>Store the salt and the hash together, for example <code>salt.hex() + &quot;$&quot; + digest.hex()</code>. To check, take the salt out again and calculate once more.</p>
<p>For new systems, OWASP recommends Argon2id, or PBKDF2 with 600,000 rounds. <code>hashlib</code> also has <code>scrypt</code>, but this simulation does not. Even better than your own code is a well-known library, and best is a login without passwords.</p>
<p>Guess passwords only for accounts that belong to you, or with written permission. The account in this lab was made for training.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/library/hashlib.html" target="_blank" rel="noopener noreferrer">hashlib, with a section about passwords</a></li>
<li><a href="https://docs.python.org/3.12/howto/unicode.html" target="_blank" rel="noopener noreferrer">Unicode HOWTO: text and bytes</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP: how to store passwords</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-endian",title:"Which end of the egg?",story:"In Gulliver's Travels, two empires fight a war about the right end to open a boiled egg. In 1980 Danny Cohen borrowed the names Big-Endian and Little-Endian for computers that could not agree in which order the bytes of a number should come. His paper is called a plea for peace.",clue:'Turn a number into bytes with `to_bytes`, and say `"big"` or `"little"`.',when:"replLike(/to_bytes\\(|from_bytes\\(/) || tried(/to_bytes\\(|from_bytes\\(/)",link:["On Holy Wars and a Plea for Peace","https://www.rfc-editor.org/ien/ien137.txt"],clueHtml:"Turn a number into bytes with <code>to_bytes</code>, and say <code>&quot;big&quot;</code> or <code>&quot;little&quot;</code>."},{id:"py-placemat",title:"An encoding on a placemat",story:"In September 1992 Ken Thompson and Rob Pike sat in a diner in New Jersey. They had been asked for a better way to store all the letters of the world. Ken drew the bits on a placemat, and Rob watched. A few days later their whole system used it. Today nearly every web page does: UTF-8.",clue:'How does the sign of the euro look in UTF-8? Call `.encode()` on it, or on `"\\u20ac"`.',when:"replLike(/(€|\\\\u20ac).*encode\\(/i) || tried(/(€|\\\\u20ac).*encode\\(/i)",link:["The story, told by Rob Pike","https://www.cl.cam.ac.uk/~mgk25/ucs/utf-8-history.txt"],clueHtml:"How does the sign of the euro look in UTF-8? Call <code>.encode()</code> on it, or on <code>&quot;\\u20ac&quot;</code>."},{id:"py-nibble",title:"Half a byte is a nibble",story:"Werner Buchholz of IBM needed a word for a group of bits in 1956. He took bite, as in a bite of food, and wrote it with a y, so that nobody would shorten it to bit by accident. Then somebody needed a name for half of it, and engineers have humour: a small bite is a nibble.",clue:"Cut a byte in half: move it four bits to the right with `>> 4`.",when:"replLike(/>>\\s*4\\b/) || tried(/python3 -c .*>>\\s*4\\b/)",link:["Nibble","https://en.wikipedia.org/wiki/Nibble"],clueHtml:"Cut a byte in half: move it four bits to the right with <code>&gt;&gt; 4</code>."}]},{schema_version:1,id:"12-sockets",title:"Sockets: talk to a server",summary:"Open connections yourself, one byte at a time. Greet a server, speak HTTP by hand, build a small port checker that knows its limits, and use it to find a door that should be closed.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["python","sockets","tcp","ports","banner","scanner","scope"],objectives:["Connect to a TCP port and exchange bytes","Tell open and closed and silent ports apart","Keep a tool inside its scope","Ask many computers at the same time"],standards:{mitre_attack:["T1046"],nist:["SP 800-115"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,notify:{title:"Permission for today",body:"From Mary: you may check the servers of Harbourline. Read scope.txt before you start.",icon:"guide"},files:[{path:"/home/learner/scope.txt",age:.1,content:`Permission for a port check, 18 November 2026

Allowed:      10.20.4.0/24, the network of Harbourline
Not allowed:  10.20.4.71, the office printer. It prints nonsense when somebody
              connects to it, and Lily has to clean up
Who:          you
When:         today, 09:00 to 18:00
Contact:      Mary Oakley, extension 12

Expected open ports:
  files01   22, 80, 445
  web01     22, 80, 443
  api       80
  backup01  21, 22, 873
`}],python:{open:"scope.txt",net:{web01:{ports:{"5432":{}}}},tests:{raw:{file:"raw.py",title:"raw.py HOST PATH shows the first line of a web answer",solution:`import socket
import sys

host, path = sys.argv[1], sys.argv[2]
with socket.create_connection((host, 80), timeout=5) as s:
    s.sendall(f"GET {path} HTTP/1.1\\r\\nHost: {host}\\r\\nConnection: close\\r\\n\\r\\n".encode())
    answer = b""
    while piece := s.recv(4096):
        answer += piece
print(answer.decode().split("\\r\\n")[0])
`,cases:[{name:"the start page of web01",args:["web01","/"],has:["/^HTTP\\/1\\.[01] 200 OK\\s*$/"],want:"HTTP/1.1 200 OK"},{name:"a forbidden page",args:["web01","/old-admin"],has:["/^HTTP\\/1\\.[01] 403 Forbidden\\s*$/"],want:"HTTP/1.1 403 Forbidden",say:"The path comes from the command line."},{name:"another server",args:["api","/nowhere"],has:["/^HTTP\\/1\\.[01] 404 Not Found\\s*$/"],want:"HTTP/1.1 404 Not Found"}]},check:{file:"check.py",title:"check.py HOST PORT says open, closed or no answer",solution:`import socket
import sys

host, port = sys.argv[1], int(sys.argv[2])
try:
    with socket.create_connection((host, port), timeout=1):
        print("open")
except ConnectionRefusedError:
    print("closed")
except TimeoutError:
    print("no answer")
`,cases:[{name:"web01 port 80",args:["web01","80"],has:["/^open\\s*$/i"],want:"open"},{name:"web01 port 81",args:["web01","81"],has:["/^closed\\s*$/i"],want:"closed"},{name:"web01 port 8443",args:["web01","8443"],has:["/^no answer\\s*$/i"],want:"no answer",say:"A firewall throws these packets away. Only a timeout ends the waiting."},{name:"a computer that is off",args:["laptop7","22"],has:["/^no answer\\s*$/i"],want:"no answer"}]},scan:{file:"scan.py",title:"scan.py HOST FIRST LAST lists the open ports",solution:`import socket
import sys

host, first, last = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
for port in range(first, last + 1):
    with socket.socket() as s:
        s.settimeout(0.5)
        if s.connect_ex((host, port)) == 0:
            print(port)
`,cases:[{name:"backup01 from 1 to 1000",args:["backup01","1","1000"],has:["/^21\\s*\\n22\\s*\\n873\\s*$/"],want:`21
22
873`},{name:"the first and the last port",args:["web01","80","443"],has:["/^80\\s*\\n443\\s*$/"],want:`80
443`,say:"Both ends of the range count."},{name:"nothing open",args:["api","20","25"],not:["/\\d/"],code:0,prints:!1}]},scope:{file:"scope.py",title:"allowed(address) knows the permission",solution:`import ipaddress

NETWORK = ipaddress.ip_network("10.20.4.0/24")
PRINTER = ipaddress.ip_address("10.20.4.71")


def allowed(address):
    ip = ipaddress.ip_address(address)
    return ip in NETWORK and ip != PRINTER
`,cases:[{name:"servers of Harbourline",calls:[["allowed('10.20.4.20')","True"],["allowed('10.20.4.254')","True"]]},{name:"other networks",calls:[["allowed('10.20.40.1')","False"],["allowed('203.0.113.9')","False"]],say:"10.20.40.1 only looks similar."},{name:"the printer",calls:[["allowed('10.20.4.71')","False"],["allowed('10.20.4.7')","True"]],say:"Somebody has to clean up otherwise."}]},refuse:{file:"scan.py",title:"scan.py does nothing outside of the scope",solution:`import socket
import sys

from scope import allowed

host, first, last = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
address = socket.gethostbyname(host)
if not allowed(address):
    sys.exit(f"{host} ({address}) is not in scope")

for port in range(first, last + 1):
    with socket.socket() as s:
        s.settimeout(0.5)
        if s.connect_ex((address, port)) == 0:
            print(port)
`,cases:[{name:"the printer by its name",args:["printer","75","85"],files:{"scope.py":`def allowed(address):
    return address.startswith('10.20.4.') and address != '10.20.4.71'
`},not:["/^80$/m"],err:"/not in scope/",code:"fail",noerr:!0,want:"printer (10.20.4.71) is not in scope, with an error code, and no connection",say:"People type names. Find the address first, then ask allowed()."},{name:"web01 still works",args:["web01","78","82"],files:{"scope.py":`def allowed(address):
    return address.startswith('10.20.4.') and address != '10.20.4.71'
`},has:["/^80\\s*$/"],code:0}]},sweep:{file:"sweep.py",title:"sweep.py PORT finds all computers with this port open",solution:`import ipaddress
import socket
import sys
from concurrent.futures import ThreadPoolExecutor

port = int(sys.argv[1])


def is_open(ip):
    with socket.socket() as s:
        s.settimeout(1)
        return s.connect_ex((str(ip), port)) == 0


hosts = [ip for ip in ipaddress.ip_network("10.20.4.0/24").hosts() if str(ip) != "10.20.4.71"]
with ThreadPoolExecutor(max_workers=50) as pool:
    for ip, found in zip(hosts, pool.map(is_open, hosts)):
        if found:
            print(ip)
`,cases:[{name:"port 22",args:["22"],has:["/^10\\.20\\.4\\.17\\s*\\n10\\.20\\.4\\.20\\s*\\n10\\.20\\.4\\.60\\s*$/"],want:`10.20.4.17
10.20.4.20
10.20.4.60`},{name:"port 80 without the printer",args:["80"],has:["10.20.4.25"],not:["10.20.4.71"],want:"files01, web01 and api, but not 10.20.4.71",say:"The printer is not in scope."}]},banners:{file:"banners.py",title:"banners.py FILE shows how servers introduce themselves",solution:`import socket
import sys

with open(sys.argv[1]) as f:
    for line in f:
        host, port = line.split()
        try:
            with socket.create_connection((host, int(port)), timeout=2) as s:
                text = s.recv(200).decode(errors="replace").strip()
        except TimeoutError:
            text = "(silent)"
        except OSError as error:
            text = f"({error.strerror})"
        print(host, port, text)
`,cases:[{name:"two that talk",args:["t.txt"],files:{"t.txt":`web01 22
backup01 21
`},has:["/^web01 22 SSH-2\\.0-OpenSSH_9\\.6p1[^\\n]*\\nbackup01 21 220 backup01 FTP server ready\\s*$/"],want:`web01 22 SSH-2.0-OpenSSH_9.6p1 ...
backup01 21 220 backup01 FTP server ready`},{name:"one that waits for you",args:["t.txt"],files:{"t.txt":`web01 80
web01 22
`},has:["/web01 80 \\(silent\\)/","/web01 22 SSH/"],say:"A web server says nothing until you ask. After the timeout, go on with the next line."},{name:"one that is closed",args:["t.txt"],files:{"t.txt":`web01 23
web01 22
`},has:["/web01 22 SSH/"],code:0,say:"A closed port must not stop the list."}]}}}},checks:[{id:"name",title:"Read `scope.txt`. Then find out at the prompt: which address belongs to the name `api.harbourline.lab`?",type:"answer_submitted",prompt:"Address",accept:["10.20.4.25"],see:{t:"Address and port",id:"s-address-and-port"},near:[{k:"ans",v:"10.20.4.20",html:"That is web01. Ask for api.harbourline.lab."}],hints:["<code>python3</code>, then <code>import socket</code>.","The function is <code>socket.gethostbyname</code>. The name goes in as text.","<code>socket.gethostbyname(&quot;api.harbourline.lab&quot;)</code> gives <strong>10.20.4.25</strong>."],learnHtml:"Before anything else: <code>cat scope.txt</code>. It says what you may touch. Then the first step of each connection: a name becomes an address. Python asks the same service as your browser.",answer:{v:"10.20.4.25"},titleHtml:"Read <code>scope.txt</code>. Then find out at the prompt: which address belongs to the name <code>api.harbourline.lab</code>?"},{id:"hello",title:"Connect to port 22 of `backup01` at the prompt and read what it says. Which version of OpenSSH is it?",type:"answer_submitted",prompt:"Version",accept:["8.9p1","OpenSSH_8.9p1","8.9","SSH-2.0-OpenSSH_8.9p1 Ubuntu-3ubuntu0.6"],see:{t:"Who speaks first?",id:"s-who-speaks-first"},near:[{k:"ans",v:"2.0",html:"That is the version of the protocol SSH. The version of the program stands behind OpenSSH_."},{k:"ans",v:"9.6p1",html:"That is web01 or files01. backup01 is older."}],hints:["<code>s = socket.create_connection((&quot;backup01&quot;, 22), timeout=3)</code>, with two pairs of brackets.","Then <code>s.recv(100)</code> reads up to 100 bytes.","You read <code>SSH-2.0-OpenSSH_8.9p1 Ubuntu-...</code>, so the version is <strong>8.9p1</strong>."],learnHtml:"SSH servers introduce themselves before you say a word. With three lines of Python you read what scanners read. The version tells you whether updates are missing. Do not forget the timeout: it is a good habit from the first day.",answer:{v:"8.9p1"},titleHtml:"Connect to port 22 of <code>backup01</code> at the prompt and read what it says. Which version of OpenSSH is it?"},{id:"raw",title:"Write `raw.py HOST PATH`: it sends a web request with a socket and prints the first line of the answer, like `HTTP/1.1 200 OK`",type:"simulated_state",condition:"passes(raw)",see:{t:"Who speaks first?",id:"s-who-speaks-first"},near:[{k:"if",cond:"pyerrLike(/a bytes-like object is required/) && failed(raw)",html:"Sockets send bytes. Put <code>.encode()</code> behind the text."},{k:"if",cond:"pyerrLike(/timed out/) && failed(raw)",html:"The server is still waiting for the end of your question. Does it end with <code>\\r\\n\\r\\n</code>? And did you ask for <code>Connection: close</code>?"},{k:"if",cond:"failed(raw, another server) && !failed(raw, the start page of web01)",html:"The host comes from the command line too, in the connection and in the line <code>Host:</code>."}],hints:["The request has three lines and an empty one. Each ends with <code>\\r\\n</code>.","<code>f&quot;GET {path} HTTP/1.1\\r\\nHost: {host}\\r\\nConnection: close\\r\\n\\r\\n&quot;.encode()</code>, sent with <code>sendall</code>.","Collect the answer: <code>while piece := s.recv(4096): answer += piece</code>, in two lines. Then <code>print(answer.decode().split(&quot;\\r\\n&quot;)[0])</code>."],learnHtml:"A browser is only a program that sends text like this. When you speak HTTP by hand once, tools like proxies lose their mystery. Mind the empty line at the end: without it the server waits for the rest of your question.",answer:{cmds:["cat > raw.py << 'EOF'","import socket","import sys","","host, path = sys.argv[1], sys.argv[2]","with socket.create_connection((host, 80), timeout=5) as s:",'    s.sendall(f"GET {path} HTTP/1.1\\r\\nHost: {host}\\r\\nConnection: close\\r\\n\\r\\n".encode())','    answer = b""',"    while piece := s.recv(4096):","        answer += piece",'print(answer.decode().split("\\r\\n")[0])',"EOF","python3 raw.py web01 /","python3 raw.py web01 /old-admin"]},titleHtml:"Write <code>raw.py HOST PATH</code>: it sends a web request with a socket and prints the first line of the answer, like <code>HTTP/1.1 200 OK</code>"},{id:"number",title:"`connect_ex()` gives a number and no error, and 0 means open. Which number do you get for port 81 of `web01`?",type:"answer_submitted",prompt:"Number",accept:["111"],see:{t:"Open, closed, silent",id:"s-open-closed-silent"},near:[{k:"ans",v:"0",html:"That means open. Did you ask for port 81?"},{k:"ans",v:"11",html:"That is the number after a timeout. Ask for port 81 of web01."}],hints:["Make a socket with <code>socket.socket()</code>. Then call <code>connect_ex</code> on it.","<code>socket.socket().connect_ex((&quot;web01&quot;, 81))</code>, again with two pairs of brackets.","The answer is <strong>111</strong>, &quot;Connection refused&quot;: the computer is there, and nobody listens on port 81."],learnHtml:"For one port, exceptions are fine. For a thousand ports a number is more practical. <code>connect_ex</code> gives 0 when the door is open. All other numbers are the reasons of the operating system, the same on every Linux.",answer:{v:"111"},titleHtml:"<code>connect_ex()</code> gives a number and no error, and 0 means open. Which number do you get for port 81 of <code>web01</code>?"},{id:"check",title:"Write `check.py HOST PORT`: it prints `open`, `closed` or `no answer`",detail:"Wait one second at most. Try it with web01 and the ports 80, 81 and 8443.",type:"simulated_state",condition:"passes(check)",see:{t:"Open, closed, silent",id:"s-open-closed-silent"},near:[{k:"if",cond:"pyLike(check.py, /except OSError|except:/) && failed(check, web01 port 8443)",html:"Refused and timed out are two different results. Catch both by their names."},{k:"if",cond:"pyerrLike(/an integer is required|'str' object cannot be interpreted as an integer/) && failed(check)",html:"The port must be a number: <code>int(sys.argv[2])</code>."},{k:"if",cond:"pyLike(check.py, /create_connection\\([^)]*\\)/) && !pyLike(check.py, /timeout/)",html:"Without a timeout, port 8443 holds your program for two minutes. Add <code>timeout=1</code>."}],hints:["Try to connect with a timeout of one second. What can happen?","Two exceptions: <code>ConnectionRefusedError</code> and <code>TimeoutError</code>.","<code>try:</code> with <code>with socket.create_connection((host, port), timeout=1): print(&quot;open&quot;)</code>, then <code>except ConnectionRefusedError:</code> prints closed and <code>except TimeoutError:</code> prints no answer."],learnHtml:"Three results, three meanings. Closed is an answer: the computer is alive. Silence means a firewall, or a computer that is off. A good tool says which one it was, because the next step depends on it.",answer:{cmds:["cat > check.py << 'EOF'","import socket","import sys","","host, port = sys.argv[1], int(sys.argv[2])","try:","    with socket.create_connection((host, port), timeout=1):",'        print("open")',"except ConnectionRefusedError:",'    print("closed")',"except TimeoutError:",'    print("no answer")',"EOF","python3 check.py web01 80","python3 check.py web01 81","python3 check.py web01 8443"]},titleHtml:"Write <code>check.py HOST PORT</code>: it prints <code>open</code>, <code>closed</code> or <code>no answer</code>",detailHtml:"Wait one second at most. Try it with web01 and the ports 80, 81 and 8443."},{id:"scan",title:"Write `scan.py HOST FIRST LAST`: it prints every open port in this range",type:"simulated_state",condition:"passes(scan)",see:{t:"Open, closed, silent",id:"s-open-closed-silent"},near:[{k:"if",cond:"pyLike(scan.py, /range\\(first, last\\)/)",html:"The last port is missing. Write <code>last + 1</code>."},{k:"if",cond:"failed(scan) && pyLike(scan.py, /^s = socket/m)",html:"One socket for all ports does not work. Make a new one inside of the loop."}],hints:["<code>for port in range(first, last + 1):</code>, and in it a new socket with a short timeout.","<code>with socket.socket() as s:</code>, then <code>s.settimeout(0.5)</code>, then <code>if s.connect_ex((host, port)) == 0:</code> and print.","Three arguments: <code>host, first, last = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])</code>."],learnHtml:"A <strong>port scanner</strong> is a loop around a connection. Yours tries one port after the other. A socket can connect only once, so each port needs a new one. Do not forget that <code>range</code> stops before its end.",answer:{cmds:["cat > scan.py << 'EOF'","import socket","import sys","","host, first, last = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])","for port in range(first, last + 1):","    with socket.socket() as s:","        s.settimeout(0.5)","        if s.connect_ex((host, port)) == 0:","            print(port)","EOF","python3 scan.py backup01 1 1000"]},titleHtml:"Write <code>scan.py HOST FIRST LAST</code>: it prints every open port in this range"},{id:"extra",title:"Check the ports 1 to 6000 of `web01` and compare with `scope.txt`. Which open port is not expected there?",type:"answer_submitted",prompt:"Port",accept:["5432"],see:{t:"Permission comes first",id:"s-permission-comes-first"},near:[{k:"ans",v:"443",html:"That one is expected: HTTPS. Compare with the list in scope.txt."},{k:"ans",v:"3389",html:"That was in an older inventory. What does your scanner find today?"}],hints:["Run your scanner on web01, from 1 to 6000. It takes a moment.","Compare the list with the last lines of <code>scope.txt</code>.","22, 80 and 443 are expected. <strong>5432</strong> is not."],learnHtml:"Compare what is with what should be. This is the question behind every port check. Port 5432 belongs to the database PostgreSQL. A database that every computer in the network can reach is one stolen password away from trouble.",answer:{v:"5432"},titleHtml:"Check the ports 1 to 6000 of <code>web01</code> and compare with <code>scope.txt</code>. Which open port is not expected there?"},{id:"scope",title:"Write `scope.py` with `allowed(address)`: True for addresses in 10.20.4.0/24, but not for the printer and not for other networks",type:"simulated_state",condition:"passes(scope)",see:{t:"Permission comes first",id:"s-permission-comes-first"},near:[{k:"if",cond:`pyLike(scope.py, /startswith\\(["']10\\.20\\.4["']\\)/)`,html:"<code>10.20.40.1</code> begins like this too. Use <code>ipaddress</code>, or at least the point at the end."},{k:"if",cond:"failed(scope, the printer)",html:"Compare the same kind of values: <code>ip_address(...)</code> with <code>ip_address(...)</code>, or text with text."}],hints:["<code>import ipaddress</code>. An address and a network are two different things there.","<code>ipaddress.ip_address(address) in ipaddress.ip_network(&quot;10.20.4.0/24&quot;)</code> is True or False.","<code>return ip in NETWORK and ip != PRINTER</code>, where <code>PRINTER</code> is <code>ipaddress.ip_address(&quot;10.20.4.71&quot;)</code>."],learnHtml:"One wrong digit, and you check the computer of a stranger. So let the program decide. With <code>ipaddress</code> you compare networks and not text: <code>10.20.40.1</code> looks similar and is somewhere else.",answer:{cmds:["cat > scope.py << 'EOF'","import ipaddress","",'NETWORK = ipaddress.ip_network("10.20.4.0/24")','PRINTER = ipaddress.ip_address("10.20.4.71")',"","","def allowed(address):","    ip = ipaddress.ip_address(address)","    return ip in NETWORK and ip != PRINTER","EOF","python3 scope.py"]},titleHtml:"Write <code>scope.py</code> with <code>allowed(address)</code>: True for addresses in 10.20.4.0/24, but not for the printer and not for other networks"},{id:"refuse",title:"Build this into `scan.py`: when the target is not allowed, it says `not in scope` and ends with an error code, before the first connection",type:"simulated_state",condition:"passes(refuse) && passes(scan) && passes(scope)",see:{t:"Permission comes first",id:"s-permission-comes-first"},near:[{k:"if",cond:"pyerrLike(/does not appear to be an IPv4 or IPv6 address/) && failed(refuse)",html:"<code>allowed</code> got a name. Translate it first: <code>socket.gethostbyname(host)</code>."},{k:"if",cond:"failed(refuse, the printer by its name) && pyLike(scan.py, /print\\(.*not in scope/)",html:"Say it with <code>sys.exit(...)</code>, so that the program ends there with an error code."}],hints:["<code>from scope import allowed</code> gives you your own function.","<code>address = socket.gethostbyname(host)</code> stands before the question.","<code>if not allowed(address):</code> with <code>sys.exit(f&quot;{host} ({address}) is not in scope&quot;)</code>, above the loop."],learnHtml:"The check must come before the first connection, and it must look at the <strong>address</strong>. If you type <code>printer</code>, the function would not know what to do with this name. So first the address, then the question, then the work.",answer:{cmds:["cat > scan.py << 'EOF'","import socket","import sys","","from scope import allowed","","host, first, last = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])","address = socket.gethostbyname(host)","if not allowed(address):",'    sys.exit(f"{host} ({address}) is not in scope")',"","for port in range(first, last + 1):","    with socket.socket() as s:","        s.settimeout(0.5)","        if s.connect_ex((address, port)) == 0:","            print(port)","EOF","python3 scan.py printer 75 85","python3 scan.py web01 78 82"]},titleHtml:"Build this into <code>scan.py</code>: when the target is not allowed, it says <code>not in scope</code> and ends with an error code, before the first connection"},{id:"sweep",title:"Write `sweep.py PORT`: it asks all addresses of 10.20.4.0/24, except the printer, and prints those with this port open",detail:"One after the other takes minutes. Use a ThreadPoolExecutor.",type:"simulated_state",condition:"passes(sweep)",see:{t:"Many at the same time",id:"s-many-at-the-same-time"},near:[{k:"if",cond:"failed(sweep, port 80 without the printer)",html:"The printer is on your list, and Lily is already on her way to it. Leave out 10.20.4.71."},{k:"if",cond:"pyerrLike(/str, bytes or bytearray expected, not IPv4Address/) && failed(sweep)",html:"A socket wants text: <code>str(ip)</code>."},{k:"if",cond:"pyerrLike(/'generator' object/) && failed(sweep)",html:"You need the addresses twice. Make a list of them first."}],hints:["Write a function <code>is_open(ip)</code> that answers True or False for one address.","<code>ipaddress.ip_network(&quot;10.20.4.0/24&quot;).hosts()</code> gives all addresses. Leave out the printer.","<code>with ThreadPoolExecutor(max_workers=50) as pool:</code>, then <code>for ip, found in zip(hosts, pool.map(is_open, hosts)):</code> and print when <code>found</code>."],learnHtml:"Now you turn the question round: not &quot;which ports has this computer?&quot; but &quot;which computers have this port?&quot; Most of the 254 addresses are empty, and each one costs you a second of silence. Threads wait for all of them together.",answer:{cmds:["cat > sweep.py << 'EOF'","import ipaddress","import socket","import sys","from concurrent.futures import ThreadPoolExecutor","","port = int(sys.argv[1])","","","def is_open(ip):","    with socket.socket() as s:","        s.settimeout(1)","        return s.connect_ex((str(ip), port)) == 0","","",'hosts = [ip for ip in ipaddress.ip_network("10.20.4.0/24").hosts() if str(ip) != "10.20.4.71"]',"with ThreadPoolExecutor(max_workers=50) as pool:","    for ip, found in zip(hosts, pool.map(is_open, hosts)):","        if found:","            print(ip)","EOF","python3 sweep.py 22"]},titleHtml:"Write <code>sweep.py PORT</code>: it asks all addresses of 10.20.4.0/24, except the printer, and prints those with this port open",detailHtml:"One after the other takes minutes. Use a ThreadPoolExecutor."},{id:"ftp",title:"Which computer offers the old, unencrypted FTP on port 21? Give its address",type:"answer_submitted",prompt:"Address",accept:["10.20.4.60","backup01"],see:{t:"Many at the same time",id:"s-many-at-the-same-time"},near:[{k:"ans",v:"10.20.4.17",html:"That one has port 22 and 445 open, but not 21. Run <code>python3 sweep.py 21</code>."}],hints:["Your new tool answers this with one command.","<code>python3 sweep.py 21</code>.","It is <strong>10.20.4.60</strong>, the server backup01."],learnHtml:"FTP is from 1971 and sends names, passwords and files so that everybody on the way can read them. On a server with backups, that is the worst place for it. This goes into the report, with SFTP as a suggestion.",answer:{v:"10.20.4.60"},titleHtml:"Which computer offers the old, unencrypted FTP on port 21? Give its address"},{id:"banners",title:"Write `banners.py FILE`: for each line like `web01 22` it prints host, port and what the server says first, or `(silent)`",type:"simulated_state",condition:"passes(banners)",see:{t:"Who speaks first?",id:"s-who-speaks-first"},near:[{k:"if",cond:"failed(banners, one that is closed) && !failed(banners, two that talk)",html:"One closed port, and the rest of the list is lost. Catch <code>OSError</code> for each line."},{k:"if",cond:"failed(banners, one that waits for you) && pyLike(banners.py, /except OSError/)",html:"<code>OSError</code> comes first and catches the timeout too. Put <code>except TimeoutError:</code> above it."}],hints:["For each line: <code>host, port = line.split()</code>, connect, <code>recv(200)</code>, print.","A web server says nothing. After the timeout you get a <code>TimeoutError</code>: that is <code>(silent)</code>.","<code>except TimeoutError: text = &quot;(silent)&quot;</code>, then <code>except OSError as error:</code> for closed ports. In this order, because a TimeoutError is an OSError too."],learnHtml:"An inventory of versions, made by the servers themselves. Some speak first, others are silent, and some ports are closed. Your tool must survive all three. Use <code>errors=&quot;replace&quot;</code>, because nobody promises you clean text.",answer:{cmds:["cat > banners.py << 'EOF'","import socket","import sys","","with open(sys.argv[1]) as f:","    for line in f:","        host, port = line.split()","        try:","            with socket.create_connection((host, int(port)), timeout=2) as s:",'                text = s.recv(200).decode(errors="replace").strip()',"        except TimeoutError:",'            text = "(silent)"',"        except OSError as error:",'            text = f"({error.strerror})"',"        print(host, port, text)","EOF","printf 'web01 22\\nweb01 80\\nbackup01 21\\nbackup01 23\\n' > list.txt","python3 banners.py list.txt"]},titleHtml:"Write <code>banners.py FILE</code>: for each line like <code>web01 22</code> it prints host, port and what the server says first, or <code>(silent)</code>"}],flags:[],quiz:[{id:"q1",prompt:'`s.send("hello")` gives a TypeError. Why?',options:['Sockets send bytes: `"hello".encode()`',"The text is too short, sockets need 8 characters","The server is switched off, so nothing can be sent"],correct:0,explanation:"A network carries bytes. Encode before you send, decode after you receive.",promptHtml:"<code>s.send(&quot;hello&quot;)</code> gives a TypeError. Why?",optionsHtml:["Sockets send bytes: <code>&quot;hello&quot;.encode()</code>","The text is too short, sockets need 8 characters","The server is switched off, so nothing can be sent"],explHtml:"A network carries bytes. Encode before you send, decode after you receive."},{id:"q2",prompt:'What does "Connection refused" tell you?',options:["The port is open, but your password was wrong","The computer answered: nothing listens on this port","The name does not exist, so there is no address","A firewall on the way has thrown the packet away"],correct:1,explanation:"A refusal is an answer. When a firewall drops packets, you hear nothing at all and run into the timeout.",promptHtml:"What does &quot;Connection refused&quot; tell you?",optionsHtml:["The port is open, but your password was wrong","The computer answered: nothing listens on this port","The name does not exist, so there is no address","A firewall on the way has thrown the packet away"],explHtml:"A refusal is an answer. When a firewall drops packets, you hear nothing at all and run into the timeout."},{id:"q3",prompt:"Why do you call `recv()` in a loop?",options:["It gives what has arrived so far, maybe not all","Because one call is slower than many short ones","To be polite: the server waits for a second call"],correct:0,explanation:'TCP is a stream. An empty result `b""` means that the other side has closed the connection.',promptHtml:"Why do you call <code>recv()</code> in a loop?",optionsHtml:["It gives what has arrived so far, maybe not all","Because one call is slower than many short ones","To be polite: the server waits for a second call"],explHtml:"TCP is a stream. An empty result <code>b&quot;&quot;</code> means that the other side has closed the connection."},{id:"q4",prompt:"What do you need before you check the ports of a computer that is not yours?",options:["Nothing: looking at open ports is always free","Written permission of the owner","A fast connection, so that nobody notices it","A VPN, so that your own address stays hidden"],correct:1,explanation:"It says what, when and who. In many countries, scanning without it can bring you trouble with the law.",promptHtml:"What do you need before you check the ports of a computer that is not yours?",optionsHtml:["Nothing: looking at open ports is always free","Written permission of the owner","A fast connection, so that nobody notices it","A VPN, so that your own address stays hidden"],explHtml:"It says what, when and who. In many countries, scanning without it can bring you trouble with the law."},{id:"q5",prompt:"Why do threads make a sweep faster?",options:["They make the processor faster while the program runs","They skip the closed ports and look only at open ones","Most of the time is waiting, and many can wait at once"],correct:2,explanation:"One silent computer costs a second. With 50 threads, 50 of them cost the same second.",promptHtml:"Why do threads make a sweep faster?",optionsHtml:["They make the processor faster while the program runs","They skip the closed ports and look only at open ones","Most of the time is waiting, and many can wait at once"],explHtml:"One silent computer costs a second. With 50 threads, 50 of them cost the same second."}],groups:[{title:"Say hello",checks:["name","hello","raw"]},{title:"Open or closed",checks:["number","check","scan","extra"]},{title:"Stay in scope",checks:["scope","refuse"]},{title:"The whole network",checks:["sweep","ftp","banners"]}],walk:`<ol>
<li><code>socket.gethostbyname(&quot;api.harbourline.lab&quot;)</code>: 10.20.4.25</li>
<li><code>socket.create_connection((&quot;backup01&quot;, 22)).recv(100)</code>: OpenSSH 8.9p1</li>
<li><code>raw.py</code>: <code>sendall</code> with <code>\\r\\n</code> at every line and an empty line, <code>recv</code> in a loop</li>
<li><code>socket.socket().connect_ex((&quot;web01&quot;, 81))</code>: 111</li>
<li><code>check.py</code>: <code>except ConnectionRefusedError</code>, <code>except TimeoutError</code></li>
<li><code>scan.py</code>: a loop over the ports, a new socket each time</li>
<li><code>python3 scan.py web01 1 6000</code>: 5432 is not on the list</li>
<li><code>scope.py</code>: <code>ip in NETWORK and ip != PRINTER</code></li>
<li><code>scan.py</code>: <code>gethostbyname</code>, <code>allowed</code>, <code>sys.exit</code></li>
<li><code>sweep.py</code>: <code>ThreadPoolExecutor</code> and <code>pool.map</code></li>
<li><code>python3 sweep.py 21</code>: 10.20.4.60</li>
<li><code>banners.py</code>: <code>recv(200)</code>, and <code>(silent)</code> after a timeout</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How two programs talk over a network</li>
<li>How to connect, send and receive in Python</li>
<li>What open, closed and silent ports look like</li>
<li>How to build a scanner that stays inside its permission</li>
</ul>
<h2 id="s-address-and-port">Address and port</h2>
<p>Every computer in a network has an <strong>address</strong>, like <code>10.20.4.20</code>. A <strong>port</strong> is a number from 1 to 65535 that says which program on it you want. A web server listens on 80 and 443, SSH on 22. <strong>DNS</strong> translates names into addresses:</p>
<pre><code class="language-python">import socket
socket.gethostbyname(&quot;web01.harbourline.lab&quot;)     # &#39;10.20.4.20&#39;
</code></pre>
<p>If a name does not exist, you get <code>socket.gaierror</code>. You will learn how networks work inside in the next modules. Here you use them.</p>
<h2 id="s-open-a-connection">Open a connection</h2>
<p>A <strong>socket</strong> is the end of a connection in your program, like a telephone receiver.</p>
<pre><code class="language-python">with socket.create_connection((&quot;files01&quot;, 22), timeout=3) as s:
    print(s.recv(100))
</code></pre>
<ul>
<li>Host and port stand together in a <strong>tuple</strong>, so there are two pairs of brackets.</li>
<li><code>timeout=3</code> says how many seconds you want to wait. <strong>Always</strong> set one. Without it, a silent computer can hold your program for minutes.</li>
<li><code>with</code> closes the connection at the end.</li>
</ul>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>s.sendall(data)</code></td>
<td>Sends all bytes</td>
</tr>
<tr>
<td><code>s.recv(4096)</code></td>
<td>Receives <strong>up to</strong> 4096 bytes, as soon as something is there</td>
</tr>
<tr>
<td><code>s.settimeout(2)</code></td>
<td>Sets the time to wait for this socket</td>
</tr>
<tr>
<td><code>s.close()</code></td>
<td>Hangs up</td>
</tr>
</tbody></table></div>
<p>A network carries <strong>bytes</strong>. Encode text before you send it, and decode what you get.</p>
<p><code>recv</code> gives you what has arrived so far. That may be only the first piece. So you collect in a loop, until an empty result says that the other side has hung up:</p>
<pre><code class="language-python">answer = b&quot;&quot;
while piece := s.recv(4096):
    answer += piece
</code></pre>
<h2 id="s-who-speaks-first">Who speaks first?</h2>
<p>Some servers greet you as soon as you connect: SSH, FTP, mail. The greeting is called a <strong>banner</strong>, and often has the version in it. That helps you to find old software, and it helps attackers as well.</p>
<p>Others wait for you. A web server is silent until you ask. The language is <strong>HTTP</strong>, and a request is only text:</p>
<pre><code>GET /tides HTTP/1.1
Host: files01
Connection: close
</code></pre>
<p>Every line ends with <code>\\r\\n</code>, and an <strong>empty line</strong> says &quot;I am finished&quot;. Without it, the server waits, and so do you. <code>Connection: close</code> asks it to hang up after the answer. The answer begins with a line like <code>HTTP/1.1 200 OK</code>.</p>
<h2 id="s-open-closed-silent">Open, closed, silent</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>What happens</th>
<th>In Python</th>
<th>It means</th>
</tr>
</thead>
<tbody><tr>
<td>The connection works</td>
<td>No error</td>
<td><strong>Open</strong>: a program listens</td>
</tr>
<tr>
<td>Refused at once</td>
<td><code>ConnectionRefusedError</code></td>
<td><strong>Closed</strong>: the computer is there, nobody listens</td>
</tr>
<tr>
<td>Nothing</td>
<td><code>TimeoutError</code></td>
<td><strong>Filtered</strong>: a firewall drops the packets, or the computer is off</td>
</tr>
</tbody></table></div>
<p>All three are special cases of <code>OSError</code>, so <code>except OSError:</code> catches them together.</p>
<p>For many ports, <code>connect_ex</code> is practical: it gives you a number and raises no error. <code>0</code> is open, <code>111</code> is refused on Linux, and other numbers have other reasons. After a timeout you get <code>11</code>.</p>
<pre><code class="language-python">with socket.socket() as s:
    s.settimeout(0.5)
    result = s.connect_ex((&quot;files01&quot;, 445))
</code></pre>
<p>Each socket connects only once. Make a new one for every port.</p>
<h2 id="s-permission-comes-first">Permission comes first</h2>
<p>Checking ports is not an attack, but it is the first step of many. MITRE ATT&amp;CK lists it as T1046. Owners see it in their logs and do not know what you want. Some devices, like old printers and machines in factories, even fail because of it. So professionals work with a <strong>scope</strong>: a written permission that says what, when, who, and whom to call.</p>
<p>Put the scope into your tool. Then a typing mistake cannot get you into trouble. The module <code>ipaddress</code> calculates with networks:</p>
<pre><code class="language-python">import ipaddress
ip = ipaddress.ip_address(&quot;192.0.2.77&quot;)
ip in ipaddress.ip_network(&quot;192.0.2.0/24&quot;)     # True
</code></pre>
<p><code>/24</code> means: the first three numbers are fixed, and the last one may be anything. <code>network.hosts()</code> gives you all addresses for computers in it. Translate names into addresses <strong>before</strong> you check, because people type names.</p>
<h2 id="s-many-at-the-same-time">Many at the same time</h2>
<p>254 computers, one second of waiting each: more than four minutes. But your program does nothing in this time. <strong>Threads</strong> let it wait for many at once:</p>
<pre><code class="language-python">from concurrent.futures import ThreadPoolExecutor

def size(name):
    ...

with ThreadPoolExecutor(max_workers=20) as pool:
    for name, result in zip(names, pool.map(size, names)):
        print(name, result)
</code></pre>
<p><code>pool.map</code> calls the function for each entry, 20 at the same time, and gives the results in the right order. Do not exaggerate: hundreds of connections per second can bring a small device down.</p>
<h2 id="s-the-other-side">The other side</h2>
<p>A server is not much longer. It listens on a port and answers. Ports below 1024 need root.</p>
<pre><code class="language-python">with socket.create_server((&quot;127.0.0.1&quot;, 5000)) as server:
    connection, client = server.accept()      # waits for a visitor
    connection.sendall(b&quot;Good morning\\n&quot;)
    connection.close()
</code></pre>
<p>For real work there is <code>nmap</code>, which does all this better, and you will use it later. When you have built a scanner yourself, you understand what it tells you.</p>
<h2 id="s-what-is-different-here">What is different here</h2>
<p>The network in this lab exists only in your browser: a handful of computers of Harbourline. Your programs cannot reach anything outside of it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/howto/sockets.html" target="_blank" rel="noopener noreferrer">Socket programming HOWTO</a></li>
<li><a href="https://docs.python.org/3.12/library/socket.html" target="_blank" rel="noopener noreferrer">The module socket</a></li>
<li><a href="https://attack.mitre.org/techniques/T1046/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1046: network service discovery</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/115/final" target="_blank" rel="noopener noreferrer">NIST SP 800-115: security testing</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-31337",title:"The elite port",story:"In the 1980s hackers replaced letters by digits: 31337 reads as eleet, the elite. In 1998 a group called Cult of the Dead Cow showed Back Orifice, a program that controlled Windows computers from far away. Its port was 31337, of course. Old scanners still look for it.",clue:"Which port would somebody choose who thinks that he belongs to the elite? Check it, on any computer of the lab.",when:"knocked(web01, 31337) || knocked(files01, 31337) || knocked(backup01, 31337) || knocked(api, 31337) || tried(/31337/) || replLike(/31337/)",link:["Leet","https://en.wikipedia.org/wiki/Leet"],clueHtml:"Which port would somebody choose who thinks that he belongs to the elite? Check it, on any computer of the lab."},{id:"py-carna",title:"Somebody counted the whole internet",story:"In 2012 an unknown person wanted to know how many computers there are. He used about 420,000 devices that had an open door and no password, let them scan every address, and published a beautiful map. Clever, polite, and against the law in most countries. Nobody knows who it was.",clue:"How many IPv4 addresses are there? Let Python work out 2 to the power of 32.",when:"replLike(/2 ?\\*\\* ?32/) || tried(/2 ?\\*\\* ?32/)",link:["Carna botnet","https://en.wikipedia.org/wiki/Carna_botnet"],clueHtml:"How many IPv4 addresses are there? Let Python work out 2 to the power of 32."},{id:"py-berkeley",title:"Free sockets from Berkeley",story:"The functions connect, send and recv were written at the university of Berkeley for its own Unix, in 1983. Windows, Linux, your phone and Python all took them over, with the same names. When you write socket.connect, you use an invention that is older than the web.",clue:"Which service belongs to port 1? `socket.getservbyport` or `getservbyname` know old names. Ask for any.",when:"replLike(/getservby(port|name)\\(/) || tried(/getservby(port|name)\\(/)",link:["Berkeley sockets","https://en.wikipedia.org/wiki/Berkeley_sockets"],clueHtml:"Which service belongs to port 1? <code>socket.getservbyport</code> or <code>getservbyname</code> know old names. Ask for any."}]},{schema_version:1,id:"13-web-requests",title:"Web requests",summary:"Let Python use the web for you. Ask APIs, follow links, log in, keep tokens out of your code, and check whether a website sends the headers that protect its visitors.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["python","http","requests","api","json","tokens","security headers"],objectives:["Send requests and read answers","Use an API with a token","Log in and keep a session","Handle everything that can go wrong on the way"],standards:{nist:["SP 800-115"],cwe:["CWE-798","CWE-693"],owasp:["A05:2021","A07:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,files:[{path:"/home/learner/token.txt",age:1,mode:"600",content:`lab-token-5531
`},{path:"/home/learner/targets.txt",age:1,content:`Web services that you may use today (permission: Mary Oakley)

http://web01.harbourline.lab        the website, short name web01
http://web01:8080                   a second service, nobody knows what it is
http://api.harbourline.lab          the API, short name api
    GET  /v2/status                 state of the depots
    GET  /v2/whoami                 who am I? needs a token
    POST /v2/tickets                makes a ticket from JSON like {"title": "..."}

Training account for http://web01/login: user learner, password harbour-tour
`}],python:{open:"targets.txt",net:{web01:{ports:{"80":{http:{"GET /":{headers:{"X-Content-Type-Options":"nosniff"},body:`<!doctype html>
<html>
<head><title>Harbourline Logistics</title></head>
<body>
<h1>Harbourline Logistics</h1>
<p>We move your cargo.</p>
<ul>
<li><a href="/schedule">Schedule</a></li>
<li><a href="/contact">Contact</a></li>
<li><a href="http://api.harbourline.lab/v2/status">Status</a></li>
</ul>
<!-- TODO: remove /old-admin before the launch -->
</body>
</html>
`},"GET /schedule":{body:`<!doctype html>
<h1>Schedule</h1>
<p>Northwind 14:20 berth 4, Petrel 16:05 berth 2</p>
<a href="/">Home</a>
`},"GET /robots.txt":{type:"text/plain",body:`User-agent: *
Disallow: /old-admin
Disallow: /reports
Disallow: /crew
`},"GET /login":{body:`<!doctype html>
<h1>Log in</h1>
<form method="post" action="/login">
<input name="user"><input name="password" type="password"><button>Log in</button>
</form>
`},"POST /login":{form:{user:"learner",password:"harbour-tour"},ok:{headers:{"Set-Cookie":"sid=7f3a91c0; HttpOnly; Path=/"},body:`<h1>Welcome</h1>
`},bad:{status:401,body:`<h1>Wrong user name or password</h1>
`}},"GET /crew":{cookie:"sid=7f3a91c0",body:`<h1>Crew on duty</h1>
<p>Night watch: Lily Bright</p>
`}}}}}},tests:{status:{file:"status.py",title:"status.py URL prints the status, or one clear sentence",solution:`import sys

import requests

try:
    answer = requests.get(sys.argv[1], timeout=3)
except requests.Timeout:
    sys.exit("no answer in time")
except requests.ConnectionError:
    sys.exit("cannot connect")
print(answer.status_code, answer.reason)
`,cases:[{name:"a page that exists",args:["http://web01/schedule"],has:["/^200 OK\\s*$/"],want:"200 OK",code:0},{name:"a page that is missing",args:["http://web01/nowhere"],has:["/^404 Not Found\\s*$/"],want:"404 Not Found",say:"404 is an answer, not a failure of the connection."},{name:"a slow page",args:["http://web01/slow"],err:"/no answer in time/",code:"fail",noerr:!0,want:"no answer in time",say:"This page takes 6 seconds. Wait 3 at most."},{name:"a closed port",args:["http://web01:81/"],err:"/cannot connect/",code:"fail",noerr:!0,want:"cannot connect"}]},links:{file:"links.py",title:"links.py URL prints all links of a page, complete",solution:`import re
import sys
from urllib.parse import urljoin

import requests

page = requests.get(sys.argv[1], timeout=5)
page.raise_for_status()
for target in re.findall(r'href="([^"]+)"', page.text):
    print(urljoin(page.url, target))
`,cases:[{name:"the start page",args:["http://web01/"],has:["/^http:\\/\\/web01\\/schedule\\s*\\nhttp:\\/\\/web01\\/contact\\s*\\nhttp:\\/\\/api\\.harbourline\\.lab\\/v2\\/status\\s*$/"],want:`http://web01/schedule
http://web01/contact
http://api.harbourline.lab/v2/status`},{name:"links without a slash",args:["http://web01/docs/start"],net:{web01:{ports:{"80":{http:{"GET /docs/start":{body:'<a href="more">x</a> <a href="../crew">y</a>'}}}}}},has:["http://web01/docs/more","http://web01/crew"],say:"urljoin() knows the rules for links like more and ../crew."}]},robots:{file:"robots.py",title:"robots.py HOST checks what a site does not want to be found",solution:`import sys

import requests

base = f"http://{sys.argv[1]}"
text = requests.get(base + "/robots.txt", timeout=5).text
for line in text.splitlines():
    name, _, path = line.partition(":")
    if name.strip().lower() == "disallow" and path.strip():
        answer = requests.get(base + path.strip(), timeout=5)
        print(path.strip(), answer.status_code)
`,cases:[{name:"web01",args:["web01"],has:["/^\\/old-admin 403\\s*\\n\\/reports 404\\s*\\n\\/crew 403\\s*$/"],want:`/old-admin 403
/reports 404
/crew 403`},{name:"another site",args:["api"],net:{api:{ports:{"80":{http:{"GET /robots.txt":{type:"text/plain",body:`User-agent: *
Allow: /v2
Disallow:
Disallow: /v2/status
`}}}}}},has:["/^\\/v2\\/status 200\\s*$/"],want:"/v2/status 200",say:"Only lines with Disallow count, and an empty one means nothing."}]},whoami:{file:"whoami.py",title:"whoami.py takes the token from the environment",solution:`import os
import sys

import requests

token = os.environ.get("SHIP_TOKEN")
if not token:
    sys.exit("Please set SHIP_TOKEN")

answer = requests.get(
    "http://api/v2/whoami",
    headers={"Authorization": f"Bearer {token}"},
    timeout=5,
)
if answer.status_code == 401:
    sys.exit("The token is not valid")
me = answer.json()
print(me["user"], me["role"])
`,cases:[{name:"with the right token",env:{SHIP_TOKEN:"lab-token-5531"},has:["/^learner read-only\\s*$/"],want:"learner read-only"},{name:"without a token",code:"fail",noerr:!0,err:"/SHIP_TOKEN/",want:"a sentence that names SHIP_TOKEN, and an error code"},{name:"with a wrong token",env:{SHIP_TOKEN:"nonsense"},code:"fail",noerr:!0,not:["learner"],want:"a clear sentence and an error code, no traceback"}]},ticket:{file:"ticket.py",title:"ticket.py TITLE makes a ticket",solution:`import sys

import requests

answer = requests.post(
    "http://api/v2/tickets",
    json={"title": sys.argv[1]},
    timeout=5,
)
answer.raise_for_status()
ticket = answer.json()
print(ticket["id"], ticket["title"])
`,cases:[{name:"a ticket",args:["Close port 5432"],has:["/^1042 Close port 5432\\s*$/"],want:"1042 Close port 5432"},{name:"quotes in the title",args:['He said "no"'],has:['He said "no"'],say:"With json= the module writes correct JSON. Do not glue the text yourself."}]},crew:{file:"crew.py",title:"crew.py logs in and reads the page behind",solution:`import re
import sys

import requests

with requests.Session() as web:
    answer = web.post(
        "http://web01/login",
        data={"user": sys.argv[1], "password": sys.argv[2]},
        timeout=5,
    )
    if not answer.ok:
        sys.exit("login failed")
    page = web.get("http://web01/crew", timeout=5)
print(re.sub(r"<[^>]+>", "", page.text).strip())
`,cases:[{name:"with the training account",args:["learner","harbour-tour"],has:["Lily Bright"],code:0},{name:"with a wrong password",args:["learner","letmein"],not:["Lily"],code:"fail",noerr:!0,err:"/login failed/",want:"login failed, and an error code"}]},headers:{file:"headers.py",title:"headers.py URL names the protective headers that are missing",solution:`import sys

import requests

WANTED = [
    "Strict-Transport-Security",
    "Content-Security-Policy",
    "X-Content-Type-Options",
    "Referrer-Policy",
]

answer = requests.get(sys.argv[1], timeout=5)
for name in WANTED:
    if name not in answer.headers:
        print("missing:", name)
`,cases:[{name:"a page with none",args:["http://api/v2/status"],has:["/missing: Strict-Transport-Security\\s*\\nmissing: Content-Security-Policy\\s*\\nmissing: X-Content-Type-Options\\s*\\nmissing: Referrer-Policy\\s*$/"],want:"all four are missing, in the order of the task"},{name:"small letters",args:["http://web01/x"],net:{web01:{ports:{"80":{http:{"GET /x":{headers:{"content-security-policy":"default-src 'self'","referrer-policy":"no-referrer","x-content-type-options":"nosniff"},body:"ok"}}}}}},has:["/^missing: Strict-Transport-Security\\s*$/"],want:"missing: Strict-Transport-Security",say:"Header names may be written with small letters. answer.headers does not care, a normal dictionary does."}]}}}},checks:[{id:"code",title:"Ask for `http://web01/old-admin` with `requests` at the prompt. Which status code do you get?",type:"answer_submitted",prompt:"Status",accept:["403","403 Forbidden"],see:{t:"Ask and answer",id:"s-ask-and-answer"},near:[{k:"ans",v:"404",html:"That would be &quot;not here&quot;. Look at the code again."},{k:"ans",v:"200",html:"That is the start page. Ask for <code>/old-admin</code>."}],hints:["<code>python3</code>, then <code>import requests</code>.","<code>requests.get(&quot;http://web01/old-admin&quot;, timeout=5)</code> gives you the answer. Which attribute has the number?","With <code>.status_code</code> at the end you get <strong>403</strong>: the page is there, and you may not see it."],learnHtml:"What a browser shows as a page is for Python an object with parts: code, headers, text. The code comes first, because it says what the rest means. Read <code>targets.txt</code> to see what you may ask today.",answer:{v:"403"},titleHtml:"Ask for <code>http://web01/old-admin</code> with <code>requests</code> at the prompt. Which status code do you get?"},{id:"server",title:"What runs on `http://web01:8080/`? The header `Server` of its answer knows",type:"answer_submitted",prompt:"Server",accept:["ShipSync/2.8.1","ShipSync","ShipSync 2.8.1"],see:{t:"Ask and answer",id:"s-ask-and-answer"},near:[{k:"ans",v:"nginx",html:"That is the website on port 80. Ask port 8080."},{k:"ans",v:"nginx/1.24.0",html:"That is the website on port 80. Ask port 8080."},{k:"ans",v:"nginx/1.24.0 (Ubuntu)",html:"That is the website on port 80. Ask port 8080."}],hints:["The port stands behind the name in the address: <code>http://web01:8080/</code>.","<code>answer.headers</code> works like a dictionary.","<code>requests.get(&quot;http://web01:8080/&quot;, timeout=5).headers[&quot;Server&quot;]</code> gives <strong>ShipSync/2.8.1</strong>."],learnHtml:"Many servers write into each answer what they are. For an inventory that is a gift: you find services that nobody remembers. For attackers it is a gift as well, so careful owners switch it off.",answer:{v:"ShipSync/2.8.1"},titleHtml:"What runs on <code>http://web01:8080/</code>? The header <code>Server</code> of its answer knows"},{id:"json",title:"`http://api/v2/status` answers with JSON. Which depot is not `up`?",type:"answer_submitted",prompt:"Depot",accept:["east"],see:{t:"Ask and answer",id:"s-ask-and-answer"},near:[{k:"ans",v:"degraded",html:"That is its state. Which depot is it?"}],hints:["<code>requests.get(&quot;http://api/v2/status&quot;, timeout=5).json()</code>.","Look at the value of the key <code>depots</code>.","north and south are up. <strong>east</strong> is degraded."],learnHtml:"An <strong>API</strong> answers with data and not with a page. <code>answer.json()</code> turns it into dictionaries and lists, which you know well by now. One call, and you have the state of all depots.",answer:{v:"east"},titleHtml:"<code>http://api/v2/status</code> answers with JSON. Which depot is not <code>up</code>?"},{id:"status",title:"Write `status.py URL`: it prints code and reason, like `200 OK`. After 3 seconds it gives up with `no answer in time`, and without a connection it says `cannot connect`",type:"simulated_state",condition:"passes(status)",see:{t:"What can go wrong",id:"s-what-can-go-wrong"},near:[{k:"if",cond:"failed(status, a slow page) && !pyLike(status.py, /timeout/)",html:"Without <code>timeout=3</code>, your program waits as long as the server likes."},{k:"if",cond:"failed(status, a page that is missing) && pyLike(status.py, /raise_for_status/)",html:"404 is a good answer for this tool. Leave out <code>raise_for_status()</code>."},{k:"if",cond:"failed(status, a closed port) && pyLike(status.py, /except ConnectionError/)",html:"There are two with this name. Python&#39;s own is another one: write <code>requests.ConnectionError</code>."}],hints:["Put only the request into the <code>try</code>. Which two exceptions does the lesson name?","<code>requests.get(url, timeout=3)</code> raises <code>requests.Timeout</code> or <code>requests.ConnectionError</code>.","<code>except requests.Timeout: sys.exit(&quot;no answer in time&quot;)</code>, <code>except requests.ConnectionError: sys.exit(&quot;cannot connect&quot;)</code>, then <code>print(answer.status_code, answer.reason)</code>."],learnHtml:"A network fails in more ways than a file. Your tool should say in one sentence what happened. A 404 is no failure of the network: the server has answered, and this answer is what the person wants to know.",answer:{cmds:["cat > status.py << 'EOF'","import sys","","import requests","","try:","    answer = requests.get(sys.argv[1], timeout=3)","except requests.Timeout:",'    sys.exit("no answer in time")',"except requests.ConnectionError:",'    sys.exit("cannot connect")',"print(answer.status_code, answer.reason)","EOF","python3 status.py http://web01/schedule","python3 status.py http://web01/slow","python3 status.py http://web01:81/"]},titleHtml:"Write <code>status.py URL</code>: it prints code and reason, like <code>200 OK</code>. After 3 seconds it gives up with <code>no answer in time</code>, and without a connection it says <code>cannot connect</code>"},{id:"links",title:"Write `links.py URL`: it prints all links of a page as complete addresses",type:"simulated_state",condition:"passes(links)",see:{t:"Links in a page",id:"s-links-in-a-page"},near:[{k:"if",cond:"failed(links, links without a slash) && !failed(links, the start page)",html:"Gluing works for <code>/contact</code>, but not for <code>more</code> or <code>../crew</code>. Let <code>urljoin(page.url, target)</code> do it."},{k:"if",cond:`failed(links, the start page) && pyLike(links.py, /http:\\/\\/web01["'] ?\\+/)`,html:"One of the links is complete already. <code>urljoin</code> notices that."}],hints:["Get the page, find everything between <code>href=&quot;</code> and <code>&quot;</code>, make it complete, print it.","<code>re.findall(r&#39;href=&quot;([^&quot;]+)&quot;&#39;, page.text)</code> gives the targets.","In the loop: <code>print(urljoin(page.url, target))</code>, with <code>from urllib.parse import urljoin</code>."],learnHtml:"Search engines, testers and attackers begin in the same way: read a page and collect its links. A link like <code>/contact</code> is only complete together with the address of its page. <code>urljoin</code> puts them together.",answer:{cmds:["cat > links.py << 'EOF'","import re","import sys","from urllib.parse import urljoin","","import requests","","page = requests.get(sys.argv[1], timeout=5)","page.raise_for_status()",`for target in re.findall(r'href="([^"]+)"', page.text):`,"    print(urljoin(page.url, target))","EOF","python3 links.py http://web01/"]},titleHtml:"Write <code>links.py URL</code>: it prints all links of a page as complete addresses"},{id:"robots",title:"Write `robots.py HOST`: it reads `/robots.txt`, asks for every path behind `Disallow:`, and prints path and status, like `/old-admin 403`",type:"simulated_state",condition:"passes(robots)",see:{t:"Links in a page",id:"s-links-in-a-page"},near:[{k:"if",cond:"failed(robots, another site) && !failed(robots, web01)",html:"An empty <code>Disallow:</code> means that everything is allowed. Skip it. <code>Allow:</code> does not count either."},{k:"if",cond:"pyLike(robots.py, /raise_for_status/) && failed(robots)",html:"403 and 404 are the interesting answers here. Print them, do not stop."}],hints:["Get <code>http://HOST/robots.txt</code> and go through its lines.","A line looks like <code>Disallow: /reports</code>. Cut it at the colon and strip the parts. Skip those without a path.","<code>if name.strip().lower() == &quot;disallow&quot; and path.strip():</code>, then ask for the path and print path and <code>status_code</code>."],learnHtml:"<code>robots.txt</code> asks search engines to stay away from some paths. People often write down there what they want to hide, and so it is a map. Reading it is allowed for everybody. What you do with the paths needs permission.",answer:{cmds:["cat > robots.py << 'EOF'","import sys","","import requests","",'base = f"http://{sys.argv[1]}"','text = requests.get(base + "/robots.txt", timeout=5).text',"for line in text.splitlines():",'    name, _, path = line.partition(":")','    if name.strip().lower() == "disallow" and path.strip():',"        answer = requests.get(base + path.strip(), timeout=5)","        print(path.strip(), answer.status_code)","EOF","python3 robots.py web01"]},titleHtml:"Write <code>robots.py HOST</code>: it reads <code>/robots.txt</code>, asks for every path behind <code>Disallow:</code>, and prints path and status, like <code>/old-admin 403</code>"},{id:"role",title:"`http://api/v2/whoami` wants a token. Send the one from `token.txt` in the header `Authorization`. Which role do you have?",type:"answer_submitted",prompt:"Role",accept:["read-only","read only"],see:{t:"Tokens",id:"s-tokens"},near:[{k:"ans",v:"learner",html:"That is your name. What is your role?"},{k:"ans",v:"401",html:"The API does not know you yet. The word Bearer and a space belong in front of the token."}],hints:["<code>cat token.txt</code>. Then at the prompt: a dictionary with the header, and <code>headers=</code> in the call.","<code>headers = {&quot;Authorization&quot;: &quot;Bearer lab-token-5531&quot;}</code>, then <code>requests.get(&quot;http://api/v2/whoami&quot;, headers=headers, timeout=5).json()</code>.","The answer says <code>&#39;role&#39;: &#39;read-only&#39;</code>, so it is <strong>read-only</strong>."],learnHtml:"Without a token, the API says 401: I do not know you. The token goes into a <strong>header</strong>, with the word Bearer in front: &quot;whoever carries this&quot;. So everybody who gets hold of it is you, as far as the API can tell.",answer:{v:"read-only"},titleHtml:"<code>http://api/v2/whoami</code> wants a token. Send the one from <code>token.txt</code> in the header <code>Authorization</code>. Which role do you have?"},{id:"whoami",title:"Write `whoami.py`: it takes the token from the environment variable `SHIP_TOKEN` and prints user and role",detail:"Without the variable, or with a wrong token, it says so and ends with an error code. The token must not be in the program.",type:"simulated_state",condition:"passes(whoami) && !pyLike(whoami.py, /lab-token/)",see:{t:"Tokens",id:"s-tokens"},near:[{k:"if",cond:"passes(whoami) && pyLike(whoami.py, /lab-token/)",html:"It works, but the token is in the program. Remove it, also from comments."},{k:"if",cond:"failed(whoami, without a token) && pyerrLike(/KeyError",html:"&#39;SHIP_TOKEN&#39;/): <code>os.environ[&quot;...&quot;]</code> insists. Use <code>.get(...)</code> and say in one sentence what is missing."},{k:"if",cond:"failed(whoami, with a wrong token) && !failed(whoami, with the right token)",html:"With a wrong token there is no key <code>user</code>. Look at the status code before you use the answer."},{k:"if",cond:"passes(whoami) && !pyoutLike(/learner read-only/)",html:"The tests pass. Now for real: <code>SHIP_TOKEN=$(cat token.txt) python3 whoami.py</code>."}],hints:["<code>os.environ.get(&quot;SHIP_TOKEN&quot;)</code> gives the value, or None.","Two ways to fail: no variable, and status 401. For both, <code>sys.exit(&quot;...&quot;)</code>.","Run it with <code>SHIP_TOKEN=$(cat token.txt) python3 whoami.py</code>. Print <code>me[&quot;user&quot;], me[&quot;role&quot;]</code> with <code>me = answer.json()</code>."],learnHtml:"Now without the token in the code. The <strong>environment</strong> is a place outside of the program: everybody who runs it brings a token of his own. And when it is missing, the program says what it needs instead of failing somewhere later.",answer:{cmds:["cat > whoami.py << 'EOF'","import os","import sys","","import requests","",'token = os.environ.get("SHIP_TOKEN")',"if not token:",'    sys.exit("Please set SHIP_TOKEN")',"","answer = requests.get(",'    "http://api/v2/whoami",','    headers={"Authorization": f"Bearer {token}"},',"    timeout=5,",")","if answer.status_code == 401:",'    sys.exit("The token is not valid")',"me = answer.json()",'print(me["user"], me["role"])',"EOF","SHIP_TOKEN=$(cat token.txt) python3 whoami.py"]},titleHtml:"Write <code>whoami.py</code>: it takes the token from the environment variable <code>SHIP_TOKEN</code> and prints user and role",detailHtml:"Without the variable, or with a wrong token, it says so and ends with an error code. The token must not be in the program."},{id:"ticket",title:"Write `ticket.py TITLE`: it sends a new ticket as JSON to `http://api/v2/tickets` and prints number and title from the answer",type:"simulated_state",condition:"passes(ticket)",see:{t:"Send something",id:"s-send-something"},near:[{k:"if",cond:"pyLike(ticket.py, /data=/) && failed(ticket)",html:"<code>data=</code> sends a form. This API wants JSON: <code>json=</code>."},{k:"if",cond:"pyLike(ticket.py, /requests\\.get\\(/) && failed(ticket)",html:"GET only asks. To send something new, use <code>requests.post</code>."}],hints:["The method is <code>requests.post</code>. The title comes from <code>sys.argv[1]</code>.","<code>requests.post(&quot;http://api/v2/tickets&quot;, json={&quot;title&quot;: sys.argv[1]}, timeout=5)</code>.","The answer is JSON again: <code>ticket = answer.json()</code>, then <code>print(ticket[&quot;id&quot;], ticket[&quot;title&quot;])</code>."],learnHtml:"Your tools can write tickets by themselves: a scanner that finds an open database can report it at once. With <code>json=</code> you hand over a dictionary. The module makes correct JSON of it, with every quote in the right place.",answer:{cmds:["cat > ticket.py << 'EOF'","import sys","","import requests","","answer = requests.post(",'    "http://api/v2/tickets",','    json={"title": sys.argv[1]},',"    timeout=5,",")","answer.raise_for_status()","ticket = answer.json()",'print(ticket["id"], ticket["title"])',"EOF",'python3 ticket.py "Close port 5432 on web01"']},titleHtml:"Write <code>ticket.py TITLE</code>: it sends a new ticket as JSON to <code>http://api/v2/tickets</code> and prints number and title from the answer"},{id:"crew",title:"Write `crew.py USER PASSWORD`: it logs in at `http://web01/login` and prints the text of `http://web01/crew`",detail:"The fields of the form are user and password. When the login fails, it says login failed.",type:"simulated_state",condition:"passes(crew)",see:{t:"Stay logged in",id:"s-stay-logged-in"},near:[{k:"if",cond:"failed(crew, with the training account) && !pyLike(crew.py, /Session\\(/)",html:"The second request does not know about the login. Use one <code>requests.Session()</code> for both."},{k:"if",cond:"pyLike(crew.py, /json=/) && failed(crew)",html:"A form on a page wants <code>data=</code>, not <code>json=</code>."},{k:"if",cond:"failed(crew, with a wrong password)",html:"With a wrong password the server says 401. Look at <code>answer.ok</code> and stop with <code>sys.exit(&quot;login failed&quot;)</code>."}],hints:["<code>with requests.Session() as web:</code>, and then both requests with <code>web.</code> in front.","<code>web.post(&quot;http://web01/login&quot;, data={&quot;user&quot;: ..., &quot;password&quot;: ...}, timeout=5)</code>. If <code>not answer.ok</code>, stop with <code>login failed</code>.","Then <code>page = web.get(&quot;http://web01/crew&quot;, timeout=5)</code> and <code>print(page.text)</code>. If you like, remove the tags with <code>re.sub(r&quot;&lt;[^&gt;]+&gt;&quot;, &quot;&quot;, page.text)</code>."],learnHtml:"The server recognises you by a <strong>cookie</strong> after the login. In a Session, Python keeps it and sends it along. Check whether the login worked before you go on, or your tool will search for the crew on an error page.",answer:{cmds:["cat > crew.py << 'EOF'","import re","import sys","","import requests","","with requests.Session() as web:","    answer = web.post(",'        "http://web01/login",','        data={"user": sys.argv[1], "password": sys.argv[2]},',"        timeout=5,","    )","    if not answer.ok:",'        sys.exit("login failed")','    page = web.get("http://web01/crew", timeout=5)','print(re.sub(r"<[^>]+>", "", page.text).strip())',"EOF","python3 crew.py learner harbour-tour"]},titleHtml:"Write <code>crew.py USER PASSWORD</code>: it logs in at <code>http://web01/login</code> and prints the text of <code>http://web01/crew</code>",detailHtml:"The fields of the form are user and password. When the login fails, it says login failed."},{id:"headers",title:"Write `headers.py URL`: it prints `missing: NAME` for each of these headers that the answer does not have",detail:"Strict-Transport-Security, Content-Security-Policy, X-Content-Type-Options, Referrer-Policy. In this order.",type:"simulated_state",condition:"passes(headers)",see:{t:"Headers that protect",id:"s-headers-that-protect"},near:[{k:"if",cond:"failed(headers, small letters) && !failed(headers, a page with none)",html:"Did you turn the headers into a normal dictionary? <code>answer.headers</code> ignores capitals, <code>dict(...)</code> does not."}],hints:["A list with the four names, a loop, one question.","<code>if name not in answer.headers:</code> with <code>print(&quot;missing:&quot;, name)</code>.","Get the page with <code>answer = requests.get(sys.argv[1], timeout=5)</code>, and copy the names from the task, in this order."],learnHtml:"With a few words in its answer, a server can switch on protection in every browser. This check is in all web scanners, and now in yours. Names of headers may come in small or capital letters, and <code>answer.headers</code> does not mind.",answer:{cmds:["cat > headers.py << 'EOF'","import sys","","import requests","","WANTED = [",'    "Strict-Transport-Security",','    "Content-Security-Policy",','    "X-Content-Type-Options",','    "Referrer-Policy",',"]","","answer = requests.get(sys.argv[1], timeout=5)","for name in WANTED:","    if name not in answer.headers:",'        print("missing:", name)',"EOF","python3 headers.py http://web01/"]},titleHtml:"Write <code>headers.py URL</code>: it prints <code>missing: NAME</code> for each of these headers that the answer does not have",detailHtml:"Strict-Transport-Security, Content-Security-Policy, X-Content-Type-Options, Referrer-Policy. In this order."},{id:"how",title:"Check the start page `http://web01/`. How many of the four are missing there?",type:"answer_submitted",prompt:"Missing",accept:["3","three"],see:{t:"Headers that protect",id:"s-headers-that-protect"},near:[{k:"ans",v:"4",html:"That is the API. Check the start page of web01, <code>http://web01/</code>."},{k:"ans",v:"1",html:"One is there. How many are missing?"}],hints:["Run your tool with the address of the start page.","Count the lines.","Only X-Content-Type-Options is there, so <strong>3</strong> are missing."],learnHtml:"A finding is only useful with an explanation. For each missing header, say what it would prevent, and how serious that is here. For a page without login and without private data, it is a small one.",answer:{v:"3"},titleHtml:"Check the start page <code>http://web01/</code>. How many of the four are missing there?"}],flags:[],quiz:[{id:"q1",prompt:"Why should every request have a `timeout`?",options:["The server demands it and refuses requests without one","Without it, your program can wait for ever","It makes the answer smaller"],correct:1,explanation:"`requests` has no limit of its own. A tool that runs at night would hang until somebody notices.",promptHtml:"Why should every request have a <code>timeout</code>?",optionsHtml:["The server demands it and refuses requests without one","Without it, your program can wait for ever","It makes the answer smaller"],explHtml:"<code>requests</code> has no limit of its own. A tool that runs at night would hang until somebody notices."},{id:"q2",prompt:"What is the difference between `data=` and `json=` in `requests.post`?",options:["`data=` sends form fields, `json=` sends JSON","`data=` is for text, `json=` is only for files","`data=` is encrypted on the way, `json=` is not"],correct:0,explanation:"Forms on web pages usually want `data=`. APIs mostly want `json=`. The right Content-Type header comes with it.",promptHtml:"What is the difference between <code>data=</code> and <code>json=</code> in <code>requests.post</code>?",optionsHtml:["<code>data=</code> sends form fields, <code>json=</code> sends JSON","<code>data=</code> is for text, <code>json=</code> is only for files","<code>data=</code> is encrypted on the way, <code>json=</code> is not"],explHtml:"Forms on web pages usually want <code>data=</code>. APIs mostly want <code>json=</code>. The right Content-Type header comes with it."},{id:"q3",prompt:"A token stands in your program, and the program is on GitHub. What do you do first?",options:["Rename the variable, so that nobody notices it","Make the repository private as fast as you can","Delete the line and upload the program again","Make the token invalid and create a new one"],correct:3,explanation:"Robots find such tokens within minutes, and the history keeps the old line. Only a new token helps.",promptHtml:"A token stands in your program, and the program is on GitHub. What do you do first?",optionsHtml:["Rename the variable, so that nobody notices it","Make the repository private as fast as you can","Delete the line and upload the program again","Make the token invalid and create a new one"],explHtml:"Robots find such tokens within minutes, and the history keeps the old line. Only a new token helps."},{id:"q4",prompt:"What does robots.txt protect?",options:["All paths in it: the server refuses visitors who ask for them","Only files with passwords, all other paths stay open","Nothing. It is only a request, and everybody can read it"],correct:2,explanation:"It can even point to interesting places. What nobody may see needs a real check on the server.",promptHtml:"What does robots.txt protect?",optionsHtml:["All paths in it: the server refuses visitors who ask for them","Only files with passwords, all other paths stay open","Nothing. It is only a request, and everybody can read it"],explHtml:"It can even point to interesting places. What nobody may see needs a real check on the server."},{id:"q5",prompt:"Status 401 or 403: what is the difference?",options:["401: the server has an error. 403: the page has moved","401: page missing. 403: deleted","401: who are you? 403: you may not see this"],correct:2,explanation:"With 401, log in or send a token. With 403, another account may help, or nothing.",promptHtml:"Status 401 or 403: what is the difference?",optionsHtml:["401: the server has an error. 403: the page has moved","401: page missing. 403: deleted","401: who are you? 403: you may not see this"],explHtml:"With 401, log in or send a token. With 403, another account may help, or nothing."}],groups:[{title:"Ask the web",checks:["code","server","json","status"]},{title:"Look around",checks:["links","robots"]},{title:"Who are you?",checks:["role","whoami","ticket","crew"]},{title:"Check a site",checks:["headers","how"]}],walk:`<ol>
<li><code>requests.get(&quot;http://web01/old-admin&quot;, timeout=5).status_code</code>: 403</li>
<li><code>requests.get(&quot;http://web01:8080/&quot;, timeout=5).headers[&quot;Server&quot;]</code>: ShipSync/2.8.1</li>
<li><code>requests.get(&quot;http://api/v2/status&quot;, timeout=5).json()</code>: east is degraded</li>
<li><code>status.py</code>: <code>except requests.Timeout</code>, <code>except requests.ConnectionError</code></li>
<li><code>links.py</code>: a pattern for <code>href=&quot;...&quot;</code>, and <code>urljoin</code></li>
<li><code>robots.py</code>: split at the colon, ask, print</li>
<li><code>headers={&quot;Authorization&quot;: &quot;Bearer lab-token-5531&quot;}</code>: read-only</li>
<li><code>whoami.py</code>: <code>os.environ.get(&quot;SHIP_TOKEN&quot;)</code></li>
<li><code>ticket.py</code>: <code>requests.post(url, json={&quot;title&quot;: ...})</code></li>
<li><code>crew.py</code>: <code>requests.Session()</code>, first <code>post</code>, then <code>get</code></li>
<li><code>headers.py</code>: <code>if name not in answer.headers</code></li>
<li><code>python3 headers.py http://web01/</code>: 3 are missing</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to ask for web pages and APIs in Python</li>
<li>What can go wrong on the way, and how your tool should react</li>
<li>How to send tokens, forms and JSON</li>
<li>How to check a website for missing protection</li>
</ul>
<h2 id="s-ask-and-answer">Ask and answer</h2>
<p>The web works with questions and answers. A <strong>request</strong> has a method, an address and headers. An <strong>answer</strong> has a status, headers and a body. The module <strong>requests</strong> makes this easy. It is not part of Python, but installed on many systems, also on this one.</p>
<pre><code class="language-python">import requests

answer = requests.get(&quot;http://files01/&quot;, timeout=5)
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>answer.status_code</code></td>
<td><code>200</code></td>
</tr>
<tr>
<td><code>answer.reason</code></td>
<td><code>&#39;OK&#39;</code></td>
</tr>
<tr>
<td><code>answer.ok</code></td>
<td>True for codes below 400</td>
</tr>
<tr>
<td><code>answer.text</code></td>
<td>The body as text</td>
</tr>
<tr>
<td><code>answer.content</code></td>
<td>The body as bytes, for pictures and downloads</td>
</tr>
<tr>
<td><code>answer.json()</code></td>
<td>The body as Python data, when it is JSON</td>
</tr>
<tr>
<td><code>answer.headers[&quot;Server&quot;]</code></td>
<td>One header. Capitals do not matter</td>
</tr>
<tr>
<td><code>answer.url</code></td>
<td>Where you ended up. <code>requests</code> follows redirects by itself</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Codes</th>
<th>Mean</th>
</tr>
</thead>
<tbody><tr>
<td>200 to 299</td>
<td>Fine</td>
</tr>
<tr>
<td>300 to 399</td>
<td>It is somewhere else</td>
</tr>
<tr>
<td>400 to 499</td>
<td>Your request has a problem: 401 who are you, 403 you may not, 404 not here</td>
</tr>
<tr>
<td>500 to 599</td>
<td>The server has a problem</td>
</tr>
</tbody></table></div>
<p>Methods: <code>GET</code> asks for something, <code>POST</code> sends something new. There are more, and a module of its own about HTTP will follow.</p>
<p>Python also has <code>urllib.request</code> on board. It works without installation, but you have to do more yourself.</p>
<h2 id="s-what-can-go-wrong">What can go wrong</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Exception</th>
<th>Reason</th>
</tr>
</thead>
<tbody><tr>
<td><code>requests.ConnectionError</code></td>
<td>No such name, or the port is closed</td>
</tr>
<tr>
<td><code>requests.Timeout</code></td>
<td>The server took too long</td>
</tr>
<tr>
<td><code>requests.HTTPError</code></td>
<td>You called <code>answer.raise_for_status()</code>, and the code was 400 or more</td>
</tr>
<tr>
<td><code>requests.RequestException</code></td>
<td>The parent of all of them</td>
</tr>
</tbody></table></div>
<ul>
<li>Always set <code>timeout=</code>. Without it, <code>requests</code> waits for ever.</li>
<li>A 404 is <strong>not</strong> an exception. The connection worked, and the server said no. Look at the code, or call <code>raise_for_status()</code>.</li>
<li>For a tool, turn each exception into one sentence and an exit code.</li>
</ul>
<h2 id="s-parameters">Parameters</h2>
<p>Do not glue questions into an address yourself. <code>params=</code> takes care of spaces and special signs:</p>
<pre><code class="language-python">requests.get(&quot;http://api/v2/search&quot;, params={&quot;q&quot;: &quot;berth 4&quot;}, timeout=5)
# asks for http://api/v2/search?q=berth+4
</code></pre>
<h2 id="s-links-in-a-page">Links in a page</h2>
<p>A link in HTML looks like <code>&lt;a href=&quot;/tides&quot;&gt;</code>. For simple pages, a pattern finds it. For real pages use a parser: <code>html.parser</code> from Python, or the package Beautiful Soup.</p>
<p>Links are often not complete. <code>urljoin</code> from <code>urllib.parse</code> knows all the rules:</p>
<pre><code class="language-python">urljoin(&quot;http://files01/docs/a&quot;, &quot;b&quot;)       # http://files01/docs/b
urljoin(&quot;http://files01/docs/a&quot;, &quot;/b&quot;)      # http://files01/b
</code></pre>
<p>Before the first request, think of your scope. A program that follows links leaves your permission with one step.</p>
<p>The text method <code>partition</code> cuts once and always gives three parts, also when the sign is missing: <code>&quot;Allow: /tides&quot;.partition(&quot;:&quot;)</code> is <code>(&#39;Allow&#39;, &#39;:&#39;, &#39; /tides&#39;)</code>. That is practical for lines like the ones in the next file.</p>
<p>The file <code>/robots.txt</code> tells search engines which paths they should leave alone. It is a polite request and not a lock. Testers read it early, because people write into it what they would like to hide.</p>
<h2 id="s-tokens">Tokens</h2>
<p>An <strong>API</strong> is a website for programs. It often wants a <strong>token</strong>, a long secret text in a header:</p>
<pre><code class="language-python">headers = {&quot;Authorization&quot;: &quot;Bearer abc123&quot;}
requests.get(url, headers=headers, timeout=5)
</code></pre>
<p>Whoever has the token is you. So a token must never stand in a program: programs are copied, shown and uploaded. This is CWE-798, and robots search GitHub for it day and night. Take it from outside:</p>
<pre><code class="language-python">import os
token = os.environ.get(&quot;MAP_TOKEN&quot;)
</code></pre>
<p>In the shell you set it with <code>export MAP_TOKEN=...</code>, or for one command only: <code>MAP_TOKEN=abc123 python3 map.py</code>. <code>$(cat file)</code> fills in the content of a file, and then the token is not in your history. If a token ever gets out, declare it invalid and make a new one.</p>
<h2 id="s-send-something">Send something</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>Sends</th>
</tr>
</thead>
<tbody><tr>
<td><code>requests.post(url, json={&quot;a&quot;: 1})</code></td>
<td>JSON. Most APIs want this</td>
</tr>
<tr>
<td><code>requests.post(url, data={&quot;a&quot;: 1})</code></td>
<td>Fields, like a form on a page</td>
</tr>
</tbody></table></div>
<h2 id="s-stay-logged-in">Stay logged in</h2>
<p>After a login, the server gives you a <strong>cookie</strong>: a small text that you show with every further request. A <strong>Session</strong> keeps cookies for you:</p>
<pre><code class="language-python">with requests.Session() as web:
    web.post(&quot;http://files01/login&quot;, data={...}, timeout=5)
    page = web.get(&quot;http://files01/private&quot;, timeout=5)
</code></pre>
<p>With two separate calls of <code>requests.post</code> and <code>requests.get</code>, the second one would not know anything about the login.</p>
<h2 id="s-headers-that-protect">Headers that protect</h2>
<p>Some headers in an answer switch on protection in the browser. They cost nothing, and they are often missing:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Header</th>
<th>Protects against</th>
</tr>
</thead>
<tbody><tr>
<td><code>Strict-Transport-Security</code></td>
<td>Somebody on the way who turns HTTPS into HTTP. It only counts over HTTPS</td>
</tr>
<tr>
<td><code>Content-Security-Policy</code></td>
<td>Foreign scripts in your page</td>
</tr>
<tr>
<td><code>X-Content-Type-Options</code></td>
<td>The browser guessing file types</td>
</tr>
<tr>
<td><code>Referrer-Policy</code></td>
<td>Addresses with private parts that leak to other sites</td>
</tr>
</tbody></table></div>
<p>A missing header is a hint, not a hole. Write it into a report with low priority, together with what it is good for.</p>
<h2 id="s-be-a-good-guest">Be a good guest</h2>
<p>Ask slowly, and only what you need. Say who you are in the header <code>User-Agent</code>. Use only services that belong to you, that invite you to use them, or for which you have written permission. In this lab, all addresses are simulated.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://requests.readthedocs.io/en/latest/user/quickstart/" target="_blank" rel="noopener noreferrer">Requests: quickstart</a></li>
<li><a href="https://docs.python.org/3.12/library/urllib.request.html" target="_blank" rel="noopener noreferrer">urllib.request in the standard library</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status" target="_blank" rel="noopener noreferrer">HTTP status codes, explained by MDN</a></li>
<li><a href="https://owasp.org/www-project-secure-headers/" target="_blank" rel="noopener noreferrer">OWASP: secure headers</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-leakedkey",title:"One key, 57 million people",story:"In 2016 attackers found a password-like key in a program of Uber, in a private folder on GitHub. It opened a store with the data of 57 million people. The company paid them 100,000 dollars and kept quiet for a year. Keys in programs do not stay secret, not even in private folders.",clue:"Where do secrets live instead? List all variables of your environment, in the shell or with `os.environ`.",when:"tried(/^\\s*(env|printenv)\\s*(\\||$)/) || replLike(/environ\\s*\\)?\\s*$/) || tried(/python3 -c .*environ\\)/)",link:["Uber paid hackers $100K to conceal the breach","https://www.darkreading.com/cyberattacks-data-breaches/uber-paid-hackers-100k-to-conceal-2016-data-breach"],clueHtml:"Where do secrets live instead? List all variables of your environment, in the shell or with <code>os.environ</code>."},{id:"py-urllib",title:"One, two, three, and none of them",story:"Python had urllib, then urllib2, and later the package urllib3, which is not part of Python. In 2011 Kenneth Reitz was tired of it and wrote requests, HTTP for Humans. Today it is downloaded more than ten million times a day. And below its surface works: urllib3.",clue:"Ask for a page without requests, only with what Python has on board.",when:"replLike(/urlopen\\(|import urllib\\.request/) || tried(/urlopen\\(/)",link:["requests on PyPI","https://pypi.org/project/requests/"],clueHtml:"Ask for a page without requests, only with what Python has on board."},{id:"py-402",title:"The code that waits for its money",story:"Status 404 is famous, and nobody knows its neighbour 402: Payment Required. The authors of HTTP expected that people would soon pay small sums for single pages, and kept a number free for it. The digital coins never came. After 30 years the standard still says: reserved for future use.",clue:"Ask Python for the name of number 402: `http.HTTPStatus(402)`, after `import http`.",when:"replLike(/\\b402\\b/) || tried(/\\b402\\b/)",link:["402 Payment Required","https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/402"],clueHtml:"Ask Python for the name of number 402: <code>http.HTTPStatus(402)</code>, after <code>import http</code>."}]},{schema_version:1,id:"14-command-line-tools",title:"Command-line tools",summary:"Turn a script into a tool that others like to use. Options with help, pipes, exit codes, JSON for other programs, and commands of its own, without the hole that lets a guest run anything he likes.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["python","argparse","cli","exit codes","pipes","subprocess","command injection"],objectives:["Read options and arguments with argparse","Work in pipes and with exit codes","Write output for people and for programs","Start other programs safely"],standards:{mitre_attack:["T1059.004"],nist:["SP 800-218"],cwe:["CWE-78"],owasp:["A03:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,files:[{path:"/home/learner/logs/auth.log",age:.2,content:`Nov 18 01:00:00 files01 sshd[4100]: Failed password for root from 203.0.113.45 port 40000 ssh2
Nov 18 01:03:17 files01 sshd[4101]: Failed password for root from 203.0.113.45 port 40037 ssh2
Nov 18 01:06:34 files01 sshd[4102]: Failed password for root from 203.0.113.45 port 40074 ssh2
Nov 18 01:09:51 files01 sshd[4103]: Failed password for root from 203.0.113.45 port 40111 ssh2
Nov 18 01:12:08 files01 sshd[4104]: Failed password for root from 203.0.113.45 port 40148 ssh2
Nov 18 01:15:25 files01 sshd[4105]: Failed password for root from 203.0.113.45 port 40185 ssh2
Nov 18 01:18:42 files01 sshd[4106]: Failed password for root from 203.0.113.45 port 40222 ssh2
Nov 18 02:00:07 files01 sshd[4107]: Failed password for martin from 198.51.100.23 port 40001 ssh2
Nov 18 02:03:24 files01 sshd[4108]: Failed password for martin from 198.51.100.23 port 40038 ssh2
Nov 18 02:06:41 files01 sshd[4109]: Failed password for martin from 198.51.100.23 port 40075 ssh2
Nov 18 02:09:58 files01 sshd[4110]: Failed password for martin from 198.51.100.23 port 40112 ssh2
Nov 18 02:12:15 files01 sshd[4111]: Failed password for martin from 198.51.100.23 port 40149 ssh2
Nov 18 02:40:00 files01 sshd[4112]: Accepted password for martin from 198.51.100.23 port 50140 ssh2
Nov 18 03:00:14 files01 sshd[4113]: Failed password for mary from 10.20.4.31 port 40002 ssh2
Nov 18 03:03:31 files01 sshd[4114]: Failed password for mary from 10.20.4.31 port 40039 ssh2
Nov 18 04:00:21 files01 sshd[4115]: Failed password for invalid user admin from 192.0.2.10 port 40003 ssh2
`},{path:"/home/learner/tides.py",age:20,content:`#!/usr/bin/env python3
"""Show the high tides of the next days. A training version with made-up numbers."""
import argparse

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("harbour", help="name of the harbour, for example north")
parser.add_argument("-d", "--days", type=int, default=3, metavar="N", help="how many days (default: %(default)s)")
parser.add_argument("--unit", choices=["m", "ft"], default="m", help="metres or feet (default: %(default)s)")
parser.add_argument("--night", action="store_true", help="only tides between 22:00 and 06:00")
args = parser.parse_args()

start = sum(args.harbour.encode()) % 720
for day in range(args.days):
    for n in range(2):
        minute = (start + day * 50 + n * 745) % 1440
        hour = minute // 60
        if args.night and 6 <= hour < 22:
            continue
        height = 3.1 + (day * 7 + n * 3) % 10 / 10
        if args.unit == "ft":
            height *= 3.2808
        print(f"day {day + 1}  {hour:02d}:{minute % 60:02d}  {height:.1f} {args.unit}")
`},{path:"/home/learner/look.py",age:20,content:`# Shows log lines with a word. Usage: python3 look.py WORD
import os
import sys

os.system("grep " + sys.argv[1] + " logs/auth.log")
`}],python:{open:"tides.py",tests:{file:{file:"hunt.py",title:"Step 1: hunt.py FILE counts failed passwords",solution:`import argparse
import re


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("file")
    args = parser.parse_args()

    count = 0
    with open(args.file) as f:
        for line in f:
            if re.search("Failed password", line):
                count += 1
    print(count)


if __name__ == "__main__":
    main()
`,cases:[{name:"counts",args:["t.log"],files:{"t.log":`x Failed password for a from 192.0.2.1 port 1
x Accepted password for a from 192.0.2.1 port 1
x Failed password for b from 192.0.2.2 port 1
`},has:["/^2\\s*$/"],want:"2"},{name:"without a file",code:2,err:"/usage: hunt\\.py[\\s\\S]*required/",want:"a line with usage, and the exit code 2",say:"argparse does this for you."}]},threshold:{file:"hunt.py",title:"Step 2: -t N shows addresses with at least N failures",solution:`#!/usr/bin/env python3
import argparse
import re
from collections import Counter


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("file")
    parser.add_argument("-t", "--threshold", type=int, default=5, metavar="N")
    args = parser.parse_args()

    with open(args.file) as f:
        lines = f.readlines()

    counts = Counter()
    for line in lines:
        hit = re.search(r"Failed password for .* from (\\S+)", line)
        if hit:
            counts[hit[1]] += 1
    found = [(ip, n) for ip, n in counts.most_common() if n >= args.threshold]
    for ip, n in found:
        print(ip, n)


if __name__ == "__main__":
    main()
`,cases:[{name:"five by default",args:["logs/auth.log"],has:["/^203\\.0\\.113\\.45[ :,]+7\\s*\\n198\\.51\\.100\\.23[ :,]+5\\s*$/"],want:`203.0.113.45 7
198.51.100.23 5`},{name:"with -t 2",args:["-t","2","logs/auth.log"],has:["/10\\.20\\.4\\.31[ :,]+2\\s*$/"],not:["192.0.2.10"],want:"three addresses, the last one is 10.20.4.31 2"},{name:"the long name behind the file",args:["logs/auth.log","--threshold=6"],has:["/^203\\.0\\.113\\.45[ :,]+7\\s*$/"],want:"203.0.113.45 7"},{name:"a word in place of the number",args:["-t","many","logs/auth.log"],code:2,err:"/invalid int value/",want:"an error from argparse, exit code 2",say:"type=int checks it for you."}]},help:{file:"hunt.py",title:"Step 3: -h explains the tool",solution:`#!/usr/bin/env python3
"""Find addresses that fail to log in again and again."""
import argparse
import re
from collections import Counter


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", help="the auth log to read")
    parser.add_argument("-t", "--threshold", type=int, default=5, metavar="N",
                        help="report from N failures on (default: %(default)s)")
    args = parser.parse_args()

    with open(args.file) as f:
        lines = f.readlines()

    counts = Counter()
    for line in lines:
        hit = re.search(r"Failed password for .* from (\\S+)", line)
        if hit:
            counts[hit[1]] += 1
    found = [(ip, n) for ip, n in counts.most_common() if n >= args.threshold]
    for ip, n in found:
        print(ip, n)


if __name__ == "__main__":
    main()
`,cases:[{name:"a sentence about the tool",args:["-h"],has:["/^usage: hunt\\.py[\\s\\S]*?\\n\\n\\S[^\\n]{14,}\\n[\\s\\S]*positional/"],want:"a sentence between the line with usage and the list of arguments",say:"ArgumentParser(description=...) prints it."},{name:"a text for the file",args:["-h"],has:["/^  file\\s+\\S.{5,}/m"],want:"a short explanation next to file"},{name:"a text for the threshold",args:["-h"],has:["/--threshold[^\\n]*?(\\n {10,}| {2,})\\S.{5,}/"],want:"a short explanation next to --threshold"}]},stdin:{file:"hunt.py",title:"Step 4: works in a pipe",solution:`#!/usr/bin/env python3
"""Find addresses that fail to log in again and again."""
import argparse
import re
import sys
from collections import Counter


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", nargs="?", default="-", help="the auth log to read, or - for standard input")
    parser.add_argument("-t", "--threshold", type=int, default=5, metavar="N",
                        help="report from N failures on (default: %(default)s)")
    args = parser.parse_args()

    if args.file == "-":
        lines = sys.stdin.readlines()
    else:
        with open(args.file) as f:
            lines = f.readlines()

    counts = Counter()
    for line in lines:
        hit = re.search(r"Failed password for .* from (\\S+)", line)
        if hit:
            counts[hit[1]] += 1
    found = [(ip, n) for ip, n in counts.most_common() if n >= args.threshold]
    for ip, n in found:
        print(ip, n)


if __name__ == "__main__":
    main()
`,cases:[{name:"without a file",stdin:`x Failed password for a from 192.0.2.1 port 1
`,args:["-t","1"],has:["/^192\\.0\\.2\\.1[ :,]+1\\s*$/"],want:"192.0.2.1 1"},{name:"with a single dash",stdin:`x Failed password for a from 192.0.2.1 port 1
`,args:["-t","1","-"],has:["/^192\\.0\\.2\\.1[ :,]+1\\s*$/"],want:"192.0.2.1 1",say:"On Linux, - as a file name means standard input."},{name:"a file still works",args:["logs/auth.log"],stdin:"",has:["/^203\\.0\\.113\\.45[ :,]+7/"]}]},codes:{file:"hunt.py",title:"Step 5: tells other programs what happened",solution:`#!/usr/bin/env python3
"""Find addresses that fail to log in again and again."""
import argparse
import re
import sys
from collections import Counter


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", nargs="?", default="-", help="the auth log to read, or - for standard input")
    parser.add_argument("-t", "--threshold", type=int, default=5, metavar="N",
                        help="report from N failures on (default: %(default)s)")
    args = parser.parse_args()

    try:
        if args.file == "-":
            lines = sys.stdin.readlines()
        else:
            with open(args.file) as f:
                lines = f.readlines()
    except OSError as error:
        print(f"{args.file}: {error.strerror}", file=sys.stderr)
        return 2

    counts = Counter()
    for line in lines:
        hit = re.search(r"Failed password for .* from (\\S+)", line)
        if hit:
            counts[hit[1]] += 1
    found = [(ip, n) for ip, n in counts.most_common() if n >= args.threshold]
    for ip, n in found:
        print(ip, n)
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
`,cases:[{name:"something found",args:["logs/auth.log"],has:["203.0.113.45"],code:1,want:"the list, and exit code 1"},{name:"nothing found",args:["-t","50","logs/auth.log"],code:0},{name:"a missing file",args:["nowhere.log"],code:2,noerr:!0,err:"/nowhere\\.log/",want:"one sentence with the name of the file on the error output, and exit code 2",say:"A traceback ends with code 1, and that would mean: found something."}]},json:{file:"hunt.py",title:"Step 6: --json for programs, -v for people",solution:`#!/usr/bin/env python3
"""Find addresses that fail to log in again and again."""
import argparse
import json
import re
import sys
from collections import Counter


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", nargs="?", default="-", help="the auth log to read, or - for standard input")
    parser.add_argument("-t", "--threshold", type=int, default=5, metavar="N",
                        help="report from N failures on (default: %(default)s)")
    parser.add_argument("--json", action="store_true", help="print JSON for other programs")
    parser.add_argument("-v", "--verbose", action="store_true", help="say what happens")
    args = parser.parse_args()

    try:
        if args.file == "-":
            lines = sys.stdin.readlines()
        else:
            with open(args.file) as f:
                lines = f.readlines()
    except OSError as error:
        print(f"{args.file}: {error.strerror}", file=sys.stderr)
        return 2
    if args.verbose:
        print(f"read {len(lines)} lines", file=sys.stderr)

    counts = Counter()
    for line in lines:
        hit = re.search(r"Failed password for .* from (\\S+)", line)
        if hit:
            counts[hit[1]] += 1
    found = [(ip, n) for ip, n in counts.most_common() if n >= args.threshold]
    if args.json:
        print(json.dumps([{"address": ip, "failures": n} for ip, n in found]))
    else:
        for ip, n in found:
            print(ip, n)
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
`,cases:[{name:"JSON",args:["--json","logs/auth.log"],has:['/^\\s*\\[\\s*\\{\\s*"address": "203\\.0\\.113\\.45",\\s*"failures": 7\\s*\\},\\s*\\{\\s*"address": "198\\.51\\.100\\.23",\\s*"failures": 5\\s*\\}\\s*\\]\\s*$/'],want:'[{"address": "203.0.113.45", "failures": 7}, {"address": "198.51.100.23", "failures": 5}]'},{name:"JSON when nothing is found",args:["--json","-t","50","logs/auth.log"],has:["/^\\s*\\[\\s*\\]\\s*$/"],want:"[]",say:"The other program expects JSON every time."},{name:"messages do not disturb",args:["--json","-v","logs/auth.log"],has:["/^\\s*\\[/"],not:["read"],err:"/\\d+ lines/",want:'JSON on the normal output, and a message like "read 16 lines" on the error output',say:"print(..., file=sys.stderr) keeps the data clean."},{name:"without --json",args:["logs/auth.log"],has:["/^203\\.0\\.113\\.45[ :,]+7/"],not:["{"]}]},hosts:{file:"hosts.py",title:"hosts.py add NAME ADDRESS, hosts.py list",solution:`import argparse
import json
from pathlib import Path

STORE = Path("hosts.json")


def load():
    return json.loads(STORE.read_text()) if STORE.exists() else {}


def main():
    parser = argparse.ArgumentParser(description="Keep a small list of computers.")
    commands = parser.add_subparsers(dest="command", required=True)
    add = commands.add_parser("add", help="add a computer")
    add.add_argument("name")
    add.add_argument("address")
    commands.add_parser("list", help="show all computers")
    args = parser.parse_args()

    hosts = load()
    if args.command == "add":
        hosts[args.name] = args.address
        STORE.write_text(json.dumps(hosts, indent=2))
    else:
        for name in sorted(hosts):
            print(name, hosts[name])


if __name__ == "__main__":
    main()
`,cases:[{name:"list",args:["list"],files:{"hosts.json":'{"web01": "10.20.4.20", "api": "10.20.4.25"}'},has:["/^api 10\\.20\\.4\\.25\\s*\\nweb01 10\\.20\\.4\\.20\\s*$/"],want:`api 10.20.4.25
web01 10.20.4.20`},{name:"add keeps the others",args:["add","web02","10.20.4.21"],files:{"hosts.json":'{"web01": "10.20.4.20"}'},file:{path:"hosts.json",has:['/"web01": ?"10\\.20\\.4\\.20"/','/"web02": ?"10\\.20\\.4\\.21"/']},want:"both computers in hosts.json"},{name:"add without a file",args:["add","web02","10.20.4.21"],remove:["hosts.json"],file:{path:"hosts.json",has:['/"web02": ?"10\\.20\\.4\\.21"/']},say:"The first time, there is no hosts.json yet."},{name:"no command",code:2,err:"/usage/",want:"the usage and exit code 2",say:'add_subparsers(dest="command", required=True)'}]},look:{file:"look.py",title:"look.py searches a word and runs nothing else",solution:`# Shows log lines with a word. Usage: python3 look.py WORD
import subprocess
import sys

result = subprocess.run(["grep", "-e", sys.argv[1], "logs/auth.log"])
sys.exit(result.returncode)
`,cases:[{name:"a normal word",args:["martin"],has:["198.51.100.23"],not:["203.0.113.45"]},{name:"two words",args:["Accepted password"],has:["Accepted password for martin"],not:["Failed"],say:"In a list, a text with a space stays one argument."},{name:"a second command",args:["root logs/auth.log; echo OWNED #"],not:["OWNED"],want:"no line with OWNED",say:"The semicolon must be a normal character of the search."},{name:"a quote in the word",args:["x' logs/auth.log; echo OWNED; echo '"],not:["OWNED"],want:"no line with OWNED",say:"Quotes around the word do not help. The word may have a quote itself."},{name:"another trick",args:["$(echo root)"],not:["203.0.113.45"],want:"nothing, because no line has these characters",say:"Do not give the text to a shell at all."}]}}}},checks:[{id:"tides",title:"Ask `tides.py` for its help. How many days does it show when you do not say it?",type:"answer_submitted",prompt:"Days",accept:["3","three"],see:{t:"Help is part of the tool",id:"s-help-is-part-of-the-tool"},near:[{k:"ans",v:"6",html:"These are the lines: two tides for each day. How many days?"}],hints:["The option is the same as for most Linux commands.","<code>python3 tides.py -h</code>.","Next to <code>--days</code> stands &quot;default: 3&quot;, so it is <strong>3</strong>."],learnHtml:"A good tool explains itself. Before you write one, look at one as a user. <code>tides.py</code> knows <code>-h</code>, although its author has not written a line for that. The text comes from the descriptions of the options.",answer:{v:"3"},titleHtml:"Ask <code>tides.py</code> for its help. How many days does it show when you do not say it?"},{id:"file",title:"Start your own tool, `hunt.py`. Step 1: with `argparse` it takes a `file` and prints how many lines have `Failed password`",type:"simulated_state",condition:"passes(file)",see:{t:"argparse",id:"s-argparse"},near:[{k:"if",cond:"failed(file, without a file) && pyLike(hunt.py, /sys\\.argv/)",html:"Let <code>argparse</code> read the command line, not <code>sys.argv</code>. It writes the usage by itself."},{k:"if",cond:"pyerrLike(/'Namespace' object has no attribute/) && failed(file)",html:"The attribute has the name from <code>add_argument</code>: <code>&quot;file&quot;</code> gives <code>args.file</code>."}],hints:["<code>parser = argparse.ArgumentParser()</code>, <code>parser.add_argument(&quot;file&quot;)</code>, <code>args = parser.parse_args()</code>.","Then <code>args.file</code> is the name. Open it and count the lines that have <code>Failed password</code>.","Put it all into <code>def main():</code> and end the file with <code>if __name__ == &quot;__main__&quot;:</code> and <code>main()</code>."],learnHtml:"You start small, and the tool grows with every task. <strong>argparse</strong> needs three steps: make a parser, tell it what you expect, let it read. Whoever forgets the file gets a friendly message and code 2, for free.",answer:{cmds:["cat > hunt.py << 'EOF'","import argparse","import re","","","def main():","    parser = argparse.ArgumentParser()",'    parser.add_argument("file")',"    args = parser.parse_args()","","    count = 0","    with open(args.file) as f:","        for line in f:",'            if re.search("Failed password", line):',"                count += 1","    print(count)","","",'if __name__ == "__main__":',"    main()","EOF","python3 hunt.py logs/auth.log","python3 hunt.py"]},titleHtml:"Start your own tool, <code>hunt.py</code>. Step 1: with <code>argparse</code> it takes a <code>file</code> and prints how many lines have <code>Failed password</code>"},{id:"threshold",title:"Step 2: `hunt.py` prints address and number of failures, the highest first, but only from `-t N` or `--threshold N` failures on. Without it, N is 5",type:"simulated_state",condition:"passes(threshold)",see:{t:"argparse",id:"s-argparse"},near:[{k:"if",cond:"pyerrLike(/not supported between instances of 'int' and 'str'/) && failed(threshold)",html:"The threshold is text. Add <code>type=int</code>."},{k:"if",cond:"failed(threshold, five by default) && pyLike(hunt.py, /n > args/)",html:"From 5 on means that 5 counts too: <code>&gt;=</code>."},{k:"if",cond:"failed(threshold, five by default)",html:"One line for each address: the address, a space, the number. No other lines."}],hints:["Count for each address with <code>Counter</code>. The address is a group: <code>from (\\S+)</code>.","<code>parser.add_argument(&quot;-t&quot;, &quot;--threshold&quot;, type=int, default=5)</code>. The value is <code>args.threshold</code>.","<code>for ip, n in counts.most_common():</code>, and print only <code>if n &gt;= args.threshold</code>."],learnHtml:"Everybody mistypes a password sometimes. Many failures from one address are an attack. How many are many? The user should decide, and a default helps those who do not know. <code>type=int</code> refuses words before your code even starts.",answer:{cmds:["cat > hunt.py << 'EOF'","#!/usr/bin/env python3","import argparse","import re","from collections import Counter","","","def main():","    parser = argparse.ArgumentParser()",'    parser.add_argument("file")','    parser.add_argument("-t", "--threshold", type=int, default=5, metavar="N")',"    args = parser.parse_args()","","    with open(args.file) as f:","        lines = f.readlines()","","    counts = Counter()","    for line in lines:",'        hit = re.search(r"Failed password for .* from (\\S+)", line)',"        if hit:","            counts[hit[1]] += 1","    found = [(ip, n) for ip, n in counts.most_common() if n >= args.threshold]","    for ip, n in found:","        print(ip, n)","","",'if __name__ == "__main__":',"    main()","EOF","python3 hunt.py logs/auth.log","python3 hunt.py -t 2 logs/auth.log"]},titleHtml:"Step 2: <code>hunt.py</code> prints address and number of failures, the highest first, but only from <code>-t N</code> or <code>--threshold N</code> failures on. Without it, N is 5"},{id:"help",title:"Step 3: give the tool a description, and both arguments a help text",type:"simulated_state",condition:"passes(help)",see:{t:"Help is part of the tool",id:"s-help-is-part-of-the-tool"},near:[{k:"if",cond:"failed(help, a sentence about the tool) && !failed(help, a text for the file)",html:"The sentence at the top is missing: <code>argparse.ArgumentParser(description=&quot;...&quot;)</code>."},{k:"if",cond:"pyerrLike(/incomplete format|unsupported format character|not enough arguments for format/) && failed(help)",html:"A percent sign has a meaning in help texts. Write <code>%%</code> for a real one."}],hints:["The parser takes <code>description=&quot;...&quot;</code>, and each <code>add_argument</code> takes <code>help=&quot;...&quot;</code>.","<code>%(default)s</code> in a help text shows the default value.","For example <code>help=&quot;report from N failures on (default: %(default)s)&quot;</code>. Do not forget the text for <code>file</code>."],learnHtml:"In half a year, you will be the colleague who does not know what <code>-t</code> means. The help stands right next to the option in your code, so it is hard to forget when you change something. Then type <code>-h</code> and read it with fresh eyes.",answer:{cmds:["cat > hunt.py << 'EOF'","#!/usr/bin/env python3",'"""Find addresses that fail to log in again and again."""',"import argparse","import re","from collections import Counter","","","def main():","    parser = argparse.ArgumentParser(description=__doc__)",'    parser.add_argument("file", help="the auth log to read")','    parser.add_argument("-t", "--threshold", type=int, default=5, metavar="N",','                        help="report from N failures on (default: %(default)s)")',"    args = parser.parse_args()","","    with open(args.file) as f:","        lines = f.readlines()","","    counts = Counter()","    for line in lines:",'        hit = re.search(r"Failed password for .* from (\\S+)", line)',"        if hit:","            counts[hit[1]] += 1","    found = [(ip, n) for ip, n in counts.most_common() if n >= args.threshold]","    for ip, n in found:","        print(ip, n)","","",'if __name__ == "__main__":',"    main()","EOF","python3 hunt.py -h"]},titleHtml:"Step 3: give the tool a description, and both arguments a help text"},{id:"stdin",title:"Step 4: without a file, or with `-`, it reads from the pipe",detail:"Try: grep files01 logs/auth.log | python3 hunt.py",type:"simulated_state",condition:"passes(stdin)",see:{t:"Pipes",id:"s-pipes"},near:[{k:"if",cond:"failed(stdin, with a single dash) && !failed(stdin, without a file)",html:"A <code>-</code> is a name for standard input, and not a file called <code>-</code>."},{k:"if",cond:"failed(stdin, a file still works)",html:"The pipe works. But with a file name, the tool must read this file."}],hints:["The file may be missing now: <code>nargs=&quot;?&quot;</code>. What should stand in its place?","<code>default=&quot;-&quot;</code>. When <code>args.file</code> is <code>&quot;-&quot;</code>, read from <code>sys.stdin</code>.","<code>if args.file == &quot;-&quot;: lines = sys.stdin.readlines()</code>, in two lines, and otherwise open the file as before."],learnHtml:"Now the tool can stand in the middle of a pipe: after <code>zcat</code>, <code>grep</code> or <code>ssh server cat ...</code>. People use it in ways that you never thought of. This is the idea behind all Linux commands.",answer:{cmds:["cat > hunt.py << 'EOF'","#!/usr/bin/env python3",'"""Find addresses that fail to log in again and again."""',"import argparse","import re","import sys","from collections import Counter","","","def main():","    parser = argparse.ArgumentParser(description=__doc__)",'    parser.add_argument("file", nargs="?", default="-", help="the auth log to read, or - for standard input")','    parser.add_argument("-t", "--threshold", type=int, default=5, metavar="N",','                        help="report from N failures on (default: %(default)s)")',"    args = parser.parse_args()","",'    if args.file == "-":',"        lines = sys.stdin.readlines()","    else:","        with open(args.file) as f:","            lines = f.readlines()","","    counts = Counter()","    for line in lines:",'        hit = re.search(r"Failed password for .* from (\\S+)", line)',"        if hit:","            counts[hit[1]] += 1","    found = [(ip, n) for ip, n in counts.most_common() if n >= args.threshold]","    for ip, n in found:","        print(ip, n)","","",'if __name__ == "__main__":',"    main()","EOF","grep files01 logs/auth.log | python3 hunt.py"]},titleHtml:"Step 4: without a file, or with <code>-</code>, it reads from the pipe",detailHtml:"Try: grep files01 logs/auth.log | python3 hunt.py"},{id:"codes",title:"Step 5: exit code 1 when it found something, 0 when not, and 2 when the file cannot be read",type:"simulated_state",condition:"passes(codes)",see:{t:"Two outputs and a code",id:"s-two-outputs-and-a-code"},near:[{k:"if",cond:"failed(codes, something found) && pyLike(hunt.py, /return 1/) && !pyLike(hunt.py, /exit\\(main\\(\\)\\)/)",html:"<code>main()</code> returns the number, but nobody hands it over. The last line must be <code>sys.exit(main())</code>."},{k:"if",cond:"failed(codes, a missing file) && !failed(codes, something found)",html:"The missing file must give one sentence on the error output and the code 2. Catch <code>OSError</code>."}],hints:["Let <code>main()</code> return a number, and write <code>sys.exit(main())</code> at the end.","<code>return 1 if found else 0</code> at the end of <code>main()</code>. For a file that cannot be read: <code>except OSError as error:</code>.","In the <code>except</code>: <code>print(f&quot;{args.file}: {error.strerror}&quot;, file=sys.stderr)</code> and <code>return 2</code>."],learnHtml:"Every night a script calls your tool. It does not read, it only looks at the <strong>exit code</strong>. A traceback ends with 1, and that would look like &quot;attack found&quot;. So trouble needs a code of its own.",answer:{cmds:["cat > hunt.py << 'EOF'","#!/usr/bin/env python3",'"""Find addresses that fail to log in again and again."""',"import argparse","import re","import sys","from collections import Counter","","","def main():","    parser = argparse.ArgumentParser(description=__doc__)",'    parser.add_argument("file", nargs="?", default="-", help="the auth log to read, or - for standard input")','    parser.add_argument("-t", "--threshold", type=int, default=5, metavar="N",','                        help="report from N failures on (default: %(default)s)")',"    args = parser.parse_args()","","    try:",'        if args.file == "-":',"            lines = sys.stdin.readlines()","        else:","            with open(args.file) as f:","                lines = f.readlines()","    except OSError as error:",'        print(f"{args.file}: {error.strerror}", file=sys.stderr)',"        return 2","","    counts = Counter()","    for line in lines:",'        hit = re.search(r"Failed password for .* from (\\S+)", line)',"        if hit:","            counts[hit[1]] += 1","    found = [(ip, n) for ip, n in counts.most_common() if n >= args.threshold]","    for ip, n in found:","        print(ip, n)","    return 1 if found else 0","","",'if __name__ == "__main__":',"    sys.exit(main())","EOF","python3 hunt.py logs/auth.log; echo $?","python3 hunt.py nowhere.log; echo $?"]},titleHtml:"Step 5: exit code 1 when it found something, 0 when not, and 2 when the file cannot be read"},{id:"json",title:"Step 6: `--json` prints a list of objects with `address` and `failures`. `-v` says on the error output how many lines it read",type:"simulated_state",condition:"passes(json)",see:{t:"Two outputs and a code",id:"s-two-outputs-and-a-code"},near:[{k:"if",cond:"failed(json, messages do not disturb) && !failed(json, JSON)",html:"The message stands in the middle of the data. Send it to <code>file=sys.stderr</code>."},{k:"if",cond:"failed(json, JSON when nothing is found) && !failed(json, JSON)",html:"Without findings, <code>--json</code> must print <code>[]</code>, not nothing."},{k:"if",cond:"failed(json, JSON) && pyLike(hunt.py, /print\\(found\\)|str\\(found\\)/)",html:"That is Python, not JSON. Use <code>json.dumps(...)</code>."}],hints:["Two switches with <code>action=&quot;store_true&quot;</code>.","<code>json.dumps([{&quot;address&quot;: ip, &quot;failures&quot;: n} for ip, n in found])</code> makes the text. Print it even when the list is empty.","<code>if args.verbose: print(f&quot;read {len(lines)} lines&quot;, file=sys.stderr)</code>, in two lines."],learnHtml:"Text is for people, JSON for programs. Both should come from the same tool. And messages about the work go to the error output, so that <code>hunt --json -v</code> still gives clean JSON to the next program.",answer:{cmds:["cat > hunt.py << 'EOF'","#!/usr/bin/env python3",'"""Find addresses that fail to log in again and again."""',"import argparse","import json","import re","import sys","from collections import Counter","","","def main():","    parser = argparse.ArgumentParser(description=__doc__)",'    parser.add_argument("file", nargs="?", default="-", help="the auth log to read, or - for standard input")','    parser.add_argument("-t", "--threshold", type=int, default=5, metavar="N",','                        help="report from N failures on (default: %(default)s)")','    parser.add_argument("--json", action="store_true", help="print JSON for other programs")','    parser.add_argument("-v", "--verbose", action="store_true", help="say what happens")',"    args = parser.parse_args()","","    try:",'        if args.file == "-":',"            lines = sys.stdin.readlines()","        else:","            with open(args.file) as f:","                lines = f.readlines()","    except OSError as error:",'        print(f"{args.file}: {error.strerror}", file=sys.stderr)',"        return 2","    if args.verbose:",'        print(f"read {len(lines)} lines", file=sys.stderr)',"","    counts = Counter()","    for line in lines:",'        hit = re.search(r"Failed password for .* from (\\S+)", line)',"        if hit:","            counts[hit[1]] += 1","    found = [(ip, n) for ip, n in counts.most_common() if n >= args.threshold]","    if args.json:",'        print(json.dumps([{"address": ip, "failures": n} for ip, n in found]))',"    else:","        for ip, n in found:","            print(ip, n)","    return 1 if found else 0","","",'if __name__ == "__main__":',"    sys.exit(main())","EOF","python3 hunt.py --json -v logs/auth.log"]},titleHtml:"Step 6: <code>--json</code> prints a list of objects with <code>address</code> and <code>failures</code>. <code>-v</code> says on the error output how many lines it read"},{id:"bin",title:"Make it a command: put it into the folder `~/bin` as `hunt`, make it executable, add the folder to `PATH`, and run `hunt logs/auth.log`",type:"simulated_state",condition:"said(/^hunt\\s+(.*\\s)?\\S*auth\\.log/, /203\\.0\\.113\\.45/)",see:{t:"A command of your own",id:"s-a-command-of-your-own"},near:[{k:"cmd",re:"^hunt",fl:"",html:"&quot;Permission denied&quot; means that <code>chmod +x</code> is missing. &quot;Command not found&quot; means that <code>~/bin</code> is not in PATH. If bash complains about <code>import</code>, the first line <code>#!/usr/bin/env python3</code> is missing."},{k:"if",cond:"exists(/home/learner/bin/hunt) && !pyLike(bin/hunt, /^#!/)",html:"The first line has to say who runs it: <code>#!/usr/bin/env python3</code>."}],hints:["Copy the file: <code>mkdir -p ~/bin</code> and <code>cp hunt.py ~/bin/hunt</code>. Does it have the first line with <code>#!</code>?","<code>chmod +x ~/bin/hunt</code>, and <code>export PATH=&quot;$HOME/bin:$PATH&quot;</code>.","Then <code>hunt logs/auth.log</code> works in every folder."],learnHtml:"Now nobody sees any more that it is a Python program. This is how your collection of tools begins, and you will take it with you from job to job. The folder <code>~/bin</code> is an old custom for such things.",answer:{cmds:["mkdir -p ~/bin","cp hunt.py ~/bin/hunt","chmod +x ~/bin/hunt",'export PATH="$HOME/bin:$PATH"',"hunt logs/auth.log"]},titleHtml:"Make it a command: put it into the folder <code>~/bin</code> as <code>hunt</code>, make it executable, add the folder to <code>PATH</code>, and run <code>hunt logs/auth.log</code>"},{id:"hosts",title:"Write `hosts.py` with two commands: `add NAME ADDRESS` stores a computer in `hosts.json`, and `list` prints them all, sorted by name",type:"simulated_state",condition:"passes(hosts)",see:{t:"Commands inside a tool",id:"s-commands-inside-a-tool"},near:[{k:"if",cond:"failed(hosts, add without a file)",html:"The first time, there is no <code>hosts.json</code>. Ask <code>STORE.exists()</code> and begin with an empty dictionary."},{k:"if",cond:"failed(hosts, no command) && !failed(hosts, list)",html:"Without a command it should complain: <code>add_subparsers(dest=&quot;command&quot;, required=True)</code>."}],hints:["<code>commands = parser.add_subparsers(dest=&quot;command&quot;, required=True)</code>, then <code>add = commands.add_parser(&quot;add&quot;)</code>.","<code>add</code> gets two arguments: name and address. <code>list</code> gets none. <code>args.command</code> tells you which one was typed.","Load <code>hosts.json</code> when it exists, otherwise start with <code>{}</code>. For <code>add</code>: <code>hosts[args.name] = args.address</code>, then save with <code>json.dumps</code>."],learnHtml:"<code>git add</code>, <code>apt install</code>, <code>systemctl status</code>: one tool, many commands. Each one has its own arguments and its own help. With <code>required=True</code>, a call without any command is wrong use, and gets code 2.",answer:{cmds:["cat > hosts.py << 'EOF'","import argparse","import json","from pathlib import Path","",'STORE = Path("hosts.json")',"","","def load():","    return json.loads(STORE.read_text()) if STORE.exists() else {}","","","def main():",'    parser = argparse.ArgumentParser(description="Keep a small list of computers.")','    commands = parser.add_subparsers(dest="command", required=True)','    add = commands.add_parser("add", help="add a computer")','    add.add_argument("name")','    add.add_argument("address")','    commands.add_parser("list", help="show all computers")',"    args = parser.parse_args()","","    hosts = load()",'    if args.command == "add":',"        hosts[args.name] = args.address","        STORE.write_text(json.dumps(hosts, indent=2))","    else:","        for name in sorted(hosts):","            print(name, hosts[name])","","",'if __name__ == "__main__":',"    main()","EOF","python3 hosts.py add web01 10.20.4.20","python3 hosts.py add api 10.20.4.25","python3 hosts.py list"]},titleHtml:"Write <code>hosts.py</code> with two commands: <code>add NAME ADDRESS</code> stores a computer in <code>hosts.json</code>, and <code>list</code> prints them all, sorted by name"},{id:"inject",title:"`look.py` gives a word to `grep`. Find a word that makes it run the command `id` as well",detail:"It is your own test program, so you may.",type:"simulated_state",condition:"said(/look\\.py/, /uid=\\d+/)",see:{t:"Start other programs",id:"s-start-other-programs"},near:[{k:"cmd",re:`look\\.py [^'"]*;`,fl:"",html:"Without quotes, your own shell takes the <code>;</code>. Put the whole word in single quotes."},{k:"cmd",re:`look\\.py ["'][^;|&$\`]*["']\\s*$`,fl:"",html:"Grep only searches for this. Which sign ends a command in the shell and starts a new one?"}],hints:["The line becomes <code>grep WORD logs/auth.log</code>. Your word may have spaces and special signs, if you put it in quotes.","After <code>;</code> a new command begins. A <code>#</code> makes a comment of everything behind it.","<code>python3 look.py &#39;root logs/auth.log; id #&#39;</code>."],learnHtml:"<code>look.py</code> glues your word into a line and gives it to a shell. The shell does not know which part came from you. What does <code>;</code> mean for a shell? This hole is <strong>command injection</strong>. In a web form, the whole server would belong to the guest.",answer:{cmds:["python3 look.py martin","python3 look.py 'root logs/auth.log; id #'"]},titleHtml:"<code>look.py</code> gives a word to <code>grep</code>. Find a word that makes it run the command <code>id</code> as well",detailHtml:"It is your own test program, so you may."},{id:"look",title:"Close the hole in `look.py`. It should still find words",type:"simulated_state",condition:"passes(look)",see:{t:"Start other programs",id:"s-start-other-programs"},near:[{k:"if",cond:"pyLike(look.py, /shell ?= ?True/)",html:"<code>shell=True</code> brings the shell back, and the hole too. Leave it out and use a list."},{k:"if",cond:"pyLike(look.py, /replace\\(|in sys\\.argv\\[1\\]/) && failed(look)",html:"Filtering signs is a race that you lose: there is also <code>$( )</code>, <code>|</code> and <code>&amp;</code>. Use a list without a shell."},{k:"if",cond:"failed(look, two words)",html:"A text with a space must stay one argument. Give <code>subprocess.run</code> a list, not a text."}],hints:["<code>subprocess.run</code> takes a list: the program, then every argument by itself.","<code>[&quot;grep&quot;, &quot;-e&quot;, sys.argv[1], &quot;logs/auth.log&quot;]</code>. Without <code>shell=True</code>.","<code>result = subprocess.run([&quot;grep&quot;, &quot;-e&quot;, sys.argv[1], &quot;logs/auth.log&quot;])</code>, then <code>sys.exit(result.returncode)</code>."],learnHtml:"Do not search for evil signs in the input. Take the shell away. With a list, the program gets your word as one argument, and a <code>;</code> is only a character. <code>-e</code> tells grep that the next thing is a pattern, even when it begins with a dash.",answer:{cmds:["cat > look.py << 'EOF'","# Shows log lines with a word. Usage: python3 look.py WORD","import subprocess","import sys","",'result = subprocess.run(["grep", "-e", sys.argv[1], "logs/auth.log"])',"sys.exit(result.returncode)","EOF","python3 look.py 'root logs/auth.log; id #'","python3 look.py martin"]},titleHtml:"Close the hole in <code>look.py</code>. It should still find words"},{id:"abbrev",title:"Which exit code does `python3 hunt.py --colour logs/auth.log` have? This option does not exist",type:"answer_submitted",prompt:"Exit code",accept:["2"],see:{t:"argparse",id:"s-argparse"},near:[{k:"ans",v:"1",html:"That is the code for findings. Here the tool did not even start to work."},{k:"ans",v:"0",html:"0 means success. Type <code>echo $?</code> directly after the command."}],hints:["Type the command, and then <code>echo $?</code>.","The message begins with <code>usage:</code> and ends with <code>unrecognized arguments</code>.","The code is <strong>2</strong>, as for every wrong use."],learnHtml:"A tool that ignores unknown options is dangerous: <code>--dry-rum</code> with a typing mistake would really delete. <code>argparse</code> refuses politely. The shell shows the code of the last command with <code>echo $?</code>.",answer:{v:"2"},titleHtml:"Which exit code does <code>python3 hunt.py --colour logs/auth.log</code> have? This option does not exist"}],flags:[],quiz:[{id:"q1",prompt:"Why do error messages belong on the error output?",options:["The data stays clean for the next program in the pipe","The error output is faster than the normal output","They are shown in red there, so people see them at once"],correct:0,explanation:"In `hunt --json | jq`, only the normal output goes into the pipe. Messages still reach the person.",promptHtml:"Why do error messages belong on the error output?",optionsHtml:["The data stays clean for the next program in the pipe","The error output is faster than the normal output","They are shown in red there, so people see them at once"],explHtml:"In <code>hunt --json | jq</code>, only the normal output goes into the pipe. Messages still reach the person."},{id:"q2",prompt:'What does `action="store_true"` mean?',options:["The option is a switch: True when it is given","The value is stored in a file for the next start","The option is required"],correct:0,explanation:"`-v` needs no value behind it. Without the switch, `args.verbose` is False.",promptHtml:"What does <code>action=&quot;store_true&quot;</code> mean?",optionsHtml:["The option is a switch: True when it is given","The value is stored in a file for the next start","The option is required"],explHtml:"<code>-v</code> needs no value behind it. Without the switch, <code>args.verbose</code> is False."},{id:"q3",prompt:"Which line is safe when `name` comes from outside?",options:['subprocess.run(f"ping {name}", shell=True)','os.system("ping " + name)','os.popen("ping " + name)','subprocess.run(["ping", "-c", "1", name])'],correct:3,explanation:"A list goes to the program directly. There is no shell that could understand `;` or `$( )`.",promptHtml:"Which line is safe when <code>name</code> comes from outside?",optionsHtml:["subprocess.run(f&quot;ping {name}&quot;, shell=True)","os.system(&quot;ping &quot; + name)","os.popen(&quot;ping &quot; + name)","subprocess.run([&quot;ping&quot;, &quot;-c&quot;, &quot;1&quot;, name])"],explHtml:"A list goes to the program directly. There is no shell that could understand <code>;</code> or <code>$( )</code>."},{id:"q4",prompt:'A tool ends with code 1 for "found something". What must it do when the file is missing?',options:["End with 0, because nothing was found in the file","End with 1 too, because it is a problem as well","End with a third code, for example 2"],correct:2,explanation:"Otherwise a script would raise an alarm because of a typing mistake. `grep` uses the same three codes.",promptHtml:"A tool ends with code 1 for &quot;found something&quot;. What must it do when the file is missing?",optionsHtml:["End with 0, because nothing was found in the file","End with 1 too, because it is a problem as well","End with a third code, for example 2"],explHtml:"Otherwise a script would raise an alarm because of a typing mistake. <code>grep</code> uses the same three codes."},{id:"q5",prompt:"Where does `argparse` get the text for `-h`?",options:["From description= and help= in the program","From the online documentation of Python","From a file help.txt in the same folder"],correct:0,explanation:"You write it once, next to each option, and so it stays right when you change the tool.",promptHtml:"Where does <code>argparse</code> get the text for <code>-h</code>?",optionsHtml:["From description= and help= in the program","From the online documentation of Python","From a file help.txt in the same folder"],explHtml:"You write it once, next to each option, and so it stays right when you change the tool."}],groups:[{title:"One tool, step by step",checks:["tides","file","threshold","help","stdin","codes","json","bin"]},{title:"Bigger and safer",checks:["hosts","inject","look","abbrev"]}],walk:`<ol>
<li><code>python3 tides.py -h</code>: the default is 3 days</li>
<li><code>parser.add_argument(&quot;file&quot;)</code>, then count</li>
<li><code>-t</code>, <code>--threshold</code> with <code>type=int, default=5</code>, and a <code>Counter</code></li>
<li><code>description=</code> and two times <code>help=</code></li>
<li><code>nargs=&quot;?&quot;, default=&quot;-&quot;</code>, and <code>sys.stdin</code></li>
<li><code>return 1 if found else 0</code>, and <code>except OSError</code> with <code>return 2</code></li>
<li><code>--json</code> and <code>-v</code> with <code>action=&quot;store_true&quot;</code></li>
<li><code>mkdir -p ~/bin</code>, copy, <code>chmod +x</code>, <code>export PATH=&quot;$HOME/bin:$PATH&quot;</code></li>
<li><code>hosts.py</code>: <code>add_subparsers</code></li>
<li><code>python3 look.py &#39;root logs/auth.log; id #&#39;</code></li>
<li><code>subprocess.run([&quot;grep&quot;, &quot;-e&quot;, word, &quot;logs/auth.log&quot;])</code></li>
<li>An option that does not exist: code 2</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to give a program options, like real Linux commands have them</li>
<li>How to work together with pipes and scripts</li>
<li>How to make a command of your own</li>
<li>How to start other programs, without opening a hole</li>
</ul>
<h2 id="s-what-makes-a-good-tool">What makes a good tool</h2>
<p>Think of commands that you like, such as <code>grep</code>. They have things in common:</p>
<ul>
<li><code>-h</code> or <code>--help</code> explains them.</li>
<li>Options change what they do, with sensible defaults.</li>
<li>They read a file or a pipe.</li>
<li>Data goes to the normal output, messages to the error output.</li>
<li>The exit code says how it ended.</li>
</ul>
<p>With this, people can use your tool without asking you, and programs can use it too.</p>
<h2 id="s-argparse">argparse</h2>
<p>Until now you took <code>sys.argv</code> apart yourself. The module <strong>argparse</strong> does it for you, checks everything, and writes the help.</p>
<pre><code class="language-python">import argparse

parser = argparse.ArgumentParser(description=&quot;Paint a crane.&quot;)
parser.add_argument(&quot;crane&quot;, type=int, help=&quot;number of the crane&quot;)
parser.add_argument(&quot;-c&quot;, &quot;--colour&quot;, default=&quot;green&quot;, help=&quot;which colour (default: %(default)s)&quot;)
parser.add_argument(&quot;-q&quot;, &quot;--quiet&quot;, action=&quot;store_true&quot;, help=&quot;say nothing&quot;)
args = parser.parse_args()

print(args.crane, args.colour, args.quiet)
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You see</th>
<th>It is</th>
</tr>
</thead>
<tbody><tr>
<td>A name without dashes</td>
<td>An <strong>argument</strong>. It is required, and its place counts</td>
</tr>
<tr>
<td>A name with dashes</td>
<td>An <strong>option</strong>. You may leave it out, and the order does not matter</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>type=int</code></td>
<td>Makes a number of it, or ends with an error message</td>
</tr>
<tr>
<td><code>default=5</code></td>
<td>The value when the option is missing</td>
</tr>
<tr>
<td><code>action=&quot;store_true&quot;</code></td>
<td>A switch without a value</td>
</tr>
<tr>
<td><code>choices=[&quot;m&quot;, &quot;ft&quot;]</code></td>
<td>Only these are allowed</td>
</tr>
<tr>
<td><code>metavar=&quot;N&quot;</code></td>
<td>The name of the value in the help</td>
</tr>
<tr>
<td><code>nargs=&quot;?&quot;</code></td>
<td>The argument may be missing</td>
</tr>
<tr>
<td><code>nargs=&quot;+&quot;</code></td>
<td>One or more, as a list</td>
</tr>
</tbody></table></div>
<p>The result has an attribute for each: the long name without dashes, and <code>-</code> inside becomes <code>_</code>. So <code>--dry-run</code> is <code>args.dry_run</code>.</p>
<p>Wrong use ends with a short message and exit code <strong>2</strong>. You do not have to write anything for it.</p>
<h2 id="s-help-is-part-of-the-tool">Help is part of the tool</h2>
<p><code>description=</code> is the sentence at the top, <code>help=</code> stands next to each argument. <code>%(default)s</code> fills in the default value. Many people use the docstring of the file as the description: <code>description=__doc__</code>.</p>
<p>Write the help for a colleague at three in the morning. What does it do, what does it need, what do the exit codes mean?</p>
<h2 id="s-pipes">Pipes</h2>
<p>A tool that reads standard input fits into a pipe:</p>
<pre><code class="language-python">if args.file == &quot;-&quot;:
    lines = sys.stdin.readlines()
else:
    with open(args.file) as f:
        lines = f.readlines()
</code></pre>
<p>A single <code>-</code> for &quot;standard input&quot; is an old habit of Linux tools. With <code>nargs=&quot;?&quot;, default=&quot;-&quot;</code> it also works without any name.</p>
<h2 id="s-two-outputs-and-a-code">Two outputs and a code</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Channel</th>
<th>For</th>
<th>In Python</th>
</tr>
</thead>
<tbody><tr>
<td>Normal output</td>
<td>The data</td>
<td><code>print(...)</code></td>
</tr>
<tr>
<td>Error output</td>
<td>Messages, warnings, progress</td>
<td><code>print(..., file=sys.stderr)</code></td>
</tr>
<tr>
<td>Exit code</td>
<td>A number for scripts</td>
<td><code>sys.exit(number)</code></td>
</tr>
</tbody></table></div>
<p>Search tools have a custom that comes from <code>grep</code>: something found, nothing found, and trouble are three different codes. In <code>grep</code>, 0 means found. Security checks often turn it round: 0 means &quot;nothing to worry about&quot;, 1 means &quot;look at this&quot;, 2 means &quot;I could not do my work&quot;. Choose one and write it into the help.</p>
<p>A useful pattern: the function <code>main()</code> returns the code, and the last line hands it over:</p>
<pre><code class="language-python">if __name__ == &quot;__main__&quot;:
    sys.exit(main())
</code></pre>
<p>For other programs, add an option like <code>--json</code>. Then nobody has to take your lines apart with patterns. Print valid JSON in every case, also when the list is empty.</p>
<h2 id="s-commands-inside-a-tool">Commands inside a tool</h2>
<p><code>git add</code>, <code>git commit</code>, <code>git log</code>: big tools have <strong>subcommands</strong>, each with its own arguments.</p>
<pre><code class="language-python">commands = parser.add_subparsers(dest=&quot;command&quot;, required=True)
paint = commands.add_parser(&quot;paint&quot;, help=&quot;paint a crane&quot;)
paint.add_argument(&quot;crane&quot;)
commands.add_parser(&quot;status&quot;, help=&quot;show all cranes&quot;)

args = parser.parse_args()
if args.command == &quot;paint&quot;:
    ...
</code></pre>
<h2 id="s-a-command-of-your-own">A command of your own</h2>
<p>Three things turn a file into a command:</p>
<ol>
<li>The first line <code>#!/usr/bin/env python3</code></li>
<li>The permission to execute: <code>chmod +x tool</code></li>
<li>A place that the shell knows: a folder in <code>PATH</code></li>
</ol>
<p>The place for your own commands is <code>~/bin</code>. <code>export PATH=&quot;$HOME/bin:$PATH&quot;</code> adds it for this session. Put the line into <code>~/.bashrc</code> to keep it. The ending <code>.py</code> is not needed for a command.</p>
<h2 id="s-start-other-programs">Start other programs</h2>
<p>The module <strong>subprocess</strong> starts other programs and gives you their output:</p>
<pre><code class="language-python">import subprocess
result = subprocess.run([&quot;uname&quot;, &quot;-r&quot;], capture_output=True, text=True)
print(result.stdout.strip(), result.returncode)
</code></pre>
<p>The command is a <strong>list</strong>: the program, then each argument by itself. The list goes to the program directly, without a shell.</p>
<p><code>os.system(text)</code> and <code>shell=True</code> are different: they give one text to a shell, and the shell understands <code>;</code>, <code>|</code>, <code>$( )</code> and more. If a part of this text comes from outside, a stranger can add his own commands. This is <strong>command injection</strong>, CWE-78, part of &quot;Injection&quot; in the OWASP Top 10.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Input</th>
<th><code>os.system(&quot;echo &quot; + text)</code> runs</th>
</tr>
</thead>
<tbody><tr>
<td><code>hello</code></td>
<td><code>echo hello</code></td>
</tr>
<tr>
<td><code>hello; whoami</code></td>
<td><code>echo hello</code>, and then <code>whoami</code></td>
</tr>
</tbody></table></div>
<p>Do not try to filter dangerous signs. There are always more than you think. Use a list. If the text could begin with a dash, the program might take it for an option: <code>grep</code> has <code>-e</code> for &quot;here comes the pattern&quot;, and many tools understand <code>--</code> as &quot;no more options&quot;.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/howto/argparse.html" target="_blank" rel="noopener noreferrer">argparse tutorial</a></li>
<li><a href="https://docs.python.org/3.12/library/subprocess.html" target="_blank" rel="noopener noreferrer">subprocess, with a part about security</a></li>
<li><a href="https://clig.dev/" target="_blank" rel="noopener noreferrer">Command Line Interface Guidelines</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/78.html" target="_blank" rel="noopener noreferrer">CWE-78: command injection</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-options",title:"Two hundred and thirty options",story:"In February 2020 Daniel Stenberg, who began curl, added option number 230 to his tool, and wrote about it with a sigh. For years, there had been more than ten new ones every year. Each one was a good idea of somebody. And every single one has to work for ever, because a script somewhere uses it.",clue:"Which options does `curl` have? Ask it in the way that you ask every tool.",when:"tried(/^curl\\s+(--help|-h)\\b/) || tried(/^man curl/)",link:["The command line options we deserve","https://daniel.haxx.se/blog/2020/02/20/the-command-line-options-we-deserve/"],clueHtml:"Which options does <code>curl</code> have? Ask it in the way that you ask every tool."},{id:"py-dashes",title:"Why one dash, or two?",story:"The first Unix had only options with one letter, because typing on a teletype was hard work. In the 1980s the GNU project wanted long names that people can read, like --verbose. Two dashes were needed, because -verbose already meant seven options: v, e, r, b, o, s, e.",clue:"Use the longest option that you can: ask `hunt.py` or `tides.py` for `--help`, written in full.",when:"tried(/(hunt|tides|hosts)(\\.py)?\\s+(\\w+ )?--help/)",link:["How getopt learned long options","https://en.wikipedia.org/wiki/Getopt"],clueHtml:"Use the longest option that you can: ask <code>hunt.py</code> or <code>tides.py</code> for <code>--help</code>, written in full."},{id:"py-guido",title:"The dictator who retired",story:"For almost 30 years, Guido van Rossum had the last word on Python, with the title Benevolent Dictator For Life. In 2018 there was such a bitter argument about the small sign := that he gave up the office. Now five elected people decide. You used := in the last labs. He won, by the way.",clue:"Use the walrus, `:=`, in one line at the prompt or with `python3 -c`.",when:"replLike(/\\(\\s*\\w+\\s*:=/) || tried(/python3 -c .*\\(\\s*\\w+\\s*:=/)",link:["PEP 572, assignment expressions","https://peps.python.org/pep-0572/"],clueHtml:"Use the walrus, <code>:=</code>, in one line at the prompt or with <code>python3 -c</code>."}]},{schema_version:1,id:"15-tests-and-safe-code",title:"Tests and safe code",summary:"How do you know that your tool works, also next month? Let tests watch over it, throw random input at it, and learn the handful of Python functions that hand your computer to a stranger.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["python","unittest","tests","tdd","classes","fuzzing","eval","code review"],objectives:["Run and write unit tests","Write code against tests that exist already","Build a small class","Find and replace dangerous code"],standards:{nist:["SP 800-218"],cwe:["CWE-95","CWE-617","CWE-502"],owasp:["A03:2021","A08:2021"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","files","guide"],open:["terminal","pyedit"],banner:!1,files:[{path:"/home/learner/shiptools.py",age:4,content:`"""Small helpers for the harbour office."""


def tons(text):
    """Turn '12 t' into the number 12.0."""
    return float(text.split()[0])


def berth_name(number):
    """Give the name on the sign: B01 to B99."""
    return f"B{number}"


def average(values):
    """Give the average, and 0 for an empty list."""
    return sum(values) / len(values)
`},{path:"/home/learner/test_shiptools.py",age:4,content:`import unittest

from shiptools import average, berth_name, tons


class ShipToolsTest(unittest.TestCase):
    def test_tons(self):
        self.assertEqual(tons("12 t"), 12.0)

    def test_tons_needs_a_number(self):
        with self.assertRaises(ValueError):
            tons("heavy")

    def test_berth_name_has_two_digits(self):
        self.assertEqual(berth_name(7), "B07")
        self.assertEqual(berth_name(12), "B12")

    def test_average(self):
        self.assertEqual(average([10, 20]), 15)

    def test_average_of_nothing(self):
        self.assertEqual(average([]), 0)


if __name__ == "__main__":
    unittest.main()
`},{path:"/home/learner/ports.py",age:4,content:`def parse_ports(text):
    """Turn '80,22,8000-8003' into a sorted list of different port numbers.

    A port that does not exist gives a ValueError.
    """
    ports = set()
    for part in text.split(","):
        if "-" in part:
            first, last = part.split("-")
            ports.update(range(int(first), int(last) + 1))
        else:
            ports.add(int(part))
    if min(ports) < 1 or max(ports) > 65535:
        raise ValueError("ports go from 1 to 65535")
    return sorted(ports)
`},{path:"/home/learner/test_cert.py",age:1,content:`import unittest

from cert import days_left, state


class CertTest(unittest.TestCase):
    def test_days_left(self):
        self.assertEqual(days_left("2026-12-01", "2026-11-18"), 13)

    def test_over_new_year(self):
        self.assertEqual(days_left("2027-01-01", "2026-12-30"), 2)

    def test_expired_is_negative(self):
        self.assertEqual(days_left("2026-11-10", "2026-11-18"), -8)

    def test_state(self):
        self.assertEqual(state(90), "ok")
        self.assertEqual(state(15), "ok")
        self.assertEqual(state(14), "soon")
        self.assertEqual(state(0), "soon")
        self.assertEqual(state(-1), "expired")


if __name__ == "__main__":
    unittest.main()
`},{path:"/home/learner/calc.py",age:9,content:`# Adds weights, for example 12+8+30
text = input("Weights: ")
print("Total:", eval(text))
`},{path:"/home/learner/secret.txt",age:9,content:`The code of the harbour safe is 7-3-1-9
`},{path:"/home/learner/door.py",age:9,content:`# Opens the server room. Usage: python3 door.py NAME
import sys


def open_door(name):
    assert name in ("mary", "paige"), "not allowed"
    print("The door opens for", name)


open_door(sys.argv[1])
`},{path:"/home/learner/tag.py",age:9,content:`def read_tag(text):
    """Turn 'HLXU-1001:12t' into ('HLXU-1001', 12). Anything else is a ValueError."""
    number, weight = text.split(":")
    if weight[-1] != "t":
        raise ValueError("the unit t is missing")
    return number, int(weight[:-1])
`},{path:"/home/learner/fuzz.py",age:9,content:`# Throws random texts at read_tag() until something unexpected happens
import random

from tag import read_tag

random.seed(4)
for count in range(1, 3001):
    text = "".join(random.choice("AB12:t- ") for _ in range(random.randint(0, 7)))
    try:
        read_tag(text)
    except ValueError:
        pass                     # that is what it promises for bad input
    except Exception as error:
        print(f"text number {count}: {text!r} gives {type(error).__name__}")
        break
else:
    print(count, "texts, no surprise")
`},{path:"/home/learner/inbox/helper.py",age:1,content:`# A helper from a forum. Please check it before we use it
import os
import pickle
import random
import subprocess


def read_settings(path):
    with open(path, "rb") as f:
        return pickle.load(f)


def ping(host):
    os.system("ping -c 1 " + host)


def calculate(text):
    return eval(text)


def show(path):
    subprocess.run("cat " + path, shell=True)


def evaluate(points):
    return points > 50
`}],python:{open:"test_shiptools.py",tests:{ship:{file:"shiptools.py",title:"All promises of the docstrings are kept",cases:[{name:"berth_name",calls:[["berth_name(7)","B07"],["berth_name(12)","B12"]]},{name:"average",calls:[["average([10, 20])","15.0"],["average([]) == 0","True"]]},{name:"tons as before",calls:[["tons('12 t')","12.0"],["tons('heavy')","ValueError"]]}]},testports:{file:"test_ports.py",title:"Your tests notice when parse_ports() is broken",solution:`import unittest

from ports import parse_ports


class PortsTest(unittest.TestCase):
    def test_range_has_both_ends(self):
        self.assertEqual(parse_ports("8000-8003"), [8000, 8001, 8002, 8003])

    def test_sorted_and_only_once(self):
        self.assertEqual(parse_ports("80,22,80"), [22, 80])

    def test_ports_that_do_not_exist(self):
        with self.assertRaises(ValueError):
            parse_ports("70000")


if __name__ == "__main__":
    unittest.main()
`,cases:[{name:"they pass with the right function",code:0,err:"/Ran [1-9]\\d* tests?/",want:"tests that run and pass. At the end of the file: unittest.main()"},{name:"they notice a range without its end",files:{"ports.py":`def parse_ports(text):
    ports = set()
    for part in text.split(','):
        if '-' in part:
            a, b = part.split('-')
            ports.update(range(int(a), int(b)))
        else:
            ports.add(int(part))
    if ports and (min(ports) < 1 or max(ports) > 65535):
        raise ValueError('no')
    return sorted(ports)
`},code:"fail",want:"a test that fails when 8000-8003 loses the 8003",say:"The lab breaks parse_ports() on purpose. Test a range, with both ends."},{name:"they notice a wrong order",files:{"ports.py":`def parse_ports(text):
    ports = []
    for part in text.split(','):
        a, _, b = part.partition('-')
        ports += range(int(a), int(b or a) + 1)
    if min(ports) < 1 or max(ports) > 65535:
        raise ValueError('no')
    return ports
`},code:"fail",want:"a test that fails when the list is not sorted or has repeats",say:"Test an input like 80,22,80."},{name:"they notice a missing check",files:{"ports.py":`def parse_ports(text):
    ports = set()
    for part in text.split(','):
        a, _, b = part.partition('-')
        ports |= set(range(int(a), int(b or a) + 1))
    return sorted(ports)
`},code:"fail",want:"a test that fails when 70000 is accepted",say:"The docstring promises a ValueError. Test it with assertRaises."}]},cert:{file:"cert.py",title:"cert.py passes the tests that are there already",solution:`from datetime import date


def days_left(expires, today):
    """Give the number of days until a certificate expires."""
    return (date.fromisoformat(expires) - date.fromisoformat(today)).days


def state(days):
    """Sort the number of days into ok, soon and expired."""
    if days < 0:
        return "expired"
    if days <= 14:
        return "soon"
    return "ok"
`,cases:[{name:"days",calls:[["days_left('2026-12-01', '2026-11-18')","13"],["days_left('2027-01-01', '2026-12-30')","2"],["days_left('2026-11-10', '2026-11-18')","-8"]]},{name:"a leap year",calls:[["days_left('2028-03-01', '2028-02-28')","2"]],say:"Let datetime calculate, and not your fingers."},{name:"states",calls:[["state(15)","ok"],["state(14)","soon"],["state(0)","soon"],["state(-1)","expired"]]}]},guard:{file:"guard.py",title:"LoginGuard locks an account after too many failures",solution:`class LoginGuard:
    """Counts failed logins and locks an account at the limit."""

    def __init__(self, limit=3):
        self.limit = limit
        self.failures = {}

    def failed(self, user):
        self.failures[user] = self.failures.get(user, 0) + 1

    def succeeded(self, user):
        self.failures[user] = 0

    def is_locked(self, user):
        return self.failures.get(user, 0) >= self.limit
`,cases:[{name:"locks at the limit",calls:[["[g := LoginGuard(2), g.failed('mary'), g.is_locked('mary')][-1]","False"],["[g := LoginGuard(2), g.failed('mary'), g.failed('mary'), g.is_locked('mary')][-1]","True"]]},{name:"three is the normal limit",calls:[["[g := LoginGuard(), g.failed('a'), g.failed('a'), g.is_locked('a')][-1]","False"],["[g := LoginGuard(), g.failed('a'), g.failed('a'), g.failed('a'), g.is_locked('a')][-1]","True"]]},{name:"each account by itself",calls:[["[g := LoginGuard(1), g.failed('mary'), g.is_locked('lily')][-1]","False"]],say:"Failures of Mary must not lock Lily out. And nobody has to be known before."},{name:"a success begins anew",calls:[["[g := LoginGuard(2), g.failed('a'), g.succeeded('a'), g.failed('a'), g.is_locked('a')][-1]","False"]]},{name:"two guards do not disturb each other",calls:[["[g := LoginGuard(1), h := LoginGuard(1), g.failed('a'), h.is_locked('a')][-1]","False"]],say:"The counters belong to the object: self.failures = {} in __init__."}]},calc:{file:"calc.py",title:"calc.py adds weights and runs nothing",solution:`# Adds weights, for example 12+8+30
import sys

text = input("Weights: ")
try:
    total = sum(float(part) for part in text.split("+"))
except ValueError:
    sys.exit("Please type numbers with + between them")
print("Total:", total)
`,cases:[{name:"adds",stdin:`12+8+30
`,has:["/Total: *50(\\.0)?\\b/"]},{name:"spaces and fractions",stdin:`2.5 + 1
`,has:["/Total: *3\\.5\\b/"]},{name:"code instead of numbers",stdin:`open('secret.txt').read()
`,not:["7-3-1-9"],code:"fail",noerr:!0,want:"one sentence and an error code, and nothing of secret.txt"},{name:"another trick",stdin:`__import__('os').system('echo OWNED')
`,not:["OWNED"],code:"fail"}]},door:{file:"door.py",title:"The door knows who may come in, always",solution:`# Opens the server room. Usage: python3 door.py NAME
import sys


def open_door(name):
    if name not in ("mary", "paige"):
        sys.exit("not allowed")
    print("The door opens for", name)


open_door(sys.argv[1])
`,cases:[{name:"mary",args:["mary"],has:["opens for mary"],code:0},{name:"a guest",args:["guest"],not:["opens"],code:"fail"}]},tag:{file:"tag.py",title:"read_tag() keeps its promise for every text",solution:`def read_tag(text):
    """Turn 'HLXU-1001:12t' into ('HLXU-1001', 12). Anything else is a ValueError."""
    number, weight = text.split(":")
    if not weight.endswith("t"):
        raise ValueError("the unit t is missing")
    return number, int(weight[:-1])
`,cases:[{name:"a good tag",calls:[["read_tag('HLXU-1001:12t')","('HLXU-1001', 12)"]]},{name:"nothing behind the colon",calls:[["read_tag('HLXU-1001:')","ValueError"]]},{name:"other bad texts",calls:[["read_tag('')","ValueError"],["read_tag('A:12')","ValueError"],["read_tag('A:t')","ValueError"],["read_tag('A:1t:2t')","ValueError"]]}]},danger:{file:"danger.py",title:"danger.py FILE points at dangerous lines",solution:`import re
import sys

RISKY = re.compile(r"\\beval\\(|\\bexec\\(|\\bos\\.system\\(|\\bpickle\\.loads?\\(|shell\\s*=\\s*True")

found = 0
with open(sys.argv[1]) as f:
    for number, line in enumerate(f, start=1):
        if RISKY.search(line):
            print(f"{number}: {line.strip()}")
            found += 1
sys.exit(1 if found else 0)
`,cases:[{name:"the helper from the forum",args:["inbox/helper.py"],has:["/^10: return pickle\\.load\\(f\\)\\s*\\n14: os\\.system[^\\n]*\\n18: return eval\\(text\\)\\s*\\n22: subprocess[^\\n]*\\s*$/"],code:"fail",want:"the lines 10, 14, 18 and 22, each with its number, and an exit code that is not 0"},{name:"harmless names",args:["t.py"],files:{"t.py":`def evaluate(x):
    return medieval(x)
system = 'linux'
`},not:["/\\d:/"],code:0,prints:!1,say:"evaluate( and medieval( are not eval(. A word border helps: \\b."},{name:"exec and pickle.loads",args:["t.py"],files:{"t.py":`exec(code)
x = 1
y = pickle.loads(data)
`},has:["/^1: exec\\(code\\)\\s*\\n3: y = pickle\\.loads\\(data\\)\\s*$/"],want:`1: exec(code)
3: y = pickle.loads(data)`}]}}}},checks:[{id:"count",title:"Run the tests with `python3 -m unittest test_shiptools`. How many of the 5 do not pass?",type:"answer_submitted",prompt:"Tests",accept:["2","two"],see:{t:"Why tests",id:"s-why-tests"},near:[{k:"ans",v:"1",html:"F means a wrong result, E means a crash. Neither of them has passed."},{k:"ans",v:"5",html:"That is all of them. Three dots mean that three are fine."},{k:"ans",v:"3",html:"These are the good ones. How many are not?"}],hints:["<code>python3 -m unittest test_shiptools</code>, without <code>.py</code> at the end.","Dots are fine. Count the letters F and E in the first line, or the blocks below.","One FAIL and one ERROR: that makes <strong>2</strong>."],learnHtml:"Somebody has written down what the helpers should do, as a program. Now you do not have to believe the docstrings, you can ask. Read the summary at the top first: one sign for each test.",answer:{v:"2"},titleHtml:"Run the tests with <code>python3 -m unittest test_shiptools</code>. How many of the 5 do not pass?"},{id:"ship",title:"Repair `shiptools.py`, not the tests, until all 5 pass",type:"simulated_state",condition:"passes(ship) && said(/unittest.*test_shiptools|test_shiptools\\.py|unittest\\s*(-v)?\\s*$/, /^OK/m)",see:{t:"Why tests",id:"s-why-tests"},near:[{k:"if",cond:"passes(ship)",html:"The helpers are right. Run the tests once more, to see the OK: <code>python3 -m unittest test_shiptools</code>."},{k:"if",cond:"failed(ship, berth_name) && !failed(ship, average)",html:"One is done. <code>{number:02d}</code> fills up with a zero."},{k:"if",cond:"failed(ship, average) && !failed(ship, berth_name)",html:"One is done. For an empty list, <code>len(values)</code> is 0, and nobody can divide by that."}],hints:["<code>test_berth_name_has_two_digits</code> wants B07. How do you print a number with two digits?","<code>f&quot;B{number:02d}&quot;</code>. For the average: what should come out when the list is empty?","In <code>average()</code>, the first lines are <code>if not values:</code> and <code>return 0</code>. Then run <code>python3 -m unittest test_shiptools</code> again."],learnHtml:"Do not touch the tests: they say what is right. One helper forgets the zero in front, and the other one divides by nothing. Repair one, run the tests, repair the next. The dots are your progress.",answer:{cmds:["python3 -m unittest test_shiptools","sed -i 's/{number}/{number:02d}/; s/^    return sum(values)/    if not values:\\n        return 0\\n&/' shiptools.py","python3 -m unittest test_shiptools"]},titleHtml:"Repair <code>shiptools.py</code>, not the tests, until all 5 pass"},{id:"testports",title:"Write `test_ports.py` with tests for `parse_ports()`: a range with both ends, order and repeats, and a port that does not exist",detail:"The lab breaks parse_ports() in three ways. Your tests must notice each one. Run them with python3 test_ports.py.",type:"simulated_state",condition:"passes(testports)",see:{t:"What to test",id:"s-what-to-test"},near:[{k:"if",cond:"failed(testports, they pass with the right function)",html:"The tests do not run or do not pass with the good version. Is <code>unittest.main()</code> at the end of the file, and does each method begin with <code>test_</code>?"},{k:"if",cond:"failed(testports, they notice a range without its end)",html:"Nobody notices when a range loses its last port. Compare the complete list for <code>8000-8003</code>."},{k:"if",cond:"failed(testports, they notice a wrong order)",html:"Nobody notices a wrong order or repeats. Test <code>80,22,80</code>."},{k:"if",cond:"failed(testports, they notice a missing check)",html:"Nobody notices that port 70000 is accepted. Use <code>assertRaises(ValueError)</code>."}],hints:["Read the docstring in <code>ports.py</code>: it makes three promises. Write one test for each.","<code>self.assertEqual(parse_ports(&quot;8000-8003&quot;), [8000, 8001, 8002, 8003])</code> checks both ends of a range.","For the order: <code>parse_ports(&quot;80,22,80&quot;)</code> gives <code>[22, 80]</code>. For the error: <code>with self.assertRaises(ValueError):</code> and below it <code>parse_ports(&quot;70000&quot;)</code>."],learnHtml:"Now you are the author. <code>ports.py</code> is right, but will it stay so? The lab secretly breaks the function in three ways and looks whether your tests shout. A test that never fails is only decoration.",answer:{cmds:["cat > test_ports.py << 'EOF'","import unittest","","from ports import parse_ports","","","class PortsTest(unittest.TestCase):","    def test_range_has_both_ends(self):",'        self.assertEqual(parse_ports("8000-8003"), [8000, 8001, 8002, 8003])',"","    def test_sorted_and_only_once(self):",'        self.assertEqual(parse_ports("80,22,80"), [22, 80])',"","    def test_ports_that_do_not_exist(self):","        with self.assertRaises(ValueError):",'            parse_ports("70000")',"","",'if __name__ == "__main__":',"    unittest.main()","EOF","python3 test_ports.py"]},titleHtml:"Write <code>test_ports.py</code> with tests for <code>parse_ports()</code>: a range with both ends, order and repeats, and a port that does not exist",detailHtml:"The lab breaks parse_ports() in three ways. Your tests must notice each one. Run them with python3 test_ports.py."},{id:"cert",title:"`test_cert.py` has tests for a file that does not exist yet. Write `cert.py`, so that they pass",type:"simulated_state",condition:"passes(cert)",see:{t:"What to test",id:"s-what-to-test"},near:[{k:"if",cond:"failed(cert, states) && !failed(cert, days)",html:"Look at the borders in the test: 14 is still soon, 15 is ok, 0 is soon."},{k:"if",cond:"failed(cert, days) && !failed(cert, states)",html:"Give back a number, not a timedelta: <code>.days</code> at the end."}],hints:["Read <code>test_cert.py</code>: which two functions are there, what goes in, what comes out?","<code>date.fromisoformat(&quot;2026-12-01&quot;)</code> from <code>datetime</code> makes a date. The difference of two dates has <code>.days</code>.","<code>state()</code> needs two questions: <code>if days &lt; 0: return &quot;expired&quot;</code> and <code>if days &lt;= 14: return &quot;soon&quot;</code>. Otherwise <code>return &quot;ok&quot;</code>."],learnHtml:"<strong>Test-driven development</strong>: the tests exist, the code does not. They are the exact order of your customer. Expired certificates have already switched off big websites, so a tool like this belongs in every company.",answer:{cmds:["cat > cert.py << 'EOF'","from datetime import date","","","def days_left(expires, today):",'    """Give the number of days until a certificate expires."""',"    return (date.fromisoformat(expires) - date.fromisoformat(today)).days","","","def state(days):",'    """Sort the number of days into ok, soon and expired."""',"    if days < 0:",'        return "expired"',"    if days <= 14:",'        return "soon"','    return "ok"',"EOF","python3 -m unittest test_cert"]},titleHtml:"<code>test_cert.py</code> has tests for a file that does not exist yet. Write <code>cert.py</code>, so that they pass"},{id:"guard",title:"Write `guard.py` with a class `LoginGuard(limit=3)` and the methods `failed(user)`, `succeeded(user)` and `is_locked(user)`",detail:"An account is locked when it has failed as often as the limit. A success sets it back to 0.",type:"simulated_state",condition:"passes(guard)",see:{t:"Classes",id:"s-classes"},near:[{k:"if",cond:"failed(guard, two guards do not disturb each other)",html:"The dictionary is shared by all objects. Make it in <code>__init__</code>: <code>self.failures = {}</code>."},{k:"if",cond:"pyLike(guard.py, /def (failed|succeeded|is_locked)\\(user/)",html:"Every method needs <code>self</code> as its first parameter: <code>def failed(self, user):</code>."},{k:"if",cond:"failed(guard, locks at the limit) && pyLike(guard.py, /> self\\.limit/)",html:"At the limit it is locked already: <code>&gt;=</code>."},{k:"if",cond:"failed(guard, each account by itself)",html:"One counter for all is not enough. Use a dictionary with the user as key."}],hints:["<code>def __init__(self, limit=3):</code> stores the limit and an empty dictionary in <code>self</code>.","Count as always: <code>self.failures[user] = self.failures.get(user, 0) + 1</code>.","<code>is_locked</code> is one line: <code>return self.failures.get(user, 0) &gt;= self.limit</code>. <code>succeeded</code> sets the counter to 0."],learnHtml:"Three functions that share a memory: a good reason for a <strong>class</strong>. This one is the answer to brute force, which you wrote yourself some labs ago. The counters belong to the object, so two guards never mix.",answer:{cmds:["cat > guard.py << 'EOF'","class LoginGuard:",'    """Counts failed logins and locks an account at the limit."""',"","    def __init__(self, limit=3):","        self.limit = limit","        self.failures = {}","","    def failed(self, user):","        self.failures[user] = self.failures.get(user, 0) + 1","","    def succeeded(self, user):","        self.failures[user] = 0","","    def is_locked(self, user):","        return self.failures.get(user, 0) >= self.limit","EOF","python3 guard.py"]},titleHtml:"Write <code>guard.py</code> with a class <code>LoginGuard(limit=3)</code> and the methods <code>failed(user)</code>, <code>succeeded(user)</code> and <code>is_locked(user)</code>",detailHtml:"An account is locked when it has failed as often as the limit. A success sets it back to 0."},{id:"steal",title:"`calc.py` uses `eval()`. Type something in place of the weights that shows you the content of `secret.txt`",type:"simulated_state",condition:"pyoutLike(/7-3-1-9/)",see:{t:"Dangerous functions",id:"s-dangerous-functions"},near:[{k:"cmd",re:"^cat secret",fl:"",html:"You may read your own file, of course. Can a stranger make <code>calc.py</code> do it?"},{k:"if",cond:"pyerrLike(/name 'secret' is not defined/)",html:"The name of the file needs quotes: <code>open(&quot;secret.txt&quot;).read()</code>."}],hints:["Run <code>python3 calc.py</code>. Which Python expression gives you the content of a file?","You know it from the lab about files: <code>open(...)</code> and <code>.read()</code>.","Type <code>open(&quot;secret.txt&quot;).read()</code> when it asks for the weights."],learnHtml:"<code>eval</code> calculates <code>12+8+30</code>, because that is valid Python. But so is everything else. Whoever may type here can do what you may do. If this program ran on a web server, the whole server would be open.",answer:{cmds:[`echo 'open("secret.txt").read()' | python3 calc.py`]},titleHtml:"<code>calc.py</code> uses <code>eval()</code>. Type something in place of the weights that shows you the content of <code>secret.txt</code>"},{id:"calc",title:"Repair `calc.py`: it adds numbers with `+` between them, and ends with a clear message for anything else",type:"simulated_state",condition:"passes(calc) && !pyLike(calc.py, /\\b(eval|exec)\\(/)",see:{t:"Dangerous functions",id:"s-dangerous-functions"},near:[{k:"if",cond:"pyLike(calc.py, /eval\\(/) && failed(calc)",html:"Filters around <code>eval</code> can always be tricked. Take it out: <code>split(&quot;+&quot;)</code> and <code>float()</code>."},{k:"if",cond:"failed(calc, code instead of numbers) && !failed(calc, adds)",html:"The secret is safe now. But a stranger should see one sentence and not a traceback: catch the <code>ValueError</code>."}],hints:["Split at the plus sign. Each part must be a number.","<code>sum(float(part) for part in text.split(&quot;+&quot;))</code>. <code>float</code> ignores spaces and raises a ValueError for the rest.","Around it a <code>try</code>, and <code>except ValueError: sys.exit(&quot;Please type numbers with + between them&quot;)</code>."],learnHtml:"You do not need a calculator that can do everything. You need a sum. Take the text apart yourself and let <code>float()</code> decide what a number is. Whatever is not a number is refused with one sentence.",answer:{cmds:["cat > calc.py << 'EOF'","# Adds weights, for example 12+8+30","import sys","",'text = input("Weights: ")',"try:",'    total = sum(float(part) for part in text.split("+"))',"except ValueError:",'    sys.exit("Please type numbers with + between them")','print("Total:", total)',"EOF","echo 12+8+30 | python3 calc.py",`echo 'open("secret.txt").read()' | python3 calc.py`]},titleHtml:"Repair <code>calc.py</code>: it adds numbers with <code>+</code> between them, and ends with a clear message for anything else"},{id:"skip",title:"`door.py` lets only mary and paige in. Get in as `guest`, without changing the file",type:"simulated_state",condition:"said(/door\\.py\\s+guest/, /opens for guest/)",see:{t:"Dangerous functions",id:"s-dangerous-functions"},near:[{k:"cmd",re:"^python3 door\\.py guest",fl:"",html:"The assert stops you. Can you start Python so that it skips such lines? Look at <code>python3 --help</code>."},{k:"cmd",re:"^python3 -o ",fl:"",html:"A capital O, please: <code>python3 -O</code>."}],hints:["<code>python3 --help</code> shows the options. Which one has to do with assert?","The option is a capital letter O, for optimise.","<code>python3 -O door.py guest</code>."],learnHtml:"<code>assert</code> looks like a check, but it is a note for programmers. Python has a mode in which all these notes are skipped, to be a little faster. Then this door has no lock any more, and nobody has touched the file.",answer:{cmds:["python3 door.py guest","python3 -O door.py guest"]},titleHtml:"<code>door.py</code> lets only mary and paige in. Get in as <code>guest</code>, without changing the file"},{id:"door",title:"Repair `door.py`, so that this trick does not work any more",type:"simulated_state",condition:"passes(door) && !pyLike(door.py, /^\\s*assert\\b/m)",see:{t:"Dangerous functions",id:"s-dangerous-functions"},near:[{k:"if",cond:"passes(door) && pyLike(door.py, /^\\s*assert\\b/m)",html:"There is still an <code>assert</code>. With <code>-O</code> it does not exist. Use <code>if</code>."},{k:"if",cond:"failed(door, a guest)",html:"The guest must not get in, and the exit code must not be 0: <code>sys.exit(&quot;not allowed&quot;)</code>."}],hints:["The same question with <code>if</code>, turned round: who is <strong>not</strong> on the list?","<code>if name not in (&quot;mary&quot;, &quot;paige&quot;):</code>, then stop with <code>sys.exit(&quot;not allowed&quot;)</code> or <code>raise PermissionError(...)</code>.","Replace the line with <code>assert</code> by these two lines, indented like it."],learnHtml:"Use <code>assert</code> for what can never happen, and <code>if</code> for rules. An <code>if</code> cannot be switched off from outside. Search old programs for <code>assert</code> in the neighbourhood of words like user, admin and password. You will find some.",answer:{cmds:["cat > door.py << 'EOF'","# Opens the server room. Usage: python3 door.py NAME","import sys","","","def open_door(name):",'    if name not in ("mary", "paige"):','        sys.exit("not allowed")','    print("The door opens for", name)',"","","open_door(sys.argv[1])","EOF","python3 -O door.py guest"]},titleHtml:"Repair <code>door.py</code>, so that this trick does not work any more"},{id:"fuzz",title:"Run `fuzz.py`. Which kind of error does it find, that `read_tag()` should never give?",type:"answer_submitted",prompt:"Error",accept:["IndexError"],see:{t:"Try it with nonsense",id:"s-try-it-with-nonsense"},near:[{k:"ans",v:"ValueError",html:"This one is promised, and the fuzzer ignores it. What does it print?"}],hints:["<code>python3 fuzz.py</code>. Read the whole line.","The last word is the kind of error.","<code>read_tag()</code> gives an <strong>IndexError</strong>."],learnHtml:"The docstring promises: anything else is a ValueError. So callers catch the ValueError and feel safe. The <strong>fuzzer</strong> checks this promise with 3000 random texts, and it needs only a moment. It also shows you the text that did it.",answer:{v:"IndexError"},titleHtml:"Run <code>fuzz.py</code>. Which kind of error does it find, that <code>read_tag()</code> should never give?"},{id:"tag",title:"Repair `tag.py` and run `fuzz.py` again, until there is no surprise",type:"simulated_state",condition:"passes(tag) && said(/fuzz\\.py/, /no surprise/)",see:{t:"Try it with nonsense",id:"s-try-it-with-nonsense"},near:[{k:"if",cond:"passes(tag)",html:"The function is right now. Let the fuzzer confirm it: <code>python3 fuzz.py</code>."},{k:"if",cond:"pyLike(fuzz.py, /except IndexError/)",html:"Do not teach the fuzzer to look away. Repair <code>tag.py</code>."}],hints:["What does the function do with <code>HLXU-1001:</code>?","<code>weight.endswith(&quot;t&quot;)</code> works with an empty text as well.","Line 4 becomes <code>if not weight.endswith(&quot;t&quot;):</code>. Then run <code>python3 fuzz.py</code>."],learnHtml:"The text shown ends with the colon, so the weight is empty. <code>weight[-1]</code> asks for the last character of nothing. A method that answers False for an empty text would not have this problem. Then let the fuzzer run again.",answer:{cmds:["python3 fuzz.py",`sed -i 's/if weight\\[-1\\] != "t":/if not weight.endswith("t"):/' tag.py`,"python3 fuzz.py"]},titleHtml:"Repair <code>tag.py</code> and run <code>fuzz.py</code> again, until there is no surprise"},{id:"danger",title:"Write `danger.py FILE`: it prints number and text of every line with `eval(`, `exec(`, `os.system(`, `pickle.load(`, `pickle.loads(` or `shell=True`",detail:"Exit code 1 when there is one, 0 when not. Try it with inbox/helper.py.",type:"simulated_state",condition:"passes(danger)",see:{t:"Read code of others",id:"s-read-code-of-others"},near:[{k:"if",cond:"failed(danger, harmless names) && !failed(danger, the helper from the forum)",html:"<code>medieval(</code> contains <code>eval(</code>. Put a word border in front: <code>\\beval\\(</code>."},{k:"if",cond:"failed(danger, exec and pickle.loads)",html:"There are two: <code>pickle.load(</code> for files and <code>pickle.loads(</code> for bytes. The pattern <code>loads?</code> fits both."},{k:"if",cond:"failed(danger, the helper from the forum)",html:"Compare number by number: 10, 14, 18 and 22. And the exit code should be 1."}],hints:["Go through the lines with <code>enumerate(f, start=1)</code> and search with one pattern.","The pieces: <code>\\beval\\(</code>, <code>\\bexec\\(</code>, <code>\\bos\\.system\\(</code>, <code>\\bpickle\\.loads?\\(</code>, <code>shell\\s*=\\s*True</code>, joined with <code>|</code>.","For a hit: <code>print(f&quot;{number}: {line.strip()}&quot;)</code>. At the end <code>sys.exit(1 if found else 0)</code>."],learnHtml:"Somebody sends you a helper from a forum. Before you run it, you read it, and a program helps you to find the places. It does not decide: it says where to look. The word border <code>\\b</code> avoids false alarms with names like <code>evaluate</code>.",answer:{cmds:["cat > danger.py << 'EOF'","import re","import sys","",'RISKY = re.compile(r"\\beval\\(|\\bexec\\(|\\bos\\.system\\(|\\bpickle\\.loads?\\(|shell\\s*=\\s*True")',"","found = 0","with open(sys.argv[1]) as f:","    for number, line in enumerate(f, start=1):","        if RISKY.search(line):",'            print(f"{number}: {line.strip()}")',"            found += 1","sys.exit(1 if found else 0)","EOF","python3 danger.py inbox/helper.py"]},titleHtml:"Write <code>danger.py FILE</code>: it prints number and text of every line with <code>eval(</code>, <code>exec(</code>, <code>os.system(</code>, <code>pickle.load(</code>, <code>pickle.loads(</code> or <code>shell=True</code>",detailHtml:"Exit code 1 when there is one, 0 when not. Try it with inbox/helper.py."}],flags:[],quiz:[{id:"q1",prompt:"All your tests pass. What does that prove?",options:["The program has no mistakes any more","It does what the tests ask, no more","It is safe against attackers from outside"],correct:1,explanation:"Tests show mistakes, never their absence. So test the borders and the bad input too.",promptHtml:"All your tests pass. What does that prove?",optionsHtml:["The program has no mistakes any more","It does what the tests ask, no more","It is safe against attackers from outside"],explHtml:"Tests show mistakes, never their absence. So test the borders and the bad input too."},{id:"q2",prompt:"You find a bug. What do you write first?",options:["A message to everybody who uses it","A comment next to the wrong line","The repair, as quickly as possible","A test that fails because of it"],correct:3,explanation:"Then you repair the code until the test passes. The test stays and watches that the bug never comes back.",promptHtml:"You find a bug. What do you write first?",optionsHtml:["A message to everybody who uses it","A comment next to the wrong line","The repair, as quickly as possible","A test that fails because of it"],explHtml:"Then you repair the code until the test passes. The test stays and watches that the bug never comes back."},{id:"q3",prompt:"What is wrong with `eval(input())`?",options:["It is slow for long inputs","It works with numbers only and stops at every other input","The person who types can run any code, with your rights"],correct:2,explanation:"For numbers take `int()` or `float()`, for data `json.loads()`. There is hardly ever a reason for `eval`.",promptHtml:"What is wrong with <code>eval(input())</code>?",optionsHtml:["It is slow for long inputs","It works with numbers only and stops at every other input","The person who types can run any code, with your rights"],explHtml:"For numbers take <code>int()</code> or <code>float()</code>, for data <code>json.loads()</code>. There is hardly ever a reason for <code>eval</code>."},{id:"q4",prompt:"Why do you not check permissions with `assert`?",options:["It prints a long and ugly message that confuses the users","With `python3 -O`, all assert lines are skipped","It is only allowed in files whose names begin with test_"],correct:1,explanation:"`assert` is for things that can never happen. For rules use `if` and `raise`.",promptHtml:"Why do you not check permissions with <code>assert</code>?",optionsHtml:["It prints a long and ugly message that confuses the users","With <code>python3 -O</code>, all assert lines are skipped","It is only allowed in files whose names begin with test_"],explHtml:"<code>assert</code> is for things that can never happen. For rules use <code>if</code> and <code>raise</code>."},{id:"q5",prompt:"Somebody sends you a file with `pickle` data. What do you do?",options:["Rename it to .json first, then load it","Do not load it. Ask for JSON","Load it and look at the result carefully","Load it in a thread, so that it is separate"],correct:1,explanation:"Loading pickle data can run code. The documentation says it in a red box: only unpickle data you trust.",promptHtml:"Somebody sends you a file with <code>pickle</code> data. What do you do?",optionsHtml:["Rename it to .json first, then load it","Do not load it. Ask for JSON","Load it and look at the result carefully","Load it in a thread, so that it is separate"],explHtml:"Loading pickle data can run code. The documentation says it in a red box: only unpickle data you trust."}],groups:[{title:"Tests",checks:["count","ship","testports","cert"]},{title:"A class",checks:["guard"]},{title:"Dangerous code",checks:["steal","calc","skip","door","fuzz","tag","danger"]}],walk:`<ol>
<li><code>python3 -m unittest test_shiptools</code>: one FAIL, one ERROR, so 2</li>
<li><code>f&quot;B{number:02d}&quot;</code>, and <code>if not values: return 0</code></li>
<li><code>test_ports.py</code>: <code>8000-8003</code>, <code>80,22,80</code>, and <code>70000</code> with <code>assertRaises</code></li>
<li><code>cert.py</code>: <code>date.fromisoformat</code>, <code>.days</code>, and two <code>if</code></li>
<li><code>guard.py</code>: <code>self.limit</code> and <code>self.failures</code> in <code>__init__</code></li>
<li><code>open(&quot;secret.txt&quot;).read()</code> as input for <code>calc.py</code></li>
<li><code>sum(float(part) for part in text.split(&quot;+&quot;))</code>, and <code>except ValueError</code></li>
<li><code>python3 -O door.py guest</code></li>
<li><code>if name not in (...)</code>: <code>sys.exit(&quot;not allowed&quot;)</code></li>
<li><code>python3 fuzz.py</code>: IndexError</li>
<li><code>if not weight.endswith(&quot;t&quot;):</code></li>
<li><code>danger.py</code>: one pattern with <code>\\b</code>, and the exit code</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to run tests and how to write your own</li>
<li>How tests help you to change code without fear</li>
<li>What a class is, and when it helps</li>
<li>Which functions of Python are dangerous, and what to use</li>
</ul>
<h2 id="s-why-tests">Why tests</h2>
<p>You change one line, and something else breaks. You notice it three weeks later, when it matters. A <strong>test</strong> is a small program that uses your function and compares the result with what it should be. A hundred tests run in a second, every time you change something.</p>
<p>Python has the module <strong>unittest</strong> on board. The file name begins with <code>test_</code>:</p>
<pre><code class="language-python">import unittest
from crane import reach

class CraneTest(unittest.TestCase):
    def test_reach_of_the_big_crane(self):
        self.assertEqual(reach(&quot;big&quot;), 42)

    def test_unknown_crane(self):
        with self.assertRaises(KeyError):
            reach(&quot;pink&quot;)

if __name__ == &quot;__main__&quot;:
    unittest.main()
</code></pre>
<p>Every method whose name begins with <code>test_</code> is one test. The name should say what it checks: you will read it when it fails.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>It checks</th>
</tr>
</thead>
<tbody><tr>
<td><code>self.assertEqual(a, b)</code></td>
<td>a is the same as b</td>
</tr>
<tr>
<td><code>self.assertTrue(x)</code>, <code>self.assertFalse(x)</code></td>
<td>x is true, x is false</td>
</tr>
<tr>
<td><code>self.assertIn(x, group)</code></td>
<td>x is in it</td>
</tr>
<tr>
<td><code>with self.assertRaises(ValueError):</code></td>
<td>The block raises this error</td>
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
<td><code>python3 -m unittest</code></td>
<td>Runs all files <code>test_*.py</code> in this folder</td>
</tr>
<tr>
<td><code>python3 -m unittest test_crane</code></td>
<td>Runs one of them</td>
</tr>
<tr>
<td><code>python3 -m unittest -v</code></td>
<td>Shows every test by name</td>
</tr>
<tr>
<td><code>python3 test_crane.py</code></td>
<td>The same as one, because of <code>unittest.main()</code></td>
</tr>
</tbody></table></div>
<p>The first line of the result has one sign per test: <code>.</code> is fine, <code>F</code> means <strong>FAIL</strong>: the result was another one. <code>E</code> means <strong>ERROR</strong>: something crashed. Below you see for each what was expected and what came. Many projects use the package <code>pytest</code>, which is shorter to write. The idea is the same.</p>
<h2 id="s-what-to-test">What to test</h2>
<ul>
<li>The normal case, once or twice</li>
<li>The <strong>borders</strong>: the first, the last, zero, empty</li>
<li>Bad input: does it raise the error that you promise?</li>
<li>Every bug that you have found</li>
</ul>
<p>A test that cannot fail is worth nothing. So break the code on purpose for a moment, and see whether a test notices. This is what this lab does with yours.</p>
<p>You can also write the tests <strong>first</strong> and the code after them. This is called <strong>test-driven development</strong>. The tests are then a precise description of what you want.</p>
<h2 id="s-classes">Classes</h2>
<p>A <strong>class</strong> bundles data with the functions that work on it. You have used many: <code>Path</code>, <code>Counter</code>, <code>Session</code>. A class of your own helps when several functions share a memory.</p>
<pre><code class="language-python">class Tank:
    def __init__(self, size=100):
        self.size = size
        self.level = 0

    def fill(self, litres):
        self.level = min(self.size, self.level + litres)

    def is_full(self):
        return self.level == self.size

north = Tank(50)
north.fill(30)
north.is_full()       # False
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>class Tank:</code></td>
<td>The plan</td>
</tr>
<tr>
<td><code>north = Tank(50)</code></td>
<td>An <strong>object</strong> made from the plan. <code>__init__</code> runs now</td>
</tr>
<tr>
<td><code>self</code></td>
<td>This object. Python hands it over by itself</td>
</tr>
<tr>
<td><code>self.level</code></td>
<td>An <strong>attribute</strong>: it belongs to this object and stays</td>
</tr>
<tr>
<td><code>north.fill(30)</code></td>
<td>Calls the <strong>method</strong>, with <code>north</code> as <code>self</code></td>
</tr>
</tbody></table></div>
<p>Each object has its own attributes. Every method needs <code>self</code> as its first parameter, and <code>self.</code> in front of each attribute.</p>
<h2 id="s-try-it-with-nonsense">Try it with nonsense</h2>
<p>People test what they think of. <strong>Fuzzing</strong> tests what nobody thinks of: a loop throws thousands of random texts at a function. An error that you have promised, like <code>ValueError</code>, is fine. Any other one is a find. With <code>random.seed(4)</code> you get the same random texts every time, so you can repeat the find. With this simple idea, thousands of holes were found in browsers and in Linux.</p>
<h2 id="s-dangerous-functions">Dangerous functions</h2>
<p>Some functions do much more than people think:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Function</th>
<th>Danger</th>
<th>Better</th>
</tr>
</thead>
<tbody><tr>
<td><code>eval(text)</code>, <code>exec(text)</code></td>
<td>Runs any Python code in the text</td>
<td><code>int()</code>, <code>float()</code>, <code>json.loads()</code></td>
</tr>
<tr>
<td><code>pickle.load()</code>, <code>pickle.loads()</code></td>
<td>The data can bring code that runs while loading</td>
<td>JSON</td>
</tr>
<tr>
<td><code>os.system(text)</code>, <code>shell=True</code></td>
<td>A shell understands <code>;</code> and <code>$( )</code></td>
<td><code>subprocess.run([...])</code> with a list</td>
</tr>
<tr>
<td><code>random</code> for secrets</td>
<td>Can be predicted</td>
<td><code>secrets</code></td>
</tr>
<tr>
<td><code>assert</code> for rules</td>
<td>Disappears with <code>python3 -O</code></td>
<td><code>if</code> and <code>raise</code></td>
</tr>
<tr>
<td><code>except: pass</code></td>
<td>Hides every problem</td>
<td>Name the error, and report it</td>
</tr>
</tbody></table></div>
<p>With <code>eval</code>, the text <code>open(&quot;secret.txt&quot;).read()</code> is as welcome as <code>1+1</code>. From there, everything is possible that you may do on this computer. This is code injection, CWE-95. There is no reliable way to filter such a text. Do not run it.</p>
<p><code>python3 -O</code> starts Python in a mode that skips all <code>assert</code> lines. Whoever starts the program decides about that, or the variable <code>PYTHONOPTIMIZE</code>.</p>
<h2 id="s-read-code-of-others">Read code of others</h2>
<p>Before you use a helper from the internet, search it for these functions. A tool for this job is <code>bandit</code>, and you will write a very small one. Such tools make mistakes in both directions: a hit can be harmless, and a clean file can still be dangerous. They show you where to look first.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.python.org/3.12/library/unittest.html" target="_blank" rel="noopener noreferrer">unittest in the Python documentation</a></li>
<li><a href="https://docs.python.org/3.12/tutorial/classes.html" target="_blank" rel="noopener noreferrer">Classes, in the Python Tutorial</a></li>
<li><a href="https://docs.python.org/3.12/library/security_warnings.html" target="_blank" rel="noopener noreferrer">Security considerations: which modules need care</a></li>
<li><a href="https://bandit.readthedocs.io/" target="_blank" rel="noopener noreferrer">Bandit, a tool that searches for security problems in Python</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-dieselgate",title:"The car that knew it was being tested",story:"In 2015 it came out that millions of Volkswagen cars had software that recognised a test: the front wheels turn, the steering wheel does not. Only then was the exhaust clean. Tests check what a thing does while it is tested. The rest is trust, or a second kind of test.",clue:"Show the test method that knows everything: run the tests with `-v`, for verbose.",when:"tried(/python3 .*unittest.*\\s-v\\b|python3 test_\\w+\\.py.*\\s-v\\b/)",link:["Volkswagen emissions scandal","https://en.wikipedia.org/wiki/Volkswagen_emissions_scandal"],clueHtml:"Show the test method that knows everything: run the tests with <code>-v</code>, for verbose."},{id:"py-fuzzstorm",title:"A thunderstorm invented fuzzing",story:"One night in 1988, Professor Barton Miller was connected to his university by telephone. A storm put random signs into the line, and program after program crashed. He was surprised that normal Unix tools could not stand it, gave the problem to his students, and called it fuzz.",clue:"Change the storm: let `random` make a different row of texts, with another seed in `fuzz.py`.",when:"pyLike(fuzz.py, /seed\\((?!4\\))/) || (pyran(fuzz.py) && !pyLike(fuzz.py, /seed\\(/))",link:["The origin of the word fuzz","https://pages.cs.wisc.edu/~bart/fuzz/Foreword1.html"],clueHtml:"Change the storm: let <code>random</code> make a different row of texts, with another seed in <code>fuzz.py</code>."},{id:"py-kentbeck",title:"Tests that were written on a plane",story:"In 1997 Kent Beck and Erich Gamma sat in a plane from Zurich to Atlanta. To pass the time, they wrote a tool for tests in Java: JUnit. Half the world copied it. That is why Python's own unittest still has names like assertEqual and setUp, with a capital in the middle.",clue:"Which methods does a test case have? Ask Python for its `dir()`.",when:"tried(/dir\\(\\s*(unittest\\.)?TestCase/) || replLike(/dir\\(\\s*(unittest\\.)?(TestCase)?/)",link:["Xunit, by Martin Fowler","https://martinfowler.com/bliki/Xunit.html"],clueHtml:"Which methods does a test case have? Ask Python for its <code>dir()</code>."}]},{schema_version:1,id:"16-case-night-visitor",title:"Case file: the night visitor",summary:"Something on the web server calls a stranger every ten minutes. You have four files of evidence and Python. Find out who came in, how, what he left behind and what he took, with tools that work in the next case too.",track:"core",difficulty:"advanced",estimated_minutes:75,tags:["python","incident response","logs","beaconing","decoding","capstone"],objectives:["Check evidence before you use it","Follow an intruder through several logs","Read a hidden setting without running the file","Find regular connections in network data","Write a report that others can act on"],standards:{mitre_attack:["T1110.001","T1078","T1105","T1027","T1071.001","T1041"],nist:["SP 800-61r3","SP 800-86","SP 800-92"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["python"],apps:["terminal","pyedit","report","files","guide"],open:["terminal","pyedit"],banner:!1,notify:{title:"Ticket 2318: strange connections",body:"From Paige: web01 talks to an address that nobody knows. The evidence is in the folder case. Start with ticket-2318.txt.",icon:"report"},files:[{path:"/home/learner/ticket-2318.txt",age:.05,content:`Ticket 2318                                      18 November 2026, 09:05
From: Paige, operations

Our firewall counts connections from web01 to an address that is not ours.
They began last night. I have copied everything into the folder case:

  auth.log      logins on web01
  web.jsonl     requests to the website, one JSON object per line
  flows.csv     who sent how much to whom, from the firewall
  updater.py    a file in the upload folder that nobody knows
  manifest.txt  the SHA-256 of all four, taken at 08:58

Please find out:
  1. Who came in, when, and with which account?
  2. What did he do on the website?
  3. What is updater.py? Do not run it, and do not connect to anything in it.
  4. Which connections are not normal, and how much left the house?

Put addresses, account and hash into case/iocs.json, so that I can block
and search for them. Then fill in the report. We write all times in UTC.
`},{path:"/home/learner/case/auth.log",age:.05,mode:"444",content:`Nov 18 00:41:31 web01 sshd[5100]: Failed password for root from 203.0.113.45 port 48375 ssh2
Nov 18 00:42:09 web01 sshd[5101]: Failed password for root from 203.0.113.45 port 42336 ssh2
Nov 18 00:42:43 web01 sshd[5102]: Failed password for invalid user admin from 203.0.113.45 port 40426 ssh2
Nov 18 00:43:19 web01 sshd[5103]: Failed password for invalid user test from 203.0.113.45 port 33191 ssh2
Nov 18 00:43:53 web01 sshd[5104]: Failed password for root from 203.0.113.45 port 54551 ssh2
Nov 18 00:44:17 web01 sshd[5105]: Failed password for invalid user oracle from 203.0.113.45 port 40794 ssh2
Nov 18 00:44:39 web01 sshd[5106]: Failed password for root from 203.0.113.45 port 33331 ssh2
Nov 18 00:45:05 web01 sshd[5107]: Failed password for invalid user ubuntu from 203.0.113.45 port 42897 ssh2
Nov 18 00:45:34 web01 sshd[5108]: Failed password for root from 203.0.113.45 port 54846 ssh2
Nov 18 00:45:51 web01 sshd[5109]: Failed password for invalid user git from 203.0.113.45 port 57360 ssh2
Nov 18 00:46:18 web01 sshd[5110]: Failed password for root from 203.0.113.45 port 33726 ssh2
Nov 18 00:46:40 web01 sshd[5111]: Failed password for invalid user pi from 203.0.113.45 port 52752 ssh2
Nov 18 02:11:20 web01 sshd[5200]: Failed password for martin from 198.51.100.23 port 33667 ssh2
Nov 18 02:11:36 web01 sshd[5201]: Failed password for martin from 198.51.100.23 port 59464 ssh2
Nov 18 02:12:07 web01 sshd[5202]: Failed password for martin from 198.51.100.23 port 54869 ssh2
Nov 18 02:12:39 web01 sshd[5203]: Failed password for martin from 198.51.100.23 port 33896 ssh2
Nov 18 02:13:05 web01 sshd[5204]: Failed password for martin from 198.51.100.23 port 47968 ssh2
Nov 18 02:13:36 web01 sshd[5205]: Failed password for martin from 198.51.100.23 port 53537 ssh2
Nov 18 02:14:10 web01 sshd[5206]: Failed password for martin from 198.51.100.23 port 42706 ssh2
Nov 18 02:14:29 web01 sshd[5207]: Failed password for martin from 198.51.100.23 port 58645 ssh2
Nov 18 02:14:50 web01 sshd[5208]: Failed password for martin from 198.51.100.23 port 44854 ssh2
Nov 18 02:16:40 web01 sshd[5210]: Accepted password for martin from 198.51.100.23 port 50912 ssh2
Nov 18 07:52:09 web01 sshd[5300]: Failed password for mary from 10.20.4.31 port 52010 ssh2
Nov 18 07:52:18 web01 sshd[5300]: Failed password for mary from 10.20.4.31 port 52010 ssh2
Nov 18 07:52:29 web01 sshd[5300]: Accepted password for mary from 10.20.4.31 port 52010 ssh2
Nov 18 08:20:03 web01 sshd[5311]: Accepted publickey for paige from 10.20.4.52 port 51822 ssh2
`},{path:"/home/learner/case/web.jsonl",age:.05,mode:"444",content:`{"time": "2026-11-18T00:12:04Z", "ip": "192.0.2.10", "method": "GET", "path": "/", "status": 200, "bytes": 365}
{"time": "2026-11-18T00:50:31Z", "ip": "203.0.113.45", "method": "GET", "path": "/wp-login.php", "status": 404, "bytes": 153}
{"time": "2026-11-18T00:50:33Z", "ip": "203.0.113.45", "method": "GET", "path": "/admin", "status": 403, "bytes": 162}
{"time": "2026-11-18T01:33:12Z", "ip": "192.0.2.88", "method": "GET", "path": "/schedule", "status": 200, "bytes": 212}
{"time": "2026-11-18T02:18:02Z", "ip": "198.51.100.23", "method": "GET", "path": "/admin", "status": 200, "bytes": 1204}
{"time": "2026-11-18T02:18:09Z", "ip": "198.51.100.23", "method": "GET", "path": "/admin/files", "status": 200, "bytes": 2210}
{"time": "2026-11-18T02:19:05Z", "ip": "198.51.100.23", "method": "POST", "path": "/admin/files", "status": 201, "bytes": 64}
{"time": "2026-11-18T02:19:31Z", "ip": "198.51.100.23", "method": "GET", "path": "/uploads/updater.py", "status": 200, "bytes": 611}
{"time": "2026-11-18T02:24:50Z", "ip": "198.51.100.23", "method": "GET", "path": "/admin/logout", "status": 302, "bytes": 0}
{"time": "2026-11-18T03:05:45Z", "ip": "192.0.2.10", "method": "GET", "path": "/", "status": 200, "bytes": 365}
{"time": "2026-11-18T04:44:01Z", "ip": "192.0.2.31", "method": "GET", "path": "/contact", "status": 200, "bytes": 190}
{"time": "2026-11-18T06:02:17Z", "ip": "192.0.2.88", "method": "GET", "path": "/schedule", "status": 200, "bytes": 212}
{"time": "2026-11-18T07:58:40Z", "ip": "10.20.4.31", "method": "GET", "path": "/admin", "status": 200, "bytes": 1204}
{"time": "2026-11-18T07:59:30Z", "ip": "10.20.4.31", "method": "POST", "path": "/admin/ships", "status": 200, "bytes": 88}
{"time": "2026-11-18T08:03:09Z", "ip": "10.20.4.31", "method": "GET", "path": "/admin/ships", "status": 200, "bytes": 3310}
{"time": "2026-11-18T08:21:55Z", "ip": "192.0.2.10", "method": "GET", "path": "/robots.txt", "status": 200, "bytes": 66}
`},{path:"/home/learner/case/flows.csv",age:.05,mode:"444",content:`time,source,target,port,bytes
2026-11-18 00:05:00,10.20.4.17,10.20.4.60,873,45315
2026-11-18 00:17:16,10.20.4.31,198.51.100.9,443,48769
2026-11-18 00:17:31,10.20.4.20,192.0.2.53,53,72
2026-11-18 00:20:00,10.20.4.17,10.20.4.60,873,29216
2026-11-18 00:33:38,10.20.4.20,192.0.2.53,53,76
2026-11-18 00:35:00,10.20.4.17,10.20.4.60,873,33298
2026-11-18 00:35:17,10.20.4.20,192.0.2.53,53,68
2026-11-18 00:50:01,10.20.4.17,10.20.4.60,873,64899
2026-11-18 01:05:01,10.20.4.17,10.20.4.60,873,19057
2026-11-18 01:20:01,10.20.4.17,10.20.4.60,873,74877
2026-11-18 01:25:26,10.20.4.20,192.0.2.53,53,81
2026-11-18 01:35:01,10.20.4.17,10.20.4.60,873,74391
2026-11-18 01:38:38,10.20.4.20,192.0.2.53,53,63
2026-11-18 01:46:29,10.20.4.31,192.0.2.80,443,23480
2026-11-18 01:50:01,10.20.4.17,10.20.4.60,873,19116
2026-11-18 01:56:10,10.20.4.52,192.0.2.80,443,12833
2026-11-18 02:05:00,10.20.4.17,10.20.4.60,873,17975
2026-11-18 02:06:02,10.20.4.20,192.0.2.53,53,70
2026-11-18 02:06:33,10.20.4.20,192.0.2.53,53,66
2026-11-18 02:06:46,10.20.4.20,192.0.2.53,53,66
2026-11-18 02:20:00,10.20.4.17,10.20.4.60,873,70044
2026-11-18 02:30:07,10.20.4.20,203.0.113.77,8443,316
2026-11-18 02:35:01,10.20.4.17,10.20.4.60,873,79908
2026-11-18 02:40:05,10.20.4.20,203.0.113.77,8443,312
2026-11-18 02:41:36,10.20.4.31,192.0.2.80,443,3394
2026-11-18 02:50:01,10.20.4.17,10.20.4.60,873,27538
2026-11-18 02:50:08,10.20.4.20,203.0.113.77,8443,317
2026-11-18 03:00:09,10.20.4.20,203.0.113.77,8443,331
2026-11-18 03:05:00,10.20.4.17,10.20.4.60,873,28901
2026-11-18 03:07:51,10.20.4.20,192.0.2.53,53,77
2026-11-18 03:10:06,10.20.4.20,203.0.113.77,8443,326
2026-11-18 03:20:01,10.20.4.17,10.20.4.60,873,28187
2026-11-18 03:20:07,10.20.4.20,203.0.113.77,8443,327
2026-11-18 03:30:05,10.20.4.20,203.0.113.77,8443,308
2026-11-18 03:35:01,10.20.4.17,10.20.4.60,873,29188
2026-11-18 03:38:38,10.20.4.20,192.0.2.53,53,62
2026-11-18 03:40:05,10.20.4.20,203.0.113.77,8443,340
2026-11-18 03:40:49,10.20.4.20,192.0.2.53,53,79
2026-11-18 03:44:45,10.20.4.20,192.0.2.53,53,69
2026-11-18 03:50:01,10.20.4.17,10.20.4.60,873,70884
2026-11-18 03:50:05,10.20.4.20,203.0.113.77,8443,323
2026-11-18 04:00:07,10.20.4.20,203.0.113.77,8443,305
2026-11-18 04:05:00,10.20.4.17,10.20.4.60,873,66389
2026-11-18 04:10:08,10.20.4.20,203.0.113.77,8443,299
2026-11-18 04:13:00,10.20.4.20,192.0.2.53,53,66
2026-11-18 04:16:37,10.20.4.31,192.0.2.80,443,13327
2026-11-18 04:20:00,10.20.4.17,10.20.4.60,873,30499
2026-11-18 04:20:07,10.20.4.20,203.0.113.77,8443,309
2026-11-18 04:27:46,10.20.4.52,192.0.2.80,443,47704
2026-11-18 04:30:07,10.20.4.20,203.0.113.77,8443,319
2026-11-18 04:35:00,10.20.4.17,10.20.4.60,873,66906
2026-11-18 04:40:02,10.20.4.52,192.0.2.80,443,41217
2026-11-18 04:40:08,10.20.4.20,203.0.113.77,8443,294
2026-11-18 04:50:01,10.20.4.17,10.20.4.60,873,79714
2026-11-18 04:50:06,10.20.4.20,203.0.113.77,8443,334
2026-11-18 04:57:28,10.20.4.20,192.0.2.53,53,82
2026-11-18 05:00:08,10.20.4.20,203.0.113.77,8443,48120334
2026-11-18 05:05:00,10.20.4.17,10.20.4.60,873,65844
2026-11-18 05:10:05,10.20.4.20,203.0.113.77,8443,47998120
2026-11-18 05:20:00,10.20.4.17,10.20.4.60,873,61489
2026-11-18 05:20:08,10.20.4.20,203.0.113.77,8443,21040066
2026-11-18 05:30:08,10.20.4.20,203.0.113.77,8443,334
2026-11-18 05:35:01,10.20.4.17,10.20.4.60,873,36825
2026-11-18 05:39:33,10.20.4.31,198.51.100.9,443,38945
2026-11-18 05:40:05,10.20.4.20,203.0.113.77,8443,319
2026-11-18 05:45:18,10.20.4.20,192.0.2.53,53,66
2026-11-18 05:46:21,10.20.4.20,192.0.2.53,53,61
2026-11-18 05:49:38,10.20.4.20,192.0.2.53,53,60
2026-11-18 05:50:01,10.20.4.17,10.20.4.60,873,41355
2026-11-18 05:50:09,10.20.4.20,203.0.113.77,8443,295
2026-11-18 06:00:08,10.20.4.20,203.0.113.77,8443,331
2026-11-18 06:05:01,10.20.4.17,10.20.4.60,873,16878
2026-11-18 06:10:05,10.20.4.20,203.0.113.77,8443,299
2026-11-18 06:20:01,10.20.4.17,10.20.4.60,873,53932
2026-11-18 06:20:06,10.20.4.20,203.0.113.77,8443,315
2026-11-18 06:30:07,10.20.4.20,203.0.113.77,8443,292
2026-11-18 06:33:16,10.20.4.20,192.0.2.53,53,71
2026-11-18 06:35:01,10.20.4.17,10.20.4.60,873,30221
2026-11-18 06:37:19,10.20.4.20,192.0.2.53,53,60
2026-11-18 06:40:09,10.20.4.20,203.0.113.77,8443,292
2026-11-18 06:42:31,10.20.4.20,192.0.2.53,53,84
2026-11-18 06:50:00,10.20.4.17,10.20.4.60,873,53972
2026-11-18 06:50:08,10.20.4.20,203.0.113.77,8443,328
2026-11-18 07:00:07,10.20.4.20,203.0.113.77,8443,320
2026-11-18 07:05:01,10.20.4.17,10.20.4.60,873,45663
2026-11-18 07:10:09,10.20.4.20,203.0.113.77,8443,332
2026-11-18 07:20:01,10.20.4.17,10.20.4.60,873,41413
2026-11-18 07:20:05,10.20.4.20,203.0.113.77,8443,304
2026-11-18 07:25:21,10.20.4.20,192.0.2.53,53,75
2026-11-18 07:30:07,10.20.4.20,203.0.113.77,8443,296
2026-11-18 07:35:01,10.20.4.17,10.20.4.60,873,79856
2026-11-18 07:40:05,10.20.4.20,203.0.113.77,8443,324
2026-11-18 07:50:00,10.20.4.17,10.20.4.60,873,78266
2026-11-18 07:50:05,10.20.4.20,203.0.113.77,8443,305
2026-11-18 08:00:05,10.20.4.20,203.0.113.77,8443,315
2026-11-18 08:05:00,10.20.4.17,10.20.4.60,873,28067
2026-11-18 08:10:05,10.20.4.20,203.0.113.77,8443,297
2026-11-18 08:17:48,10.20.4.20,192.0.2.53,53,80
2026-11-18 08:20:01,10.20.4.17,10.20.4.60,873,21617
2026-11-18 08:20:05,10.20.4.20,203.0.113.77,8443,338
2026-11-18 08:30:08,10.20.4.20,203.0.113.77,8443,299
2026-11-18 08:35:01,10.20.4.17,10.20.4.60,873,24551
2026-11-18 08:35:24,10.20.4.31,198.51.100.9,443,6064
2026-11-18 08:40:07,10.20.4.20,203.0.113.77,8443,305
2026-11-18 08:50:06,10.20.4.20,203.0.113.77,8443,327
`},{path:"/home/learner/case/updater.py",age:.05,mode:"444",content:`# updater.py, found in /var/www/uploads on web01 at 08:55
# Training sample: it looks like a backdoor, but it has no working part
import base64

KEY = 0x2A
BLOB = "UQhZT1hcT1gIEAoIGBoZBBoEGxsZBB0dCAYKCFpFWF4IEAoSHh4ZBgoIT1xPWFMIEAocGhoGCgheS0FPCBAKCAVZWFwFWUJDWlkFSV9ZXkVHT1hZBE5ICFc="


def main():
    raise SystemExit("This sample does nothing.")


if __name__ == "__main__":
    main()
`},{path:"/home/learner/case/manifest.txt",age:.05,mode:"444",content:`7ed34a0b046e484da3a364660ca84d70a929b70b90fa7172baf087f4dfb11ea7  auth.log
6264b1220167ff36b53ee6d8f05eac3afa85c842607b8f7ee63746a05ac0dca3  flows.csv
bed62a8e4ade74202a9d85c5abf35922aade85e4332afd7529dabcb8183974d8  updater.py
85ccee10a981a712510adc9ad85e8852e0dfa113c12bff3ea14d50e0e907775d  web.jsonl
`}],python:{open:"ticket-2318.txt",tests:{intruder:{file:"intruder.py",title:"Finds logins that worked after many failures",solution:`"""Find logins that worked after many failures from the same address."""
import argparse
import re
import sys
from collections import Counter

LINE = re.compile(r"(\\d\\d:\\d\\d:\\d\\d) .*(Failed|Accepted) \\w+ for (?:invalid user )?(\\S+) from (\\S+)")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("log", help="the auth log")
    parser.add_argument("-t", "--threshold", type=int, default=5, help="failures before the login (default: %(default)s)")
    args = parser.parse_args()

    failures = Counter()
    found = 0
    with open(args.log) as f:
        for line in f:
            hit = LINE.search(line)
            if not hit:
                continue
            time, result, user, address = hit.groups()
            if result == "Failed":
                failures[address] += 1
            elif failures[address] >= args.threshold:
                print(time, address, user)
                found += 1
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
`,cases:[{name:"the evidence",args:["case/auth.log"],has:["/^02:16:40 198\\.51\\.100\\.23 martin\\s*$/"],code:1,want:"02:16:40 198.51.100.23 martin, and exit code 1",say:"Mary had two typing mistakes this morning. That is below the threshold."},{name:"another threshold",args:["-t","2","case/auth.log"],has:["/198\\.51\\.100\\.23 martin\\s*\\n07:52:\\d\\d 10\\.20\\.4\\.31 mary\\s*$/"],want:"martin and mary"},{name:"a login before the failures",args:["t.log"],files:{"t.log":`Nov 18 01:00:00 x sshd[1]: Accepted password for ann from 192.0.2.5 port 1 ssh2
Nov 18 01:00:01 x sshd[1]: Failed password for ann from 192.0.2.5 port 1 ssh2
Nov 18 01:00:02 x sshd[1]: Failed password for ann from 192.0.2.5 port 1 ssh2
Nov 18 01:00:03 x sshd[1]: Failed password for ann from 192.0.2.5 port 1 ssh2
Nov 18 01:00:04 x sshd[1]: Failed password for ann from 192.0.2.5 port 1 ssh2
Nov 18 01:00:05 x sshd[1]: Failed password for ann from 192.0.2.5 port 1 ssh2
`},not:["ann"],code:0,prints:!1,say:"Only failures before the login count. The order of the lines is the order of time."}]},visits:{file:"visits.py",title:"visits.py FILE ADDRESS shows what somebody did on the website",solution:`import json
import sys

with open(sys.argv[1]) as f:
    for line in f:
        entry = json.loads(line)
        if entry["ip"] == sys.argv[2]:
            print(entry["time"][11:19], entry["method"], entry["path"], entry["status"])
`,cases:[{name:"the intruder",args:["case/web.jsonl","198.51.100.23"],has:["/^02:18:02 GET \\/admin 200\\s*\\n02:18:09 GET \\/admin\\/files 200\\s*\\n02:19:05 POST \\/admin\\/files 201\\s*\\n02:19:31 GET \\/uploads\\/updater\\.py 200\\s*\\n02:24:50 GET \\/admin\\/logout 302\\s*$/"],want:"five lines, from 02:18:02 GET /admin 200 to 02:24:50 GET /admin/logout 302"},{name:"an address that looks similar",args:["t.jsonl","192.0.2.1"],files:{"t.jsonl":`{"time": "2026-01-02T03:04:05Z", "ip": "192.0.2.1", "method": "GET", "path": "/a", "status": 200}
{"time": "2026-01-02T03:04:06Z", "ip": "192.0.2.10", "method": "GET", "path": "/b", "status": 200}
`},has:["/^03:04:05 GET \\/a 200\\s*$/"],want:"03:04:05 GET /a 200",say:"192.0.2.10 is somebody else. Compare the value of ip, not a piece of the line."}]},unhide:{file:"unhide.py",title:"unhide.py FILE reads the hidden setting without running the file",solution:`import base64
import re
import sys

with open(sys.argv[1]) as f:
    text = f.read()

key = int(re.search(r"^KEY = (\\w+)", text, re.MULTILINE)[1], 0)
blob = re.search(r'^BLOB = "([^"]+)"', text, re.MULTILINE)[1]
data = bytes(byte ^ key for byte in base64.b64decode(blob))
print(data.decode())
`,cases:[{name:"updater.py",args:["case/updater.py"],has:['"server": "203.0.113.77"',"customers.db"],want:"the text with server, port, every and take"},{name:"another file",args:["t.py"],files:{"t.py":`KEY = 7
BLOB = "fCV0YnVxYnUlPSclNj41KTcpNSk+PiUrJyV3aHVzJT0nMzM0eg=="
`},has:['"server": "192.0.2.99"'],say:"Read KEY and BLOB from the file, do not copy them into your program. The key may be written as 7 or as 0x07: int(text, 0) understands both."},{name:"a trap in the file",args:["t.py"],files:{"t.py":`print('I was started')
KEY = 0xC8
BLOB = "oK2kpKfoqq26vKDo/A=="
`},has:["hello berth 4"],not:["I was started"],say:"Never import or run a file that you do not trust. Read it as text."}]},rhythm:{file:"rhythm.py",title:"rhythm.py FILE finds connections like a clock",solution:`import csv
import sys
from datetime import datetime

times = {}
with open(sys.argv[1], newline="") as f:
    for row in csv.DictReader(f):
        pair = row["source"], row["target"]
        times.setdefault(pair, []).append(datetime.fromisoformat(row["time"]))

for (source, target), when in sorted(times.items()):
    gaps = [(b - a).total_seconds() for a, b in zip(when, when[1:])]
    if len(when) >= 5 and max(gaps) - min(gaps) <= 10:
        print(source, target, round(sum(gaps) / len(gaps)))
`,cases:[{name:"the evidence",args:["case/flows.csv"],has:["/^10\\.20\\.4\\.17 10\\.20\\.4\\.60 900\\s*\\n10\\.20\\.4\\.20 203\\.0\\.113\\.77 600\\s*$/"],want:`10.20.4.17 10.20.4.60 900
10.20.4.20 203.0.113.77 600`},{name:"regular and irregular",args:["t.csv"],files:{"t.csv":`time,source,target,port,bytes
2026-11-18 00:00:00,10.0.0.1,192.0.2.1,443,10
2026-11-18 00:00:05,10.0.0.2,192.0.2.1,443,10
2026-11-18 00:00:07,10.0.0.3,192.0.2.1,443,10
2026-11-18 00:00:37,10.0.0.3,192.0.2.1,443,10
2026-11-18 00:00:50,10.0.0.2,192.0.2.1,443,10
2026-11-18 00:01:00,10.0.0.1,192.0.2.1,443,10
2026-11-18 00:01:07,10.0.0.3,192.0.2.1,443,10
2026-11-18 00:02:00,10.0.0.1,192.0.2.1,443,10
2026-11-18 00:03:00,10.0.0.1,192.0.2.1,443,10
2026-11-18 00:04:00,10.0.0.1,192.0.2.1,443,10
2026-11-18 00:05:00,10.0.0.1,192.0.2.1,443,10
2026-11-18 00:05:00,10.0.0.2,192.0.2.1,443,10
2026-11-18 00:05:10,10.0.0.2,192.0.2.1,443,10
2026-11-18 00:15:00,10.0.0.2,192.0.2.1,443,10
2026-11-18 00:33:20,10.0.0.2,192.0.2.1,443,10
`},has:["/^10\\.0\\.0\\.1 192\\.0\\.2\\.1 60\\s*$/"],want:"10.0.0.1 192.0.2.1 60",say:"10.0.0.2 has no rhythm, and 10.0.0.3 has only three connections. Both would be false alarms."},{name:"over midnight",args:["t.csv"],files:{"t.csv":`time,source,target,port,bytes
2026-11-18 23:50:00,10.0.0.9,198.51.100.1,443,10
2026-11-18 23:55:02,10.0.0.9,198.51.100.1,443,10
2026-11-19 00:00:00,10.0.0.9,198.51.100.1,443,10
2026-11-19 00:05:02,10.0.0.9,198.51.100.1,443,10
2026-11-19 00:10:00,10.0.0.9,198.51.100.1,443,10
2026-11-19 00:15:02,10.0.0.9,198.51.100.1,443,10
2026-11-19 00:20:00,10.0.0.9,198.51.100.1,443,10
`},has:["/^10\\.0\\.0\\.9 198\\.51\\.100\\.1 30\\d\\s*$/"],want:"10.0.0.9 198.51.100.1 300",say:"Use complete times with their date, then midnight is no problem."}]}}}},report:{title:"Incident report, ticket 2318",intro:"Answer from the evidence in the folder case. All times are in UTC.",fields:[{label:"Address of the intruder",accept:["198.51.100.23"],wrong:"Your intruder.py prints it: the login that worked after nine failures."},{label:"Account that was used",accept:["martin"],wrong:"The last word in the line of intruder.py."},{label:"Time of the login",help:"Hours, minutes and seconds.",accept:["02:16:40","/^(2026-11-18[ T]|nov 18 )?0?2:16(:40)?( ?utc|z)?$/"],wrong:"The first word in the line of intruder.py."},{label:"203.0.113.45 failed even more often. What about it?",options:["Guessing that never worked: block it, but it is not our intruder","It is the same person with a second computer","It got in as root","It belongs to Harbourline"],accept:["Guessing that never worked: block it, but it is not our intruder"],wrong:"Is there a line with Accepted for this address?"},{label:"How did updater.py get onto the server?",options:["Uploaded on the admin page at 02:19:05","Mary uploaded it at 07:59:30","By mail","It came with an update of Ubuntu"],accept:["Uploaded on the admin page at 02:19:05"],wrong:"Look at the POST requests in the output of visits.py."},{label:"The hidden server",accept:["203.0.113.77","203.0.113.77:8443"],wrong:"unhide.py shows it behind server."},{label:"What did it want to take?",options:["/srv/ships/customers.db","/etc/passwd","The web log","Nothing"],accept:["/srv/ships/customers.db"],wrong:"Read the word take in the hidden setting."},{label:"10.20.4.17 connects to 10.20.4.60 every 15 minutes. What is it?",options:["The normal copy to our own backup server","A second backdoor","The intruder","A broken clock"],accept:["The normal copy to our own backup server"],wrong:"Both addresses are in 10.20.4.0/24, and port 873 is rsync."},{label:"How much went to the hidden server, in million bytes?",help:"A whole number is enough.",accept:["117","117169847","/^117([.,]\\d+)? ?(mb|million)?$/"],wrong:"Add the column bytes of all rows with this target, and divide by a million."},{label:"The next steps",options:["Take web01 off the network, lock martin, block both addresses, tell the data protection officer","Delete updater.py and carry on","Connect to the hidden server and look around","Restart web01"],accept:["Take web01 off the network, lock martin, block both addresses, tell the data protection officer"],wrong:"Customer data has left the house. Stop it first, keep the evidence, and tell those who must know."}],success:"You followed one person through four files, and every sentence of your report stands on evidence. Your four tools are ready for the next case.",flag:"SHELLSCHOOL{python_found_the_rhythm}"},checks:[{id:"ev",title:"Read `ticket-2318.txt`. Then check the evidence in `case` against `manifest.txt`",detail:"With sha256sum -c, or with a few lines of Python like your verify.py.",type:"simulated_state",condition:"read(/home/learner/ticket-2318.txt) && printed(/web\\.jsonl: OK/)",see:{t:"Check the evidence",id:"s-check-the-evidence"},near:[{k:"cmd",re:"sha256sum -c case\\/manifest",fl:"",html:"It looks for the files in the current folder. Go there: <code>cd case</code>."},{k:"if",cond:"printed(/web\\.jsonl",html:"OK/) &amp;&amp; !read(/home/learner/ticket-2318.txt): The evidence is fine. Now read the ticket: <code>cat ticket-2318.txt</code>."}],hints:["<code>cat ticket-2318.txt</code>. The manifest has one line for each file: hash and name.","<code>sha256sum -c</code> reads such a list. The names in it are without a folder, so go into <code>case</code> first.","<code>cd case</code>, <code>sha256sum -c manifest.txt</code>, <code>cd ..</code>. All four should say OK."],learnHtml:"Read the ticket to the end: it says what you must find out, and what you must not do. Then compare the hashes. If somebody asks in half a year whether the files are real, you will have an answer.",answer:{cmds:["cat ticket-2318.txt","cd ~/case","sha256sum -c manifest.txt","cd ~"]},titleHtml:"Read <code>ticket-2318.txt</code>. Then check the evidence in <code>case</code> against <code>manifest.txt</code>",detailHtml:"With sha256sum -c, or with a few lines of Python like your verify.py."},{id:"fails",title:"How many failed passwords are in `case/auth.log`?",type:"answer_submitted",prompt:"Lines",accept:["23"],see:{t:"Who came in",id:"s-who-came-in"},near:[{k:"ans",v:"26",html:"That is all lines of the log, also the successful ones. Count only <code>Failed password</code>."}],hints:["Every wrong password writes one line with <code>Failed password</code>.","In Python: <code>open(&quot;case/auth.log&quot;).read().count(&quot;Failed password&quot;)</code>. <code>grep -c</code> does it too.","There are <strong>23</strong> lines."],learnHtml:"First get a feeling for the size. If there were ten thousand, you would think about speed. There are few, so one look at the file is a good idea too: <code>less case/auth.log</code>. Who comes how often?",answer:{v:"23"},titleHtml:"How many failed passwords are in <code>case/auth.log</code>?"},{id:"intruder",title:"Write `intruder.py LOG [-t N]`: it prints time, address and account of every login that came after at least N failures from the same address. N is 5 without the option",detail:"Exit code 1 when it finds something, 0 when not.",type:"simulated_state",condition:"passes(intruder)",see:{t:"Who came in",id:"s-who-came-in"},near:[{k:"if",cond:"failed(intruder, a login before the failures) && !failed(intruder, the evidence)",html:"You count all failures first. Only those <strong>before</strong> the login matter, so do both in one pass."},{k:"if",cond:"failed(intruder, the evidence) && pyoutLike(/02:16:40 198\\.51\\.100\\.23 martin/)",html:"The line is right. What about the exit code? It must be 1 when something was found."},{k:"if",cond:"failed(intruder, another threshold)",html:"<code>-t 2</code> should find two logins. Is <code>type=int</code> there, and <code>&gt;=</code>?"}],hints:["One pattern for both cases: <code>(Failed|Accepted) \\w+ for (?:invalid user )?(\\S+) from (\\S+)</code>, and the time in front.","<code>Failed</code>: the counter of this address grows. <code>Accepted</code>: is the counter at least <code>args.threshold</code>? Then print.","The core: <code>if result == &quot;Failed&quot;: failures[address] += 1</code>, <code>elif failures[address] &gt;= args.threshold: print(time, address, user)</code>. At the end, code 1 when something was found."],learnHtml:"Failures are noise, a success after failures is news. Go through the log in its order, keep a counter for each address, and look at it when a login works. This tool is good for every server that you will ever look after.",answer:{cmds:["cat > intruder.py << 'EOF'",'"""Find logins that worked after many failures from the same address."""',"import argparse","import re","import sys","from collections import Counter","",'LINE = re.compile(r"(\\d\\d:\\d\\d:\\d\\d) .*(Failed|Accepted) \\w+ for (?:invalid user )?(\\S+) from (\\S+)")',"","","def main():","    parser = argparse.ArgumentParser(description=__doc__)",'    parser.add_argument("log", help="the auth log")','    parser.add_argument("-t", "--threshold", type=int, default=5, help="failures before the login (default: %(default)s)")',"    args = parser.parse_args()","","    failures = Counter()","    found = 0","    with open(args.log) as f:","        for line in f:","            hit = LINE.search(line)","            if not hit:","                continue","            time, result, user, address = hit.groups()",'            if result == "Failed":',"                failures[address] += 1","            elif failures[address] >= args.threshold:","                print(time, address, user)","                found += 1","    return 1 if found else 0","","",'if __name__ == "__main__":',"    sys.exit(main())","EOF","python3 intruder.py case/auth.log"]},titleHtml:"Write <code>intruder.py LOG [-t N]</code>: it prints time, address and account of every login that came after at least N failures from the same address. N is 5 without the option",detailHtml:"Exit code 1 when it finds something, 0 when not."},{id:"visits",title:"Write `visits.py FILE ADDRESS`: it prints what an address did on the website, like `02:18:02 GET /admin 200`",type:"simulated_state",condition:"passes(visits)",see:{t:"What did he do",id:"s-what-did-he-do"},near:[{k:"if",cond:"failed(visits, an address that looks similar)",html:"<code>192.0.2.1</code> is a part of <code>192.0.2.10</code>. Compare the value: <code>entry[&quot;ip&quot;] == sys.argv[2]</code>."},{k:"if",cond:'failed(visits, the intruder) && pyLike(visits.py, /entry\\["time"\\](,|\\))/)',html:"Only the clock time, please: <code>entry[&quot;time&quot;][11:19]</code>."}],hints:["Every line is a JSON object: <code>json.loads(line)</code>.","<code>if entry[&quot;ip&quot;] == sys.argv[2]:</code>. The clock time is a slice of the time: <code>entry[&quot;time&quot;][11:19]</code>.","<code>print(entry[&quot;time&quot;][11:19], entry[&quot;method&quot;], entry[&quot;path&quot;], entry[&quot;status&quot;])</code>. Then <code>python3 visits.py case/web.jsonl 198.51.100.23</code>."],learnHtml:"You have an address. Now follow it into the next log. Everything he did on the website stands there, with the second. Compare the value of <code>ip</code> and not a piece of the line, or you accuse the neighbour.",answer:{cmds:["cat > visits.py << 'EOF'","import json","import sys","","with open(sys.argv[1]) as f:","    for line in f:","        entry = json.loads(line)",'        if entry["ip"] == sys.argv[2]:','            print(entry["time"][11:19], entry["method"], entry["path"], entry["status"])',"EOF","python3 visits.py case/web.jsonl 198.51.100.23"]},titleHtml:"Write <code>visits.py FILE ADDRESS</code>: it prints what an address did on the website, like <code>02:18:02 GET /admin 200</code>"},{id:"upload",title:"At what time did the intruder send a file to the website?",type:"answer_submitted",prompt:"Time",accept:["02:19:05","2:19:05","02:19"],see:{t:"What did he do",id:"s-what-did-he-do"},near:[{k:"ans",v:"02:19:31",html:"That is when he looked at his file. When did he send it?"},{k:"ans",v:"07:59:30",html:"That POST came from Mary&#39;s computer. Look at the address of the intruder."}],hints:["Run <code>visits.py</code> for his address, and look at the method.","<code>POST</code> sends something. There is only one.","<code>02:19:05 POST /admin/files 201</code>, so it was at <strong>02:19:05</strong>."],learnHtml:"Reading leaves no trace on a server, but sending does. One of his five requests has another method and the status 201, &quot;created&quot;. Seconds later he checks whether his file is there. That is a careful person.",answer:{v:"02:19:05"},titleHtml:"At what time did the intruder send a file to the website?"},{id:"unhide",title:"`updater.py` hides its setting in `BLOB`: Base64, and below it XOR with `KEY`. Write `unhide.py FILE`: it reads both from the file and prints the setting, without running the file",type:"simulated_state",condition:"passes(unhide)",see:{t:"Read a strange file",id:"s-read-a-strange-file"},near:[{k:"if",cond:"pyLike(unhide.py, /import updater|from updater|exec\\(|importlib/)",html:"Stop: importing runs the file. Read it with <code>open()</code> as text."},{k:"if",cond:"failed(unhide, another file) && !failed(unhide, updater.py)",html:"It works for this file only. Take <code>KEY</code> and <code>BLOB</code> out of the text with <code>re.search</code>."},{k:"if",cond:"pyerrLike(/invalid literal for int\\(\\) with base 10",html:"&#39;0x2A&#39;/): The key is written in hex. <code>int(text, 0)</code> understands both ways."}],hints:["Read the file as text. Two patterns find what stands behind <code>KEY = </code> and <code>BLOB = </code>.","<code>int(&quot;0x2A&quot;, 0)</code> gives 42. <code>base64.b64decode(blob)</code> gives bytes, and <code>byte ^ key</code> takes off the second layer.","<code>data = bytes(byte ^ key for byte in base64.b64decode(blob))</code>, then <code>print(data.decode())</code>. The patterns need <code>re.MULTILINE</code> for the <code>^</code>."],learnHtml:"Do not run it and do not import it. It is a text, and you can read. The setting has two layers, and you take them off in the other direction: first Base64, then XOR. Take key and blob from the file, so that your tool can read the next one, too.",answer:{cmds:["cat > unhide.py << 'EOF'","import base64","import re","import sys","","with open(sys.argv[1]) as f:","    text = f.read()","",'key = int(re.search(r"^KEY = (\\w+)", text, re.MULTILINE)[1], 0)',`blob = re.search(r'^BLOB = "([^"]+)"', text, re.MULTILINE)[1]`,"data = bytes(byte ^ key for byte in base64.b64decode(blob))","print(data.decode())","EOF","python3 unhide.py case/updater.py"]},titleHtml:"<code>updater.py</code> hides its setting in <code>BLOB</code>: Base64, and below it XOR with <code>KEY</code>. Write <code>unhide.py FILE</code>: it reads both from the file and prints the setting, without running the file"},{id:"server",title:"To which address does `updater.py` want to connect?",type:"answer_submitted",prompt:"Address",accept:["203.0.113.77","203.0.113.77:8443"],see:{t:"Read a strange file",id:"s-read-a-strange-file"},near:[{k:"ans",v:"198.51.100.23",html:"From there he came in. Where does the program want to connect to?"},{k:"ans",v:"8443",html:"That is the port. Which address?"}],hints:["Run your tool on <code>case/updater.py</code>.","The output is JSON. Which value belongs to the key <code>server</code>?","It is <strong>203.0.113.77</strong>, on port 8443, every 600 seconds."],learnHtml:"Now you have a second address, and you know what the program was after. Do not connect to it, not even to look. The owner would notice, and you have no permission. Look for it in your own data instead.",answer:{v:"203.0.113.77"},titleHtml:"To which address does <code>updater.py</code> want to connect?"},{id:"rhythm",title:"Write `rhythm.py FILE`: it finds pairs of source and target that connect like a clock, and prints both and the seconds between two connections, sorted",detail:"Like a clock means: at least 5 connections, and the longest and the shortest pause differ by 10 seconds at most.",type:"simulated_state",condition:"passes(rhythm)",see:{t:"The rhythm of a machine",id:"s-the-rhythm-of-a-machine"},near:[{k:"if",cond:"pyerrLike(/max\\(\\) iterable argument is empty|max\\(\\) arg is an empty sequence/)",html:"With one connection there is no pause. Ask for the number of connections first: <code>len(when) &gt;= 5 and ...</code>."},{k:"if",cond:"failed(rhythm, regular and irregular) && !failed(rhythm, the evidence)",html:"Three connections are too few, and 10.0.0.2 has no rhythm. Check both conditions."},{k:"if",cond:"failed(rhythm, over midnight)",html:"Use the whole time with its date: <code>datetime.fromisoformat(row[&quot;time&quot;])</code>."},{k:"if",cond:"failed(rhythm, the evidence) && pyoutLike(/600/)",html:"The seconds should be a whole number, <code>round(...)</code>, and the pairs sorted."}],hints:["<code>csv.DictReader</code> reads the rows. A dictionary keeps a list of times for each pair: <code>times.setdefault(pair, []).append(...)</code>.","The pauses: <code>[(b - a).total_seconds() for a, b in zip(when, when[1:])]</code>. Then compare <code>max(gaps) - min(gaps)</code> with 10.","<code>if len(when) &gt;= 5 and max(gaps) - min(gaps) &lt;= 10: print(source, target, round(sum(gaps) / len(gaps)))</code>. Sort the pairs with <code>sorted(times.items())</code>."],learnHtml:"Now imagine that you had never found the file. Would the network have told you? People are irregular, machines are not. Collect the times for each pair, work out the pauses, and see whether they are all the same.",answer:{cmds:["cat > rhythm.py << 'EOF'","import csv","import sys","from datetime import datetime","","times = {}",'with open(sys.argv[1], newline="") as f:',"    for row in csv.DictReader(f):",'        pair = row["source"], row["target"]','        times.setdefault(pair, []).append(datetime.fromisoformat(row["time"]))',"","for (source, target), when in sorted(times.items()):","    gaps = [(b - a).total_seconds() for a, b in zip(when, when[1:])]","    if len(when) >= 5 and max(gaps) - min(gaps) <= 10:","        print(source, target, round(sum(gaps) / len(gaps)))","EOF","python3 rhythm.py case/flows.csv"]},titleHtml:"Write <code>rhythm.py FILE</code>: it finds pairs of source and target that connect like a clock, and prints both and the seconds between two connections, sorted",detailHtml:"Like a clock means: at least 5 connections, and the longest and the shortest pause differ by 10 seconds at most."},{id:"bytes",title:"How many bytes went to the hidden server altogether?",type:"answer_submitted",prompt:"Bytes",accept:["117169847","117,169,847"],see:{t:"The rhythm of a machine",id:"s-the-rhythm-of-a-machine"},near:[{k:"ans",v:"117158520",html:"These are only the three big ones. The small ones count too."}],hints:["Add the column <code>bytes</code> of all rows with this target.","<code>sum(int(row[&quot;bytes&quot;]) for row in csv.DictReader(open(&quot;case/flows.csv&quot;)) if row[&quot;target&quot;] == &quot;203.0.113.77&quot;)</code>.","Altogether <strong>117169847</strong> bytes, about 117 million."],learnHtml:"Most of the connections have about 300 bytes: &quot;I am here, any orders?&quot; Around five in the morning, three are much bigger. The sum says how much left the house, and this number decides whom you have to inform.",answer:{v:"117169847"},titleHtml:"How many bytes went to the hidden server altogether?"},{id:"iocs",title:"Write `case/iocs.json` for Paige, with the keys `addresses` (a list of both hostile addresses), `account`, and `sha256` of `updater.py`. Check it with `python3 -m json.tool`",type:"simulated_state",condition:'said(/json\\.tool\\s+\\S*iocs\\.json/, /bed62a8e4ade74202a9d85c5abf35922aade85e4332afd7529dabcb8183974d8/) && has(/home/learner/case/iocs.json, /"addresses": *\\[[^\\]]*198\\.51\\.100\\.23/) && has(/home/learner/case/iocs.json, /"addresses": *\\[[^\\]]*203\\.0\\.113\\.77/) && has(/home/learner/case/iocs.json, /"account": *"martin"/)',see:{t:"Hand it over",id:"s-hand-it-over"},near:[{k:"if",cond:"has(/home/learner/case/iocs.json, /203\\.0\\.113\\.45/)",html:"203.0.113.45 never got in. Two addresses belong here: where he came from, and where the data went."},{k:"if",cond:"exists(/home/learner/case/iocs.json) && !has(/home/learner/case/iocs.json, /bed62a8e4ade74202a9d85c5abf35922aade85e4332afd7529dabcb8183974d8/)",html:"The hash of <code>updater.py</code> is missing or not complete. It stands in <code>case/manifest.txt</code>."},{k:"if",cond:"exists(/home/learner/case/iocs.json) && !tried(/json\\.tool/)",html:"The file is there. Check it: <code>python3 -m json.tool case/iocs.json</code>."}],hints:["Three keys: <code>addresses</code> is a list with two texts, <code>account</code> is a text, <code>sha256</code> is the hash from the manifest.","The hash of <code>updater.py</code> begins with bed62a8e. <code>json.dump(data, f, indent=2)</code> writes it all correctly.","Write <code>case/iocs.json</code> with 198.51.100.23 and 203.0.113.77, martin and the hash. Then <code>python3 -m json.tool case/iocs.json</code>."],learnHtml:"Paige needs values that she can paste into the firewall and search for on other servers. A program will read them, so write JSON, with Python or in the editor. An <strong>IOC</strong> without a mistake is worth more than three pages of text.",answer:{cmds:["cat > iocs.py << 'EOF'","import hashlib","import json","from pathlib import Path","","data = {",'    "addresses": ["198.51.100.23", "203.0.113.77"],','    "account": "martin",','    "sha256": hashlib.sha256(Path("case/updater.py").read_bytes()).hexdigest(),',"}",'Path("case/iocs.json").write_text(json.dumps(data, indent=2) + "\\n")',"EOF","python3 iocs.py","python3 -m json.tool case/iocs.json"]},titleHtml:"Write <code>case/iocs.json</code> for Paige, with the keys <code>addresses</code> (a list of both hostile addresses), <code>account</code>, and <code>sha256</code> of <code>updater.py</code>. Check it with <code>python3 -m json.tool</code>"},{id:"rep",title:"Submit the incident report",type:"simulated_state",condition:"report.ok",see:{t:"Hand it over",id:"s-hand-it-over"},near:[{k:"if",cond:"app(report)",html:"Fill in every field, then press the button at the end. Wrong fields get a hint."}],hints:["Your tools give you address, account, time, server and bytes.","If a field is wrong, the report tells you where to look.","Intruder 198.51.100.23 as martin at 02:16:40, upload at 02:19:05, server 203.0.113.77, customers.db, 117 million bytes. Then take web01 off the network and inform the others."],learnHtml:"Open the report from the menu Applications. Every answer stands in the evidence or in the output of your tools. Separate what you know from what you suppose: his account was used, but nobody says that Martin did it.",answer:{steps:["Intruder 198.51.100.23 as martin at 02:16:40, upload at 02:19:05, server 203.0.113.77, customers.db, 117 million bytes.","Then take web01 off the network and inform the others."]},titleHtml:"Submit the incident report"}],flags:[],quiz:[{id:"q1",prompt:"Why do you compare the hashes before you begin?",options:["To find out which of the files has a virus in it","To make the files smaller","To know that nobody has changed the evidence"],correct:2,explanation:"If somebody doubts your report later, the hashes show that nobody has changed a file, not even you by accident.",promptHtml:"Why do you compare the hashes before you begin?",optionsHtml:["To find out which of the files has a virus in it","To make the files smaller","To know that nobody has changed the evidence"],explHtml:"If somebody doubts your report later, the hashes show that nobody has changed a file, not even you by accident."},{id:"q2",prompt:"What is beaconing?",options:["A program that reports home at regular times","Many failed logins from one address in a row","A server that sends the same page to everybody"],correct:0,explanation:"Regular small connections look harmless one by one. The rhythm gives them away.",promptHtml:"What is beaconing?",optionsHtml:["A program that reports home at regular times","Many failed logins from one address in a row","A server that sends the same page to everybody"],explHtml:"Regular small connections look harmless one by one. The rhythm gives them away."},{id:"q3",prompt:"Why must you not import a suspicious file to read its variables?",options:["An import is too slow","An import gives you copies, and they would be empty","An import runs the file from the top to the bottom","An import works only for modules that pip has installed"],correct:2,explanation:"Read it as text. For a deeper look you need a separate computer without a network.",promptHtml:"Why must you not import a suspicious file to read its variables?",optionsHtml:["An import is too slow","An import gives you copies, and they would be empty","An import runs the file from the top to the bottom","An import works only for modules that pip has installed"],explHtml:"Read it as text. For a deeper look you need a separate computer without a network."},{id:"q4",prompt:"Your tool finds two regular connections, and one of them is your own backup. What follows from this?",options:["A tool finds candidates, and you decide what they are","Both must be blocked at once, and the questions come later","The tool is wrong"],correct:0,explanation:"Good tools give reasons to look. A list of known connections makes the next report shorter.",promptHtml:"Your tool finds two regular connections, and one of them is your own backup. What follows from this?",optionsHtml:["A tool finds candidates, and you decide what they are","Both must be blocked at once, and the questions come later","The tool is wrong"],explHtml:"Good tools give reasons to look. A list of known connections makes the next report shorter."},{id:"q5",prompt:"Why do you not connect to the hidden server to see what is there?",options:["The owner would notice, and it is not your computer","The port is too high for a program without root rights","Python cannot open connections to unknown addresses"],correct:0,explanation:"You have no permission, and you would warn him. Give the address to those who block it and to the police.",promptHtml:"Why do you not connect to the hidden server to see what is there?",optionsHtml:["The owner would notice, and it is not your computer","The port is too high for a program without root rights","Python cannot open connections to unknown addresses"],explHtml:"You have no permission, and you would warn him. Give the address to those who block it and to the police."}],groups:[{title:"Who came in?",checks:["ev","fails","intruder"]},{title:"What did he do?",checks:["visits","upload"]},{title:"What did he leave?",checks:["unhide","server","rhythm","bytes"]},{title:"Hand it over",checks:["iocs","rep"]}],walk:`<ol>
<li><code>cat ticket-2318.txt</code>, <code>cd case</code>, <code>sha256sum -c manifest.txt</code>, <code>cd ..</code></li>
<li>23 lines with <code>Failed password</code></li>
<li><code>intruder.py</code>: count failures per address, look at the counter at <code>Accepted</code></li>
<li><code>visits.py</code>: <code>json.loads(line)</code>, compare <code>entry[&quot;ip&quot;]</code></li>
<li>The POST to <code>/admin/files</code> was at 02:19:05</li>
<li><code>unhide.py</code>: <code>KEY</code> and <code>BLOB</code> with patterns, Base64, XOR</li>
<li>The server is 203.0.113.77, port 8443</li>
<li><code>rhythm.py</code>: times for each pair, pauses, compare the longest with the shortest</li>
<li>The bytes to 203.0.113.77: 117169847</li>
<li><code>case/iocs.json</code>, then <code>python3 -m json.tool case/iocs.json</code></li>
<li>Fill in the report</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to go through a case, from the first hash to the report</li>
<li>How to connect several logs to one story</li>
<li>How to find a hidden rhythm in network data</li>
<li>How to write down findings, so that others can act</li>
</ul>
<p>This is the last lab of the module. There is not much new here. You use what you have: files, patterns, JSON, CSV, bytes, hashes and times. Your programs from earlier labs are not on this computer, but you may look at the lessons again, and write them better this time.</p>
<h2 id="s-go-through-a-case">Go through a case</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Question</th>
</tr>
</thead>
<tbody><tr>
<td>1. Secure</td>
<td>Is the evidence complete and unchanged?</td>
</tr>
<tr>
<td>2. Read</td>
<td>What is in each file? Look at the first lines before you write a program</td>
</tr>
<tr>
<td>3. Follow</td>
<td>Take one thing that you know, an address or a time, and search for it everywhere</td>
</tr>
<tr>
<td>4. Check</td>
<td>What else could explain it? What does not fit?</td>
</tr>
<tr>
<td>5. Report</td>
<td>What happened, how do you know, what has to be done?</td>
</tr>
</tbody></table></div>
<p>Work on copies, and never change the originals. In this lab, the files are write-protected for this reason. Write down what you do.</p>
<p>The guide of NIST for incidents is SP 800-61, and the one for evidence is SP 800-86.</p>
<h2 id="s-check-the-evidence">Check the evidence</h2>
<p>A <strong>manifest</strong> is a list of hashes, made when the files were collected. In Python:</p>
<pre><code class="language-python">hashlib.sha256(Path(&quot;case/x.log&quot;).read_bytes()).hexdigest()
</code></pre>
<p>In the shell, <code>sha256sum -c manifest.txt</code> does it. It looks for the files in the current folder, so go there first.</p>
<h2 id="s-who-came-in">Who came in</h2>
<p>Many failures are noise: every server on the internet gets them all day. The interesting line is the <strong>success after failures</strong> from the same address. So count failures per address while you go through the log, and look at the counter when a login works.</p>
<p>The order matters. A colleague who logs in and mistypes something later is no intruder. And somebody with two typing mistakes is a person with cold fingers. This is why the threshold is an option.</p>
<p>MITRE ATT&amp;CK calls the two parts T1110, Brute Force, and T1078, Valid Accounts.</p>
<h2 id="s-what-did-he-do">What did he do</h2>
<p>With the address, you go to the next log. In JSON Lines, every line is an object:</p>
<pre><code class="language-python">entry = json.loads(line)
if entry[&quot;ip&quot;] == address: ...
</code></pre>
<p>Compare the <strong>value</strong>. If you search for the text <code>192.0.2.1</code> in the line, you also find <code>192.0.2.10</code>.</p>
<p><code>GET</code> reads, <code>POST</code> sends. The status 201 means &quot;created&quot;: something new is on the server now.</p>
<h2 id="s-read-a-strange-file">Read a strange file</h2>
<p>Do not run it. Do not import it: that is the same. Read it as text and look for the interesting parts.</p>
<p>Programs that do not want to be found hide their settings. A simple way is two layers: XOR with a key, and Base64 around it, so that it looks like normal text. To read it, go backwards: first Base64, then XOR.</p>
<p>You take values out of the text with patterns. With <code>re.MULTILINE</code>, the sign <code>^</code> fits at the beginning of every line:</p>
<pre><code class="language-python">re.search(r&quot;^SPEED = (\\w+)&quot;, text, re.MULTILINE)[1]
</code></pre>
<p><code>int(&quot;0x10&quot;, 0)</code> gives 16, and <code>int(&quot;16&quot;, 0)</code> gives 16 too. The base 0 means: look at the beginning and decide yourself.</p>
<p><code>updater.py</code> in this lab is a sample for training. It has the look of a backdoor and no function.</p>
<h2 id="s-the-rhythm-of-a-machine">The rhythm of a machine</h2>
<p>People click irregularly. Programs that wait for orders ask at fixed times: every minute, every ten minutes. This is called <strong>beaconing</strong>. Each connection is small and looks harmless. All together are like the ticking of a clock.</p>
<p>To find it:</p>
<ol>
<li>Collect the times for each pair of source and target.</li>
<li>Work out the pauses between neighbours: <code>zip(when, when[1:])</code> gives the pairs.</li>
<li>If there are enough connections and all pauses are nearly the same, report it.</li>
</ol>
<pre><code class="language-python">when = [3, 13, 23, 34]
[b - a for a, b in zip(when, when[1:])]     # [10, 10, 11]
</code></pre>
<p><code>d.setdefault(key, []).append(x)</code> puts x on the list of this key, and makes the list when it is the first one.</p>
<p>Not every rhythm is bad: backups, clocks and updates have one as well. The tool shows candidates, and you know the network. Clever programs change their pauses on purpose, which is called <strong>jitter</strong>. Then you need more generous limits.</p>
<p>Also look at the <strong>size</strong>. Many small connections and suddenly some big ones: something has left the house. This is <strong>exfiltration</strong>, T1041.</p>
<h2 id="s-hand-it-over">Hand it over</h2>
<p><strong>IOC</strong> means indicator of compromise: an address, a hash, a name of a file, everything that others can search for or block. Write them as JSON, because programs will read them:</p>
<pre><code class="language-json">{
  &quot;addresses&quot;: [&quot;192.0.2.66&quot;, &quot;192.0.2.67&quot;],
  &quot;account&quot;: &quot;someone&quot;,
  &quot;sha256&quot;: &quot;0f3a...&quot;
}
</code></pre>
<p>A good report separates what you <strong>know</strong> from what you <strong>suppose</strong>. &quot;The account of martin was used&quot; is known. &quot;Martin did it&quot; is not. When personal data has left the house, there are deadlines by law. In the European Union it is 72 hours to the data protection authority. So tell the responsible person at once.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61 Rev. 3: incident response</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer">NIST SP 800-86: forensic techniques</a></li>
<li><a href="https://attack.mitre.org/techniques/T1071/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1071.001: web protocols</a></li>
</ul>
`,module:"06-python",rabbits:[{id:"py-wagon",title:"The bandwidth of a car",story:"Never underestimate the bandwidth of a station wagon full of tapes hurtling down the highway. This joke was old already when it appeared on the network in 1985, and it is still true. In 2016 a cloud company built a lorry full of disks for customers with too much data for the line.",clue:"Which connection in `flows.csv` was the biggest? Sort the file by its last column, or use `max()`.",when:"tried(/sort\\b.*(-k ?5|,5).*flows|flows.*\\|\\s*sort\\b.*(-k ?5)/) || tried(/python3 -c .*max\\(.*flows/) || replLike(/max\\(.*bytes/)",link:["Sneakernet","https://en.wikipedia.org/wiki/Sneakernet"],clueHtml:"Which connection in <code>flows.csv</code> was the biggest? Sort the file by its last column, or use <code>max()</code>."},{id:"py-beacons",title:"A chain of fires",story:"The word beacon is much older than computers. In 1588 England waited for the Spanish fleet, with piles of wood on hundreds of hills. When the ships came into sight, one fire lit the next, and London knew it within a night. One bit of information, sent as fast as light, and very hard to encrypt.",clue:"Light a fire: let Python print `beacon` in any way.",when:"tried(/\\bbeacons?\\b/i) || replLike(/\\bbeacons?\\b/i)",link:["Beacon","https://en.wikipedia.org/wiki/Beacon"],clueHtml:"Light a fire: let Python print <code>beacon</code> in any way."},{id:"py-locard",title:"Every contact leaves a trace",story:"Edmond Locard opened one of the first police laboratories in 1910, in two rooms under a roof in Lyon. His idea: whoever comes to a place brings something and takes something along. Dust, a hair, a fingerprint. A log line at 02:16:40 would have made him very happy.",clue:"Look for his favourite word in the evidence: use `grep` or Python to search for `trace` or `locard`.",when:"tried(/\\b(trace|locard)\\b/i) || replLike(/\\b(trace|locard)\\b/i)",link:["Locard's exchange principle","https://en.wikipedia.org/wiki/Locard%27s_exchange_principle"],clueHtml:"Look for his favourite word in the evidence: use <code>grep</code> or Python to search for <code>trace</code> or <code>locard</code>."}]}]};export{o as default};
